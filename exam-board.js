/* السبورة الذكية v4: إرفاق الحل، أقلام، تسطير، خطوط عربية، رياضيات، أشكال، مساحة قابلة للتكبير. محلية بالكامل، بلا أي طلب خارجي. */
(function () {
  'use strict';
  if (!window.ExamTools) window.ExamTools = {};
  var W = 1000;
  var FONTS = [['Noto Naskh Arabic', 'نسخ'], ['Aref Ruqaa', 'رقعة'], ['Reem Kufi', 'كوفي'], ['Amiri', 'أميري'], ['Cairo', 'القاهرة'], ['Katibeh', 'كتيبة'], ['Arial', 'عادي']];
  var COLORS = [['#173b60', 'أزرق'], ['#111827', 'أسود'], ['#dc2626', 'أحمر'], ['#16803b', 'أخضر'], ['#9333ea', 'بنفسجي'], ['#e68a00', 'برتقالي']];
  var SYMS = ['+', '−', '×', '÷', '=', '≠', '≈', '<', '>', '≤', '≥', '٪', '√', '²', '³', 'π', '∠', '°', '⊥', '∥', '∴', '∞', '½', '⅓', '¼', '¾', '⅔', '→', '،', '٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  var SHAPES = [['line', 'خط مستقيم'], ['arrow', 'سهم'], ['rect', 'مستطيل'], ['square', 'مربع'], ['circle', 'دائرة'], ['ellipse', 'قطع ناقص'], ['triangle', 'مثلث'], ['rtri', 'مثلث قائم'], ['para', 'متوازي أضلاع'], ['trap', 'شبه منحرف'], ['rhomb', 'معين'], ['pent', 'خماسي'], ['hex', 'سداسي'], ['cube', 'مكعب'], ['cyl', 'أسطوانة'], ['angle', 'زاوية'], ['axes', 'محورا إحداثيات'], ['table', 'جدول']];
  var PENS = [['ink', '✎ حبر'], ['pencil', '✏ رصاص'], ['marker', '🖍 تحديد'], ['brush', '🖌 فرشاة'], ['nib', '✒ قلم خط'], ['dash', '┈ متقطع']];
  var BGS = [['notebook', 'دفتر مسطّر'], ['none', 'بلا'], ['grid', 'مربعات'], ['small', 'مربعات صغيرة'], ['ruled', 'مسطّر'], ['dots', 'نقاط']];
  var PAGECOL = [['#ffffff', 'أبيض'], ['#fffbe8', 'كريمي'], ['#eef7ff', 'أزرق فاتح'], ['#eefaf0', 'أخضر فاتح']];
  var active = null, uid = 1;
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hi(s) { return String(s).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  function en(s) { return String(s).replace(/[٠-٩]/g, function (d) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); }); }
  function todayHi() { var t = new Date(); return hi(t.getFullYear() + '/' + ('0' + (t.getMonth() + 1)).slice(-2) + '/' + ('0' + t.getDate()).slice(-2)); }
  var fontLoads = {};
  function fontReady(fam, bold) {
    var k = fam + (bold ? '7' : '4');
    if (fontLoads[k] !== undefined) return fontLoads[k] === true;
    if (!document.fonts || !document.fonts.load) { fontLoads[k] = true; return true; }
    fontLoads[k] = false;
    document.fonts.load((bold ? '700 ' : '400 ') + '20px "' + fam + '"', 'ابجد١٢٣').then(function () { fontLoads[k] = true; fontLoads.cb && fontLoads.cb(); }, function () { fontLoads[k] = true; });
    return false;
  }
  var mctx = document.createElement('canvas').getContext('2d');
  function fontStr(o, S) { return (o.b ? '700 ' : '400 ') + (o.fs * S) + 'px "' + o.fam + '",Arial,sans-serif'; }
  function textLines(o) { return String(o.text || '').split('\n'); }
  function textBox(o) {
    mctx.font = fontStr(o, 1);
    var ls = textLines(o), w = 0; ls.forEach(function (l) { w = Math.max(w, mctx.measureText(l).width); });
    var h = ls.length * o.fs * 1.35;
    return { x: o.p[0][0] - w / 2, y: o.p[0][1] - h / 2, w: w, h: h };
  }
  function bbox(o) {
    if (o.t === 'text') return textBox(o);
    var x1 = 1e9, y1 = 1e9, x2 = -1e9, y2 = -1e9;
    o.p.forEach(function (q) { x1 = Math.min(x1, q[0]); y1 = Math.min(y1, q[1]); x2 = Math.max(x2, q[0]); y2 = Math.max(y2, q[1]); });
    var m = (o.w || 4) / 2; return { x: x1 - m, y: y1 - m, w: x2 - x1 + 2 * m, h: y2 - y1 + 2 * m };
  }
  function segDist(px, py, a, b) {
    var dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / l)) : 0;
    return Math.hypot(px - (a[0] + t * dx), py - (a[1] + t * dy));
  }
  function hit(o, x, y, tol) {
    if (o.t === 'erase') return false;
    if (o.t === 'pen') { for (var i = 0; i < o.p.length; i++) { if (segDist(x, y, o.p[i], o.p[Math.min(i + 1, o.p.length - 1)]) <= tol + (o.w || 4)) return true; } return false; }
    if (o.t === 'line' || o.t === 'arrow' || o.t === 'uline') return segDist(x, y, o.p[0], o.p[1]) <= tol + (o.w || 4);
    var b = bbox(o); return x >= b.x - tol && x <= b.x + b.w + tol && y >= b.y - tol && y <= b.y + b.h + tol;
  }
  function norm(a, b) { var x = Math.min(a[0], b[0]), y = Math.min(a[1], b[1]); return { x: x, y: y, w: Math.abs(b[0] - a[0]), h: Math.abs(b[1] - a[1]), dx: b[0] - a[0], dy: b[1] - a[1] }; }
  function poly(ctx, pts, close) { ctx.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); if (close) ctx.closePath(); }
  function regular(n, r) { var pts = []; for (var i = 0; i < n; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; pts.push([r.x + r.w / 2 + Math.cos(a) * r.w / 2, r.y + r.h / 2 + Math.sin(a) * r.h / 2]); } return pts; }
  /* مسارات الأشكال: الإحداثيات منطقية (١٠٠٠ عرض الصفحة) وتضرب في S عند الرسم */
  function shapePath(ctx, o, S) {
    var a = o.p[0], b = o.p[1], r = norm(a, b), k = function (v) { return v * S; }, X = k(r.x), Y = k(r.y), Wd = k(r.w), H = k(r.h);
    var sc = function (pts) { return pts.map(function (q) { return [q[0] * S, q[1] * S]; }); };
    switch (o.t) {
      case 'line': ctx.moveTo(a[0] * S, a[1] * S); ctx.lineTo(b[0] * S, b[1] * S); return false;
      case 'arrow': {
        var ang = Math.atan2(b[1] - a[1], b[0] - a[0]), hl = Math.max(14, (o.w || 4) * 3.5);
        ctx.moveTo(a[0] * S, a[1] * S); ctx.lineTo(b[0] * S, b[1] * S);
        ctx.moveTo(b[0] * S, b[1] * S); ctx.lineTo((b[0] - hl * Math.cos(ang - .45)) * S, (b[1] - hl * Math.sin(ang - .45)) * S);
        ctx.moveTo(b[0] * S, b[1] * S); ctx.lineTo((b[0] - hl * Math.cos(ang + .45)) * S, (b[1] - hl * Math.sin(ang + .45)) * S); return false;
      }
      case 'rect': ctx.rect(X, Y, Wd, H); return true;
      case 'square': { var n = Math.min(r.w, r.h); ctx.rect(k(a[0] + (r.dx < 0 ? -n : 0)), k(a[1] + (r.dy < 0 ? -n : 0)), k(n), k(n)); return true; }
      case 'circle': { var d = Math.min(r.w, r.h); ctx.arc(k(r.x + r.w / 2), k(r.y + r.h / 2), k(d / 2), 0, 7); return true; }
      case 'ellipse': ctx.ellipse(X + Wd / 2, Y + H / 2, Math.max(.1, Wd / 2), Math.max(.1, H / 2), 0, 0, 7); return true;
      case 'triangle': poly(ctx, sc([[r.x + r.w / 2, r.y], [r.x + r.w, r.y + r.h], [r.x, r.y + r.h]]), true); return true;
      case 'rtri': {
        poly(ctx, sc([[r.x, r.y], [r.x, r.y + r.h], [r.x + r.w, r.y + r.h]]), true);
        var m = Math.min(22, r.w / 4, r.h / 4); ctx.moveTo(k(r.x), k(r.y + r.h - m)); ctx.lineTo(k(r.x + m), k(r.y + r.h - m)); ctx.lineTo(k(r.x + m), k(r.y + r.h)); return true;
      }
      case 'para': poly(ctx, sc([[r.x + r.w * .25, r.y], [r.x + r.w, r.y], [r.x + r.w * .75, r.y + r.h], [r.x, r.y + r.h]]), true); return true;
      case 'trap': poly(ctx, sc([[r.x + r.w * .22, r.y], [r.x + r.w * .78, r.y], [r.x + r.w, r.y + r.h], [r.x, r.y + r.h]]), true); return true;
      case 'rhomb': poly(ctx, sc([[r.x + r.w / 2, r.y], [r.x + r.w, r.y + r.h / 2], [r.x + r.w / 2, r.y + r.h], [r.x, r.y + r.h / 2]]), true); return true;
      case 'pent': poly(ctx, sc(regular(5, r)), true); return true;
      case 'hex': { var q = []; for (var i = 0; i < 6; i++) { var an = i * Math.PI / 3; q.push([r.x + r.w / 2 + Math.cos(an) * r.w / 2, r.y + r.h / 2 + Math.sin(an) * r.h / 2]); } poly(ctx, sc(q), true); return true; }
      case 'cube': {
        var dd = Math.min(r.w, r.h) * .3, fx = r.x, fy = r.y + dd, fw = r.w - dd, fh = r.h - dd;
        ctx.rect(k(fx), k(fy), k(fw), k(fh));
        ctx.moveTo(k(fx), k(fy)); ctx.lineTo(k(fx + dd), k(fy - dd)); ctx.lineTo(k(fx + fw + dd), k(fy - dd)); ctx.lineTo(k(fx + fw), k(fy));
        ctx.moveTo(k(fx + fw + dd), k(fy - dd)); ctx.lineTo(k(fx + fw + dd), k(fy + fh - dd)); ctx.lineTo(k(fx + fw), k(fy + fh));
        ctx.stroke(); ctx.beginPath(); ctx.save(); ctx.setLineDash([k(8), k(6)]); ctx.moveTo(k(fx + dd), k(fy - dd)); ctx.lineTo(k(fx + dd), k(fy + fh - dd)); ctx.lineTo(k(fx + fw + dd), k(fy + fh - dd)); ctx.moveTo(k(fx + dd), k(fy + fh - dd)); ctx.lineTo(k(fx), k(fy + fh)); ctx.stroke(); ctx.restore(); ctx.beginPath(); return false;
      }
      case 'cyl': {
        var ry = Math.min(r.h / 6, r.w / 4);
        ctx.ellipse(X + Wd / 2, k(r.y + ry), Math.max(.1, Wd / 2), k(ry), 0, 0, 7);
        ctx.moveTo(X, k(r.y + ry)); ctx.lineTo(X, k(r.y + r.h - ry)); ctx.ellipse(X + Wd / 2, k(r.y + r.h - ry), Math.max(.1, Wd / 2), k(ry), 0, Math.PI, 0, true); ctx.lineTo(X + Wd, k(r.y + ry)); return true;
      }
      case 'angle': {
        var vx = a[0], vy = b[1];
        ctx.moveTo(k(vx + r.dx), k(vy)); ctx.lineTo(k(vx), k(vy)); ctx.lineTo(k(vx + r.dx * .45), k(a[1]));
        ctx.moveTo(k(vx + Math.sign(r.dx || 1) * Math.min(40, r.w / 3)), k(vy)); ctx.arc(k(vx), k(vy), k(Math.min(40, r.w / 3)), r.dx >= 0 ? 0 : Math.PI, r.dx >= 0 ? -Math.atan2(r.h, r.w * .45) : -Math.PI + Math.atan2(r.h, r.w * .45), true); return false;
      }
      case 'axes': {
        var cx = r.x + r.w / 2, cy = r.y + r.h / 2, st = Math.max(20, Math.min(r.w, r.h) / 10);
        ctx.moveTo(k(r.x), k(cy)); ctx.lineTo(k(r.x + r.w), k(cy)); ctx.moveTo(k(cx), k(r.y)); ctx.lineTo(k(cx), k(r.y + r.h));
        ctx.moveTo(k(r.x + r.w - 12), k(cy - 7)); ctx.lineTo(k(r.x + r.w), k(cy)); ctx.lineTo(k(r.x + r.w - 12), k(cy + 7));
        ctx.moveTo(k(cx - 7), k(r.y + 12)); ctx.lineTo(k(cx), k(r.y)); ctx.lineTo(k(cx + 7), k(r.y + 12));
        for (var x = cx + st; x < r.x + r.w - 14; x += st) { ctx.moveTo(k(x), k(cy - 5)); ctx.lineTo(k(x), k(cy + 5)); }
        for (x = cx - st; x > r.x + 4; x -= st) { ctx.moveTo(k(x), k(cy - 5)); ctx.lineTo(k(x), k(cy + 5)); }
        for (var y = cy + st; y < r.y + r.h - 4; y += st) { ctx.moveTo(k(cx - 5), k(y)); ctx.lineTo(k(cx + 5), k(y)); }
        for (y = cy - st; y > r.y + 14; y -= st) { ctx.moveTo(k(cx - 5), k(y)); ctx.lineTo(k(cx + 5), k(y)); } return false;
      }
      case 'table': {
        var rows = o.rows || 3, cols = o.cols || 3; ctx.rect(X, Y, Wd, H);
        for (var i2 = 1; i2 < rows; i2++) { ctx.moveTo(X, Y + H * i2 / rows); ctx.lineTo(X + Wd, Y + H * i2 / rows); }
        for (var j = 1; j < cols; j++) { ctx.moveTo(X + Wd * j / cols, Y); ctx.lineTo(X + Wd * j / cols, Y + H); } return false;
      }
    }
    return false;
  }
  function drawUline(ctx, o, S) {
    var a = o.p[0], b = o.p[1], y = a[1], w = o.w || 4, x1 = a[0], x2 = b[0], st = o.ul || 'single';
    ctx.beginPath();
    if (st === 'wavy') { var step = Math.max(10, w * 3), up = 1, x = Math.min(x1, x2); ctx.moveTo(x * S, y * S); var xe = Math.max(x1, x2); while (x < xe) { ctx.quadraticCurveTo((x + step / 2) * S, (y + up * w * 1.6) * S, (x + step) * S, y * S); x += step; up = -up; } }
    else { if (st === 'dash') ctx.setLineDash([w * 4 * S, w * 2.5 * S]); if (st === 'dot') { ctx.setLineDash([.1, w * 2.2 * S]); ctx.lineCap = 'round'; } ctx.moveTo(x1 * S, y * S); ctx.lineTo(x2 * S, y * S); if (st === 'double') { ctx.moveTo(x1 * S, (y + w * 2.4) * S); ctx.lineTo(x2 * S, (y + w * 2.4) * S); } }
    ctx.stroke();
  }
  function drawPen(ctx, o, S) {
    var p = o.p, w = (o.w || 6) * S, pen = o.pen || 'ink';
    if (!p.length) return;
    if (pen === 'marker') { ctx.globalAlpha = .35; w *= 3.4; ctx.lineCap = 'butt'; ctx.lineJoin = 'round'; }
    else if (pen === 'pencil') { ctx.globalAlpha = .82; w *= .75; }
    else if (pen === 'dash') ctx.setLineDash([w * 3, w * 2.2]);
    ctx.lineWidth = w;
    if (pen === 'brush' || pen === 'nib') {
      if (p.length === 1) { ctx.beginPath(); ctx.arc(p[0][0] * S, p[0][1] * S, w / 2, 0, 7); ctx.fill(); return; }
      for (var i = 1; i < p.length; i++) {
        var a = p[i - 1], b = p[i], f;
        if (pen === 'brush') f = b[2] == null ? 1 : b[2]; else { f = .28 + Math.abs(Math.sin(Math.atan2(b[1] - a[1], b[0] - a[0]) - .8)) * 1.25; }
        ctx.lineWidth = w * f; ctx.beginPath(); ctx.moveTo(a[0] * S, a[1] * S); ctx.lineTo(b[0] * S, b[1] * S); ctx.stroke();
      }
      return;
    }
    ctx.beginPath();
    if (p.length === 1) { ctx.arc(p[0][0] * S, p[0][1] * S, w / 2, 0, 7); ctx.fill(); return; }
    ctx.moveTo(p[0][0] * S, p[0][1] * S);
    for (var j = 1; j < p.length - 1; j++) { var mx = (p[j][0] + p[j + 1][0]) / 2, my = (p[j][1] + p[j + 1][1]) / 2; ctx.quadraticCurveTo(p[j][0] * S, p[j][1] * S, mx * S, my * S); }
    ctx.lineTo(p[p.length - 1][0] * S, p[p.length - 1][1] * S); ctx.stroke();
  }
  function drawObj(ctx, o, S, redraw) {
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = o.c; ctx.fillStyle = o.c; ctx.lineWidth = (o.w || 4) * S;
    if (o.t === 'erase') { ctx.globalCompositeOperation = 'destination-out'; ctx.lineWidth = (o.w || 30) * S; ctx.strokeStyle = '#000'; drawPen(ctx, { p: o.p, w: o.w || 30, pen: 'ink' }, S); ctx.restore(); return; }
    if (o.t === 'pen') { drawPen(ctx, o, S); ctx.restore(); return; }
    if (o.t === 'text') {
      if (!fontReady(o.fam, o.b) && redraw) { /* يُعاد الرسم عند التحميل */ }
      ctx.font = fontStr(o, S); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      var ls = textLines(o), lh = o.fs * 1.35 * S, y0 = o.p[0][1] * S - (ls.length - 1) * lh / 2;
      ls.forEach(function (l, i) {
        ctx.direction = /[\u0600-\u06FF]/.test(l) ? 'rtl' : 'ltr'; var yy = y0 + i * lh; ctx.fillText(l, o.p[0][0] * S, yy);
        if (o.u) { var w = ctx.measureText(l).width; ctx.lineWidth = Math.max(1.5, o.fs * S / 16); ctx.beginPath(); ctx.moveTo(o.p[0][0] * S - w / 2, yy + o.fs * S * .56); ctx.lineTo(o.p[0][0] * S + w / 2, yy + o.fs * S * .56); ctx.stroke(); }
      });
      ctx.restore(); return;
    }
    if (o.t === 'uline') { drawUline(ctx, o, S); ctx.restore(); return; }
    if (o.dash) ctx.setLineDash([(o.w || 4) * 3 * S, (o.w || 4) * 2.2 * S]);
    ctx.beginPath();
    var closed = shapePath(ctx, o, S);
    if (o.fill && closed) { ctx.save(); ctx.globalAlpha = .2; ctx.fill(); ctx.restore(); }
    ctx.stroke(); ctx.restore();
  }
  function bgPattern(ctx, kind, S, wpx, hpx) {
    if (kind === 'none') return;
    ctx.save(); ctx.strokeStyle = '#c9dbe2'; ctx.fillStyle = '#9db8c2'; ctx.lineWidth = Math.max(1, S);
    var st = (kind === 'small' ? 20 : (kind === 'ruled' || kind === 'notebook') ? 64 : 40) * S, i;
    ctx.beginPath();
    if (kind === 'grid' || kind === 'small') { for (i = st; i < wpx; i += st) { ctx.moveTo(i, 0); ctx.lineTo(i, hpx); } }
    if (kind !== 'dots') { for (i = st; i < hpx; i += st) { ctx.moveTo(0, i); ctx.lineTo(wpx, i); } }
    ctx.stroke();
    if (kind === 'dots') { for (var x = st; x < wpx; x += st) for (var y = st; y < hpx; y += st) { ctx.beginPath(); ctx.arc(x, y, 1.6 * Math.max(1, S * 1.6), 0, 7); ctx.fill(); } }
    if (kind === 'notebook') { ctx.strokeStyle = '#e6b1aa'; ctx.beginPath(); ctx.moveTo((W - 96) * S, 0); ctx.lineTo((W - 96) * S, hpx); ctx.stroke(); }
    ctx.restore();
  }
  /* ===== قوالب رياضية: تُنتج عناصر بسيطة (نص/خط/قلم) ===== */
  function gid() { return 'g' + (uid++); }
  function mk(S, g) {
    return {
      T: function (txt, x, y, fs) { return { id: uid++, g: g, t: 'text', text: S.hindi ? hi(txt) : String(txt), p: [[x, y]], fs: fs || S.fs, fam: S.fam, b: 0, c: S.color }; },
      L: function (x1, y1, x2, y2, w) { return { id: uid++, g: g, t: 'line', p: [[x1, y1], [x2, y2]], w: w || Math.max(3, S.w), c: S.color }; },
      P: function (pts, w) { return { id: uid++, g: g, t: 'pen', pen: 'ink', p: pts, w: w || Math.max(3, S.w), c: S.color }; }
    };
  }
  function fractionObj(S, x, y, num, den, whole) {
    var g = gid(), m = mk(S, g), fs = S.fs, cw = Math.max(String(num).length, String(den).length) * fs * .62 + 18, out = [];
    out.push(m.T(num, x, y - fs * .62)); out.push(m.L(x - cw / 2, y, x + cw / 2, y)); out.push(m.T(den, x, y + fs * .62));
    if (whole) out.push(m.T(whole, x - cw / 2 - String(whole).length * fs * .35 - 6, y, fs * 1.15));
    return out;
  }
  function longDivObj(S, x, y, dividend, divisor, solve, side) {
    var ds = en(dividend).replace(/\D/g, ''), dv = en(divisor).replace(/\D/g, '');
    if (!ds || !dv || +dv === 0) return null;
    var g = gid(), m = mk(S, g), fs = S.fs, dw = fs * .72, n = ds.length, out = [], yq = y, yb = y + fs * .78, yd = yb + fs * .72, x0, xb;
    var col = function (i) { return x0 + i * dw + dw / 2; };
    if (side === 'R') { x0 = x; xb = x0 + n * dw + 14; out.push(m.T(dv, xb + 20 + dv.length * dw / 2, yd));
      out.push(m.P([[xb + 3, yd + fs * .58], [xb + 10, yd + fs * .1], [xb - 6, yb]])); out.push(m.L(x0 - 6, yb, xb - 6, yb)); }
    else { out.push(m.T(dv, x + dv.length * dw / 2, yd)); xb = x + dv.length * dw + 16; x0 = xb + 18;
      out.push(m.P([[xb - 3, yd + fs * .58], [xb - 10, yd + fs * .1], [xb + 6, yb]])); out.push(m.L(xb + 6, yb, x0 + n * dw + 4, yb)); }
    for (var i = 0; i < n; i++) out.push(m.T(ds[i], col(i), yd));
    if (solve) {
      var rem = 0, started = false, row = yd, D = +dv, cur, q, prod, remain, s2, j;
      for (i = 0; i < n; i++) {
        cur = rem * 10 + (+ds[i]); q = Math.floor(cur / D);
        if (!started && q === 0 && i < n - 1) { rem = cur; continue; }
        started = true; out.push(m.T(String(q), col(i), yq));
        prod = q * D; s2 = String(prod); row += fs * 1.12;
        for (j = 0; j < s2.length; j++) out.push(m.T(s2[j], col(i - (s2.length - 1) + j), row));
        out.push(m.L(col(i - Math.max(s2.length, 1) + 1) - dw * .4, row + fs * .52, col(i) + dw * .4, row + fs * .52, 3));
        remain = cur - prod; s2 = String(remain); row += fs * 1.12;
        for (j = 0; j < s2.length; j++) out.push(m.T(s2[j], col(i - (s2.length - 1) + j), row));
        if (i < n - 1) out.push(m.T(ds[i + 1], col(i + 1), row));
        rem = remain;
      }
    }
    return out;
  }
  function vertOpObj(S, x, y, a, b, op, solve) {
    var A = en(a).replace(/[^0-9.]/g, ''), B = en(b).replace(/[^0-9.]/g, '');
    if (!A || !B) return null;
    var g = gid(), m = mk(S, g), fs = S.fs, dw = fs * .66, out = [], sa = A, sb = B, res = '';
    if (op !== '×') {
      var pa = A.split('.'), pb = B.split('.'), F = Math.max((pa[1] || '').length, (pb[1] || '').length), I = Math.max(pa[0].length, pb[0].length);
      var fmt = function (p) { var s = p[0].padStart(I, ' '); if (F) s += '.' + (p[1] || '').padEnd(F, '0'); return s; }; sa = fmt(pa); sb = fmt(pb);
      if (solve) { var r = op === '+' ? +A + +B : +A - +B; res = r.toFixed(F); }
    } else if (solve) { var dec = ((A.split('.')[1] || '').length + (B.split('.')[1] || '').length); res = (+A * +B).toFixed(dec); if (dec) res = res.replace(/\.?0+$/, ''); }
    var len = Math.max(sa.length, sb.length, res.length), x0 = x - len * dw / 2, put = function (s, yy) { for (var i = 0; i < s.length; i++) { if (s[i] !== ' ') out.push(m.T(s[i], x0 + (len - s.length + i) * dw + dw / 2, yy)); } };
    put(sa, y); put(sb, y + fs * 1.15); out.push(m.T(op, x0 - dw * .2, y + fs * 1.15));
    out.push(m.L(x0 - dw * .9, y + fs * 1.75, x0 + len * dw + 6, y + fs * 1.75)); if (res) put(res, y + fs * 2.4);
    return out;
  }
  function numLineObj(S, x, y, from, to, step) {
    from = +en(from); to = +en(to); step = +en(step) || 1; if (!(to > from) || (to - from) / step > 40) return null;
    var g = gid(), m = mk(S, g), L = 820, x1 = x - L / 2, x2 = x + L / 2, out = [], N = Math.round((to - from) / step), fs = Math.max(20, S.fs * .55);
    out.push(m.L(x1 - 24, y, x2 + 24, y)); out.push(m.L(x2 + 24, y, x2 + 10, y - 7, 3)); out.push(m.L(x2 + 24, y, x2 + 10, y + 7, 3)); out.push(m.L(x1 - 24, y, x1 - 10, y - 7, 3)); out.push(m.L(x1 - 24, y, x1 - 10, y + 7, 3));
    for (var i = 0; i <= N; i++) { var xx = x1 + L * i / N, v = from + i * step; v = Math.round(v * 1000) / 1000; out.push(m.L(xx, y - 11, xx, y + 11, 3)); out.push(m.T(String(v), xx, y + 12 + fs * .9, fs)); }
    return out;
  }
  /* ===== السبورة ===== */
  function board(opts) {
    opts = opts || {};
    if (active) active.close();
    var d = document.createElement('dialog'); d.className = 'xb'; d.dir = 'rtl';
    var S = { tab: 'draw', tool: 'pen', pen: 'ink', color: COLORS[0][0], w: 6, fs: 56, fam: FONTS[0][0], bold: false, uline: false, ul: 'single', fill: false, dash: false, hindi: true, zoom: 1, H: 1200, bg: 'notebook', page: '#fffdf7', rows: 3, cols: 3, text: '', pending: null, collapsed: false, noteTitle: '', noteDate: todayHi() };
    var objs = [], hist = [], redo = [], cur = null, sel = {}, ptrs = {}, drag = null, pan = null, marquee = null, key = opts.key ? opts.key + '#v3' : null;
    function loadSaved() {
      if (!key) return;
      try {
        var c = JSON.parse(localStorage.getItem(key) || 'null');
        if (c && Array.isArray(c.objs)) { objs = c.objs; ['H', 'bg', 'page', 'zoom', 'hindi', 'noteTitle', 'noteDate'].forEach(function (k) { if (c[k] != null) S[k] = c[k]; }); if ((c.v == null || c.v < 4) && S.bg === 'none') S.bg = 'notebook'; uid = objs.reduce(function (a, o) { return Math.max(a, (o.id || 0) + 1); }, uid); return; }
        var old = JSON.parse(localStorage.getItem(opts.key) || 'null');
        if (old && Array.isArray(old.strokes)) { old.strokes.forEach(function (o) { var q = { id: uid++, t: o.tool === 'erase' ? 'erase' : o.tool === 'pen' ? 'pen' : o.tool === 'text' ? 'text' : o.tool === 'rect' ? 'rect' : o.tool === 'fraction' || o.tool === 'divide' ? 'line' : o.tool, c: o.color, w: (o.size || 4) * 1.5, pen: 'ink', p: o.p.map(function (z) { return [z[0] * W, z[1] * 900]; }) }; if (o.tool === 'text') { q.text = o.text; q.fam = 'Arial'; q.fs = Math.max(30, (o.size || 4) * 9); q.b = 1; } if (o.tool === 'erase') q.w = 36; objs.push(q); }); }
      } catch (e) { /* تجاهل */ }
    }
    loadSaved();
    var ro = null;
    d.innerHTML = '<header class="xb-h"><strong>السبورة</strong><span class="xb-hb"><button type="button" data-a="undo" title="تراجع">↶</button><button type="button" data-a="redo" title="إعادة">↷</button><button type="button" data-a="del" title="حذف المحدد">🗑</button><button type="button" data-a="dup" title="تكرار المحدد">⧉</button><button type="button" data-a="png" title="حفظ صورة السبورة">💾</button>' + (opts.onAnswer ? '<button type="button" data-a="answer" class="pri" aria-label="إرفاق الرسم بالسؤال">📎 ' + esc(opts.answerLabel || 'إرفاق الحل') + '</button>' : '') + '<button type="button" data-a="close">إغلاق ×</button></span></header>' +
      (opts.title ? '<div class="xb-prob">' + esc(opts.title) + '</div>' : '') +
      '<nav class="xb-tabs"><button data-tab="draw">✎ أقلام</button><button data-tab="math">∑ رياضيات</button><button data-tab="shape">△ أشكال</button><button data-tab="text">Aa نص</button><button data-tab="page">▤ الورق</button><button data-a="collapse" class="xb-col">▲ إخفاء</button></nav>' +
      '<div class="xb-panel"></div><p class="xb-st" role="status"></p><div class="xb-wrap"><div class="xb-page"><div class="xb-note-head"><input id="nb-title" class="xb-note-title" type="text" maxlength="80" placeholder="عنوان الملاحظة" aria-label="عنوان الملاحظة" autocomplete="off" dir="auto"><input id="nb-date" class="xb-note-date" type="text" maxlength="24" placeholder="التاريخ" aria-label="التاريخ" autocomplete="off" dir="ltr"></div><canvas tabindex="0" aria-label="مساحة الرسم"></canvas></div></div>';
    document.body.append(d); active = d;
    var panel = d.querySelector('.xb-panel'), wrap = d.querySelector('.xb-wrap'), canvas = d.querySelector('canvas'), ctx = canvas.getContext('2d');
    var pageEl = d.querySelector('.xb-page'), head = d.querySelector('.xb-note-head'), titleIn = d.querySelector('#nb-title'), dateIn = d.querySelector('#nb-date');
    titleIn.value = S.noteTitle || ''; dateIn.value = S.noteDate || '';
    function status(t) { d.querySelector('.xb-st').textContent = t || ''; }
    function save() { if (!key) return; try { localStorage.setItem(key, JSON.stringify({ v: 4, objs: objs, H: S.H, bg: S.bg, page: S.page, zoom: S.zoom, hindi: S.hindi, noteTitle: S.noteTitle, noteDate: S.noteDate })); } catch (e) { /* ممتلئ */ } }
    function snap() { hist.push(JSON.stringify(objs)); if (hist.length > 80) hist.shift(); redo = []; }
    var scale = 1;
    function layout() {
      var cw = wrap.clientWidth - 2; if (cw < 50) return; var dpr = Math.min(2, window.devicePixelRatio || 1), cssW = cw * S.zoom, cssH = cssW * S.H / W;
      var px = cssW * dpr, py = cssH * dpr, cap = 8e6; var limit = Math.min(1, 4096 / px, 4096 / py, Math.sqrt(cap / (px * py))); px *= limit; py *= limit;
      canvas.style.width = cssW + 'px'; canvas.style.height = cssH + 'px'; pageEl.style.width = cssW + 'px'; canvas.width = Math.round(px); canvas.height = Math.round(py); scale = canvas.width / W;
      canvas.style.backgroundColor = S.page; head.style.backgroundColor = S.page;
      var st = { grid: 40, small: 20, ruled: 64, notebook: 64, dots: 40 }[S.bg] * cssW / W;
      var g = '#c9dbe2';
      if (S.bg === 'none') {
        canvas.style.backgroundImage = 'none'; canvas.style.backgroundSize = 'auto';
      } else if (S.bg === 'notebook') {
        var lineH = Math.max(1, st - 1), mrg = 96 * cssW / W;
        canvas.style.backgroundImage = 'linear-gradient(to bottom, transparent ' + lineH + 'px, #c6d9e6 ' + lineH + 'px, #c6d9e6 ' + st + 'px), linear-gradient(to right, transparent calc(100% - ' + (mrg + 1) + 'px), #e6b1aa calc(100% - ' + mrg + 'px), #e6b1aa calc(100% - ' + (mrg - 1) + 'px), transparent calc(100% - ' + (mrg - 1) + 'px))';
        canvas.style.backgroundSize = st + 'px ' + st + 'px, 100% 100%';
      } else {
        canvas.style.backgroundImage = S.bg === 'ruled' ? 'linear-gradient(' + g + ' 1px,transparent 1px)' : S.bg === 'dots' ? 'radial-gradient(#9db8c2 1.6px,transparent 1.8px)' : 'linear-gradient(' + g + ' 1px,transparent 1px),linear-gradient(90deg,' + g + ' 1px,transparent 1px)';
        canvas.style.backgroundSize = st + 'px ' + st + 'px';
      }
      draw();
    }
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height); objs.forEach(function (o) { drawObj(ctx, o, scale, true); }); if (cur) drawObj(ctx, cur, scale, true);
      if (Object.keys(sel).length) {
        var ux1 = 1e9, uy1 = 1e9, ux2 = -1e9, uy2 = -1e9;
        objs.forEach(function (o) {
          if (!sel[o.id] || o.t === 'erase') return;
          var b = bbox(o); ux1 = Math.min(ux1, b.x); uy1 = Math.min(uy1, b.y); ux2 = Math.max(ux2, b.x + b.w); uy2 = Math.max(uy2, b.y + b.h);
        });
        if (ux1 < 1e8) {
          var pad = 7 * scale;
          ctx.save(); ctx.setLineDash([8 * scale, 6 * scale]); ctx.strokeStyle = '#0a84ff'; ctx.lineWidth = 2 * scale; ctx.fillStyle = 'rgba(10,132,255,.055)';
          ctx.fillRect(ux1 * scale - pad, uy1 * scale - pad, (ux2 - ux1) * scale + pad * 2, (uy2 - uy1) * scale + pad * 2);
          ctx.strokeRect(ux1 * scale - pad, uy1 * scale - pad, (ux2 - ux1) * scale + pad * 2, (uy2 - uy1) * scale + pad * 2);
          ctx.restore();
        }
      }
      if (marquee) {
        var mr = norm([marquee.x0, marquee.y0], [marquee.x1, marquee.y1]);
        ctx.save(); ctx.fillStyle = 'rgba(10,132,255,.10)'; ctx.strokeStyle = '#0a84ff'; ctx.setLineDash([6 * scale, 5 * scale]); ctx.lineWidth = 1.5 * scale;
        ctx.fillRect(mr.x * scale, mr.y * scale, mr.w * scale, mr.h * scale); ctx.strokeRect(mr.x * scale, mr.y * scale, mr.w * scale, mr.h * scale); ctx.restore();
      }
    }
    fontLoads.cb = function () { if (active === d) draw(); };
    function pt(e) { var r = canvas.getBoundingClientRect(); return [Math.max(0, Math.min(W, (e.clientX - r.left) / r.width * W)), Math.max(0, Math.min(S.H, (e.clientY - r.top) / r.height * S.H))]; }
    function selObjs() { return objs.filter(function (o) { return sel[o.id]; }); }
    function addObjs(list) { snap(); list.forEach(function (o) { if (!o.id) o.id = uid++; objs.push(o); }); draw(); save(); }
    function unionBox() {
      var list = selObjs().filter(function (o) { return o.t !== 'erase'; }); if (!list.length) return null;
      var x1 = 1e9, y1 = 1e9, x2 = -1e9, y2 = -1e9;
      list.forEach(function (o) { var b = bbox(o); x1 = Math.min(x1, b.x); y1 = Math.min(y1, b.y); x2 = Math.max(x2, b.x + b.w); y2 = Math.max(y2, b.y + b.h); });
      return { x: x1, y: y1, w: x2 - x1, h: y2 - y1 };
    }
    function insideSel(p) { var u = unionBox(); return !!u && p[0] >= u.x - 8 && p[0] <= u.x + u.w + 8 && p[1] >= u.y - 8 && p[1] <= u.y + u.h + 8; }
    function boxHit(a, r) { return a.x < r.x + r.w && a.x + a.w > r.x && a.y < r.y + r.h && a.y + a.h > r.y; }
    function selectMarquee(m) {
      var r = norm([m.x0, m.y0], [m.x1, m.y1]);
      if (r.w < 8 && r.h < 8) { sel = {}; return 0; }
      var mark = {}, groups = {};
      objs.forEach(function (o) { if (o.t === 'erase') return; var b = bbox(o); if (boxHit(b, r)) { mark[o.id] = 1; if (o.g) groups[o.g] = 1; } });
      sel = {}; objs.forEach(function (o) { if (mark[o.id] || (o.g && groups[o.g])) sel[o.id] = 1; });
      return Object.keys(sel).length;
    }
    function selectAllObjs() {
      sel = {}; objs.forEach(function (o) { if (o.t !== 'erase') sel[o.id] = 1; });
      var n = Object.keys(sel).length; draw();
      status(n ? 'تم تحديد ' + hi(n) + ' عنصراً. اسحب أي عنصر منها لتحريكها معاً.' : 'لا يوجد ما يُحدد على السبورة.');
      return n;
    }
    function placePending(p) {
      if (!S.pending) return;
      var list = S.pending(p[0], p[1]);
      if (!list || !list.length) return;
      snap(); list.forEach(function (o) { if (!o.id) o.id = uid++; objs.push(o); });
      sel = {}; list.forEach(function (o) { sel[o.id] = 1; });
      S.pending = null; S.tool = 'select'; draw(); save(); renderPanel();
      status('تمت الإضافة وتحديدها. اسحبها لتحريكها كوحدة واحدة، أو اختر «تحديد حر» لتحديدها مع غيرها.');
    }
    /* ===== اللوحة ===== */
    function btn(attr, val, label, on) { return '<button type="button" ' + attr + '="' + esc(val) + '"' + (on ? ' aria-pressed="true"' : '') + '>' + label + '</button>'; }
    function colorsRow() { return '<div class="xb-r">' + COLORS.map(function (c) { return '<button type="button" class="xb-c" data-color="' + c[0] + '" style="--c:' + c[0] + '" title="' + c[1] + '" aria-label="' + c[1] + '"' + (S.color === c[0] ? ' aria-pressed="true"' : '') + '></button>'; }).join('') + '<label>لون <input type="color" value="' + S.color + '" data-cc></label></div>'; }
    function sizeRow() { return '<div class="xb-r"><label>السُمك <input type="range" min="2" max="40" value="' + S.w + '" data-w><output>' + S.w + '</output></label></div>'; }
    function renderPanel() {
      d.querySelectorAll('.xb-tabs [data-tab]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.tab === S.tab)); });
      panel.hidden = S.collapsed; d.querySelector('.xb-col').textContent = S.collapsed ? '▼ إظهار الأدوات' : '▲ إخفاء';
      var h = '';
      if (S.tab === 'draw') {
        h += '<div class="xb-r">' + PENS.map(function (p) { return btn('data-pen', p[0], p[1], S.tool === 'pen' && S.pen === p[0]); }).join('') + '</div>';
        h += '<div class="xb-r">' + btn('data-tool', 'erase', 'ممحاة', S.tool === 'erase') + btn('data-tool', 'objerase', 'ممحاة عنصر', S.tool === 'objerase') + btn('data-tool', 'select', '⬚ تحديد وتحريك', S.tool === 'select') + btn('data-tool', 'selectbox', '▢ تحديد حر', S.tool === 'selectbox') + btn('data-tool', 'hand', '✋ تنقّل', S.tool === 'hand') + btn('data-a', 'sel-all', 'تحديد الكل') + '</div>';
        h += '<div class="xb-r">' + btn('data-tool', 'uline', '＿ تسطير', S.tool === 'uline') + '<select data-ul>' + [['single', 'سطر'], ['double', 'سطران'], ['wavy', 'متموّج'], ['dash', 'متقطّع'], ['dot', 'منقّط']].map(function (u) { return '<option value="' + u[0] + '"' + (S.ul === u[0] ? ' selected' : '') + '>' + u[1] + '</option>'; }).join('') + '</select><small>اسحب أفقياً تحت الكلمة</small></div>';
        h += colorsRow() + sizeRow();
      } else if (S.tab === 'math') {
        h += '<div class="xb-r xb-sym">' + SYMS.map(function (s) { return '<button type="button" data-sym="' + s + '">' + s + '</button>'; }).join('') + '</div>';
        h += '<div class="xb-r"><label><input type="checkbox" data-hindi' + (S.hindi ? ' checked' : '') + '> أرقام هندية ٣٤٥ في القوالب</label></div>';
        h += '<fieldset class="xb-f"><legend>كسر</legend><input id="f-w" dir="ltr" inputmode="numeric" placeholder="عدد صحيح" size="5"><input id="f-n" dir="ltr" inputmode="numeric" placeholder="البسط" size="5" value="٣"><input id="f-d" dir="ltr" inputmode="numeric" placeholder="المقام" size="5" value="٤"><button type="button" data-a="mk-frac">ضع الكسر</button></fieldset>';
        h += '<fieldset class="xb-f"><legend>قسمة مطولة</legend><input id="d-a" dir="ltr" inputmode="numeric" placeholder="المقسوم" size="7" value="٣٤٥"><input id="d-b" dir="ltr" inputmode="numeric" placeholder="المقسوم عليه" size="5" value="٥"><select id="d-s"><option value="L">المقسوم عليه يسار</option><option value="R">المقسوم عليه يمين</option></select><label><input type="checkbox" id="d-solve"> أظهر الحل</label><button type="button" data-a="mk-div">ضع القسمة</button></fieldset>';
        h += '<fieldset class="xb-f"><legend>عملية عمودية</legend><input id="v-a" dir="ltr" inputmode="decimal" placeholder="العدد الأول" size="7" value="٣٥٦٫٢"><select id="v-o"><option>+</option><option>−</option><option>×</option></select><input id="v-b" dir="ltr" inputmode="decimal" placeholder="العدد الثاني" size="7" value="٤٨٫٧٥"><label><input type="checkbox" id="v-solve"> أظهر الناتج</label><button type="button" data-a="mk-vert">ضع العملية</button></fieldset>';
        h += '<fieldset class="xb-f"><legend>خط الأعداد</legend><input id="n-a" dir="ltr" inputmode="decimal" placeholder="من" size="4" value="٠"><input id="n-b" dir="ltr" inputmode="decimal" placeholder="إلى" size="4" value="١"><input id="n-s" dir="ltr" inputmode="decimal" placeholder="الخطوة" size="4" value="٠٫١"><button type="button" data-a="mk-num">ضع خط الأعداد</button></fieldset>';
        h += colorsRow();
      } else if (S.tab === 'shape') {
        h += '<div class="xb-r">' + SHAPES.map(function (p) { return btn('data-shape', p[0], p[1], S.tool === p[0]); }).join('') + '</div>';
        h += '<div class="xb-r"><label><input type="checkbox" data-fill' + (S.fill ? ' checked' : '') + '> تظليل</label><label><input type="checkbox" data-dash' + (S.dash ? ' checked' : '') + '> حدود متقطعة</label><label>صفوف <input type="number" min="1" max="12" value="' + S.rows + '" data-rows style="width:56px"></label><label>أعمدة <input type="number" min="1" max="12" value="' + S.cols + '" data-cols style="width:56px"></label></div><small>اسحب على السبورة لرسم الشكل بالحجم المطلوب.</small>';
        h += colorsRow() + sizeRow();
      } else if (S.tab === 'text') {
        h += '<div class="xb-r"><textarea id="t-in" rows="2" placeholder="اكتب هنا ثم اضغط «ضع النص» ثم المكان على السبورة" dir="auto">' + esc(S.text) + '</textarea></div>';
        h += '<div class="xb-r"><label>الخط <select data-fam>' + FONTS.map(function (f) { return '<option value="' + f[0] + '"' + (S.fam === f[0] ? ' selected' : '') + ' style="font-family:\'' + f[0] + '\'">' + f[1] + '</option>'; }).join('') + '</select></label><label>الحجم <input type="range" min="16" max="160" value="' + S.fs + '" data-fs><output>' + S.fs + '</output></label></div>';
        h += '<div class="xb-r"><label><input type="checkbox" data-bold' + (S.bold ? ' checked' : '') + '> عريض</label><label><input type="checkbox" data-uline' + (S.uline ? ' checked' : '') + '> تسطير النص</label>' + btn('data-a', 'to-hindi', 'تحويل أرقام النص إلى ٣٤٥') + btn('data-a', 'place-text', '✔ ضع النص', S.tool === 'text') + btn('data-a', 'edit-text', '✎ تحديث النص المحدد') + '</div><div class="xb-prev" id="t-prev"></div>';
        h += colorsRow();
      } else {
        h += '<div class="xb-r"><b>التكبير:</b>' + [.5, .75, 1, 1.5, 2, 3].map(function (z) { return btn('data-zoom', z, Math.round(z * 100) + '٪', S.zoom === z); }).join('') + '</div>';
        h += '<div class="xb-r"><b>طول المساحة:</b>' + [[800, 'قصيرة'], [1200, 'عادية'], [2000, 'طويلة'], [3200, 'كبيرة جداً'], [5000, 'ضخمة']].map(function (z) { return btn('data-h', z[0], z[1], S.H === z[0]); }).join('') + '</div>';
        h += '<div class="xb-r"><b>نمط الورق:</b>' + BGS.map(function (z) { return btn('data-bg', z[0], z[1], S.bg === z[0]); }).join('') + '</div><small>«دفتر مسطّر» ورقة ملاحظات بسطور وهامش أحمر، ويمكنك كتابة عنوان الملاحظة وتاريخها أعلى الورقة.</small>';
        h += '<div class="xb-r"><b>لون الورقة:</b>' + PAGECOL.map(function (z) { return btn('data-page', z[0], z[1], S.page === z[0]); }).join('') + '<button type="button" data-a="wipe">مسح الكل</button></div>';
      }
      panel.innerHTML = h; if (S.tab === 'text') prevText();
    }
    function prevText() { var p = d.querySelector('#t-prev'); if (!p) return; p.style.fontFamily = '"' + S.fam + '",Arial'; p.style.fontWeight = S.bold ? 700 : 400; p.style.fontSize = Math.min(60, S.fs * .5) + 'px'; p.style.color = S.color; p.style.textDecoration = S.uline ? 'underline' : 'none'; p.textContent = S.text || 'معاينة النص'; fontReady(S.fam, S.bold); }
    function pickTool(t) { S.tool = t; S.pending = null; renderPanel(); status(({ pen: 'اسحب للكتابة والرسم.', erase: 'امسح بالسحب.', objerase: 'المس العنصر لحذفه.', select: 'المس نصاً أو كسراً أو كتابة ثم اسحبها لتحريكها. العناصر المحددة معاً تتحرك كوحدة واحدة.', hand: 'اسحب للتنقل في المساحة.', uline: 'اسحب أفقياً تحت الكلمة لتسطيرها.', selectbox: 'اسحب إطاراً حول الكتابة أو النص أو الكسر لتحديدها معاً، ثم اسحب أي عنصر منها لتحريكها.', text: 'اضغط المكان الذي تريد وضع النص فيه.', place: 'اضغط على السبورة لوضع العنصر.' })[t] || 'اسحب على السبورة لرسم الشكل.'); }
    function applyToSel(fn) { var s = selObjs(); if (!s.length) return false; snap(); s.forEach(fn); draw(); save(); return true; }
    function placeMaker(make, msg) { S.pending = make; S.tool = 'place'; status(msg || 'اضغط على السبورة لوضعه.'); panel.querySelectorAll('[aria-pressed]').forEach(function (b) { b.removeAttribute('aria-pressed'); }); }
    function val(id) { var e = d.querySelector('#' + id); return e ? e.value.trim() : ''; }
    async function exportImage() {
      var vis = objs.filter(function (o) { return o.t !== 'erase'; });
      if (!vis.length) return null;
      // Fonts must not block attaching a handwritten answer.
      var fams = {}; vis.forEach(function (o) { if (o.t === 'text') fams[o.fam + (o.b ? 7 : 4)] = o; });
      if (document.fonts && document.fonts.load) await Promise.race([
        Promise.all(Object.keys(fams).map(function (k) { var o = fams[k]; return document.fonts.load((o.b ? '700 ' : '400 ') + '20px "' + o.fam + '"', 'ابجد').catch(function () {}); })),
        new Promise(function (r) { setTimeout(r, 1500); })
      ]);
      var bottom = 0, top = S.H;
      vis.forEach(function (o) { var b = bbox(o), pad = Math.max(30, (o.w || 4) * 2); top = Math.min(top, b.y - pad); bottom = Math.max(bottom, b.y + b.h + pad); });
      top = Math.max(0, Math.min(S.H - 1, top)); bottom = Math.min(S.H, Math.max(top + 1, bottom));
      // Render only the answer region, not three full-height canvases. Keep within
      // mobile canvas and photo-storage limits even for the 5000-unit board.
      var sc = Math.min(1.8, 1800 / W, 2800 / (bottom - top));
      var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(W * sc)); c.height = Math.max(1, Math.round((bottom - top) * sc));
      var ink = document.createElement('canvas'); ink.width = c.width; ink.height = c.height;
      var ix = ink.getContext('2d'); ix.translate(0, -top * sc); objs.forEach(function (o) { drawObj(ix, o, sc); });
      // Erased content is not an answer.
      var pix = ix.getImageData(0, 0, ink.width, ink.height).data, marked = false;
      for (var j = 3; j < pix.length; j += 4) { if (pix[j]) { marked = true; break; } }
      if (!marked) return null;
      var x = c.getContext('2d'); x.fillStyle = S.page; x.fillRect(0, 0, c.width, c.height);
      x.save(); x.translate(0, -top * sc); bgPattern(x, S.bg, sc, c.width, S.H * sc); x.restore(); x.drawImage(ink, 0, 0);
      var data = c.toDataURL('image/jpeg', .86);
      if (!/^data:image\/jpeg;base64,/.test(data) || data.length > 6500000) throw new Error('invalid image');
      return data;
    }
    var exporting = false;
    async function sendImage(action) {
      if (exporting) return;
      exporting = true; var buttons = Array.from(d.querySelectorAll('[data-a="answer"],[data-a="png"]'));
      buttons.forEach(function (b) { b.disabled = true; }); status('جارٍ تجهيز صورة الحل…');
      try {
        var u = await exportImage();
        if (!u) { status('السبورة فارغة. اكتب أو ارسم الحل أولاً.'); return; }
        if (!d.open) return;
        if (action === 'answer') {
          var ok = await opts.onAnswer(u);
          if (ok === false) { status('لم يُرفق الحل. تحقق من عدد الصور أو مساحة الحفظ، ثم أعد المحاولة.'); return; }
          status('تم إرفاق صورة الحل.'); d.close();
        } else {
          var l = document.createElement('a'); l.href = u; l.download = 'board.jpg'; document.body.append(l); l.click(); l.remove(); status('تم تجهيز صورة السبورة.');
        }
      } catch (err) { status('تعذر تجهيز أو إرفاق الصورة. بقيت كتابتك على السبورة، حاول مرة أخرى.'); }
      finally { exporting = false; buttons.forEach(function (b) { b.disabled = false; }); }
    }
    /* ===== أحداث اللوحة ===== */
    d.addEventListener('click', function (e) {
      e.stopPropagation(); // Board tabs must not trigger the underlying exam navigation.
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.tab) { S.tab = b.dataset.tab; S.collapsed = false; renderPanel(); return; }
      if (b.dataset.pen) { S.tool = 'pen'; S.pen = b.dataset.pen; S.pending = null; if (S.pen === 'marker') S.w = Math.max(S.w, 6); renderPanel(); status('اسحب للكتابة.'); return; }
      if (b.dataset.tool) return pickTool(b.dataset.tool);
      if (b.dataset.shape) return pickTool(b.dataset.shape);
      if (b.dataset.color) { S.color = b.dataset.color; applyToSel(function (o) { o.c = S.color; }); renderPanel(); return; }
      if (b.dataset.sym) { var sy = b.dataset.sym; placeMaker(function (x, y) { return [{ id: uid++, t: 'text', text: sy, p: [[x, y]], fs: S.fs, fam: S.fam, b: S.bold ? 1 : 0, c: S.color }]; }, 'اضغط على السبورة لوضع «' + sy + '» (يمكنك تكراره).'); return; }
      if (b.dataset.zoom) { S.zoom = +b.dataset.zoom; renderPanel(); layout(); save(); return; }
      if (b.dataset.h) { S.H = +b.dataset.h; renderPanel(); layout(); save(); return; }
      if (b.dataset.bg) { S.bg = b.dataset.bg; renderPanel(); layout(); save(); return; }
      if (b.dataset.page) { S.page = b.dataset.page; renderPanel(); layout(); save(); return; }
      var a = b.dataset.a; if (!a) return;
      if (a === 'close') { if (!exporting) d.close(); return; }
      if (a === 'collapse') { S.collapsed = !S.collapsed; renderPanel(); return; }
      if (a === 'undo') { if (hist.length) { redo.push(JSON.stringify(objs)); objs = JSON.parse(hist.pop()); sel = {}; draw(); save(); } return; }
      if (a === 'redo') { if (redo.length) { hist.push(JSON.stringify(objs)); objs = JSON.parse(redo.pop()); sel = {}; draw(); save(); } return; }
      if (a === 'sel-all') { selectAllObjs(); return; }
      if (a === 'del') { var ids = Object.keys(sel); if (!ids.length) { status('حدّد عنصراً أولاً (أداة تحديد وتحريك).'); return; } snap(); objs = objs.filter(function (o) { return !sel[o.id]; }); sel = {}; draw(); save(); return; }
      if (a === 'dup') { var s = selObjs(); if (!s.length) { status('حدّد عنصراً أولاً.'); return; } snap(); var map = {}, ns = {}; s.forEach(function (o) { var c = JSON.parse(JSON.stringify(o)); c.id = uid++; if (o.g) { map[o.g] = map[o.g] || gid(); c.g = map[o.g]; } c.p = c.p.map(function (q) { return [q[0] + 30, q[1] + 30].concat(q.slice(2)); }); objs.push(c); ns[c.id] = 1; }); sel = ns; draw(); save(); return; }
      if (a === 'wipe') { if (confirm('مسح كل ما كتبته على السبورة؟')) { snap(); objs = []; sel = {}; draw(); save(); } return; }
      if (a === 'png' || a === 'answer') { sendImage(a); return; }
      if (a === 'mk-frac') { var n = val('f-n'), de = val('f-d'), w = val('f-w'); if (!n || !de) { status('اكتب البسط والمقام.'); return; } placeMaker(function (x, y) { return fractionObj(S, x, y, S.hindi ? hi(n) : n, S.hindi ? hi(de) : de, w ? (S.hindi ? hi(w) : w) : ''); }, 'اضغط على السبورة لوضع الكسر.'); return; }
      if (a === 'mk-div') { var da = val('d-a'), db = val('d-b'), ss = d.querySelector('#d-s').value, sv = d.querySelector('#d-solve').checked; if (!longDivObj(S, 0, 0, da, db, false, 'L')) { status('اكتب المقسوم والمقسوم عليه أرقاماً صحيحة (المقسوم عليه ≠ ٠).'); return; } placeMaker(function (x, y) { return longDivObj(S, x, y, da, db, sv, ss); }, 'اضغط على السبورة (ركن القسمة العلوي الأيسر).'); return; }
      if (a === 'mk-vert') { var va = val('v-a').replace(/٫/g, '.'), vb = val('v-b').replace(/٫/g, '.'), vo = d.querySelector('#v-o').value, vs = d.querySelector('#v-solve').checked; if (!vertOpObj(S, 0, 0, va, vb, vo, false)) { status('اكتب العددين.'); return; } placeMaker(function (x, y) { var o = vertOpObj(S, x, y, va, vb, vo, vs); if (S.hindi) o.forEach(function (t) { if (t.t === 'text') t.text = t.text.replace(/\./g, '٫'); }); return o; }, 'اضغط على السبورة لوضع العملية.'); return; }
      if (a === 'mk-num') { var n1 = val('n-a').replace(/٫/g, '.'), n2 = val('n-b').replace(/٫/g, '.'), n3 = val('n-s').replace(/٫/g, '.'); if (!numLineObj(S, 0, 0, n1, n2, n3)) { status('تأكد: «إلى» أكبر من «من» وعدد التدريجات لا يزيد على ٤٠.'); return; } placeMaker(function (x, y) { var o = numLineObj(S, x, y, n1, n2, n3); if (S.hindi) o.forEach(function (t) { if (t.t === 'text') t.text = t.text.replace(/\./g, '٫'); }); return o; }, 'اضغط على السبورة لوضع خط الأعداد.'); return; }
      if (a === 'to-hindi') { var ti = d.querySelector('#t-in'); if (ti) { ti.value = hi(ti.value).replace(/\./g, '٫'); S.text = ti.value; prevText(); } return; }
      if (a === 'place-text') { var t2 = d.querySelector('#t-in').value; if (!t2.trim()) { status('اكتب النص أولاً.'); return; } S.text = t2; placeMaker(function (x, y) { return [{ id: uid++, t: 'text', text: S.text, p: [[x, y]], fs: S.fs, fam: S.fam, b: S.bold ? 1 : 0, u: S.uline ? 1 : 0, c: S.color }]; }, 'اضغط على السبورة لوضع النص (يمكنك تكراره).'); S.tool = 'place'; return; }
      if (a === 'edit-text') { var s2 = selObjs().filter(function (o) { return o.t === 'text'; }); var tv = d.querySelector('#t-in').value; if (s2.length !== 1) { status('حدّد نصاً واحداً بأداة التحديد.'); return; } if (!tv.trim()) { status('اكتب النص الجديد.'); return; } snap(); s2[0].text = tv; s2[0].fam = S.fam; s2[0].fs = S.fs; s2[0].b = S.bold ? 1 : 0; s2[0].u = S.uline ? 1 : 0; s2[0].c = S.color; draw(); save(); return; }
    });
    d.addEventListener('input', function (e) {
      var t = e.target;
      if (t.matches('[data-w]')) { S.w = +t.value; t.nextElementSibling.textContent = S.w; applyToSel(function (o) { if (o.t !== 'text') o.w = S.w; }); }
      else if (t.matches('[data-fs]')) { S.fs = +t.value; t.nextElementSibling.textContent = S.fs; prevText(); }
      else if (t.matches('[data-cc]')) { S.color = t.value; applyToSel(function (o) { o.c = S.color; }); }
      else if (t.id === 't-in') { S.text = t.value; prevText(); }
      else if (t.id === 'nb-title') { S.noteTitle = t.value; save(); }
      else if (t.id === 'nb-date') { S.noteDate = t.value; save(); }
      else if (t.matches('[data-rows]')) S.rows = Math.max(1, Math.min(12, +t.value || 3));
      else if (t.matches('[data-cols]')) S.cols = Math.max(1, Math.min(12, +t.value || 3));
    });
    d.addEventListener('change', function (e) {
      var t = e.target;
      if (t.matches('[data-fam]')) { S.fam = t.value; fontReady(S.fam, S.bold); prevText(); }
      else if (t.matches('[data-ul]')) S.ul = t.value;
      else if (t.matches('[data-bold]')) { S.bold = t.checked; prevText(); }
      else if (t.matches('[data-uline]')) { S.uline = t.checked; prevText(); }
      else if (t.matches('[data-fill]')) S.fill = t.checked;
      else if (t.matches('[data-dash]')) S.dash = t.checked;
      else if (t.matches('[data-hindi]')) { S.hindi = t.checked; save(); }
    });
    /* ===== الرسم بالمؤشر ===== */
    var shapeTools = SHAPES.map(function (s) { return s[0]; });
    function mid() { var k = Object.keys(ptrs), x = 0, y = 0; k.forEach(function (i) { x += ptrs[i].x; y += ptrs[i].y; }); return { x: x / k.length, y: y / k.length }; }
    function eraseHit(p) { var before = objs.length; objs = objs.filter(function (o) { return !hit(o, p[0], p[1], 10); }); if (objs.length !== before) { draw(); return true; } return false; }
    canvas.addEventListener('pointerdown', function (e) {
      e.preventDefault(); ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      try { canvas.setPointerCapture(e.pointerId); } catch (er) { /* */ }
      if (Object.keys(ptrs).length >= 2) { cur = null; drag = null; marquee = null; pan = { m: mid(), l: wrap.scrollLeft, t: wrap.scrollTop }; draw(); return; }
      var p = pt(e), t = S.tool;
      if (t === 'hand') { pan = { m: { x: e.clientX, y: e.clientY }, l: wrap.scrollLeft, t: wrap.scrollTop }; return; }
      if (t === 'place') { placePending(p); return; }
      if (t === 'select') {
        var found = null; for (var i = objs.length - 1; i >= 0; i--) { if (hit(objs[i], p[0], p[1], 12)) { found = objs[i]; break; } }
        if (!found) {
          if (insideSel(p)) { snap(); drag = { x: p[0], y: p[1], moved: false }; return; }
          sel = {}; draw(); return;
        }
        var grp = found.g ? objs.filter(function (o) { return o.g === found.g; }) : [found]; if (!sel[found.id]) { sel = {}; grp.forEach(function (o) { sel[o.id] = 1; }); }
        snap(); drag = { x: p[0], y: p[1], moved: false }; draw(); return;
      }
      if (t === 'selectbox') { marquee = { x0: p[0], y0: p[1], x1: p[0], y1: p[1] }; draw(); return; }
      if (t === 'objerase') { snap(); if (!eraseHit(p)) hist.pop(); drag = { erase: true, snapped: true }; return; }
      if (t === 'text') { var tx = S.text; if (!tx.trim()) { status('اكتب النص في تبويب «نص» أولاً.'); return; } snap(); var to = { id: uid++, t: 'text', text: tx, p: [p], fs: S.fs, fam: S.fam, b: S.bold ? 1 : 0, u: S.uline ? 1 : 0, c: S.color }; objs.push(to); sel = {}; sel[to.id] = 1; S.tool = 'select'; draw(); save(); renderPanel(); status('أُضيف النص وتحدد. اسحبه لتحريكه.'); return; }
      var base = { id: uid++, c: S.color, w: S.w };
      if (t === 'pen') { cur = Object.assign(base, { t: 'pen', pen: S.pen, p: [p.concat(1)] }); cur.lastT = e.timeStamp; cur.k = 1; }
      else if (t === 'erase') cur = Object.assign(base, { t: 'erase', w: 34, p: [p] });
      else if (t === 'uline') cur = Object.assign(base, { t: 'uline', ul: S.ul, p: [p, p] });
      else if (shapeTools.indexOf(t) >= 0) cur = Object.assign(base, { t: t, p: [p, p], fill: S.fill, dash: S.dash, rows: S.rows, cols: S.cols });
      draw();
    });
    canvas.addEventListener('pointermove', function (e) {
      if (ptrs[e.pointerId]) { var prev = ptrs[e.pointerId]; ptrs[e.pointerId] = { x: e.clientX, y: e.clientY }; }
      if (pan) { var m = Object.keys(ptrs).length >= 2 ? mid() : { x: e.clientX, y: e.clientY }; wrap.scrollLeft = pan.l - (m.x - pan.m.x); wrap.scrollTop = pan.t - (m.y - pan.m.y); return; }
      var p = pt(e);
      if (marquee) { marquee.x1 = p[0]; marquee.y1 = p[1]; draw(); return; }
      if (drag && drag.erase) { if (eraseHit(p)) save(); return; }
      if (drag) { var dx = p[0] - drag.x, dy = p[1] - drag.y; drag.x = p[0]; drag.y = p[1]; drag.moved = true; selObjs().forEach(function (o) { o.p = o.p.map(function (q) { return [q[0] + dx, q[1] + dy].concat(q.slice(2)); }); }); draw(); return; }
      if (!cur) return;
      if (cur.t === 'pen') {
        var last = cur.p[cur.p.length - 1], dist = Math.hypot(p[0] - last[0], p[1] - last[1]); if (dist < 1.2) return;
        var dt = Math.max(1, e.timeStamp - cur.lastT), v = dist / dt * (canvas.getBoundingClientRect().width / W), k = e.pointerType === 'pen' && e.pressure ? .4 + e.pressure * 1.1 : Math.max(.35, Math.min(1.3, 1.45 - v * .75));
        cur.k = cur.k * .6 + k * .4; cur.lastT = e.timeStamp; cur.p.push([p[0], p[1], cur.k]);
      } else if (cur.t === 'erase') cur.p.push(p); else cur.p[1] = p;
      draw();
    });
    function up(e) {
      delete ptrs[e.pointerId];
      if (pan) { if (!Object.keys(ptrs).length) pan = null; return; }
      if (marquee) {
        var mq = marquee; marquee = null; var n = selectMarquee(mq);
        if (n) { S.tool = 'select'; renderPanel(); status('تم تحديد ' + hi(n) + ' عنصراً. اسحب أي عنصر منها لتحريك المجموعة، أو اضغط مكاناً فارغاً لإلغاء التحديد.'); }
        else status('لم يُحدد شيء. اسحب الإطار حول ما تريد تحديده.');
        draw(); return;
      }
      if (drag) { if (drag.moved || drag.erase) save(); else if (!drag.erase) hist.pop(); drag = null; draw(); return; }
      if (!cur) return; var o = cur; cur = null; delete o.lastT; delete o.k;
      if (o.t !== 'pen' && o.t !== 'erase') { var b = bbox({ t: 'line', p: o.p, w: 0 }); if (o.t === 'uline' ? Math.abs(o.p[1][0] - o.p[0][0]) < 15 : b.w < 12 && b.h < 12) { draw(); return; } }
      snap(); objs.push(o); draw(); save();
    }
    canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('lostpointercapture', function (e) { if (ptrs[e.pointerId]) up(e); });
    function onKeyDown(e) {
      if (e.target.closest('input,textarea,select')) return;
      var k = e.key, ids = Object.keys(sel); if (!ids.length) return;
      if (k === 'Delete' || k === 'Backspace') { e.preventDefault(); snap(); objs = objs.filter(function (o) { return !sel[o.id]; }); sel = {}; draw(); save(); status('حُذف المحدد.'); return; }
      var dx = k === 'ArrowLeft' ? -1 : k === 'ArrowRight' ? 1 : 0, dy = k === 'ArrowUp' ? -1 : k === 'ArrowDown' ? 1 : 0;
      if (dx || dy) { e.preventDefault(); var step = e.shiftKey ? 40 : 8; snap(); selObjs().forEach(function (o) { o.p = o.p.map(function (q) { return [q[0] + dx * step, q[1] + dy * step].concat(q.slice(2)); }); }); draw(); save(); }
    }
    document.addEventListener('keydown', onKeyDown);
    d.addEventListener('cancel', function (e) { if (exporting) e.preventDefault(); });
    d.addEventListener('close', function () { document.removeEventListener('keydown', onKeyDown); save(); if (ro) ro.disconnect(); if (active === d) active = null; fontLoads.cb = null; d.remove(); });
    renderPanel(); d.showModal(); layout(); ro = new ResizeObserver(function () { if (Math.abs(canvas.clientWidth / S.zoom - (wrap.clientWidth - 2)) > 2) layout(); }); ro.observe(wrap);
    status('اختر أداة من الأعلى ثم اكتب أو ارسم. بإصبعين تتنقل في المساحة.');
    FONTS.slice(0, 2).forEach(function (f) { fontReady(f[0], false); });
    return d;
  }
  window.ExamTools.board = board;
  window.ExamTools._boardInternals = { hi: hi, longDivObj: longDivObj, vertOpObj: vertOpObj, fractionObj: fractionObj, numLineObj: numLineObj };
})();
