/* اختبارات الرياضيات - الخامس الابتدائي: برنامج مستقل بلا خادم. */
(function () {
  'use strict';
  var EX = window.EXAMS || [];
  var STORE = 'math5-exams-v1';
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
  var LES = [{"id": "1-1", "ch": "الفصل الأول: القيمة المنزلية", "ln": "الدرس ١-١: القيمة المنزلية ضمن البلايين", "a": 13, "b": 15}, {"id": "1-2", "ch": "الفصل الأول: القيمة المنزلية", "ln": "الدرس ١-٢: المقارنة بين الأعداد", "a": 16, "b": 21}, {"id": "1-3", "ch": "الفصل الأول: القيمة المنزلية", "ln": "الدرس ١-٣: تمثيل الكسور العشرية", "a": 22, "b": 24}, {"id": "1-4", "ch": "الفصل الأول: القيمة المنزلية", "ln": "الدرس ١-٤: القيمة المنزلية ضمن أجزاء الألف", "a": 25, "b": 28}, {"id": "1-5", "ch": "الفصل الأول: القيمة المنزلية", "ln": "الدرس ١-٥: مقارنة الكسور العشرية", "a": 30, "b": 32}, {"id": "1-6", "ch": "الفصل الأول: القيمة المنزلية", "ln": "الدرس ١-٦: ترتيب الأعداد والكسور العشرية", "a": 33, "b": 37}, {"id": "2-1", "ch": "الفصل الثاني: الجمع والطرح", "ln": "الدرس ٢-١: تقريب الأعداد والكسور العشرية", "a": 47, "b": 49}, {"id": "2-2", "ch": "الفصل الثاني: الجمع والطرح", "ln": "الدرس ٢-٢: تقدير نواتج الجمع والطرح", "a": 50, "b": 53}, {"id": "2-3", "ch": "الفصل الثاني: الجمع والطرح", "ln": "الدرس ٢-٣: خطة حل المسألة: الحل عكسيًّا", "a": 54, "b": 55}, {"id": "2-4", "ch": "الفصل الثاني: الجمع والطرح", "ln": "الدرس ٢-٤: جمع الكسور العشرية وطرحها", "a": 57, "b": 62}, {"id": "2-5", "ch": "الفصل الثاني: الجمع والطرح", "ln": "الدرس ٢-٥: خصائص الجمع", "a": 64, "b": 66}, {"id": "2-6", "ch": "الفصل الثاني: الجمع والطرح", "ln": "الدرس ٢-٦: الجمع والطرح ذهنيًّا", "a": 67, "b": 70}, {"id": "3-1", "ch": "الفصل الثالث: الضرب", "ln": "الدرس ٣-١: أنماط الضرب", "a": 77, "b": 81}, {"id": "3-2", "ch": "الفصل الثالث: الضرب", "ln": "الدرس ٣-٢: خاصية التوزيع", "a": 82, "b": 85}, {"id": "3-3", "ch": "الفصل الثالث: الضرب", "ln": "الدرس ٣-٣: تقدير نواتج الضرب", "a": 86, "b": 89}, {"id": "3-4", "ch": "الفصل الثالث: الضرب", "ln": "الدرس ٣-٤: الضرب في عدد من رقم واحد", "a": 90, "b": 93}, {"id": "3-6", "ch": "الفصل الثالث: الضرب", "ln": "الدرس ٣-٦: الضرب في عدد من رقمين", "a": 97, "b": 99}, {"id": "3-7", "ch": "الفصل الثالث: الضرب", "ln": "الدرس ٣-٧: خصائص الضرب", "a": 100, "b": 102}, {"id": "4-1", "ch": "الفصل الرابع: القسمة", "ln": "الدرس ٤-١: أنماط القسمة", "a": 111, "b": 113}, {"id": "4-2", "ch": "الفصل الرابع: القسمة", "ln": "الدرس ٤-٢: تقدير نواتج القسمة", "a": 114, "b": 117}, {"id": "4-3", "ch": "الفصل الرابع: القسمة", "ln": "الدرس ٤-٣: القسمة على عدد من رقم واحد", "a": 118, "b": 122}, {"id": "4-4", "ch": "الفصل الرابع: القسمة", "ln": "الدرس ٤-٤: القسمة على عدد من رقمين", "a": 124, "b": 127}, {"id": "4-6", "ch": "الفصل الرابع: القسمة", "ln": "الدرس ٤-٦: تفسير باقي القسمة", "a": 130, "b": 135}, {"id": "5-1", "ch": "الفصل الخامس: العبارات الجبرية والمعادلات", "ln": "الدرس ٥-١: عبارات الجمع والطرح الجبرية", "a": 143, "b": 145}, {"id": "5-3", "ch": "الفصل الخامس: العبارات الجبرية والمعادلات", "ln": "الدرس ٥-٣: عبارات الضرب والقسمة الجبرية", "a": 148, "b": 152}, {"id": "5-5", "ch": "الفصل الخامس: العبارات الجبرية والمعادلات", "ln": "الدرس ٥-٥: جداول الدوال", "a": 156, "b": 161}, {"id": "5-6", "ch": "الفصل الخامس: العبارات الجبرية والمعادلات", "ln": "الدرس ٥-٦: ترتيب العمليات", "a": 162, "b": 165}, {"id": "5-7", "ch": "الفصل الخامس: العبارات الجبرية والمعادلات", "ln": "الدرس ٥-٧: معادلات الجمع والطرح", "a": 166, "b": 171}, {"id": "5-8", "ch": "الفصل الخامس: العبارات الجبرية والمعادلات", "ln": "الدرس ٥-٨: معادلات الضرب", "a": 172, "b": 176}, {"id": "6-1", "ch": "الفصل الخامس: الكسور الاعتيادية", "ln": "الدرس ٦-١: القسمة والكسور الاعتيادية", "a": 183, "b": 185}, {"id": "6-2", "ch": "الفصل الخامس: الكسور الاعتيادية", "ln": "الدرس ٦-٢: الكسور غير الفعلية", "a": 186, "b": 191}, {"id": "6-4", "ch": "الفصل الخامس: الكسور الاعتيادية", "ln": "الدرس ٦-٤: الأعداد الكسرية", "a": 194, "b": 196}, {"id": "6-5", "ch": "الفصل الخامس: الكسور الاعتيادية", "ln": "الدرس ٦-٥: مقارنة الكسور الاعتيادية والأعداد الكسرية", "a": 198, "b": 200}];
  var OUT = { id: 'out', ch: 'خارج المقرر', ln: 'أسئلة لا يوجد لها مصدر في الكتاب', a: 0, b: 0, none: true };
  var NA = { id: 'na', ch: 'غير محدد', ln: 'صفحة المصدر غير محددة', a: 0, b: 0, none: true };

  /* ---------- أدوات ---------- */
  var UC = {};
  var DIG = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/\d/g, function (d) { return DIG[d]; }); }
  function mathHtml(t) {
    return t.replace(/\[\[([٠-٩0-9]+)\]\]/g,'<u>$1</u>').replace(/\{\{([^{}]+)\}\}/g, function (m, x) {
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
  function examTitle(ex) { return ex.teacher || ex.claude ? ex.title : 'النموذج ' + ar(parseInt(ex.id, 10)); }
  function imageFolder(ex,file) {
    const source=ex.teacher && /^m([1-5])-/.exec(file);
    return source?'0'+source[1]:ex.id;
  }
  // Reuse the five source papers without duplicating their questions in custom tests.
  function teacherExam(){
    // Source PDF page order, with one repeated additive identity question omitted.
    const pages=[
      ['01',3,4],['02',1,1],['02',2,2],['01',1,2],['05',1,7],
      ['03',1,3],['04',1,1],['04',2,6],['03',1,1]
    ];
    const bank=[];
    pages.forEach(([id,first,last],index)=>{
      const page=index+1;
      for(const item of itemsOf(examById(id))){
        const [section,n]=item.id.split('-').map(Number);
        if(section<first||section>last)continue;
        if(page===4&&item.id==='1-6')continue;
        if(page===6&&section===1&&n<8)continue;
        if(page===9&&n>7)continue;
        const it={...item,id:id+'-'+item.id,dup:null,sourcePage:page};
        if(it.id==='05-7-1')it.text='حوّل الكسر إلى عدد كسري. '+it.text;
        if(it.id==='05-7-2')it.text='حوّل العدد الكسري إلى كسر غير فعلي. '+it.text;
        if(it.id==='05-5-1'||it.id==='05-5-2'||it.id==='05-5-3'||it.id==='05-5-4')it.text='قارن بين العددين. '+it.text;
        bank.push(it);
      }
    });
    for(let offset=0;offset<bank.length;offset+=20){
      const sections=[],number=offset/20+1;
      bank.slice(offset,offset+20).forEach((it,i)=>{
        it.lb=String(i+1);
        const title='صفحة '+ar(it.sourcePage)+' من أوراق المعلم';
        if(!sections.length||sections.at(-1).title!==title)
          sections.push({n:sections.length+1,title,parts:[{items:[]}]});
        sections.at(-1).parts[0].items.push(it);
      });
      EX.push({id:String(5+number).padStart(2,'0'),title:'نموذج معلم ('+ar(number)+')',teacher:true,official:false,sections});
    }
  }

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
  function numeric(s){
    var t=String(s??'').trim().replace(/[٠-٩]/g,d=>String(DIG.indexOf(d))).replace(/[۰-۹]/g,d=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/[٫،,]/g,'.').replace(/−/g,'-').replace(/٬/g,'');
    return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(t)?Number(t):null;
  }
  function fillOk(v, acc) {
    var raw=String(v??'').trim(),n=norm(raw),nv=numeric(raw); if(!n)return false;
    return acc.some(function(a){
      var av=numeric(a);
      if(av!==null)return nv!==null&&nv===av;
      var x=norm(a);
      if(/[=+−-]/.test(raw)||/[=+−-]/.test(String(a)))return raw.replace(/[٠-٩]/g,d=>String(DIG.indexOf(d))).replace(/[۰-۹]/g,d=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/−/g,'-').replace(/\s/g,'')===String(a).replace(/[٠-٩]/g,d=>String(DIG.indexOf(d))).replace(/[۰-۹]/g,d=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/−/g,'-').replace(/\s/g,'');
      return n===x||stripAl(n)===stripAl(x);
    });
  }
  function attemptItem(it, att) {
    if (!att) return it;
    if (!att.mobile && it.original) return it.original;
    return att.mobile && att.mathRevision !== 2 && it.previousAdaptation ? it.previousAdaptation : it;
  }
  function photoEligible(it){return ['text','fill','cells'].includes((it.original||it).type);}
  function hasPhoto(att,id){return !!(att&&((att.pics&&att.pics[id]&&att.pics[id].length)||(att.photoIds||[]).includes(id)));}
  function gradeUnit(u, att) {
    var it = attemptItem(u.item, att), k = it.k, a = att.ans || {}; if(hasPhoto(att,it.id)&&!String(a[u.uid]||'').trim()){var ph=att.self&&att.self[u.uid];return ph===1?1:ph===0?0:null;}
    if (it.type === 'mcq') return a[it.id] === k.a ? 1 : 0;
    if (it.type === 'tf') return a[it.id] === k.a ? 1 : 0;
    if (it.type === 'fill') { if (att.man && att.man[u.uid]) return 1; return fillOk(a[it.id], k.accept && k.accept.length ? k.accept : [k.a]) ? 1 : 0; }
    if (it.type === 'cells') { if (att.man && att.man[u.uid]) return 1; return fillOk(a[u.uid], (k.accept && k.accept[u.i]) || [k.a[u.i]]) ? 1 : 0; }
    if (it.type === 'match') return a[u.uid] === k.a[u.i] ? 1 : 0;
    var s = att.self && att.self[u.uid];
    return s === 1 ? 1 : s === 0 ? 0 : !String(a[it.id]||'').trim() ? 0 : fillOk(a[it.id],[k.a]) ? 1 : null;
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

  /* ---------- رمز الإجابات ---------- */
  function b64d(b) { var r = atob(b), u = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) u[i] = r.charCodeAt(i); return u; }
  /* رمز الإجابات: ما يرسله الطالب للمشرف (إجاباته فقط، بلا أي مفتاح) */
  function encodeAtt(att) {
    var a = {}; Object.keys(att.ans || {}).forEach(function (k) { if (String(att.ans[k]).trim()) a[k] = att.ans[k]; });
    var bytes = new TextEncoder().encode(JSON.stringify({ v: 1, mobile:att.mobile, mathRevision:att.mathRevision, n: att.name, e: att.exam, t: att.ts, a: a, photos:[...new Set([...(att.photoIds||[]),...Object.keys(att.pics||{}).filter(id=>att.pics[id].length)])] })), bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function decodeAtt(code) {
    var o = JSON.parse(new TextDecoder().decode(b64d(String(code).replace(/\s+/g, ''))));
    if (!o || o.v !== 1 || !examById(o.e) || !o.a || typeof o.a !== 'object') throw new Error('bad');
    var a = {}; const allowed=new Set(units(examById(o.e)).map(u=>u.uid));Object.keys(o.a).slice(0,400).forEach(k=>{if(allowed.has(k))a[k]=String(o.a[k]).slice(0,2000)});
    return {photoIds:Array.isArray(o.photos)?o.photos.filter(id=>itemsOf(examById(o.e)).some(i=>i.id===id&&photoEligible(i))):[], mobile:o.mobile, mathRevision:o.mathRevision===2?2:undefined, name: String(o.n || '').slice(0, 60), exam: o.e, ts: String(o.t || ''), ans: a, self: {}, man: {} };
  }
  function ansText(it, att) {
    if(hasPhoto(att,it.id)&&!String(att.ans[it.id]||'').trim())return 'إجابة مصوّرة (راجع الملف المرفق)';
    it = attemptItem(it, att);
    var a = att.ans || {}, v = a[it.id] || '';
    if (it.type === 'mcq') { var o = it.options.filter(function (x) { return x.k === v; })[0]; return o ? o.k + ' - ' + o.t : '(بلا إجابة)'; }
    if (it.type === 'cells') return it.labels.map(function (l, i) { return (a[it.id + '.' + i] || '—'); }).join(' | ');
    if (it.type === 'match') return it.rows.map(function (r, i) { return ar(r.n) + '←' + (a[it.id + '.' + i] || '—'); }).join('  ');
    return v || '(بلا إجابة)';
  }
  function submitText(att, ex) {
    var t = 'إجابات الطالب: ' + att.name + '\n' + examTitle(ex) + ' - الرياضيات الخامس الابتدائي\n\n';
    itemsOf(ex).forEach(function (it) { it = attemptItem(it, att); t += idLabel(it.id) + ') ' + String(it.text || '').replace(/\s+/g, ' ').slice(0, 70) + '\n   إجابة الطالب: ' + ansText(it, att) + '\n'; });
    t += '\n--- رمز الإجابات (للمشرف: الصقه في قسم «المشرف» ليظهر التصحيح) ---\n' + encodeAtt(att) + '\n';
    return t;
  }
  function resultText(att, ex, r) {
    var lv = level(r.pct), t = 'نتيجة الطالب: ' + att.name + ' - ' + examTitle(ex) + '\nالنسبة: ' + ar(r.pct) + '٪ (' + lv.n + ') - صحيحة ' + ar(r.ok) + '، خاطئة ' + ar(r.bad) + '\n\nالأداء حسب الدروس:\n';
    Object.keys(r.byL).forEach(function (k) { var L = r.byL[k]; if (L.n) t += '- ' + (L.les.none ? L.les.ch : L.les.ch.split(':')[0] + ' · ' + L.les.ln) + ': ' + ar(Math.round(L.ok / L.n * 100)) + '٪\n'; });
    var g = guidance(r.byL); t += '\nتوجيه المراجعة (من الأضعف):\n';
    if (!g.length) t += '- لا توجد دروس تحتاج مراجعة عاجلة.\n';
    g.forEach(function (x, i) { t += ar(i + 1) + '. ' + x.les.ch + ' - ' + x.les.ln + ' (ص ' + ar(x.les.a) + '–' + ar(x.les.b) + ')' + (x.pages.length ? ' - صفحات أخطائه: ' + x.pages.map(ar).join('، ') : '') + '\n'; });
    t += '\nالأسئلة التي أخطأ فيها:\n';
    itemsOf(ex).forEach(function (it) {
      var bad = units(ex).filter(function (u) { return u.item === it && r.g[u.uid] === 0; }).length; if (!bad) return;
      it = attemptItem(it, att);
      var k = it.k, right = it.type === 'mcq' ? (it.options.filter(function (o) { return o.k === k.a; })[0] || {}).t : it.type === 'match' ? it.rows.map(function (rw, i) { return ar(rw.n) + '←' + k.a[i]; }).join('  ') : it.type === 'cells' ? k.a.join(' | ') : k.a;
      t += '\n' + idLabel(it.id) + ') ' + String(it.text || '').replace(/\s+/g, ' ').slice(0, 90) + '\n   إجابته: ' + ansText(it, att) + '\n   الصحيحة: ' + (it.type === 'mcq' ? k.a + ' - ' : '') + right + (k.ex && typeof k.ex === 'string' ? '\n   الشرح: ' + k.ex : '') + (it.pg ? '\n   المصدر: ' + pgText(Array.isArray(it.pg) ? it.pg.join('، ') : it.pg) : '') + '\n';
    });
    return t;
  }

  /* ---------- الحالة ---------- */
  var S = { tab: 'questions', name: '', cur: null, resId: null, rf: 'bad', aex: null, alf: 'all', rn: '' };
  var ATT = [];
  try { ATT = JSON.parse(localStorage.getItem(STORE) || '[]') || []; S.name = localStorage.getItem(STORE + '-name') || ''; } catch (e) { ATT = []; }
  function photoWarn(){if(!$('#warn'))document.body.insertAdjacentHTML('afterbegin','<div id="warn" class="note">لم يتمكن المتصفح من حفظ الصور. نزّل ملف الحل قبل إغلاق الصفحة.</div>')}
  function persistPictures(c){if(!c||!c.pictureKey)return;ExamTools.photoWrite(c.pictureKey,c.pics||{}).catch(photoWarn);}
  function getAttached(){return Promise.all(ATT.filter(a=>a.pictureKey).map(async a=>{try{a.pics=await ExamTools.photoRead(a.pictureKey);}catch{photoWarn()}}));}
  function photoPackage(att){return {version:2,subject:'math5',code:encodeAtt(att),pics:att.pics||{}};}
  function photoImport(raw){let o=JSON.parse(raw);if(o.version!==2||o.subject!=='math5'||typeof o.code!=='string')throw Error('bad');let a=decodeAtt(o.code);a.pics=ExamTools.cleanPics(o.pics,new Set(itemsOf(examById(a.exam)).filter(photoEligible).map(i=>i.id)));return a;}
  function photoAdd(c,id,d){if(!c.pics)c.pics={};let l=c.pics[id]||=[];if(l.length<6&&ExamTools.validImage(d))l.push(d);else return false;persistPictures(c);save(c.key,c);return true;}
  function photoControl(it,c){return photoEligible(it)?ExamTools.picHTML(it.id,(c.pics||{})[it.id]||[])+(((c.pics||{})[it.id]||[]).length?'<button type="button" class="btn alt sm" data-photo-only="'+esc(it.id)+'">اعتماد الصورة بدل الإجابة الرقمية</button>':''):'';}
  function persist() {
    try { localStorage.setItem(STORE, JSON.stringify(ATT,(k,v)=>k==='pics'?undefined:v)); localStorage.setItem(STORE + '-name', S.name || ''); } catch (e) { /* التخزين غير متاح */ }
    snap();
  }
  function snap() { try { if (window.claude && window.claude.hot) window.claude.hot.snapshot(function () { return { S: S, ATT: ATT }; }); } catch (e) { /* لا شيء */ } }
  function attFor(name, id) { for (var i = 0; i < ATT.length; i++) if (ATT[i].name === name && ATT[i].exam === id) return ATT[i]; return null; }
  function names() { var n = []; ATT.forEach(function (a) { if (n.indexOf(a.name) < 0) n.push(a.name); }); return n; }

  /* ---------- عرض السؤال ---------- */
  function imgTag(ex, name) { return name ? '<img class="fig" alt="شكل السؤال" src="img/e' + imageFolder(ex,name) + '/' + esc(name) + '">' : ''; }
  function tableTag(t) {
    if (!t) return '';
    var hd = t.head ? '<tr>' + t.head.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr>' : '';
    var ttl = t.title ? '<div class="muted" style="font-weight:700">' + esc(t.title) + '</div>' : '';
    return ttl + '<div class="tw"><table class="t">' + hd +
      (t.rows || []).map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>';
  }
  function head(ex, it, extra) {
    var lb = it.lb !== undefined ? ar(it.lb) : idLabel(it.id);
    var fl = (it.dup ? '<div class="flag dup">⚠ مكرر: ' + esc(it.dup) + '</div>' : '') + (it.out ? '<div class="flag out">⚠ خارج المنهج</div>' : '');
    return (it.sectionTitle?'<div class="sec">'+esc(it.sectionTitle)+'</div>':'')+(it.partInstruction?'<div class="part">'+esc(it.partInstruction)+'</div>':'')+imgTag(ex,it.group)+fl + '<div class="qt"><span class="qn">' + lb + '</span>' + (extra || '') + escBr(it.text || '') + '</div>' + imgTag(ex, it.image) + tableTag(it.table) +
      (it.text2 ? '<div class="qt" style="margin-top:6px">' + escBr(it.text2) + '</div>' : '');
  }
  function matchChoices(it) {
    return '<table class="t"><tr><th style="width:52px">الحرف</th><th>' + esc(it.col2Title) + '</th></tr>' +
      it.choices.map(function (c) { return '<tr><td><b>' + esc(c.k) + '</b></td><td>' + esc(c.t) + '</td></tr>'; }).join('') + '</table>';
  }
  function renderItemForm(ex, it, ans) {
    var h = '<div class="q" id="q-' + esc(it.id) + '"'+(window.ExamInk?ExamInk.attrs(S.cur,it,()=>{if(S.cur)save(S.cur.key,S.cur)},{lang:'ar',attach:photoEligible(it)?function(d){const c=S.cur;if(!c||!photoAdd(c,it.id,d))return false;Object.keys(c.ans).filter(k=>k===it.id||k.startsWith(it.id+'.')).forEach(k=>delete c.ans[k]);save(c.key,c);render(true);return true;}:null}):'')+'>' + head(ex, it);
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
    return h + '</div>';
  }
  function answeredCount(ex, ans, pics) {
    var n = 0; units(ex).forEach(function (u) { if (String(ans[u.item.type === 'match' || u.item.type === 'cells' ? u.uid : u.item.id] || '').trim() || (pics&&pics[u.item.id]&&pics[u.item.id].length)) n++; });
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
  function offBadge(it) { return it.k.off ? '' : '<div class="note">إجابة مقترحة غير مأخوذة من مفتاح مرفق - راجعها المعلم</div>'; }
  function mark(g) { return g === 1 ? '✓' : g === 0 ? '✗' : '…'; }

  /* att == null: وضع «الإجابات» (الإجابة الصحيحة فقط). */
  function reviewItem(ex, it, att, r) {
    var us = units(ex).filter(function (u) { return u.item === it; });
    it = attemptItem(it, att); var k = it.k, a = att ? att.ans : {};
    var st = 'q';
    if (att) { var gs = us.map(function (u) { return r.g[u.uid]; }); st += gs.indexOf(0) >= 0 ? ' bad' : gs.indexOf(null) >= 0 ? '' : ' good'; }
    var h = '<div class="' + st + '">' + head(ex, it);
    var mine = att ? (a[it.id] || '') : '';
    if (it.type === 'mcq') {
      h += it.options.map(function (o) {
        var c = ''; if (o.k === k.a) c = ' right'; else if (att && mine === o.k) c = ' wrong';
        return '<div class="opt' + c + '"><span class="k">' + esc(o.k) + '</span><span>' + esc(o.t) + '</span>' + (o.k === k.a ? '<b> ✓</b>' : (att && mine === o.k ? '<b> ✗ إجابتك</b>' : '')) + '</div>';
      }).join('');
      if (att && !mine && !hasPhoto(att,it.id)) h += '<div class="mine">لم تجب عن هذا السؤال.</div>';
      if (k.ex) h += '<div class="why">' + esc(k.ex) + '</div>';
    } else if (it.type === 'tf') {
      if (att) h += mine === k.a ? '' : '<div class="mine">إجابتك: ' + esc(mine || 'لم تجب') + '</div>';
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
      h += '<div class="ans">الإجابة النموذجية: ' + escBr(k.a) + '</div>';
      if (k.note) h += '<div class="note">' + esc(k.note) + '</div>';
      if (k.ex) h += '<div class="why">' + esc(k.ex) + '</div>';
      if (att && mine && !hasPhoto(att,it.id)) {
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
    if(att&&hasPhoto(att,it.id)){
      h+='<div class="note">الحل المصوّر: '+(us.some(u=>r.g[u.uid]===null)?'بانتظار تقييم يدوي':us.some(u=>String(a[u.uid]||'').trim())?'أُرفق بالإضافة إلى الإجابة النصية.':'تم التقييم اليدوي')+'</div>';
      if(att.pics&&att.pics[it.id]&&att.pics[it.id].length){h+=ExamTools.reviewPhotos(att.pics[it.id]);h+=us.filter(u=>!String(a[u.uid]||'').trim()).map(u=>'<div class="row"><span>تقييم البند '+esc(u.uid)+'</span><button class="btn sm '+(r.g[u.uid]===1?'':'alt')+'" data-act="self" data-u="'+esc(u.uid)+'" data-v="1">صحيحة</button><button class="btn sm '+(r.g[u.uid]===0?'':'alt')+'" data-act="self" data-u="'+esc(u.uid)+'" data-v="0">خاطئة</button></div>').join('');}
      else h+='<div>استورد ملف الإجابات والصور لمشاهدة الصورة.</div>';
    }
    if(k.img)h+=imgTag(ex,k.img);
    h += offBadge(it) + srcLine(it);
    return h + '</div>';
  }

  /* ---------- الشاشات ---------- */
  function homeView() {
    var h = '<h2>قسم الأسئلة</h2><div class="card"><label for="nm"><b>اسم الطالب</b></label><input type="text" id="nm" value="' + esc(S.name) + '" placeholder="اكتب اسمك هنا" autocomplete="name"><div class="muted">يُحفظ الاسم والنتائج في هذا المتصفح فقط، ولا تُرسل إلى أي جهة.</div><div id="nmerr" class="note" hidden>اكتب اسم الطالب أولاً ثم اختر النموذج.</div></div>';
    h+='<div class="card"><label>بريد ولي الأمر أو المعلم (اختياري)<input type="email" dir="ltr" class="field" id="recipient" placeholder="name@example.com"></label><label>طريقة الحل<select class="field" id="mode"><option value="practice">تدريب مع المساعدات</option><option value="timed">اختبار بمؤقت دون مساعدات</option></select></label><label id="duration" hidden>المدة بالدقائق<select id="mins"><option>15</option><option selected>30</option><option>45</option><option>60</option><option>90</option></select></label>يُحفظ تقدمك تلقائيًا. للمتابعة اختر نفس الاسم والنموذج.</div>'+(examById(target)?'<a href="./">عرض جميع النماذج</a>':'');
    h += '<div class="grid">' + (examById(target)?[examById(target)]:EX.slice().sort((a,b)=>Number(!!b.teacher)-Number(!!a.teacher))).map(function (ex) {
      var us = units(ex).length, att = S.name ? attFor(S.name, ex.id) : null, rs = att && KEYS_OK ? result(ex, att) : null;
      return '<div class="card exc"><div class="nm">' + examTitle(ex) + (ex.official ? '<span class="chip ok">مفتاح مرفق</span>' : '<span class="chip warn">إجابات مقترحة</span>') + '</div>' +
        (ex.claude?'<div class="muted">نماذج كلود · أسئلة تدريبية جديدة</div>':'')+(ex.teacher?'<div class="muted">'+ar(itemsOf(ex).length)+' سؤالًا حسب ترتيب المرفق</div>':'') +
        '<div class="muted">' + ar(us) + ' بنداً للتصحيح</div>' +
        (att && !KEYS_OK ? '<div style="margin:6px 0"><span class="chip ok">تم الإنهاء</span></div>' : '') + (rs ? '<div style="margin:6px 0"><span class="chip ' + (rs.pct >= 80 ? 'ok' : rs.pct >= 50 ? 'warn' : 'bad') + '">آخر نتيجة ' + ar(rs.pct) + '٪</span></div>' : '<div style="height:12px"></div>') +
        '<div class="row"><button class="btn sm" data-act="start" data-ex="' + ex.id + '">' + (rs ? 'أعد الحل' : 'ابدأ الحل') + '</button>' +
        (att ? '<button class="btn alt sm" data-act="viewres" data-ex="' + ex.id + '">' + (KEYS_OK ? 'عرض النتيجة' : 'إرسال الإجابات') + '</button>' : '') + '</div>'+extra(ex)+'</div>';
    }).join('') + '</div>';
    if (!examById(target)) h += '<h2 style="margin-top:22px">تحميل ملفات النماذج الأصلية (Word و PDF)</h2><div class="card"><div class="muted">كل نموذج في ملفين: الأسئلة والإجابة، بصيغة Word أو PDF.</div><div class="grid" style="margin-top:8px">' + EX.filter(e=>!e.teacher).map(function (ex) {
      var n = ex.id, nm = 'اختبار رياضيات الخامس ف1 - ' + (examTitle(ex));
      return '<div class="card exc"><div class="nm">' + (examTitle(ex)) + '</div><div class="row"><a class="btn sm" href="downloads/m5-' + n + '-q.docx" download="' + nm + ' - نموذج الأسئلة.docx">أسئلة Word</a><a class="btn alt sm" href="downloads/m5-' + n + '-a.docx" download="' + nm + ' - نموذج الإجابة.docx">إجابة Word</a></div><div class="row" style="margin-top:6px"><a class="btn sm" href="downloads/m5-' + n + '-q.pdf" target="_blank" rel="noopener">أسئلة PDF</a><a class="btn alt sm" href="downloads/m5-' + n + '-a.pdf" target="_blank" rel="noopener">إجابة PDF</a></div></div>';
    }).join('') + '</div><div class="row" style="margin-top:10px"><a class="btn sm" href="downloads/math5-all-word-files.zip" download="رياضيات الخامس - كل ملفات Word.zip">تحميل كل Word (مضغوط)</a><a class="btn sm" href="downloads/math5-all-pdf-files.zip" download="رياضيات الخامس - كل ملفات PDF.zip">تحميل كل PDF (مضغوط)</a></div></div>';

    return h + '<div class="card builder-entry"><h3>اختبارات ذكية</h3><div class="row"><button class="btn" data-exam-builder="builder">إنشاء اختبار مخصص</button><button class="btn alt" data-exam-builder="errors">اختبار من أخطاء الطالب</button></div></div>';
  }
  function examView() {
    var c = S.cur, ex = examById(c.id), tot = units(ex).length;
    var h = '<div class="row" style="justify-content:space-between"><h2>' + examTitle(ex) + ' - ' + esc(S.name) + '</h2><button class="btn alt sm" data-act="home">رجوع للنماذج</button></div>';
    h += '<div class="prog"><div class="row" style="justify-content:space-between"><span>أجبت عن <b id="pc">' + ar(answeredCount(ex, c.ans, c.pics)) + '</b> من ' + ar(tot) + '</span></div><div class="bar"><i id="pb" style="width:' + Math.round(answeredCount(ex, c.ans, c.pics) / tot * 100) + '%"></i></div></div>';
    h+=screen(ex,c);
    return h;
  }
  function curAtt() { return S.tab === 'supervisor' ? (REV ? REV.att : null) : attFor(S.name, S.resId); }
  function sendPanel(kind) {
    return '<div class="card"><h3>' + (kind === 'submit' ? 'إرسال إجاباتي إلى المشرف' : 'إرسال النتيجة والتصحيح بالبريد') + '</h3>' +
      '<label for="mailto">البريد الإلكتروني للمستلم</label><input type="text" inputmode="email" dir="ltr" id="mailto" placeholder="name@example.com" autocomplete="off">' +
      '<div class="muted">يُستخدم العنوان لهذه الرسالة فقط، ولا يُحفظ في الصفحة ولا في أي مكان.</div>' +
      '<div class="row" style="margin-top:8px"><button class="btn" data-act="mail" data-kind="' + kind + '">تجهيز الرسالة</button></div><div id="mst" role="status"></div></div>';
  }
  function resultView() {
    var att = curAtt(), ex = att && examById(att.exam);
    if (!att) { S.view = null; return homeView(); }
    var r = result(ex, att), lv = level(r.pct);
    var h = '<div class="row" style="justify-content:space-between"><h2>نتيجة ' + esc(att.name) + ' - ' + examTitle(ex) + '</h2><button class="btn alt sm" data-act="home">' + (S.tab === 'supervisor' ? 'رمز آخر' : 'رجوع للنماذج') + '</button></div>';
    h += '<div class="card hero"><div class="big">' + ar(r.pct) + '٪</div><div class="lvl" style="color:var(--' + (lv.c === 'h' ? 'ok' : lv.c === 'm' ? 'warn' : 'bad') + ')">' + lv.n + '</div><div>' + esc(lv.t) + '</div>' +
      '<div class="stats"><span class="stat">صحيحة: ' + ar(r.ok) + '</span><span class="stat">خاطئة: ' + ar(r.bad) + '</span>' + (r.pend ? '<span class="stat">بانتظار التقييم: ' + ar(r.pend) + '</span>' : '') + '</div>' +
      (r.pend ? '<div class="note">' + ar(r.pend) + ' بندًا كتابيًا أو مصورًا ينتظر التقييم اليدوي؛ النسبة مؤقتة.</div>' : '') + '</div>';
    h += lessonsBlock(r.byL, true);
    h += '<h2>أسئلتك</h2><div class="tabs"><button data-act="rf" data-v="bad" aria-pressed="' + (S.rf === 'bad') + '">الأخطاء وما ينتظر التقييم</button><button data-act="rf" data-v="all" aria-pressed="' + (S.rf === 'all') + '">كل الأسئلة</button></div>';
    var n = 0;
    itemsOf(ex).forEach(function (it) {
      var gs = units(ex).filter(function (u) { return u.item === it; }).map(function (u) { return r.g[u.uid]; });
      var show = S.rf === 'all' || gs.indexOf(0) >= 0 || gs.indexOf(null) >= 0;
      if (show) { n++; h += reviewItem(ex, it, att, r); }
    });
    if (!n) h += '<div class="card empty">ما شاء الله! لا توجد أخطاء في هذا النموذج.</div>';
    h += '<div class="card"><button class="btn alt" data-act="package">تحميل ملف الإجابات والصور</button><div class="muted">أرسل الملف للمشرف لاستيراد الصور وتقييمها.</div></div>'+btn('reportPrint','طباعة النتيجة أو حفظ PDF')+sendPanel('result');
    return h + '<div class="card"><button class="btn" data-exam-builder="errors">🎯 تدريب من أخطاء الطالب</button></div>';
  }
  function sentView() {
    var att = attFor(S.name, S.resId), ex = examById(S.resId); if (!att) return homeView();
    return '<div class="row" style="justify-content:space-between"><h2>تم حفظ إجاباتك - ' + examTitle(ex) + '</h2><button class="btn alt sm" data-act="home">رجوع للنماذج</button></div>' +
      '<div class="card hero"><div class="lvl" style="color:var(--ok)">أحسنت يا ' + esc(att.name) + '!</div><div>أنهيت النموذج. التصحيح عند المشرف (ولي الأمر أو المعلم). أرسل إجاباتك إليه الآن.</div></div>' +
      sendPanel('submit') + '<div class="card"><button class="btn alt" data-act="package">تحميل ملف الإجابات والصور</button></div><div class="card"><h3>رمز الإجابات</h3><div class="muted">إن لم يصل البريد، انسخ هذا الرمز وأرسله بأي وسيلة، فهو كل ما يحتاجه المشرف للتصحيح.</div><textarea readonly id="codebox" dir="ltr" style="font-size:13px">' + esc(encodeAtt(att)) + '</textarea><div class="row" style="margin-top:6px"><button class="btn alt sm" data-act="copycode">نسخ الرمز</button></div><div id="cmsg" class="muted" role="status"></div></div>';
  }
  function supervisorView() {
    if (!KEYS_OK) return '<div class="note">تعذر تحميل الإجابات. حدّث الصفحة.</div>';
    if (S.view === 'review' && REV) return resultView();
    return '<h2>المشرف</h2><div class="card"><h3>إنشاء اختبار مخصص أو علاجي</h3><div class="row"><button class="btn" data-exam-builder="builder">اختيار الفصل والدروس والصفحات</button><button class="btn alt" data-exam-builder="errors">اختبار من أخطاء الطالب</button></div></div><div class="card"><b>استيراد ملف الإجابات والصور</b><div class="muted">اختر ملف الطالب لتقييم الحل المصوّر.</div><label class="btn alt photo-import">فتح ملف الإجابات<input type="file" id="math-import" accept=".json,application/json"></label><div id="math-import-status" role="status"></div></div><div class="card"><b>تصحيح إجابات طالب</b><div class="muted">الصق «رمز الإجابات» الذي أرسله الطالب (من البريد أو الرسالة) ليظهر التصحيح والشرح والتوجيه، ويمكنك إرساله للطالب أو لولي أمره.</div><textarea id="codein" dir="ltr" placeholder="الصق الرمز هنا"></textarea><div class="row" style="margin-top:8px"><button class="btn" data-act="review">عرض التصحيح</button></div><div id="rvmsg" class="note" role="status" hidden></div></div>' +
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
    if (!KEYS_OK) return '<div class="note">تعذر تحميل الإجابات. حدّث الصفحة.</div>';
    var ex = examById(S.aex) || examById(target) || EX[0];
    var h = '<h2>قسم الإجابات</h2><div class="muted">نماذج الإجابة مع الشرح وصفحة المصدر من الكتاب. الأفضل أن تحل النموذج أولاً قبل النظر في الإجابات.</div>';
    h += '<div class="tabs">' + EX.map(function (e) { return '<button data-act="aex" data-v="' + e.id + '" aria-pressed="' + (e.id === ex.id) + '">' + examTitle(e) + '</button>'; }).join('') + '</div>';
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
    d.rows.forEach(function (x) { t += '- ' + examTitle(x.ex) + ': ' + ar(x.r.pct) + '٪\n'; });
    t += '\nالدروس التي تحتاج مراجعة (من الأضعف):\n';
    var g = guidance(d.byL);
    if (!g.length) t += '- لا يوجد\n';
    g.forEach(function (x, i) { t += ar(i + 1) + '. ' + x.les.ch + ' - ' + x.les.ln + ' (' + ar(x.p) + '٪) ص ' + ar(x.les.a) + '–' + ar(x.les.b) + '\n'; });
    return t;
  }
  function reportView() {
    if (!KEYS_OK) return '<div class="note">تعذر تحميل الإجابات. حدّث الصفحة.</div>';
    var ns = names(); if (!S.rn || ns.indexOf(S.rn) < 0) S.rn = (S.name && ns.indexOf(S.name) >= 0) ? S.name : (ns[0] || '');
    var h = '<h2>تقرير الطالب</h2>';
    if (!ns.length) return h + '<div class="card empty">لا توجد نتائج بعد. حُلّ نموذجاً من قسم «الأسئلة» وسيظهر تقريرك هنا.</div>';
    var d = reportData(S.rn), lv = level(d.pct);
    h += '<div class="card"><label for="rn"><b>الطالب</b></label><select id="rn">' + ns.map(function (n) { return '<option' + (n === S.rn ? ' selected' : '') + '>' + esc(n) + '</option>'; }).join('') + '</select></div>';
    h += '<div class="card hero"><div class="muted">النسبة العامة في ' + ar(d.rows.length) + ' من ' + ar(EX.length) + ' نماذج</div><div class="big">' + ar(d.pct) + '٪</div><div class="lvl">' + lv.n + '</div><div>' + esc(lv.t) + '</div></div>';
    h += '<div class="card"><h3>النماذج المحلولة</h3>' + d.rows.map(function (x) {
      return '<div class="lrow"><div class="nm">' + examTitle(x.ex) + '</div><div class="bar"><i class="' + barCls(x.r.pct) + '" style="width:' + x.r.pct + '%"></i></div><b>' + ar(x.r.pct) + '٪</b></div>';
    }).join('') + '</div>';
    h += lessonsBlock(d.byL, true);
    h += '<div class="row" style="margin-top:12px"><button class="btn alt" data-act="copy">نسخ التقرير</button><button class="btn alt" data-act="clear">حذف نتائج هذا الطالب</button></div><div id="rmsg" class="muted" role="status"></div>';
    return h + '<div class="card"><button class="btn" data-exam-builder="errors">🎯 إنشاء اختبار من الأخطاء</button></div>';
  }

  /* ---------- الرسم والأحداث ---------- */
  var NAV = [['questions', 'الأسئلة'], ['answers', 'الإجابات'], ['report', 'تقرير الطالب']].concat([['supervisor', 'المشرف']]);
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
    $('#app').innerHTML = h;refresh();if($('#recipient'))$('#recipient').value=mail;if($('#mailto')&&S.tab==='questions')$('#mailto').value=mail;
    if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
    snap();
  }
  function $(s) { return document.querySelector(s); }
  function setTab(t) { S.tab = t; try { if (location.hash !== '#' + t) location.hash = t; } catch (e) { /* لا شيء */ } render(false); }
  function updateProg() {
    var c = S.cur; if (!c) return; var ex = examById(c.id), n = answeredCount(ex, c.ans, c.pics), tot = units(ex).length;
    var a = $('#pc'), b = $('#pb'); if (a) a.textContent = ar(n); if (b) b.style.width = Math.round(n / tot * 100) + '%';
  }
  function finish(force) {
    var c = S.cur;if(!c)return;if(c.pendingPhotos){if($('#fin'))$('#fin').insertAdjacentHTML('afterbegin','<div class="note">انتظر تجهيز الصور أولًا.</div>');return;} var ex = examById(c.id), left = units(ex).length - answeredCount(ex, c.ans, c.pics);
    if (!force && left===0&&!confirm('هل انتهيت من الحل وتريد التصحيح؟'))return; if (left > 0 && !force) {
      $('#fin').innerHTML = '<div class="note">بقي ' + ar(left) + ' بنداً بدون إجابة، وستُحسب خاطئة. هل تريد الإنهاء الآن؟</div><div class="row"><button class="btn" data-act="finish" data-force="1">نعم، صحّح الآن</button><button class="btn alt" data-act="back">أكمل الحل</button></div>';
      return;
    }
    var old = attFor(c.name, c.id); if (old) ATT.splice(ATT.indexOf(old), 1);
    save(c.key,null);for(const i of itemsOf(ex))try{localStorage.removeItem("ink"+c.run+":"+i.id)}catch{};ATT.push({ mobile:true, mathRevision:c.mathRevision, name: c.name, exam: c.id, ts: new Date().toISOString(), ans: c.ans, pictureKey:c.pictureKey,pics:c.pics||{},photoIds:Object.keys(c.pics||{}).filter(id=>c.pics[id].length),self: {}, man: {} });
    S.cur = null; S.resId = c.id; S.view = KEYS_OK ? 'result' : 'sent'; S.rf = 'bad'; persist(); render(false);
  }
  function sendMail(kind) {
    var st = $('#mst'), to = (($('#mailto') || {}).value || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(to)) { st.innerHTML = '<div class="note">اكتب بريداً إلكترونياً صحيحاً.</div>'; return; }
    var att = kind === 'submit' ? attFor(S.name, S.resId) : curAtt(), ex = examById(att.exam);
    var text = kind === 'submit' ? submitText(att, ex) : resultText(att, ex, result(ex, att));
    var subject = (kind === 'submit' ? 'إجابات الطالب ' : 'نتيجة الطالب ') + att.name + ' - ' + examTitle(ex);
    function fallback(msg) {
      st.innerHTML = '<div class="note">للصور: نزّل ملف الإجابات والصور وأرفقه يدويًا بالبريد.</div><button class="btn alt sm" data-act="package">تحميل ملف الإجابات والصور</button>'+ '<div class="note">' + msg + '</div><textarea readonly id="mtext" style="font-size:14px;min-height:140px">' + esc(text) + '</textarea><div class="row" style="margin-top:6px"><button class="btn alt sm" data-act="copymail">نسخ الرسالة</button><a class="btn alt sm" style="text-decoration:none;display:inline-flex;align-items:center" href="mailto:' + encodeURIComponent(to).replace('%40', '@') + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text) + '">فتح تطبيق البريد</a></div><div class="muted">المرسل إليه: <span dir="ltr">' + esc(to) + '</span></div>';
    }
    if(!CFG.MAIL_ENDPOINT){text=submitText(att,ex)+'\n'+resultText(att,ex,result(ex,att));fallback('افتح تطبيق البريد واضغط إرسال، أو انسخ الرسالة كاملة.'); return; }
    st.innerHTML = '<div class="note">جارٍ الإرسال…</div>';
    fetch(CFG.MAIL_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ to: to, subject: subject, text: text }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (j && j.ok) { st.innerHTML = '<div class="tip good">تم الإرسال. لم يُحفظ البريد في أي مكان.</div>'; var m = $('#mailto'); if (m) m.value = ''; } else fallback('تعذّر الإرسال' + (j && j.err ? ' (' + esc(j.err) + ')' : '') + '. يمكنك نسخ الرسالة وإرسالها يدوياً.'); })
      .catch(function () { fallback('تعذّر الاتصال بخدمة البريد. يمكنك نسخ الرسالة وإرسالها يدوياً.'); });
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tab],[data-act]'); if (!t) return;
    if (t.dataset.tab) return setTab(t.dataset.tab);
    var a = t.dataset.act; if(a==='package'){let at=curAtt();if(at)ExamTools.download(photoPackage(at),'math-'+at.exam+'-answers.json');return;}
    if (a === 'start') {
      var nm = (($('#nm') || {}).value || '').trim(); S.name = nm;
      if (!nm) { var er = $('#nmerr'); if (er) er.hidden = false; var inp = $('#nm'); if (inp) inp.focus(); return; }
      mail=$('#recipient').value.trim();begin(t.dataset.ex,nm).then(()=>{S.view=null;persist();render(false);});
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
    var el = e.target, id = el.dataset && el.dataset.id; if (!id) return;
    if (S.cur) { S.cur.ans[id] = el.value; updateProg();save(S.cur.key,S.cur); snap(); }
  }
  document.addEventListener('input', onInput);
  document.addEventListener('change', function (e) {
    var el = e.target;
    if(el.id==='math-import'){let f=el.files&&el.files[0],st=$('#math-import-status');if(!f)return;if(f.size>100*1024*1024){st.textContent='الملف كبير جدًا.';return;}f.text().then(raw=>{REV={att:photoImport(raw)};S.view='review';S.rf='all';render(false)}).catch(()=>st.textContent='تعذّر استيراد الملف.');}else if(el.dataset.sharedPic){let c=S.cur;if(!c)return;let id=el.dataset.sharedPic,fs=Array.from(el.files||[]).slice(0,Math.max(0,6-((c.pics||{})[id]||[]).length));el.value='';c.pendingPhotos=(c.pendingPhotos||0)+1;let st=$('#shared-ps-'+id);if(st)st.textContent='جارٍ تجهيز الصورة…';Promise.all(fs.map(ExamTools.shrink)).then(ds=>{c.pendingPhotos--;ds.forEach(d=>{if(d)photoAdd(c,id,d)});if(S.cur===c){render(true);let st=$('#shared-ps-'+id);if(st)st.textContent=ds.some(x=>!x)?'تعذر فتح بعض الصور؛ جرّب JPG أو PNG.':'تم إرفاق الصورة.';}});}else if(el.id==='mode')$('#duration').hidden=el.value!=='timed';else if (el.id === 'alf') { S.alf = el.value; render(false); }
    else if (el.id === 'rn') { S.rn = el.value; render(false); }
    else if (el.id === 'nm') { S.name = el.value.trim(); persist(); }
    else onInput(e);
  });
  window.addEventListener('hashchange', function () {
    var h = location.hash.replace('#', ''); if (['questions', 'answers', 'report', 'supervisor'].indexOf(h) >= 0 && h !== S.tab) { S.tab = h; render(false); }
  });

  function start(d) {
    if (d && d.S) { S = d.S; if (d.ATT) ATT = d.ATT; if(S.cur?.key) upgradeDraft(S.cur); }
    var h = location.hash.replace('#', ''); if (['questions', 'answers', 'report', 'supervisor'].indexOf(h) >= 0) S.tab = h;
    getAttached().then(()=>render(false));
  }
const url=new URL(location.href),legacy=/^#go=([^&]+)&to=([A-Za-z0-9_-]+)$/.exec(url.hash),target=url.searchParams.get('model')||(legacy&&legacy[1]),draft=STORE+'-mobile',link=id=>location.origin+location.pathname+'?model='+id;
let mail='',timer;
try{if(legacy&&examById(legacy[1])){let code=legacy[2].replace(/-/g,'+').replace(/_/g,'/');while(code.length%4)code+='=';let address=new TextDecoder().decode(b64d(code));if(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(address))mail=address;}}catch{}

function read(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v,(key,val)=>key==='pics'||key==='pendingPhotos'?undefined:val))}catch{if(!$('#warn'))document.body.insertAdjacentHTML('afterbegin','<div id="warn">تعذر حفظ التقدم على الجهاز</div>')}}
function initMobile(){
 for(const ex of EX)for(const sec of ex.sections)for(const p of sec.parts)for(const it of p.items){
  it.group=p.image; it.sectionTitle=sec.title; it.partInstruction=p.instruction;
 }
}
function upgradeDraft(c){c.mathRevision=2;c.help=c.help||{};c.flags=c.flags||{};save(c.key,c);}
function btn(a,t){return '<button type="button" class="mb" data-m="'+a+'">'+t+'</button>'}
function extra(ex){return '<div class="extras">'+btn('files'+ex.id,'تحميل وطباعة ومشاركة الرابط')+'</div>'}
async function begin(id,name){
 let k=draft+id+name, c=read(k);
 if(!c||(!confirm('توجد محاولة محفوظة. هل تتابع من آخر سؤال؟')&&confirm('هل تريد حذف المحاولة المحفوظة والبدء من جديد؟'))){
 c={id,name,mathRevision:2,pos:0,ans:{},flags:{},help:{},key:k,run:Date.now(),end:$('#mode').value==='timed'?Date.now()+60000*Number($('#mins').value):0};save(k,c)
 }
 upgradeDraft(c);c.pictureKey=c.pictureKey||STORE+'-photo-'+c.run;try{c.pics=await ExamTools.photoRead(c.pictureKey)}catch{c.pics={};photoWarn()}c.pendingPhotos=0;S.cur=c;save(c.key,c)
}
function move(pos){
 const c=S.cur;c.pos=Math.max(0,Math.min(itemsOf(examById(c.id)).length-1,pos));save(c.key,c);render(false)
}
function clock(){
 let c=S.cur;if(!c?.end)return;
 let n=Math.ceil((c.end-Date.now())/1000);
 if(n<=0){$('#pop')?.close();S.tab='questions';finish(true);return}
 if($('#clock'))$('#clock').textContent=ar(Math.floor(n/60))+':'+ar(String(n%60).padStart(2,'0'))
}
function screen(ex,c){
 let list=itemsOf(ex),it=list[c.pos],a=c.help[it.id]||{},n=c.pos+1;
 let tools=(c.end?'':btn('hint','💡 تلميح')+(it.options?.length>2?btn('cut','✂ حذف خيار'):'')+btn('why','📖 شرح'))+btn('pad','🖊 سبورة');
 return '<div class="line">'+btn('map','خريطة الأسئلة')+'<b>السؤال '+ar(n)+' / '+ar(list.length)+'</b><b id="clock"></b></div>'+
 (it.adapted?'<small>اختر الإجابة المناسبة للسؤال الأصلي</small>':'')+renderItemForm(ex,it,c.ans)+photoControl(it,c)+
 (a.hint?'<div class="card">'+hint(it)+'</div>':'')+(a.why?'<div class="card why">'+escBr(it.k.ex)+'</div>':'')+
 '<div class="line">'+(n>1?btn('prev','السابق'):'')+btn('flag',c.flags[it.id]?'إلغاء التأجيل':'تأجيل')+(n<list.length?btn('next','التالي ←'):'')+'</div><div id="fin" class="card"><button class="btn" data-act="finish">إنهاء وتصحيح</button></div><div class="dock">'+tools+'</div>'
}
function hint(i){
 let t=i.text;
 for(let [p,h] of [[/وسيط|منوال|مدى/,'رتّب القيم وحدّد الوسط والأكثر تكرارًا والفرق بين الطرفين.'],[/أولي|قواسم/,'ابدأ بتجربة القسمة على ٢ ثم ٣ ثم ٥، وراقب الباقي.'],[/كسر|كسور|\//,'افحص المقامات أولًا. عند توحيدها اضرب البسط والمقام بالعدد نفسه.'],[/قرّب|تقريب/,'انظر إلى الرقم على يسار الفاصلة أو يمينها حسب المطلوب، ثم افحص الرقم التالي للمنزلة المطلوبة.'],[/نمط|دالة/,'اختبر القاعدة على زوجين متتاليين قبل اختيارها.'],[/كيلو|لتر|جرام|متر/,'وحّد وحدات القياس قبل إجراء العملية.'],[/متوسط/,'احسب مجموع القيم وعددها قبل القسمة.'],[/×|÷/,'انتبه إلى ترتيب العمليات وموضع الفاصلة.']])if(p.test(t))return h;
 let l=lessonOf(Array.isArray(i.pg)?i.pg[0]:i.pg);return (l.ln?'راجع قاعدة '+esc(l.ln)+'. ':'')+(i.image||i.table?'اقرأ عناوين الشكل والقيم أولًا.':'حدّد المطلوب، ثم اختبر اختيارك بالتعويض في المعطيات.')
}
function pop(h,cls=''){
 $('#pop')?.close();let d=document.createElement('dialog');d.id='pop';d.className=cls;d.dir='rtl';d.innerHTML='<form method="dialog"><button class="mb">إغلاق ×</button></form>'+h;document.body.append(d);d.onclose=()=>{d.clean?.();d.remove()};d.showModal();return d
}
function pad(i,c){
 const k='ink-v2-'+c.run+':'+i.id,old=read('ink'+c.run+':'+i.id);
 if(!read(k)&&Array.isArray(old)&&old.length)save(k,{strokes:old.map(o=>({tool:o.erase?'erase':'pen',size:4,color:'#123c6e',p:o.p||[]})),grid:false});
 ExamInk.openBoard(i.id,{key:'ink-v2-'+c.run+':'+i.id,title:i.text,onAnswer:photoEligible(i)?(d=>{if(photoAdd(c,i.id,d))render(true);else alert('الحد الأقصى ٦ صور لكل سؤال.')}):undefined});
}
document.addEventListener('click',e=>{let only=e.target.closest('[data-photo-only]'),c=S.cur;if(only&&c){const id=only.dataset.photoOnly;Object.keys(c.ans).filter(k=>k===id||k.startsWith(id+'.')).forEach(k=>delete c.ans[k]);save(c.key,c);render(true);return;}let b=e.target.closest('[data-shared-remove]');if(!b||!c)return;let list=(c.pics||{})[b.dataset.sharedRemove];if(!list)return;list.splice(Number(b.dataset.index),1);persistPictures(c);save(c.key,c);render(true)});
function refresh(){
 clearInterval(timer);let c=S.cur;document.body.classList.toggle('solving',!!c&&S.tab==='questions');
 if(!c)return;if(c.end){timer=setInterval(clock,1000);setTimeout(clock,0)}
 let i=itemsOf(examById(c.id))[c.pos],cut=c.help[i.id]?.cut;
 if(cut&&$('.dock [data-m=cut]')){$('.dock [data-m=cut]').disabled=true;$('.dock [data-m=cut]').textContent='تم الحذف'}if(cut)for(let r of document.querySelectorAll('.q input'))if(r.value===cut)r.closest('label').style.display='none'
}
document.addEventListener('click',e=>{
 if(e.target.matches('img.fig')){let src=e.target.src;let d=pop('<div class="zoom"><img alt="تكبير الرسم"></div>');let im=d.querySelector('img');im.src=src;im.onclick=()=>im.classList.toggle('bigpic');return}
 let a=e.target.closest('[data-m]')?.dataset.m;if(!a)return;
 if(a.startsWith('files'))return files(examById(a.slice(5)));
 if(a==='print'||a==='word')return output(a);
 if(a==='copylink'){let e=$('#direct-link');e.select();navigator.clipboard.writeText(e.value).then(()=>$('#state').textContent='تم نسخ الرابط.').catch(()=>$('#state').textContent='انسخ الرابط المحدد يدويًا.');return;}
 if(a==='share')return navigator.share({url:link(current.id),title:'رياضيات الخامس'}).catch(()=>{});
 if(a==='reportPrint')return window.print();
 let c=S.cur;if(!c)return;let list=itemsOf(examById(c.id)),it=list[c.pos],id=it.id;
 if(a==='map')return pop('<h3>خريطة الأسئلة</h3>أخضر للمجاب • برتقالي للمؤجل • إطار أزرق للحالي<div class="tiles">'+list.map((i,j)=>'<button class="mb '+(c.flags[i.id]?'later':(Object.keys(c.ans).some(k=>(k===i.id||k.startsWith(i.id+'.'))&&String(c.ans[k]).trim())||hasPhoto(c,i.id))?'done':'')+(j===c.pos?' here':'')+'" data-m="go'+j+'">'+ar(j+1)+'</button>').join('')+'</div>');
 if(a.startsWith('go')){$('#pop').close();return move(+a.slice(2))}
 if(a==='pad')return pad(it,c);
 if(a==='next'||a==='prev')return move(c.pos+(a==='next'?1:-1));
 if(a==='flag'){c.flags[id]=!c.flags[id];return move(c.pos+(c.flags[id]?1:0))}
 if(!c.end&&['hint','cut','why'].includes(a)){
 let h=c.help[id]??={};if(a==='cut')h.cut=h.cut||it.options.find(o=>o.k!==it.k.a&&o.k!==c.ans[id]).k;else h[a]=!h[a];save(c.key,c);render(true);if(h[a]&&a!=='cut')$('#fin').scrollIntoView({block:'end'})
 }
});
let touch;
document.addEventListener('touchstart',e=>{touch=e.touches.length===1&&e.target.closest('.q')&&!e.target.closest('dialog,table,.tbl,.qink-toolbar,.qink-layer,.qink-match')?e.touches[0]:null},{passive:true});
document.addEventListener('touchend',e=>{if(!S.cur||!touch||$('#pop')||S.tab!=='questions')return;let t=e.changedTouches[0],dx=t.clientX-touch.clientX;if(Math.abs(dx)>85&&Math.abs(t.clientY-touch.clientY)<40)move(S.cur.pos+(dx>0?1:-1));touch=null},{passive:true});
let current;
function files(ex){
 current=ex;let d=pop('<h2>رياضيات • ' + examTitle(ex)+'</h2><label>رابط النموذج<input id="direct-link" type="text" dir="ltr" readonly value="'+esc(link(ex.id))+'"></label><div class="line">'+btn('copylink','نسخ الرابط')+(navigator.share?btn('share','مشاركة الرابط'):'<a href="https://wa.me/?text='+encodeURIComponent(link(ex.id))+'">مشاركة عبر واتساب</a>')+'</div><select id="edition" class="field"><option value="student">الطالب • أسئلة فقط</option><option value="teacher">المعلم • أسئلة وحلول</option><option value="review">المراجعة بالشرح</option><option value="key">الإجابات المختصرة</option></select><div class="line">'+btn('print','طباعة أو حفظ PDF')+btn('word','تنزيل Word')+'</div><small>لحفظ PDF اختر الحفظ من قائمة الطباعة.</small><div id="state" role="status"></div>');
}
function rows(ex,mode){
 return itemsOf(ex).map((i,j)=>{
 let a=i.options?.find(o=>o.k===i.k.a),answer=ar(j+1)+' • '+(Array.isArray(i.k.a)?i.k.a.join(' | '):i.k.a)+(a?' — '+a.t:'');
 return {i,j,answer,opts:i.options?i.options.map(o=>o.k+' ) '+o.t):i.type==='tf'?['صح','خطأ']:i.type==='cells'?i.labels.map(l=>l+': ................'):['................................................']}
 })
}
async function output(type){
 let ex=current,mode=$('#edition').value,all=rows(ex,mode),title='رياضيات الصف الخامس • ' + examTitle(ex),sub='الفصل الدراسي الأول ١٤٤٨هـ • إعداد وتجميع الطالب مازن عبدالله أحمد الوشيل',name='الاسم ..................................   الدرجة ............   التاريخ ............',st=$('#state');st.textContent='جارٍ التجهيز…';
 try{
 if(type==='word'){await word(ex,mode,all,title,sub,name);st.textContent='تم تجهيز الملف';return}
 let p=document.createElement('section');p.id='paper';p.innerHTML='<b>'+title+'</b><br>'+sub+'<br>'+name+'<h2>'+$('#edition').selectedOptions[0].text+'</h2>'+all.map(({i,j,answer,opts})=>'<article>'+(mode==='key'?'':head(ex,{...i,lb:j+1})+opts.map(o=>'<div>'+esc(o)+'</div>').join(''))+(mode==='student'?'':'<div>الإجابة '+esc(answer)+'</div>')+(mode==='review'?escBr(i.k.ex):'')+'</article>').join('');
 document.body.append(p);await Promise.all([...p.querySelectorAll('img')].map(i=>i.decode()));$('#pop')?.close();window.onafterprint=()=>{p.remove();window.onafterprint=null};window.print()
 }catch(e){$('#paper')?.remove();st.textContent='تعذر تجهيز الملف. تأكد من تحميل الصور واتصال الإنترنت.';console.error(e)}
}
async function word(ex,mode,all,title,sub,name){
 const {zipSync,strToU8}=toolsMath,files={},ns='http://schemas.openxmlformats.org/',w=ns+'wordprocessingml/2006/main',rel=ns+'officeDocument/2006/relationships',rels=ns+'package/2006/relationships',draw=ns+'drawingml/2006/',xml=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),add=(f,t)=>files[f]=strToU8(t),fmt='<w:bidi/><w:jc w:val="start"/>',font='<w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:b/><w:bCs/><w:sz w:val="32"/><w:szCs w:val="32"/><w:rtl/>';
 let doc='',refs='',idx=0;
 function para(t,blue=false){
 for(let line of t.split('\n')){
 doc+='<w:p><w:pPr>'+(blue?'<w:keepNext/>':'')+fmt+'</w:pPr>';
 function run(t,sup=false,under=false){doc+='<w:r><w:rPr>'+font+(blue?'<w:color w:val="144B95"/>':'')+(under?'<w:u w:val="single"/>':'')+(sup?'<w:vertAlign w:val="superscript"/>':'')+'</w:rPr><w:t xml:space="preserve">'+xml(t)+'</w:t></w:r>'}
 for(let chunk of line.split(/(\{\{.*?\}\})/g)){
 if(!chunk)continue;if(!chunk.startsWith('{{')){for(let p of chunk.split(/(\[\[[٠-٩0-9]+\]\])/g)){if(p.startsWith('[['))run(p.slice(2,-2),false,true);else if(p)run(p);}continue}
 let [base,power]=chunk.slice(2,-2).split('^');run('⁦'+base);if(power)run(power,true);run('⁩')
 }
 doc+='</w:p>'
 }
 }
 async function pic(src,size){
 let im=new Image();im.src=src;await im.decode();let c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);
 let n=++idx,x=Math.round(Math.min(size,im.width,260*im.width/im.height)*9525),y=Math.round(x*im.height/im.width),f='media/'+n+'.png';files['word/'+f]=Uint8Array.from(atob(c.toDataURL().split(',')[1]),v=>v.charCodeAt(0));refs+='<Relationship Id="i'+n+'" Type="'+rel+'/image" Target="'+f+'"/>';
 doc+='<w:p><w:pPr>'+fmt+'</w:pPr><w:r><w:drawing><wp:inline><wp:extent cx="'+x+'" cy="'+y+'"/><wp:docPr id="'+n+'" name="image'+n+'"/><a:graphic><a:graphicData uri="'+draw+'picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="'+n+'" name="figure"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="i'+n+'"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="'+x+'" cy="'+y+'"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>'
 }
 para(title,true);para(sub);para(name);
 for(let {i,j,opts,answer} of all){
 if(mode!=='key'){
 if(i.sectionTitle)para(i.sectionTitle,true);para(ar(j+1)+' • '+i.text,true);
 for(let f of new Set([i.group,i.image]))if(f)await pic('img/e'+imageFolder(ex,f)+'/'+f,510);
 if(i.table){doc+='<w:tbl><w:tblPr><w:bidiVisual/><w:tblBorders>'+['top','bottom','left','right','insideH','insideV'].map(z=>'<w:'+z+' w:val="single" w:sz="6"/>').join('')+'</w:tblBorders></w:tblPr><w:tblGrid>'+i.table.rows[0].map(()=>'<w:gridCol w:w="'+Math.floor(9300/i.table.rows[0].length)+'"/>').join('')+'</w:tblGrid>';for(let row of [i.table.head,...i.table.rows].filter(Boolean)){doc+='<w:tr>';for(let v of row){doc+='<w:tc>';para(String(v));doc+='</w:tc>'}doc+='</w:tr>'}doc+='</w:tbl>'}
 if(i.text2)para(i.text2,true);for(let o of opts)para(o)
 }
 if(mode!=='student')para('الإجابة '+answer);if(mode==='review'){para(i.k.ex);if(i.k.img)await pic('img/e'+imageFolder(ex,i.k.img)+'/'+i.k.img,510)}
 }
 add('[Content_Types].xml','<Types xmlns="'+ns+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="xml" ContentType="application/xml"/>'+['document','styles'].map(z=>'<Override PartName="/word/'+z+'.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.'+(z==='document'?'document.main':z)+'+xml"/>').join('')+'</Types>');
 add('_rels/.rels','<Relationships xmlns="'+rels+'"><Relationship Id="r1" Type="'+rel+'/officeDocument" Target="word/document.xml"/></Relationships>');
 add('word/_rels/document.xml.rels','<Relationships xmlns="'+rels+'"><Relationship Id="s" Type="'+rel+'/styles" Target="styles.xml"/>'+refs+'</Relationships>');
 add('word/styles.xml','<w:styles xmlns:w="'+w+'"><w:docDefaults><w:pPrDefault><w:pPr>'+fmt+'</w:pPr></w:pPrDefault></w:docDefaults>'+['Normal','Heading1','ListParagraph'].map(z=>'<w:style w:type="paragraph" w:styleId="'+z+'" '+(z==='Normal'?'w:default="1"':'')+'><w:name w:val="'+z+'"/><w:pPr>'+fmt+'</w:pPr><w:rPr>'+font+'</w:rPr></w:style>').join('')+'</w:styles>');
 add('word/document.xml','<w:document xmlns:w="'+w+'" xmlns:r="'+rel+'" xmlns:wp="'+draw+'wordprocessingDrawing" xmlns:a="'+draw+'main" xmlns:pic="'+draw+'picture"><w:body>'+doc+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="900" w:bottom="900" w:left="900" w:right="900"/><w:bidi/></w:sectPr></w:body></w:document>');
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([zipSync(files)],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}));a.download='math-'+ex.id+'-'+mode+'.docx';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}

  if(window.KEYS){mergeKeys(window.KEYS);teacherExam();initMobile()};

  if(window.ExamBuilder)ExamBuilder.install({
    subject:'math5',name:'رياضيات الصف الخامس',disabled:false,exams:()=>EX.filter(e=>!e.teacher),allExams:()=>EX,lessons:LES.concat([OUT,NA]),prepare:async()=>{if(!KEYS_OK)throw Error('تعذر تحميل مفاتيح الإجابات. حدّث الصفحة.');},
    attempts:()=>REV&&REV.att?ATT.concat([REV.att]):ATT,decode:decodeAtt,currentName:()=>S.tab==='report'?S.rn||S.name||'':S.tab==='supervisor'&&REV?.att?REV.att.name:S.name||'',units:units,grade:gradeUnit,format:escBr,img:imgTag,table:tableTag,matchChoices:matchChoices,hint:row=>hint(row.it)
  });
  var hot = window.claude && window.claude.hot;
  if (hot && hot.ready) hot.ready(function (d) { start(d && d.S ? d : null); }); else start(null);
})();
