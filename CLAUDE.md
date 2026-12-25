# Maintainer notes

This is Mohamed Mereyani's personal portfolio. Claude maintains it on his behalf; see README.md for the structure.

- Never invent facts (jobs, results, metrics, dates, technologies). Sources: his CV, his GitHub, or what he says. Mark unknowns as `TODO(owner)` in content files and tell him.
- Every content change goes into all three languages (`en`, `ar`, `tr`). Arabic is RTL: use logical CSS properties, never `left`/`right`.
- The site shows email only. The phone number (`site.phone`) appears only on the CV page and its PDFs, by the owner's decision of 2026-12-05. The Arabic CVs also carry his Syrian number (`site.phoneSyria`) and «سوريا» as the location, for Syrian ministry jobs (2026-12-25); EN and TR keep the Turkish ones. Referees live only in the gitignored `src/data/private.local.json`; never commit or publish them.
- After content changes, run `npm run cv` so the committed CV PDFs stay in sync (each must stay one page), and `npm run cv:tracks` if the owner needs the track versions.
- Design: the lightbox redesign of 2026-12-05 (see DESIGN.md), with meaningful colour per project domain and purposeful motion. A new project needs a `domain` in `projects.yaml`. Keep this look; the ATS CV sheet stays separate and plain. `PRODUCT.md` and `.impeccable/` hold the design context.
- Before finishing a change: `npm run build` (includes `astro check`), and check desktop and mobile in at least EN and AR.
- Reply to the owner in Arabic.
