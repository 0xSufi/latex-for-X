<p align="center">
  <img src="icons/icon-128.png" width="112" alt="LaTeX for X icon">
</p>

<h1 align="center">LaTeX for X</h1>

<p align="center">
  <strong>Beautiful math. Right in your timeline.</strong><br>
  A private, offline Chrome extension that turns LaTeX in X posts into crisp notation.
</p>

<p align="center">
  <a href="https://developer.chrome.com/docs/extensions/develop/migrate/what-is-mv3"><img src="https://img.shields.io/badge/Manifest-V3-6366f1?style=for-the-badge" alt="Manifest V3"></a>
  <a href="https://katex.org/"><img src="https://img.shields.io/badge/KaTeX-0.16.22-0891b2?style=for-the-badge" alt="KaTeX 0.16.22"></a>
  <a href="PRIVACY.md"><img src="https://img.shields.io/badge/Data%20collected-None-059669?style=for-the-badge" alt="No data collected"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-a1a1aa?style=for-the-badge" alt="MIT license"></a>
</p>

<p align="center">
  <img src="store/screenshot-01.png" width="1000" alt="LaTeX for X rendering a discrete logarithm expression in a demo post">
</p>

## Why you'll like it

- **Just works in the timeline.** Initial posts, replies, infinite scroll, and SPA navigation are handled automatically.
- **Delimiters optional.** Render familiar `$…$` and `\(...\)` syntax, display math, or math-only posts containing bare LaTeX commands.
- **Private by design.** KaTeX and every font ship inside the extension. No servers, analytics, account access, or remote rendering.
- **Careful with text.** Prices, escaped dollars, links, code, composers, and invalid LaTeX stay untouched.
- **Accessible output.** KaTeX generates MathML alongside the visual formula; hover a formula to see its original source.

## See it on X

<table width="100%">
  <tr>
    <th align="center">Discrete logarithm in a post</th>
    <th align="center">Complex notation in a reply</th>
  </tr>
  <tr>
    <td><img src="screenshot.png" width="100%" alt="LaTeX for X rendering a discrete logarithm formula in a real X post"></td>
    <td><img src="screenshot2.png" width="100%" alt="LaTeX for X rendering supremum, fraction, infimum, and integral notation in an X reply"></td>
  </tr>
</table>

## Supported syntax

| Write | Result |
| --- | --- |
| `$E = mc^2$` | Inline math |
| `$$\int_0^\infty e^{-x}\,dx = 1$$` | Centered display math |
| `\(\alpha + \beta\)` | Inline math |
| `\[x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}\]` | Display math |
| `x = \log_P Q \quad \text{where } Q = [x]P \in E(\mathbb{F}_p)` | Bare, math-only expression |

For ambiguous dollar expressions, use `\(...\)`. Bare-LaTeX detection is intentionally conservative so ordinary prose is not reformatted.

## Install

No build step or package install is needed.

1. Download or clone this repository.
2. Open `chrome://extensions` in Chrome.
3. Enable **Developer mode**.
4. Click **Load unpacked** and select this directory.
5. Reload any open X tabs.

To update a local installation, pull the latest files, click **Reload** on the extension card, then hard-refresh X with **Ctrl+Shift+R**.

## Use

Post LaTeX on X as you normally would. The extension detects expressions in post bodies and replaces only the matching text with rendered notation. Surrounding text, links, images, and post controls remain in place.

If a formula cannot be parsed, the source remains visible instead of being replaced with an error box.

## Build the store package

Python 3 is the only packaging dependency. The builder uses only the standard library:

```bash
python3 scripts/build.py
```

The validated Chrome Web Store archive is written to:

```text
dist/latex-for-x-0.1.zip
```

The ZIP contains only runtime files, icons, bundled KaTeX assets, and licenses. Documentation, Git metadata, and store artwork are excluded.

## Publish

Store-ready materials live in `store/`:

- `store/listing.md` — description, disclosures, and upload checklist.
- `store/screenshot-01.png` — 1280×800 screenshot generated with the real extension.
- `icons/icon-128.png` — store icon.

See [PRIVACY.md](PRIVACY.md) for the data policy that accompanies the listing. Publication itself is performed manually through the Chrome Web Store developer dashboard.

## How it works

A Manifest V3 content script locates post bodies and scans their text nodes. A `MutationObserver` processes only added or edited content. Matching expressions are rendered locally with KaTeX; failed parses leave the original DOM text untouched.

The extension requests no API permissions and has no background service worker. Host access is limited to X and Twitter pages.

## License

LaTeX for X is available under the [MIT License](LICENSE). Bundled KaTeX is also MIT-licensed; its license is preserved in `vendor/katex/LICENSE`.
