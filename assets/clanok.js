/* články: kopírovanie promptov a posuvník ceny. Zvyšok vysvetliviek funguje bez JavaScriptu (assets/clanok.css). */
(function () {
  var en = function () { return document.documentElement.lang === "en"; };
  document.querySelectorAll("blockquote.cp").forEach(function (q) {
    var b = document.createElement("button"); b.type = "button"; b.className = "btn"; b.textContent = en() ? "Copy" : "Kopírovať";
    b.addEventListener("click", function () {
      var t = q.cloneNode(true); t.querySelector("button").remove();
      navigator.clipboard.writeText(t.textContent.trim().replace(/^„|“$/g, "")).then(function () { b.textContent = en() ? "Copied" : "Skopírované"; setTimeout(function () { b.textContent = en() ? "Copy" : "Kopírovať"; }, 1600); });
    });
    q.appendChild(b);
  });
  document.querySelectorAll(".v-ce").forEach(function (v) {
    var r = v.querySelector("input"), a = v.querySelector(".a"), b = v.querySelector(".b");
    function p() { a.textContent = r.value + " " + v.dataset.j; b.textContent = (r.value * v.dataset.c).toFixed(2).replace(".", ",") + " " + v.dataset.m; }
    r.addEventListener("input", p); p();
  });
})();
