/* Koala 2 (canvas): egiluvchan skelet, yengil chizish. Qadamlar yurgan masofaga bog'langan (oyoq sirpanmaydi).
   const k = Koala(div, "p/"); k.pose("quvonch"); k.x = 120; k.y = 0 (px, musbat = tepaga); k.step(dt) har kadrda */
window.Koala = function (el, base) {
  "use strict";
  var INK = "#0b2b4c", F = "#2bb5f4", S = "#1a8fd9", LT = "#d3f3fa", GY = 955, X0 = -80, Y0 = 90, VW = 1180, VH = 900;
  var cv = el.appendChild(document.createElement("canvas")), g = cv.getContext("2d"), TAU = Math.PI * 2;
  cv.setAttribute("role", "img"); cv.setAttribute("aria-label", "Koala"); cv.style.cssText = "position:absolute;left:0;top:0;display:block";
  var nr = 0, yig = 9, joyO = "", topO = "", IM = {}, SM = {}, SP = {}, res = 0, R = { dome: [128.6, 200.2, 767.6, 458.2], earL: [128.6, 200.2, 291.6, 297.5], earR: [604.6, 200.2, 291.6, 297.5], eyeL: [362.6, 431, 99.5, 108.4], eyeR: [560.6, 431, 102, 108.4], nose: [459.5, 443.7, 107.5, 120], tail: [640, 770, 107, 110] };
  Object.keys(R).forEach(function (k) { var i = IM[k] = new Image(), ok = function () { if (++nr === Object.keys(R).length) res = 0; }; i.src = base + k + ".webp"; (i.decode ? i.decode() : new Promise(function (f) { i.onload = i.onerror = f; })).then(ok, ok); });      // fon oqimida ochiladi, hammasi tayyor bo'lgach bir marta chiziladi
  function fit() {      // rasmlar bir marta kerakli o'lchamga kichraytiriladi, har kadrda emas
    cv.style.width = VW * api.size / 844 + "px"; cv.style.height = VH * api.size / 844 + "px";
    var r = api.size / 844 * Math.max(1.5, Math.min(window.TEZ && TEZ.past ? 2.25 : 3, window.devicePixelRatio || 1, 900 / api.size)) * api.q; if (res && Math.abs(r / res - 1) < .06) return; res = r; SP = {};
    cv.width = Math.ceil(VW * r); cv.height = Math.ceil(VH * r);
    for (var k in R) { var i = IM[k]; if (!i.naturalWidth) { SM[k] = null; continue; } var c2 = SM[k] = document.createElement("canvas"); c2.width = Math.max(1, Math.round(R[k][2] * r)); c2.height = Math.max(1, Math.round(R[k][3] * r)); var q = c2.getContext("2d"); q.imageSmoothingQuality = "high"; q.drawImage(i, 0, 0, c2.width, c2.height); SM[k + "X"] = null; }
  }
  function im(k, n) { var q = SM[n || k]; if (q) g.drawImage(q, R[k][0], R[k][1], R[k][2], R[k][3]); }
  function redden(src) {      // qizargan nusxa: rang o'zgaradi, soya va chiziqlar qoladi
    var o = document.createElement("canvas"), q = o.getContext("2d"); o.width = src.width; o.height = src.height; q.drawImage(src, 0, 0);
    q.globalCompositeOperation = "hue"; q.fillStyle = "#ff2a1c"; q.fillRect(0, 0, o.width, o.height); q.globalCompositeOperation = "multiply"; q.fillStyle = "#ff8f80"; q.fillRect(0, 0, o.width, o.height);
    q.globalCompositeOperation = "destination-in"; q.drawImage(src, 0, 0); return o;
  }
  // bo'lak: bir marta chiziladi, keyin rasm bo'lib qo'yiladi. b = [x, y, eni, bo'yi]
  function spr(n, b, f) {
    var q = SP[n]; if (!q) { var o = g, z = res || 1, c3 = document.createElement("canvas"); c3.width = Math.ceil(b[2] * z); c3.height = Math.ceil(b[3] * z); g = c3.getContext("2d"); g.setTransform(z, 0, 0, z, -b[0] * z, -b[1] * z); g.lineJoin = "round"; f(); var W3 = c3.width, H3 = c3.height, KZ = 8, w4 = Math.ceil(W3 / KZ), h4 = Math.ceil(H3 / KZ), c4 = document.createElement("canvas"), g4, D3, x0 = w4, y0 = h4, x1 = -1, y1 = -1; g = o;
      c4.width = w4; c4.height = h4; g4 = c4.getContext("2d", { willReadFrequently: true }); g4.drawImage(c3, 0, 0, w4 * KZ, h4 * KZ, 0, 0, w4, h4); D3 = g4.getImageData(0, 0, w4, h4).data;
      for (var Y = 0; Y < h4; Y++) for (var X = 0; X < w4; X++) if (D3[(Y * w4 + X) * 4 + 3]) { if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y; }      // bo'sh chetlari 8 barobar kichik nusxadan topilib kesiladi (tez)
      if (x1 < 0) x0 = y0 = x1 = y1 = 0; x0 = Math.max(0, x0 - 1) * KZ; y0 = Math.max(0, y0 - 1) * KZ; x1 = Math.min(W3, (x1 + 2) * KZ); y1 = Math.min(H3, (y1 + 2) * KZ);
      q = SP[n] = document.createElement("canvas"); q.width = Math.max(1, x1 - x0 + 3); q.height = Math.max(1, y1 - y0 + 3); q.getContext("2d").drawImage(c3, 1 - x0, 1 - y0); q.x = b[0] + (x0 - 1) / z; q.y = b[1] + (y0 - 1) / z; q.w = q.width / z; q.h = q.height / z; }
    g.drawImage(q, q.x, q.y, q.w, q.h);
  }
  function P2(d) { return new Path2D(d); }
  var ARC = "M-38 12Q0 -40 38 12", SH = {
    body: P2("M400 620C352 690 340 780 362 826Q392 880 512 880Q632 880 662 826C684 780 672 690 624 620Z"), bodyL: P2("M400 620C352 690 340 780 362 826Q392 880 512 880Q632 880 662 826C684 780 672 690 624 620"),
    shade: P2("M640 650C664 720 664 790 644 822Q612 862 512 864Q420 862 384 832Q412 880 512 880Q632 880 662 826C680 780 672 700 640 650Z"), belly: P2("M512 690C590 690 624 744 620 790C614 838 570 852 512 852C454 852 410 838 404 790C400 744 434 690 512 690Z"),
    fluff: P2("M398 652L384 690L410 684L412 714L438 702L448 734L474 718L488 748L512 764L536 748L550 718L576 734L586 702L612 714L614 684L640 690L626 652Z"), rim: P2("M392 672C364 716 356 766 368 806"), neck: P2("M398 640Q512 716 626 640Z"), happy: P2(ARC), shut: P2("M-38 -7Q0 24 38 -7"), star: P2("M0 -46L13 -15L46 -13L20 8L29 41L0 22L-29 41L-20 8L-46 -13L-13 -15Z"), bl: P2("M-24 7Q0 -12 24 0"), br: P2("M24 7Q0 -12 -24 0"),
    w: P2("M-56 -8Q-50 10 -28 10Q-6 10 0 -6Q6 10 28 10Q50 10 56 -8"), open: P2("M-34 8Q0 18 34 8Q30 56 0 56Q-30 56 -34 8Z"), tong: P2("M-19 46Q0 26 19 46Q0 60 -19 46Z"), sad: P2("M-34 36Q0 4 34 36"), cry: P2("M-40 50Q-38 8 0 8Q38 8 40 50Q0 38 -40 50Z"),
    t1: P2("M388 522Q372 580 350 640L386 652Q398 580 416 526Z"), t2: P2("M636 522Q652 580 674 640L638 652Q626 580 608 526Z"), foot: P2("M-50 -4C-54 -38 -28 -48 0 -48C28 -48 54 -38 50 -4Q48 4 38 4H-38Q-48 4 -50 -4Z"), ankle: P2("M-36 -44Q0 -62 36 -44L34 -26Q0 -40 -34 -26Z"), toes: P2("M-16 0V-16M14 0V-16") };
  g.lineJoin = "round";
  function fill(p, c) { g.fillStyle = c; g.fill(p); }
  function line(p, w, c, cap) { g.strokeStyle = c || INK; g.lineWidth = w || 8; g.lineCap = cap || "round"; g.stroke(p); }
  function ell(x, y, rx, ry, c) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, TAU); g.fill(); }
  function at(x, y, r, f, sx, sy) { g.save(); g.translate(x, y); if (r) g.rotate(r * Math.PI / 180); if (sx) g.scale(sx, sy); f(); g.restore(); }
  function piv(r, x, y) { g.translate(x, y); g.rotate(r * Math.PI / 180); g.translate(-x, -y); }
  var GB = g.createLinearGradient(380, 640, 640, 880), GF = g.createLinearGradient(0, -48, 0, 6);
  GB.addColorStop(0, "#58caff"); GB.addColorStop(.5, F); GB.addColorStop(1, "#1f9ce6"); GF.addColorStop(0, "#5accff"); GF.addColorStop(1, "#23a4ec");
  function blush(x) { var q = g.createRadialGradient(0, 0, 0, 0, 0, 50); q.addColorStop(.25, "rgba(255,143,152,.95)"); q.addColorStop(1, "rgba(255,143,152,0)"); at(x, 545, 0, function () { g.fillStyle = q; g.beginPath(); g.arc(0, 0, 50, 0, TAU); g.fill(); }, 1, .66); }
  function spr2(x) { at(x - 366, 0, 0, function () { spr("yonoq", [306, 500, 120, 90], function () { blush(366); }); }); }
  var sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min;
  // ---- Kiyimlar. orqa = gavda ortida, tan = ko'krak ustida, niqob = ko'z ostida, yuz = ko'z ustida, bosh = bosh ustida
  function sh(d, c, w, k) { var p = P2(d); if (c) fill(p, c); if (w !== 0) line(p, w || 8, k); return p; }
  function dots(a, c, z) { a.forEach(function (q) { ell(q[0], q[1], z, z, c); }); }
  function star5(x, y, R, c, w) { var d = "", i; for (i = 0; i < 10; i++) { var q = i % 2 ? R * .45 : R, t = i * .6283 - 1.5708; d += (i ? "L" : "M") + (x + cos(t) * q).toFixed(1) + " " + (y + sin(t) * q).toFixed(1); } sh(d + "Z", c, w); }
  function cape(c, c2) { var z = sin(T * 3) * 14, m = c0() * -46; sh("M420 652Q" + (310 + m) + " 760 " + (288 + z + m) + " 912Q" + (400 + m) + " " + (890 - z) + " " + (512 + m) + " 918Q" + (630 + m) + " " + (890 + z) + " " + (736 + z + m) + " 908Q" + (714 + m) + " 760 604 652Z", c); sh("M404 690Q" + (350 + m) + " 780 " + (342 + z + m) + " 884M620 690Q" + (676 + m) + " 780 " + (684 + z + m) + " 884", 0, 9, c2); }
  function c0() { return api ? c.tn : 0; }
  var NECK = "M400 660Q512 722 624 660";
  var KIY = {
    sigma: { tan: function () {      // qora kostyum, oq ko'ylak, ingichka ko'k galstuk, oltin zanjir
      sh("M424 646L512 822L600 646Q512 704 424 646Z", "#fff", 6); sh("M496 700H528L522 722L538 800L512 826L486 800L502 722Z", "#1490dd", 6);
      sh("M404 630C350 690 336 782 360 830Q388 884 508 884V818L426 640Z", "#1a2340"); sh("M620 630C674 690 688 782 664 830Q636 884 516 884V818L598 640Z", "#1a2340");
      sh("M424 640L508 818L452 758L462 734L420 724L396 676Z", "#2d3a63", 6); sh("M600 640L516 818L572 758L562 734L604 724L628 676Z", "#2d3a63", 6);
      sh("M372 706Q356 770 372 822", 0, 7, "#41528a"); sh("M590 772L636 762L632 776L594 786Z", "#fff", 5); ell(512, 852, 8, 8, "#ffcf3a"); },
      yuz: function () {
      sh("M336 452Q424 430 504 456Q512 460 520 456Q600 430 688 452L684 478Q676 552 606 552Q540 552 524 482Q512 472 500 482Q484 552 418 552Q348 552 340 478Z", "#0b1020");
      sh("M356 470Q420 452 486 470Q478 536 420 536Q364 536 356 470ZM538 470Q604 452 668 470Q660 536 604 536Q546 536 538 470Z", "#1d2b4e", 0); sh("M372 480L414 468L384 524Q374 508 372 480ZM556 480L598 468L568 524Q558 508 556 480Z", "#4c78c8", 0); sh("M430 466L446 465L412 532L398 529ZM614 466L630 465L596 532L582 529Z", "#7fb4ff", 0); },
      bosh: function () { var z = sin(T * 2.4) * 5; sh("M396 300C372 236 430 176 520 166Q600 " + (150 + z) + " 652 " + (188 + z) + "Q616 192 604 208Q654 214 668 252Q632 240 612 256Q640 276 636 312Q512 246 396 300Z", "#22345c"); sh("M424 268Q470 214 566 200M470 262Q520 232 594 234", 0, 8, "#4a66a8"); } },
    doppi: { tan: function () { sh("M446 672L512 742L578 672", 0, 13, "#14213d"); sh("M446 672L512 742L578 672", 0, 4, "#fff"); }, bosh: function () {
      sh("M378 338Q372 226 424 214L600 214Q652 226 646 338Q512 300 378 338Z", "#14213d"); sh("M400 306Q512 272 624 306", 0, 5, "#fff"); sh("M512 214V286M424 214Q412 250 414 300M600 214Q612 250 610 300", 0, 4, "#5d6f98");
      [[462, 256, 18], [562, 256, -18], [396, 262, 8], [628, 262, -8]].forEach(function (q) { at(q[0], q[1], q[2], function () { sh("M0 -20C16 -14 18 10 2 20C-14 14 -14 -4 -4 -8", "#fff", 0); ell(3, 6, 4, 5, "#14213d"); }); }); dots([[410, 322], [444, 313], [478, 307], [512, 305], [546, 307], [580, 313], [614, 322]], "#fff", 5.5); } },
    qish: { tan: function () { sh(NECK, 0, 58, INK); sh(NECK, 0, 44, "#ff6b78"); var z = sin(T * 3) * 8; sh("M566 690Q" + (590 + z) + " 740 " + (578 + z) + " 806", 0, 58, INK); sh("M566 690Q" + (590 + z) + " 740 " + (578 + z) + " 806", 0, 44, "#ff6b78"); sh("M" + (556 + z) + " 762L" + (604 + z) + " 768M" + (557 + z) + " 792L" + (602 + z) + " 798M430 674L424 714M476 690L472 730", 0, 9, "#fff"); }, bosh: function () {
      sh("M380 330Q376 176 512 174Q648 176 644 330Z", "#ff6b78"); sh("M440 196Q424 250 428 316M512 176V316M584 196Q600 250 596 316", 0, 6, "#d94557"); sh("M372 340Q512 290 652 340", 0, 62, INK); sh("M372 340Q512 290 652 340", 0, 47, "#fff"); sh("M400 318L396 346M450 306L447 334M512 302V330M574 306L577 334M624 318L628 346", 0, 6, "#b9d9ea"); ell(512, 166, 43, 43, INK); ell(512, 166, 35, 35, "#fff"); ell(500, 154, 12, 10, "#dff1fa"); } },
    oshpaz: { tan: function () { sh("M408 664Q512 716 616 664L528 752Q512 762 496 752Z", "#ff5964"); dots([[470, 698], [512, 710], [552, 698], [512, 736]], "#fff", 6); }, bosh: function () {
      sh("M412 300C340 292 336 196 412 194C420 128 498 122 516 160C548 118 622 138 616 196C690 200 684 292 612 300Z", "#fff"); sh("M466 292Q458 246 466 220M558 292Q566 246 558 220", 0, 6, "#b9d2e0"); sh("M404 288Q512 262 620 288L624 344Q512 312 400 344Z", "#fff"); sh("M418 328Q512 302 606 328", 0, 6, "#cfe2ec"); } },
    qahramon: { orqa: function () { cape("#ff4d5e", "#c22a40"); }, tan: function () { sh("M446 668L512 700L578 668", 0, 16, "#ff4d5e"); ell(512, 782, 52, 50, INK); ell(512, 782, 44, 42, "#ffd23e"); star5(512, 784, 30, "#ff4d5e", 5); }, niqob: function () { sh("M332 470Q360 408 440 420Q512 446 584 420Q664 408 692 470Q690 546 612 552Q556 556 512 516Q468 556 412 552Q334 546 332 470Z", "#14213d", 0); } },
    qirol: { orqa: function () { cape("#7a3cc9", "#5b27a0"); }, tan: function () { sh(NECK, 0, 58, INK); sh(NECK, 0, 45, "#fff"); dots([[436, 684], [474, 700], [512, 706], [550, 700], [588, 684]], INK, 6); }, bosh: function () {
      sh("M394 324L372 184L444 246L512 158L580 246L652 184L630 324Q512 290 394 324Z", "#ffcf3a"); sh("M400 300Q512 266 624 300", 0, 9, "#e09b12"); [[372, 180, "#ff5964"], [512, 154, "#2bb5f4"], [652, 180, "#ff5964"]].forEach(function (q) { ell(q[0], q[1], 21, 21, INK); ell(q[0], q[1], 14, 14, q[2]); }); ell(512, 264, 18, 20, INK); ell(512, 264, 12, 14, "#ff5964"); star5(446, 278, 12, "#fff", 0); star5(578, 278, 12, "#fff", 0); } },
    olim: { tan: function () { sh("M512 694L446 664V734ZM512 694L578 664V734Z", "#ff5964"); ell(512, 697, 19, 19, INK); ell(512, 697, 12, 12, "#ff8f98"); }, yuz: function () { [412, 612].forEach(function (x) { g.globalAlpha = .18; ell(x, 485, 66, 66, "#fff"); g.globalAlpha = 1; g.beginPath(); g.arc(x, 485, 66, 0, TAU); g.lineWidth = 11; g.strokeStyle = "#14213d"; g.stroke(); }); sh("M478 474Q512 452 546 474", 0, 11, "#14213d"); }, bosh: function () {
      sh("M420 268V322Q512 288 604 322V268Z", "#14213d"); sh("M512 178L720 236L512 294L304 236Z", "#22345c"); var z = sin(T * 4) * 7 + c0() * 12; sh("M512 236L668 262L" + (672 + z) + " 330", 0, 7, "#ffd23e"); sh("M" + (660 + z) + " 330H" + (684 + z) + "L" + (690 + z) + " 372H" + (654 + z) + "Z", "#ffd23e", 5); } },
    detektiv: { tan: function () { sh("M446 666L512 712L578 666L560 648H464Z", "#fff"); sh("M498 706H526L520 730L538 808L512 836L486 808L504 730Z", "#ff5964"); }, bosh: function () { sh("M340 330Q512 264 684 330Q700 356 660 354Q512 306 364 354Q324 356 340 330Z", "#8a5a33"); sh("M404 312Q398 196 452 186Q486 214 512 198Q538 214 572 186Q626 196 620 312Q512 274 404 312Z", "#a87041"); sh("M406 298Q512 262 618 298", 0, 26, "#3a2414"); } },
    sport: { tan: function () { sh("M430 672L512 780L594 672", 0, 17, INK); sh("M430 672L512 780L594 672", 0, 9, "#ff5964"); ell(512, 806, 41, 41, INK); ell(512, 806, 33, 33, "#ffcf3a"); star5(512, 808, 20, "#fff", 0); }, bosh: function () { sh("M354 372Q512 304 670 372", 0, 48, INK); sh("M354 372Q512 304 670 372", 0, 34, "#ff5964"); sh("M356 372Q512 304 668 372", 0, 9, "#fff"); } },
    kosmos: { orqa: function () { sh("M356 690H668Q692 690 692 720V830Q692 856 664 856H360Q332 856 332 830V720Q332 690 356 690Z", "#c3d3e0"); }, tan: function () { sh(NECK, 0, 54, INK); sh(NECK, 0, 40, "#e8f0f6"); sh("M452 756H572Q584 756 584 768V822Q584 834 572 834H452Q440 834 440 822V768Q440 756 452 756Z", "#e8f0f6", 7); var b = sin(T * 5) > 0; dots([[466, 780]], b ? "#ff5964" : "#ffb3ba", 10); dots([[496, 780]], "#ffcf3a", 10); dots([[526, 780]], b ? "#9be27a" : "#4fbf26", 10); sh("M462 812H562", 0, 9, "#2bb5f4"); }, bosh: function () {
      g.globalAlpha = .2; ell(512, 440, 330, 236, "#dff4ff"); g.globalAlpha = 1; g.beginPath(); g.ellipse(512, 440, 330, 236, 0, 0, TAU); g.lineWidth = 15; g.strokeStyle = INK; g.stroke(); g.lineWidth = 7; g.strokeStyle = "#eaf6ff"; g.stroke(); g.globalAlpha = .85; sh("M232 372Q268 274 372 240", 0, 17, "#fff"); g.globalAlpha = 1; sh("M694 238L726 170", 0, 10); ell(730, 160, 18, 18, INK); ell(730, 160, 12, 12, sin(T * 6) > 0 ? "#ff5964" : "#ffb3ba"); } },
    sehrgar: { orqa: function () { cape("#3949c6", "#2734a0"); }, tan: function () { sh("M446 666L512 716L578 666", 0, 14, "#ffcf3a"); star5(512, 726, 24, "#ffcf3a", 6); }, bosh: function () { var z = sin(T * 2) * 8; sh("M396 316Q450 226 " + (556 + z) + " 98Q" + (546 + z) + " 170 578 214Q612 262 628 316Q512 276 396 316Z", "#3949c6"); star5(486, 256, 20, "#ffcf3a", 0); star5(558, 206, 14, "#fff", 0); star5(580, 272, 15, "#ffcf3a", 0); sh("M322 338Q512 256 702 338Q716 362 680 362Q512 306 344 362Q308 362 322 338Z", "#2734a0"); } },
    suzuvchi: { tan: function () { ["#ff5964", "#fff"].forEach(function (q, i) { g.save(); if (i) g.setLineDash([58, 58]); if (!i) { g.beginPath(); g.ellipse(512, 800, 190, 58, 0, 0, TAU); g.lineWidth = 78; g.strokeStyle = INK; g.stroke(); } g.beginPath(); g.ellipse(512, 800, 190, 58, 0, 0, TAU); g.lineWidth = 62; g.strokeStyle = q; g.lineCap = "butt"; g.stroke(); g.restore(); }); sh("M352 762Q430 726 512 722", 0, 10, "#ffffffaa"); }, bosh: function () { sh("M362 366Q512 296 662 366", 0, 26, INK); sh("M362 366Q512 296 662 366", 0, 15, "#ffcf3a"); sh("M424 270Q512 238 600 270Q616 322 596 344Q512 318 428 344Q408 322 424 270Z", "#ffcf3a"); sh("M444 284Q512 260 580 284Q588 314 576 326Q512 306 448 326Q436 314 444 284Z", "#bfeaff", 5); sh("M456 290Q480 280 500 278", 0, 8, "#fff"); } }
  };
  function wear(z, dx) { var k = KIY[api.wear]; if (!k || !k[z]) return; if (z === "orqa" || WB[z] === 0) return at(dx || 0, 0, 0, k[z]); at(dx || 0, 0, 0, function () { spr(api.wear + z, WB[z], k[z]); }); }
  var WB = { tan: [290, 620, 444, 270], bosh: [160, 60, 720, 640], yuz: [330, 400, 370, 170], niqob: [320, 400, 390, 170] };
  // egiluvchan suyak: s -> e; o = tirsak/tizza qaysi tomonga bukiladi
  function bone(s, e, len, o) {
    var dx = e[0] - s[0], dy = e[1] - s[1], d = Math.hypot(dx, dy) || 1, r = min(d, len * 1.12); dx /= d; dy /= d;
    e = [s[0] + dx * r, s[1] + dy * r];
    var h = Math.sqrt(max(0, len * len - r * r)) * .62, q = o[0] * dx + o[1] * dy;
    return { e: e, c: [(s[0] + e[0]) / 2 + (o[0] - q * dx) * h, (s[1] + e[1]) / 2 + (o[1] - q * dy) * h] };
  }
  var HAND = { ochiq: [[-46, 33], [-15, 40], [17, 39], [47, 31], [-88, 24]], korsat: [[-3, 62], [30, 14], [50, 12], [68, 9], [-70, 17]], musht: [[-34, 7], [-10, 9], [14, 9], [36, 7], [-74, 12]], dam: [[-26, 19], [-4, 23], [18, 22], [38, 16], [-62, 14]] };
  function tube(q, w0, w1, w2) {      // yelkadan bilakka ingichkalashib boradigan qo'l
    var A = [], B = [], n = 14, k; for (k = 0; k <= n; k++) { var t = k / n, m = 1 - t, x = m * m * q[0] + 2 * m * t * q[2] + t * t * q[4], y = m * m * q[1] + 2 * m * t * q[3] + t * t * q[5], X = 2 * m * (q[2] - q[0]) + 2 * t * (q[4] - q[2]), Y = 2 * m * (q[3] - q[1]) + 2 * t * (q[5] - q[3]), L = Math.hypot(X, Y) || 1, w = (t < .5 ? w0 + (w1 - w0) * t * 2 : w1 + (w2 - w1) * (t * 2 - 1)) / 2; A.push([x - Y / L * w, y + X / L * w]); B.unshift([x + Y / L * w, y - X / L * w]); }
    var p = new Path2D(); A.concat(B).forEach(function (v, i) { i ? p.lineTo(v[0], v[1]) : p.moveTo(v[0], v[1]); }); p.closePath(); return p;
  }
  function arm(s, e, side, h, far) {
    var b = bone(s, e, 192, [side * .75, .66]), w = b.e, a = Math.atan2(w[1] - b.c[1], w[0] - b.c[0]), q = [s[0], s[1], b.c[0], b.c[1], w[0], w[1]], d = new Path2D(), fs = new Path2D(), col = far ? "#249fe2" : F;
    a += h.wr; var p = [w[0] + cos(a) * 14, w[1] + sin(a) * 14]; d.moveTo(q[0], q[1]); d.quadraticCurveTo(q[2], q[3], q[4], q[5]);
    h.f.forEach(function (f, i) { var r = a + (f[0] + (i < 4 ? sin(T * 3 * api.rate + i * .9) * 2.5 * h.o : 0)) * Math.PI / 180 * (side < 0 ? -1 : 1), k = i === 4 ? 6 : 13; fs.moveTo(p[0] + cos(r) * k, p[1] + sin(r) * k); fs.lineTo(p[0] + cos(r) * (k + f[1]), p[1] + sin(r) * (k + f[1])); });
    g.lineJoin = "round"; g.save(); g.beginPath(); line(tube(q, 58, 55, 47), 16, INK, "butt"); g.restore();
    ell(p[0], p[1], 36, 36, INK); line(fs, 37, INK); fill(tube(q, 58, 55, 47), col); ell(s[0], s[1], 29, 29, col); ell(w[0], w[1], 23.5, 23.5, col); ell(p[0], p[1], 28, 28, col); line(fs, 21, col);
    if (api && api.wear === "sigma") { fill(tube(q, 60, 57, 50), "#1a2340"); ell(s[0], s[1], 29, 29, "#1a2340"); ell(w[0], w[1], 27, 27, INK); ell(w[0], w[1], 22, 22, "#fff"); at(side * -5, 15, 0, function () { line(d, 8, "#10182f", "butt"); }); at(side * 5, -15, 0, function () { line(d, 6, "#41528a", "butt"); }); line(fs, 7, "#6fd4ff"); }
    else {
    at(side * -5, 15, 0, function () { line(d, 11, far ? "#157fc4" : S, "butt"); }); if (!far) { at(side * 5, -15, 0, function () { line(d, 6, "#7fdcff", "butt"); }); line(fs, 7, "#6fd4ff"); } }
    if (h.o > .05) { g.globalAlpha = min(1, h.o); at(p[0], p[1], a * 180 / Math.PI, function () { ell(-3, 0, 14, 15, "#123b63"); }); h.f.forEach(function (f, i) { if (i > 3) return; var r = a + f[0] * Math.PI / 180 * (side < 0 ? -1 : 1), k = 11 + f[1]; ell(p[0] + cos(r) * k, p[1] + sin(r) * k, 5.5, 5.5, "#123b63"); }); g.globalAlpha = 1; }
  }
  function leg(hx, fx, fy, rot, tn, far) { var col = far ? "#249fe2" : F;
    var b = bone([hx, 838], [fx, fy - 22], 104, [tn || (hx < 512 ? -.5 : .5), -.1]), d = new Path2D(); d.moveTo(hx, 838); d.quadraticCurveTo(b.c[0], b.c[1], fx, fy - 22);
    line(d, 88, INK, "butt"); line(d, 72, col, "butt"); at(-13, 0, 0, function () { line(d, 14, S, "butt"); });
    at(fx + tn * 16, fy, rot, function () { spr(far ? "oyoq2" : "oyoq", [-62, -66, 124, 78], function () { fill(SH.foot, far ? col : GF); line(SH.foot, 8); fill(SH.ankle, col); line(SH.toes, 6); }); });
  }
  // Pozalar. d = qaragan tomoni (-1 chap, 1 o'ng), t = soniya. l/r = panja joyi, lm/rm = panja shakli
  var P = {
    tur: function (t, d) { return { l: [346, 806], r: [678, 806], sy: sin(t * 2.2) * .007, hr: 0, m: "tabassum" }; },
    yur: function (t, d, w) { var a = -w, b = w; function hd(x, f) { return [x + d * f * (f > 0 ? 92 : 66), 808 - max(0, f) * 84 - max(0, -f) * 26]; } return { l: hd(d < 0 ? 372 : 392, a), r: hd(d < 0 ? 632 : 652, b), hr: d * 3, lean: d * 4, lx: d * 5, m: "tabassum" }; },
    tabassum2: function (t) { return { f: 1, l: [470, 712], r: [554, 712], hr: sin(t * 2) * 5, m: "tabassum", bd: -12, big: .6, ear: 7 }; },
    tek: function (t) { return { l: [346, 806], r: [678, 806], hr: 0, hy: 4, lid: .3, sl: 9, ba: 20, bd: 20, m: "xafa", ear: -4 }; },
    yoqmi: function (t) { return { l: [300, 742], r: [724, 742], lm: "musht", rm: "musht", hr: sin(t * 3) * 5, hy: 6, ba: 30, bd: 30, lid: .2, sl: 20, m: "tish", ear: -8, big: .8 }; },
    poyla: function (t) { return { f: 1, l: [404, 800], r: [700, 640], rm: "ochiq", hr: 9 + sin(t * 1.6) * 3, lean: 9, lx: 10, lid: .3, sl: -2, m: "kinoya", bd: -6 }; },
    tik: function (t) { return { l: [346, 806], r: [678, 806], hr: sin(t * 2) * 2, m: "xafa", big: 1.6, bd: -26, ear: 6 }; },
    ogoh: function (t) { var z = sin(t * 7); return { f: 1, l: [330, 760], r: [792 + z * 34, 560 - abs(z) * 8], rm: "korsat", hr: z * 7, ba: 18, bd: 10, m: "xafa" }; },
    shsh: function (t) { return { f: 1, l: [380, 790], r: [536, 610 + sin(t * 3) * 4], rm: "korsat", hr: 6 + sin(t * 2) * 3, lean: 6, m: "oh", bd: -14, lx: sin(t * 3) * 12, ear: 5 }; },
    korsat2: function (t) { var z = .5 + .5 * sin(t * 5); return { f: 1, l: [380, 740], r: [790 + z * 30, 640], rm: "korsat", hr: 5, lean: 5, m: "tabassum", bd: -12, lx: 9, big: .5 }; },
    ikkilan: function (t) { return { f: 1, l: [464 + sin(t * 18) * 16, 700], r: [560 + sin(t * 18) * 16, 704], hr: sin(t * 4) * 6, m: "kinoya", bd: -12, lid: .22, big: .8, ear: 6 }; },
    charchoq: function (t) { return { l: [352, 808], r: [672, 808], hr: -5 + sin(t * 1.4) * 4, hy: 10, lean: -3, lid: .46, sl: -8, ba: -14, m: "xafa", ear: -16 }; },
    qotdi: function (t) { return { l: [346, 806], r: [678, 806], hr: 0, m: "xafa", ear: 4 }; },
    kozcha: function (t) { return { f: 1, l: [474, 706], r: [550, 706], hr: -6 + sin(t * 2) * 3, big: 2.2, ba: -22, bd: -4, m: "xafa", ear: -12 }; },
    yugur: function (t, d, w) { return { l: [350 + w * 74, 730], r: [674 + w * 74, 730], hr: d * 6 + w * 3, lean: d * 11, ba: 24, bd: 16, m: "xafa" }; },
    korsat: function (t, d, w, a) { var z = Math.pow(.5 - .5 * cos(t * 6), 2), p = [512 + d * (262 + z * 74), max(a, 585) + 22 - z * 22], q = [512 - d * 150, 792]; return { f: 1, l: d < 0 ? p : q, r: d < 0 ? q : p, lm: d < 0 ? "korsat" : "dam", rm: d < 0 ? "dam" : "korsat", hr: d * (3 + z * 5), hy: z * 4, lean: d * (1 + z * 5), ba: 26, bd: 18, m: "xafa", lx: d * 8 }; },
    supur: function (t, d) { var z = sin(t * 9), near = [512 + d * (258 + z * 46), 676 - cos(t * 9) * 30], far = [512 + d * (120 - z * 46), 700 + cos(t * 9) * 30]; return { l: d < 0 ? near : far, r: d < 0 ? far : near, lm: "ochiq", rm: "ochiq", f: 1, hr: d * 7 + z * 3, lean: d * 15, ba: 24, bd: 16, m: "baqir" }; },
    tushuntir: function (t, d) { var z = .5 + .5 * sin(t * 4.4), y = .5 + .5 * sin(t * 2.2 + 1), u = [512 + d * (286 + z * 32), 590 - z * 44], q = [512 - d * (186 + y * 62), 772 - y * 92]; return { f: 1, l: d < 0 ? u : q, r: d < 0 ? q : u, lm: d < 0 ? "korsat" : "ochiq", rm: d < 0 ? "ochiq" : "korsat", hr: d * 3 + sin(t * 2.2) * 5, lean: sin(t * 2.2) * 2, bd: -8 - z * 6, m: "tabassum", ly: -5, lx: d * 5 }; },
    quvonch: function (t) { var z = t * 9; return { ear: 9, f: 1, l: [232 + cos(z) * 20, 590 + sin(z) * 38], r: [792 - cos(z + .5) * 20, 590 + sin(z + .5) * 38], lm: "ochiq", rm: "ochiq", hr: sin(z * .5) * 7, lean: sin(z * .5) * 3, e: "kulgi", m: "ochiq", bd: -14 }; },
    hayrat: function (t) { return { ear: 12, l: [330, 610], r: [694, 610], lm: "ochiq", rm: "ochiq", f: 1, e: "yulduz", m: "oh", bd: -30, hr: sin(t * 6) * 4 }; },
    salom: function (t) { var q = -1.95 + sin(t * 8.5) * .42; return { f: 1, l: [276 + cos(q) * 112, 668 + sin(q) * 112], r: [664, 786], lm: "ochiq", hr: -7 + sin(t * 4.2) * 3, lean: -3, m: "ochiq", bd: -8, ear: 6 }; },
    ohoh: function (t) { return { l: [404, 800], r: [620, 800], hr: sin(t * 7) * 9, ba: 20, bd: 14, m: "xafa", ear: -6 }; },
    est: function (t) { return { f: 1, l: [404, 640 + sin(t * 2) * 5], r: [680, 800], lm: "ochiq", hr: -12 + sin(t * 2) * 3, hy: 6, e: "yumuq", m: "oh", ear: -9 }; },
    qara: function (t) { var s = Math.sin(t * 2.2) > 0 ? 1 : -1; return { f: 1, l: [372, 520], r: [676, 806], lm: "dam", hr: s * 9, lx: s * 11, bd: -10, m: "tabassum", ear: 8 }; },
    ushla: function (t, d) { return { f: 1, l: [330, 622], r: [694, 622], hr: sin(t * 8) * 3, ba: 22, bd: 12, m: "ochiq" }; },
    otish: function (t, d) { return { f: 1, l: [512 + d * 290 - 60, 600], r: [512 + d * 290 + 60, 600], lm: "ochiq", rm: "ochiq", lean: d * 15, hr: d * 10, ba: 24, bd: 14, m: "baqir" }; },
    musht: function (t, d) { return { f: 1, l: [350, 700], r: [680, 690], hr: sin(t * 16) * 2, hy: 6, ba: 28, bd: 20, m: "baqir" }; },
    tep: function (t, d) { return { l: [250, 640], r: [774, 640], lm: "ochiq", rm: "ochiq", lean: -d * 13, hr: d * 6, ba: 26, bd: 16, m: "baqir" }; },
    mamnun: function (t) { return { f: 1, l: [470 + sin(t * 16) * 26, 700], r: [554 + sin(t * 16) * 26, 706], hr: sin(t * 5) * 5, e: "kulgi", m: "tabassum", bd: -8 }; },
    gazab: function (t) { var z = sin(t * 24) * 3; return { l: [322 + z, 742], r: [702 + z, 742], lm: "musht", rm: "musht", hr: sin(t * 19) * 1.4, hy: 8 + sin(t * 17) * 2, sy: -.035 + sin(t * 5) * .02, ba: 30, bd: 34, lid: .36, sl: 21, m: "tish", ear: -9 }; },
    hiqil: function (t) { var z = Math.pow(abs(sin(t * 3.1)), 3); return { f: 0, l: [300, 742 - z * 30], r: [724, 742 - z * 30], lm: "ochiq", rm: "ochiq", hy: 6 - z * 16, sy: z * .05 - .03, hr: sin(t * 1.9) * 7, ba: -24, bd: -4, lid: .16, sl: -17, big: 1, e: z > .93 ? "yumuq" : "ochiq", m: "hiq", tr: 2, ear: -20 }; },
    yigi: function (t) { return { ear: -16, l: [392, 560 + sin(t * 8) * 10], r: [632, 560 - sin(t * 8) * 10], f: 1, hy: 14 + sin(t * 18) * 3, hr: sin(t * 2.6) * 6, sy: -.03, ba: -20, e: "yumuq", m: "baqir", tr: 1 }; },
    sigma: function (t) { var u = t % 5.2, k = u > 3.4 && u < 4.7 ? Math.pow(sin((u - 3.4) / 1.3 * 3.1416), .6) : 0, n = Math.pow(max(0, sin(t * 1.5)), 4) * 7; return { f: 1, l: [604 + (690 - 604) * 0, 742], r: [420 + (664 - 420) * k, 760 - (760 - 520) * k], lm: "musht", rm: k > .4 ? "korsat" : "musht", hr: -5 + sin(t * .8) * 3 + k * 5, hy: n - 4, lean: sin(t * .8) * 1.2, bd: -10, ba: 14, m: "kinoya", ear: 3 }; },
    raqs: function (t) { var q = sin(t * 7), z = cos(t * 7); return { f: 1, l: [262 + q * 26, 640 - q * 74], r: [762 + q * 26, 640 + q * 74], lm: "ochiq", rm: "ochiq", hr: -q * 11, hy: abs(z) * 8, lean: q * 8, sy: abs(z) * -.03, e: "kulgi", m: "ochiq", bd: -12, dn: q, ear: 6 }; },
    morala: function (t, d) { return { l: [330, 640], r: [694, 640], lm: "ochiq", rm: "ochiq", f: 1, hr: d * 8 + sin(t * 2) * 3, lean: d * 9, bd: -14, m: "tabassum", lx: d * 8 }; },
    tush: function (t) { return { f: 1, l: [224, 575 + sin(t * 26) * 22], r: [800, 575 - sin(t * 26) * 22], lm: "ochiq", rm: "ochiq", m: "oh", bd: -26 }; }
  };
  var D = { hy: 0, hr: 0, lean: 0, sy: 0, ba: 0, bd: 0, lx: 0, ly: 0, tr: 0, dn: 0, tn: 0, lid: 0, sl: 0, big: 0, rg: 0, eL: 0, eR: 0, lhx: 346, lhy: 806, rhx: 678, rhy: 806, wk: 0 };
  var H = { l: { f: [], wr: 0, o: 0 }, r: { f: [], wr: 0, o: 0 } }, puffs = [], steam = [], stT = 0, vx = 0, ax = 0, ou = 0;
  HAND.dam.forEach(function (f) { H.l.f.push(f.slice()); H.r.f.push(f.slice()); });
  var c = {}, v = {}, pose = "tur", t0 = 0, T = 0, ph = 0, lx = 0, blink = 2, talk = 0, talk0 = 0, words = "", mo = 0, mw = 0;
  for (var k0 in D) { c[k0] = D[k0]; v[k0] = 0; }
  var prev = "tur", pt0 = 0, mixL = .42, api = {
    x: 0, y: 0, d: -1, size: 270, aim: 640, turn: 0, squash: 0, still: false, fist: 0, kick: 0, spin: 0, rage: 0, q: 1, wear: "", wears: Object.keys(KIY), rate: 1,
    pose: function (p) { if (pose !== p) { prev = pose; pt0 = t0; pose = p; t0 = T; mixL = /^(musht|tush|otish|tep|ushla)$/.test(p) ? .16 : .42; } }, tayyor: function () { return nr >= 7 && !!res && !!SM.dome; }, prep: function () { if (nr < 7) return; fit(); if (SM.dome) { var o = api.x; api.x = 0; api.step(.001); api.x = o; } ["dome", "earL", "earR"].forEach(function (k) { if (SM[k] && !SM[k + "X"]) SM[k + "X"] = redden(SM[k]); }); }, get: function () { return pose; },
    talk: function (text, ms) { words = text; talk0 = T; talk = T + ms / 1000; },
    koz: 0, og: function (x, y) { var u = api.size / 844, r = (c.hr + c.lean * .5) * Math.PI / 180, X = x - 512, Y = y + c.hy - 650; return [api.x + (512 + c.lean * 3 - 512 + X * cos(r) - Y * sin(r)) * u, 434 - api.y + (650 + X * sin(r) + Y * cos(r) - GY - 14) * u, c.hr]; },
    talking: function () { return T < talk; },
    hand: function (d) { return api.x + ((d < 0 ? c.lhx : c.rhx) - 512) * api.size / 844 + d * 14; },
    snap: function () { lx = api.x; for (var k in c) v[k] = 0; },
    joy: function (u, yur) { var t = "translate3d(" + (yur ? (api.x + (X0 - 512) * u).toFixed(1) : Math.round(api.x + (X0 - 512) * u)) + "px," + (-api.y).toFixed(1) + "px,0)", tp = ((Y0 - GY - 14) * u).toFixed(1) + "px"; if (t !== joyO) { joyO = t; el.style.transform = t; } if (tp !== topO) { topO = tp; cv.style.top = tp; } },
    step: function (dt) {
      if (api.x < -api.size * 1.2) { if (cv.style.display !== "none") cv.style.display = "none"; T += dt; lx = api.x; return; }      // ekranda yo'q: hech narsa chizilmaydi
      if (cv.style.display !== "block") cv.style.display = "block"; var u = api.size / 844;
      // surilish har kadrda, tananing o'zi esa kuchiga qarab 30 (sekin telefonda 20-24) marta chiziladi
      yig += dt; if (!api.still && dt > .002 && yig < (window.TEZ && TEZ.past ? .046 : /^(tur|qara|morala|est|ushla)$/.test(pose) && abs(api.x - lx) < .5 ? .031 : .0155)) { api.joy(u, api.x !== lx); return; } dt = min(.1, yig); yig = 0;
      T += dt; var dx = (api.x - lx) / u; lx = api.x;
      var sp = min(1, abs(dx) / max(dt, .001) / 160); ph += abs(dx) / 400;       // to'liq sikl (ikki qadam) = 400 birlik
      var nv = dx / max(dt, .001), kv = min(1, dt * 9); ax += ((nv - vx) * 9 - ax) * kv; vx += (nv - vx) * kv;      // tezlanish: qo'zg'alganda orqaga, to'xtaganda oldinga og'adi
      var w = cos(ph * TAU), w2 = sin(ph * TAU), p = P[pose]((T - t0) * api.rate, api.d, w, api.aim), mz = min(1, (T - t0) / mixL), op = mz < 1 ? P[prev]((T - pt0) * api.rate, api.d, w, api.aim) : null, a = { hy: 0, hr: 0, lean: 0, sy: 0, ba: 0, bd: 0, lx: 0, ly: 0, tr: 0, dn: 0, lid: 0, sl: 0, big: 0 }, k;
      for (k in a) { if (typeof p[k] === "number") a[k] = p[k]; if (op) a[k] += ((typeof op[k] === "number" ? op[k] : 0) - a[k]) * (1 - mz * mz * (3 - 2 * mz)); }
      var ear = p.ear || 0, sway = w2 * sp, inert = max(-9, min(9, -ax * .012)); a.lean += sway * 6 + inert; a.hr -= sway * 6 + inert * .8; a.eL = -ear + cos(ph * TAU * 2 - .9) * 7 * sp + inert + (api.y > 4 ? 14 : 0) + a.hr * -.35; a.eR = ear - cos(ph * TAU * 2 - .9) * 7 * sp + inert - (api.y > 4 ? 14 : 0) + a.hr * -.35;
      a.rg = api.rage; if (api.rage > .5 && !p.lid) { a.lid = .3; a.sl = 19; a.ba = 30; a.bd = 30; } a.tn = api.turn; a.wk = sp; a.lhx = p.l[0]; a.lhy = p.l[1]; a.rhx = p.r[0]; a.rhy = p.r[1]; if (op) { var mk = 1 - mz * mz * (3 - 2 * mz); a.lhx += (op.l[0] - a.lhx) * mk; a.lhy += (op.l[1] - a.lhy) * mk; a.rhx += (op.r[0] - a.rhx) * mk; a.rhy += (op.r[1] - a.rhy) * mk; }
      var n = max(1, Math.ceil(dt / .012)), h = dt / n * Math.sqrt(api.rate);      // sekin kompyuterda ham harakat haqiqiy vaqtda ketadi
      for (k in D) { if (api.still) { c[k] = a[k]; continue; } for (var i = 0; i < n; i++) { var st = k[0] === "r" && k[1] === "h" ? .72 : k[0] === "l" && k[1] === "h" ? .86 : k === "hr" ? .6 : k === "eL" || k === "eR" ? .5 : 1; v[k] += ((a[k] - c[k]) * 340 * st - v[k] * (st < .6 ? 19 : 33 * Math.sqrt(st))) * h; c[k] += v[k] * h; } }
      api.squash *= Math.exp(-dt * 9); var lift2 = w2 * w2, sq = c.sy - api.squash + (lift2 - .5) * .035 * c.wk, bob = (4 - lift2 * 20) * c.wk;
      if (nr < 7) { api.joy(u, dx); return; } fit(); api.joy(u, dx);
      var r = cv.width / VW; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.setTransform(r, 0, 0, r, -X0 * r, -Y0 * r); g.lineJoin = "round";
      if (api.y / u < 30) ell(512, GY + 4 + api.y / u, 170, 17, "rgba(11,90,148,.2)");
      puffs = puffs.filter(function (z) { return T - z.t < .7; }); puffs.forEach(function (z) { var q = (T - z.t) / .7, X = 512 + (z.x - api.x) / u; g.globalAlpha = (1 - q) * .9; [-1, 0, 1].forEach(function (n) { ell(X - z.d * 20 * q + n * (14 + 34 * q), GY - 4 - (n ? 10 : 22) * Math.sin(q * 2.4), 7 + 9 * q, 7 + 8 * q, "#b4def5"); }); }); g.globalAlpha = 1;
      g.translate(512, GY); g.scale(1 - sq * .8, 1 + sq); g.translate(-512, -GY); if (api.spin) piv(api.spin, 512, 600);
      var hot = max(0, (c.rg - .55) / .45); if (hot > .02) [[0, "#ff5a1f", 1], [1, "#ffb52e", .72], [2, "#fff3b0", .42]].forEach(function (z) {      // alanga
        g.beginPath(); g.moveTo(250 + z[0] * 40, GY); for (var i = 0; i <= 8; i++) { var x0 = 250 + z[0] * 40, W0 = (524 - z[0] * 80) / 8, x = x0 + i * W0, hh = hot * z[2] * (250 + 170 * sin(i / 8 * 3.14)) * (.72 + .28 * sin(T * 9 + i * 2.1 + z[0])); if (i) g.quadraticCurveTo(x - W0 * .5, GY - 20, x, GY - 60 * hot * z[2]); if (i < 8) { g.quadraticCurveTo(x + W0 * .05, GY - hh * .55, x + W0 * (.5 + .25 * sin(T * 7 + i)), GY - hh); g.quadraticCurveTo(x + W0 * .75, GY - hh * .5, x + W0 * .9, GY - 40); } } g.lineTo(774 - z[0] * 40, GY); g.closePath(); g.fillStyle = z[1]; g.globalAlpha = .93; g.fill(); g.globalAlpha = 1; });
      g.save(); piv(c.lean, 512, 850); g.translate(-26 - c.tn * 8, bob); piv(sin(T * 9 * api.rate) * c.wk * 9, 655, 825); im("tail"); g.restore();
      // qadam: tovondan bosadi -> yerda orqaga ketadi -> uchidan ko'tariladi -> havoda oldinga o'tadi
      var dir = dx ? Math.sign(dx) : api.d, air = api.y > 4, cu = ph % 1;
      function foot(q) { q = (q % 1 + 1) % 1; var A = 88, z; if (q < .5) return [A * (1 - 4 * q), q > .4 ? -(q - .4) * 120 : 0, q < .09 ? -20 * (1 - q / .09) : q > .38 ? 34 * (q - .38) / .12 : 0]; z = (q - .5) * 2; z = z * z * (3 - 2 * z); return [-A + 2 * A * z, -12 * (1 - z) - 44 * Math.sin((q - .5) * TAU), 34 - 54 * z]; }
      if (c.wk > .3 && !air) [0, .5].forEach(function (o, n) { if ((ou + o) % 1 > .8 && (cu + o) % 1 < .3) puffs.push({ x: api.x + ((n ? 556 : 468) - 512 + dir * 84) * u, t: T, d: dir }); }); ou = cu;
      [[448, 0, -1], [576, .5, 1]].sort(function (m, n) { return (n[2] - m[2]) * (c.tn > 0 ? -1 : 1) * -1; }).forEach(function (q) {
        var o = foot(ph + q[1]), k = c.wk, hx = q[0] + (512 - q[0]) * .3 * k, fx = q[0] + ((512 - q[0]) * .45 + o[0] * dir) * k, y = GY - 6 + o[1] * k - max(0, -c.dn * q[2]) * 34, rot = o[2] * dir * k;
        if (q[2] === api.d) { fx += api.d * 165 * api.kick; y -= 120 * api.kick; rot -= api.d * 62 * api.kick; } if (air) { fx += q[2] * 16; y -= 12 + sin(T * 13 + q[1] * TAU) * 10; rot += q[2] * 16; }
        leg(hx + c.dn * 14, fx + c.dn * 6, y, rot, c.tn, k > .35 && q[2] === dir);
      });
      g.save(); g.translate(c.dn * 26 + w2 * 7 * c.wk, bob); piv(c.lean, 512, 850);
      // panja harakatga kechikib ergashadi, barmoqlar silliq ochiladi
      ["l", "r"].forEach(function (z) { var q = H[z], md = p[z + "m"] || "dam", vX = v[z + "hx"], vY = v[z + "hy"], sd = z === "l" ? -1 : 1, tw = max(-.6, min(.6, (vX * .9 * -(c[z + "hy"] < 700 ? -1 : 1) + vY * -sd * .5) * -.0011)), e1 = min(1, dt * 11); q.wr += (tw - q.wr) * min(1, dt * 9); q.o += ((md === "ochiq" ? 1 : 0) - q.o) * e1; q.f.forEach(function (f, n) { f[0] += (HAND[md][n][0] - f[0]) * e1; f[1] += (HAND[md][n][1] - f[1]) * e1; }); });
      function one(z, far) { if (z === "l") arm([394, 698], [c.lhx, c.lhy], -1, H.l, far); else arm([630, 698], [c.rhx, c.rhy], 1, H.r, far); }
      var farArm = !p.f && c.wk > .35 ? (dir < 0 ? "l" : "r") : ""; if (farArm) one(farArm, true);      // narigi qo'l gavda ortida
      wear("orqa"); spr("tana", [320, 600, 384, 300], function () { fill(SH.body, GB); line(SH.rim, 9, "#8fe0ff"); fill(SH.shade, S); line(SH.bodyL, 8); }); at(c.tn * 14, 0, 0, function () { fill(SH.belly, LT); });
      at(c.tn * 8, 0, 0, function () { spr("yoqa", [370, 630, 284, 154], function () { at(0, 9, 0, function () { fill(SH.fluff, "#8cc4e2"); }); fill(SH.fluff, "#e2f8fd"); line(SH.fluff, 5, "#2f78ad"); g.globalAlpha = .6; fill(SH.neck, "#7fb9dc"); g.globalAlpha = 1; }); });
      // qizillik iyakdan tepaga ko'tariladi
      function hotIm(k) { if (c.rg < .02) return; if (!SM[k + "X"] && SM[k]) SM[k + "X"] = redden(SM[k]); var y = 668 - c.rg * 490, q; g.save(); g.beginPath(); g.moveTo(60, 700); g.lineTo(60, y); for (q = 60; q <= 960; q += 30) g.lineTo(q, y + sin(q / 45 + T * 9) * 9); g.lineTo(960, 700); g.closePath(); g.clip(); im(k, k + "X"); g.restore(); }
      function arms() { if (farArm !== "l") one("l"); if (farArm !== "r") one("r"); }
      wear("tan", c.tn * 8); if (!p.f) arms();
      g.save(); g.translate(c.tn * 10, c.hy); piv(c.hr + (T < talk ? sin(T * 7) * 1.8 : 0), 512, 640); if (T < talk) g.translate(0, -mo * 5); at(0, 0, 0, function () { piv(c.eL, 350, 390); im("earL"); hotIm("earL"); }); at(0, 0, 0, function () { piv(c.eR, 674, 390); im("earR"); hotIm("earR"); }); im("dome"); hotIm("dome"); g.translate(c.tn * 34, 0);
      ell(512, 586, 77 - abs(c.tn) * 6, 56, LT); g.globalAlpha = 1 + min(0, c.tn) * .8; spr2(366); g.globalAlpha = 1 - max(0, c.tn) * .8; spr2(658); g.globalAlpha = 1;
      var e = p.e || "ochiq", m = c.rg > .5 && (p.m === "tabassum" || p.m === "xafa") ? "tish" : p.m, tl = T < talk; if (e === "ochiq") { if (T > blink + .13) blink = T + 4 + Math.random() * 4; else if (T > blink) e = "yumuq"; }
      wear("niqob"); if (e === "ochiq") [["eyeL", 412, 1], ["eyeR", 612, -1]].forEach(function (q) { at(q[1] + c.lx, 485 + c.ly, 0, function () {
        g.save(); g.translate(-q[1], -485); im(q[0]); g.restore();
        if (c.big > .1) { g.save(); g.beginPath(); g.ellipse(0, -2, 43, 47, 0, 0, TAU); g.clip(); g.globalAlpha = .8 * min(1, c.big); g.fillStyle = "#bfeaff"; g.beginPath(); g.moveTo(-60, 60); for (var i = -60; i <= 60; i += 10) g.lineTo(i, 17 + sin(i / 13 + T * 7) * 4); g.lineTo(60, 60); g.fill(); g.globalAlpha = 1; ell(-15 + sin(T * 21) * 2, -16, 14, 16, "#fff"); ell(15, 9 + sin(T * 17) * 2, 7, 7, "#fff"); g.restore(); }
        if (api.koz > .01) { var kz = api.koz, pr = 7 + 3 * sin(T * 13), q9 = g.createRadialGradient(0, 2, 4, 0, 2, 52); q9.addColorStop(0, "#fff36b"); q9.addColorStop(.3, "#ff3b1f"); q9.addColorStop(1, "#8f0010"); g.save(); g.globalAlpha = min(1, kz * 1.4); g.beginPath(); g.ellipse(0, 1, 47 * 1, 52, 0, 0, TAU); g.fillStyle = q9; g.fill(); g.beginPath(); g.ellipse(0, 2, pr, 32, 0, 0, TAU); g.fillStyle = "#1a0006"; g.fill(); ell(-16, -20, 8, 9, "#fff"); g.globalCompositeOperation = "lighter"; var q8 = g.createRadialGradient(0, 0, 20, 0, 0, 120); q8.addColorStop(0, "rgba(255,40,20,.55)"); q8.addColorStop(1, "rgba(255,0,0,0)"); g.fillStyle = q8; g.fillRect(-130, -130, 260, 260); g.restore(); }
        if (c.lid > .03) { g.save(); g.beginPath(); g.ellipse(0, -1, 55, 60, 0, 0, TAU); g.clip(); g.rotate(c.sl * q[2] * Math.PI / 180); var ly = -58 + c.lid * 112; g.fillStyle = c.rg > .55 ? "#ef5a48" : F; g.fillRect(-90, -130, 180, 130 + ly); g.fillStyle = INK; g.fillRect(-90, ly - 5, 180, 10); g.restore(); }
      }, 1 + c.big * .1, 1 + c.big * .1); }); else [413, 611].forEach(function (x) { at(x, 482, 0, function () { if (e === "yulduz") { fill(SH.star, "#fff"); line(SH.star, 7); } else line(e === "kulgi" ? SH.happy : SH.shut); }); });
      at(398, 396 + c.bd, c.ba, function () { line(SH.bl); }); at(626, 396 + c.bd, -c.ba, function () { line(SH.br); });
      // og'iz shakli: a = katta, o/u = dumaloq, e/i = keng, m/b/p = yumuq
      var go = 0, gw = 1; if (tl) { var ch = words[Math.floor((T - talk0) / (talk - talk0) * words.length)] || " "; if (/[aAаА]/.test(ch)) { go = 1; gw = 1.05; } else if (/[oOuUоОуУ]/.test(ch)) { go = .85; gw = .6; } else if (/[eEiIеЕиИяЯёЁыэ]/.test(ch)) { go = .5; gw = 1.25; } else if (/[mMbBpPмбп.,!?— ]/.test(ch)) go = .04; else go = .3; }
      mo += (go - mo) * min(1, dt * 26); mw += (gw - mw) * min(1, dt * 20);
      at(512, 574, 0, function () {
        if (tl && m !== "hiq" && !(m === "tish" && mo < .3) || !tl && mo > .08 && m !== "tish" && m !== "hiq" && m !== "baqir" && m !== "ochiq" && m !== "oh") {
          var H = 8 + mo * 58, Wd = 38 * mw, o = new Path2D(); o.moveTo(-Wd, 10); o.quadraticCurveTo(0, 20, Wd, 10); o.bezierCurveTo(Wd, 10 + H * 1.1, -Wd, 10 + H * 1.1, -Wd, 10); o.closePath();
          fill(o, "#6d1b2f"); g.save(); g.clip(o); ell(0, 14 + H * .86, Wd * .72, H * .36, "#ff7f8e"); if (mo > .35) { g.fillStyle = "#fff"; g.fillRect(-Wd * .55, 8, Wd * 1.1, 12); } g.restore(); line(o, 7); if (c.rg < .5) line(SH.w); return;
        }
        if (m === "ochiq") { fill(SH.open, "#6d1b2f"); line(SH.open, 7); fill(SH.tong, "#ff7f8e"); }
        if (m === "ochiq" || m === "tabassum") line(SH.w); if (m === "xafa") line(SH.sad);
        if (m === "kinoya") { line(P2("M-46 0Q-30 14 -4 12Q34 8 54 -20")); line(P2("M44 -26Q58 -26 62 -14"), 7); }
        if (m === "oh") { ell(0, 32, 20, 25, INK); ell(0, 32, 14, 19, "#6d1b2f"); }
        if (m === "tish") { var jx = sin(T * 26) * 1.5, tp = P2("M-50 14Q0 0 50 14Q56 46 42 52Q0 42 -42 52Q-56 46 -50 14Z"); at(jx, 0, 0, function () { fill(tp, "#fff"); g.save(); g.clip(tp); line(P2("M-60 32Q0 20 60 32M-32 0V60M-16 0V60M0 0V60M16 0V60M32 0V60"), 4); g.restore(); line(tp, 8); }); }
        if (m === "hiq") { var qv = sin(T * 24) * 4, op = 34 + 16 * abs(sin(T * 3.1)), mp = P2("M-52 " + (30 + qv) + "Q-44 0 -20 6Q0 " + (12 + qv) + " 20 6Q44 0 52 " + (30 - qv) + "Q50 " + (32 + op) + " 0 " + (34 + op) + "Q-50 " + (32 + op) + " -52 " + (30 + qv) + "Z"); fill(mp, "#6d1b2f"); g.save(); g.clip(mp); ell(0, 40 + op, 34, 24, "#ff7f8e"); ell(0, 14, 7, 13, "#ff7f8e"); g.restore(); line(mp, 7); }
        if (m === "baqir") { fill(SH.cry, "#6d1b2f"); line(SH.cry, 7); }
      });
      im("nose"); wear("yuz"); if (c.rg > .7) at(664, 318, 12, function () { g.strokeStyle = "#8f0f14"; line(P2("M-9 -34Q-7 -9 -34 -9M9 -34Q7 -9 34 -9M-9 34Q-7 9 -34 9M9 34Q7 9 34 9"), 11, "#8f0f14"); }, 1 + .16 * sin(T * 11), 1 + .16 * sin(T * 11));
      if (c.tr > .05 && c.tr < 1.4) { g.globalAlpha = min(1, c.tr); [SH.t1, SH.t2].forEach(function (q) { fill(q, "#dff6ff"); line(q, 5, "#58bdf0"); }); g.globalAlpha = 1; }
      g.translate(c.tn * -20, 0); wear("bosh");
      g.restore(); if (p.f) arms();
      if (c.tr > 1.3) [-1, 1].forEach(function (sd) {      // ko'z yoshi fontani
        var k = min(1, (c.tr - 1.3) / .5), wb = sin(T * 6 + sd) * 14, x0 = 512 + sd * 122, ex = 512 + sd * (330 * k + wb), d = new Path2D(); d.moveTo(x0, 516); d.bezierCurveTo(x0 + sd * 70, 400 - 40 * k + wb, ex, 470 + wb, ex + sd * 24, GY - 6);
        line(d, 36, "#3fa9e6"); line(d, 26, "#bdeaff"); g.save(); g.setLineDash([46, 34]); g.lineDashOffset = -T * 520; line(d, 8, "#fff"); g.restore();
        for (var n = 0; n < 7; n++) { var q = (T * 1.7 + n / 7) % 1, a = n * 2.4; ell(ex + sd * 24 + cos(a) * 86 * q, GY - 8 - sin(q * 3.14) * (46 + 18 * (n % 3)), 11 * (1 - q) + 3, 11 * (1 - q) + 3, n % 2 ? "#bdeaff" : "#3fa9e6"); }
      });
      if (c.tr > .4 && c.tr < 1.4) for (i = 0; i < 6; i++) { var q = (T * 1.1 + i / 6) % 1, s1 = i % 2 ? 1 : -1, X = 512 + s1 * (150 + q * 150), Y = 600 - 90 * q + 330 * q * q; ell(X, Y, 15 - q * 5, 15 - q * 5, "#58bdf0"); ell(X, Y, 10 - q * 5, 10 - q * 5, "#dff6ff"); }
      stT += dt; if (c.rg > .62 && stT > .035) { stT = 0; [-1, 1].forEach(function (sd) { if (sin(T * 5) > -.45) steam.push({ x: 512 + sd * 318, y: 400, vx: sd * (90 + Math.random() * 130), vy: -110 - Math.random() * 120, t: T, z: .7 + Math.random() * .7 }); }); }
      steam = steam.filter(function (q) { return T - q.t < .85; }); steam.forEach(function (q) { var z = (T - q.t) / .85, e = 1 - (1 - z) * (1 - z), X = q.x + q.vx * e * .8, Y = q.y + q.vy * e, rr = (16 + 50 * e) * q.z; g.globalAlpha = (1 - z) * .95; ell(X, Y, rr + 4, rr + 4, "#9fc6de"); ell(X, Y, rr, rr, "#fff"); }); g.globalAlpha = 1;
      if (api.fist > .02) at(530, 640 - api.fist * 40, 0, function () {      // musht ekranga qarab kattalashadi
        ell(0, 0, 44, 41, INK); ell(0, 0, 38, 35, F); ell(4, 13, 28, 18, S); ell(0, -2, 34, 27, F); line(P2("M-15 -31V-9M1 -34V-9M17 -30V-9"), 5);
      }, 1 + api.fist * 3.4, 1 + api.fist * 3.4);
      g.restore();
    }
  };
  return api;
};
