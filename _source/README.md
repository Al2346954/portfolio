# Source of the site

The pages in the repo root are built from this folder. Do not edit the built pages by hand.

- `src/studies.ts` holds every problem: its text, figures, marks and sources.
- `src/Home.tsx` and `src/StudyPage.tsx` lay the pages out with the design system's components.
- `assets/` holds the pictures.
- The look comes from the design system repo (`Al2346954/albert-design-system`), expected in a folder beside this repo, or wherever `DS_DIR` points.

Problems are hidden unless their entry has `shown: true`. The site shows cases (`src/CasePage.tsx`) and a menu (`src/SiteMenu.tsx`).

To add a problem: add an entry at the end of the list in `src/studies.ts`, put its picture (if any) in `assets/`, then run `npm install` once and `npm run deploy`, and commit.

Nothing from Albert's employer goes in this repo.

## Open

- Decidim surveys case: no user test yet, so the page has no result. Raise this whenever the portfolio is reviewed.
