(() => {
  'use strict';

  const katexStyles = document.createElement('link');
  katexStyles.rel = 'stylesheet';
  katexStyles.href = chrome.runtime.getURL('vendor/katex/katex.min.css');
  document.head.append(katexStyles);

  const POST_SELECTOR = '[data-testid="tweetText"], article div[dir="auto"][lang]';
  const RENDERED_SELECTOR = '.latexbot-math';
  const SKIPPED_ANCESTOR = `a, button, code, pre, [contenteditable="true"], ${RENDERED_SELECTOR}`;
  const MATH_PATTERN = /(?<!\\)\$\$([\s\S]+?)(?<!\\)\$\$|(?<!\\)\\\[([\s\S]+?)(?<!\\)\\\]|(?<!\\)\\\(([\s\S]+?)(?<!\\)\\\)|(?<!\\)\$(?![\s$])((?:\\[\s\S]|[^$\\])+?)(?<![\s\\])\$(?!\d)/g;

  function isLikelyInlineMath(source) {
    return !/^\d/.test(source) || /[+\-*/=^_{}]|\\(?![$\\])/.test(source);
  }

  function isLikelyBareMath(source) {
    if (!/\\[A-Za-z]+/.test(source)) {
      return false;
    }

    const withoutText = source.replace(/\\(?:text(?:bf|it|rm|sf|tt)?|mathrm|operatorname)\s*\{[^{}]*\}/g, ' ');
    let remainder = withoutText.replace(/\\[A-Za-z]+/g, ' ');
    let previous;

    do {
      previous = remainder;
      remainder = remainder.replace(/\{[^{}]*\}/g, ' ');
    } while (remainder !== previous);

    return !/(?:^|[^A-Za-z])[A-Za-z]{2,}(?:[^A-Za-z]|$)/.test(remainder);
  }

  function renderBareTextNode(textNode) {
    const text = textNode.nodeValue;
    const parts = text.split(/(\n\s*\n)/);
    const fragment = document.createDocumentFragment();
    let rendered = false;

    for (const part of parts) {
      const source = part.trim();

      if (!source || !isLikelyBareMath(source)) {
        fragment.append(part);
        continue;
      }

      const math = makeMathElement(source, false, source);

      if (!math) {
        fragment.append(part);
        continue;
      }

      math.classList.add('latexbot-bare');
      const start = part.indexOf(source);
      fragment.append(part.slice(0, start), math, part.slice(start + source.length));
      rendered = true;
    }

    if (rendered) {
      textNode.replaceWith(fragment);
    }
  }

  function makeMathElement(source, displayMode, original) {
    const wrapper = document.createElement('span');
    wrapper.className = `latexbot-math ${displayMode ? 'latexbot-display' : 'latexbot-inline'}`;
    wrapper.dataset.latexSource = source;
    wrapper.title = original;

    try {
      window.katex.render(source, wrapper, {
        displayMode,
        output: 'htmlAndMathml',
        strict: 'ignore',
        throwOnError: true
      });
    } catch {
      return null;
    }

    return wrapper;
  }

  function renderTextNode(textNode) {
    const text = textNode.nodeValue;
    let fragment;
    let previousEnd = 0;

    MATH_PATTERN.lastIndex = 0;

    for (let match = MATH_PATTERN.exec(text); match; match = MATH_PATTERN.exec(text)) {
      const displayMode = match[1] !== undefined || match[2] !== undefined;
      const source = (match[1] ?? match[2] ?? match[3] ?? match[4]).trim();

      if (!source || (match[4] !== undefined && !isLikelyInlineMath(source))) {
        continue;
      }

      const math = makeMathElement(source, displayMode, match[0]);

      if (!math) {
        continue;
      }

      fragment ??= document.createDocumentFragment();
      fragment.append(text.slice(previousEnd, match.index), math);
      previousEnd = match.index + match[0].length;
    }

    if (!fragment) {
      renderBareTextNode(textNode);
      return;
    }

    fragment.append(text.slice(previousEnd));
    textNode.replaceWith(fragment);
  }

  function renderPost(post) {
    if (!post.isConnected) {
      return;
    }

    const walker = document.createTreeWalker(post, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue.includes('$') && !/\\(?:\[|\(|[A-Za-z]+)/.test(node.nodeValue)) {
          return NodeFilter.FILTER_REJECT;
        }

        const parent = node.parentElement;
        return parent && !parent.closest(SKIPPED_ANCESTOR)
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_REJECT;
      }
    });
    const textNodes = [];

    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      textNodes.push(node);
    }

    for (const textNode of textNodes) {
      renderTextNode(textNode);
    }
  }

  const pendingRoots = new Set();
  let scanScheduled = false;

  function scanPendingRoots() {
    scanScheduled = false;
    const roots = [...pendingRoots];
    pendingRoots.clear();
    const posts = new Set();

    for (const root of roots) {
      if (!root.isConnected || root.closest(RENDERED_SELECTOR)) {
        continue;
      }

      const containingPost = root.closest(POST_SELECTOR);

      if (containingPost) {
        posts.add(containingPost);
      } else {
        for (const post of root.querySelectorAll(POST_SELECTOR)) {
          posts.add(post);
        }
      }
    }

    for (const post of posts) {
      renderPost(post);
    }
  }

  function scheduleScan(node) {
    const root = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;

    if (!root || root.closest(RENDERED_SELECTOR)) {
      return;
    }

    pendingRoots.add(root);

    if (!scanScheduled) {
      scanScheduled = true;
      queueMicrotask(scanPendingRoots);
    }
  }

  for (const post of document.querySelectorAll(POST_SELECTOR)) {
    renderPost(post);
  }

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === 'characterData') {
        scheduleScan(mutation.target);
        continue;
      }

      for (const node of mutation.addedNodes) {
        scheduleScan(node);
      }
    }
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true
  });
})();
