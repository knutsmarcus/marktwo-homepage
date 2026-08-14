# Mark Two AB — Homepage

Static one-page site (plain HTML/CSS/JS, no build step). See `docs/superpowers/specs/2026-08-13-marktwo-homepage-design.md` for the design spec.

## Before going live

1. **Web3Forms key** — sign up at [web3forms.com](https://web3forms.com) (free) and replace `YOUR_WEB3FORMS_ACCESS_KEY` in `index.html`'s contact form (`<input type="hidden" name="access_key" ...>`) with the real access key. Until this is done, the contact form will show a generic error on every submission.
2. **Real headshots** — replace `assets/images/marcus.svg` and `assets/images/hazel.svg` with real photos (or Figma-exported versions), updating the `src` attributes in the Team section if filenames change.
3. **Vercel deployment** — connect this repo/directory to a Vercel project and deploy. `vercel.json` already ships the security headers (CSP, X-Frame-Options, etc). Confirm before deploying to production or repointing DNS.
4. **DNS cutover** — repoint `marktwo.se` from one.com to Vercel once the preview deployment has been reviewed and approved.

## Visual system

The site uses the design system extracted from the Claude Design "Mark Two AB" project: linen/forest/gold palette, Fraunces (display) + Outfit (body/UI) + Marsh Stencil (wordmark only), self-hosted in `assets/fonts/`. Sections alternate dark (Hero, Who we are, Contact, Footer) and light (What we offer, Team, Selected work), matching the prototype's editorial rhythm. The nav is a transparent floating bar that gets a dark blurred pill once scrolled (`js/main.js` toggles `.is-scrolled` on `#site-header`).

## Local development

```
python3 -m http.server 8000
```

Then open http://localhost:8000/
