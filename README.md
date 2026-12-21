# m-star-site

Redirects **https://mstar.stanford.edu/** directly to **https://m-star.org/**.

The live M\* site and documentation are maintained in:

- **Website & blog:** [`mstar-project/mstar-project.github.io`](https://github.com/mstar-project/mstar-project.github.io) → https://m-star.org/
- **Documentation:** [`mstar-project/mstar`](https://github.com/mstar-project/mstar) → https://docs.m-star.org/

## How this works

- `index.html` and `404.html` redirect every path, query string, and hash on `mstar.stanford.edu` immediately to the same URL on `https://m-star.org` (which in turn forwards legacy `/mstar/*` docs links to `https://docs.m-star.org`).
- `index.html` preserves OpenGraph/Twitter metadata, the canonical link, and the Google Search Console verification tag.
- `deprecation.js` is kept as an immediate redirect for browsers with cached HTML from the previous site.
- `mstar.pdf` is kept so direct non-browser PDF links continue to resolve.
- The pre-cleanup snapshot of the old site is preserved at the git tag `archive-old-site`.

Keep this repository **public** with `CNAME` (`mstar.stanford.edu`) intact so GitHub Pages continues serving the redirect and renewing HTTPS certificates (this continues working even if the repository is archived).
