# Mark Two Homepage Rebuild — Design Spec

Date: 2026-08-13

## Problem

`www.marktwo.se` currently runs on WordPress via one.com. Constant plugin/core updates and security exposure make it a maintenance burden disproportionate to what the site needs to do. The content itself is also generic filler ("Revolutionize Your User Experience," "Next generation of thinking") that doesn't reflect real work.

## Purpose

Primarily a **credibility anchor**: when a recruiter or hiring manager looks up Marcus Hansson (currently job-hunting) and sees Mark Two AB on his CV, this site should back up those claims with real, specific, verifiable work. A secondary, non-primary goal is that it may also surface occasional consulting inquiries — but the site is not a lead-generation or sales tool, and should not read like one.

## Positioning & Voice

Mark Two is presented as "we" — a small, real consultancy with Marcus Hansson and Hazel Hanus-Haim as its core team, open to bringing in additional sub-consultants for larger engagements. Tone is grounded and specific (real clients, real outcomes), not hype-driven marketing speak.

## Scope

One-page site (single scroll, anchor-linked nav), English only, no CMS, no blog, no subpages beyond the single page.

### Sections (in order)

1. **Hero** — wordmark nav + grounded headline/subhead (replacing the current vague "Next generation of thinking" copy)
2. **Who we are** — short, personal paragraph humanizing Marcus & Hazel as a team, mentioning openness to bringing in sub-consultants for larger engagements
3. **What we offer** — five services distilled from combined experience:
   1. AI Product Strategy & Adoption — GenAI-to-production advisory, workshops, enterprise LLM scoping
   2. Product Ownership & Agile Delivery — roadmaps, backlog, SAFe/Agile in regulated environments
   3. UX Strategy & Design — UX leadership, research, accessibility, design systems
   4. Digital Transformation & Change — process redesign, adoption, cross-functional delivery
   5. Marketing & Communications Strategy — omni-channel comms, content, brand
4. **Team** — brief bios with real credentials and LinkedIn links:
   - **Marcus Hansson** — Product & AI Consultant. 20+ years in digital/data/AI product leadership; currently advising on AI adoption (Axontech), previously UX Lead for Sweden's national healthcare ID platform (Inera) and digital transformation for MKB Fastigheter. MSc HCI.
   - **Hazel Hanus-Haim** — UX, Marketing & Communications Consultant. 20 years bridging UX and brand communications; UX Director for Samsung Nordic/Cheil, 6 years leading UX/IA for Sony Mobile's 60+ global sites.
   - Headshots: sourced from each person's own LinkedIn profile photo (captured with consent from both). Placeholder avatars used in scaffolding until the real image files are placed in `/assets/images/`.
5. **Selected work** — the 3 existing case studies from the current site, kept and lightly refreshed:
   - Inera Design System
   - Re-design of SITHS (national healthcare e-ID)
   - Re-design of MKB service reports
6. **Contact** — simple form (name, email, message). Copy stays neutral/informational — no "Book a call," no pricing prompts, no lead-capture pressure. Spam protection via a honeypot field and by not exposing raw email addresses in scrapable text.

## Visual Design

Keep the current visual identity as the working baseline:
- Near-black background (~`#1e1e1e`), off-white text, teal/mint accent (~`#3ab097`)
- Angular stencil-style "MARK TWO" wordmark logo (text-based, no icon)

Marcus is developing an updated design system in Figma in parallel. The scaffolding should be built with clean, swappable CSS (design tokens for color/type/spacing) so that once the Figma system is ready, visual updates can be dropped in without restructuring the HTML.

## Technical Approach

- **Stack**: Plain static HTML/CSS/JS. No framework, no build step — simplest for direct editing via Claude Code prompts going forward, and needs no dependency upkeep.
- **Hosting**: Vercel, with `marktwo.se` DNS repointed to it from one.com.
- **Contact form**: Submits to Web3Forms (free tier). No backend code or secrets to maintain. Built-in spam handling, supplemented with a honeypot field.
- **No CMS**: content lives directly in the HTML/CSS source; future edits happen by asking Claude to change the files and redeploy.

## Out of Scope

- Bilingual (Swedish) support
- CMS or admin editing panel
- Blog or per-case-study subpages
- Final visual design system (in progress separately in Figma — this build uses the current dark/teal identity as an interim, swappable baseline)

## Open Follow-ups

- Real headshot image files need to be placed in `/assets/images/` (captured from LinkedIn during this session; file could not be transferred automatically due to local sandbox restrictions on `~/Downloads`).
- Logo: no separate logo file found; the wordmark will be recreated in CSS to match the current stencil-style typeface, unless a source file turns up.
