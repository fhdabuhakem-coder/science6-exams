/* اختبارات الرياضيات - الخامس الابتدائي: برنامج مستقل بلا خادم. */
(function () {
  'use strict';
  var EX = window.EXAMS || [];
  var VEX = [];
  var STORE = 'math5-exams-v1';
  var CFG = window.CONFIG || {};
  var KEYS_OK = false, LOCKED = false, FAILS = 0, REV = null;
  function mergeKeys(K) {
    EX.concat(VEX).forEach(function (ex) {
      ex.sections.forEach(function (s) { s.parts.forEach(function (p) { p.items.forEach(function (it) {
        var r = K[ex.kid || ex.id] && K[ex.kid || ex.id][it.id]; if (r) { it.k = r.k; it.pg = r.pg; }
      }); }); });
    });
    UC = {}; KEYS_OK = true;
  }

  /* ---------- فصول الكتاب ودروسه (من قائمة المحتويات) ---------- */
  var LES = [{"id": "1-1", "ch": "الفصل الأول: القيمة المنزلية", "ln": "الدرس ١-١: القيمة المنزلية ضمن البلايين", "a": 13, "b": 15}, {"id": "1-2", "ch": "الفصل الأول: القيمة المنزلية", "ln": "الدرس ١-٢: المقارنة بين الأعداد", "a": 16, "b": 21}, {"id": "1-3", "ch": "الفصل الأول: القيمة المنزلية", "ln": "الدرس ١-٣: تمثيل الكسور العشرية", "a": 22, "b": 24}, {"id": "1-4", "ch": "الفصل الأول: القيمة المنزلية", "ln": "الدرس ١-٤: القيمة المنزلية ضمن أجزاء الألف", "a": 25, "b": 28}, {"id": "1-5", "ch": "الفصل الأول: القيمة المنزلية", "ln": "الدرس ١-٥: مقارنة الكسور العشرية", "a": 30, "b": 32}, {"id": "1-6", "ch": "الفصل الأول: القيمة المنزلية", "ln": "الدرس ١-٦: ترتيب الأعداد والكسور العشرية", "a": 33, "b": 37}, {"id": "2-1", "ch": "الفصل الثاني: الجمع والطرح", "ln": "الدرس ٢-١: تقريب الأعداد والكسور العشرية", "a": 47, "b": 49}, {"id": "2-2", "ch": "الفصل الثاني: الجمع والطرح", "ln": "الدرس ٢-٢: تقدير نواتج الجمع والطرح", "a": 50, "b": 53}, {"id": "2-3", "ch": "الفصل الثاني: الجمع والطرح", "ln": "الدرس ٢-٣: خطة حل المسألة: الحل عكسيًّا", "a": 54, "b": 55}, {"id": "2-4", "ch": "الفصل الثاني: الجمع والطرح", "ln": "الدرس ٢-٤: جمع الكسور العشرية وطرحها", "a": 57, "b": 62}, {"id": "2-5", "ch": "الفصل الثاني: الجمع والطرح", "ln": "الدرس ٢-٥: خصائص الجمع", "a": 64, "b": 66}, {"id": "2-6", "ch": "الفصل الثاني: الجمع والطرح", "ln": "الدرس ٢-٦: الجمع والطرح ذهنيًّا", "a": 67, "b": 70}, {"id": "3-1", "ch": "الفصل الثالث: الضرب", "ln": "الدرس ٣-١: أنماط الضرب", "a": 77, "b": 81}, {"id": "3-2", "ch": "الفصل الثالث: الضرب", "ln": "الدرس ٣-٢: خاصية التوزيع", "a": 82, "b": 85}, {"id": "3-3", "ch": "الفصل الثالث: الضرب", "ln": "الدرس ٣-٣: تقدير نواتج الضرب", "a": 86, "b": 89}, {"id": "3-4", "ch": "الفصل الثالث: الضرب", "ln": "الدرس ٣-٤: الضرب في عدد من رقم واحد", "a": 90, "b": 93}, {"id": "3-6", "ch": "الفصل الثالث: الضرب", "ln": "الدرس ٣-٦: الضرب في عدد من رقمين", "a": 97, "b": 99}, {"id": "3-7", "ch": "الفصل الثالث: الضرب", "ln": "الدرس ٣-٧: خصائص الضرب", "a": 100, "b": 102}, {"id": "4-1", "ch": "الفصل الرابع: القسمة", "ln": "الدرس ٤-١: أنماط القسمة", "a": 111, "b": 113}, {"id": "4-2", "ch": "الفصل الرابع: القسمة", "ln": "الدرس ٤-٢: تقدير نواتج القسمة", "a": 114, "b": 117}, {"id": "4-3", "ch": "الفصل الرابع: القسمة", "ln": "الدرس ٤-٣: القسمة على عدد من رقم واحد", "a": 118, "b": 122}, {"id": "4-4", "ch": "الفصل الرابع: القسمة", "ln": "الدرس ٤-٤: القسمة على عدد من رقمين", "a": 124, "b": 127}, {"id": "4-6", "ch": "الفصل الرابع: القسمة", "ln": "الدرس ٤-٦: تفسير باقي القسمة", "a": 130, "b": 135}, {"id": "5-1", "ch": "الفصل الخامس: العبارات الجبرية والمعادلات", "ln": "الدرس ٥-١: عبارات الجمع والطرح الجبرية", "a": 143, "b": 145}, {"id": "5-3", "ch": "الفصل الخامس: العبارات الجبرية والمعادلات", "ln": "الدرس ٥-٣: عبارات الضرب والقسمة الجبرية", "a": 148, "b": 152}, {"id": "5-5", "ch": "الفصل الخامس: العبارات الجبرية والمعادلات", "ln": "الدرس ٥-٥: جداول الدوال", "a": 156, "b": 161}, {"id": "5-6", "ch": "الفصل الخامس: العبارات الجبرية والمعادلات", "ln": "الدرس ٥-٦: ترتيب العمليات", "a": 162, "b": 165}, {"id": "5-7", "ch": "الفصل الخامس: العبارات الجبرية والمعادلات", "ln": "الدرس ٥-٧: معادلات الجمع والطرح", "a": 166, "b": 171}, {"id": "5-8", "ch": "الفصل الخامس: العبارات الجبرية والمعادلات", "ln": "الدرس ٥-٨: معادلات الضرب", "a": 172, "b": 176}, {"id": "6-1", "ch": "الفصل الخامس: الكسور الاعتيادية", "ln": "الدرس ٦-١: القسمة والكسور الاعتيادية", "a": 183, "b": 185}, {"id": "6-2", "ch": "الفصل الخامس: الكسور الاعتيادية", "ln": "الدرس ٦-٢: الكسور غير الفعلية", "a": 186, "b": 191}, {"id": "6-4", "ch": "الفصل الخامس: الكسور الاعتيادية", "ln": "الدرس ٦-٤: الأعداد الكسرية", "a": 194, "b": 196}, {"id": "6-5", "ch": "الفصل الخامس: الكسور الاعتيادية", "ln": "الدرس ٦-٥: مقارنة الكسور الاعتيادية والأعداد الكسرية", "a": 198, "b": 200}];
  var OUT = { id: 'out', ch: 'خارج المقرر', ln: 'أسئلة لا يوجد لها مصدر في الكتاب', a: 0, b: 0, none: true };
  var NEWT = { id: 'new', ch: 'نص قرائي جديد', ln: 'نص جديد غير وارد في الكتاب (فهم قرائي)', a: 0, b: 0, none: true };
  var NA = { id: 'na', ch: 'غير محدد', ln: 'صفحة المصدر غير محددة', a: 0, b: 0, none: true };

  /* ---------- أدوات ---------- */
  var UC = {};
  var DIG = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/\d/g, function (d) { return DIG[d]; }); }
  function mathHtml(t) {
    return t.replace(/\{\{([^{}]+)\}\}/g, function (m, x) {
      var i = x.indexOf('^');
      if (i > 0) return '<span class="pw">' + x.slice(0, i) + '<sup>' + x.slice(i + 1) + '</sup></span>';
      var j = x.lastIndexOf('/');
      if (j < 0) return x;
      var top = x.slice(0, j).trim(), bot = x.slice(j + 1).trim(), whole = '', sp = top.indexOf(' ');
      if (sp > 0) { whole = top.slice(0, sp); top = top.slice(sp + 1).trim(); }
      return '<span class="mn">' + (whole ? '<span class="wh">' + whole + '</span>' : '') + '<span class="fr"><span>' + top + '</span><span>' + bot + '</span></span></span>';
    });
  }
  function esc(s) { return mathHtml(String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; })); }
  function escBr(s) { return esc(s).replace(/\n/g, '<br>'); }
  function norm(s) {
    return String(s == null ? '' : s).replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[٠-٩]/g, function (d) { return String(DIG.indexOf(d)); }).replace(/(\d)[٫.,](\d)/g, '$1\u0001$2').replace(/[.،,؛:!؟?()\[\]\-–—_"'«»]/g, ' ').replace(/\u0001/g, '.').replace(/\s+/g, ' ').trim();
  }
  function stripAl(s) { return s.replace(/^ال/, ''); }
  function idLabel(id) {
    var m = { a: 'أ', b: 'ب', c: 'ج', d: 'د', e: 'هـ', f: 'و', m: 'م' };
    return ar(String(id).replace(/[a-fm]/g, function (c) { return m[c]; }));
  }
  function firstPage(pg) {
    if (pg == null) return null;
    var s = String(pg);
    if (/خارج/.test(s)) return 'out';
    if (/جديد/.test(s)) return 'new';
    var m = s.replace(/[٠-٩]/g, function (d) { return String(DIG.indexOf(d)); }).match(/\d+/);
    return m ? +m[0] : null;
  }
  function lessonOf(pg) {
    var p = firstPage(pg);
    if (p === 'out') return OUT;
    if (p === 'new') return NEWT;
    if (p == null) return NA;
    for (var i = 0; i < LES.length; i++) if (p >= LES[i].a && p <= LES[i].b) return LES[i];
    return NA;
  }
  function pgText(pg) { return pg == null ? '' : (/جديد/.test(String(pg)) ? 'نص جديد' : /خارج/.test(String(pg)) ? 'خارج المقرر' : 'ص ' + ar(String(pg).replace(/\s*[-–]\s*/g, '–'))); }
  function lessonById(id) { for (var i = 0; i < LES.length; i++) if (LES[i].id === id) return LES[i]; return id === 'out' ? OUT : id === 'new' ? NEWT : NA; }
  function examById(id) { var L = EX.concat(VEX); for (var i = 0; i < L.length; i++) if (L[i].id === id) return L[i]; return null; }
  function exName(ex) { return parseInt(ex.id, 10) > 13 ? ex.title : 'النموذج ' + ar(parseInt(ex.id, 10)); }
  function exNum(ex) { return ar(parseInt(ex.id, 10)); }

  /* ---------- وحدات التصحيح ---------- */
  function units(ex) {
    if (UC[ex.id]) return UC[ex.id];
    var u = [];
    ex.sections.forEach(function (s) {
      s.parts.forEach(function (p) {
        p.items.forEach(function (it) {
          var base = { item: it };
          function add(uid, i, pg) { var o = { uid: uid, item: it, i: i, pg: pg, les: lessonOf(pg) }; u.push(o); }
          if (it.type === 'match') it.rows.forEach(function (r, i) { add(it.id + '.' + i, i, Array.isArray(it.pg) ? it.pg[i] : it.pg); });
          else if (it.type === 'cells') it.labels.forEach(function (l, i) { add(it.id + '.' + i, i, it.pg); });
          else add(it.id, 0, it.pg);
        });
      });
    });
    UC[ex.id] = u; return u;
  }
  function itemsOf(ex) {
    var r = [];
    ex.sections.forEach(function (s) { s.parts.forEach(function (p) { p.items.forEach(function (it) { r.push(it); }); }); });
    return r;
  }
  function fillOk(v, acc) {
    var n = norm(v); if (!n) return false;
    for (var i = 0; i < acc.length; i++) { var a = norm(acc[i]); if (n === a || stripAl(n) === stripAl(a)) return true; }
    return false;
  }
  function gradeUnit(u, att) {
    var it = u.item, k = it.k, a = att.ans || {};
    if (it.type === 'mcq') return a[it.id] === k.a ? 1 : 0;
    if (it.type === 'tf') return a[it.id] === k.a ? 1 : 0;
    if (it.type === 'fill') { if (att.man && att.man[u.uid]) return 1; return fillOk(a[it.id], k.accept && k.accept.length ? k.accept : [k.a]) ? 1 : 0; }
    if (it.type === 'cells') { if (att.man && att.man[u.uid]) return 1; return fillOk(a[u.uid], (k.accept && k.accept[u.i]) || [k.a[u.i]]) ? 1 : 0; }
    if (it.type === 'match') return a[u.uid] === k.a[u.i] ? 1 : 0;
    var s = att.self && att.self[u.uid];
    return s === 1 ? 1 : s === 0 ? 0 : null;
  }
  function result(ex, att) {
    var us = units(ex), r = { tot: 0, ok: 0, bad: 0, pend: 0, byL: {}, g: {} };
    us.forEach(function (u) {
      var g = gradeUnit(u, att); r.g[u.uid] = g;
      var L = r.byL[u.les.id] || (r.byL[u.les.id] = { les: u.les, ok: 0, n: 0, pend: 0, pages: [] });
      if (g === null) { r.pend++; L.pend++; return; }
      L.n++; r.tot++;
      if (g) { r.ok++; L.ok++; } else { r.bad++; var p = firstPage(u.pg); if (typeof p === 'number' && L.pages.indexOf(p) < 0) L.pages.push(p); }
    });
    r.pct = r.tot ? Math.round(r.ok / r.tot * 100) : 0;
    return r;
  }
  function level(p) {
    if (p >= 90) return { n: 'ممتاز', t: 'أداء رائع! أنت متمكن من هذه المادة.', c: 'h' };
    if (p >= 80) return { n: 'جيد جداً', t: 'قريب جداً من التميّز، راجع النقاط القليلة التي أخطأت فيها.', c: 'h' };
    if (p >= 65) return { n: 'جيد', t: 'أساسك جيد، ويلزمك مراجعة بعض الدروس.', c: 'm' };
    if (p >= 50) return { n: 'مقبول', t: 'تحتاج مراجعة منظمة للدروس الموضحة أدناه ثم أعد المحاولة.', c: 'm' };
    return { n: 'يحتاج إلى دعم', t: 'هذه بداية جيدة! ابدأ بأول درس في قائمة المراجعة ثم أعد الحل.', c: 'l' };
  }
  function barCls(p) { return p >= 80 ? 'h' : p >= 60 ? 'm' : 'l'; }
  function guidance(byL) {
    var g = [];
    Object.keys(byL).forEach(function (k) {
      var L = byL[k]; if (L.les.none || !L.n) return;
      var p = Math.round(L.ok / L.n * 100);
      if (p < 80) g.push({ les: L.les, p: p, ok: L.ok, n: L.n, pages: L.pages.slice().sort(function (a, b) { return a - b; }) });
    });
    g.sort(function (a, b) { return a.p - b.p || (b.n - b.ok) - (a.n - a.ok); });
    return g;
  }

  /* ---------- القفل بالرقم السري (تشفير AES-GCM داخل المتصفح) ---------- */
  function b64d(b) { var r = atob(b), u = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) u[i] = r.charCodeAt(i); return u; }
  function unlock(pin) {
    var L = window.LOCK, enc = new TextEncoder();
    if (!(window.crypto && crypto.subtle)) return Promise.reject(new Error('nocrypto'));
    return crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, ['deriveKey']).then(function (km) {
      return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64d(L.s), iterations: L.it, hash: 'SHA-256' }, km, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    }).then(function (key) {
      return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64d(L.iv) }, key, b64d(L.ct));
    }).then(function (buf) { mergeKeys(JSON.parse(new TextDecoder().decode(buf))); });
  }
  /* رمز الإجابات: ما يرسله الطالب للمشرف (إجاباته فقط، بلا أي مفتاح) */
  function encodeAtt(att) {
    var a = {}; Object.keys(att.ans || {}).forEach(function (k) { if (String(att.ans[k]).trim()) a[k] = att.ans[k]; });
    var bytes = new TextEncoder().encode(JSON.stringify({ v: 1, n: att.name, e: att.exam, t: att.ts, a: a })), bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function decodeAtt(code) {
    var o = JSON.parse(new TextDecoder().decode(b64d(String(code).replace(/\s+/g, ''))));
    if (!o || o.v !== 1 || !examById(o.e) || typeof o.a !== 'object') throw new Error('bad');
    var a = {}; Object.keys(o.a).slice(0, 400).forEach(function (k) { a[String(k).slice(0, 20)] = String(o.a[k]).slice(0, 2000); });
    return { name: String(o.n || '').slice(0, 60), exam: o.e, ts: String(o.t || ''), ans: a, self: {}, man: {} };
  }
  function ansText(it, att) {
    var a = att.ans || {}, v = a[it.id] || '';
    if (it.type === 'mcq') { var o = it.options.filter(function (x) { return x.k === v; })[0]; return o ? o.k + ' - ' + o.t : '(بلا إجابة)'; }
    if (it.type === 'cells') return it.labels.map(function (l, i) { return (a[it.id + '.' + i] || '—'); }).join(' | ');
    if (it.type === 'match') return it.rows.map(function (r, i) { return ar(r.n) + '←' + (a[it.id + '.' + i] || '—'); }).join('  ');
    return v || '(بلا إجابة)';
  }
  function submitText(att, ex) {
    var t = 'إجابات الطالب: ' + att.name + '\n' + exName(ex) + ' - الرياضيات الخامس الابتدائي\n\n';
    itemsOf(ex).forEach(function (it) { t += idLabel(it.id) + ') ' + String(it.text || '').replace(/\s+/g, ' ').slice(0, 70) + '\n   إجابة الطالب: ' + ansText(it, att) + '\n'; });
    var nh = Object.keys(att.hint || {}).length, nc = Object.keys(att.cut || {}).length;
    if (nh || nc) t += '\nوسائل المساعدة: تلميح في ' + ar(nh) + ' سؤال، حذف خيار في ' + ar(nc) + ' سؤال.\n';
    t += '\n--- رمز الإجابات (للمشرف: الصقه في قسم «المشرف» بعد إدخال الرقم السري ليظهر التصحيح) ---\n' + encodeAtt(att) + '\n';
    return t;
  }
  function resultText(att, ex, r) {
    var lv = level(r.pct), t = 'نتيجة الطالب: ' + att.name + ' - ' + exName(ex) + '\nالنسبة: ' + ar(r.pct) + '٪ (' + lv.n + ') - صحيحة ' + ar(r.ok) + '، خاطئة ' + ar(r.bad) + '\n\nالأداء حسب الدروس:\n';
    Object.keys(r.byL).forEach(function (k) { var L = r.byL[k]; if (L.n) t += '- ' + (L.les.none ? L.les.ch : L.les.ch.split(':')[0] + ' · ' + L.les.ln) + ': ' + ar(Math.round(L.ok / L.n * 100)) + '٪\n'; });
    var g = guidance(r.byL); t += '\nتوجيه المراجعة (من الأضعف):\n';
    if (!g.length) t += '- لا توجد دروس تحتاج مراجعة عاجلة.\n';
    g.forEach(function (x, i) { t += ar(i + 1) + '. ' + x.les.ch + ' - ' + x.les.ln + ' (ص ' + ar(x.les.a) + '–' + ar(x.les.b) + ')' + (x.pages.length ? ' - صفحات أخطائه: ' + x.pages.map(ar).join('، ') : '') + '\n'; });
    t += '\nالأسئلة التي أخطأ فيها:\n';
    itemsOf(ex).forEach(function (it) {
      var bad = units(ex).filter(function (u) { return u.item === it && r.g[u.uid] === 0; }).length; if (!bad) return;
      var k = it.k, right = it.type === 'mcq' ? (it.options.filter(function (o) { return o.k === k.a; })[0] || {}).t : it.type === 'match' ? it.rows.map(function (rw, i) { return ar(rw.n) + '←' + k.a[i]; }).join('  ') : it.type === 'cells' ? k.a.join(' | ') : k.a;
      t += '\n' + idLabel(it.id) + ') ' + String(it.text || '').replace(/\s+/g, ' ').slice(0, 90) + '\n   إجابته: ' + ansText(it, att) + '\n   الصحيحة: ' + (it.type === 'mcq' ? k.a + ' - ' : '') + right + (k.ex && typeof k.ex === 'string' ? '\n   الشرح: ' + k.ex : '') + (it.pg ? '\n   المصدر: ' + pgText(Array.isArray(it.pg) ? it.pg.join('، ') : it.pg) : '') + '\n';
    });
    return t;
  }

  /* ---------- الحالة ---------- */
  var S = { tab: 'questions', name: '', cur: null, resId: null, rf: 'bad', aex: '01', alf: 'all', rn: '' };
  var ATT = [];
  try { ATT = JSON.parse(localStorage.getItem(STORE) || '[]') || []; S.name = localStorage.getItem(STORE + '-name') || ''; } catch (e) { ATT = []; }
  function persist() {
    try { localStorage.setItem(STORE, JSON.stringify(ATT, function (k, v) { return k === 'pics' ? undefined : v; })); localStorage.setItem(STORE + '-name', S.name || ''); } catch (e) { /* التخزين غير متاح */ }
    snap();
  }
  function snap() { try { if (window.claude && window.claude.hot) window.claude.hot.snapshot(function () { return { S: S, ATT: ATT }; }); } catch (e) { /* لا شيء */ } }
  function attFor(name, id) { for (var i = 0; i < ATT.length; i++) if (ATT[i].name === name && ATT[i].exam === id) return ATT[i]; return null; }
  function names() { var n = []; ATT.forEach(function (a) { if (n.indexOf(a.name) < 0) n.push(a.name); }); return n; }

  /* ---------- عرض السؤال ---------- */
  function imgTag(ex, name) { return name ? '<img class="fig" alt="شكل السؤال" src="img/e' + esc(ex.kid || ex.id) + '/' + esc(name) + '">' : ''; }
  function tableTag(t) {
    if (!t) return '';
    var hd = t.head ? '<tr>' + t.head.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr>' : '';
    var ttl = t.title ? '<div class="muted" style="font-weight:700">' + esc(t.title) + '</div>' : '';
    return ttl + '<div class="tw"><table class="t">' + hd +
      (t.rows || []).map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>';
  }
  function head(ex, it, extra) {
    var lb = it.lb !== undefined ? ar(it.lb) : idLabel(it.id);
    var fl = (it.dup ? '<div class="flag dup">⚠ مكرر: ' + esc(it.dup) + '</div>' : '') + (it.out ? '<div class="flag out">⚠ خارج المنهج</div>' : '') + (it.src ? '<div class="muted" style="font-size:.85em">' + esc(it.src) + '</div>' : '');
    return fl + '<div class="qt"><span class="qn">' + lb + '</span>' + (extra || '') + escBr(it.text || '') + '</div>' + imgTag(ex, it.image) + tableTag(it.table) +
      (it.text2 ? '<div class="qt" style="margin-top:6px">' + escBr(it.text2) + '</div>' : '');
  }
  function matchChoices(it) {
    return '<table class="t"><tr><th style="width:52px">الحرف</th><th>' + esc(it.col2Title) + '</th></tr>' +
      it.choices.map(function (c) { return '<tr><td><b>' + esc(c.k) + '</b></td><td>' + esc(c.t) + '</td></tr>'; }).join('') + '</table>';
  }
  function renderItemForm(ex, it, ans) {
    var h = '<div class="q" id="q-' + esc(it.id) + '">' + head(ex, it);
    var v = ans[it.id] || '';
    if (it.type === 'mcq') {
      h += it.options.map(function (o) {
        return '<label class="opt"><input type="radio" name="r-' + esc(it.id) + '" data-id="' + esc(it.id) + '" value="' + esc(o.k) + '"' + (v === o.k ? ' checked' : '') + '><span class="k">' + esc(o.k) + '</span><span>' + esc(o.t) + '</span></label>';
      }).join('');
    } else if (it.type === 'tf') {
      h += '<div class="row">' + ['صح', 'خطأ'].map(function (o) {
        return '<label class="opt" style="min-width:120px"><input type="radio" name="r-' + esc(it.id) + '" data-id="' + esc(it.id) + '" value="' + o + '"' + (v === o ? ' checked' : '') + '><span class="k">' + o + '</span></label>';
      }).join('') + '</div>';
    } else if (it.type === 'fill') {
      h += '<input type="text" data-id="' + esc(it.id) + '" value="' + esc(v) + '" placeholder="اكتب إجابتك هنا" autocomplete="off">';
    } else if (it.type === 'text') {
      h += '<textarea data-id="' + esc(it.id) + '" placeholder="اكتب إجابتك هنا">' + esc(v) + '</textarea>';
    } else if (it.type === 'cells') {
      h += '<table class="t"><tr>' + it.labels.map(function (l) { return '<th>' + esc(l) + '</th>'; }).join('') + '</tr><tr>' +
        it.labels.map(function (l, i) { return '<td><input type="text" data-id="' + esc(it.id + '.' + i) + '" value="' + esc(ans[it.id + '.' + i] || '') + '" autocomplete="off"></td>'; }).join('') + '</tr></table>';
    } else if (it.type === 'match') {
      h += matchChoices(it) + '<table class="t"><tr><th style="width:40px">#</th><th>' + esc(it.col1Title) + '</th><th style="width:130px">الإجابة</th></tr>' +
        it.rows.map(function (r, i) {
          var cur = ans[it.id + '.' + i] || '';
          return '<tr><td>' + ar(r.n) + '</td><td>' + esc(r.t) + '</td><td><select data-id="' + esc(it.id + '.' + i) + '" aria-label="إجابة البند ' + ar(r.n) + '"><option value="">—</option>' +
            it.choices.map(function (c) { return '<option value="' + esc(c.k) + '"' + (cur === c.k ? ' selected' : '') + '>' + esc(c.k) + '</option>'; }).join('') +
            '<option value="لا يوجد"' + (cur === 'لا يوجد' ? ' selected' : '') + '>لا يوجد</option></select></td></tr>';
        }).join('') + '</table>';
    }
    return h + aidsBlock(it) + picBlock(it) + '</div>';
  }
  /* ---------- وسائل المساعدة: تلميح، حذف خيار، سبورة ---------- */
  function hintText(it) {
    var les = lessonOf(Array.isArray(it.pg) ? it.pg[0] : it.pg), t = [];
    if (les.id === 'new') t.push('إن كان السؤال على النص القرائي فارجع إلى النص وحدّد الجملة التي تجيب عنه، ثم قارن بها إجابتك.');
    else if (les.id === 'out') t.push('هذا السؤال من خارج دروس الكتاب. استعن بما تعرفه من قواعد اللغة، وراجع شكل الكلمة وإعرابها.');
    else t.push('راجع في الكتاب: ' + les.ln + ' (ص ' + ar(les.a) + '–' + ar(les.b) + ').');
    if (it.type === 'mcq') t.push('اقرأ الخيارات كلها قبل أن تختار، واستبعد ما تتأكد أنه خطأ.');
    else if (it.type === 'tf') t.push('حوّل العبارة إلى قاعدة تعرفها، ثم اسأل: هل تنطبق على الكلمة المذكورة تماماً؟');
    else t.push('اكتب الإجابة بخطوات مرتبة، أو اكتبها على ورقة وصوّرها بزر الكاميرا.');
    return t.join(' ');
  }
  function aidsBlock(it) {
    var c = S.cur, used = (c && c.cut && c.cut[it.id]) || [], hs = c && c.hint && c.hint[it.id];
    var h = '<div class="aids"><button type="button" class="btn alt sm" data-act="hint" data-id="' + esc(it.id) + '">💡 تلميح</button>';
    if (it.type === 'mcq') h += '<button type="button" class="btn alt sm" data-act="cut" data-id="' + esc(it.id) + '">✂ حذف خيار</button>';
    h += '<button type="button" class="btn alt sm" data-act="board">🖊 سبورة</button></div><div class="hintbox" id="hint-' + esc(it.id) + '"' + (hs ? '' : ' hidden') + '>' + (hs ? esc(hintText(it)) : '') + '</div>';
    return h;
  }
  function applyCuts(id) {
    var c = S.cur; if (!c || !c.cut || !c.cut[id]) return;
    c.cut[id].forEach(function (k) { var el = document.querySelector('input[name="r-' + id + '"][value="' + k + '"]'); if (el) { var lb = el.closest('.opt'); if (lb) lb.classList.add('cut'); el.disabled = true; if (el.checked) { el.checked = false; if (c.ans[id] === k) { c.ans[id] = ''; updateProg(); } } } });
  }
  function itemById(ex, id) { var r = null; itemsOf(ex).forEach(function (x) { if (x.id === id) r = x; }); return r; }
  function doHint(id) {
    var c = S.cur; if (!c) return; var it = itemById(examById(c.id), id); if (!it) return;
    c.hint = c.hint || {}; c.hint[id] = 1; var b = $('#hint-' + id); if (b) { b.hidden = false; b.textContent = '💡 ' + hintText(it); }
  }
  function doCut(id) {
    var c = S.cur; if (!c) return; var it = itemById(examById(c.id), id); if (!it || !it.k) return;
    c.cut = c.cut || {}; var list = c.cut[id] = c.cut[id] || [];
    var wrong = it.options.filter(function (o) { return o.k !== it.k.a && list.indexOf(o.k) < 0; });
    if (wrong.length <= 1 || list.length >= it.options.length - 2) { var b = $('#hint-' + id); if (b) { b.hidden = false; b.textContent = 'بقي خياران فقط، اختر الأنسب منهما.'; } return; }
    var seed = 0; (id + c.id).split('').forEach(function (ch) { seed += ch.charCodeAt(0); });
    list.push(wrong[(seed + list.length * 7) % wrong.length].k); applyCuts(id);
  }
  var BOARD = null;
  function openBoard() {
    if (BOARD) { BOARD.hidden = false; return; }
    var d = document.createElement('div'); d.className = 'board'; d.innerHTML = '<div class="btools"><b>سبورة للمسودة</b><button type="button" class="btn alt sm" data-bc="#1b1b1b">أسود</button><button type="button" class="btn alt sm" data-bc="#c00000">أحمر</button><button type="button" class="btn alt sm" data-bc="#0b5ec2">أزرق</button><button type="button" class="btn alt sm" data-bc="erase">ممحاة</button><button type="button" class="btn alt sm" data-bc="clear">مسح الكل</button><button type="button" class="btn sm" data-bc="close">إغلاق</button></div><canvas></canvas>';
    document.body.appendChild(d); BOARD = d;
    var cv = d.querySelector('canvas'), g = cv.getContext('2d'), col = '#1b1b1b', er = false, down = false, lx = 0, ly = 0;
    function fit() { var keep = g.getImageData(0, 0, cv.width, cv.height); cv.width = cv.clientWidth; cv.height = cv.clientHeight; g.putImageData(keep, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round'; }
    cv.width = window.innerWidth; cv.height = window.innerHeight - 60; fit();
    function pos(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    cv.addEventListener('pointerdown', function (e) { down = true; var p = pos(e); lx = p[0]; ly = p[1]; cv.setPointerCapture(e.pointerId); e.preventDefault(); });
    cv.addEventListener('pointermove', function (e) { if (!down) return; var p = pos(e); g.strokeStyle = er ? '#ffffff' : col; g.lineWidth = er ? 26 : 3; g.beginPath(); g.moveTo(lx, ly); g.lineTo(p[0], p[1]); g.stroke(); lx = p[0]; ly = p[1]; e.preventDefault(); });
    ['pointerup', 'pointercancel'].forEach(function (n) { cv.addEventListener(n, function () { down = false; }); });
    d.addEventListener('click', function (e) { var b = e.target.closest('[data-bc]'); if (!b) return; var v = b.dataset.bc; if (v === 'close') d.hidden = true; else if (v === 'clear') g.clearRect(0, 0, cv.width, cv.height); else if (v === 'erase') er = true; else { er = false; col = v; } });
    window.addEventListener('resize', fit);
  }
  function picBlock(it) {
    if (it.type === 'mcq' || it.type === 'tf' || it.type === 'match') return '';
    var id = it.id, ps = (S.cur && S.cur.pics && S.cur.pics[id]) || [];
    return '<div class="pic"><label class="btn alt sm" style="cursor:pointer">📷 صوّر إجابتك<input type="file" accept="image/*" capture="environment" multiple hidden data-pic="' + esc(id) + '"></label> <span class="muted">اكتب على ورقة (إملاء، خط، رسم، شرح) ثم صوّرها وأرفقها</span><div class="thumbs" id="th-' + esc(id) + '">' + thumbs(id, ps) + '</div></div>';
  }
  function thumbs(id, ps) { return ps.map(function (d, i) { return '<span class="th"><img src="' + d + '" alt="صورة الإجابة"><button class="btn alt sm" data-act="rmpic" data-id="' + esc(id) + '" data-i="' + i + '" aria-label="حذف الصورة">✕</button></span>'; }).join(''); }
  function answeredCount(ex, ans) {
    var n = 0; units(ex).forEach(function (u) { if (String(ans[u.item.type === 'match' || u.item.type === 'cells' ? u.uid : u.item.id] || '').trim()) n++; });
    return n;
  }

  /* ---------- عرض المراجعة والإجابات ---------- */
  function correctText(it, i) {
    var k = it.k;
    if (it.type === 'match') { var c = null; it.choices.forEach(function (x) { if (x.k === k.a[i]) c = x; }); return c ? c.k + ' — ' + c.t : k.a[i]; }
    return null;
  }
  function srcLine(it, u) {
    var les = lessonOf(Array.isArray(it.pg) ? it.pg[0] : it.pg);
    var t = pgText(Array.isArray(it.pg) ? it.pg.join('، ') : it.pg);
    return '<div class="src">المصدر: ' + (t ? esc(t) + ' من ' : '') + (les.none ? esc(les.ch) : 'كتاب الرياضيات - ' + esc(les.ln)) + '</div>';
  }
  function offBadge(it) { return it.k.off ? '' : '<div class="note">إجابة مقترحة غير مأخوذة من مفتاح رسمي - راجعها المعلم</div>'; }
  function mark(g) { return g === 1 ? '✓' : g === 0 ? '✗' : '…'; }

  /* att == null: وضع «الإجابات» (الإجابة الصحيحة فقط). */
  function reviewItem(ex, it, att, r) {
    var k = it.k, a = att ? att.ans : {}, us = units(ex).filter(function (u) { return u.item === it; });
    var st = 'q';
    if (att) { var gs = us.map(function (u) { return r.g[u.uid]; }); st += gs.indexOf(0) >= 0 ? ' bad' : gs.indexOf(null) >= 0 ? '' : ' good'; }
    var h = '<div class="' + st + '">' + head(ex, it);
    var mine = att ? (a[it.id] || '') : '';
    if (it.type === 'mcq') {
      h += it.options.map(function (o) {
        var c = ''; if (o.k === k.a) c = ' right'; else if (att && mine === o.k) c = ' wrong';
        return '<div class="opt' + c + '"><span class="k">' + esc(o.k) + '</span><span>' + esc(o.t) + '</span>' + (o.k === k.a ? '<b> ✓</b>' : (att && mine === o.k ? '<b> ✗ إجابتك</b>' : '')) + '</div>';
      }).join('');
      if (att && !mine) h += '<div class="mine">لم تجب عن هذا السؤال.</div>';
      if (k.ex) h += '<div class="why">' + esc(k.ex) + '</div>';
    } else if (it.type === 'tf') {
      if (att) h += mine === k.a ? '' : '<div class="mine">إجابتك: ' + (mine || 'لم تجب') + '</div>';
      h += '<div class="ans">الإجابة الصحيحة: ' + esc(k.a === 'صح' ? 'إجابة صحيحة (العبارة صحيحة)' : 'العبارة خاطئة، والصحيح: ' + (k.fix || '')) + '</div>';
      if (k.ex) h += '<div class="why">' + esc(k.ex) + '</div>';
    } else if (it.type === 'fill') {
      if (att && r.g[it.id] === 0) h += '<div class="mine">إجابتك: ' + esc(mine || 'لم تجب') + '</div>';
      if (att && r.g[it.id] === 1 && att.man && att.man[it.id]) h += '<div class="note">احتُسبت صحيحة بتقديرك.</div>';
      h += '<div class="ans">الإجابة الصحيحة: ' + esc(k.a) + '</div>';
      if (k.ex) h += '<div class="why">' + esc(k.ex) + '</div>';
      if (att && mine && r.g[it.id] === 0) h += '<button class="btn alt sm" data-act="man" data-u="' + esc(it.id) + '">إجابتي صحيحة بمعناها، احسبها لي</button>';
      if (att && att.man && att.man[it.id]) h += ' <button class="btn alt sm" data-act="man" data-u="' + esc(it.id) + '">إلغاء الاحتساب</button>';
    } else if (it.type === 'text') {
      if (att) h += '<div class="mine" style="background:var(--card);border-color:var(--line)">إجابتك: ' + (mine ? escBr(mine) : '<span class="muted">لم تكتب شيئاً</span>') + '</div>';
      h += k.atable ? '<div class="ans">الإجابة النموذجية:</div>' + tableTag(k.atable) : '<div class="ans">الإجابة النموذجية: ' + escBr(k.a) + '</div>';
      if (k.note) h += '<div class="note">' + esc(k.note) + '</div>';
      if (k.ex) h += '<div class="why">' + esc(k.ex) + '</div>';
      if (att) {
        var sv = att.self && att.self[it.id];
        h += '<div class="row"><span class="muted">قيّم إجابتك بنفسك:</span><button class="btn sm' + (sv === 1 ? '' : ' alt') + '" data-act="self" data-u="' + esc(it.id) + '" data-v="1">مطابقة للنموذج</button><button class="btn sm' + (sv === 0 ? '' : ' alt') + '" data-act="self" data-u="' + esc(it.id) + '" data-v="0">غير مطابقة</button></div>';
      }
    } else if (it.type === 'cells') {
      h += '<table class="t"><tr>' + it.labels.map(function (l) { return '<th>' + esc(l) + '</th>'; }).join('') + '</tr>' +
        (att ? '<tr>' + it.labels.map(function (l, i) { var g = r.g[it.id + '.' + i]; return '<td style="color:var(--' + (g ? 'ok' : 'bad') + ')">' + mark(g) + ' ' + esc(a[it.id + '.' + i] || '—') + '</td>'; }).join('') + '</tr>' : '') +
        '<tr>' + it.labels.map(function (l, i) { return '<td style="background:var(--ok-l)">' + esc(k.a[i]) + '</td>'; }).join('') + '</tr></table>';
      if (att) h += '<div class="muted">الصف الأول إجابتك، والثاني الإجابة الصحيحة.</div>';
      if (k.ex) h += '<div class="why">' + esc(k.ex) + '</div>';
    } else if (it.type === 'match') {
      h += matchChoices(it) + '<table class="t"><tr><th>#</th><th>' + esc(it.col1Title) + '</th>' + (att ? '<th>إجابتك</th>' : '') + '<th>الصحيحة</th></tr>' +
        it.rows.map(function (rw, i) {
          var g = att ? r.g[it.id + '.' + i] : null, my = att ? (a[it.id + '.' + i] || '—') : '';
          return '<tr><td>' + ar(rw.n) + '</td><td>' + esc(rw.t) + '</td>' + (att ? '<td style="color:var(--' + (g ? 'ok' : 'bad') + ')">' + mark(g) + ' ' + esc(my) + '</td>' : '') + '<td style="background:var(--ok-l)"><b>' + esc(k.a[i]) + '</b>' + (k.ex && k.ex[i] ? '<div class="why">' + esc(k.ex[i]) + '</div>' : '') + '</td></tr>';
        }).join('') + '</table>';
    }
    h += offBadge(it) + srcLine(it);
    return h + '</div>';
  }

  /* ---------- الشاشات ---------- */
  function b64u(s) { var b = new TextEncoder().encode(s), r = ''; for (var i = 0; i < b.length; i++) r += String.fromCharCode(b[i]); return btoa(r).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function unb64u(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; var r = atob(s), b = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) b[i] = r.charCodeAt(i); return new TextDecoder().decode(b); }
  function maskMail(m) { var i = String(m).indexOf('@'); return i < 2 ? m : m.slice(0, 1) + '***' + m.slice(i); }
  function linkCard() {
    var opts = EX.map(function (e) { return '<option value="' + e.id + '">' + esc(exName(e)) + '</option>'; }).join('');
    return '<div class="card"><h3>إنشاء رابط نموذج للطالب</h3><div class="muted">للمشرف أو المعلم أو ولي الأمر: اكتب بريدك واختر النموذج أو الفصل، فيظهر رابط تعطيه للطالب. عند إنهائه تصلك إجاباته وصور ما كتبه.</div>' +
      '<label for="lk-mail">بريدك الإلكتروني</label><input type="text" inputmode="email" dir="ltr" id="lk-mail" placeholder="name@example.com" autocomplete="off">' +
      '<label for="lk-ex">النموذج</label><select id="lk-ex">' + opts + '</select>' +
      '<div class="row" style="margin-top:8px"><button class="btn sm" data-act="mklink">إنشاء الرابط</button></div><div id="lk-out"></div>' +
      '<div class="muted">البريد يُوضع داخل الرابط نفسه فقط، ولا يُحفظ في أي خادم ولا في هذا المتصفح. من يملك الرابط يستطيع رؤية البريد.</div></div>';
  }
  function homeView() {
    var h = '<h2>قسم الأسئلة</h2><div class="card"><label for="nm"><b>اسم الطالب</b></label><input type="text" id="nm" value="' + esc(S.name) + '" placeholder="اكتب اسمك هنا" autocomplete="name"><div class="muted">يُحفظ الاسم والنتائج في هذا المتصفح فقط، ولا تُرسل إلى أي جهة.</div><div id="nmerr" class="note" hidden>اكتب اسم الطالب أولاً ثم اختر النموذج.</div></div>';
    if (S.link) h += '<div class="card hero"><b>هذا النموذج أُرسل إليك للحل</b><div class="muted">عند الإنهاء ترسل إجاباتك إلى ' + esc(maskMail(S.link.to)) + '. اكتب اسمك ثم ابدأ.</div></div>'; else h += linkCard();
    h += '<div class="grid">' + (S.link ? [examById(S.link.ex)].filter(Boolean) : EX).map(function (ex) {
      var us = units(ex).length, att = S.name ? attFor(S.name, ex.id) : null, rs = att && KEYS_OK ? result(ex, att) : null;
      return '<div class="card exc"><div class="nm">' + exName(ex) + (ex.official ? '<span class="chip ok">مفتاح رسمي</span>' : '<span class="chip warn">إجابات مقترحة</span>') + '</div>' +
        '<div class="muted">' + ar(us) + ' بنداً للتصحيح</div>' + (ex.note ? '<div class="muted" style="margin-top:4px">' + esc(ex.note) + '</div>' : '') +
        (att && !KEYS_OK ? '<div style="margin:6px 0"><span class="chip ok">تم الإنهاء</span></div>' : '') + (rs ? '<div style="margin:6px 0"><span class="chip ' + (rs.pct >= 80 ? 'ok' : rs.pct >= 50 ? 'warn' : 'bad') + '">آخر نتيجة ' + ar(rs.pct) + '٪</span></div>' : '<div style="height:12px"></div>') +
        '<div class="row"><button class="btn sm" data-act="start" data-ex="' + ex.id + '">' + (rs ? 'أعد الحل' : 'ابدأ الحل') + '</button>' +
        (att ? '<button class="btn alt sm" data-act="viewres" data-ex="' + ex.id + '">' + (KEYS_OK ? 'عرض النتيجة' : 'إرسال الإجابات') + '</button>' : '') + '</div></div>';
    }).join('') + '</div>';
    if (!S.link) h += '<h2 style="margin-top:22px">تحميل الملفات (Word و PDF)</h2><div class="card"><div class="muted">كل نموذج في ملفين: الأسئلة والإجابة، بصيغة Word أو PDF.</div><div class="grid" style="margin-top:8px">' + EX.map(function (ex) {
      var n = ex.id, nm = 'اختبار رياضيات الخامس ف1 - ' + exName(ex);
      return '<div class="card exc"><div class="nm">' + exName(ex) + '</div><div class="row"><a class="btn sm" href="downloads/m5-' + n + '-q.docx" download="' + nm + ' - نموذج الأسئلة.docx">أسئلة Word</a><a class="btn alt sm" href="downloads/m5-' + n + '-a.docx" download="' + nm + ' - نموذج الإجابة.docx">إجابة Word</a></div><div class="row" style="margin-top:6px"><a class="btn sm" href="downloads/m5-' + n + '-q.pdf" target="_blank" rel="noopener">أسئلة PDF</a><a class="btn alt sm" href="downloads/m5-' + n + '-a.pdf" target="_blank" rel="noopener">إجابة PDF</a></div></div>';
    }).join('') + '</div><div class="row" style="margin-top:10px"><a class="btn sm" href="downloads/math5-all-word-files.zip" download="رياضيات الخامس - كل ملفات Word.zip">تحميل كل Word (مضغوط)</a><a class="btn sm" href="downloads/math5-all-pdf-files.zip" download="رياضيات الخامس - كل ملفات PDF.zip">تحميل كل PDF (مضغوط)</a></div></div>';
    return h;
  }
  function passageHtml(s, open) {
    var p = s && s.passage; if (!p) return '';
    var body = '<div class="pt">' + esc(p.title) + '</div>' + (p.paras || []).map(function (x) { return '<p>' + escBr(x) + '</p>'; }).join('');
    return open ? '<div class="passage">' + body + '</div>' : '<details class="passage"><summary>اعرض النص القرائي</summary>' + body + '</details>';
  }
  function secOf(ex, it) { var r = null; ex.sections.forEach(function (s) { s.parts.forEach(function (p) { if (p.items.indexOf(it) >= 0) r = s; }); }); return r; }
  function examView() {
    var c = S.cur, ex = examById(c.id), tot = units(ex).length;
    var h = '<div class="row" style="justify-content:space-between"><h2>' + exName(ex) + ' - ' + esc(S.name) + '</h2><button class="btn alt sm" data-act="home">رجوع للنماذج</button></div>';
    h += '<div class="prog"><div class="row" style="justify-content:space-between"><span>أجبت عن <b id="pc">' + ar(answeredCount(ex, c.ans)) + '</b> من ' + ar(tot) + '</span></div><div class="bar"><i id="pb" style="width:' + Math.round(answeredCount(ex, c.ans) / tot * 100) + '%"></i></div></div>';
    if (ex.note) h += '<div class="flag dup">' + esc(ex.note) + '</div>';
    ex.sections.forEach(function (s) {
      h += '<div class="sec">' + esc(s.title) + '</div>' + passageHtml(s, true);
      s.parts.forEach(function (p) {
        if (p.label) h += '<div class="part">(' + esc(p.label) + ')' + (p.instruction ? ' ' + esc(p.instruction) : '') + '</div>';
        else if (p.instruction) h += '<div class="part">' + esc(p.instruction) + '</div>';
        h += imgTag(ex, p.image);
        p.items.forEach(function (it) { h += renderItemForm(ex, it, c.ans); });
      });
    });
    h += '<div id="fin" class="card"><button class="btn" data-act="finish">إنهاء وتصحيح</button></div>';
    return h;
  }
  function curAtt() { return S.tab === 'supervisor' ? (REV ? REV.att : null) : attFor(S.name, S.resId); }
  function lockCard(what) {
    return '<h2>' + what + '</h2><div class="card"><b>محمية بالرقم السري</b><div class="muted">هذا القسم يخص المشرف أو ولي الأمر أو المعلم. أدخل الرقم السري لفتحه. يبقى مفتوحاً حتى تغلق الصفحة، ولا يُحفظ الرقم في أي مكان.</div>' +
      '<div class="row" style="margin-top:8px"><input type="password" id="pin" autocomplete="off" placeholder="الرقم السري" style="max-width:240px"><button class="btn" data-act="unlock">فتح</button></div><div id="pinmsg" class="note" role="status" hidden></div></div>';
  }
  function sendPanel(kind) {
    return '<div class="card"><h3>' + (kind === 'submit' ? 'إرسال إجاباتي إلى المشرف' : 'إرسال النتيجة والتصحيح بالبريد') + '</h3>' +
      '<label for="mailto">البريد الإلكتروني للمستلم</label><input type="text" inputmode="email" dir="ltr" id="mailto" placeholder="name@example.com" autocomplete="off" value="' + esc(S.link ? S.link.to : '') + '">' +
      '<div class="muted">يُستخدم العنوان لهذه الرسالة فقط، ولا يُحفظ في الصفحة ولا في أي مكان.</div>' +
      '<div class="row" style="margin-top:8px"><button class="btn" data-act="mail" data-kind="' + kind + '">إرسال</button></div><div id="mst" role="status"></div></div>';
  }
  function resultView() {
    var att = curAtt(), ex = att && examById(att.exam);
    if (!att) { S.view = null; return homeView(); }
    var r = result(ex, att), lv = level(r.pct);
    var h = '<div class="row" style="justify-content:space-between"><h2>نتيجة ' + esc(att.name) + ' - ' + exName(ex) + '</h2><button class="btn alt sm" data-act="home">' + (S.tab === 'supervisor' ? 'رمز آخر' : 'رجوع للنماذج') + '</button></div>';
    h += '<div class="card hero"><div class="big">' + ar(r.pct) + '٪</div><div class="lvl" style="color:var(--' + (lv.c === 'h' ? 'ok' : lv.c === 'm' ? 'warn' : 'bad') + ')">' + lv.n + '</div><div>' + esc(lv.t) + '</div>' +
      '<div class="stats"><span class="stat">صحيحة: ' + ar(r.ok) + '</span><span class="stat">خاطئة: ' + ar(r.bad) + '</span>' + (r.pend ? '<span class="stat">بانتظار تقييمك: ' + ar(r.pend) + '</span>' : '') + '</div>' +
      (r.pend ? '<div class="note">' + ar(r.pend) + ' بنداً مقالياً لم يُحسب بعد. قيّم إجابتك بنفسك في قسم «أسئلتك» أدناه لتكتمل النتيجة.</div>' : '') + '</div>';
    h += lessonsBlock(r.byL, true);
    h += '<h2>أسئلتك</h2><div class="tabs"><button data-act="rf" data-v="bad" aria-pressed="' + (S.rf === 'bad') + '">الأخطاء وما ينتظر التقييم</button><button data-act="rf" data-v="all" aria-pressed="' + (S.rf === 'all') + '">كل الأسئلة</button></div>';
    var n = 0, shownP = [];
    itemsOf(ex).forEach(function (it) {
      var gs = units(ex).filter(function (u) { return u.item === it; }).map(function (u) { return r.g[u.uid]; });
      var show = S.rf === 'all' || gs.indexOf(0) >= 0 || gs.indexOf(null) >= 0;
      if (show) { n++; var sc = secOf(ex, it); if (sc && sc.passage && shownP.indexOf(sc) < 0) { shownP.push(sc); h += passageHtml(sc, false); } h += reviewItem(ex, it, att, r); }
    });
    if (!n) h += '<div class="card empty">ما شاء الله! لا توجد أخطاء في هذا النموذج.</div>';
    h += sendPanel('result');
    return h;
  }
  function sentView() {
    var att = attFor(S.name, S.resId), ex = examById(S.resId); if (!att) return homeView();
    return '<div class="row" style="justify-content:space-between"><h2>تم حفظ إجاباتك - ' + exName(ex) + '</h2><button class="btn alt sm" data-act="home">رجوع للنماذج</button></div>' +
      '<div class="card hero"><div class="lvl" style="color:var(--ok)">أحسنت يا ' + esc(att.name) + '!</div><div>أنهيت النموذج. التصحيح عند المشرف (ولي الأمر أو المعلم) ومعه الرقم السري. أرسل إجاباتك إليه الآن.</div></div>' +
      sendPanel('submit') + '<div class="card"><h3>رمز الإجابات</h3><div class="muted">إن لم يصل البريد، انسخ هذا الرمز وأرسله بأي وسيلة، فهو كل ما يحتاجه المشرف للتصحيح.</div><textarea readonly id="codebox" dir="ltr" style="font-size:13px">' + esc(encodeAtt(att)) + '</textarea><div class="row" style="margin-top:6px"><button class="btn alt sm" data-act="copycode">نسخ الرمز</button></div><div id="cmsg" class="muted" role="status"></div></div>';
  }
  function supervisorView() {
    if (!KEYS_OK) return lockCard('المشرف');
    if (S.view === 'review' && REV) return resultView();
    return '<h2>المشرف</h2><div class="card"><b>تصحيح إجابات طالب</b><div class="muted">الصق «رمز الإجابات» الذي أرسله الطالب (من البريد أو الرسالة) ليظهر التصحيح والشرح والتوجيه، ويمكنك إرساله للطالب أو لولي أمره.</div><textarea id="codein" dir="ltr" placeholder="الصق الرمز هنا"></textarea><div class="row" style="margin-top:8px"><button class="btn" data-act="review">عرض التصحيح</button></div><div id="rvmsg" class="note" role="status" hidden></div></div>' +
      '<div class="card"><b>الأسئلة محمية من التعديل</b><div class="muted">الأسئلة والإجابات مدمجة في ملفات الموقع، ولا يوجد في الصفحة أي زر لتعديلها أو حذفها أو إضافة غيرها. التغيير الوحيد يكون برفع نسخة جديدة من الملفات من صاحب الموقع.</div></div>';
  }
  function lessonsBlock(byL, withTips) {
    var keys = Object.keys(byL).filter(function (k) { return byL[k].n; }).sort();
    var h = '<h2>تحليل الأداء حسب الفصول والدروس</h2><div class="card">';
    if (!keys.length) return h + '<div class="empty">لا توجد بيانات بعد.</div></div>';
    keys.forEach(function (k) {
      var L = byL[k], p = Math.round(L.ok / L.n * 100);
      h += '<div class="lrow"><div class="nm">' + esc(L.les.none ? L.les.ch : L.les.ch.split(':')[0] + ' · ' + L.les.ln) + ' <span class="muted">(' + ar(L.ok) + ' من ' + ar(L.n) + ')</span></div><div class="bar"><i class="' + barCls(p) + '" style="width:' + p + '%"></i></div><b>' + ar(p) + '٪</b></div>';
    });
    h += '</div>';
    var g = guidance(byL);
    h += '<h2>توجيهات المراجعة</h2>';
    if (!g.length) h += '<div class="tip good">لا توجد دروس تحتاج مراجعة عاجلة، استمر في حل بقية النماذج.</div>';
    else {
      h += '<div class="muted">رتّبنا الدروس من الأضعف إلى الأقوى. ابدأ من الأول، واقرأ صفحاته في الكتاب، ثم أعد حل الأسئلة التي أخطأت فيها.</div>';
      g.forEach(function (x, i) {
        h += '<div class="tip"><b>' + ar(i + 1) + '. ' + esc(x.les.ch) + '</b><br>' + esc(x.les.ln) + ' <span class="chip ' + (x.p < 50 ? 'bad' : 'warn') + '">' + ar(x.p) + '٪</span><br>' +
          'صفحات الدرس في الكتاب: ص ' + ar(x.les.a) + '–' + ar(x.les.b) + (x.pages.length ? '<br>صفحات الأسئلة التي أخطأت فيها: ' + x.pages.map(ar).join('، ') : '') + '</div>';
      });
    }
    return h;
  }
  function answersView() {
    if (!KEYS_OK) return lockCard('قسم الإجابات');
    var ex = examById(S.aex) || EX[0];
    var h = '<h2>قسم الإجابات</h2><div class="muted">نماذج الإجابة مع الشرح وصفحة المصدر من الكتاب. الأفضل أن تحل النموذج أولاً قبل النظر في الإجابات.</div>';
    h += '<div class="tabs">' + EX.map(function (e) { return '<button data-act="aex" data-v="' + e.id + '" aria-pressed="' + (e.id === ex.id) + '">النموذج ' + exNum(e) + '</button>'; }).join('') + '</div>';
    h += '<div class="row" style="margin:6px 0"><label for="alf"><b>تصفية حسب الدرس:</b></label><select id="alf" style="max-width:420px"><option value="all">كل الدروس</option>' +
      LES.map(function (l) { return '<option value="' + l.id + '"' + (S.alf === l.id ? ' selected' : '') + '>' + esc(l.ch.split(':')[0] + ' - ' + l.ln) + '</option>'; }).join('') + '<option value="out"' + (S.alf === 'out' ? ' selected' : '') + '>خارج المقرر</option></select></div>';
    var n = 0;
    ex.sections.forEach(function (s) {
      var body = '';
      s.parts.forEach(function (p) {
        p.items.forEach(function (it) {
          var ok = S.alf === 'all' || units(ex).some(function (u) { return u.item === it && u.les.id === S.alf; });
          if (ok) { n++; body += reviewItem(ex, it, null, null); }
        });
      });
      if (body) h += '<div class="sec">' + esc(s.title) + '</div>' + passageHtml(s, false) + body;
    });
    if (!n) h += '<div class="card empty">لا توجد أسئلة في هذا النموذج لهذا الدرس.</div>';
    return h;
  }
  function reportData(name) {
    var byL = {}, rows = [], tot = 0, ok = 0;
    EX.forEach(function (ex) {
      var a = attFor(name, ex.id); if (!a) return;
      var r = result(ex, a); rows.push({ ex: ex, r: r, ts: a.ts });
      tot += r.tot; ok += r.ok;
      Object.keys(r.byL).forEach(function (k) {
        var L = r.byL[k], T = byL[k] || (byL[k] = { les: L.les, ok: 0, n: 0, pend: 0, pages: [] });
        T.ok += L.ok; T.n += L.n; L.pages.forEach(function (p) { if (T.pages.indexOf(p) < 0) T.pages.push(p); });
      });
    });
    return { byL: byL, rows: rows, tot: tot, ok: ok, pct: tot ? Math.round(ok / tot * 100) : 0 };
  }
  function reportText(name, d) {
    var t = 'تقرير الطالب: ' + name + '\nعدد النماذج المحلولة: ' + ar(d.rows.length) + ' | النسبة العامة: ' + ar(d.pct) + '٪ (' + level(d.pct).n + ')\n\nالنماذج:\n';
    d.rows.forEach(function (x) { t += '- ' + exName(x.ex) + ': ' + ar(x.r.pct) + '٪\n'; });
    t += '\nالدروس التي تحتاج مراجعة (من الأضعف):\n';
    var g = guidance(d.byL);
    if (!g.length) t += '- لا يوجد\n';
    g.forEach(function (x, i) { t += ar(i + 1) + '. ' + x.les.ch + ' - ' + x.les.ln + ' (' + ar(x.p) + '٪) ص ' + ar(x.les.a) + '–' + ar(x.les.b) + '\n'; });
    return t;
  }
  function reportView() {
    if (!KEYS_OK) return lockCard('تقرير الطالب');
    var ns = names(); if (!S.rn || ns.indexOf(S.rn) < 0) S.rn = (S.name && ns.indexOf(S.name) >= 0) ? S.name : (ns[0] || '');
    var h = '<h2>تقرير الطالب</h2>';
    if (!ns.length) return h + '<div class="card empty">لا توجد نتائج بعد. حُلّ نموذجاً من قسم «الأسئلة» وسيظهر تقريرك هنا.</div>';
    var d = reportData(S.rn), lv = level(d.pct);
    h += '<div class="card"><label for="rn"><b>الطالب</b></label><select id="rn">' + ns.map(function (n) { return '<option' + (n === S.rn ? ' selected' : '') + '>' + esc(n) + '</option>'; }).join('') + '</select></div>';
    h += '<div class="card hero"><div class="muted">النسبة العامة في ' + ar(d.rows.length) + ' من ' + ar(EX.length) + ' نماذج</div><div class="big">' + ar(d.pct) + '٪</div><div class="lvl">' + lv.n + '</div><div>' + esc(lv.t) + '</div></div>';
    h += '<div class="card"><h3>النماذج المحلولة</h3>' + d.rows.map(function (x) {
      return '<div class="lrow"><div class="nm">' + exName(x.ex) + '</div><div class="bar"><i class="' + barCls(x.r.pct) + '" style="width:' + x.r.pct + '%"></i></div><b>' + ar(x.r.pct) + '٪</b></div>';
    }).join('') + '</div>';
    h += lessonsBlock(d.byL, true);
    h += '<div class="row" style="margin-top:12px"><button class="btn alt" data-act="copy">نسخ التقرير</button><button class="btn alt" data-act="clear">حذف نتائج هذا الطالب</button></div><div id="rmsg" class="muted" role="status"></div>';
    return h;
  }

  /* ---------- الرسم والأحداث ---------- */
  var NAV = [['questions', 'الأسئلة'], ['answers', 'الإجابات'], ['report', 'تقرير الطالب']].concat(window.LOCK ? [['supervisor', 'المشرف']] : []);
  function render(keepScroll) {
    var y = window.pageYOffset;
    $('#nav').innerHTML = NAV.map(function (n) { return '<button data-tab="' + n[0] + '" aria-current="' + (S.tab === n[0]) + '">' + n[1] + '</button>'; }).join('');
    var h;
    if (S.tab === 'answers') h = answersView();
    else if (S.tab === 'report') h = reportView();
    else if (S.tab === 'supervisor') h = supervisorView();
    else if (S.cur) h = examView();
    else if (S.view === 'result' && KEYS_OK) h = resultView();
    else if (S.view === 'result' || S.view === 'sent') h = sentView();
    else h = homeView();
    $('#app').innerHTML = h;
    if (S.cur && S.cur.cut) Object.keys(S.cur.cut).forEach(applyCuts);
    if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
    snap();
  }
  function $(s) { return document.querySelector(s); }
  function setTab(t) { S.tab = t; try { if (location.hash !== '#' + t) location.hash = t; } catch (e) { /* لا شيء */ } render(false); }
  function updateProg() {
    var c = S.cur; if (!c) return; var ex = examById(c.id), n = answeredCount(ex, c.ans), tot = units(ex).length;
    var a = $('#pc'), b = $('#pb'); if (a) a.textContent = ar(n); if (b) b.style.width = Math.round(n / tot * 100) + '%';
  }
  function finish(force) {
    var c = S.cur, ex = examById(c.id), left = units(ex).length - answeredCount(ex, c.ans);
    if (left > 0 && !force) {
      $('#fin').innerHTML = '<div class="note">بقي ' + ar(left) + ' بنداً بدون إجابة، وستُحسب خاطئة. هل تريد الإنهاء الآن؟</div><div class="row"><button class="btn" data-act="finish" data-force="1">نعم، صحّح الآن</button><button class="btn alt" data-act="back">أكمل الحل</button></div>';
      return;
    }
    var old = attFor(c.name, c.id); if (old) ATT.splice(ATT.indexOf(old), 1);
    ATT.push({ name: c.name, exam: c.id, ts: new Date().toISOString(), ans: c.ans, pics: c.pics || {}, hint: c.hint || {}, cut: c.cut || {}, self: {}, man: {} });
    S.cur = null; S.resId = c.id; S.view = KEYS_OK ? 'result' : 'sent'; S.rf = 'bad'; persist(); render(false);
  }
  function picList(att) { var o = []; Object.keys(att.pics || {}).forEach(function (id) { att.pics[id].forEach(function (d, i) { o.push({ name: 'سؤال-' + id + '-' + (i + 1) + '.jpg', id: id, data: d }); }); }); return o; }
  function dataFile(x) { var b = atob(x.data.split(',')[1]), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new File([u], x.name, { type: 'image/jpeg' }); }
  function shrink(file, cb) {
    var r = new FileReader(); r.onload = function () {
      var im = new Image(); im.onload = function () {
        var m = 1200, s = Math.min(1, m / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); cb(c.toDataURL('image/jpeg', 0.72));
      }; im.onerror = function () { cb(null); }; im.src = r.result;
    }; r.onerror = function () { cb(null); }; r.readAsDataURL(file);
  }
  function sendMail(kind) {
    var st = $('#mst'), to = (($('#mailto') || {}).value || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(to)) { st.innerHTML = '<div class="note">اكتب بريداً إلكترونياً صحيحاً.</div>'; return; }
    var att = kind === 'submit' ? attFor(S.name, S.resId) : curAtt(), ex = examById(att.exam);
    var text = kind === 'submit' ? submitText(att, ex) : resultText(att, ex, result(ex, att));
    var subject = (kind === 'submit' ? 'إجابات الطالب ' : 'نتيجة الطالب ') + att.name + ' - ' + exName(ex);
    var imgs = kind === 'submit' ? picList(att) : [];
    if (imgs.length) text += '\nصور مرفقة (' + ar(imgs.length) + '): ' + imgs.map(function (x) { return x.name; }).join('، ') + '\n';
    function fallback(msg) {
      var dl = imgs.length ? '<div class="note">الصور: حمّلها وأرفقها بالرسالة يدوياً (هذه النسخة لا ترسل الصور تلقائياً).<br>' + imgs.map(function (x) { return '<a download="' + esc(x.name) + '" href="' + x.data + '">' + esc(x.name) + '</a>'; }).join(' | ') + '</div>' : '';
      st.innerHTML = dl + '<div class="note">' + msg + '</div><textarea readonly id="mtext" style="font-size:14px;min-height:140px">' + esc(text) + '</textarea><div class="row" style="margin-top:6px"><button class="btn alt sm" data-act="copymail">نسخ الرسالة</button><a class="btn alt sm" style="text-decoration:none;display:inline-flex;align-items:center" href="mailto:' + encodeURIComponent(to).replace('%40', '@') + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text.slice(0, 1500)) + '">فتح تطبيق البريد</a></div><div class="muted">المرسل إليه: <span dir="ltr">' + esc(to) + '</span></div>';
    }
    if (!CFG.MAIL_ENDPOINT && imgs.length && navigator.canShare) {
      try {
        var files = [new File([text], 'إجابات-الطالب.txt', { type: 'text/plain' })].concat(imgs.map(function (x) { return dataFile(x); }));
        if (navigator.canShare({ files: files })) { navigator.share({ files: files, title: subject, text: 'اختر تطبيق البريد وأرسلها إلى ' + to }).then(function () { st.innerHTML = '<div class="tip good">تم فتح المشاركة. اختر البريد وأرسل إلى ' + esc(to) + '.</div>'; }, function () { fallback('أُلغيت المشاركة. يمكنك المحاولة مرة أخرى أو النسخ يدوياً.'); }); return; }
      } catch (er9) { /* ننتقل للنسخ اليدوي */ }
    }
    if (!CFG.MAIL_ENDPOINT) { fallback('الإرسال المباشر غير مفعّل في هذه النسخة. انسخ الرسالة وأرسلها بنفسك (أو افتح تطبيق البريد).'); return; }
    st.innerHTML = '<div class="note">جارٍ الإرسال…</div>';
    fetch(CFG.MAIL_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ to: to, subject: subject, text: text, images: imgs.map(function (x) { return { name: x.name, b64: x.data.split(',')[1] }; }) }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (j && j.ok) { st.innerHTML = '<div class="tip good">تم الإرسال. لم يُحفظ البريد في أي مكان.</div>'; var m = $('#mailto'); if (m) m.value = ''; } else fallback('تعذّر الإرسال' + (j && j.err ? ' (' + esc(j.err) + ')' : '') + '. يمكنك نسخ الرسالة وإرسالها يدوياً.'); })
      .catch(function () { fallback('تعذّر الاتصال بخدمة البريد. يمكنك نسخ الرسالة وإرسالها يدوياً.'); });
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tab],[data-act]'); if (!t) return;
    if (t.dataset.tab) return setTab(t.dataset.tab);
    var a = t.dataset.act;
    if (a === 'hint') { doHint(t.dataset.id); return; }
    if (a === 'cut') { doCut(t.dataset.id); return; }
    if (a === 'board') { openBoard(); return; }
    if (a === 'start') {
      var nm = (($('#nm') || {}).value || '').trim(); S.name = nm;
      if (!nm) { var er = $('#nmerr'); if (er) er.hidden = false; var inp = $('#nm'); if (inp) inp.focus(); return; }
      S.cur = { id: t.dataset.ex, name: nm, ans: {}, pics: {} }; S.view = null; persist(); render(false);
    } else if (a === 'home') { S.cur = null; S.view = null; REV = null; render(false); }
    else if (a === 'back') { render(true); }
    else if (a === 'finish') finish(!!t.dataset.force);
    else if (a === 'viewres') { var nm2 = (($('#nm') || {}).value || '').trim(); if (nm2) S.name = nm2; S.resId = t.dataset.ex; S.view = KEYS_OK ? 'result' : 'sent'; render(false); }
    else if (a === 'rf') { S.rf = t.dataset.v; render(true); }
    else if (a === 'aex') { S.aex = t.dataset.v; render(false); }
    else if (a === 'self') { var at = curAtt(); at.self = at.self || {}; at.self[t.dataset.u] = +t.dataset.v; persist(); render(true); }
    else if (a === 'man') { var at2 = curAtt(); at2.man = at2.man || {}; if (at2.man[t.dataset.u]) delete at2.man[t.dataset.u]; else at2.man[t.dataset.u] = 1; persist(); render(true); }
    else if (a === 'copy') {
      var txt = reportText(S.rn, reportData(S.rn)), m = $('#rmsg');
      try { navigator.clipboard.writeText(txt).then(function () { m.textContent = 'تم نسخ التقرير، يمكنك لصقه في رسالة.'; }, function () { m.textContent = 'تعذّر النسخ تلقائياً.'; }); } catch (er2) { m.textContent = 'تعذّر النسخ تلقائياً.'; }
    } else if (a === 'clear') {
      var m2 = $('#rmsg'); m2.innerHTML = 'سيُحذف كل ما يخص «' + esc(S.rn) + '» من هذا المتصفح. <button class="btn sm" data-act="clear2">نعم، احذف</button>';
    } else if (a === 'unlock') {
      var pin = ($('#pin') || {}).value || '', pm = $('#pinmsg'); pm.hidden = false;
      if (!pin) { pm.textContent = 'اكتب الرقم السري.'; return; }
      if (FAILS >= 3) { pm.textContent = 'محاولات كثيرة خاطئة. أعد تحميل الصفحة وحاول مرة أخرى.'; return; }
      pm.textContent = 'جارٍ الفتح…';
      unlock(pin).then(function () { FAILS = 0; render(false); }, function (er) { FAILS++; pm.textContent = er && er.message === 'nocrypto' ? 'هذا المتصفح لا يدعم التشفير المطلوب.' : 'الرقم السري غير صحيح' + (FAILS >= 3 ? '، وتوقفت المحاولات.' : '.'); });
    } else if (a === 'review') {
      var rm = $('#rvmsg');
      try { REV = { att: decodeAtt($('#codein').value) }; S.view = 'review'; S.rf = 'bad'; render(false); } catch (er3) { REV = null; rm.hidden = false; rm.textContent = 'الرمز غير صحيح أو ناقص. انسخه كاملاً كما وصل.'; }
    } else if (a === 'copymail') {
      var mt = $('#mtext'); mt.select(); try { navigator.clipboard.writeText(mt.value); } catch (er5) { /* لا شيء */ }
    } else if (a === 'copycode') {
      var cb = $('#codebox'), cm = $('#cmsg'); cb.select();
      try { navigator.clipboard.writeText(cb.value).then(function () { cm.textContent = 'تم نسخ الرمز.'; }, function () { cm.textContent = 'حدّد الرمز وانسخه يدوياً.'; }); } catch (er4) { cm.textContent = 'حدّد الرمز وانسخه يدوياً.'; }
    } else if (a === 'mail') {
      sendMail(t.dataset.kind);
    } else if (a === 'mklink') {
      var lm = (($('#lk-mail') || {}).value || '').trim(), lo = $('#lk-out');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lm)) { lo.innerHTML = '<div class="note">اكتب بريداً إلكترونياً صحيحاً.</div>'; return; }
      var url = location.href.split('#')[0] + '#go=' + $('#lk-ex').value + '&to=' + b64u(lm);
      lo.innerHTML = '<div class="tip good">الرابط جاهز. أرسله للطالب:</div><textarea readonly id="lk-url" dir="ltr" style="min-height:90px;font-size:13px">' + esc(url) + '</textarea><button class="btn alt sm" data-act="cplk">نسخ الرابط</button> <span id="lk-m" class="muted"></span>';
    } else if (a === 'cplk') {
      var lu = $('#lk-url'); lu.select(); try { navigator.clipboard.writeText(lu.value).then(function () { $('#lk-m').textContent = 'تم نسخ الرابط.'; }); } catch (er6) { $('#lk-m').textContent = 'حدّد الرابط وانسخه يدوياً.'; }
    } else if (a === 'rmpic') {
      var pc = S.cur && S.cur.pics && S.cur.pics[t.dataset.id]; if (pc) { pc.splice(+t.dataset.i, 1); if (!pc.length && S.cur.ans[t.dataset.id] === PICMARK) S.cur.ans[t.dataset.id] = ''; var th = $('#th-' + t.dataset.id); if (th) th.innerHTML = thumbs(t.dataset.id, pc); updateProg(); }
    } else if (a === 'clear2') {
      ATT = ATT.filter(function (x) { return x.name !== S.rn; }); S.rn = ''; persist(); render(false);
    }
  });
  var PICMARK = '(إجابة مصوّرة - انظر الصورة المرفقة)';
  function onPick(el) {
    var id = el.dataset.pic, c = S.cur; if (!c) return; c.pics = c.pics || {}; var list = c.pics[id] = c.pics[id] || [], files = Array.prototype.slice.call(el.files || []).slice(0, 4), left = files.length;
    var th = $('#th-' + id); if (th) th.insertAdjacentHTML('beforeend', '<span class="muted">جارٍ تجهيز الصورة…</span>');
    files.forEach(function (f) { shrink(f, function (d) {
      if (d && list.length < 6) list.push(d);
      if (--left === 0) {
        var it = null; itemsOf(examById(c.id)).forEach(function (x) { if (x.id === id) it = x; });
        if (it && it.type === 'text' && list.length && !String(c.ans[id] || '').trim()) c.ans[id] = PICMARK;
        var th2 = $('#th-' + id); if (th2) th2.innerHTML = thumbs(id, list); updateProg(); el.value = '';
      }
    }); });
  }
  function onInput(e) {
    var el = e.target, id = el.dataset && el.dataset.id; if (!id) return;
    if (S.cur) { S.cur.ans[id] = el.value; updateProg(); snap(); }
  }
  document.addEventListener('input', onInput);
  document.addEventListener('change', function (e) {
    var el = e.target;
    if (el.id === 'alf') { S.alf = el.value; render(false); }
    else if (el.id === 'rn') { S.rn = el.value; render(false); }
    else if (el.id === 'nm') { S.name = el.value.trim(); persist(); }
    else if (el.dataset && el.dataset.pic) onPick(el);
    else onInput(e);
  });
  window.addEventListener('hashchange', function () {
    var h = location.hash.replace('#', ''); if (['questions', 'answers', 'report', 'supervisor'].indexOf(h) >= 0 && h !== S.tab) { S.tab = h; render(false); }
  });

  function start(d) {
    if (d && d.S) { S = d.S; if (d.ATT) ATT = d.ATT; }
    var h = location.hash.replace('#', ''); if (['questions', 'answers', 'report', 'supervisor'].indexOf(h) >= 0) S.tab = h;
    try {
      var mm = /^go=([^&]+)&to=([A-Za-z0-9_-]+)$/.exec(h);
      if (mm && examById(mm[1])) { var to = unb64u(mm[2]); if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(to)) { S.link = { ex: mm[1], to: to }; S.tab = 'questions'; } }
    } catch (er7) { /* رابط غير صالح: يُتجاهل */ }
    render(false);
  }
  if (window.KEYS) mergeKeys(window.KEYS); else if (window.LOCK) LOCKED = true;
  var hot = window.claude && window.claude.hot;
  if (hot && hot.ready) hot.ready(function (d) { start(d && d.S ? d : null); }); else start(null);
})();
