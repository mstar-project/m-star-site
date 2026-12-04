# m-star-site

**Frozen, deprecated** copy of the M\* website, served at **https://mstar.stanford.edu/**.

The live site is **https://m-star.org/**, served directly from the upstream repos:

- **Blog** — [`mstar-project/mstar-project.github.io`](https://github.com/mstar-project/mstar-project.github.io) (`main`) → `/`
- **Docs** — [`mstar-project/mstar`](https://github.com/mstar-project/mstar) (`gh-pages`) → `/mstar/`

Edit content in those repos, not here.

## What this repo does now

Every page here carries a deprecation notice that points visitors to the live
site: blog pages go to the same path on m-star.org, and docs pages under
`/mstar/` go to https://docs.m-star.org/ (the matching page where one exists,
e.g. `/mstar/quickstart.html` → `/quickstart`, otherwise the docs home page):

- a `<link rel="canonical">` to the m-star.org URL, so search engines move ranking there;
- `deprecation.js`, which shows a banner and redirects after 10 seconds (visitors can
  click *Stay on old site* to cancel);
- a `<noscript>` meta refresh that does the same redirect without JavaScript.

GitHub Pages cannot send HTTP redirects or custom headers, so these in-page
mechanisms stand in for a 301.

`CNAME` is `mstar.stanford.edu`.

## The old mirror workflow

`.github/workflows/mirror.yml` (*Mirror site (DEPRECATED)*) used to re-sync this
repo from upstream every hour. Its schedule has been removed and it is kept only
for reference. Running it manually requires typing a confirmation phrase,
because a sync **erases the deprecation notice** from every page.
