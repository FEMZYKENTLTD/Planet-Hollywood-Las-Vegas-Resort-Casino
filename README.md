# Planet Hollywood Las Vegas Resort & Casino — proposed website concept

A complete, static React website concept by **KERIFEM DIGITAL VENTURES**, prepared from the supplied Google Maps listing. It is **not an official Planet Hollywood or Caesars Entertainment website**, and this work does not imply an existing client relationship.

- **Repository:** [FEMZYKENTLTD/Planet-Hollywood-Las-Vegas-Resort-Casino](https://github.com/FEMZYKENTLTD/Planet-Hollywood-Las-Vegas-Resort-Casino)
- **Intended GitHub Pages URL:** <https://femzykentltd.github.io/Planet-Hollywood-Las-Vegas-Resort-Casino/>
- **Verified source:** [Google Maps listing supplied for this assignment](https://maps.app.goo.gl/9HFfdGG4ahaVFjTg6)
- **Source review date:** 13 December 2026

## What is included

- Five linked, responsive pages: Overview, Stay & arrival, Resort amenities, Photos, and Location & contact.
- A guest journey from the property summary to stay details, amenities, the map listing, phone call, or the business website linked by Google Maps.
- Listing-based check-in/check-out times, address, category, phone number, description, and amenity labels.
- A small photo selection embedded from Google Maps' image CDN and linked back to the listing. The concept does not claim ownership of these images; obtain permission or replace them with licensed assets before broader commercial use.
- SEO titles and descriptions for each page, canonical/Open Graph metadata, `public/sitemap.xml`, `public/robots.txt`, and a custom SVG favicon/social card.
- GitHub Pages Actions deployment, plus Netlify and optional Vercel static-host configuration.
- No database, backend, API keys, paid API, login, enquiry form, payment, or booking system. Call links open the phone dialler; the official-site link leaves this static site. No request is represented as processed here.

## Run locally

Requirements: Node.js 22 (see `.nvmrc`) and npm.

```bash
npm ci
npm run dev
```

Vite prints the local development URL. The dev server binds to `0.0.0.0` for preview environments.

## Build and quality checks

```bash
npm run typecheck
npm run lint
npm test
npm run check:links
npm run check:responsive
npm run build
```

For a GitHub Pages project site build (the repository-name path is included):

```bash
npm run build:pages
```

The production files are written to `dist/`. Netlify and Vercel use the regular root-based `npm run build` command.

## Deployment

### GitHub Pages (preferred)

The workflow in `.github/workflows/deploy-pages.yml` is configured to build and publish `dist/` on pushes to `main`, or by manual dispatch. It uses GitHub's Pages deployment actions; no secrets or paid services are required. The `build:pages` script uses this repository's current project path.

**Current deployment status:** the source branch is pushed, but GitHub Pages is not yet live. The first Actions run completed the build and failed at **Configure Pages**. The GitHub API denied the attempt to enable Pages (`403 Resource not accessible by integration`). A repository admin must enable **Settings → Pages → Build and deployment → GitHub Actions**, then rerun the workflow (or merge this branch to `main`). The run is [here](https://github.com/FEMZYKENTLTD/Planet-Hollywood-Las-Vegas-Resort-Casino/actions/runs/49103619482). No Vercel project exists for this site, so none was created; Netlify configuration is included but not deployed.

After Pages is enabled, verify the successful Actions run and the intended URL above. If the repository is renamed or a custom domain is configured, update the Vite base path, each HTML canonical/Open Graph URL, `public/sitemap.xml`, and `public/robots.txt` together.

### Netlify

Import the repository and use the checked-in `netlify.toml` (`npm run build`, publish `dist`). No functions or environment variables are needed.

### Vercel

`vercel.json` is included for a static Vite deployment if an existing Vercel project/capacity is available. It does not create an account or purchase a plan.

## Source and accuracy limitations

See [`docs/source-verification.md`](docs/source-verification.md) for the business verification record and explicit unknowns. All property facts shown on the site are drawn from the supplied Google Maps listing. The linked official website is used only as a handoff destination; its content was not used as a factual source. General operating hours, room types, live rates, booking inventory, email, and additional claims are not invented. The listing showed guest check-in at **4:00 PM** and check-out at **11:00 AM**, but no general daily opening hours in the fetched view.

This is a proposed concept, not a representation that Planet Hollywood or Caesars commissioned, approved, or currently operates this website. The footer and page metadata repeat that distinction.
