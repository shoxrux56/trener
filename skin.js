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
    "body.sk[data-t=fill] #skm{display:block}#skm{display:none}"+
    "body.sk[data-t=mc] .bd{counter-reset:o}body.sk[data-t=mc] .bd>.op{counter-increment:o;width:calc(100% - 8px);display:flex;align-items:center;gap:14px;margin:11px auto;padding:15px 20px 15px 14px;text-align:left;border:3px solid #ffd54a;border-radius:60px;background:linear-gradient(180deg,#14307a,#071a4a);color:#fff;font-size:18px;box-shadow:0 0 18px rgba(80,140,255,.55),inset 0 2px 0 rgba(255,255,255,.25);position:relative}"+
    "body.sk[data-t=mc] .bd>.op:before{content:counter(o,upper-alpha);flex:0 0 38px;height:38px;line-height:38px;text-align:center;border-radius:50%;background:linear-gradient(#ffb300,#ff7a00);color:#2a1500;font-weight:900;font-size:19px}"+
    "body.sk[data-t=mc] .bd>.op.sel{background:linear-gradient(180deg,#ff9f1a,#d96b00)}body.sk[data-t=mc] .bd>.op.ok{background:linear-gradient(180deg,#3ddc84,#0f8a45);box-shadow:0 0 26px rgba(61,220,132,.9)}body.sk[data-t=mc] .bd>.op.no{background:linear-gradient(180deg,#ff6b6b,#a81d24);box-shadow:0 0 22px rgba(255,90,90,.8)}"+
    "body.sk[data-t=mc] .bd>.ru{background:linear-gradient(180deg,#14307a,#071a4a);color:#fff;border:3px solid #ffd54a;box-shadow:0 0 18px rgba(80,140,255,.55)}body.sk[data-t=mc] .bd>.mini{color:#ffd54a}"+
    "@keyframes skfl{50%{transform:translateY(-9px)}}"+
    "body.sk[data-t=uzru] .bd>.op{width:calc(100% - 24px);display:block;margin:16px auto;padding:26px 18px 18px;text-align:left;border:0;border-radius:4px 4px 18px 4px;color:#3a2a10;font-size:19px;position:relative;box-shadow:0 10px 16px rgba(0,0,0,.4);transform:rotate(-1.6deg);background:linear-gradient(180deg,#fff3a3,#ffe66b)}"+
    "body.sk[data-t=uzru] .bd>.op:nth-of-type(2n){transform:rotate(1.4deg);background:linear-gradient(180deg,#ffc9dc,#ffa6c4)}body.sk[data-t=uzru] .bd>.op:nth-of-type(3n){transform:rotate(-.6deg);background:linear-gradient(180deg,#c6efff,#9fdcf7)}body.sk[data-t=uzru] .bd>.op:nth-of-type(4n){transform:rotate(1deg);background:linear-gradient(180deg,#d3f7b8,#b2eb8a)}"+
    "body.sk[data-t=uzru] .bd>.op:before{content:'';position:absolute;left:50%;top:-9px;margin-left:-11px;width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff7a7a,#c0262d);box-shadow:0 4px 5px rgba(0,0,0,.45)}"+
    "body.sk[data-t=uzru] .bd>.op.ok{background:linear-gradient(180deg,#8ff06a,#3fc21f);color:#0f3a00;transform:scale(1.04) rotate(0)}body.sk[data-t=uzru] .bd>.op.no{background:linear-gradient(180deg,#ff9a9a,#ee5555);color:#4a0000}"+
    "body.sk[data-t=tf] .bd>.op{width:calc(100% - 8px);display:flex;align-items:center;justify-content:center;height:96px;margin:14px auto;border:0;border-radius:26px;font-size:28px;color:#fff;box-shadow:0 8px 0 rgba(0,0,0,.35)}body.sk[data-t=tf] .bd>.op:nth-of-type(1){background:linear-gradient(135deg,#3ddc84,#119a52)}body.sk[data-t=tf] .bd>.op:nth-of-type(2){background:linear-gradient(135deg,#ff6b6b,#c0262d)}body.sk[data-t=tf] .bd>.op.no,body.sk[data-t=tf] .bd>.op.ok{outline:5px solid #fff}"+
    "body.sk[data-t=tf] .bd>.ru,body.sk[data-t=tf] .bd>.tfbox{background:rgba(255,255,255,.95)}"+
    "body.sk[data-t=listen] .spk{width:110px!important;height:110px!important;border-radius:50%!important;background:radial-gradient(circle,#6ee7ff,#1cb0f6)!important;box-shadow:0 0 0 0 rgba(110,231,255,.7);animation:skring 1.8s infinite}@keyframes skring{to{box-shadow:0 0 0 34px rgba(110,231,255,0)}}"+
    "body.sk[data-t=listen] .bd>.op{position:fixed;top:130px;width:44%;margin:0;padding:13px 12px;border:0;border-radius:30px;background:rgba(255,255,255,.93);color:#27406b;font-size:16px;text-align:center;box-shadow:0 0 0 4px rgba(110,231,255,.55),0 10px 20px rgba(0,0,0,.4);z-index:2;animation:rnfall linear forwards}"+
    "body.sk[data-t=listen] .bd>.op:nth-of-type(odd){left:3%}body.sk[data-t=listen] .bd>.op:nth-of-type(even){left:53%}"+
    "body.sk[data-t=listen] .bd>.op:nth-of-type(1){animation-duration:11s}body.sk[data-t=listen] .bd>.op:nth-of-type(2){animation-duration:13.5s;animation-delay:1.3s}body.sk[data-t=listen] .bd>.op:nth-of-type(3){animation-duration:11s;animation-delay:2.6s}body.sk[data-t=listen] .bd>.op:nth-of-type(4){animation-duration:13.5s;animation-delay:3.9s}"+
    "@keyframes rnfall{from{top:130px}to{top:calc(100% - 230px)}}body.sk[data-t=listen] .top{position:relative;z-index:6}body.sk[data-t=listen] .spk{position:relative;z-index:5}body.sk[data-t=listen] .bd>.op.ok{background:#58cc02;color:#fff;animation:none;top:55%}body.sk[data-t=listen] .bd>.op.no{background:#ff6b6b;color:#fff;animation:none;top:55%}"+
    "body.sk[data-t=listen] .bd>.op.gone{display:none}body.sk[data-t=listen]:after{content:'';position:fixed;left:0;right:0;bottom:0;height:150px;background:linear-gradient(0deg,rgba(255,255,255,.35),rgba(255,255,255,0));pointer-events:none;z-index:1}"+
    "body.sk[data-t=listen] .bd>div:first-child{display:none}"+
    "body.sk[data-t=speak] .mic{width:120px;height:120px;font-size:52px;background:radial-gradient(circle,#ff7ab8,#d6246e);border:0;box-shadow:0 0 0 0 rgba(255,122,184,.7);animation:skring 1.6s infinite}"+
    "body.sk[data-t=match] .mt .op{aspect-ratio:1.5/1;border-radius:22px;border:0;font-size:15px;box-shadow:0 6px 0 rgba(0,0,0,.2);color:#3b2a52}body.sk[data-t=match] .mt .op:nth-child(6n+1){background:#ffb3c7}body.sk[data-t=match] .mt .op:nth-child(6n+2){background:#b3e5ff}body.sk[data-t=match] .mt .op:nth-child(6n+3){background:#c8f7b0}body.sk[data-t=match] .mt .op:nth-child(6n+4){background:#ffe39a}body.sk[data-t=match] .mt .op:nth-child(6n+5){background:#e2c8ff}body.sk[data-t=match] .mt .op:nth-child(6n){background:#ffd0a8}body.sk[data-t=match] .mt .op.sel{transform:scale(1.07);outline:4px solid #7c3aed}body.sk[data-t=match] .mt .op.gone{opacity:.25}"+
    "body.sk[data-t=match] .q,body.sk[data-t=match] .mg{color:#4a2a6b;text-shadow:none}body.sk[data-t=match] .top .pg{background:rgba(0,0,0,.12)}body.sk[data-t=match] .x{color:#4a2a6b;background:rgba(255,255,255,.7)}"+
    "body.sk[data-t=mem] .mtc.op[style*='var(--b)']{background:radial-gradient(circle at 30% 25%,#9b6bff,#4c1d95)!important;border:3px solid #ffd54a!important;border-radius:20px;height:84px;font-size:34px!important;animation:skfl 3s ease-in-out infinite}"+
    "body.sk[data-t=dict] .spk{width:120px!important;height:120px!important;border-radius:50%!important;background:radial-gradient(circle,#6ee7ff,#1cb0f6)!important;box-shadow:0 0 0 0 rgba(110,231,255,.7);animation:skring 1.8s infinite;font-size:50px!important;display:block;margin:0 auto}body.sk[data-t=dict] .note{background:transparent;box-shadow:none;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.7)}body.sk[data-t=dict] .bd>div:first-child+div{padding-top:6px}@keyframes skring{to{box-shadow:0 0 0 34px rgba(110,231,255,0)}}"+
    "#skm{position:fixed;left:50%;bottom:0;transform:translateX(-50%);height:min(26vh,210px);z-index:0;pointer-events:none;filter:drop-shadow(0 8px 10px rgba(0,0,0,.4))}#skm svg{height:100%;display:block;transform-origin:50% 100%}" +
    "#skm.hop svg{animation:skp .5s}#skm.no svg{animation:skh .45s}" +
    "@keyframes skp{40%{transform:translateY(-26px) scale(1.05)}}@keyframes skh{25%{transform:translateX(-12px)}75%{transform:translateX(12px)}}";
  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
  var BGS = ["lib/o1.jpg", "lib/o2.jpg", "lib/o3.jpg"], TI = ["teach", "mc", "tf", "listen", "speak", "match", "mem", "uzru", "fill", "build", "dict", "pic"], HUES = [0, 35, 80, 150, 210, 300], MC = [["#4cc98a", "#7fe0ae", "#2f9e6b"], ["#ff9f43", "#ffc27a", "#d9791c"], ["#6c8cff", "#9fb4ff", "#4a62d6"], ["#ff6b9d", "#ff9fc0", "#d93f78"], ["#b06cff", "#cf9fff", "#8a3fd6"], ["#ffd23f", "#ffe58a", "#d9a800"]];
  function theme(t) { var d = (window.DAY || 1) - 1, ti = Math.max(0, TI.indexOf(t)); return { bg: BGS[(d + ti) % BGS.length], hue: HUES[(d * 5 + Math.floor(d / 2)) % HUES.length], m: MC[d % MC.length] }; }
  var TBG = { fill: "lib/o1.jpg", teach: "lib/o1.jpg", mc: "radial-gradient(ellipse at 50% -10%,#3b6bff 0,#0d1f66 45%,#030a26 100%)", pic: "lib/o3.jpg", build: "lib/o3.jpg", dict: "lib/o3.jpg", uzru: "repeating-linear-gradient(45deg,rgba(0,0,0,.05) 0 6px,rgba(0,0,0,0) 6px 12px),linear-gradient(160deg,#c98a4b,#8a5a2b)", listen: "lib/o2.jpg", mem: "lib/o2.jpg",
    tf: "radial-gradient(ellipse at 50% 0%,#ffe27a 0,#b04bff 28%,#2a0a5e 70%)", speak: "radial-gradient(ellipse at 50% 35%,#5b3df5 0,#1b0f4d 55%,#07041a 100%)", match: "linear-gradient(160deg,#ffd1e8,#ffe9c7 45%,#c9f0ff)" };
  function bgEl(T, t) { var b = document.getElementById("skbg"); if (!b) { b = document.createElement("div"); b.id = "skbg"; document.body.appendChild(b); } var g = TBG[t] || T.bg; var img = g.indexOf("gradient") >= 0; b.style.backgroundImage = img ? g : "url('" + g + "')"; b.style.filter = img ? "none" : "hue-rotate(" + (T.hue % 70) + "deg)"; }
  function mon() { var m = document.getElementById("skm"); if (!m) { m = document.createElement("div"); m.id = "skm"; var T = theme(); m.innerHTML = MON.replace(/#4cc98a/g, T.m[0]).replace(/#7fe0ae/g, T.m[1]).replace(/#2f9e6b/g, T.m[2]); document.body.appendChild(m); } return m; }
  function off() { document.body.classList.remove("sk"); delete document.body.dataset.t; var m = document.getElementById("skm"); if (m) m.remove(); }
  try { QT.listen = 18; } catch (e) {}
  var LAST = null;
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest(".bd .op"); if (b && document.body.classList.contains("sk")) LAST = { r: b.getBoundingClientRect(), t: b.textContent }; }, true);
  function rain(it) {
    try {
      document.querySelectorAll(".bd>.op").forEach(function (b) {
        b.addEventListener("animationend", function () { if (L.st !== "ask") return; if (b.textContent === it.a) { try { skipQ(); } catch (e) {} } else b.classList.add("gone"); });
      });
    } catch (e) {}
  }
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
        document.body.classList.add("sk"); document.body.classList.remove("go"); bgEl(theme(it.t), it.t); document.body.dataset.t = it.t; if (it.t === 'listen' && L.st === 'ask') rain(it); var m = mon(); try { var rr = document.querySelector('.bd .ru'); if (rr && it.t === 'fill' && rr.innerHTML.indexOf('＿') >= 0) rr.innerHTML = rr.innerHTML.replace(/＿+/, '<span class="gap"></span>'); } catch (e) {} m.className = "";
        if (L.st === "ok") { void m.offsetWidth; m.className = "hop"; if (it.t === "build" || it.t === "dict") document.body.classList.add("go"); if (it.t === "fill" || it.t === "mc") fly(); var gp = document.querySelector('.bd .gap'); if (gp && it.t === 'fill') { gp.textContent = it.a; gp.style.borderStyle = 'solid'; gp.style.padding = '0 8px'; gp.style.color = '#2b8a00'; } if (!it.skAuto) { it.skAuto = 1; setTimeout(function () { try { if (window.L && L.q[L.i] === it && L.st === "ok") nxt(1); } catch (e) {} }, 1100); } }
        else if (L.st === "no") { void m.offsetWidth; m.className = "no"; }
      } else off();
    } catch (e) {}
    return r;
  };
  var _home = window.home; window.home = function () { off(); return _home.apply(this, arguments); };
  var _fin = window.fin; if (_fin) window.fin = function () { off(); return _fin.apply(this, arguments); };
})();
