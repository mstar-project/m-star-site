/*
 * Deprecation notice for the frozen mstar.stanford.edu copy of the M* site.
 * Shows a banner and sends visitors to the same page on https://m-star.org
 * after a short countdown. Visitors can go now or stay on this frozen copy.
 */
(function () {
  var NEW_ORIGIN = "https://m-star.org";
  var DELAY_SECONDS = 5;
  var target = NEW_ORIGIN + location.pathname + location.search + location.hash;

  function show() {
    var bar = document.createElement("div");
    bar.id = "mstar-deprecation-banner";
    bar.setAttribute("role", "alert");
    bar.style.cssText = [
      "position:sticky", "top:0", "z-index:2147483647", "margin:0",
      "padding:12px 16px", "background:#8c1515", "color:#fff",
      "font:15px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif",
      "text-align:center", "box-shadow:0 2px 6px rgba(0,0,0,.25)"
    ].join(";");

    var linkStyle = "color:#fff;font-weight:600;text-decoration:underline;margin:0 6px";
    bar.innerHTML =
      "<strong>This site has moved.</strong> mstar.stanford.edu is deprecated and no longer updated. " +
      "The M* site now lives at <a style=\"" + linkStyle + "\" href=\"" + target + "\">m-star.org</a>. " +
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
