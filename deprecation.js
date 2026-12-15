/*
 * Redirect for the frozen mstar.stanford.edu copy of the M* site.
 * Sends visitors straight to the same page on https://m-star.org, or to
 * https://docs.m-star.org for the old /mstar/ docs pages.
 */
(function () {
  var NEW_ORIGIN = "https://m-star.org";
  var DOCS_ORIGIN = "https://docs.m-star.org";
  // Old Sphinx doc pages that exist on docs.m-star.org under the same name
  // (without .html). Every other /mstar/ page goes to the docs home page.
  var DOCS_PAGES = ["adding_models", "api", "architecture", "asr", "clients",
    "environment_variables", "evaluation", "installation", "metrics", "models",
    "quickstart", "serving"];

  var path = location.pathname;
  var isDocs = path === "/mstar" || path.indexOf("/mstar/") === 0;
  var target;
  if (isDocs) {
    var slug = path.replace(/^\/mstar\/?/, "").replace(/\.html$/, "");
    target = DOCS_ORIGIN + "/" + (DOCS_PAGES.indexOf(slug) !== -1 ? slug : "");
  } else {
    target = NEW_ORIGIN + path + location.search + location.hash;
  }

  location.replace(target);
})();
