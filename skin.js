/* Dars mashqlari yangi ko'rinishda: Pollinations fon + maxluq + yumaloq tugmalar; to'g'ri javobdan keyin o'zi o'tadi (tez tugaydi) */
(function () {
  var MON = '<svg viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg"><path d="M40 70 L58 28 L78 62Z M160 70 L142 28 L122 62Z" fill="#2f9e6b"/><rect x="28" y="50" width="144" height="170" rx="70" fill="#4cc98a"/><ellipse cx="100" cy="180" rx="50" ry="34" fill="#7fe0ae"/><circle cx="72" cy="104" r="24" fill="#fff"/><circle cx="128" cy="104" r="24" fill="#fff"/><circle cx="75" cy="107" r="11" fill="#222"/><circle cx="125" cy="107" r="11" fill="#222"/><path d="M70 146 Q100 178 130 146 Z" fill="#5a1630"/><path d="M80 146 l6 12 l6 -12 M108 146 l6 12 l6 -12" fill="#fff"/><path d="M82 44 q18 -22 36 0 q-18 12 -36 0z" fill="#ff5c8a"/></svg>';
  var CSS = "body.sk{background:#1b3a2a!important}#skbg{position:fixed;inset:0;z-index:-1;background:center/cover no-repeat;display:none}body.sk #skbg{display:block}" +
    "body.sk #app{background:linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,0) 30%,rgba(0,0,0,.35));position:relative}" +
    "body.sk .top{background:transparent}body.sk .x{color:#fff;background:rgba(255,255,255,.2);border-radius:50%;width:40px;height:40px}" +
    "body.sk .pg{background:rgba(255,255,255,.35)}body.sk .pg i{background:#ffc800!important}" +
    "body.sk .top span{background:rgba(255,255,255,.9);border-radius:14px;padding:5px 11px}" +
    "body.sk .bd{background:transparent;position:relative;z-index:1;display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-content:flex-start;gap:4px}body.sk .bd>.q,body.sk .bd>.bub,body.sk .bd>.ru,body.sk .bd>.tfbox,body.sk .bd>.note,body.sk .bd>.uz,body.sk .bd>.mini,body.sk .bd>.ans,body.sk .bd>.bank,body.sk .bd>div,body.sk .bd>.pic{width:100%;margin-left:0;margin-right:0}body.sk .xqb{display:none}" +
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
    "body.sk .ft:not(.ok):not(.no){background:transparent;box-shadow:none;border:0}body.sk .ft.ok{background:#e1ffc9}body.sk .ft.no{background:#ffe1e1}" +
    "body.sk[data-t=fill] .bd .op,body.sk[data-t=mc] .bd .op,body.sk[data-t=listen] .bd .op,body.sk[data-t=uzru] .bd .op,body.sk[data-t=tf] .bd .op{font-size:22px;padding:16px 26px;margin:8px 6px;min-width:96px;width:auto;flex:0 0 auto;border-radius:50px;border:0;background:radial-gradient(circle at 30% 30%,#e8ae5c,#c98532);color:#3a2200;box-shadow:inset 0 -5px 0 rgba(0,0,0,.18),0 5px 10px rgba(0,0,0,.35);position:relative}"+
    "body.sk[data-t=fill] .bd .op:before{content:'';position:absolute;left:14px;top:9px;width:6px;height:6px;border-radius:50%;background:#6b3a12;box-shadow:58px 4px 0 #6b3a12,22px 34px 0 #6b3a12}"+
    "body.sk .gap{display:inline-block;min-width:78px;height:40px;vertical-align:middle;border:3px dashed #58cc02;border-radius:12px;margin:0 4px}"+
    "body.sk .ft .op{background:rgba(255,255,255,.9);color:#555;border:0;border-bottom:4px solid #ccc;box-shadow:none;min-width:0;padding:9px 16px;font-size:15px;margin:0}"+
    "body.sk .bd>div:first-child{opacity:.9}.fly{position:fixed;z-index:9;pointer-events:none;border-radius:50px;background:radial-gradient(circle at 30% 30%,#e8ae5c,#c98532);color:#3a2200;font-weight:900;font-size:22px;padding:14px 22px;transition:transform .55s cubic-bezier(.5,-.2,.6,1),opacity .55s}"+
    "body.sk[data-t=build] .bd>.ans,body.sk[data-t=dict] .bd>.ans{display:flex;flex-wrap:nowrap;align-items:flex-end;gap:6px;min-height:78px;padding:10px 8px 18px 54px;background:rgba(255,255,255,.18);border-radius:18px;border-bottom:7px solid #6b4a2b;position:relative;overflow:hidden}"+
    "body.sk[data-t=build] .bd>.ans:before,body.sk[data-t=dict] .bd>.ans:before{content:'\\1F682';position:absolute;left:6px;bottom:10px;font-size:40px;transform:scaleX(-1)}"+
    "body.sk[data-t=build] .bd>.ans .tl,body.sk[data-t=dict] .bd>.ans .tl{position:relative;flex:0 0 auto;background:#ff7043;color:#fff;border:0;border-radius:8px;border-bottom:0;box-shadow:inset 0 -4px 0 rgba(0,0,0,.18);padding:10px 12px;font-size:19px;margin-bottom:6px}"+
    "body.sk .bd>.ans .tl:before,body.sk .bd>.ans .tl:after{content:'';position:absolute;bottom:-9px;width:12px;height:12px;border-radius:50%;background:#2b2b2b}body.sk .bd>.ans .tl:before{left:14%}body.sk .bd>.ans .tl:after{right:14%}"+
    "body.sk .bd>.bank .tl{background:#fff;color:#333;border:0;border-bottom:5px solid #cfd8dc;border-radius:16px;box-shadow:0 4px 8px rgba(0,0,0,.25);font-size:20px;padding:11px 14px;margin:5px 4px}"+
    "body.sk .bd>.bank{display:flex;flex-wrap:wrap;justify-content:center;margin-top:14px}"+
    "body.sk.go .bd>.ans{animation:skgo .9s .15s ease-in forwards}@keyframes skgo{from{transform:none}to{transform:translateX(120vw)}}"+
    "body.sk .mg,body.sk .bd>small,body.sk .bd .tip{color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.7)}body.sk .mtc.op[style*='var(--b)']{background:linear-gradient(160deg,#7f6bff,#4f46e5)!important;border-bottom-color:#3730a3!important;box-shadow:0 4px 10px rgba(0,0,0,.35)}body.sk .mt{display:grid;grid-template-columns:1fr 1fr;gap:6px;width:100%}body.sk .mt .op{width:100%;margin:0;min-width:0}body.sk .btn:disabled{background:rgba(255,255,255,.55);color:#666}"+
    "#skm{position:fixed;left:50%;bottom:0;transform:translateX(-50%);height:min(26vh,210px);z-index:0;pointer-events:none;filter:drop-shadow(0 8px 10px rgba(0,0,0,.4))}#skm svg{height:100%;display:block;transform-origin:50% 100%}" +
    "#skm.hop svg{animation:skp .5s}#skm.no svg{animation:skh .45s}" +
    "@keyframes skp{40%{transform:translateY(-26px) scale(1.05)}}@keyframes skh{25%{transform:translateX(-12px)}75%{transform:translateX(12px)}}";
  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
  var BGS = ["lib/o1.jpg", "lib/o2.jpg", "lib/o3.jpg"], TI = ["teach", "mc", "tf", "listen", "speak", "match", "mem", "uzru", "fill", "build", "dict", "pic"], HUES = [0, 35, 80, 150, 210, 300], MC = [["#4cc98a", "#7fe0ae", "#2f9e6b"], ["#ff9f43", "#ffc27a", "#d9791c"], ["#6c8cff", "#9fb4ff", "#4a62d6"], ["#ff6b9d", "#ff9fc0", "#d93f78"], ["#b06cff", "#cf9fff", "#8a3fd6"], ["#ffd23f", "#ffe58a", "#d9a800"]];
  function theme(t) { var d = (window.DAY || 1) - 1, ti = Math.max(0, TI.indexOf(t)); return { bg: BGS[(d + ti) % BGS.length], hue: HUES[(d * 5 + Math.floor(d / 2)) % HUES.length], m: MC[d % MC.length] }; }
  function bgEl(T) { var b = document.getElementById("skbg"); if (!b) { b = document.createElement("div"); b.id = "skbg"; document.body.appendChild(b); } b.style.backgroundImage = "url('" + T.bg + "')"; b.style.filter = "hue-rotate(" + T.hue + "deg)"; }
  function mon() { var m = document.getElementById("skm"); if (!m) { m = document.createElement("div"); m.id = "skm"; var T = theme(); m.innerHTML = MON.replace(/#4cc98a/g, T.m[0]).replace(/#7fe0ae/g, T.m[1]).replace(/#2f9e6b/g, T.m[2]); document.body.appendChild(m); } return m; }
  function off() { document.body.classList.remove("sk"); delete document.body.dataset.t; var m = document.getElementById("skm"); if (m) m.remove(); }
  var LAST = null;
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest(".bd .op"); if (b && document.body.classList.contains("sk")) LAST = { r: b.getBoundingClientRect(), t: b.textContent }; }, true);
  function fly() {
    try {
      if (!LAST) return; var m = document.getElementById("skm"), mr = m.getBoundingClientRect(), f = document.createElement("div");
      f.className = "fly"; f.textContent = LAST.t; f.style.left = LAST.r.left + "px"; f.style.top = LAST.r.top + "px"; document.body.appendChild(f);
      var dx = mr.left + mr.width / 2 - (LAST.r.left + LAST.r.width / 2), dy = mr.top + mr.height * .55 - (LAST.r.top + LAST.r.height / 2);
      requestAnimationFrame(function () { f.style.transform = "translate(" + dx + "px," + dy + "px) scale(.3)"; f.style.opacity = "0"; });
      setTimeout(function () { f.remove(); }, 650); LAST = null;
    } catch (e) {}
  }
  var _draw = window.draw;
  window.draw = function () {
    var r = _draw.apply(this, arguments), it = window.L && L.q && L.q[L.i];
    try {
      if (it) {
        document.body.classList.add("sk"); document.body.classList.remove("go"); bgEl(theme(it.t)); document.body.dataset.t = it.t; var m = mon(); try { var rr = document.querySelector('.bd .ru'); if (rr && it.t === 'fill' && rr.innerHTML.indexOf('＿') >= 0) rr.innerHTML = rr.innerHTML.replace(/＿+/, '<span class="gap"></span>'); } catch (e) {} m.className = "";
        if (L.st === "ok") { void m.offsetWidth; m.className = "hop"; if (it.t === "build" || it.t === "dict") document.body.classList.add("go"); if (it.t === "fill" || it.t === "mc") fly(); var gp = document.querySelector('.bd .gap'); if (gp && it.t === 'fill') { gp.textContent = it.a; gp.style.borderStyle = 'solid'; gp.style.padding = '0 8px'; gp.style.color = '#2b8a00'; } if (!it.skAuto) { it.skAuto = 1; setTimeout(function () { try { if (window.L && L.q[L.i] === it && L.st === "ok") nxt(1); } catch (e) {} }, 1100); } }
        else if (L.st === "no") { void m.offsetWidth; m.className = "no"; }
      } else off();
    } catch (e) {}
    return r;
  };
  var _home = window.home; window.home = function () { off(); return _home.apply(this, arguments); };
  var _fin = window.fin; if (_fin) window.fin = function () { off(); return _fin.apply(this, arguments); };
})();
