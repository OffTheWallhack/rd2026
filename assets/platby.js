/* Platby na titulke (cenník #cennik).
   Sem vlož Stripe Payment Linky. Kým je link prázdny, tlačidlo vedie na WhatsApp s hotovou správou.
   Keď link vyplníš, pri balíku sa ukáže „Zaplatiť kartou“ a vedľa „Chcem faktúru“ (WhatsApp).
   V Stripe nastav po zaplatení presmerovanie na: https://durica.si/dakujem/?p=KLUC
   (napr. https://durica.si/dakujem/?p=start). */
window.PLATBY = {
  "hodina": "",        // Hodina s AI, 50 €
  "start": "",         // AI štart, 150 €
  "mobil": "",         // Bezpečný mobil pre rodičov, 69 €
  "ucty": "",          // Zabezpečím ti účty, 49 €
  "poukaz-mobil": "",  // darčekový poukaz: Bezpečný mobil pre rodičov, 69 €
  "poukaz-start": ""   // darčekový poukaz: AI štart, 150 €
};

(function () {
  var RD = window.RD; if (!RD) return;
  var HI = { sk: "Ahoj Robo, ", en: "Hi Robo, " };
  var T = {
    pay: { sk: "Zaplatiť kartou", en: "Pay by card" },
    inv: { sk: "Chcem faktúru", en: "I want an invoice" },
    order: { sk: "Objednať", en: "Order" },
    msgOrder: { sk: "chcem {n} ({p}). Kedy by si mal čas?", en: "I’d like {n} ({p}). When are you free?" },
    msgInv: { sk: "chcem {n} ({p}) a zaplatím na faktúru. Kedy by si mal čas?", en: "I’d like {n} ({p}) and I’ll pay by invoice. When are you free?" },
    msgGift: { sk: "chcem {n} ({p}). Poukaz bude pre: ", en: "I’d like {n} ({p}). The voucher is for: " },
    msgQuote: { sk: "chcel by som {n}. Ide o: ", en: "I’d like {n}. It’s about: " }
  };
  function txt(t, el, l) {
    var n = (l === "en" && el.getAttribute("data-name-en")) || el.getAttribute("data-name") || "";
    return t[l].replace("{n}", n).replace("{p}", el.getAttribute("data-price") || "");
  }
  function wa(t, el, l) { return RD.waHref(txt(t, el, l), HI); }
  function count(path) { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: path, title: path, event: true }); }
  function btn(cls, href, label, ev, blank) {
    var a = document.createElement("a"); a.className = cls; a.href = href;
    if (blank) { a.target = "_blank"; a.rel = "noopener"; }
    if (typeof label === "string") a.textContent = label; else a.appendChild(label);
    a.addEventListener("click", function () { count(ev); });
    return a;
  }

  var items = [].slice.call(document.querySelectorAll("[data-pay]"));
  function render(l) {
    items.forEach(function (el) {
      var key = el.getAttribute("data-pay"), link = (window.PLATBY || {})[key] || "";
      var go = el.querySelector(".o-go"); if (!go) return;
      var first = go.querySelector(".btn");
      var small = first && first.classList.contains("btn-sm") ? " btn-sm" : "";
      if (el.hasAttribute("data-single")) {
        // darčekový poukaz: jedno tlačidlo, popis ostáva
        first.href = link || wa(T.msgGift, el, l);
        if (link) { first.removeAttribute("target"); first.removeAttribute("rel"); } else { first.target = "_blank"; first.rel = "noopener"; }
        if (!first.dataset.bound) { first.dataset.bound = "1"; first.addEventListener("click", function () { count((link ? "platba/" : "objednavka/") + key); }); }
        return;
      }
      go.textContent = "";
      if (el.hasAttribute("data-quote")) {
        go.appendChild(btn("btn" + small, wa(T.msgQuote, el, l), l === "en" ? "Let’s talk" : "Poďme sa baviť", "objednavka/" + key, true));
      } else if (link) {
        go.appendChild(btn("btn btn-dark" + small, link, T.pay[l], "platba/" + key, false));
        go.appendChild(btn("btn" + small, wa(T.msgInv, el, l), T.inv[l], "objednavka/" + key + "/faktura", true));
      } else {
        go.appendChild(btn("btn btn-dark" + small, wa(T.msgOrder, el, l), T.order[l], "objednavka/" + key, true));
      }
    });
  }
  RD.onLang(render);
})();
