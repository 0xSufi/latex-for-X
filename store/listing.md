# Chrome Web Store listing

## Name

LaTeX for X

## Summary

Beautiful LaTeX in X posts. Private, offline rendering with KaTeX—no copy-paste, no tracking, no remote servers.

## Category

Productivity

## Language

English

## Description

Beautiful math. Right in your timeline.

LaTeX for X turns LaTeX expressions in X posts into crisp, professional notation using KaTeX. Read equations directly in posts and replies without copying source into a separate renderer.

FEATURES

• Renders inline and display LaTeX automatically
• Supports $…$, $$…$$, \(...\), and \[...\]
• Recognizes math-only posts containing bare LaTeX commands
• Handles replies, infinite scrolling, edited posts, and X navigation
• Supports current and legacy X post layouts
• Preserves surrounding text, links, images, and post controls
• Leaves prices, escaped dollars, code, and invalid LaTeX untouched
• Includes accessible MathML and original source on hover
• Works entirely offline after installation

PRIVATE BY DESIGN

LaTeX for X has no backend, analytics, tracking, or remote rendering. KaTeX and all fonts are bundled in the extension. Your posts never leave your browser for processing.

USE

Install the extension and reload X. Write or read LaTeX normally; matching expressions are rendered in place. If a formula is invalid, its original source remains visible.

SUPPORT

Source code, installation instructions, and updates are available in the project repository.

## Store assets

- Package: `dist/latex-for-x-0.1.zip`
- Icon: `icons/icon-128.png`
- Screenshot: `store/screenshot-01.png` (1280×800)
- Screenshot caption: “Render LaTeX directly in X posts—privately and offline.”

## Single-purpose justification

LaTeX for X has one purpose: detecting and rendering LaTeX expressions in X post bodies. It includes no unrelated features.

## Permission justification

Host access to `https://x.com/*` and `https://twitter.com/*` is required solely to locate post text and render LaTeX on pages the user visits. No broad host access, background permissions, tabs, cookies, history, downloads, or storage permissions are requested.

## Remote code justification

The extension uses no remote code. KaTeX 0.16.22 and all fonts and styles are included in the upload package. Rendering is performed locally.

## Data safety disclosures

- Collects or transmits user data: **No**
- Uses approved remote services: **No**
- Uses remote code: **No**
- Handles personally identifiable information: **No**
- Handles health, financial, authentication, personal communications, location, or web-history data: **No**
- Sells or transfers user data to third parties: **No**
- Uses data for unrelated purposes, advertising, or creditworthiness: **No**

The data-safety certifications must reflect the code and [PRIVACY.md](../PRIVACY.md).

## Upload checklist

1. Build and validate the package with `python3 scripts/build.py`.
2. Sign in to the Chrome Web Store developer dashboard and create a new item.
3. Upload `dist/latex-for-x-0.1.zip`.
4. Set the name, summary, description, category, and language from this file.
5. Upload `icons/icon-128.png` as the store icon.
6. Upload `store/screenshot-01.png` as a 1280×800 screenshot.
7. Host `PRIVACY.md` at a public URL and enter that URL in the privacy section.
8. Complete the single-purpose, permission, remote-code, and data-safety declarations above.
9. Choose visibility and distribution regions, review the listing preview, and submit for review.

A Chrome Web Store developer account and any applicable registration fee are required. Review and approval are performed by Google.
