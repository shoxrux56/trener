/* Dars mashqlari yangi ko'rinishda: Pollinations fon + maxluq + yumaloq tugmalar; to'g'ri javobdan keyin o'zi o'tadi (tez tugaydi) */
(function () {
  var MON = '<svg viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg"><path d="M40 70 L58 28 L78 62Z M160 70 L142 28 L122 62Z" fill="#2f9e6b"/><rect x="28" y="50" width="144" height="170" rx="70" fill="#4cc98a"/><ellipse cx="100" cy="180" rx="50" ry="34" fill="#7fe0ae"/><circle cx="72" cy="104" r="24" fill="#fff"/><circle cx="128" cy="104" r="24" fill="#fff"/><circle cx="75" cy="107" r="11" fill="#222"/><circle cx="125" cy="107" r="11" fill="#222"/><path d="M70 146 Q100 178 130 146 Z" fill="#5a1630"/><path d="M80 146 l6 12 l6 -12 M108 146 l6 12 l6 -12" fill="#fff"/><path d="M82 44 q18 -22 36 0 q-18 12 -36 0z" fill="#ff5c8a"/></svg>';
  var CSS = "body.sk{background:#1b3a2a url('lib/o1.jpg') center/cover fixed no-repeat!important}" +
    "body.sk #app{background:linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,0) 30%,rgba(0,0,0,.35));position:relative}" +
    "body.sk .top{background:transparent}body.sk .x{color:#fff;background:rgba(255,255,255,.2);border-radius:50%;width:40px;height:40px}" +
    "body.sk .pg{background:rgba(255,255,255,.35)}body.sk .pg i{background:#ffc800!important}" +
    "body.sk .top span{background:rgba(255,255,255,.9);border-radius:14px;padding:5px 11px}" +
    "body.sk .bd{background:transparent;position:relative;z-index:1;display:flex;flex-direction:column}" +
    "body.sk .q{color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.65);text-align:center;font-size:20px}" +
    "body.sk .bub,body.sk .tfbox,body.sk .ru,body.sk .note,body.sk .uz{background:rgba(255,255,255,.94);color:#222;border-radius:20px;padding:12px 14px;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,.3)}" +
    "body.sk .ru{font-size:26px}body.sk .note{font-size:14px;color:#555;margin-top:8px}" +
    "body.sk .mini{color:#1899d6}" +
    "body.sk .op{width:auto;min-width:46%;max-width:100%;text-align:center;display:inline-block;margin:6px 4px;padding:13px 18px;border:0;border-bottom:6px solid #b87a18;border-radius:30px;background:#f3b34a;color:#3a2200;font-size:19px;box-shadow:0 4px 10px rgba(0,0,0,.3)}" +
    "body.sk .bd{text-align:center}body.sk .pic{display:grid;grid-template-columns:1fr 1fr;gap:10px}body.sk .pic .op{min-width:0;font-size:54px;border-radius:24px;margin:0}" +
    "body.sk .op.sel{background:#ffd873;border-bottom-color:#d8a700;color:#3a2200}" +
    "body.sk .op.ok{background:#58cc02;border-bottom-color:#46a302;color:#fff}body.sk .op.no{background:#ff6b6b;border-bottom-color:#d33;color:#fff;animation:skh .45s}" +
    "body.sk .tl{border-radius:24px;background:#f3b34a;color:#3a2200;border:0;border-bottom:5px solid #b87a18}" +
    "body.sk .ans{background:rgba(255,255,255,.9);border-radius:18px;padding:10px;min-height:56px}" +
    "body.sk .ft{position:relative;z-index:2;background:rgba(255,255,255,.95);border-top:0;border-radius:22px 22px 0 0;color:#222}" +
    "body.sk .ft.ok{background:#e1ffc9}body.sk .ft.no{background:#ffe1e1}" +
    "#skm{position:fixed;left:50%;bottom:0;transform:translateX(-50%);height:min(26vh,210px);z-index:0;pointer-events:none;filter:drop-shadow(0 8px 10px rgba(0,0,0,.4))}#skm svg{height:100%;display:block;transform-origin:50% 100%}" +
    "#skm.hop svg{animation:skp .5s}#skm.no svg{animation:skh .45s}" +
    "@keyframes skp{40%{transform:translateY(-26px) scale(1.05)}}@keyframes skh{25%{transform:translateX(-12px)}75%{transform:translateX(12px)}}";
  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
  function mon() { var m = document.getElementById("skm"); if (!m) { m = document.createElement("div"); m.id = "skm"; m.innerHTML = MON; document.body.appendChild(m); } return m; }
  function off() { document.body.classList.remove("sk"); var m = document.getElementById("skm"); if (m) m.remove(); }
  var _draw = window.draw;
  window.draw = function () {
    var r = _draw.apply(this, arguments), it = window.L && L.q && L.q[L.i];
    try {
      if (it && it.t !== "teach" && it.t !== "speak") {
        document.body.classList.add("sk"); var m = mon(); m.className = "";
        if (L.st === "ok") { void m.offsetWidth; m.className = "hop"; if (!it.skAuto) { it.skAuto = 1; setTimeout(function () { try { if (window.L && L.q[L.i] === it && L.st === "ok") nxt(1); } catch (e) {} }, 1100); } }
        else if (L.st === "no") { void m.offsetWidth; m.className = "no"; }
      } else off();
    } catch (e) {}
    return r;
  };
  var _home = window.home; window.home = function () { off(); return _home.apply(this, arguments); };
  var _fin = window.fin; if (_fin) window.fin = function () { off(); return _fin.apply(this, arguments); };
})();
