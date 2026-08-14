# Mark Two AB — Homepage

Static one-page site (plain HTML/CSS/JS, no build step). See `docs/superpowers/specs/2026-08-13-marktwo-homepage-design.md` for the design spec.

## Before going live

1. **Web3Forms key** — sign up at [web3forms.com](https://web3forms.com) (free) and replace `YOUR_WEB3FORMS_ACCESS_KEY` in `index.html`'s contact form (`<input type="hidden" name="access_key" ...>`) with the real access key. Until this is done, the contact form will show a generic error on every submission.
2. **Real headshots** — replace `assets/images/marcus.svg` and `assets/images/hazel.svg` with real photos (or Figma-exported versions), updating the `src` attributes in the Team section if filenames change.
3. **Vercel deployment** — connect this repo/directory to a Vercel project and deploy. `vercel.json` already ships the security headers (CSP, X-Frame-Options, etc). Confirm before deploying to production or repointing DNS.
4. **DNS cutover** — repoint `marktwo.se` from one.com to Vercel once the preview deployment has been reviewed and approved.
5. **Final visual pass** — once the Figma design system is ready, update `css/styles.css` design tokens (colors, type) to match — the HTML structure and class names are stable and don't need to change for a visual refresh.

## Local development

```
python3 -m http.server 8000
```

Then open http://localhost:8000/
