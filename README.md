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
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   └── images/
│       ├── favicon.svg
│       └── og-image.png
└── README.md
```

## Deploy to GitHub Pages

1. Create a public GitHub repository named `versalo` (or choose another name).
2. In `index.html`, replace `https://YOUR-GITHUB-USERNAME.github.io/versalo/` in all three metadata URLs (`canonical`, `og:url`, `og:image`) with the actual public base URL. Keep the image path suffix in `og:image`. Adjust the repository name if needed.
3. Commit all project files to the repository root on `main`.
4. Open repository **Settings → Pages → Build and deployment → Deploy from a branch**. Select `main` and `/ (root)`, then Save.
5. Open the published URL and confirm that all assets load and the signup form works.
6. Run https://pagespeed.web.dev/ with the published URL, select Mobile, and confirm the Performance score is at least 90. The live score must be measured after deployment; it has not been verified by this project draft.
7. Submit the public page URL and repository URL in the hiring form. Keep the page online until the hiring team responds.

## Validation and analytics

The form uses HTML semantics, JavaScript validation, inline field errors, accessible labels and feedback, and a success message without navigation or reload. Whitespace-only names are invalid. Email validation uses the browser's email validity and a simple dotted-domain check. It checks syntax, not mailbox existence.

On each valid submit, exactly one event is appended to the existing or initialized `window.dataLayer` queue:

```js
window.dataLayer.push({event: "generate_lead", plan: "starter"});
```

The invalid-submit path does not push an event. No names or emails are transmitted, stored, or added to the analytics queue. This is intentionally a front-end simulation: the task does not request real registration or analytics delivery.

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
