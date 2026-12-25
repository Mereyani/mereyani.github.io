---
name: Mohamed Mereyani
description: Trilingual (EN / AR-RTL / TR) personal site of a computer engineer; a radiology lightbox hero over an editorial record.
colors:
  ink: "#0b1f2b"          # hero and closing bands (both themes; #0c2230 in dark)
  ink-fg: "#eef4f6"
  ink-muted: "#a9bcc6"
  ink-accent: "#5eead4"   # role line, primary button, current PDF
  bg: "#f5f7f8"           # dark: #081219
  surface: "#ffffff"      # dark: #0e1c25
  tint: "#e9eff2"         # projects band; dark: #0c1922
  fg: "#0b1a24"           # dark: #e8eef1
  muted: "#364650"        # body text; dark: #b2c0c8
  faint: "#56646e"        # meta; dark: #8d9ea8
  line: "#d9e1e6"         # dark: #1d2f3a
  accent: "#0f766e"       # dark: #2dd4bf
typography:
  family: "'Geist Variable', 'IBM Plex Sans Arabic', ui-sans-serif, system-ui, sans-serif"
  hero: "700, clamp(3.5rem, 1rem + 10vw, 9rem), line-height 0.92 (1.15 Arabic), -0.05em"
  page-title: "700, clamp(2.25rem, 1.5rem + 3vw, 3.5rem), project pages"
  wordmark: "700, 1.125rem"
  text-h: "650, clamp(1.75rem, 1.35rem + 1.5vw, 2.5rem)"
  text-body: "1.0625rem / 1.7 (1.9 Arabic)"
  text-sm: "0.875rem"
---

# Design System: Mohamed Mereyani

## Overview (redesign of 2026-12-05)

**Direction: a radiology lightbox.** The owner's work runs from X-ray classifiers to hospital information systems, so the site borrows the lightbox: a deep marine ink panel with a faint grid, cool gallery light for the record, and one teal accent. The redesign followed the owner's request to apply the `gemini-frontend-design` skill and keep the site strictly separate from the plain ATS CV sheet.

- **Header:** one line. Wordmark (stronger than the links), section links (from 60rem), language switch. Fixed; transparent over the hero, then its own surface and hairline once the hero has scrolled away (`data-solid`, set by an IntersectionObserver).
- **Hero:** full-bleed ink from the top edge. The name is the `h1` at monumental size across the width, then the role line in `ink-accent`, the tagline (at most 25 words of support in total) and one primary button: this language's CV PDF. No stats strip, no second button. A scan band passes down the lightbox once on load.
- **Record:** sections are an asymmetric editorial split from 64rem: the `h2` in a 4fr column (sticky), the content in an 8fr column. Sentence-case headings, no eyebrows or uppercase labels.
- **Projects:** a full-width tinted band. A filter control (radio inputs styled as one connected segmented control; CSS `:has()` hides the other rows; the choice is kept in `sessionStorage`) sits beside the heading. Rows: real cover (15rem) or an empty column, then title, area and year, summary, technologies as a plain line, and external links.
- **Closing band:** ink again. CV (all three PDFs as one connected control, the page's own language filled, plus a link to the web version) beside Contact (email at heading size, icons). The footer sits in the band.

## Rules

- **Two families only:** Geist for Latin, IBM Plex Sans Arabic for Arabic. Numbers use `font-variant-numeric: tabular-nums` (`.num`); there is no mono web font. Code in project prose uses the system monospace.
- **Three sizes below the hero:** `--text-h`, `--text-body`, `--text-sm`. Hierarchy inside them comes from weight and colour. The hero `h1`, the project page `h1` and the wordmark are the only other sizes.
- **No decorative chips:** technologies are plain text lines. Bordered or filled shapes are reserved for controls (filter, PDF chooser, primary button).
- **Colour:** teal marks links, focus and the primary action. Domain colours (below) appear only with their text label: filter options, the area line, hover on a project title and thumbnail, key-result rules.
- **Motion:** transitions 160 to 200ms on named properties with `cubic-bezier(0.22, 1, 0.36, 1)`; the hero entrance (700ms rise, once); the hero scan (once); the thumbnail X-ray scan (once per hover); project rows rise in with a `view()` timeline; cross-document view transitions grow a thumbnail into its cover. All of it stops under `prefers-reduced-motion`.
- **RTL:** logical properties only; the hero glow and directional icons mirror under `[dir='rtl']`; Arabic gets no letter-spacing and a looser line-height.
- **Themes:** light and dark follow the system; every token has both values. The ink bands stay dark in both.

## Arabic face and PDFs

On the site, Arabic is set in IBM Plex Sans Arabic (static weights 400–700). It was chosen for a functional reason: of the faces tested (Noto Sans Arabic, Noto Naskh Arabic, Geeza Pro, SF Arabic, IBM Plex Sans Arabic), it is the only one whose text survives Chrome's PDF export intact, so the Arabic CV stays readable by ATS parsers. The Arabic CV sheet itself now uses Segoe UI (see below).

## Domain colours and motion (2026-09-23)

Each project has a `domain` in `src/content/projects.yaml` that sets `--d` / `--d-bg` via `[data-domain]`:

| Domain | Light | Dark |
|---|---|---|
| medical (medical imaging) | #0f766e | #2dd4bf |
| clinical (clinical data) | #be123c | #fb7185 |
| agents (AI tools) | #6d28d9 | #a78bfa |
| hardware (hardware & vision) | #92400e | #fbbf24 |
| security (IoT security) | #1d4ed8 | #60a5fa |

Used for the area line (dot + text), the project filter, row title hover, thumbnail ring and key-result rules. The page ground stays neutral; teal `--accent` still marks links and focus.

Motion, all disabled or reduced under `prefers-reduced-motion`:
- Cross-document view transitions: a project's thumbnail (`view-transition-name: cover-<slug>`) grows into its cover.
- X-ray scan: a band of the domain colour sweeps a thumbnail once per hover/focus.
- Project rows rise in once with a scroll-driven `view()` timeline (filter, not opacity, so hover dimming still works). Keep `animation-timeline` in its own rule: the minifier folds it into the shorthand otherwise.
- The project filter hides the other domains' rows (pure CSS `:has`).


## The CV sheet (2026-11-17, ATS format)

The CV pages (`/cv/`, `/ar/cv/`, `/tr/cv/`) are a print document, not a page of the site. On 2026-11-17 the owner asked for the standard ATS format, which replaced the navy two-column sheet of 2026-10-09 (its sidebar was read before the name and, in layout-based parsers, mixed line by line with the main column).

- **Layout:** one column in reading order. Name, title, then one plain-text contact line (country | phone | email | site | LinkedIn | GitHub; the phone is on the CV by the owner's decision of 2026-12-05; since 2026-12-25 the Arabic line reads سوريا | Syrian number | Turkish number (WhatsApp) | email). No photo, no icons, no pills, no tables.
- **Dates (2026-12-05):** every date sits inline on its entry's meta line with an ASCII hyphen (`Org | Place | 07/2024 - 04/2026`), never in a right-aligned column, which extractors detach. Hyphenated words are wrapped in `.nobr`, because extractors drop a hyphen at a line end.
- **Tracks (2026-12-05):** `src/data/tracks.ts` defines `hybrid` (the public PDFs), `ai-ml` and `software-db`: each picks the profile summary, the projects and the order of skill groups from the same locale files. `npm run cv:tracks` writes the other two to `exports/cv/` (gitignored).
- **Section order (owner's):** Profile, Education, Professional Experience, Research & Publications, Projects, Skills, Languages, References (private build only). No Certificates or Courses sections (owner's decision, 2026-11-17). A project whose repository is already listed under Research is not repeated under Projects.
- **Paper:** the sheet stays white in dark mode too, as it prints. Teal-navy `#0f4c5c` marks the title and section heads only.
- **Face:** Arial for EN/TR. The Arabic sheet uses Segoe UI (2026-12-05): tested against Arial, Tahoma, Times New Roman and IBM Plex Sans Arabic, it was the only face whose Arabic reads correctly in both poppler and pypdf (Arial gave Persian letter forms in pypdf, Plex reversed word order). It falls back to IBM Plex Sans Arabic where Segoe UI is missing. Check the text layer after any font change: `pdftotext -enc UTF-8 public/cv/Mohamed-Mereyani-CV-AR.pdf -` (poppler) and, on macOS, `scripts/pdf-text.js`.
- **ATS rules kept:** no letter-spacing on headings, plain `|` separators, dates on the entry's first line, standard section names.
- **Page gate:** `npm run cv` (macOS, Windows or Linux; set `CHROME` if the browser is elsewhere) prints each page with headless Chrome and fails unless every PDF is exactly one A4 page. The private build adds referees and must also fit.
- **Second Arabic version (2026-12-25):** `/ar/cv/identity/`, on the owner's request, for human readers. Two columns, IBM Plex Sans Arabic, colours read off the official palette sheet of syrianidentity.sy (archived): Forest `#002623`, Emerald Shadow `#054239`, Golden Wheat `#b9a779`, Ivory Mist `#edebe0`, Charcoal, Stone. Gold text only on green (2.4:1 on white). No emblem, and no brown (Antique Sand). The ATS sheet is unchanged and stays the default. The greens were checked on 2026-12-25 against live government sites: moad.gov.sy sets its header in `#002623` with `#b9a779`, mofaex.gov.sy uses `#054239`. This version alone carries the Quran section (`cv.quran` in `ar.ts`), at the owner's request; it opens the main column. Its heading القرآن الكريم must stay the most honoured element of the page (owner): Amiri Bold 26pt, the largest text on the sheet, Emerald on ivory `#f7f3ea` between gold rules, with equal clear space above and below the ink (1.65mm, measured in the PDF; re-measure after any change of size). The header is `#0b6456`, a mid green from mofaex.gov.sy: the official darker greens were too dark for the owner on large areas, and Mountain Teal `#428177` cannot carry gold (1.9:1). The job title is a saturated gold `#f2cc6b`; Golden Wheat is for lines only. A star ornament was tried and dropped at his request. Reviewed by independent design reviewers on 2026-12-25.
- **Separation:** the sheet keeps its own tokens and face; the site's heading styles are reset inside `.cv`. After any change to `global.css`, compare the `pdftotext` output of the new PDFs with the committed ones.
