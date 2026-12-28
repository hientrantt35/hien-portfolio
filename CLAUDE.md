# Hien's portfolio — notes for Claude

Static site (plain HTML + CSS, no build step), deployed on Vercel. Preview locally with `python3 -m http.server 4173`.

## Current site (Dec 28, 2026)
- Pages: `index.html`, `about.html`, `work/{honda,aeon,upwell}-case-study.html`. Source of the copy and desktop layout: claude.ai artifact https://claude.ai/artifact/V4gKVjMao2CiZZws8SbxP2 (slug e343584c-442b-4271-92a7-447205d64a79). Read its latest version before changing pages: Hien edits there.
- Home: styles inline in `index.html` (1512 canvas scaled with rem), phones and small tablets (up to 832px) in `css/home-mobile.css`.
- About and case studies: `css/v4.css` + `js/v4.js`; phones (up to 640px) in `css/mobile.css`.
- Header (logo, name, links, menu) is shared by all pages: `css/nav.css`, same markup everywhere, fixed px (never rem, Home's rem follows the window).
- `js/mobile.js`: full-screen menu and the dots under swipe rails. `js/contact.js`: Contact link scrolls to the footer buttons.
- Tokens: "Design system 12/27" (`--color-*`, `--space-*`, `--radius-*`). Use the variables, no new hex values. Mobile design: Figma page "Final check · Dec 24", frames "… · Mobile 390".
- Large screenshots are WebP (quality 88). Run a browser check at 390, 768 and 1512 after changes; no page may scroll sideways.

## Rules
- Copy: don't invent metrics or results; Hien notices AI-sounding copy (avoid lists of three, repeated sentence shapes).
- Hien writes in Vietnamese or English: reply in the language of her latest message.
