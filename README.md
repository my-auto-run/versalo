# Versalo

A responsive, dependency-free landing page for a fictional Shopify translation product. Built for an AI-assisted hiring assignment.

## Run locally

Open `index.html` in a browser, or serve the project root using:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. No build step, package installation, backend, or database is required.

## Project layout

```text
versalo/
├── index.html
├── robots.txt
├── sitemap.xml
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   └── images/
│       ├── favicon.svg
│       └── og-image.png
└── README.md
```

## Review checklist

- Exact H1: `Sell in 30 languages by Friday`.
- Three original benefit blocks and Starter plan at $19/month.
- Empty or whitespace-only name → name error next to the field.
- Invalid or missing email → email error next to the field.
- Valid name + email → success message, same URL, one `generate_lead` event.
- Test by pressing Enter as well as clicking Sign up.
- In DevTools Console, inspect `window.dataLayer` before and after submission.
- At 390 px viewport width, check `document.documentElement.scrollWidth <= window.innerWidth`.
- Confirm canonical and Open Graph URLs resolve to the real published page and PNG.
- Verify mobile PageSpeed score ≥ 90 on the public URL.

## Design and performance

System fonts, local CSS/JS, inline vector illustrations, no frameworks, no external scripts, and no render-blocking JavaScript. The Open Graph PNG is not loaded by the visible page. The illustration is a conceptual storefront, not a screenshot of a real product. The English copy avoids invented metrics, testimonials, or unrequested capabilities.
