# Hien's portfolio — notes for Claude

Static site (plain HTML + CSS, no build step), deployed on Vercel. Preview locally with `python3 -m http.server 4173`.

## V3 redesign (branch `v3-redesign`)
- Pages: `index.html`, `about.html`, `work/honda-case-study.html`, `work/aeon-case-study.html`. The old CSS (`css/style.css`, `css/about.css`, `css/aeon.css`, `css/honda.css`, `css/responsive.css`) is no longer used by any V3 page.
- About is told as questions across the counter (Japan → Vietnam → New York); the name is revealed only here. The "What now?" beat still needs Hien's words (`.field.missing`).
- All V3 styling lives in `css/v3.css`; the case-study menu script is `js/v3.js`. Fonts are self-hosted in `fonts/` (Host Grotesk = voice, Be Vietnam Pro = practical text, handles Vietnamese).
- Design decisions and their reasons are in Hien's project folder (`00 Portfolio (Ver 2.0)`: PROJECT.md, DESIGN-SYSTEM.md, CASE-STUDY-IMAGES.md) and the Claude project doc "V3-HOMEPAGE-DIRECTION.md". Figma is no longer the source of truth; the code is.

## Rules
- Palette "Cà phê vườn": use the CSS variables, never new hex values. Kraft field = process output, sage field = result. Olive = actions + footer. Marigold (`--joy`) only for tiny accents, never text on cream.
- Spacing: 8px base; 56 inside a section, 160 between chapters, 240 where the grid changes.
- Grid: 12 columns for title/overview, 5 for the case study (col 1 = sticky menu, cols 2–4 text, cols 2–5 images).
- Case study images come from `uploads/`; slots without an image use `.field.missing` with what is needed.
- Copy: don't invent metrics or results; Hien notices AI-sounding copy (avoid lists of three, repeated sentence shapes).
- Hien writes in Vietnamese or English: reply in the language of her latest message.

## Artifact preview
The V3 pages are also published as a claude.ai artifact for design review: slug `ba5d0773-3a06-4e26-a37e-b781fd108669` (https://claude.ai/artifact/Q1kZ2CCqX9Ps4hiJuyuSXz). Republish the changed files to the same slug (publish_files, mode patch) instead of making a new artifact.

## Final homepage (Dec 24, 2026 — branch `home-final-dec24`)
- `index.html` is the final Home (approved by Hien): ribbon hero with headline + subline, an autoplaying "Selected work" section (each project ~4.2 s, 0.5 s wipe: facts highlight in turn, then a left→right wipe to the next; titles and fact labels reveal on entry), and the "Pull up a stool." footer.
- Its styles are in `css/home.css` and its script in `js/home.js` (project data at the top of the file); art in `img/home/`, extra fonts Host Grotesk static 400/500/700/700i and Urbanist 500 in `fonts/`. It does not use `css/v3.css`; the other pages still do.
- Design source: claude.ai artifact https://claude.ai/artifact/V4gKVjMao2CiZZws8SbxP2 (slug e343584c-442b-4271-92a7-447205d64a79) and the Claude project doc FEATURED-TURNTABLE-WF-DEC16.md. Layout is a 1512-wide canvas scaled with the viewport (desktop only for now).
- Other pages (Dec 24): `about.html` and `work/{honda,aeon,upwell}-case-study.html` are the v4 pages (from v4 preview artifact 6da4dbc5-4959-409a-a34f-2d1c782b268f), styled by `css/v4.css` + `js/v4.js`, assets in `img/v4/`, `media/`, `uploads/upwell/`. All four Home CTAs link to them. `css/v3.css`/`js/v3.js` are no longer used by any page. The Honda street photo for the "More works" card is `img/v4/honda-street.jpg` (re-exported from Figma; the original PNG was 4.5 MB).
