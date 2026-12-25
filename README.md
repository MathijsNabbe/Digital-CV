# Digital CV

[![Deploy](https://github.com/MathijsNabbe/Digital-CV/actions/workflows/deploy.yml/badge.svg)](https://github.com/MathijsNabbe/Digital-CV/actions/workflows/deploy.yml)

One-page resume built with Vue and Vite, published at [mathijsnabbe.nl](https://mathijsnabbe.nl).

## Editing the resume

All content is in [`src/data/career.json`](src/data/career.json). The website, the printed version and the page metadata are built from it.

| Field | What it does |
|-------|--------------|
| `profile` | Name, job title and social links |
| `defaultCategories` | Categories that are on when the page opens |
| `skills` | Groups of skills; the section is hidden while this is empty |
| `work` | Companies, each with one or more jobs |
| `education` | Education and certificates, sorted newest first automatically |

- Every job, skill group and education item needs at least one entry in `categories`. New categories get a button automatically.
- Dates are `mm-yyyy`. Leave out `end` for something that is still running. Jobs without an `end` are also listed under "Current roles" in the sidebar, whatever categories are on.
- Education uses either a single `date`, or `start` and `end`.

```json
"skills": [
  { "title": "Backend", "items": ["C#", ".NET"], "categories": ["Development"] }
]
```

The profile photo is `src/images/profile.jpg`. It is shown in full, never cropped.

## Development

Requires Node 24.

```sh
npm install
npm run dev      # local preview
npm test         # checks the filters and the dates and categories in career.json
npm run build    # type check and production build
```

The design rules are in [`design-system/MASTER.md`](design-system/MASTER.md).

## Deployment

A push to `main` runs the tests, builds the site and publishes it to GitHub Pages. In the repository settings, Pages must use **GitHub Actions** as its source, with `mathijsnabbe.nl` as the custom domain.
