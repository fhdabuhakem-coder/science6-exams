/* اختبارات العلوم - السادس الابتدائي: برنامج مستقل بلا خادم. */
(function () {
  'use strict';
  var EX = window.EXAMS || [];
  EX.forEach(ex=>{ex.builderSubject='sci6';});
  EX.forEach(ex=>ex.sections.forEach(section=>{
    section.title=section.title.replace(/اكتب|ضع المصطلح/g,m=>m==='اكتب'?'اختر':'اختر المصطلح');
    section.parts.forEach(part=>{
      if(part.instruction)part.instruction=part.instruction.replace(/اكتب/g,'اختر');
      part.items.forEach(it=>{
        const v=window.CHOICES[ex.id]?.[it.id];
        if(!v)return;
        if(v.prompt){it.originalText=it.text;it.text=v.prompt;}
        if(v.list){it.picks=v.list;delete it.table;}
        if(v.levels)it.levels=v.levels;
      });
    });
  }));
  var STORE = 'sci6-exams-v1';
  var CFG = window.CONFIG || {};
  var KEYS_OK = false, REV = null;
  function mergeKeys(K) {
    EX.forEach(function (ex) {
      ex.sections.forEach(function (s) { s.parts.forEach(function (p) { p.items.forEach(function (it) {
        var r = K[ex.id] && K[ex.id][it.id]; if (r) { it.k = r.k; it.pg = r.pg; }
      }); }); });
    });
    UC = {}; KEYS_OK = true;
  }

  /* ---------- فصول الكتاب ودروسه (من قائمة المحتويات) ---------- */
  var LES = [
    { id: '1-1', ch: 'الفصل الأول: الخلايا', ln: 'الدرس الأول: نظرية الخلية', a: 20, b: 31 },
    { id: '1-2', ch: 'الفصل الأول: الخلايا', ln: 'الدرس الثاني: الخلية النباتية والخلية الحيوانية', a: 32, b: 47 },
    { id: '2-1', ch: 'الفصل الثاني: الخلية والوراثة', ln: 'الدرس الأول: انقسام الخلايا', a: 48, b: 61 },
    { id: '2-2', ch: 'الفصل الثاني: الخلية والوراثة', ln: 'الدرس الثاني: الوراثة والصفات', a: 62, b: 75 },
    { id: '3-1', ch: 'الفصل الثالث: عمليات الحياة في النباتات والمخلوقات الحية الدقيقة', ln: 'الدرس الأول: عمليات الحياة في النباتات', a: 76, b: 91 },
    { id: '3-2', ch: 'الفصل الثالث: عمليات الحياة في النباتات والمخلوقات الحية الدقيقة', ln: 'الدرس الثاني: عمليات الحياة في المخلوقات الحية الدقيقة', a: 92, b: 105 },
    { id: '4-1', ch: 'الفصل الرابع: عمليات الحياة في الإنسان والحيوانات', ln: 'الدرس الأول: الهضم والإخراج والتنفس والدوران', a: 106, b: 119 },
    { id: '4-2', ch: 'الفصل الرابع: عمليات الحياة في الإنسان والحيوانات', ln: 'الدرس الثاني: الحركة والإحساس', a: 120, b: 133 },
    { id: '5-1', ch: 'الفصل الخامس: الأنظمة البيئية', ln: 'الدرس الأول: السلاسل والشبكات الغذائية وهرم الطاقة', a: 134, b: 145 },
    { id: '5-2', ch: 'الفصل الخامس: الأنظمة البيئية', ln: 'الدرس الثاني: مقارنة الأنظمة البيئية', a: 146, b: 163 },
    { id: '6-1', ch: 'الفصل السادس: موارد الأرض والحفاظ عليها', ln: 'الدرس الأول: التربة', a: 164, b: 175 },
    { id: '6-2', ch: 'الفصل السادس: موارد الأرض والحفاظ عليها', ln: 'الدرس الثاني: حماية الموارد', a: 176, b: 190 }
  ];
  var OUT = { id: 'out', ch: 'خارج المقرر', ln: 'أسئلة لا يوجد لها مصدر في الكتاب', a: 0, b: 0, none: true };
  var NA = { id: 'na', ch: 'غير محدد', ln: 'صفحة المصدر غير محددة', a: 0, b: 0, none: true };

  /* ---------- أدوات ---------- */
  var UC = {};
  var DIG = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/\d/g, function (d) { return DIG[d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function escBr(s) { return esc(s).replace(/\n/g, '<br>'); }
  function norm(s) {
    return String(s == null ? '' : s).replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[٠-٩]/g, function (d) { return String(DIG.indexOf(d)); }).replace(/[.،,؛:!؟?()\[\]\-–—_"'«»]/g, ' ').replace(/\s+/g, ' ').trim();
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
    var m = s.replace(/[٠-٩]/g, function (d) { return String(DIG.indexOf(d)); }).match(/\d+/);
    return m ? +m[0] : null;
  }
  function lessonOf(pg) {
    var p = firstPage(pg);
    if (p === 'out') return OUT;
    if (p == null) return NA;
    for (var i = 0; i < LES.length; i++) if (p >= LES[i].a && p <= LES[i].b) return LES[i];
    return NA;
  }
  function pgText(pg) { return pg == null ? '' : (/خارج/.test(String(pg)) ? 'خارج المقرر' : 'ص ' + ar(String(pg).replace(/\s*[-–]\s*/g, '–'))); }
  function lessonById(id) { for (var i = 0; i < LES.length; i++) if (LES[i].id === id) return LES[i]; return id === 'out' ? OUT : NA; }
  function examById(id) { for (var i = 0; i < EX.length; i++) if (EX[i].id === id) return EX[i]; return null; }
  function exNum(ex) { return ar(parseInt(ex.id, 10)) + (ex.label?' - '+ex.label:ex.school?' - نموذج من مدرسة ('+ex.school+')':''); }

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
    if(att.choice && it.picks)return a[it.id]===k.pick?1:0;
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

  function b64d(b) { var r = atob(b), u = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) u[i] = r.charCodeAt(i); return u; }
  /* رمز الإجابات: ما يرسله الطالب للمشرف (إجاباته فقط، بلا أي مفتاح) */
  function encodeAtt(att) {
    var a = {}; Object.keys(att.ans || {}).forEach(function (k) { if (String(att.ans[k]).trim()) a[k] = att.ans[k]; });
    var bytes = new TextEncoder().encode(JSON.stringify({ v: 1, link:token, choice:!!att.choice, n: att.name, e: att.exam, t: att.ts, a: a, h:att.aids })), bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function decodeAtt(code) {
    var o = JSON.parse(new TextDecoder().decode(b64d(String(code).replace(/\s+/g, ''))));
    if (!o || o.v !== 1 || !examById(o.e) || typeof o.a !== 'object') throw new Error('bad');
    var a = {}; Object.keys(o.a).slice(0, 400).forEach(function (k) { a[String(k).slice(0, 20)] = String(o.a[k]).slice(0, 2000); });
    return { name: String(o.n || '').slice(0, 60), exam: o.e, ts: String(o.t || ''), ans: a, link:o.link, choice:o.choice===true, aids:aidRecord(o.h,examById(o.e)), self: {}, man: {} };
  }
  function ansText(it, att) {
    var a = att.ans || {}, v = a[it.id] || '';
    if (it.type === 'mcq') { var o = it.options.filter(function (x) { return x.k === v; })[0]; return o ? o.k + ' - ' + o.t : '(بلا إجابة)'; }
    if (it.type === 'cells') return it.labels.map(function (l, i) { return (a[it.id + '.' + i] || '—'); }).join(' | ');
    if (it.type === 'match') return it.rows.map(function (r, i) { return ar(r.n) + '←' + (a[it.id + '.' + i] || '—'); }).join('  ');
    return v || '(بلا إجابة)';
  }
  function submitText(att, ex) {
    var t = 'إجابات الطالب: ' + att.name + '\nالنموذج ' + exNum(ex) + ' - العلوم السادس الابتدائي\n\n';
    t+=aidText(att);
    itemsOf(ex).forEach(function (it) { t += idLabel(it.id) + ') ' + String(it.text || '').replace(/\s+/g, ' ').slice(0, 70) + '\n   إجابة الطالب: ' + ansText(it, att) + '\n'; });
    if(scoped)t+='\nللتصحيح افتح رابط الاختبار والصق الرمز في قسم المراجعة.\n'+location.origin+location.pathname+location.search+'\n\n'+encodeAtt(att)+'\n';
    else t += '\n--- رمز الإجابات (للمشرف: الصقه في قسم «المشرف» ليظهر التصحيح) ---\n' + encodeAtt(att) + '\n';
    return t;
  }
  function resultText(att, ex, r) {
    var lv = level(r.pct), t = 'نتيجة الطالب: ' + att.name + ' - النموذج ' + exNum(ex) + '\nالنسبة: ' + ar(r.pct) + '٪ (' + lv.n + ') - صحيحة ' + ar(r.ok) + '، خاطئة ' + ar(r.bad) + '\n\nالأداء حسب الدروس:\n';
    t+=aidText(att);
    Object.keys(r.byL).forEach(function (k) { var L = r.byL[k]; if (L.n) t += '- ' + (L.les.none ? L.les.ch : L.les.ch.split(':')[0] + ' · ' + L.les.ln) + ': ' + ar(Math.round(L.ok / L.n * 100)) + '٪\n'; });
    var g = guidance(r.byL); t += '\nتوجيه المراجعة (من الأضعف):\n';
    if (!g.length) t += '- لا توجد دروس تحتاج مراجعة عاجلة.\n';
    g.forEach(function (x, i) { t += ar(i + 1) + '. ' + x.les.ch + ' - ' + x.les.ln + ' (ص ' + ar(x.les.a) + '–' + ar(x.les.b) + ')' + (x.pages.length ? ' - صفحات أخطائه: ' + x.pages.map(ar).join('، ') : '') + '\n'; });
    t += '\nالأسئلة التي أخطأ فيها:\n';
    itemsOf(ex).forEach(function (it) {
      var bad = units(ex).filter(function (u) { return u.item === it && r.g[u.uid] === 0; }).length; if (!bad) return;
      var k = it.k, right = att.choice&&it.picks?k.pick:it.type === 'mcq' ? (it.options.filter(function (o) { return o.k === k.a; })[0] || {}).t : it.type === 'match' ? it.rows.map(function (rw, i) { return ar(rw.n) + '←' + k.a[i]; }).join('  ') : it.type === 'cells' ? k.a.join(' | ') : k.a;
      t += '\n' + idLabel(it.id) + ') ' + String(it.text || '').replace(/\s+/g, ' ').slice(0, 90) + '\n   إجابته: ' + ansText(it, att) + '\n   الصحيحة: ' + (it.type === 'mcq' ? k.a + ' - ' : '') + right + (k.ex && typeof k.ex === 'string' ? '\n   الشرح: ' + k.ex : '') + (it.pg ? '\n   المصدر: ' + pgText(Array.isArray(it.pg) ? it.pg.join('، ') : it.pg) : '') + '\n';
    });
    return t;
  }

  function donut(pct) {
    var cc = level(pct).c === 'h' ? 'var(--ok)' : level(pct).c === 'm' ? '#d99a1a' : 'var(--bad)';
    var R = 54, C = 2 * Math.PI * R, off = C * (1 - pct / 100);
    return '<svg class="donut" viewBox="0 0 128 128" role="img" aria-label="' + ar(pct) + ' بالمئة"><circle cx="64" cy="64" r="' + R + '" fill="none" stroke="var(--line)" stroke-width="12"/><circle cx="64" cy="64" r="' + R + '" fill="none" stroke="' + cc + '" stroke-width="12" stroke-linecap="round" stroke-dasharray="' + C + '" stroke-dashoffset="' + off + '" transform="rotate(-90 64 64)"/><text x="64" y="72" text-anchor="middle" font-size="30" font-weight="800" fill="currentColor">' + ar(pct) + '٪</text></svg>';
  }
  function shareResult(att, ex, r) { return { v: 2, n: String(att.name || '').slice(0, 60), m: ex.id, pct: r.pct, ok: r.ok, bad: r.bad, tot: r.tot }; }
  function b64u(s) { try { return btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); } catch (e) { return ''; } }
  function unb64u(s) { s = String(s).replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return decodeURIComponent(escape(atob(s))); }
  function encodeShare(att, ex, r) { return b64u(JSON.stringify(shareResult(att, ex, r))); }
  function reportShareObj(name, d) { return { v: 3, n: String(name || '').slice(0, 60), pct: d.pct, ok: d.ok, bad: d.tot - d.ok, tot: d.tot, models: d.rows.length }; }
  function encodeReportShare(name, d) { return b64u(JSON.stringify(reportShareObj(name, d))); }
  function decodeShare(c) { var o = JSON.parse(unb64u(c)); if (!o || (o.v !== 2 && o.v !== 3)) throw new Error('bad'); if (o.v === 2 && !examById(o.m)) throw new Error('bad'); return o; }
  function shortResultText(att, ex, r) { var lv = level(r.pct); return 'نتيجة ' + att.name + ' - النموذج ' + exNum(ex) + '\n' + ar(r.pct) + '٪ (' + lv.n + ') — صحيحة ' + ar(r.ok) + ' • خاطئة ' + ar(r.bad) + ' من ' + ar(r.tot) + '\n\nمن موقع نماذج الاختبارات: ' + location.origin + location.pathname; }
  function shortReportText(name, d) { var lv = level(d.pct); return 'تقرير ' + name + '\nالنماذج المحلولة: ' + ar(d.rows.length) + '\nالنسبة العامة: ' + ar(d.pct) + '٪ (' + lv.n + ') — صحيحة ' + ar(d.ok) + ' • خاطئة ' + ar(d.tot - d.ok) + '\n\nمن موقع نماذج الاختبارات: ' + location.origin + location.pathname; }
  function timerRemain(c) { return Math.max(0, (c.limit || 0) - (Date.now() - (c.t0 || 0))); }
  function timerText(ms) { var s = Math.max(0, Math.ceil(ms / 1000)), m = Math.floor(s / 60), r = s % 60; return ar(m) + ':' + ('0' + r).slice(-2); }
  function syncTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
    var c = S.cur, el = c && c.limit ? $('#timer') : null;
    if (!el) { var w = $('#timerWrap'); if (w) w.remove(); return; }
    function tick() {
      if (!S.cur || S.cur !== c) { if (timerId) { clearInterval(timerId); timerId = null; } return; }
      var e = $('#timer'); if (!e) { if (timerId) { clearInterval(timerId); timerId = null; } return; }
      var ms = timerRemain(c); e.textContent = timerText(ms);
      var w = $('#timerWrap'); if (w) w.className = 'timer' + (ms < 60000 ? ' danger' : ms < 300000 ? ' warn' : '');
      if (ms <= 0) { if (timerId) { clearInterval(timerId); timerId = null; } finish(true); }
    }
    tick(); timerId = setInterval(tick, 1000);
  }
  /* ---------- الحالة ---------- */
  var S = { tab: 'questions', name: '', cur: null, resId: null, rf: 'bad', aex: '01', alf: 'all', rn: '', timerMin: 0 };
  var ATT = [];
  var timerId = null, sharedResult = null;
  try { ATT = JSON.parse(localStorage.getItem(STORE) || '[]') || []; S.name = localStorage.getItem(STORE + '-name') || ''; S.timerMin = Math.max(0, parseInt(localStorage.getItem(STORE + '-timer') || '0', 10) || 0); } catch (e) { ATT = []; }
  function persist() { if(invited)return;
    try { localStorage.setItem(STORE, JSON.stringify(ATT)); localStorage.setItem(STORE + '-name', S.name || ''); } catch (e) { /* التخزين غير متاح */ }
    snap();
  }
  function dropDraft(){if(invited)return;try{localStorage.removeItem(STORE+'-draft')}catch(e){}}
  function snap() { if(!invited&&S.cur)try{localStorage.setItem(STORE+'-draft',JSON.stringify(S.cur));}catch(e){if(!$('#draft-warning'))$('#app')?.insertAdjacentHTML('afterbegin','<p class="note" id="draft-warning">تعذر حفظ مسودة الحل على هذا الجهاز.</p>');} try { if (window.claude && window.claude.hot) window.claude.hot.snapshot(function () { return { S: S, ATT: ATT }; }); } catch (e) { /* لا شيء */ } }
  function attFor(name, id) { for (var i = 0; i < ATT.length; i++) if (ATT[i].name === name && ATT[i].exam === id) return ATT[i]; return null; }
  function names() { var n = []; ATT.forEach(function (a) { if (n.indexOf(a.name) < 0) n.push(a.name); }); return n; }

  /* ---------- عرض السؤال ---------- */
  function imgTag(ex, name) { return name ? '<img class="fig" alt="شكل السؤال" src="img/e' + esc(ex.id) + '/' + esc(name) + '">' : ''; }
  function tableTag(t) {
    if (!t) return '';
    return '<table class="t"><tr>' + t.head.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr>' +
      t.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
  }
  function head(ex, it, extra) {
    return '<div class="qt"><span class="qn">' + idLabel(it.id) + '</span>' + (extra || '') + escBr(it.text || '') + '</div>' + imgTag(ex, it.image) + tableTag(it.table) +
      (it.text2 ? '<div class="qt" style="margin-top:6px">' + escBr(it.text2) + '</div>' : '');
  }
  function matchChoices(it) {
    return '<table class="t"><tr><th style="width:52px">الحرف</th><th>' + esc(it.col2Title) + '</th></tr>' +
      it.choices.map(function (c) { return '<tr><td><b>' + esc(c.k) + '</b></td><td>' + esc(c.t) + '</td></tr>'; }).join('') + '</table>';
  }
  const kit=window.SCI_HELP, aidNames={hint:'تلميح',drop:'حذف خيار',explain:'شرح'};

  function aidData(ex,it){return kit.questions[ex.id][it.id]}
  function aidRecord(o,ex){
    if(!o||typeof o!=='object')return null;
    if(o.off===true)return {off:true};
    const rec={};
    for(const k of Object.keys(aidNames)){
      if(itemsOf(ex).some(i=>i.id===o[k]&&(k!=='drop'||i.type==='mcq'||i.picks)))rec[k]=o[k];
    }
    return rec;
  }
  function aidSummary(a){
    const ex=examById(a.exam),log=aidRecord(a.aids,ex);
    if(!log)return '';
    if(log.off)return 'المساعدات معطّلة في هذا الاختبار';
    if(a.aidByItem&&!log.off){const counts={hint:0,drop:0,explain:0};Object.values(a.aidByItem).forEach(v=>Object.keys(counts).forEach(k=>{if(v[k])counts[k]++}));return 'المساعدات المستخدمة: '+Object.keys(counts).map(k=>aidNames[k]+' '+ar(counts[k])).join(' • ');}
    const used=Object.keys(log),badge=used.length===3?'🏅 وسام المثابرة':'⭐'.repeat(3-used.length);
    return badge+'  •  المساعدات المستخدمة '+ar(used.length)+' من ٣'+used.map(k=>'\n'+aidNames[k]+' — السؤال '+idLabel(log[k])).join('');
  }
  function aidBox(a){
    const label=aidSummary(a);
    return label?'<section class="card aidResult">'+escBr(label)+'</section>':'';
  }
  function aidText(a){let t=aidSummary(a);return t?'\n'+t+'\n\n':''}
  function aideFor(c,id){return (c.aidByItem||{})[id]||{}}
  function cutValue(c,id){return aideFor(c,id).drop||(c.aids&&c.aids.drop===id)}
  function optionCount(it){return (it.options||it.picks||[]).length;}
  function toolPanel(ex,it){
    const c=S.cur,log=aideFor(c,it.id),rec=aidData(ex,it),topic=kit.topics[rec[0]];
    const controls=helpOn?Object.keys(aidNames).filter(k=>k!=='drop'||optionCount(it)>2).map(k=>{
      const icon={hint:'💡',drop:'✂️',explain:'📖'}[k];
      return '<button type="button" class="aidBtn" data-help="'+k+'" data-item="'+esc(it.id)+'" '+(log[k]||invited&&c.aids[k]?'disabled':'')+'>'+icon+' '+aidNames[k]+'</button>';
    }).join(''):'';
    return '<div class="aidLine exam-aids">'+controls+'<button class="aidBtn" type="button" data-shared-board="'+esc(it.id)+'">🖊 سبورة</button></div><div class="aidReply" role="status">'+
      (log.hint||c.aids.hint===it.id?'<p><b>تلميح</b> · '+esc(topic[0])+'</p>':'')+
      (log.drop||c.aids.drop===it.id?'<p>حُذف خيار واحد. اختر إجابتك من الخيارات المتبقية.</p>':'')+
      (log.explain||c.aids.explain===it.id?'<p><b>شرح</b> · '+esc(topic[1])+'</p>':'')+'</div>';
  }
  function helpCount(){return invited?'المساعدات المتبقية '+ar(Math.max(0,3-Object.keys(S.cur.aids).length))+' من ٣':'التلميح والشرح وحذف خيار متاحة لكل سؤال'}
  document.addEventListener('click',function(e){
    const board=e.target.closest('[data-shared-board]'),c=S.cur;if(board&&c){const it=itemsOf(examById(c.id)).find(i=>i.id===board.dataset.sharedBoard);if(it)ExamInk.openBoard(it.id,{key:invited?null:STORE+'-board-'+c.name+'-'+c.id+'-'+it.id,title:it.text});return;}
    const b=e.target.closest('[data-help]'),cur=S.cur;
    if(!b||!cur||!helpOn||b.disabled)return;
    const k=b.dataset.help,ex=examById(cur.id),it=itemsOf(ex).find(i=>i.id===b.dataset.item);
    if(!it||!Object.hasOwn(aidNames,k)||invited&&cur.aids[k])return;
    cur.aidByItem=cur.aidByItem||{};const log=cur.aidByItem[it.id]||={};if(log[k])return;
    const drop=aidData(ex,it)[1],box=document.getElementById('q-'+it.id);
    if(k==='drop'){if(!drop||optionCount(it)<=2)return;if(cur.ans[it.id]===drop)delete cur.ans[it.id];}
    log[k]=true;if(!cur.aids[k])cur.aids[k]=it.id;box.outerHTML=renderItemForm(ex,it,cur.ans);
    if(invited)document.querySelectorAll('[data-help="'+k+'"]').forEach(btn=>btn.disabled=true);
    if($('#helpLeft'))$('#helpLeft').textContent=helpCount();updateProg();snap();
    const reply=document.getElementById('q-'+it.id).querySelector('.aidReply');reply.tabIndex=-1;reply.focus({preventScroll:true});reply.scrollIntoView({block:'nearest'});
  });
  function renderItemForm(ex, it, ans) {
    var h = '<div class="q" id="q-' + esc(it.id) + '"'+(window.ExamInk?ExamInk.attrs(S.cur,it,snap,{lang:'ar'}):'')+'>' + head(ex, it);
    var v = ans[it.id] || '';
    if (it.type === 'mcq') {
      h += it.options.filter(o=>!helpOn||!cutValue(S.cur,it.id)||o.k!==aidData(ex,it)[1]).map(function (o) {
        return '<label class="opt"><input type="radio" name="r-' + esc(it.id) + '" data-id="' + esc(it.id) + '" value="' + esc(o.k) + '"' + (v === o.k ? ' checked' : '') + '><span class="k">' + esc(o.k) + '</span><span>' + esc(o.t) + '</span></label>';
      }).join('');
    } else if (it.type === 'tf') {
      h += '<div class="row">' + ['صح', 'خطأ'].map(function (o) {
        return '<label class="opt" style="min-width:120px"><input type="radio" name="r-' + esc(it.id) + '" data-id="' + esc(it.id) + '" value="' + o + '"' + (v === o ? ' checked' : '') + '><span class="k">' + o + '</span></label>';
      }).join('') + '</div>';
    } else if(it.picks){
      h+=it.picks.map((value,n)=>{
        if(helpOn&&cutValue(S.cur,it.id)&&value===aidData(ex,it)[1])return '';
        return '<label class="opt"><input type="radio" name="r-'+esc(it.id)+'" data-id="'+esc(it.id)+'" value="'+esc(value)+'"'+(v===value?' checked':'')+'><span class="k">'+['أ','ب','ج'][n]+'</span><span>'+esc(value)+'</span></label>';
      }).join('');
    } else if(it.levels){
      h+='<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px">'+it.labels.map((l,n)=>{
        const key=it.id+'.'+n;
        return '<label>المرتبة '+esc(l)+'<select style="width:100%" data-id="'+esc(key)+'"><option value="">اختر</option>'+it.levels.map(x=>'<option'+(ans[key]===x?' selected':'')+'>'+x+'</option>').join('')+'</select></label>';
      }).join('')+'</div>';
    } else if (it.type === 'match') {
      h += matchChoices(it) + '<table class="t"><tr><th style="width:40px">#</th><th>' + esc(it.col1Title) + '</th><th style="width:130px">الإجابة</th></tr>' +
        it.rows.map(function (r, i) {
          var cur = ans[it.id + '.' + i] || '';
          return '<tr><td>' + ar(r.n) + '</td><td>' + esc(r.t) + '</td><td><select data-id="' + esc(it.id + '.' + i) + '" aria-label="إجابة البند ' + ar(r.n) + '"><option value="">—</option>' +
            it.choices.map(function (c) { return '<option value="' + esc(c.k) + '"' + (cur === c.k ? ' selected' : '') + '>' + esc(c.k) + '</option>'; }).join('') +
            '<option value="لا يوجد"' + (cur === 'لا يوجد' ? ' selected' : '') + '>لا يوجد</option></select></td></tr>';
        }).join('') + '</table>';
    }
    return h + toolPanel(ex,it) + '</div>';
  }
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
    return '<div class="src">المصدر: ' + (t ? esc(t) + ' من ' : '') + (les.none ? esc(les.ch) : 'كتاب العلوم - ' + esc(les.ln)) + '</div>';
  }
  function offBadge(it) { return it.k.off ? '' : '<div class="note">إجابة مقترحة غير مأخوذة من مفتاح مرفق - راجعها المعلم</div>'; }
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
    } else if(it.picks&&(!att||att.choice)){
      if(att)h+='<div class="mine">إجابتك '+esc(mine||'لم تجب')+'</div>';
      h+='<div class="ans">الإجابة الصحيحة '+esc(k.pick)+'</div>';
      if(k.ex)h+='<div class="why">'+esc(k.ex)+'</div>';
    } else if (it.type === 'fill') {
      if (att && r.g[it.id] === 0) h += '<div class="mine">إجابتك: ' + esc(mine || 'لم تجب') + '</div>';
      if (att && r.g[it.id] === 1 && att.man && att.man[it.id]) h += '<div class="note">احتُسبت صحيحة بتقديرك.</div>';
      h += '<div class="ans">الإجابة الصحيحة: ' + esc(k.a) + '</div>';
      if (k.ex) h += '<div class="why">' + esc(k.ex) + '</div>';
      if (!invited && att && mine && r.g[it.id] === 0) h += '<button class="btn alt sm" data-act="man" data-u="' + esc(it.id) + '">إجابتي صحيحة بمعناها، احسبها لي</button>';
      if (!invited && att && att.man && att.man[it.id]) h += ' <button class="btn alt sm" data-act="man" data-u="' + esc(it.id) + '">إلغاء الاحتساب</button>';
    } else if (it.type === 'text') {
      if (att) h += '<div class="mine" style="background:var(--card);border-color:var(--line)">إجابتك: ' + (mine ? escBr(mine) : '<span class="muted">لم تكتب شيئاً</span>') + '</div>';
      h += '<div class="ans">الإجابة النموذجية: ' + escBr(k.a) + '</div>';
      if (k.note) h += '<div class="note">' + esc(k.note) + '</div>';
      if (k.ex) h += '<div class="why">' + esc(k.ex) + '</div>';
      if (att && !invited) {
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
  var recipient='';
  function directLink(id){return location.origin+location.pathname+(id?'?model='+id:'');}
  function files(id){
    if(!id)return '<a class="btn alt sm" href="'+esc(directLink(''))+'">رابط جميع النماذج</a>';
    return '<div class="row"><button class="btn alt sm" data-file-model="'+esc(id)+'">تحميل وطباعة</button><button class="btn alt sm" data-link-model="'+esc(id)+'">نسخ رابط النموذج</button></div>';
  }
  document.addEventListener('click',async e=>{
    const link=e.target.closest('[data-link-model]'),file=e.target.closest('[data-file-model]');if(link){const url=directLink(link.dataset.linkModel);try{await navigator.clipboard.writeText(url);link.textContent='تم النسخ';}catch{prompt('انسخ رابط النموذج',url)}return;}
    if(!file)return;const ex=examById(file.dataset.fileModel);if(!ex)return;const d=document.createElement('dialog');d.className='sci-files';d.dir='rtl';d.innerHTML='<form method="dialog"><button class="btn alt">إغلاق</button></form><h2>العلوم – النموذج '+exNum(ex)+'</h2><label>رابط النموذج<input type="text" dir="ltr" readonly value="'+esc(directLink(ex.id))+'"></label><select id="science-edition"><option value="q">الأسئلة</option><option value="a">الإجابات والشرح</option></select><div class="row"><button class="btn" data-sci-export="print">طباعة أو حفظ PDF</button><button class="btn alt" data-sci-export="word">تنزيل Word</button></div><div role="status" id="science-export-status"></div>';document.body.append(d);d.onclose=()=>d.remove();d.showModal();
    d.addEventListener('click',async ev=>{const b=ev.target.closest('[data-sci-export]');if(!b)return;const mode=d.querySelector('#science-edition').value,st=d.querySelector('#science-export-status');b.disabled=true;st.textContent='جارٍ إعداد الملف…';try{if(mode==='a')await getAnswers(ex.id);const root=document.createElement('section');root.id='paperReport';root.dir='rtl';root.innerHTML='<h1>علوم الصف السادس – النموذج '+exNum(ex)+'</h1><p>الفصل الدراسي الأول ١٤٤٨هـ · إعداد وتجميع الطالب محمد عبدالله أحمد الوشيل</p><p>الاسم ...................................................................</p>';
        for(const sec of ex.sections){root.insertAdjacentHTML('beforeend','<h2>'+esc(sec.title)+'</h2>');for(const part of sec.parts){if(part.instruction)root.insertAdjacentHTML('beforeend','<p>'+esc(part.instruction)+'</p>');root.insertAdjacentHTML('beforeend',imgTag(ex,part.image));for(const it of part.items){let extra=it.options?it.options.map(o=>'<p>'+esc(o.k)+' – '+esc(o.t)+'</p>').join(''):it.type==='tf'?'<p>صح ( )　خطأ ( )</p>':it.picks?it.picks.map(o=>'<p>'+esc(o)+'</p>').join(''):it.type==='match'?matchChoices(it):'<p>................................................................................</p>';root.insertAdjacentHTML('beforeend',mode==='a'?reviewItem(ex,it,null,null):'<article>'+head(ex,it)+extra+'</article>')}}}
        if(b.dataset.sciExport==='word'){await window.ExamWord.export(root,'science6-'+ex.id+'-'+mode+'.docx');st.textContent='تم تجهيز Word';}
        else{d.close();document.body.appendChild(root);await Promise.all([...root.querySelectorAll('img')].map(im=>im.decode().catch(()=>{})));window.addEventListener('afterprint',()=>root.remove(),{once:true});window.print();}
      }catch(err){st.textContent='تعذّر تجهيز الملف. تحقق من الاتصال وأعد المحاولة.';}finally{b.disabled=false;}
    });
  });
  function printable(t){
    return '<button class="btn alt sm" type="button" data-sheet>طباعة التقرير أو حفظه PDF</button><div hidden>'+esc(t)+'</div>';
  }
  function personal(att,ex,r){
    return printable(resultText(att,ex,r)+'\n\nجميع إجابات الطالب\n'+itemsOf(ex).map(it=>idLabel(it.id)+' — '+ansText(it,att)).join('\n'));
  }
  document.addEventListener('click',function(ev){
    if(!ev.target.matches('[data-sheet]'))return;
    const el=document.createElement('section');
    el.id='paperReport';el.dir='rtl';el.textContent=ev.target.nextElementSibling.textContent;
    document.body.appendChild(el);window.print();el.remove();
  });
  function cloudCard() { return '<div class="card"><h3>☁️ الحفظ السحابي والنسخ الاحتياطي</h3><div id="cloud-root"></div></div>'; }
  function homeView() {
    var h = '<h2>قسم الأسئلة</h2><div class="card"><label for="nm"><b>اسم الطالب</b></label><input type="text" id="nm" value="' + esc(S.name) + '" placeholder="اكتب اسمك هنا" autocomplete="name"><div class="muted">يُحفظ الحل والمسودة على هذا الجهاز، ويمكن استئنافها بعد إعادة فتح الصفحة.</div><label for="timer"><b>مدة الاختبار (دقائق — اختياري)</b></label><input type="number" id="timer" class="timer-field" min="0" max="180" value="' + (S.timerMin || '') + '" placeholder="بدون مؤقت"><div class="muted">اتركه فارغًا أو ٠ لبدون مؤقت. عند انتهاء الوقت يُنهى الحل تلقائيًا ويُحفظ.</div><label for="recipient"><b>بريد ولي الأمر أو المعلم (اختياري)</b></label><input style="width:100%;padding:10px" type="email" dir="ltr" id="recipient" autocomplete="off" value="' + esc(recipient) + '" placeholder="name@example.com"><div class="muted">يبقى البريد حتى تحديث الصفحة. راجع العنوان قبل إرسال الحل.</div><div id="nmerr" class="note" hidden>اكتب اسم الطالب أولاً ثم اختر النموذج.</div></div>';
    if(invited)h='<section class="card"><label for="nm">اسم الطالب أو رمزه</label><input type="text" maxlength="50" id="nm" value="'+esc(S.name)+'" '+(profile.name?'readonly':'')+'><p id="nmerr" hidden>اكتب اسمك أولًا</p></section>';
    h=banner()+h;
    const model=!invited&&EX.find(e=>e.id===params.get('model'));
    if(!invited)h+='<div class="row" style="margin-bottom:14px">'+files('')+(model?'<a href="./">عرض كل النماذج</a>':'')+'</div>';
    h += '<div class="grid">'  + (model?[model]:EX).map(function (ex) {
      var us = units(ex).length, att = S.name ? attFor(S.name, ex.id) : null, rs = att && ready(ex.id) ? result(ex, att) : null;
      return '<div class="card exc"><div class="nm">النموذج ' + exNum(ex) + (ex.official ? '<span class="chip ok">مفتاح مرفق</span>' : '<span class="chip warn">إجابات مقترحة</span>') + '</div>' +
        '<div class="muted">' + ar(us) + ' بنداً للتصحيح</div>' +
        (att && !ready(ex.id) ? '<div style="margin:6px 0"><span class="chip ok">تم الإنهاء</span></div>' : '') + (rs ? '<div style="margin:6px 0"><span class="chip ' + (rs.pct >= 80 ? 'ok' : rs.pct >= 50 ? 'warn' : 'bad') + '">آخر نتيجة ' + ar(rs.pct) + '٪</span></div>' : '<div style="height:12px"></div>') +
        '<div class="row"><button class="btn sm" data-act="start" data-ex="' + ex.id + '">' + (rs ? 'أعد الحل' : 'ابدأ الحل') + '</button>' +
        (att ? '<button class="btn alt sm" data-act="viewres" data-ex="' + ex.id + '">' + 'عرض الحل والتصحيح' + '</button>' : '') + '</div>'+(invited?'':'<div style="margin-top:10px">'+files(ex.id)+'</div>')+'</div>';
    }).join('') + '</div>';
    return h + (invited?'': '<div class="card builder-entry"><h3>اختبارات ذكية</h3><div class="row"><button class="btn" data-exam-builder="builder">إنشاء اختبار مخصص</button><button class="btn alt" data-exam-builder="errors">اختبار من أخطاء الطالب</button></div></div>' + cloudCard());
  }
  function examView() {
    var c = S.cur, ex = examById(c.id), tot = units(ex).length;
    var h = '<div class="row" style="justify-content:space-between"><h2>النموذج ' + exNum(ex) + ' - ' + esc(S.name) + '</h2>' + (c.limit ? '<span id="timerWrap" class="timer">⏱️ <span id="timer">--:--</span></span>' : '') + '<button class="btn alt sm" data-act="home">رجوع للنماذج</button></div>';
    h+='<div class="aidIntro">'+(helpOn?'اختر إجابتك بالضغط عليها. في التدريب الحر: تلميح وشرح وحذف خيار لكل سؤال. في رابط الاختبار المخصص تُحترم إعدادات المشرف. لا تُخصم درجات.':'المساعدات غير متاحة لهذا النموذج.')+'</div>';
    h += '<div class="prog">'+(helpOn?'<div id="helpLeft" role="status">'+helpCount()+'</div>':'')+'<div class="row" style="justify-content:space-between"><span>أجبت عن <b id="pc">' + ar(answeredCount(ex, c.ans)) + '</b> من ' + ar(tot) + '</span></div><div class="bar"><i id="pb" style="width:' + Math.round(answeredCount(ex, c.ans) / tot * 100) + '%"></i></div></div>';
    ex.sections.forEach(function (s) {
      h += '<div class="sec">' + esc(s.title) + '</div>';
      s.parts.forEach(function (p) {
        if (p.label) h += '<div class="part">(' + esc(p.label) + ')' + (p.instruction ? ' ' + esc(p.instruction) : '') + '</div>';
        else if (p.instruction) h += '<div class="part">' + esc(p.instruction) + '</div>';
        h += imgTag(ex, p.image);
        p.items.forEach(function (it) { h += renderItemForm(ex, it, c.ans); });
      });
    });
    h += '<div id="fin" class="card"><button class="btn" data-act="finish">إنهاء الحل</button></div>';
    return h;
  }
  function curAtt() { return S.tab === 'supervisor' ? (REV ? REV.att : null) : attFor(S.name, S.resId); }
  function sendPanel(kind) {
    return '<div class="card"><h3>' + (kind === 'submit' ? 'إرسال إجاباتي إلى المشرف' : 'إرسال النتيجة والتصحيح بالبريد') + '</h3>' +
      '<label for="mailto">البريد الإلكتروني للمستلم</label><input type="text" inputmode="email" dir="ltr" id="mailto" '+(manual?'readonly':'')+' value="' + esc(recipient) + '" placeholder="name@example.com" autocomplete="off">' +
      '<div class="muted">يفتح زر الإرسال تطبيق البريد. تأكد من وجود رمز الإجابات في نهاية الحل ثم أكّد الإرسال هناك.</div>' +
      '<div class="row" style="margin-top:8px"><button class="btn" data-act="mail" data-kind="' + kind + '">إرسال</button></div><div id="mst" role="status"></div></div>';
  }
  function resultView() {
    var att = curAtt(), ex = att && examById(att.exam);
    if (!att) { S.view = null; return homeView(); }
    var r = result(ex, att), lv = level(r.pct);
    var h = '<div class="row" style="justify-content:space-between"><h2>نتيجة ' + esc(att.name) + ' - النموذج ' + exNum(ex) + '</h2><button class="btn alt sm" data-act="home">' + (S.tab === 'supervisor' ? 'رمز آخر' : 'رجوع للنماذج') + '</button></div>';
    h += '<div class="card hero"><div class="mastery-donut" style="justify-content:center"><div class="ring">' + donut(r.pct) + '</div><div class="meta"><div class="lvl" style="color:var(--' + (lv.c === 'h' ? 'ok' : lv.c === 'm' ? 'warn' : 'bad') + ')">' + lv.n + '</div><div>' + esc(lv.t) + '</div></div></div>' +
      '<div class="stats"><span class="stat">صحيحة: ' + ar(r.ok) + '</span><span class="stat">خاطئة: ' + ar(r.bad) + '</span>' + (r.pend ? '<span class="stat">بانتظار تقييمك: ' + ar(r.pend) + '</span>' : '') + '</div>' +
      '<div class="share-row"><button class="btn alt sm" data-act="share-copy">📋 نسخ ملخص النتيجة</button><button class="btn alt sm" data-act="share-nav">📤 مشاركة</button><button class="btn alt sm" data-act="share-link">🔗 نسخ رابط النتيجة</button></div>' +
      (r.pend ? '<div class="note">' + ar(r.pend) + ' بنداً مقالياً لم يُحسب بعد. قيّم إجابتك بنفسك في قسم «أسئلتك» أدناه لتكتمل النتيجة.</div>' : '') + '</div>';
    h += personal(att,ex,r)+aidBox(att)+lessonsBlock(r.byL, true);
    h += '<h2>أسئلتك</h2><div class="tabs"><button data-act="rf" data-v="bad" aria-pressed="' + (S.rf === 'bad') + '">الأخطاء وما ينتظر التقييم</button><button data-act="rf" data-v="all" aria-pressed="' + (S.rf === 'all') + '">كل الأسئلة</button></div>';
    var n = 0;
    itemsOf(ex).forEach(function (it) {
      var gs = units(ex).filter(function (u) { return u.item === it; }).map(function (u) { return r.g[u.uid]; });
      var show = S.rf === 'all' || gs.indexOf(0) >= 0 || gs.indexOf(null) >= 0;
      if (show) { n++; h += reviewItem(ex, it, att, r); }
    });
    if (!n) h += '<div class="card empty">ما شاء الله! لا توجد أخطاء في هذا النموذج.</div>';
    h += sendPanel('result');
    return h + (invited?'':'<div class="card"><h3>🎯 بنك أخطائك</h3><div class="muted">أعد حل الأسئلة التي أخطأت فيها فقط حتى تتقنها.</div><div class="row" style="margin-top:8px"><button class="btn" data-exam-builder="errors">أعد حل أخطائي الآن</button></div></div>');
  }
  function sentView() {
    var att = attFor(S.name, S.resId), ex = examById(S.resId); if (!att) return homeView();
    return '<div class="row" style="justify-content:space-between"><h2>انتهيت من النموذج ' + exNum(ex) + '</h2><button class="btn alt sm" data-act="home">رجوع للنماذج</button></div>' +
      '<div class="card hero"><div class="lvl" style="color:var(--ok)">أحسنت يا ' + esc(att.name) + '!</div><div>أنهيت النموذج. يمكنك إرسال إجاباتك إلى ولي الأمر أو المعلم.</div></div>' +
      aidBox(att)+accessBox(true)+sendPanel('submit') + '<div class="card"><h3>رمز الإجابات</h3><div class="muted">إن لم يصل البريد، انسخ هذا الرمز وأرسله بأي وسيلة، فهو كل ما يحتاجه المشرف للتصحيح.</div><textarea readonly id="codebox" dir="ltr" style="font-size:13px">' + esc(encodeAtt(att)) + '</textarea><div class="row" style="margin-top:6px"><button class="btn alt sm" data-act="copycode">نسخ الرمز</button></div><div id="cmsg" class="muted" role="status"></div></div>';
  }
  function teacherDashboard() {
    var ns = names();
    if (!ns.length) return '<div class="card empty">لا توجد نتائج محفوظة على هذا الجهاز بعد. استورد «رمز إجابات» من طالب ليظهر هنا، أو حلّ نموذجًا على هذا الجهاز.</div>';
    var h = '<div class="card"><h3>الطلاب على هذا الجهاز</h3>';
    ns.forEach(function (n) {
      var d = reportData(n), lv = level(d.pct), weak = guidance(d.byL).slice(0, 2);
      h += '<div class="lrow" style="grid-template-columns:1fr 92px"><div class="nm">' + esc(n) + ' <span class="chip ' + (d.pct >= 80 ? 'ok' : d.pct >= 50 ? 'warn' : 'bad') + '">' + ar(d.pct) + '٪</span><div class="muted">نماذج: ' + ar(d.rows.length) + (weak.length ? ' · الأضعف: ' + weak.map(function (x) { return esc(x.les.ln); }).join('، ') : '') + '</div></div><button class="btn alt sm" data-teacher-view="' + esc(n) + '">عرض التقرير</button></div>';
    });
    return h + '</div>';
  }
  function teacherImportCard() {
    return '<div class="card"><h3>استيراد نتيجة طالب (رمز الإجابات)</h3><div class="muted">الصق «رمز الإجابات» الذي أرسله الطالب ليُضاف إلى لوحة المعلم وإلى تقرير الطالب على هذا الجهاز.</div><textarea id="teach-code" dir="ltr" placeholder="الصق الرمز هنا"></textarea><div class="row" style="margin-top:8px"><button class="btn" data-act="teach-import">استيراد</button></div><div id="teach-msg" class="muted" role="status"></div></div>';
  }
  function supervisorView() {
    if(S.view==='review'&&REV){const wait=loading([REV.att.exam]);if(wait)return wait;}
    if (S.view === 'review' && REV) return resultView();
    const wait = loading(ATT.map(function (a) { return a.exam; })); if (wait) return wait;
    return '<h2>المشرف / لوحة المعلم</h2>' + teacherDashboard() + teacherImportCard() +
      '<div class="card"><h3>إنشاء اختبار مخصص أو علاجي</h3><div class="row"><button class="btn" data-exam-builder="builder">اختيار الفصل والدروس والصفحات</button><button class="btn alt" data-exam-builder="errors">اختبار من أخطاء الطالب</button></div></div><div class="card"><b>تصحيح إجابات طالب</b><div class="muted">الصق «رمز الإجابات» الذي أرسله الطالب (من البريد أو الرسالة) ليظهر التصحيح والشرح والتوجيه، ويمكنك إرساله للطالب أو لولي أمره.</div><textarea id="codein" dir="ltr" placeholder="الصق الرمز هنا"></textarea><div class="row" style="margin-top:8px"><button class="btn" data-act="review">عرض التصحيح</button></div><div id="rvmsg" class="note" role="status" hidden></div></div>' +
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
    var ex = examById(S.aex) || EX[0];
    const wait=loading([ex.id]);if(wait)return wait;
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
      if (body) h += '<div class="sec">' + esc(s.title) + '</div>' + body;
    });
    if (!n) h += '<div class="card empty">لا توجد أسئلة في هذا النموذج لهذا الدرس.</div>';
    return h;
  }
  function reportData(name) {
    var byL = {}, rows = [], tot = 0, ok = 0;
    EX.forEach(function (ex) {
      var a = attFor(name, ex.id); if (!a) return;
      var r = result(ex, a); rows.push({ ex: ex, r: r, att:a, ts: a.ts });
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
    d.rows.forEach(function (x) { t += '- النموذج ' + exNum(x.ex) + ': ' + ar(x.r.pct) + '٪\n'+aidText(x.att); });
    t += '\nالدروس التي تحتاج مراجعة (من الأضعف):\n';
    var g = guidance(d.byL);
    if (!g.length) t += '- لا يوجد\n';
    g.forEach(function (x, i) { t += ar(i + 1) + '. ' + x.les.ch + ' - ' + x.les.ln + ' (' + ar(x.p) + '٪) ص ' + ar(x.les.a) + '–' + ar(x.les.b) + '\n'; });
    return t;
  }
  function reportView() {
    const wait=loading(ATT.map(a=>a.exam));if(wait)return wait;
    var ns = names(); if (!S.rn || ns.indexOf(S.rn) < 0) S.rn = (S.name && ns.indexOf(S.name) >= 0) ? S.name : (ns[0] || '');
    var h = '<h2>تقرير الطالب</h2>';
    if (!ns.length) return h + '<div class="card empty">لا توجد نتائج بعد. حُلّ نموذجاً من قسم «الأسئلة» وسيظهر تقريرك هنا.</div>';
    var d = reportData(S.rn), lv = level(d.pct);
    h += '<div class="card"><label for="rn"><b>الطالب</b></label><select id="rn">' + ns.map(function (n) { return '<option' + (n === S.rn ? ' selected' : '') + '>' + esc(n) + '</option>'; }).join('') + '</select></div>';
    h += '<div class="card hero"><div class="muted">النسبة العامة في ' + ar(d.rows.length) + ' من ' + ar(EX.length) + ' نماذج</div><div class="mastery-donut" style="justify-content:center"><div class="ring">' + donut(d.pct) + '</div><div class="meta"><div class="lvl">' + lv.n + '</div><div>' + esc(lv.t) + '</div></div></div></div>';
    h += '<div class="card"><h3>النماذج المحلولة</h3>' + d.rows.map(function (x) {
      return '<div class="lrow"><div class="nm">النموذج ' + exNum(x.ex) + '</div><div class="bar"><i class="' + barCls(x.r.pct) + '" style="width:' + x.r.pct + '%"></i></div><b>' + ar(x.r.pct) + '٪</b></div>'+aidBox(x.att);
    }).join('') + '</div>';
    h += lessonsBlock(d.byL, true);
    h += '<div class="share-row"><button class="btn alt sm" data-act="report-share-copy">📋 نسخ ملخص التقرير</button><button class="btn alt sm" data-act="report-share-nav">📤 مشاركة التقرير</button><button class="btn alt sm" data-act="report-share-link">🔗 نسخ رابط تقريري</button></div>';
    h += '<div class="row" style="margin-top:12px">'+printable(reportText(S.rn,reportData(S.rn)))+'<button class="btn alt" data-act="copy">نسخ التقرير</button><button class="btn alt" data-act="clear">حذف نتائج هذا الطالب</button></div><div id="rmsg" class="muted" role="status"></div>';
    return h + '<div class="card"><h3>🎯 بنك أخطاء الطالب</h3><div class="muted">يجمع تلقائيًا الأسئلة التي أخطأت فيها عبر كل النماذج، ويزيل ما أتقنته لاحقًا، ويولّد اختبارًا علاجيًا.</div><div class="row" style="margin-top:8px"><button class="btn" data-exam-builder="errors">افتح بنك الأخطاء</button></div></div>' + cloudCard();
  }

  function shareView() {
    var o = sharedResult, lv = level(o.pct);
    var title = o.v === 3 ? 'تقرير الطالب' : 'نتيجة مشاركة';
    var sub = o.v === 3 ? 'تقرير ' + esc(o.n) + ' — ' + ar(o.models) + ' نماذج محلولة' : 'نتيجة ' + esc(o.n) + ' — النموذج ' + exNum(examById(o.m));
    return '<div class="row" style="justify-content:space-between"><h2>' + title + '</h2><button class="btn alt sm" data-act="home">فتح الموقع</button></div>' +
      '<div class="card hero"><div class="muted">' + sub + '</div><div class="mastery-donut" style="justify-content:center"><div class="ring">' + donut(o.pct) + '</div><div class="meta"><div class="lvl">' + lv.n + '</div><div>' + esc(lv.t) + '</div></div></div>' +
      '<div class="stats"><span class="stat">صحيحة: ' + ar(o.ok) + '</span><span class="stat">خاطئة: ' + ar(o.bad) + '</span><span class="stat">الأسئلة: ' + ar(o.tot) + '</span></div></div>' +
      '<div class="card"><div class="muted">هذه نتيجة شاركها الطالب من موقع نماذج الاختبارات. لم تُضمَّن الإجابات حفاظًا على الخصوصية.</div></div>';
  }
  /* ---------- الرسم والأحداث ---------- */
  var NAV = [['questions','الأسئلة'],['answers','الإجابات'],['report','تقرير الطالب'],['supervisor','المشرف']];
  function render(keepScroll) {
    var y = window.pageYOffset;
    $('#nav').hidden=invited;
    if(invited)$('#nav').style.display='none';
    if(review||page==='setup'){
      $('#app').innerHTML=clickBtn('return',review?'إغلاق المراجعة':'العودة للنماذج')+(review||setup());
      window.scrollTo(0,0);return;
    }
    $('#nav').innerHTML = NAV.map(function (n) { return '<button data-tab="' + n[0] + '" aria-current="' + (S.tab === n[0]) + '">' + n[1] + '</button>'; }).join('');
    var h;
    if(test&&S.view==='sent'&&!S.cur) h=delivery();
    else if (S.tab === 'answers') h = answersView();
    else if (S.tab === 'report') h = reportView();
    else if (S.tab === 'supervisor') h = supervisorView();
    else if (S.cur) h = examView();
    else if (S.view === 'result' && KEYS_OK) h = resultView();
    else if (S.view === 'result' || S.view === 'sent') h = sentView();
    else if (S.view === 'share' && sharedResult) h = shareView();
    else h = homeView();
    $('#app').innerHTML=h;
    if (window.Cloud) window.Cloud.mount($('#cloud-root'));
    syncTimer();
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
      $('#fin').innerHTML = '<div class="note">بقي ' + ar(left) + ' بنداً بدون إجابة، وستُحسب خاطئة. هل تريد الإنهاء الآن؟</div><div class="row"><button class="btn" data-act="finish" data-force="1">نعم، إنهاء الحل</button><button class="btn alt" data-act="back">أكمل الحل</button></div>';
      return;
    }
    var old = attFor(c.name, c.id); if (old) ATT.splice(ATT.indexOf(old), 1);
    ATT.push({ name: c.name, exam: c.id, ts: new Date().toISOString(), ans: c.ans, choice:true, aids:c.aids, aidByItem:c.aidByItem||{}, self: {}, man: {} });
    if(test)ATT[ATT.length-1].packet=active={exam:c.id,name:c.name,ans:c.ans,choice:true,aids:c.aids,attempt:hex(crypto.getRandomValues(new Uint8Array(16)))};
    dropDraft();S.cur = null; S.resId = c.id; S.view = 'sent'; S.rf = 'bad'; persist(); render(false);
  }
  function sendMail(kind) {
    var st = $('#mst'), to = (($('#mailto') || {}).value || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(to)) { st.innerHTML = '<div class="note">اكتب بريداً إلكترونياً صحيحاً.</div>'; return; }
    var att = kind === 'submit' ? attFor(S.name, S.resId) : curAtt(), ex = examById(att.exam);
    var text = kind === 'submit' ? submitText(att, ex) : resultText(att, ex, result(ex, att));
    var subject = (kind === 'submit' ? 'إجابات الطالب ' : 'نتيجة الطالب ') + att.name + ' - النموذج ' + exNum(ex);
    function fallback(msg) {
      st.innerHTML = '<div class="note">' + msg + '</div><textarea readonly id="mtext" style="font-size:14px;min-height:140px">' + esc(text) + '</textarea><div class="row" style="margin-top:6px"><button class="btn alt sm" data-act="copymail">نسخ الرسالة</button><a class="btn alt sm" style="text-decoration:none;display:inline-flex;align-items:center" href="mailto:' + encodeURIComponent(to).replace('%40', '@') + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text) + '">فتح تطبيق البريد</a></div><div class="muted">المرسل إليه: <span dir="ltr">' + esc(to) + '</span></div>';
    }
    if (!CFG.MAIL_ENDPOINT) {
      fallback('إذا لم يفتح البريد أو ظهرت الرسالة ناقصة، انسخ الرسالة كاملة والصقها في بريدك.');
      location.href=st.querySelector('a').href;
      return;
    }
    st.innerHTML = '<div class="note">جارٍ الإرسال…</div>';
    fetch(CFG.MAIL_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ to: to, subject: subject, text: text }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (j && j.ok) { st.innerHTML = '<div class="tip good">تم الإرسال. لم يُحفظ البريد في أي مكان.</div>'; var m = $('#mailto'); if (m) m.value = ''; } else fallback('تعذّر الإرسال' + (j && j.err ? ' (' + esc(j.err) + ')' : '') + '. يمكنك نسخ الرسالة وإرسالها يدوياً.'); })
      .catch(function () { fallback('تعذّر الاتصال بخدمة البريد. يمكنك نسخ الرسالة وإرسالها يدوياً.'); });
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tab],[data-act]'); if (!t) return;
    if (t.dataset.tab){if(invited)return;page='home';return setTab(t.dataset.tab);}
    var a = t.dataset.act;if(a==='retry'){render(false);return;}
    if (a === 'start') {
      var nm = (($('#nm') || {}).value || '').trim(); S.name = nm;
      if (!nm) { var er = $('#nmerr'); if (er) er.hidden = false; var inp = $('#nm'); if (inp) inp.focus(); return; }
      let draft=null;if(!invited)try{draft=JSON.parse(localStorage.getItem(STORE+'-draft')||'null')}catch(e){};if(draft&&draft.id===t.dataset.ex&&draft.name===nm&&draft.ans&&draft.aids&&confirm('توجد محاولة غير مكتملة. هل ترغب باستئنافها؟'))S.cur=draft;else{if(draft&&!confirm('سيتم بدء محاولة جديدة بدل المسودة السابقة. هل تتابع؟'))return;S.cur = { id: t.dataset.ex, name: nm, ans: {}, aids:helpOn?{}:{off:true} };} if(!invited){var _tv=parseInt((($('#timer')||{}).value||'0'),10)||0; S.timerMin=_tv; try{localStorage.setItem(STORE+'-timer',String(_tv));}catch(e){} if(!S.cur.t0){S.cur.t0=Date.now();S.cur.limit=_tv*60000;}} S.view = null; persist(); render(false);
    } else if (a === 'home') { if(S.cur&&!confirm('هل تريد ترك المحاولة؟ ستُحفظ مؤقتًا ويمكنك استئنافها عند إعادة فتح الصفحة.'))return; if(S.cur)snap();S.cur = null; S.view = null; REV = null; render(false); }
    else if (a === 'back') { render(true); }
    else if (a === 'finish') finish(!!t.dataset.force);
    else if (a === 'viewres') { var nm2 = (($('#nm') || {}).value || '').trim(); if (nm2) S.name = nm2; if(test){let attempt=attFor(S.name,t.dataset.ex);if(!attempt)return;active=attempt.packet;} S.resId = t.dataset.ex; S.view = 'sent'; render(false); }
    else if (a === 'rf') { S.rf = t.dataset.v; render(true); }
    else if (a === 'aex') { S.aex = t.dataset.v; render(false); }
    else if (a === 'self') { var at = curAtt(); at.self = at.self || {}; at.self[t.dataset.u] = +t.dataset.v; persist(); render(true); }
    else if (a === 'man') { var at2 = curAtt(); at2.man = at2.man || {}; if (at2.man[t.dataset.u]) delete at2.man[t.dataset.u]; else at2.man[t.dataset.u] = 1; persist(); render(true); }
    else if (a === 'copy') {
      var txt = reportText(S.rn, reportData(S.rn)), m = $('#rmsg');
      try { navigator.clipboard.writeText(txt).then(function () { m.textContent = 'تم نسخ التقرير، يمكنك لصقه في رسالة.'; }, function () { m.textContent = 'تعذّر النسخ تلقائياً.'; }); } catch (er2) { m.textContent = 'تعذّر النسخ تلقائياً.'; }
    } else if (a === 'clear') {
      var m2 = $('#rmsg'); m2.innerHTML = 'سيُحذف كل ما يخص «' + esc(S.rn) + '» من هذا المتصفح. <button class="btn sm" data-act="clear2">نعم، احذف</button>';
    } else if (a === 'teach-import') {
      var tc = (($('#teach-code') || {}).value || '').trim(), tm = $('#teach-msg');
      if (!tc) { if (tm) tm.textContent = 'الصق رمز الإجابات أولاً.'; return; }
      try {
        var at = decodeAtt(tc); var old = attFor(at.name, at.exam); if (old) ATT.splice(ATT.indexOf(old), 1);
        ATT.push(at); persist();
        if (tm) tm.textContent = 'تمت إضافة نتيجة «' + at.name + '» — النموذج ' + exNum(examById(at.exam)) + '.';
        render(false);
      } catch (erx) { if (tm) tm.textContent = 'الرمز غير صحيح أو ناقص. انسخه كاملاً.'; }
    } else if (a === 'review') {
      var rm = $('#rvmsg');
      try { REV = { att: decodeAtt($('#codein').value) }; S.view = 'review'; S.rf = 'bad'; render(false); } catch (er3) { REV = null; rm.hidden = false; rm.textContent = 'الرمز غير صحيح أو ناقص. انسخه كاملاً كما وصل.'; }
    } else if (a === 'copymail') {
      var mt = $('#mtext'); mt.select(); try { navigator.clipboard.writeText(mt.value); } catch (er5) { /* لا شيء */ }
    } else if (a === 'copycode') {
      var cb = $('#codebox'), cm = $('#cmsg'); cb.select();
      try { navigator.clipboard.writeText(cb.value).then(function () { cm.textContent = 'تم نسخ الرمز.'; }, function () { cm.textContent = 'حدّد الرمز وانسخه يدوياً.'; }); } catch (er4) { cm.textContent = 'حدّد الرمز وانسخه يدوياً.'; }
    } else if (a === 'share-copy' || a === 'share-nav' || a === 'share-link') {
      var att3 = curAtt(), ex3 = examById(att3.exam), r3 = result(ex3, att3);
      if (a === 'share-link') { var url3 = location.origin + location.pathname + '?r=' + encodeShare(att3, ex3, r3); try { navigator.clipboard.writeText(url3).then(function () { var mm = $('#rmsg') || $('#mst'); if (mm) mm.textContent = 'تم نسخ رابط النتيجة.'; }, function () { prompt('انسخ رابط النتيجة', url3); }); } catch (er6) { prompt('انسخ رابط النتيجة', url3); } }
      else if (a === 'share-nav') { var txt3 = shortResultText(att3, ex3, r3); if (navigator.share) { navigator.share({ title: 'نتيجة ' + att3.name + ' - النموذج ' + exNum(ex3), text: txt3 }).catch(function () {}); } else { try { navigator.clipboard.writeText(txt3); var mm3 = $('#rmsg') || $('#mst'); if (mm3) mm3.textContent = 'تم نسخ الملخص (جهازك لا يدعم المشاركة المباشرة).'; } catch (er7) {} } }
      else { var txt4 = shortResultText(att3, ex3, r3); try { navigator.clipboard.writeText(txt4).then(function () { var mm4 = $('#rmsg') || $('#mst'); if (mm4) mm4.textContent = 'تم نسخ ملخص النتيجة.'; }, function () { prompt('انسخ ملخص النتيجة', txt4); }); } catch (er8) { prompt('انسخ ملخص النتيجة', txt4); } }
    } else if (a === 'report-share-copy' || a === 'report-share-nav' || a === 'report-share-link') {
      var nm4 = S.rn, d4 = reportData(nm4);
      if (a === 'report-share-link') { var url4 = location.origin + location.pathname + '?r=' + encodeReportShare(nm4, d4); try { navigator.clipboard.writeText(url4).then(function () { var mm4 = $('#rmsg'); if (mm4) mm4.textContent = 'تم نسخ رابط تقريرك.'; }, function () { prompt('انسخ رابط تقريرك', url4); }); } catch (er9) { prompt('انسخ رابط تقريرك', url4); } }
      else if (a === 'report-share-nav') { var txt5 = shortReportText(nm4, d4); if (navigator.share) { navigator.share({ title: 'تقرير ' + nm4, text: txt5 }).catch(function () {}); } else { try { navigator.clipboard.writeText(txt5); var mm5 = $('#rmsg'); if (mm5) mm5.textContent = 'تم نسخ ملخص التقرير.'; } catch (er10) {} } }
      else { var txt6 = shortReportText(nm4, d4); try { navigator.clipboard.writeText(txt6).then(function () { var mm6 = $('#rmsg'); if (mm6) mm6.textContent = 'تم نسخ ملخص التقرير.'; }, function () { prompt('انسخ ملخص التقرير', txt6); }); } catch (er11) { prompt('انسخ ملخص التقرير', txt6); } }
    } else if (a === 'mail') {
      sendMail(t.dataset.kind);
    } else if (a === 'clear2') {
      ATT = ATT.filter(function (x) { return x.name !== S.rn; }); S.rn = ''; persist(); render(false);
    }
  });
  function onInput(e) {
    if(e.target.closest('.setup')&&$('#share')&&e.target.id!=='shareUrl')$('#share').hidden=true;
    if(e.target.id==='recipient') recipient=e.target.value.trim();
    var el = e.target, id = el.dataset && el.dataset.id; if (!id) return;
    if (S.cur) { S.cur.ans[id] = el.value; updateProg(); snap(); }
  }
  document.addEventListener('input', onInput);
  document.addEventListener('change', function (e) {
    var el = e.target;
    if (el.id === 'alf') { S.alf = el.value; render(false); }
    else if (el.id === 'rn') { S.rn = el.value; render(false); }
    else if (el.id === 'nm') { S.name = el.value.trim(); persist(); }
    else if (el.id === 'timer') { S.timerMin = Math.max(0, parseInt(el.value, 10) || 0); try { localStorage.setItem(STORE + '-timer', String(S.timerMin)); } catch (e) {} }
    else onInput(e);
  });
  window.addEventListener('hashchange', function () { if(invited)return;page='home';
    var h = location.hash.replace('#', ''); if (['questions', 'answers', 'report', 'supervisor'].indexOf(h) >= 0 && h !== S.tab) { S.tab = h; render(false); }
  });

  function start(d) {
    if (d && d.S) { S = d.S; if (d.ATT) ATT = d.ATT; }
    var fromShare = !invited && !d && !!params.get('r');
    if (fromShare) { try { sharedResult = decodeShare(params.get('r')); S.view = 'share'; S.cur = null; } catch (e) { sharedResult = null; } }
    if(!invited&&!S.cur&&!fromShare)try{const dr=JSON.parse(localStorage.getItem(STORE+'-draft')||'null');if(dr&&examById(dr.id)&&(!params.get('model')||params.get('model')===dr.id)&&typeof dr.name==='string'&&dr.ans&&dr.aids){S.cur=dr;S.name=dr.name;}}catch(e){}
    var h = location.hash.replace('#', ''); if (['questions', 'answers', 'report', 'supervisor'].indexOf(h) >= 0) S.tab = h;
    if(S.tab==='answers'&&examById(params.get('model')))S.aex=params.get('model');
    if (S.view === 'share' && !sharedResult) S.view = null;
    render(false);
  }
  const endpoint=CFG.EXAM_API, params=new URLSearchParams(location.search), test=params.get('test'), manual=params.has('practiceLink'), invited=!!test||manual;
  const helpOn=!!kit && (!invited || params.get('aids')!=='0');
  const owner=new URLSearchParams(location.hash.slice(1)).get('owner')||'';
  let profile=null,proofId='',active=null,share='',review='',page='home';
  const field=id=>document.getElementById(id).value.trim();
  const hex=arr=>Array.from(arr,n=>n.toString(16).padStart(2,'0')).join('');
  async function api(action,data={}){
    if(!endpoint)throw Error('خدمة التصحيح غير متصلة حاليًا.');
    const response=await fetch(endpoint,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',body:JSON.stringify({action,id:test,...data})});
    const out=await response.json();
    if(out.error)throw Error(out.error);
    return out;
  }
  function choose(all){
    return '<select id="pick">'+(all?'<option value="all">جميع النماذج</option>':'')+EX.map(x=>'<option value="'+x.id+'">النموذج '+exNum(x)+'</option>').join('')+'</select>';
  }
  const clickBtn=(id,title)=>'<button type="button" class="btn" data-flow="'+id+'">'+title+'</button>';
  const gateUrl='https://science6-links-mw27.verdantchrysanthemum2.chatgpt.site/';
  const token=params.get('gate')||'', scoped=manual;
  const pending=new Map();
  let openScope;
  async function ask(data){
    const r=await fetch(gateUrl,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(25000),body:JSON.stringify(data)});
    if(!r.ok)throw Error('تعذّر تحميل التصحيح.');
    return r.json();
  }
  async function getAnswers(exam){
    /* النماذج المحلية تحمل مفاتيحها داخل school-models.js */
    const own=examById(exam);if(own&&own.local){KEYS_OK=true;return {items:Object.fromEntries(itemsOf(own).map(i=>[i.id,{k:i.k,pg:i.pg}]))};}
    if(!openScope){
      const args={scope:'all',salt:hex(crypto.getRandomValues(new Uint8Array(16))),proof:''};
      openScope=ask({...args,action:'create'}).then(r=>({...args,tag:r.tag})).catch(e=>{openScope=null;throw e});
    }
    if(!pending.has(exam))pending.set(exam,openScope.then(args=>ask({...args,action:'open',exam})).then(r=>{
      if(!r.items)throw Error();
      mergeKeys({[exam]:r.items});return r;
    }).catch(e=>{pending.delete(exam);throw e}));
    return pending.get(exam);
  }
  function ready(id){return !!itemsOf(examById(id))[0].k}
  function loading(ids){
    const missing=[...new Set(ids.filter(id=>examById(id)&&!ready(id)))];
    if(!missing.length)return '';
    const marker='wait'+Math.random().toString(36).slice(2);
    Promise.all(missing.map(getAnswers)).then(()=>{if($('#'+marker))render(true)}).catch(()=>{
      const box=$('#'+marker);if(box)box.innerHTML='تعذر تحميل التصحيح. تحقق من الاتصال. <button class="btn" data-act="retry">إعادة المحاولة</button>';
    });
    return '<div class="card" role="status" id="'+marker+'">جارٍ تحميل التصحيح…</div>';
  }
  function accessBox(done){
    return '<details class="card setup"><summary style="cursor:pointer;font-weight:bold">عرض الإجابات والتصحيح</summary>'+
     (done?'':choose(false)+'<label>رمز إجابات الطالب (اختياري)<textarea dir="ltr" id="importAttempt" placeholder="الصق الرمز هنا لتصحيح الحل"></textarea></label>')+
     clickBtn('linkReview',done?'عرض نتيجة الحل':'عرض الإجابات')+'<p role="status" id="notice"></p></details>';
  }
  async function readLink(){
    const code=$('#importAttempt')?field('importAttempt'):'';
    let att=S.view==='sent'?attFor(S.name,S.resId):null;
    if(code){
      try{att=decodeAtt(code)}catch{throw Error('تأكد من نسخ رمز الإجابات كاملًا.')}
      if(token&&att.link&&att.link!==token)throw Error('هذا الحل يخص رابطًا آخر.');
    }
    const exam=att?att.exam:field('pick');
    const target=$('#notice'),r=await getAnswers(exam);    if(target!==$('#notice'))return;const ex=examById(exam);
    try{
      const html=displayKeys(r.items,exam,att);
      let score='';
      if(att){
        const r=result(ex,att);
        score='<div class="card"><h2>'+esc(att.name)+'</h2><b>النتيجة '+ar(r.ok)+' من '+ar(r.tot)+' • '+ar(r.pct)+'٪</b>'+aidBox(att)+lessonsBlock(r.byL,true)+'</div>';
      }
      review=score+(att?personal(att,ex,result(ex,att)):"")+html;
      render(false);
    }finally{
      UC={};
    }
  }
  function setup(){
    return '<section class="card setup"><h2>إعداد اختبار للطالب</h2><label>اختر النموذج'+choose(true)+'</label><label><input id="enableHelp" type="checkbox" checked> السماح بالمساعدات الثلاث</label><p class="muted">تلميح وشرح وحذف خيار، مرة لكل نوع في كل نموذج. يظهر استخدامها في تقرير الحل.</p>'+
    '<label>بريد ولي الأمر أو المعلم<input dir="ltr" type="email" id="address" required placeholder="name@example.com"></label>'+
    '<p>سيظهر بريدك لمن يحصل على الرابط. يمكن فتح الإجابات مباشرة، وإرسال الحل عبر تطبيق البريد.</p>'+clickBtn('generate','إنشاء رابط الطالب')+    '<div id="share" hidden><label>رابط الطالب<input readonly dir="ltr" id="shareUrl"></label>'+clickBtn('copy','نسخ الرابط')+'</div><p role="status" id="notice"></p></section>';
  }
  function banner(){
    if(!invited)return '<div class="card"><h2>تدريب حر</h2><p>اختر نموذجًا للتدريب دون تسجيل أو بريد.</p>'+clickBtn('setup','إعداد اختبار بإشراف ولي الأمر أو المعلم')+'</div>';
    let h='<section class="card setup"><h2>اختبار بإشراف</h2>';
    if(manual)h+=accessBox(false)+'<p>تُرسل الإجابات عبر تطبيق البريد إلى <bdi>'+esc(recipient)+'</bdi>. تأكد أنك تعرف المستلم قبل الإرسال.</p>';
    else {
      h+='<p>عند التسليم تُرسل إجاباتك واسمك للمشرف الذي أنشأ هذا الرابط. استخدم رمزًا أو اسمًا أول فقط.</p>';
      if(profile.owner||profile.mode==='open'){
        h+=choose(false);
        h+=clickBtn('review','عرض نموذج الإجابة');
      }
      if(profile.owner)h+='<p>رابط إدارة خاص، لا ترسله للطالب.</p>'+clickBtn('close','إيقاف هذا الرابط');
    }
    return h+'<p id="notice" role="status"></p></section>';
  }
  function displayKeys(keys,exam,att){
    const ex=examById(exam);mergeKeys({[exam]:keys});KEYS_OK=false;
    const r=att?result(ex,att):null;
    return '<h2>مراجعة النموذج '+exNum(ex)+'</h2>'+itemsOf(ex).map(it=>reviewItem(ex,it,att,r)).join('');
  }
  function delivery(){
    return '<section class="card"><h2>تم إنهاء الحل</h2><p>اضغط لإرسال إجاباتك واسمك إلى المشرف وتصحيح النموذج.</p>'+clickBtn('submit','إرسال الإجابات')+'<p role="status" id="notice"></p></section>';
  }
  async function flow(action,b){
    if(action==='setup'){page='setup';render(false);return;}
    if(action==='return'){const back=!!review;review='';page='home';if(!back)S.view=null;render(false);return;}
    let msg=$('#notice');b.disabled=true;
    try{
      msg.textContent='جارٍ التنفيذ…';
      if(action==='linkReview'){await readLink();return;}
      if(action==='generate'){
        const email=field('address');
        if(!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)||email.length>150)throw Error('أدخل بريدًا صحيحًا.');
        const u=new URL(location.pathname,location.origin),exam=field('pick');
        u.search=new URLSearchParams({practiceLink:exam,to:email}).toString();
        if(!$('#enableHelp').checked)u.searchParams.set('aids','0');share=u.href;$('#shareUrl').value=share;$('#share').hidden=false;msg.textContent='الرابط جاهز للمشاركة.';return;
      }
      if(action==='copy'){$('#shareUrl').select();await navigator.clipboard.writeText(share);msg.textContent='تم نسخ رابط الطالب.';return;}
      if(action==='close'){
        if(!confirm('هل تريد إيقاف هذا الرابط لجميع الطلاب؟')){msg.textContent='';return;}
        await api('close',{owner});$('#app').textContent='تم إيقاف الرابط.';return;
      }
      if(action==='review'){
        const exam=field('pick'),o=await api('answers',{exam,owner});
        review=displayKeys(o.keys,exam,null);render(false);return;
      }
      if(action==='submit'){
        const d=await api('submit',active);
        if(!d.sent)throw Error('لم يتأكد الإرسال. أعد المحاولة.');
        review='<section class="card"><h2>تم إرسال الحل للمشرف</h2><p>الدرجة الآلية '+ar(d.ok)+' من '+ar(d.total)+' • '+ar(d.pct)+'٪</p>'+(d.pending?'<p>تحتاج '+ar(d.pending)+' بنود إلى مراجعة يدوية.</p>':'')+'</section>';
        review+=aidBox(active);if(d.keys)review+=displayKeys(d.keys,active.exam,active);
        render(false);
      }
    }catch(err){msg.textContent=err.name==='TimeoutError'?'تأخر الاتصال، أعد المحاولة.':err instanceof TypeError||err instanceof SyntaxError?'تعذر الاتصال. أعد المحاولة، أو انسخ الرابط يدويًا إذا ظهر لك.':err.message;}
    finally{b.disabled=false;}
  }
  document.addEventListener('click',e=>{let b=e.target.closest('[data-flow]');if(b)flow(b.dataset.flow,b)});
  async function begin(){
    if(!invited)return start(null);
    try{
      if(manual&&!test){
        recipient=params.get('to')||'';
        if(!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(recipient)||recipient.length>150)throw Error();
        profile={exam:params.get('practiceLink')};
      }else if(!manual)profile=await api('info',{owner});else throw Error();
      if(profile.exam!=='all')EX=EX.filter(x=>x.id===profile.exam);
      if(!EX.length)throw Error();
      S.name=profile.name||'';ATT=[];S.tab='questions';render(false);
    }catch(e){$('#app').textContent='تعذر فتح رابط الاختبار. تحقق من الاتصال وصلاحية الرابط ثم أعد المحاولة.';}
  }

  window.addEventListener('pagehide',()=>{if(scoped&&review){review='';render(false);}});

  if(window.ExamBuilder)ExamBuilder.install({
    subject:'sci6',name:'علوم الصف السادس',disabled:invited,exams:()=>EX,allExams:()=>EX,lessons:LES.concat([OUT,NA]),prepare:async()=>{const L=EX.slice();for(let i=0;i<L.length;i+=3)await Promise.all(L.slice(i,i+3).filter(e=>!ready(e.id)).map(e=>getAnswers(e.id)));if(EX.some(e=>!ready(e.id)))throw Error('بعض مفاتيح العلوم لم تُحمّل. حاول مرة أخرى.');},
    attempts:()=>REV&&REV.att?ATT.concat([REV.att]):ATT,decode:decodeAtt,currentName:()=>S.tab==='report'?S.rn||S.name||'':S.tab==='supervisor'&&REV?.att?REV.att.name:S.name||'',units:units,grade:gradeUnit,format:escBr,img:imgTag,table:tableTag,matchChoices:matchChoices,hint:row=>{let rec=aidData(row.ex,row.it);return kit.topics[rec[0]][0];}
  });
  var hot = window.claude && window.claude.hot;
  if (hot && hot.ready) hot.ready(function (d) { start(d && d.S ? d : null); }); else begin();
  document.addEventListener('click', function (e) {
    var tv = e.target.closest('[data-teacher-view]'); if (!tv) return;
    S.tab = 'report'; S.rn = tv.dataset.teacherView; try { if (location.hash !== '#report') location.hash = 'report'; } catch (err) {}
    render(false);
  });
  var themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    function applyTheme() { var t = document.documentElement.getAttribute('data-theme'); themeBtn.textContent = t === 'dark' ? '☀️' : '🌙'; themeBtn.title = t === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'; }
    themeBtn.addEventListener('click', function () { var cur = document.documentElement.getAttribute('data-theme'); var next = cur === 'dark' ? 'light' : 'dark'; document.documentElement.setAttribute('data-theme', next); try { localStorage.setItem('sci6-theme', next); } catch (e) {} applyTheme(); });
    applyTheme();
  }
})();
