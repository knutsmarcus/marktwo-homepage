# Mark Two AB — Homepage

Static one-page site (plain HTML/CSS/JS, no build step). See `docs/superpowers/specs/2026-08-13-marktwo-homepage-design.md` for the design spec.

## Before going live

1. ~~**Web3Forms key**~~ — done. The real access key is set in `index.html`'s contact form.
2. ~~**Vercel deployment**~~ — done. Live at https://marktwo-homepage.vercel.app, deploying automatically from `main` on [github.com/knutsmarcus/marktwo-homepage](https://github.com/knutsmarcus/marktwo-homepage). `vercel.json`'s security headers (CSP, X-Frame-Options, etc) are confirmed live.
3. ~~**DNS cutover**~~ — done. `marktwo.se` and `www.marktwo.se` point to Vercel with valid SSL.

## Team section (currently removed)

The Team section (and its nav link) was pulled on 2026-08-16 — Hazel is off the site for now, and a "team" of one didn't read right. Hero and "Who we are" copy were rewritten to solo-founder framing (Marcus only) to match. The removed section's markup/CSS is recoverable from git history (`git log --all --oneline -- index.html css/styles.css`) if/when the Team section comes back. Real headshot photos for both Marcus and Hazel were pulled from LinkedIn and are held outside the repo, ready to wire in whenever the section returns — ask Claude, they'll have saved them locally in the session's scratchpad (not committed anywhere).

## Visual system

The site uses the design system extracted from the Claude Design "Mark Two AB" project: linen/forest/gold palette, Fraunces (display) + Outfit (body/UI) + Marsh Stencil (wordmark only), self-hosted in `assets/fonts/`. Sections alternate dark (Hero, Who we are, Contact, Footer) and light (What we offer, Selected work), matching the prototype's editorial rhythm. The nav is a transparent floating bar that gets a dark blurred pill once scrolled (`js/main.js` toggles `.is-scrolled` on `#site-header`).

## Local development

```
python3 -m http.server 8000
```

Then open http://localhost:8000/
