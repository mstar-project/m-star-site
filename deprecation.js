/*
 * Deprecation notice for the frozen mstar.stanford.edu copy of the M* site.
 * Shows a banner and sends visitors to the same page on https://m-star.org
 * after a short countdown. Visitors can go now or stay on this frozen copy.
 */
(function () {
  var NEW_ORIGIN = "https://m-star.org";
  var DOCS_ORIGIN = "https://docs.m-star.org";
  var DELAY_SECONDS = 10;
  // Old Sphinx doc pages that exist on docs.m-star.org under the same name
  // (without .html). Every other /mstar/ page goes to the docs home page.
  var DOCS_PAGES = ["adding_models", "api", "architecture", "asr", "clients",
    "environment_variables", "evaluation", "installation", "metrics", "models",
    "quickstart", "serving"];

  var path = location.pathname;
  var isDocs = path === "/mstar" || path.indexOf("/mstar/") === 0;
  var target, label;
  if (isDocs) {
    var slug = path.replace(/^\/mstar\/?/, "").replace(/\.html$/, "");
    target = DOCS_ORIGIN + "/" + (DOCS_PAGES.indexOf(slug) !== -1 ? slug : "");
    label = "docs.m-star.org";
  } else {
    target = NEW_ORIGIN + path + location.search + location.hash;
    label = "m-star.org";
  }

  function show() {
    var bar = document.createElement("div");
    bar.id = "mstar-deprecation-banner";
    bar.setAttribute("role", "alert");
    bar.style.cssText = [
      "position:sticky", "top:0", "z-index:2147483647", "margin:0",
      "padding:12px 16px", "background:#fff", "color:#111",
      "font:15px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif",
      "text-align:center", "border-bottom:1px solid #111",
      "box-shadow:0 2px 6px rgba(0,0,0,.08)"
    ].join(";");

    var linkStyle = "color:#111;font-weight:600;text-decoration:underline;margin:0 6px";
    bar.innerHTML =
      "<strong>This site has moved.</strong> mstar.stanford.edu is deprecated and no longer updated. " +
      (isDocs ? "The M* docs now live at " : "The M* site now lives at ") +
      "<a style=\"" + linkStyle + "\" href=\"" + target + "\">" + label + "</a>. " +
      "<span id=\"mstar-deprecation-status\">Redirecting in <span id=\"mstar-deprecation-count\">" +
      DELAY_SECONDS + "</span>s…</span> " +
      "<a href=\"#\" id=\"mstar-deprecation-stay\" style=\"" + linkStyle + "\">Stay on old site</a>";

    document.body.insertBefore(bar, document.body.firstChild);

    var remaining = DELAY_SECONDS;
    var countEl = document.getElementById("mstar-deprecation-count");
    var timer = setInterval(function () {
      remaining -= 1;
      if (countEl) countEl.textContent = String(remaining);
      if (remaining <= 0) {
        clearInterval(timer);
        location.replace(target);
      }
    }, 1000);

    document.getElementById("mstar-deprecation-stay").addEventListener("click", function (e) {
      e.preventDefault();
      clearInterval(timer);
      var status = document.getElementById("mstar-deprecation-status");
      if (status) status.textContent = "Auto-redirect cancelled.";
      this.style.display = "none";
    });
  }

  if (document.body) show();
  else document.addEventListener("DOMContentLoaded", show);
})();
