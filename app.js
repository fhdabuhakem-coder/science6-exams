/* اختبارات العلوم - السادس الابتدائي: برنامج مستقل بلا خادم. */
(function () {
  'use strict';
  var EX = window.EXAMS || [];
  EX.forEach(ex=>ex.sections.forEach(section=>{
    section.title=section.title.replace(/اكتب|ضع المصطلح/g,m=>m==='اكتب'?'اختر':'اختر المصطلح');
    section.parts.forEach(part=>{
      if(part.instruction)part.instruction=part.instruction.replace(/اكتب/g,'اختر');
      part.items.forEach(it=>{
        const v=window.CHOICES[ex.id]?.[it.id];
        if(!v)return;
        if(v.prompt)it.text=v.prompt;
        if(v.list){it.picks=v.list;delete it.table;}
        if(v.levels)it.levels=v.levels;
      });
    });
  }));
  var STORE = 'sci6-exams-v1';
  var CFG = window.CONFIG || {};
  var KEYS_OK = false, LOCKED = false, FAILS = 0, REV = null;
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

  /* ---------- القفل بالرقم السري (تشفير AES-GCM داخل المتصفح) ---------- */
  function b64d(b) { var r = atob(b), u = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) u[i] = r.charCodeAt(i); return u; }
  async function exportKeys(){
    const el=$('#passStatus'),p=$('#pass1').value;
    if(p.trim().length<12 || p!==$('#pass2').value){el.textContent='تحقق من الطول وتطابق الكلمتين.';return;}
    try{
      const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),it=600000;
      const km=await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveKey']);
      const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:it,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['encrypt']);
      const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,rawKeys);
      const enc=x=>btoa(Array.from(new Uint8Array(x),v=>String.fromCharCode(v)).join(''));
      const link=document.createElement('a');
      link.href=URL.createObjectURL(new Blob(['window.LOCK='+JSON.stringify({it,s:enc(salt),iv:enc(iv),ct:enc(ct)})+';']));
      link.download='keys.js';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000);
      $('#pass1').value=$('#pass2').value='';el.textContent='ارفع الملف إلى المستودع لتفعيل التغيير.';
    }catch(e){el.textContent='تعذر إنشاء الملف.';}
  }
  function unlock(pin) {
    var L = window.LOCK, enc = new TextEncoder();
    if (!(window.crypto && crypto.subtle)) return Promise.reject(new Error('nocrypto'));
    return crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, ['deriveKey']).then(function (km) {
      return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64d(L.s), iterations: L.it, hash: 'SHA-256' }, km, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    }).then(function (key) {
      return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64d(L.iv) }, key, b64d(L.ct));
    }).then(function (buf) { rawKeys=buf; mergeKeys(JSON.parse(new TextDecoder().decode(buf))); });
  }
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
    else t += '\n--- رمز الإجابات (للمشرف: الصقه في قسم «المشرف» بعد إدخال الرقم السري ليظهر التصحيح) ---\n' + encodeAtt(att) + '\n';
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

  /* ---------- الحالة ---------- */
  var S = { tab: 'questions', name: '', cur: null, resId: null, rf: 'bad', aex: '01', alf: 'all', rn: '' };
  var ATT = [];
  try { ATT = JSON.parse(localStorage.getItem(STORE) || '[]') || []; S.name = localStorage.getItem(STORE + '-name') || ''; } catch (e) { ATT = []; }
  function persist() { if(invited)return;
    try { localStorage.setItem(STORE, JSON.stringify(ATT)); localStorage.setItem(STORE + '-name', S.name || ''); } catch (e) { /* التخزين غير متاح */ }
    snap();
  }
  function snap() { try { if (window.claude && window.claude.hot) window.claude.hot.snapshot(function () { return { S: S, ATT: ATT }; }); } catch (e) { /* لا شيء */ } }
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
    const used=Object.keys(log),badge=used.length===3?'🏅 وسام المثابرة':'⭐'.repeat(3-used.length);
    return badge+'  •  المساعدات المستخدمة '+ar(used.length)+' من ٣'+used.map(k=>'\n'+aidNames[k]+' — السؤال '+idLabel(log[k])).join('');
  }
  function aidBox(a){
    const label=aidSummary(a);
    return label?'<section class="card aidResult">'+escBr(label)+'</section>':'';
  }
  function aidText(a){let t=aidSummary(a);return t?'\n'+t+'\n\n':''}
  function toolPanel(ex,it){
    if(!helpOn)return '';
    const log=S.cur.aids,rec=aidData(ex,it),topic=kit.topics[rec[0]];
    const controls=Object.keys(aidNames).filter(k=>k!=='drop'||it.type==='mcq'||it.picks).map(k=>{
      const icon={hint:'💡',drop:'✂️',explain:'📖'}[k];
      return '<button type="button" class="aidBtn" data-help="'+k+'" data-item="'+esc(it.id)+'" '+(log[k]?'disabled':'')+'>'+icon+' '+aidNames[k]+'</button>';
    }).join('');
    return '<div class="aidLine">'+controls+'</div><div class="aidReply" role="status">'+
      (log.hint===it.id?'<p><b>تلميح</b> · '+esc(topic[0])+'</p>':'')+
      (log.drop===it.id?'<p>حُذف خيار واحد. اختر إجابتك من الخيارات المتبقية.</p>':'')+
      (log.explain===it.id?'<p><b>شرح</b> · '+esc(topic[1])+'</p>':'')+'</div>';
  }
  function helpCount(){return 'المساعدات المتبقية '+ar(3-Object.keys(S.cur.aids).length)+' من ٣'}
  document.addEventListener('click',function(e){
    const b=e.target.closest('[data-help]'),cur=S.cur;
    if(!b||!cur||!helpOn||b.disabled)return;
    const k=b.dataset.help,ex=examById(cur.id),it=itemsOf(ex).find(i=>i.id===b.dataset.item);
    if(!it||!Object.hasOwn(aidNames,k)||cur.aids[k])return;
    const drop=aidData(ex,it)[1],box=document.getElementById('q-'+it.id);
    if(k==='drop'){
      if(!drop)return;
      if(it.options?.length===2&&!confirm('لهذا السؤال خياران فقط. سيبقى خيار واحد بعد الحذف. هل تستخدم المساعدة؟'))return;
      if(cur.ans[it.id]===drop)delete cur.ans[it.id];
    }
    cur.aids[k]=it.id;
    box.outerHTML=renderItemForm(ex,it,cur.ans);
    document.querySelectorAll('[data-help="'+k+'"]').forEach(btn=>btn.disabled=true);
    $('#helpLeft').textContent=helpCount();
    updateProg();snap();
    const reply=document.getElementById('q-'+it.id).querySelector('.aidReply');
    reply.tabIndex=-1;reply.focus({preventScroll:true});reply.scrollIntoView({block:'nearest'});
  });
  function renderItemForm(ex, it, ans) {
    var h = '<div class="q" id="q-' + esc(it.id) + '">' + head(ex, it);
    var v = ans[it.id] || '';
    if (it.type === 'mcq') {
      h += it.options.filter(o=>!helpOn||S.cur.aids.drop!==it.id||o.k!==aidData(ex,it)[1]).map(function (o) {
        return '<label class="opt"><input type="radio" name="r-' + esc(it.id) + '" data-id="' + esc(it.id) + '" value="' + esc(o.k) + '"' + (v === o.k ? ' checked' : '') + '><span class="k">' + esc(o.k) + '</span><span>' + esc(o.t) + '</span></label>';
      }).join('');
    } else if (it.type === 'tf') {
      h += '<div class="row">' + ['صح', 'خطأ'].map(function (o) {
        return '<label class="opt" style="min-width:120px"><input type="radio" name="r-' + esc(it.id) + '" data-id="' + esc(it.id) + '" value="' + o + '"' + (v === o ? ' checked' : '') + '><span class="k">' + o + '</span></label>';
      }).join('') + '</div>';
    } else if(it.picks){
      h+=it.picks.map((value,n)=>{
        if(helpOn&&S.cur.aids.drop===it.id&&value===aidData(ex,it)[1])return '';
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
  var recipient='', rawKeys;
  function homeView() {
    var h = '<h2>قسم الأسئلة</h2><div class="card"><label for="nm"><b>اسم الطالب</b></label><input type="text" id="nm" value="' + esc(S.name) + '" placeholder="اكتب اسمك هنا" autocomplete="name"><div class="muted">يُحفظ الحل على هذا الجهاز.</div><label for="recipient"><b>بريد ولي الأمر أو المعلم (اختياري)</b></label><input style="width:100%;padding:10px" type="email" dir="ltr" id="recipient" autocomplete="off" value="' + esc(recipient) + '" placeholder="name@example.com"><div class="muted">يبقى البريد حتى تحديث الصفحة. راجع العنوان قبل إرسال الحل.</div><div id="nmerr" class="note" hidden>اكتب اسم الطالب أولاً ثم اختر النموذج.</div></div>';
    if(invited)h='<section class="card"><label for="nm">اسم الطالب أو رمزه</label><input type="text" maxlength="50" id="nm" value="'+esc(S.name)+'" '+(profile.name?'readonly':'')+'><p id="nmerr" hidden>اكتب اسمك أولًا</p></section>';
    h=banner()+h;
    h += '<div class="grid">'  + EX.map(function (ex) {
      var us = units(ex).length, att = S.name ? attFor(S.name, ex.id) : null, rs = att && KEYS_OK ? result(ex, att) : null;
      return '<div class="card exc"><div class="nm">النموذج ' + exNum(ex) + (ex.official ? '<span class="chip ok">مفتاح رسمي</span>' : '<span class="chip warn">إجابات مقترحة</span>') + '</div>' +
        '<div class="muted">' + ar(us) + ' بنداً للتصحيح</div>' +
        (att && !KEYS_OK ? '<div style="margin:6px 0"><span class="chip ok">تم الإنهاء</span></div>' : '') + (rs ? '<div style="margin:6px 0"><span class="chip ' + (rs.pct >= 80 ? 'ok' : rs.pct >= 50 ? 'warn' : 'bad') + '">آخر نتيجة ' + ar(rs.pct) + '٪</span></div>' : '<div style="height:12px"></div>') +
        '<div class="row"><button class="btn sm" data-act="start" data-ex="' + ex.id + '">' + (rs ? 'أعد الحل' : 'ابدأ الحل') + '</button>' +
        (att ? '<button class="btn alt sm" data-act="viewres" data-ex="' + ex.id + '">' + (KEYS_OK ? 'عرض النتيجة' : 'إرسال الإجابات') + '</button>' : '') + '</div></div>';
    }).join('') + '</div>';
    return h;
  }
  function examView() {
    var c = S.cur, ex = examById(c.id), tot = units(ex).length;
    var h = '<div class="row" style="justify-content:space-between"><h2>النموذج ' + exNum(ex) + ' - ' + esc(S.name) + '</h2><button class="btn alt sm" data-act="home">رجوع للنماذج</button></div>';
    h+='<div class="aidIntro">'+(helpOn?'اختر إجابتك بالضغط عليها. لك تلميح واحد وشرح واحد وحذف خيار واحد في كل محاولة. لا تُخصم درجات، والحذف للاختيار من متعدد فقط.':'المساعدات غير متاحة لهذا النموذج.')+'</div>';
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
  function lockCard(what) {
    return '<h2>' + what + '</h2><div class="card"><b>محمية بالرقم السري</b><div class="muted">هذا القسم يخص المشرف أو ولي الأمر أو المعلم. أدخل الرقم السري لفتحه. يبقى مفتوحاً حتى تغلق الصفحة، ولا يُحفظ الرقم في أي مكان.</div>' +
      '<div class="row" style="margin-top:8px"><input type="password" id="pin" autocomplete="off" placeholder="الرقم السري" style="max-width:240px"><button class="btn" data-act="unlock">فتح</button></div><div id="pinmsg" class="note" role="status" hidden></div></div>';
  }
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
    h += '<div class="card hero"><div class="big">' + ar(r.pct) + '٪</div><div class="lvl" style="color:var(--' + (lv.c === 'h' ? 'ok' : lv.c === 'm' ? 'warn' : 'bad') + ')">' + lv.n + '</div><div>' + esc(lv.t) + '</div>' +
      '<div class="stats"><span class="stat">صحيحة: ' + ar(r.ok) + '</span><span class="stat">خاطئة: ' + ar(r.bad) + '</span>' + (r.pend ? '<span class="stat">بانتظار تقييمك: ' + ar(r.pend) + '</span>' : '') + '</div>' +
      (r.pend ? '<div class="note">' + ar(r.pend) + ' بنداً مقالياً لم يُحسب بعد. قيّم إجابتك بنفسك في قسم «أسئلتك» أدناه لتكتمل النتيجة.</div>' : '') + '</div>';
    h += aidBox(att)+lessonsBlock(r.byL, true);
    h += '<h2>أسئلتك</h2><div class="tabs"><button data-act="rf" data-v="bad" aria-pressed="' + (S.rf === 'bad') + '">الأخطاء وما ينتظر التقييم</button><button data-act="rf" data-v="all" aria-pressed="' + (S.rf === 'all') + '">كل الأسئلة</button></div>';
    var n = 0;
    itemsOf(ex).forEach(function (it) {
      var gs = units(ex).filter(function (u) { return u.item === it; }).map(function (u) { return r.g[u.uid]; });
      var show = S.rf === 'all' || gs.indexOf(0) >= 0 || gs.indexOf(null) >= 0;
      if (show) { n++; h += reviewItem(ex, it, att, r); }
    });
    if (!n) h += '<div class="card empty">ما شاء الله! لا توجد أخطاء في هذا النموذج.</div>';
    h += sendPanel('result');
    return h;
  }
  function sentView() {
    var att = attFor(S.name, S.resId), ex = examById(S.resId); if (!att) return homeView();
    return '<div class="row" style="justify-content:space-between"><h2>انتهيت من النموذج ' + exNum(ex) + '</h2><button class="btn alt sm" data-act="home">رجوع للنماذج</button></div>' +
      '<div class="card hero"><div class="lvl" style="color:var(--ok)">أحسنت يا ' + esc(att.name) + '!</div><div>أنهيت النموذج. يمكنك إرسال إجاباتك إلى ولي الأمر أو المعلم.</div></div>' +
      aidBox(att)+accessBox(true)+sendPanel('submit') + '<div class="card"><h3>رمز الإجابات</h3><div class="muted">إن لم يصل البريد، انسخ هذا الرمز وأرسله بأي وسيلة، فهو كل ما يحتاجه المشرف للتصحيح.</div><textarea readonly id="codebox" dir="ltr" style="font-size:13px">' + esc(encodeAtt(att)) + '</textarea><div class="row" style="margin-top:6px"><button class="btn alt sm" data-act="copycode">نسخ الرمز</button></div><div id="cmsg" class="muted" role="status"></div></div>';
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
    if (!KEYS_OK) return lockCard('تقرير الطالب');
    var ns = names(); if (!S.rn || ns.indexOf(S.rn) < 0) S.rn = (S.name && ns.indexOf(S.name) >= 0) ? S.name : (ns[0] || '');
    var h = '<h2>تقرير الطالب</h2>';
    if (!ns.length) return h + '<div class="card empty">لا توجد نتائج بعد. حُلّ نموذجاً من قسم «الأسئلة» وسيظهر تقريرك هنا.</div>';
    var d = reportData(S.rn), lv = level(d.pct);
    h += '<div class="card"><label for="rn"><b>الطالب</b></label><select id="rn">' + ns.map(function (n) { return '<option' + (n === S.rn ? ' selected' : '') + '>' + esc(n) + '</option>'; }).join('') + '</select></div>';
    h += '<div class="card hero"><div class="muted">النسبة العامة في ' + ar(d.rows.length) + ' من ' + ar(EX.length) + ' نماذج</div><div class="big">' + ar(d.pct) + '٪</div><div class="lvl">' + lv.n + '</div><div>' + esc(lv.t) + '</div></div>';
    h += '<div class="card"><h3>النماذج المحلولة</h3>' + d.rows.map(function (x) {
      return '<div class="lrow"><div class="nm">النموذج ' + exNum(x.ex) + '</div><div class="bar"><i class="' + barCls(x.r.pct) + '" style="width:' + x.r.pct + '%"></i></div><b>' + ar(x.r.pct) + '٪</b></div>'+aidBox(x.att);
    }).join('') + '</div>';
    h += lessonsBlock(d.byL, true);
    h += '<div class="row" style="margin-top:12px"><button class="btn alt" data-act="copy">نسخ التقرير</button><button class="btn alt" data-act="clear">حذف نتائج هذا الطالب</button></div><div id="rmsg" class="muted" role="status"></div>';
    return h;
  }

  /* ---------- الرسم والأحداث ---------- */
  var NAV = [['questions', 'الأسئلة'], ['answers', 'الإجابات'], ['report', 'تقرير الطالب']].concat(window.LOCK ? [['supervisor', 'المشرف']] : []);
  function render(keepScroll) {
    var y = window.pageYOffset;
    $('#nav').hidden=invited;
    if(invited)$('#nav').style.display='none';
    if(review||page==='setup'){
      $('#app').innerHTML=clickBtn('return',review&&scoped?'إغلاق المراجعة':'العودة للنماذج')+(review||setup());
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
    else h = homeView();
    $('#app').innerHTML = (KEYS_OK ? '<div class="card"><button class="btn" data-act="relock">قفل الإجابات الآن</button> <button class="btn alt" data-act="newpass">تغيير كلمة المرور</button><div id="passBox"></div></div>' : '') + h;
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
    ATT.push({ name: c.name, exam: c.id, ts: new Date().toISOString(), ans: c.ans, choice:true, aids:c.aids, self: {}, man: {} });
    if(test)ATT[ATT.length-1].packet=active={exam:c.id,name:c.name,ans:c.ans,choice:true,aids:c.aids,attempt:hex(crypto.getRandomValues(new Uint8Array(16)))};
    S.cur = null; S.resId = c.id; S.view = KEYS_OK ? 'result' : 'sent'; S.rf = 'bad'; persist(); render(false);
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
    var a = t.dataset.act;
    if(a==='relock'){location.reload();return;}
    if(a==='newpass' && rawKeys){
      $('#passBox').innerHTML='<p>اختر كلمة مرور جديدة من ١٢ حرفًا أو أكثر. لتطبيقها على الموقع ارفع ملف keys.js الناتج مكان السابق في المستودع.</p><input type="password" id="pass1" placeholder="كلمة المرور الجديدة" autocomplete="new-password"><input type="password" id="pass2" placeholder="تأكيد كلمة المرور" autocomplete="new-password"><button class="btn" data-act="exportKeys">تنزيل الملف المشفر</button><div id="passStatus" role="status"></div>';
      return;
    }
    if(a==='exportKeys' && rawKeys){exportKeys();return;}
    if (a === 'start') {
      var nm = (($('#nm') || {}).value || '').trim(); S.name = nm;
      if (!nm) { var er = $('#nmerr'); if (er) er.hidden = false; var inp = $('#nm'); if (inp) inp.focus(); return; }
      S.cur = { id: t.dataset.ex, name: nm, ans: {}, aids:helpOn?{}:{off:true} }; S.view = null; persist(); render(false);
    } else if (a === 'home') { S.cur = null; S.view = null; REV = null; render(false); }
    else if (a === 'back') { render(true); }
    else if (a === 'finish') finish(!!t.dataset.force);
    else if (a === 'viewres') { var nm2 = (($('#nm') || {}).value || '').trim(); if (nm2) S.name = nm2; if(test){let attempt=attFor(S.name,t.dataset.ex);if(!attempt)return;active=attempt.packet;} S.resId = t.dataset.ex; S.view = KEYS_OK ? 'result' : 'sent'; render(false); }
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
    } else if (a === 'clear2') {
      ATT = ATT.filter(function (x) { return x.name !== S.rn; }); S.rn = ''; persist(); render(false);
    }
  });
  function onInput(e) {
    if(e.target.id==='createPin')$('#againRow').hidden=!e.target.value;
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
    else onInput(e);
  });
  window.addEventListener('hashchange', function () { if(invited)return;page='home';
    var h = location.hash.replace('#', ''); if (['questions', 'answers', 'report', 'supervisor'].indexOf(h) >= 0 && h !== S.tab) { S.tab = h; render(false); }
  });

  function start(d) {
    if (d && d.S) { S = d.S; if (d.ATT) ATT = d.ATT; }
    var h = location.hash.replace('#', ''); if (['questions', 'answers', 'report', 'supervisor'].indexOf(h) >= 0) S.tab = h;
    render(false);
  }
  if (window.KEYS) mergeKeys(window.KEYS); else if (window.LOCK) LOCKED = true;
  const endpoint=CFG.EXAM_API, params=new URLSearchParams(location.search), test=params.get('test'), manual=params.has('practiceLink'), invited=!!test||manual;
  const helpOn=!!kit && (!invited || params.get('aids')!=='0');
  const owner=new URLSearchParams(location.hash.slice(1)).get('owner')||'';
  let profile=null,proofId='',active=null,share='',review='',page='home';
  const field=id=>document.getElementById(id).value.trim();
  const hex=arr=>Array.from(arr,n=>n.toString(16).padStart(2,'0')).join('');
  async function digest(pin){
    return hex(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(pin))));
  }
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
  const token=params.get('gate')||'', scoped=manual&&!!token, guarded=token.startsWith('p');
  const digits=s=>s.replace(/[٠-٩]/g,c=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(c)));
  const unhex=s=>Uint8Array.from(s.match(/../g),x=>parseInt(x,16));
  async function gate(action,scope,salt,pin,tag,exam){
    let proof='';
    if(pin){
      const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveBits']);
      proof=hex(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt:unhex(salt),iterations:600000,hash:'SHA-256'},base,256)));
    }
    const reply=await fetch(gateUrl,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:AbortSignal.timeout(20000),body:JSON.stringify({action,scope,salt,proof,tag,exam})});
    if(reply.status===403)throw Error('الرقم السري غير صحيح أو رابط الاختبار غير مكتمل.');
    if(!reply.ok)throw Error('تعذر التحقق من الرابط، حاول مجددًا.');
    return reply.json();
  }
  function accessBox(done){
    if(!scoped)return '';
    return '<details class="card setup"><summary style="cursor:pointer;font-weight:bold">'+(guarded?'🔒 مراجعة المشرف':'عرض الإجابات والتصحيح')+'</summary>'+
     (done?'':choose(false)+'<label>رمز إجابات الطالب (اختياري)<textarea dir="ltr" id="importAttempt" placeholder="الصق الرمز هنا لتصحيح الحل"></textarea></label>')+
     (guarded?'<label>الرقم السري الخاص بهذا الرابط<input id="linkPin" type="password" inputmode="numeric" maxlength="12" autocomplete="off"></label>':'')+
     clickBtn('linkReview',done?'عرض نتيجة الحل':'عرض الإجابات')+'<p role="status" id="notice"></p></details>';
  }
  async function readLink(){
    const code=$('#importAttempt')?field('importAttempt'):'';
    let att=S.view==='sent'?attFor(S.name,S.resId):null;
    if(code){
      try{att=decodeAtt(code)}catch{throw Error('تأكد من نسخ رمز الإجابات كاملًا.')}
      if(att.link!==token)throw Error('هذا الحل يخص رابطًا آخر.');
    }
    const exam=att?att.exam:field('pick');
    const pin=guarded?digits(field('linkPin')):'';
    if(guarded&&!/^\d{6,12}$/.test(pin))throw Error('أدخل رقم هذا الاختبار من ٦ إلى ١٢ رقمًا.');
    if($('#linkPin'))$('#linkPin').value='';
    const target=$('#notice');const r=await gate('open',profile.exam,token.slice(1,33),pin,token.slice(33),exam);
    if(target!==$('#notice'))return;const ex=examById(exam);
    try{
      const html=displayKeys(r.items,exam,att);
      let score='';
      if(att){
        const r=result(ex,att);
        score='<div class="card"><h2>'+esc(att.name)+'</h2><b>النتيجة '+ar(r.ok)+' من '+ar(r.tot)+' • '+ar(r.pct)+'٪</b>'+aidBox(att)+lessonsBlock(r.byL,true)+'</div>';
      }
      review=score+html;
      render(false);
    }finally{
      itemsOf(ex).forEach(it=>{delete it.k;delete it.pg});UC={};KEYS_OK=false;
    }
  }
  function setup(){
    return '<section class="card setup"><h2>إعداد اختبار للطالب</h2><label>اختر النموذج'+choose(true)+'</label><label><input id="enableHelp" type="checkbox" checked> السماح بالمساعدات الثلاث</label><p class="muted">تلميح وشرح وحذف خيار، مرة لكل نوع في كل نموذج. يظهر استخدامها في تقرير الحل.</p>'+
    '<label>بريد ولي الأمر أو المعلم<input dir="ltr" type="email" id="address" required placeholder="name@example.com"></label>'+
    (endpoint?'<label>اسم الطالب أو رمزه (اختياري)<input id="student" maxlength="50" type="text" placeholder="اتركه فارغًا لمشاركة الرابط مع أكثر من طالب"></label><label>متى تظهر الإجابات؟<select id="mode"><option value="after">بعد إرسال الحل</option><option value="open">متاحة من البداية</option><option value="pin">برقم سري</option><option value="score">الدرجة فقط</option></select></label><label hidden id="secretRow">رقم خاص بهذا الاختبار<input type="password" autocomplete="new-password" id="secret" placeholder="٦ أرقام على الأقل"></label><p>الرابط صالح ١٤ يومًا. يصلك رابط الإدارة الخاص على بريدك. استخدم اسمًا مستعارًا، فكل من لديه رابط الطالب يرى الاسم. التدريب الحر منفصل عن الاختبار.</p>'+clickBtn('verify','إرسال رمز التحقق')+'<div id="verifyBox" hidden><label>رمز التحقق من البريد<input id="otp" dir="ltr" autocomplete="one-time-code"></label>'+clickBtn('generate','إنشاء الرابط')+'</div>':
    '<p>الإرسال حاليًا عبر تطبيق البريد. سيظهر بريدك لمن يحصل على الرابط. </p><label>رقم سري للإجابات (اختياري)<input type="password" id="createPin" inputmode="numeric" autocomplete="new-password" maxlength="12" placeholder="من ٦ إلى ١٢ رقمًا"></label><label hidden id="againRow">تأكيد الرقم السري<input type="password" id="again" autocomplete="new-password" inputmode="numeric" maxlength="12"></label><p class="muted">اتركه فارغًا لعرض الإجابات دون رقم. احتفظ بالرقم والرابط لتصحيح الحل من «مراجعة المشرف». الحماية تخص هذا الرابط فقط، ويمكن الوصول للأسئلة نفسها عبر روابط تدريب أخرى.</p>'+clickBtn('generate','إنشاء رابط الطالب'))+
    '<div id="share" hidden><label>رابط الطالب<input readonly dir="ltr" id="shareUrl"></label>'+clickBtn('copy','نسخ الرابط')+'</div><p role="status" id="notice"></p></section>';
  }
  function banner(){
    if(!invited)return '<div class="card"><h2>تدريب حر</h2><p>اختر نموذجًا للتدريب دون تسجيل أو بريد.</p>'+clickBtn('setup','إعداد اختبار بإشراف ولي الأمر أو المعلم')+'</div>';
    let h='<section class="card setup"><h2>اختبار بإشراف</h2>';
    if(manual)h+=accessBox(false)+'<p>تُرسل الإجابات عبر تطبيق البريد إلى <bdi>'+esc(recipient)+'</bdi>. تأكد أنك تعرف المستلم قبل الإرسال.</p>';
    else {
      h+='<p>عند التسليم تُرسل إجاباتك واسمك للمشرف الذي أنشأ هذا الرابط. استخدم رمزًا أو اسمًا أول فقط.</p>';
      if(profile.owner||['pin','open'].includes(profile.mode)){
        h+=choose(false);
        if(!profile.owner&&profile.mode==='pin')h+='<label>رقم المشرف السري<input type="password" id="reviewPin" autocomplete="off"></label>';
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
    if(action==='return'){const back=!!review&&scoped;review='';page='home';if(!back)S.view=null;render(false);return;}
    let msg=$('#notice');b.disabled=true;
    try{
      msg.textContent='جارٍ التنفيذ…';
      if(action==='linkReview'){await readLink();return;}
      if(action==='verify'||action==='generate'){
        const email=field('address');
        if(!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)||email.length>150)throw Error('أدخل بريدًا صحيحًا.');
        if(action==='verify'){
          proofId=(await api('request',{email})).id;
          $('#address').readOnly=true;$('#verifyBox').hidden=false;msg.textContent='أدخل الرمز الذي أرسلناه إلى بريدك خلال عشر دقائق.';return;
        }
        const u=new URL(location.pathname,location.origin),exam=field('pick');
        if(endpoint){
          const mode=field('mode'),pin=field('secret');
          if(mode==='pin'&&pin.length<6)throw Error('اكتب ستة رموز على الأقل.');
          let d=await api('create',{email,id:proofId,code:field('otp'),exam,mode,proof:mode==='pin'?await digest(pin):'',name:field('student')});
          u.searchParams.set('test',d.key);$('#secret').value='';$('#verifyBox').hidden=true;
        }else {
          const pin=digits(field('createPin'));
          if(pin&&!/^\d{6,12}$/.test(pin))throw Error('اكتب من ٦ إلى ١٢ رقمًا أو اترك الخانة فارغة.');
          if(pin&&pin!==digits(field('again')))throw Error('الرقمان غير متطابقين.');
          const salt=hex(crypto.getRandomValues(new Uint8Array(16)));
          const out=await gate('create',exam,salt,pin);
          if(msg!==$('#notice'))return;
          if(!/^[0-9a-f]{64}$/.test(out.tag))throw Error('تعذر إنشاء الرابط.');
          u.search=new URLSearchParams({practiceLink:exam,to:email,gate:(pin?'p':'o')+salt+out.tag}).toString();
          $('#again').value=$('#createPin').value='';$('#againRow').hidden=true;
        }
        if(!$('#enableHelp').checked)u.searchParams.set('aids','0');share=u.href;$('#shareUrl').value=share;$('#share').hidden=false;msg.textContent='الرابط جاهز للمشاركة.';return;
      }
      if(action==='copy'){$('#shareUrl').select();await navigator.clipboard.writeText(share);msg.textContent='تم نسخ رابط الطالب.';return;}
      if(action==='close'){
        if(!confirm('هل تريد إيقاف هذا الرابط لجميع الطلاب؟')){msg.textContent='';return;}
        await api('close',{owner});$('#app').textContent='تم إيقاف الرابط.';return;
      }
      if(action==='review'){
        const exam=field('pick'),o=await api('answers',{exam,owner,proof:$('#reviewPin')?await digest(field('reviewPin')):''});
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
  document.addEventListener('change',e=>{if(e.target.id==='mode')$('#secretRow').hidden=e.target.value!=='pin'});
  async function begin(){
    if(!invited)return start(null);
    try{
      if(manual&&!test){
        if(scoped&&!/^[po][0-9a-f]{96}$/.test(token))throw Error();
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
  var hot = window.claude && window.claude.hot;
  if (hot && hot.ready) hot.ready(function (d) { start(d && d.S ? d : null); }); else begin();
})();

