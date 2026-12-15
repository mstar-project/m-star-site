# m-star-site

GitHub Pages serves redirects for **https://mstar.stanford.edu/** from `main`.

## Redirects

- The landing page redirects to https://m-star.org/ using `location.replace`
  to preserve the path, query string and fragment. With JavaScript disabled,
  a zero-second meta refresh sends visitors to the site root.
- Pages under `/mstar/` use a zero-second meta refresh. Twelve pages have
  matching destinations. For example, `/mstar/quickstart.html` redirects to
  https://docs.m-star.org/quickstart. The rest go to https://docs.m-star.org/.

GitHub Pages can't issue HTTP 301 redirects for these pages. Each HTML page
declares its destination as the canonical URL and shows a **Continue to M\***
link after two seconds if the browser stays on the page.

We keep `deprecation.js` so browsers with cached copies of the old HTML
can still redirect. The new pages have no external dependencies.

## Editing the live site

Make content changes in the upstream repositories for the
[landing page](https://github.com/mstar-project/mstar-project.github.io) and
[docs](https://github.com/mstar-project/mstar). The editing instructions in
`CONTRIBUTING.md` apply to the upstream blog. Git history retains the old HTML.

## The old mirror workflow

`.github/workflows/mirror.yml` no longer runs on a schedule. Running it
manually requires a confirmation phrase because it **overwrites the redirect
pages** with the upstream blog and docs.
