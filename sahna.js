/* Kunlik sahna: bugungi 5 ta gap multfilm sahnasida qahramonlar dialogi sifatida (kutubxona rasmlari: lib/) */
(function () {
  var BG = ["saroy", "portal", "zindon", "gor", "qishloq", "tog"], CH = ["malika", "qirol"];
  var CSS = ".sh-card{margin:0 16px 8px;height:120px;border-radius:16px;background-size:cover;background-position:center;position:relative;overflow:hidden;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.18)}" +
    ".sh-card:before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.65),rgba(0,0,0,.1))}" +
    ".sh-card b{position:absolute;left:14px;top:14px;color:#fff;font-size:19px;font-weight:900;text-shadow:0 2px 6px rgba(0,0,0,.6)}" +
    ".sh-card span{position:absolute;left:14px;bottom:14px;background:#58cc02;color:#fff;border-radius:12px;padding:7px 14px;font-weight:900;font-size:14px;border-bottom:3px solid #46a302}" +
    ".sh-card img{position:absolute;right:6px;bottom:0;height:112%}" +
    "#sh{position:fixed;inset:0;z-index:80;background:#000 center/cover no-repeat;display:flex;flex-direction:column;animation:shin .5s}" +
    "@keyframes shin{from{opacity:0}to{opacity:1}}" +
    "#sh .shx{position:absolute;top:calc(12px + env(safe-area-inset-top));left:12px;z-index:3;background:rgba(0,0,0,.45);color:#fff;border:0;border-radius:50%;width:38px;height:38px;font-size:18px;cursor:pointer}" +
    "#sh .shd{position:absolute;top:calc(22px + env(safe-area-inset-top));left:0;right:0;text-align:center;z-index:2}" +
    "#sh .shd i{display:inline-block;width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.4);margin:0 3px}#sh .shd i.on{background:#fff}" +
    "#sh .shc{position:absolute;bottom:0;height:62%;max-width:70%;transition:transform .4s,opacity .4s;filter:drop-shadow(0 6px 14px rgba(0,0,0,.5))}" +
    "#sh .shb{position:absolute;left:14px;right:14px;bottom:calc(18px + env(safe-area-inset-bottom));z-index:3;background:#fff;border-radius:20px;padding:16px;box-shadow:0 6px 24px rgba(0,0,0,.45);animation:shup .35s}" +
    "@keyframes shup{from{transform:translateY(20px);opacity:0}to{transform:none;opacity:1}}" +
    "#sh .shn{font-weight:900;color:#1899d6;font-size:13px;letter-spacing:.04em;text-transform:uppercase}" +
    "#sh .shr{font-size:24px;font-weight:900;color:#222;margin:6px 0 4px;line-height:1.25}#sh .shu{font-size:15px;color:#666}" +
    "#sh .shr button{border:0;background:#e5f6ff;border-radius:50%;width:38px;height:38px;font-size:18px;margin-left:8px;cursor:pointer;vertical-align:middle}" +
    "#sh .shg{margin-top:12px;width:100%;padding:14px;border:0;border-bottom:5px solid #46a302;border-radius:16px;background:#58cc02;color:#fff;font:inherit;font-size:17px;font-weight:900;cursor:pointer}";
  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
  function info() {
    var d = window.DAYS && DAYS[DAY - 1]; if (!d || !d.i || !d.i.length) return null;
    var bg = BG[hash(d.t || String(DAY)) % BG.length];
    return { d: d, bg: "lib/" + bg + ".jpg", c0: "lib/" + CH[DAY % 2] + ".png", c1: "lib/" + CH[(DAY + 1) % 2] + ".png" };
  }
  function esc2(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function open() {
    var I = info(); if (!I) return; var n = 0, L = I.d.i, NAMES = [["Malika", "Qirol"], ["Qirol", "Malika"]][DAY % 2];
    var el = document.createElement("div"); el.id = "sh"; el.style.backgroundImage = "url('" + I.bg + "')"; document.body.appendChild(el);
    function close() { try { speechSynthesis.cancel(); } catch (e) {} el.remove(); }
    function draw() {
      var it = L[n], side = n % 2, last = n === L.length - 1;
      var dots = L.map(function (_, k) { return "<i" + (k <= n ? ' class="on"' : "") + "></i>"; }).join("");
      el.innerHTML = '<button class="shx" aria-label="Yopish">✕</button><div class="shd">' + dots + "</div>" +
        '<img class="shc" src="' + (side ? I.c1 : I.c0) + '" style="' + (side ? "right:-4%" : "left:-4%") + '" alt="">' +
        '<div class="shb"><div class="shn">' + esc2(NAMES[side]) + '</div><div class="shr">' + esc2(it[1]) + '<button aria-label="Eshitish">🔊</button></div><div class="shu">' + esc2(it[2]) + "</div>" +
        '<button class="shg">' + (last ? "Vazifaga o'tamiz ▶" : "Keyingi ▶") + "</button></div>";
      el.querySelector(".shx").onclick = close;
      el.querySelector(".shr button").onclick = function () { try { sayT(it[1]); } catch (e) {} };
      el.querySelector(".shg").onclick = function () { if (last) close(); else { n++; draw(); } };
      try { sayT(it[1]); } catch (e) {}
    }
    draw();
  }
  window.sahnaOpen = open;
  function inject() {
    try {
      var I = info(), u = document.querySelector("#app .unit");
      if (I && u && document.querySelector("#app .path") && !document.querySelector("#app .sh-card")) {
        var c = document.createElement("div"); c.className = "sh-card"; c.style.backgroundImage = "url('" + I.bg + "')";
        c.innerHTML = "<b>🎬 Bugungi sahna</b><span>Ko'rish ▶</span><img src='" + I.c0 + "' alt=''>"; c.onclick = open;
        u.parentNode.insertBefore(c, u.nextSibling);
      }
    } catch (e) {}
  }
  var _home = window.home;
  window.home = function () { var r = _home.apply(this, arguments); inject(); return r; };
  inject();      // sahifa sahna.js dan oldin chizilgan bo'lishi mumkin
})();
