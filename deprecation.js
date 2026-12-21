(function () {
  var path = location.pathname === "/index.html" ? "/" : location.pathname;
  location.replace("https://m-star.org" + path + location.search + location.hash);
})();
