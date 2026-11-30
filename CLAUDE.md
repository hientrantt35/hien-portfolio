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
