(function () {
  "use strict";
  var faelle = Array.prototype.slice.call(document.querySelectorAll(".fall"));
  var zahl = document.getElementById("zahl");
  var wahl = { g: "alle", w: "alle" };

  function filtern() {
    var n = 0;
    faelle.forEach(function (f) {
      var okG = wahl.g === "alle" || f.dataset.g.split(" ").indexOf(wahl.g) > -1;
      var okW = wahl.w === "alle" || f.dataset.w.split(" ").indexOf(wahl.w) > -1;
      f.hidden = !(okG && okW);
      if (okG && okW) n++;
    });
    zahl.textContent = n === 0 ? "Keine Fälle für diese Kombination – wähle einen anderen Filter." : (n === 1 ? "1 Fall" : n + " Fälle");
  }

  function chips(id, key) {
    var box = document.getElementById(id);
    if (!box) return;
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      box.querySelectorAll("button").forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      wahl[key] = b.dataset.f;
      filtern();
    });
  }
  chips("fg", "g");
  chips("fw", "w");

  // Navigation: aktiven Abschnitt markieren
  var links = Array.prototype.slice.call(document.querySelectorAll("#nav a"));
  var ziele = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a, i) { a.classList.toggle("on", ziele[i] === e.target); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ziele.forEach(function (z) { if (z) io.observe(z); });
  }

  // Zeitleiste: Einträge beim Scrollen einblenden
  var punkte = document.querySelectorAll(".zp");
  if ("IntersectionObserver" in window && punkte.length) {
    document.documentElement.classList.add("js");
    var zio = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("sicht"); zio.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    punkte.forEach(function (p) { zio.observe(p); });
  }

  // Teilen
  var share = document.getElementById("share");
  if (share) {
    share.addEventListener("click", function () {
      var daten = { title: document.title, url: location.href.split("#")[0] };
      if (navigator.share) {
        navigator.share(daten).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(daten.url).then(function () {
          share.textContent = "Link kopiert";
          setTimeout(function () { share.textContent = "Seite teilen"; }, 2000);
        });
      }
    });
  }
})();
