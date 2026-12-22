/* RD cta: každá appka privedie zákazníka.
   Na stránke appky (vkladá ho tools/build_apps.py):
     <script src="/cta.js" defer data-app="si/stvoril"></script>
   Kto appku naozaj používa (40 s na stránke), tomu sa dole ukáže malá karta
   „Páči sa ti …?“ s tlačidlom na WhatsApp s predvyplnenou správou.
   - pre jednu appku najviac raz za 3 dni, za návštevu webu najviac raz
   - po 15 s bez dotyku sa sama schová, nikdy sa neukáže na celej obrazovke (fullscreen)
   - zobrazenie aj klik sa počítajú v GoatCounter: /cta/<appka>/videl a /cta/<appka>/klik
   - test: pridaj do adresy ?cta=1 a karta sa ukáže hneď */
(function () {
  var me = document.currentScript;
  var APP = (me && me.getAttribute("data-app")) || document.title.split(/[–|-]/)[0].trim();
  var SLUG = APP.toLowerCase().replace(/^si\//, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  var WA = "https://wa.me/421908109541";
  var GC = "https://durica.goatcounter.com/count";
  var DELAY = 40000, HIDE = 15000, DAYS = 3;
  var test = /[?&]cta=1\b/.test(location.search);

  function ls(k, v) {
    try {
      if (v === undefined) return localStorage.getItem(k);
      localStorage.setItem(k, v);
    } catch (e) {}
    return null;
  }
  function ss(k, v) {
    try {
      if (v === undefined) return sessionStorage.getItem(k);
      sessionStorage.setItem(k, v);
    } catch (e) {}
    return null;
  }
  function count(what) {
    try {
      var img = new Image();
      img.src = GC + "?p=" + encodeURIComponent("/cta/" + SLUG + "/" + what) +
        "&t=" + encodeURIComponent("CTA " + APP + " – " + what) + "&e=true&rnd=" + Date.now();
    } catch (e) {}
  }

  var last = +(ls("rd_cta_" + SLUG) || 0);
  if (!test && (Date.now() - last < DAYS * 864e5 || ss("rd_cta_shown"))) return;

  var en = /^en/i.test(document.documentElement.lang || "");
  var T = en ? {
    h: "Like " + APP + "?",
    p: "I built it with AI. I can build something similar for you or your company. The first chat is free.",
    go: "Message me on WhatsApp",
    no: "Not now",
    x: "Close",
    msg: "Hi Robo, I saw " + APP + " on durica.si. I'd like something similar for: "
  } : {
    h: "Páči sa ti " + APP + "?",
    p: "Postavil som to s AI. Spravím niečo podobné aj pre teba alebo tvoju firmu. Prvý rozhovor je zadarmo.",
    go: "Napíš mi na WhatsApp",
    no: "Teraz nie",
    x: "Zavrieť",
    msg: "Ahoj Robo, videl som " + APP + " na durica.si. Chcel by som niečo podobné pre: "
  };

  var reduce = false;
  try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  var css =
    "#rd-cta{position:fixed;z-index:2147483646;left:10px;right:10px;bottom:calc(14px + max(12px,env(safe-area-inset-bottom,0px)));" +
    "max-width:350px;margin-left:auto;box-sizing:border-box;padding:16px 16px 12px;border-radius:24px;overflow:hidden;isolation:isolate;" +
    "background:linear-gradient(165deg,rgba(23,23,28,.9),rgba(9,9,14,.97)),url(/img/brand/wall.webp) 40% 20%/520px;color:#fff;" +
    "font:400 15px/1.45 Barlow,system-ui,-apple-system,'Segoe UI',sans-serif;text-align:left;letter-spacing:0;text-transform:none;" +
    "box-shadow:inset 0 0 0 .5px rgba(255,255,255,.23),inset 0 1px .5px rgba(255,255,255,.4),0 18px 44px -10px rgba(0,0,0,.65);" +
    "opacity:0;transform:translateY(12px) scale(.98);transform-origin:100% 100%;" +
    "transition:opacity .28s cubic-bezier(.23,1,.32,1),transform .28s cubic-bezier(.23,1,.32,1);-webkit-text-size-adjust:100%}" +
    "#rd-cta.on{opacity:1;transform:none}" +
    "#rd-cta.off{opacity:0;transform:translateY(8px) scale(.98);transition-duration:.18s}" +
    "#rd-cta *{box-sizing:border-box;letter-spacing:inherit}" +
    "#rd-cta .rc-d{position:absolute;left:16px;top:14px;width:15px;height:33px}" +
    "#rd-cta b{display:flex;align-items:center;min-height:31px;margin:0 36px 8px 25px;font-size:18px;font-weight:700;line-height:1.25;text-wrap:balance;color:#fff}" +
    "#rd-cta p{margin:0 0 14px;color:#DEDDE3;text-wrap:pretty}" +
    "#rd-cta p a{color:#fff;text-underline-offset:3px;text-decoration-color:rgba(255,255,255,.4)}" +
    "#rd-cta .rc-go{display:flex;align-items:center;justify-content:center;min-height:46px;padding:0 16px;border-radius:23px;" +
    "background:linear-gradient(180deg,#F5181A,#C00305);box-shadow:inset 0 1px 0 rgba(255,255,255,.4);color:#fff;font-weight:700;text-decoration:none;" +
    "transition:transform .14s cubic-bezier(.23,1,.32,1),filter .2s}" +
    "#rd-cta .rc-no{display:block;width:100%;min-height:42px;margin-top:2px;padding:0;border:0;background:none;box-shadow:none;color:#B9B8C0;" +
    "font:inherit;font-size:14px;text-transform:none;cursor:pointer}" +
    "#rd-cta .rc-x{position:absolute;top:6px;right:6px;width:44px;height:44px;padding:0;border:0;background:none;box-shadow:none;color:#B9B8C0;" +
    "font:24px/1 system-ui,sans-serif;cursor:pointer;border-radius:22px}" +
    "#rd-cta .rc-go:active,#rd-cta .rc-no:active,#rd-cta .rc-x:active{transform:scale(.97)}" +
    "#rd-cta a:focus-visible,#rd-cta button:focus-visible{outline:2px solid #FF3B3D;outline-offset:2px}" +
    "@media (hover:hover) and (pointer:fine){#rd-cta .rc-go:hover{filter:brightness(1.1)}#rd-cta .rc-no:hover,#rd-cta .rc-x:hover{color:#fff}}" +
    "@media (prefers-reduced-motion:reduce){#rd-cta,#rd-cta.off{transition:opacity .15s linear;transform:none}}";

  var box, hideT;

  function close(remember) {
    if (!box) return;
    clearTimeout(hideT);
    if (remember) ls("rd_cta_" + SLUG, String(Date.now()));
    box.classList.remove("on");
    box.classList.add("off");
    var b = box;
    box = null;
    setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, reduce ? 160 : 220);
  }

  function show() {
    if (document.fullscreenElement || document.webkitFullscreenElement || document.hidden) {
      setTimeout(show, 10000);
      return;
    }
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);

    box = document.createElement("aside");
    box.id = "rd-cta";
    box.setAttribute("aria-label", T.h);
    box.innerHTML =
      '<button class="rc-x" type="button" aria-label="' + T.x + '">×</button>' +
      '<img class="rc-d" src="/img/brand/duriica-D.svg" alt="">' +
      "<b></b><p></p>" +
      '<a class="rc-go" target="_blank" rel="noopener"></a>' +
      '<button class="rc-no" type="button"></button>';
    box.querySelector("b").textContent = T.h;
    box.querySelector("p").textContent = T.p;
    var go = box.querySelector(".rc-go");
    go.textContent = T.go;
    go.href = WA + "?text=" + encodeURIComponent(T.msg);
    box.querySelector(".rc-no").textContent = T.no;

    go.addEventListener("click", function () { count("klik"); close(true); });
    box.querySelector(".rc-no").addEventListener("click", function () { close(true); });
    box.querySelector(".rc-x").addEventListener("click", function () { close(true); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(true); });
    // kým sa jej niekto dotýka, neschová sa
    box.addEventListener("pointerenter", function () { clearTimeout(hideT); });
    box.addEventListener("focusin", function () { clearTimeout(hideT); });

    document.body.appendChild(box);
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (box) box.classList.add("on"); }); });
    ss("rd_cta_shown", "1");
    ls("rd_cta_" + SLUG, String(Date.now()));
    count("videl");
    hideT = setTimeout(function () { close(false); }, HIDE);
  }

  setTimeout(show, test ? 600 : DELAY);
})();
