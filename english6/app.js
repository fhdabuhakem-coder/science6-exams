(function(){'use strict';const ns='http://schemas.openxmlformats.org/',w=ns+'wordprocessingml/2006/main',rel=ns+'officeDocument/2006/relationships',rels=ns+'package/2006/relationships',draw=ns+'drawingml/2006/',x=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
async function exportDoc(root,name){
 const {zipSync,strToU8}=window.toolsMath,files={},add=(f,t)=>files[f]=strToU8(t),fmt='<w:bidi/><w:jc w:val="right"/>',font='<w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:b/><w:bCs/><w:sz w:val="32"/><w:szCs w:val="32"/><w:rtl/>';
 let doc='',refs='',idx=0;
 function para(t,blue=false,sz=32){for(const l of String(t).split('\n'))doc+='<w:p><w:pPr>'+(/[a-z]/i.test(l)&&!/[ء-ي]/.test(l)?'<w:bidi w:val="0"/><w:jc w:val="left"/>':fmt)+'</w:pPr><w:r><w:rPr>'+(/[a-z]/i.test(l)&&!/[ء-ي]/.test(l)?font.replace('<w:rtl/>','<w:rtl w:val="0"/>'):font).replaceAll('val="32"','val="'+sz+'"')+(blue?'<w:color w:val="144B95"/>':'')+'</w:rPr><w:t xml:space="preserve">'+x(l)+'</w:t></w:r></w:p>';}
 async function pic(im){await im.decode();let c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;c.getContext('2d').drawImage(im,0,0);const n=++idx,wi=Math.round(Math.min(510,c.width,350*c.width/c.height)*9525),he=Math.round(wi*c.height/c.width),f='media/'+n+'.png';files['word/'+f]=Uint8Array.from(atob(c.toDataURL().split(',')[1]),v=>v.charCodeAt(0));refs+='<Relationship Id="i'+n+'" Type="'+rel+'/image" Target="'+f+'"/>';doc+='<w:p><w:pPr>'+fmt+'</w:pPr><w:r><w:drawing><wp:inline><wp:extent cx="'+wi+'" cy="'+he+'"/><wp:docPr id="'+n+'" name="figure'+n+'"/><a:graphic><a:graphicData uri="'+draw+'picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="'+n+'" name="figure"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="i'+n+'"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="'+wi+'" cy="'+he+'"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>';}
 async function visit(el){if(el.nodeType!==1)return;if(el.matches('img'))return pic(el);if(el.matches('table')){const rows=Array.from(el.rows);if(!rows.length)return;doc+='<w:tbl><w:tblPr><w:bidiVisual/><w:tblBorders>'+['top','bottom','left','right','insideH','insideV'].map(k=>'<w:'+k+' w:val="single" w:sz="6"/>').join('')+'</w:tblBorders></w:tblPr><w:tblGrid>'+Array.from(rows[0].cells,()=>'<w:gridCol w:w="'+Math.floor(9000/rows[0].cells.length)+'"/>').join('')+'</w:tblGrid>';for(const row of rows){doc+='<w:tr>';for(const cell of row.cells){doc+='<w:tc>';para(cell.textContent);doc+='</w:tc>'}doc+='</w:tr>'}doc+='</w:tbl>';return;}if(el.matches('h1,h2,p,.qt,.opt,.mine,.ans,.why,.src,.note,.flag')){para(el.innerText||el.textContent,el.matches('h1,h2,.qt'),el.matches('h1')?40:el.matches('h2')?36:32);return;}for(const ch of el.children)await visit(ch);}
 await visit(root);
 add('[Content_Types].xml','<Types xmlns="'+ns+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="xml" ContentType="application/xml"/>'+['document','styles'].map(z=>'<Override PartName="/word/'+z+'.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.'+(z==='document'?'document.main':z)+'+xml"/>').join('')+'</Types>');
 add('_rels/.rels','<Relationships xmlns="'+rels+'"><Relationship Id="r1" Type="'+rel+'/officeDocument" Target="word/document.xml"/></Relationships>');
 add('word/_rels/document.xml.rels','<Relationships xmlns="'+rels+'"><Relationship Id="s" Type="'+rel+'/styles" Target="styles.xml"/>'+refs+'</Relationships>');
 add('word/styles.xml','<w:styles xmlns="'+w+'"><w:style w:type="paragraph" w:styleId="Normal" w:default="1"><w:name w:val="Normal"/><w:pPr>'+fmt+'</w:pPr><w:rPr>'+font+'</w:rPr></w:style></w:styles>');
 add('word/document.xml','<w:document xmlns:w="'+w+'" xmlns:r="'+rel+'" xmlns:wp="'+draw+'wordprocessingDrawing" xmlns:a="'+draw+'main" xmlns:pic="'+draw+'picture"><w:body>'+doc+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="900" w:bottom="900" w:left="900" w:right="900"/><w:bidi/></w:sectPr></w:body></w:document>');
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([zipSync(files)],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}));a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
}
window.ExamWord={export:exportDoc};
})();


/* اختبارات اللغة الإنجليزية - السادس الابتدائي: برنامج مستقل بلا خادم. */
(function () {
  'use strict';
  var EX = window.EXAMS || [];
  var VEX = [];
  var STORE = 'eng6-exams-v1';
  var CFG = window.CONFIG || {};
  var KEYS_OK = false, REV = null;
  function mergeKeys(K) {
    EX.concat(VEX).forEach(function (ex) {
      ex.sections.forEach(function (s) { s.parts.forEach(function (p) { p.items.forEach(function (it) {
        var r = K[ex.kid || ex.id] && K[ex.kid || ex.id][it.id]; if (r) { it.k = r.k; it.pg = r.pg; }
      }); }); });
    });
    UC = {}; KEYS_OK = true;
  }

  /* ---------- فصول الكتاب ودروسه (من قائمة المحتويات) ---------- */
  var LES = [{"id": "1", "ch": "أوراق المراجعة", "ln": "الأسئلة العامة", "a": 1, "b": 1}, {"id": "2", "ch": "أوراق المراجعة", "ln": "الفهم القرائي", "a": 2, "b": 2}, {"id": "3", "ch": "أوراق المراجعة", "ln": "القواعد", "a": 3, "b": 3}, {"id": "4", "ch": "أوراق المراجعة", "ln": "المفردات والتعبير والإملاء", "a": 4, "b": 4}];
  var OUT = { id: 'out', ch: 'خارج المقرر', ln: 'أسئلة لا يوجد لها مصدر في أوراق المراجعة', a: 0, b: 0, none: true };
  var NEWT = { id: 'new', ch: 'نص قرائي جديد', ln: 'نص جديد غير وارد في أوراق المراجعة (فهم قرائي)', a: 0, b: 0, none: true };
  var WRITING = {id:'writing',ch:'تدريب التعبير',ln:'الحيوان المفضل – ورقة التعبير المرفقة',a:0,b:0,none:true};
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
    if (/تعبير مستقل/.test(s)) return 'writing';
    var m = s.replace(/[٠-٩]/g, function (d) { return String(DIG.indexOf(d)); }).match(/\d+/);
    return m ? +m[0] : null;
  }
  function lessonOf(pg) {
    var p = firstPage(pg);
    if (p === 'out') return OUT;
    if (p === 'new') return NEWT;
    if (p === 'writing') return WRITING;
    if (p == null) return NA;
    for (var i = 0; i < LES.length; i++) if (p >= LES[i].a && p <= LES[i].b) return LES[i];
    return NA;
  }
  function pgText(pg) { return pg == null ? '' : (/تعبير مستقل/.test(String(pg)) ? 'صورة مرفقة (بلا رقم صفحة)' : /جديد/.test(String(pg)) ? 'نص جديد' : /خارج/.test(String(pg)) ? 'خارج المقرر' : 'ص ' + ar(String(pg).replace(/\s*[-–]\s*/g, '–'))); }
  function lessonById(id) { for (var i = 0; i < LES.length; i++) if (LES[i].id === id) return LES[i]; return id === 'out' ? OUT : id === 'new' ? NEWT : id === 'writing' ? WRITING : NA; }
  function examById(id) { var L = EX.concat(VEX); for (var i = 0; i < L.length; i++) if (L[i].id === id) return L[i]; return null; }
  function exName(ex){return ar(+ex.id)+' · '+ex.title;}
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
  function photoEligible(it){return !!it && ['text','fill','cells'].includes((it.original||it).type);}
  function photoProvided(att,id){return hasPics(att,id)||(att.photoIds||[]).includes(id);}
  const SCHOOL_CRITERIA=[{key:'ideas',label:'الأفكار (Ideas)',max:2,help:'هل ذكر الحيوان ومكان عيشه وطعامه وسبب حبه، وكتب ٣٠ كلمة على الأقل؟'},{key:'language',label:'المفردات والقواعد (Vocabulary & grammar)',max:2,help:'مفردات مناسبة وجمل مترابطة وصحيحة.'},{key:'mechanics',label:'آليات الكتابة (Mechanics)',max:1,help:'الحروف الكبيرة وعلامات الترقيم.'},{key:'spelling',label:'الإملاء (Spelling)',max:2,help:'كتابة الكلمات بصورة صحيحة.'}];
  function isSchoolWriting(it){return !!it?.studyGuide;}
  function writingSubmitted(att,it){return String(att?.ans?.[it.id]||'').trim()!==''||photoProvided(att,it.id);}
  function checkedRubric(value){if(!value||typeof value!=='object')return null;const out={};for(const c of SCHOOL_CRITERIA){const v=value[c.key];if(typeof v!=='number'||!Number.isFinite(v)||v<0||v>c.max||v*2!==Math.round(v*2))return null;out[c.key]=v;}return out;}
  function schoolRubric(att,it){if(!writingSubmitted(att,it))return {state:'blank',score:0,points:null};const pts=checkedRubric(att.schoolRubric);return pts?{state:'graded',score:Object.values(pts).reduce((a,b)=>a+b,0),points:pts}:{state:'pending',score:null,points:null};}
  function prettyScore(n){return ar(String(n).replace('.', '٫'));}
  function evaluationLabel(r){if(r.school){return r.school.state==='pending'?'بانتظار التقييم اليدوي':r.school.state==='blank'?'لم يُجب عن التعبير':prettyScore(r.school.score)+' من ٧';}return !r.tot&&r.pend?'بانتظار التقييم اليدوي':ar(r.pct)+'٪'+(r.pend?' (مؤقتة)':'');}
  function schoolRubricHTML(att,it){let r=schoolRubric(att,it);if(r.state==='blank')return '<div class="note">لا توجد إجابة لتقييمها.</div>';
    return '<div class="card school-rubric" dir="rtl"><h3>التقييم اليدوي وفق معايير المدرسة (٧ درجات)</h3><p>يمكن أن تختلف إجابة الطالب عن المثال وأن يختار حيوانًا آخر. اختر الدرجة لكل معيار بعد القراءة، ثم احفظ التقييم.</p>'+SCHOOL_CRITERIA.map(c=>'<label for="rubric-'+c.key+'"><b>'+esc(c.label)+' · '+ar(c.max)+'</b><span class="muted"> '+esc(c.help)+'</span></label><select id="rubric-'+c.key+'" data-rubric="'+c.key+'"><option value="">اختر الدرجة</option>'+Array.from({length:c.max*2+1},(_,i)=>i/2).map(v=>'<option value="'+v+'" '+(r.points?.[c.key]===v?'selected':'')+'>'+prettyScore(v)+' من '+ar(c.max)+'</option>').join('')+'</select>').join('')+'<div class="row" style="margin-top:12px"><button type="button" class="btn" data-act="rubricsave">حفظ التقييم</button>'+(r.state==='graded'?'<button type="button" class="btn alt" data-act="rubricreset">إلغاء التقييم</button>':'')+'</div><div id="rubric-status" role="status" class="muted"></div></div>';
  }
  function gradeUnit(u, att) {
    var it = u.item, k = it.k, a = att.ans || {};
    if(isSchoolWriting(it)){const r=schoolRubric(att,it);return r.state==='pending'?null:r.state==='graded'&&r.score===7?1:0;}
    if(photoEligible(it)&&photoProvided(att,it.id)){var mark=att.self&&att.self[u.uid];return mark===1?1:mark===0?0:null;}
    if (it.type === 'mcq') return a[it.id] === k.a ? 1 : 0;
    if (it.type === 'tf') return a[it.id] === k.a ? 1 : 0;
    if (it.type === 'fill') { if (att.man && att.man[u.uid]) return 1; return fillOk(a[it.id], k.accept && k.accept.length ? k.accept : [k.a]) ? 1 : 0; }
    if (it.type === 'cells') { if (att.man && att.man[u.uid]) return 1; return fillOk(a[u.uid], (k.accept && k.accept[u.i]) || [k.a[u.i]]) ? 1 : 0; }
    if (it.type === 'match') return a[u.uid] === k.a[u.i] ? 1 : 0;
    var s = att.self && att.self[u.uid];
    if (it.type === 'text' && !String(a[it.id] || '').trim() && !hasPics(att, it.id) && !(att.photoIds||[]).includes(it.id)) return 0;
    return s === 1 ? 1 : s === 0 ? 0 : null;
  }
  function result(ex, att) {
    var us = units(ex), r = { tot: 0, ok: 0, bad: 0, pend: 0, byL: {}, g: {} };
    if(ex.id==='05'&&Number(att.revision||0)<3&&!['15','16'].some(id=>Object.hasOwn(att.ans||{},id)||(att.photoIds||[]).includes(id)||hasPics(att,id))){us=us.filter(u=>!['15','16'].includes(u.item.id));r.legacyTeacher=true;}
    if(ex.id==='07'&&us.length===1&&isSchoolWriting(us[0].item)){r.school=schoolRubric(att,us[0].item);r.pend=r.school.state==='pending'?1:0;r.pct=r.school.score===null?null:Math.round(r.school.score/7*100);r.g[us[0].uid]=gradeUnit(us[0],att);return r;}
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
    var photoIds=Array.from(new Set((att.photoIds||[]).concat(Object.keys(att.pics||{}).filter(function(id){return hasPics(att,id);}))))
    var bytes = new TextEncoder().encode(JSON.stringify({ v: 1, n: att.name, e: att.exam, t: att.ts, rev: att.revision||0, a: a, photos:photoIds })), bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function decodeAtt(code) {
    var o = JSON.parse(new TextDecoder().decode(b64d(String(code).replace(/\s+/g, ''))));
    if (!o || o.v !== 1 || !examById(o.e) || !o.a || typeof o.a !== 'object') throw new Error('bad');
    var a = {}; var allowed=new Set(units(examById(o.e)).map(function(u){return u.uid;})); Object.keys(o.a).slice(0,400).forEach(function(k){if(allowed.has(k))a[k]=String(o.a[k]).slice(0,2000);});
    var photoIds=Array.isArray(o.photos)?o.photos.filter(function(id){var it=itemById(examById(o.e),id);return photoEligible(it);}):[];
    return { photoIds:photoIds, name: String(o.n || '').slice(0, 60), exam: o.e, ts: String(o.t || ''), revision: o.rev||0, ans: a, self: {}, man: {} };
  }
  function packageAtt(att) { return {v:2,code:encodeAtt(att),pics:att.pics||{},explained:att.explained||{}}; }
  function importPackage(raw) {
    var o=JSON.parse(raw); if(!o||o.v!==2||typeof o.code!=='string')throw Error('file');
    var att=decodeAtt(o.code), ex=examById(att.exam);att.pics={};
    Object.keys(o.pics||{}).forEach(function(id){
      var it=itemById(ex,id); if(!photoEligible(it))return;
      var ps=o.pics[id];if(!Array.isArray(ps))throw Error('file');
      att.pics[id]=ps.slice(0,6).filter(function(x){return typeof x==='string' && x.length<=6000000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(x);});
    });
    return att;
  }
  function downloadPackage(att) {
    var url=URL.createObjectURL(new Blob([JSON.stringify(packageAtt(att))],{type:'application/json'})), a=document.createElement('a');
    a.href=url;a.download='english6-'+att.exam+'-answers.json';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url);},30000);
  }
  function ansText(it, att) {
    var a = att.ans || {}, v = a[it.id] || '';
    if (hasPics(att, it.id)) return (v && v !== PICMARK ? v + ' — ' : '') + '[إجابة مصورة: ' + ar(att.pics[it.id].length) + ' صورة]';
    if(photoProvided(att,it.id))return '[إجابة مصورة؛ استورد ملف الإجابات والصور لمشاهدتها]';
    if (it.type === 'mcq') { var o = it.options.filter(function (x) { return x.k === v; })[0]; return o ? o.k + ' - ' + o.t : '(بلا إجابة)'; }
    if (it.type === 'cells') return it.labels.map(function (l, i) { return (a[it.id + '.' + i] || '—'); }).join(' | ');
    if (it.type === 'match') return it.rows.map(function (r, i) { return ar(r.n) + '←' + (a[it.id + '.' + i] || '—'); }).join('  ');
    return v || '(بلا إجابة)';
  }
  function submitText(att, ex) {
    var t = 'إجابات الطالب: ' + att.name + '\n' + exName(ex) + ' - اللغة الإنجليزية السادس الابتدائي\n\n';
    itemsOf(ex).forEach(function (it) { t += idLabel(it.id) + ') ' + String(it.text || '').replace(/\s+/g, ' ').slice(0, 70) + '\n   إجابة الطالب: ' + ansText(it, att) + '\n'; });
    var nh = Object.keys(att.hint || {}).length, nc = Object.keys(att.cut || {}).length, ne = Object.keys(att.explained || {}).length;
    if (nh || nc || ne) t += '\nوسائل المساعدة: تلميح في ' + ar(nh) + ' سؤال، حذف خيار في ' + ar(nc) + ' سؤال، شرح في ' + ar(ne) + ' سؤال.\n';
    t += '\n--- رمز الإجابات (للمشرف: الصقه في قسم «المشرف» ليظهر التصحيح) ---\n' + encodeAtt(att) + '\n';
    return t;
  }
  function resultText(att, ex, r) {
    if(r.school){var t='نتيجة الطالب: '+att.name+' - '+exName(ex)+'\n'+evaluationLabel(r)+(r.school.state==='graded'?' درجات (تقييم يدوي)':'')+'\n';if(r.school.points)SCHOOL_CRITERIA.forEach(c=>{t+=c.label+': '+prettyScore(r.school.points[c.key])+' من '+ar(c.max)+'\n';});return t+'\nإجابة الطالب: '+ansText(itemsOf(ex)[0],att)+'\n';}
    if(!r.tot&&r.pend)return 'نتيجة الطالب: '+att.name+' - '+exName(ex)+'\nبانتظار التقييم اليدوي. لا توجد درجة حتى تُقيّم الإجابات.\n';
    var lv = level(r.pct), t = 'نتيجة الطالب: ' + att.name + ' - ' + exName(ex) + '\nالنسبة: ' + ar(r.pct) + '٪ (' + (r.pend?'مؤقتة - '+ar(r.pend)+' قيد التقييم':lv.n) + ') - صحيحة ' + ar(r.ok) + '، خاطئة ' + ar(r.bad) + '\n\nالأداء حسب الدروس:\n';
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
  var picDB = null, photoSaveFailed = false, draftTimer = null, savedDrafts = [];
  function requestedExamId(){var id=S.link&&S.link.ex||new URLSearchParams(location.search).get('model');return examById(id)?id:null;}
  function sameDraft(a,b){return !!a&&!!b&&a.id===b.id&&a.name===b.name;}
  function validDraft(d){return !!d&&typeof d.name==='string'&&!!d.name&&!!examById(d.id)&&d.ans&&typeof d.ans==='object';}
  function rememberDraft(d){if(!validDraft(d))return;savedDrafts=savedDrafts.filter(x=>!sameDraft(x,d));savedDrafts.push(d);}
  function removeDraft(d){savedDrafts=savedDrafts.filter(x=>!sameDraft(x,d));}
  function activateDraft(d){S.cur=d;S.cur.pendingPhotos=0;S.name=d.name;}
  function restoreDrafts(st){savedDrafts=[];if(Array.isArray(st?.drafts)){st.drafts.forEach(rememberDraft);}else if(st?.draft)rememberDraft(st.draft);if(S.cur){rememberDraft(S.cur);S.cur=null;}var id=requestedExamId(),match=savedDrafts.slice().reverse().find(x=>!id||x.id===id);if(match)activateDraft(match);}
  function draftFor(id,name){return savedDrafts.slice().reverse().find(x=>x.id===id&&x.name===name);}
  function openPhotoDB() {
    return new Promise(function(resolve,reject) {
      if (!window.indexedDB) return reject(new Error('storage'));
      var r = indexedDB.open(STORE + '-photos',1);
      r.onupgradeneeded = function(){ r.result.createObjectStore('state'); };
      r.onsuccess = function(){ picDB=r.result; resolve(picDB); }; r.onerror=reject; r.onblocked=reject;
    });
  }
  function storePhotos() {
    if (!picDB) { photoSaveFailed = true; return; }
    try {
      var tr=picDB.transaction('state','readwrite');
      rememberDraft(S.cur);
      tr.objectStore('state').put({ attempts: ATT.map(function(a){return {ts:a.ts,name:a.name,exam:a.exam,pics:a.pics||{}};}), draft:savedDrafts[savedDrafts.length-1]||null, drafts:savedDrafts },'current');
      tr.oncomplete=function(){photoSaveFailed=false;}; tr.onerror=tr.onabort=function(){photoSaveFailed=true; showStorageWarning();};
    } catch(e){photoSaveFailed=true; showStorageWarning();}
  }
  function showStorageWarning() {
    if (!document.querySelector('#photo-save-warning')) document.querySelector('#app').insertAdjacentHTML('afterbegin','<div id="photo-save-warning" class="note">لم يتمكن المتصفح من حفظ الصور. لا تغلق الصفحة قبل تنزيل ملف إجاباتك.</div>');
  }
  function saveDraft(){ clearTimeout(draftTimer); draftTimer=setTimeout(storePhotos,250); }
  function restorePhotos(done) {
    openPhotoDB().then(function(db) {
      var r=db.transaction('state').objectStore('state').get('current');
      r.onsuccess=function(){
        var st=r.result;
        if(st){(st.attempts||[]).forEach(function(x){var a=ATT.find(function(y){return y.ts===x.ts&&y.name===x.name&&y.exam===x.exam;});if(a)a.pics=x.pics||{};});
        }
        restoreDrafts(st);
        done();
      };r.onerror=function(){photoSaveFailed=true;done();};
    },function(){photoSaveFailed=true;done();});
  }
  function persist() {
    try { localStorage.setItem(STORE, JSON.stringify(ATT, function (k, v) { return k === 'pics' ? undefined : v; })); localStorage.setItem(STORE + '-name', S.name || ''); } catch (e) { /* التخزين غير متاح */ }
    storePhotos(); snap();
  }
  function snap() { try { if (window.claude && window.claude.hot) window.claude.hot.snapshot(function () { return { S: S, ATT: ATT }; }); } catch (e) { /* لا شيء */ } }
  function attFor(name, id) { for (var i = 0; i < ATT.length; i++) if (ATT[i].name === name && ATT[i].exam === id) return ATT[i]; return null; }
  function names() { var n = []; ATT.forEach(function (a) { if (n.indexOf(a.name) < 0) n.push(a.name); }); return n; }

  /* ---------- عرض السؤال ---------- */
  function imgTag(ex,name){return name && /^data:image\/png;base64,/.test(name)?'<img class="fig" alt="Picture" src="'+esc(name)+'">':'';}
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
    return fl + '<div lang="en" dir="ltr" class="qt"><span class="qn">' + lb + '. </span>' + (extra || '') + escBr(it.text || '') + '</div>' + imgTag(ex, it.image) + tableTag(it.table) +
      (it.text2 ? '<div lang="en" dir="ltr" class="qt" style="margin-top:6px">' + escBr(it.text2) + '</div>' : '');
  }
  function matchChoices(it) {
    return '<table class="t"><tr><th style="width:52px">الحرف</th><th>' + esc(it.col2Title) + '</th></tr>' +
      it.choices.map(function (c) { return '<tr><td><b>' + esc(c.k) + '</b></td><td>' + esc(c.t) + '</td></tr>'; }).join('') + '</table>';
  }
  function writingGuide(it,study) {
    var g=it.studyGuide;if(!g)return '';
    var h='<div class="card writing-guide" dir="rtl" style="margin:10px 0;background:#eef7ff"><h3 style="margin:0 0 7px">شرح المطلوب بالعربي</h3><p>'+esc(g.question)+'</p><ol style="padding-inline-start:22px">'+g.steps.map(x=>'<li>'+esc(x.replace(/^.[.]?\\s*/,'').replace(/^[.،]\\s*/,''))+'</li>').join('')+'</ol>';
    if(study){
      if(g.short){h+='<h3>النموذج المختصر الأسهل للحفظ ('+ar(g.short.words)+' كلمة)</h3><p class="muted">بديل صحيح عن النموذج الأساسي. احفظ أيًّا منهما؛ المطلوب ٣٠ كلمة على الأقل.</p><p dir="ltr" lang="en" style="text-align:left;color:#174e83;font-weight:bold;background:white;padding:12px;border-radius:8px">'+esc(g.short.sentences.map(x=>x[0]).join(' '))+'</p>'+g.short.sentences.map(function(x){return '<div style="padding:7px 0;border-top:1px solid #dce5ef"><p dir="ltr" lang="en" style="text-align:left;color:#174e83;margin:3px 0">'+esc(x[0])+'</p><p style="margin:3px 0">'+esc(x[1])+'</p></div>';}).join('');}
      h+='<h3>شرح النص الأساسي (٤٣ كلمة) جملة جملة</h3>'+g.sentences.map(function(x){return '<div style="padding:9px 0;border-top:1px solid #dce5ef"><p dir="ltr" lang="en" style="text-align:left;color:#174e83;font-weight:bold;margin:3px 0">'+esc(x[0])+'</p><p style="margin:3px 0">'+esc(x[1])+'</p></div>';}).join('');
      h+='<h3>كلمات تساعدك على الحفظ</h3><div style="display:flex;flex-wrap:wrap;gap:6px">'+g.vocab.map(function(x){return '<span style="background:white;border-radius:8px;padding:7px 10px"><b dir="ltr" lang="en">'+esc(x[0])+'</b> · '+esc(x[1])+'</span>';}).join('')+'</div><h3>طريقة الحفظ</h3><p>'+esc(g.memorize)+'</p><button class="btn" data-act="writingpractice">✏️ ارجع للتدريب على الكتابة</button>';
    }else h+='<p class="muted">اكتب الجمل الأربع على الأقل ثم جملة ختامية، ولا تقل عن ٣٠ كلمة.</p><button type="button" class="btn alt sm" data-act="writingstudy">📖 شرح النص جملة جملة للحفظ</button>';
    return h+'</div>';
  }
  function renderItemForm(ex, it, ans) {
    var h = '<div class="q" id="q-' + esc(it.id) + '"'+(window.ExamInk?ExamInk.attrs(S.cur,it,saveDraft,{lang:'en',attach:photoEligible(it)?function(d){var c=S.cur;if(!c||!ExamTools.validImage(d))return false;c.pics=c.pics||{};var list=c.pics[it.id]=c.pics[it.id]||[];if(list.length>=6)return false;list.push(d);Object.keys(c.ans).filter(k=>k===it.id||k.startsWith(it.id+'.')).forEach(k=>delete c.ans[k]);storePhotos();render(true);return true;}:null}):'')+'>' + head(ex, it);
    if(it.studyGuide)h+=writingGuide(it,false);
    var v = ans[it.id] || '';
    if (it.type === 'mcq') {
      h += it.options.map(function (o) {
        return '<label dir="ltr" lang="en" class="opt"><input type="radio" name="r-' + esc(it.id) + '" data-id="' + esc(it.id) + '" value="' + esc(o.k) + '"' + (v === o.k ? ' checked' : '') + '><span class="k">' + esc(o.k) + '</span><span>' + esc(o.t) + '</span></label>';
      }).join('');
    } else if (it.type === 'tf') {
      h += '<div class="row">' + ['صح', 'خطأ'].map(function (o) {
        return '<label dir="ltr" lang="en" class="opt" style="min-width:120px"><input type="radio" name="r-' + esc(it.id) + '" data-id="' + esc(it.id) + '" value="' + o + '"' + (v === o ? ' checked' : '') + '><span class="k">' + o + '</span></label>';
      }).join('') + '</div>';
    } else if (it.type === 'fill') {
      h += '<input type="text" data-id="' + esc(it.id) + '" value="' + esc(v) + '" placeholder="اكتب إجابتك هنا" autocomplete="off">';
    } else if (it.type === 'text') {
      h+='<textarea lang="en" dir="ltr" data-id="'+esc(it.id)+'" placeholder="'+(it.school?'Write here …':'My favorite …')+'">'+esc(v)+'</textarea><div class="muted" id="wc-'+esc(it.id)+'" role="status" aria-live="polite">'+wordCountLabel(v,it)+'</div>';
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
  function hintText(it){return it.hint;}
  function writingWords(v){return (String(v||'').match(/[a-z]+(?:['’-][a-z]+)*/gi)||[]).length;}
  function wordCountLabel(v,it){if(it&&it.school)return 'عدد الكلمات: '+ar(writingWords(v))+' · المطلوب ٤–٥ جمل';return 'عدد الكلمات: '+ar(writingWords(v))+' · المطلوب ٣٠ كلمة على الأقل'+(writingWords(v)>=30?' ✓':'');}









  function aidsBlock(it) {
    var c = S.cur, used = (c && c.cut && c.cut[it.id]) || [], hs = c && c.hint && c.hint[it.id];
    var es = c && c.explained && c.explained[it.id];
    var h = '<div class="aids"><button type="button" class="btn alt sm" data-act="hint" data-id="' + esc(it.id) + '">💡 تلميح</button>';
    if (it.type === 'mcq' && it.options.length>2) h += '<button type="button" class="btn alt sm" data-act="cut" data-id="' + esc(it.id) + '">✂ حذف خيار</button>';
    if (it.k && it.k.ex) h += '<button type="button" class="btn alt sm" data-act="explain" data-id="' + esc(it.id) + '">📖 شرح</button>';
    h += '<button type="button" class="btn alt sm" data-act="board" data-id="' + esc(it.id) + '">🖊 سبورة</button></div><div class="hintbox" id="hint-' + esc(it.id) + '"' + (hs ? '' : ' hidden') + '>' + (hs ? esc(hintText(it)) : '') + '</div>';
    h += '<div class="hintbox" id="explain-' + esc(it.id) + '"' + (es ? '' : ' hidden') + '>' + (es ? esc(it.k.ex) : '') + '</div>';
    return h;
  }
  function applyCuts(id) {
    var c = S.cur; if (!c || !c.cut || !c.cut[id]) return;
    c.cut[id].forEach(function (k) { var el = document.querySelector('input[name="r-' + id + '"][value="' + k + '"]'); if (el) { var lb = el.closest('.opt'); if (lb) lb.classList.add('cut'); el.disabled = true; if (el.checked) { el.checked = false; if (c.ans[id] === k) { c.ans[id] = ''; updateProg(); } } } });
  }
  function itemById(ex, id) { var r = null; itemsOf(ex).forEach(function (x) { if (x.id === id) r = x; }); return r; }
  function doHint(id) {
    var c = S.cur; if (!c) return; var it = itemById(examById(c.id), id); if (!it) return;
    c.hint = c.hint || {}; c.hint[id] = 1; saveDraft(); var b = $('#hint-' + id); if (b) { b.hidden = false; b.textContent = '💡 ' + hintText(it); }
  }
  function doCut(id) {
    var c = S.cur; if (!c) return; var it = itemById(examById(c.id), id); if (!it || !it.k) return;
    c.cut = c.cut || {}; var list = c.cut[id] = c.cut[id] || [];
    var wrong = it.options.filter(function (o) { return o.k !== it.k.a && list.indexOf(o.k) < 0; });
    if (wrong.length <= 1 || list.length >= 1) { var b = $('#hint-' + id); if (b) { b.hidden = false; b.textContent = 'بقي خياران فقط، اختر الأنسب منهما.'; } return; }
    var seed = 0; (id + c.id).split('').forEach(function (ch) { seed += ch.charCodeAt(0); });
    list.push(wrong[(seed + list.length * 7) % wrong.length].k); applyCuts(id); saveDraft();
  }
  function openBoard(id) { var c=S.cur; if(!c)return; var it=itemById(examById(c.id),id); ExamInk.openBoard(id,{key:STORE+"-board-"+c.name+"-"+c.id+"-"+id,title:it?it.text:"",onAnswer:photoEligible(it)?function(d){if(S.cur!==c||!ExamTools.validImage(d))return;c.pics=c.pics||{};var list=c.pics[id]=c.pics[id]||[];if(list.length<6){list.push(d);storePhotos();render(true);}else{alert('الحد الأقصى ٦ صور لكل سؤال.');}}:undefined}); }
  function hasPics(att, id) { return !!(att && att.pics && att.pics[id] && att.pics[id].length); }
  function picBlock(it) {
    if (!photoEligible(it)) return '';
    var id = it.id, ps = (S.cur && S.cur.pics && S.cur.pics[id]) || [];
    return '<div class="pic"><b>أو أجب بخط يدك على ورقة</b><div class="row photo-actions"><label class="btn alt sm">📷 تصوير الحل<input type="file" accept="image/*" capture="environment" data-pic="' + esc(id) + '"></label><label class="btn alt sm">🖼 اختيار صورة<input type="file" accept="image/*" multiple data-pic="' + esc(id) + '"></label></div><span class="muted">يمكن إرفاق ٦ صور لكل سؤال. عند إرفاق صورة تُعتمد الإجابة المصورة بدل الاختيار أو الكتابة، وتنتظر التقييم اليدوي. احذف الصور للعودة إلى الإجابة الرقمية. راجع وضوح الخط قبل الإنهاء. الصور تبقى على جهازك حتى تختار مشاركتها.</span><div class="thumbs" id="th-' + esc(id) + '">' + thumbs(id, ps) + '</div><div class="muted" id="ps-' + esc(id) + '" role="status"></div></div>';
  }
  function thumbs(id, ps) { return ps.map(function (d, i) { return '<span class="th"><a href="' + d + '" download="answer-' + esc(id) + '-' + (i+1) + '.jpg"><img src="' + d + '" alt="صورة الإجابة ' + (i+1) + '"></a><button type="button" class="btn alt sm" data-act="rmpic" data-id="' + esc(id) + '" data-i="' + i + '" aria-label="حذف الصورة">✕</button></span>'; }).join(''); }
  function answeredCount(ex, ans, pics) {
    var n = 0; units(ex).forEach(function (u) { if (String(ans[u.item.type === 'match' || u.item.type === 'cells' ? u.uid : u.item.id] || '').trim() || (pics && pics[u.item.id] && pics[u.item.id].length)) n++; });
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
    if (it.school) return '<div class="src">المصدر: نموذج من مدرسة - ' + esc(les.ln) + '</div>';
    var t = pgText(Array.isArray(it.pg) ? it.pg.join('، ') : it.pg);
    return '<div class="src">المصدر: ' + (t ? esc(t) + ' من ' : '') + (les.none ? esc(les.ch) : 'أوراق المراجعة - ' + esc(les.ln)) + '</div>';
  }
  function offBadge(it) { return it.k.off ? '' : '<div class="note">إجابة مقترحة غير مأخوذة من مفتاح مرفق - راجعها المعلم</div>'; }
  function mark(g) { return g === 1 ? '✓' : g === 0 ? '✗' : '…'; }

  /* att == null: وضع «الإجابات» (الإجابة الصحيحة فقط). */
  function reviewItem(ex, it, att, r) {
    var k = it.k, a = att ? att.ans : {}, us = units(ex).filter(function (u) { return u.item === it; });
    var st = 'q';
    if (att&&!isSchoolWriting(it)) { var gs = us.map(function (u) { return r.g[u.uid]; }); st += gs.indexOf(0) >= 0 ? ' bad' : gs.indexOf(null) >= 0 ? '' : ' good'; }
    var h = '<div class="' + st + '">' + head(ex, it);
    var mine = att ? (a[it.id] || '') : '';
    if (it.type === 'mcq') {
      h += it.options.map(function (o) {
        var c = ''; if (o.k === k.a) c = ' right'; else if (att && !photoProvided(att,it.id) && mine === o.k) c = ' wrong';
        return '<div dir="ltr" lang="en" class="opt' + c + '"><span class="k">' + esc(o.k) + '</span><span>' + esc(o.t) + '</span>' + (o.k === k.a ? '<b> ✓</b>' : (att && !photoProvided(att,it.id) && mine === o.k ? '<b> ✗ إجابتك</b>' : '')) + '</div>';
      }).join('');
      if (att && !mine && !photoProvided(att,it.id)) h += '<div class="mine">لم تجب عن هذا السؤال.</div>';
      if(att&&photoEligible(it)&&photoProvided(att,it.id)){
        h+='<div class="mine">إجابة مصورة؛ تحتاج تقييمًا يدويًا.</div>';
        if(hasPics(att,it.id))h+=ExamTools.reviewPhotos(att.pics[it.id]);else h+='<div class="note">استورد ملف الإجابات والصور لمشاهدة الصورة.</div>';
        var sv=att.self&&att.self[it.id];h+='<div class="row"><span class="muted">قيّم الإجابة المصورة:</span><button class="btn sm'+(sv===1?'':' alt')+'" data-act="self" data-u="'+esc(it.id)+'" data-v="1">صحيحة</button><button class="btn sm'+(sv===0?'':' alt')+'" data-act="self" data-u="'+esc(it.id)+'" data-v="0">خاطئة</button></div>';
      }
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
      if (att) h += '<div class="mine" style="background:var(--card);border-color:var(--line)">إجابتك: ' + (mine && mine !== PICMARK ? escBr(mine) : hasPics(att, it.id) ? '<span class="muted">الإجابة مصورة (تحتاج تقييمًا بشريًا)</span>' : '<span class="muted">لم تكتب شيئاً</span>') + '</div>';
      if(att&&mine&&mine!==PICMARK&&!photoProvided(att,it.id))h+='<div class="muted">'+esc(wordCountLabel(mine,it))+'</div>';
      if (att && !hasPics(att,it.id) && (att.photoIds||[]).includes(it.id)) h += '<div class="note">أُرفقت صورة في الأصل؛ استورد ملف الإجابات والصور لمشاهدتها.</div>';
      if (att && hasPics(att, it.id)) h += '<div class="answer-photos">' + att.pics[it.id].map(function(d, i) { return '<figure><img src="' + d + '" alt="صورة الحل ' + (i+1) + '"><figcaption><a download="answer-' + esc(it.id) + '-' + (i+1) + '.jpg" href="' + d + '">تحميل الصورة ' + ar(i+1) + '</a></figcaption></figure>'; }).join('') + '</div>';
      h += k.atable ? '<div class="ans">الإجابة النموذجية:</div>' + tableTag(k.atable) : '<div class="ans">الإجابة النموذجية: ' + '<div lang="en" dir="ltr">'+escBr(k.a)+'</div></div>';
      if (k.note) h += '<div class="note">' + esc(k.note) + '</div>';
      if (k.ex) h += '<div class="why">' + esc(k.ex) + '</div>';
      if(it.studyGuide)h+=writingGuide(it,true);
      if(att&&isSchoolWriting(it))h+=schoolRubricHTML(att,it);
      else if (att && (mine || photoProvided(att,it.id))) {
        var sv = att.self && att.self[it.id];
        h += '<div class="row"><span class="muted">قيّم الإجابة بعد مقارنتها بالنموذج:</span><button class="btn sm' + (sv === 1 ? '' : ' alt') + '" data-act="self" data-u="' + esc(it.id) + '" data-v="1">مطابقة للنموذج</button><button class="btn sm' + (sv === 0 ? '' : ' alt') + '" data-act="self" data-u="' + esc(it.id) + '" data-v="0">غير مطابقة</button></div>';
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
    return '<div class="card"><h3>إنشاء رابط نموذج للطالب</h3><div class="muted">للمشرف أو المعلم أو ولي الأمر: اكتب بريدك واختر النموذج أو الفصل، فيظهر رابط تعطيه للطالب. بعد الإنهاء يجهّز الطالب نتيجته ويرسلها إليك يدويًا مع ملف الصور عند الحاجة.</div>' +
      '<label for="lk-mail">بريدك الإلكتروني</label><input type="text" inputmode="email" dir="ltr" id="lk-mail" placeholder="name@example.com" autocomplete="off">' +
      '<label for="lk-ex">النموذج</label><select id="lk-ex">' + opts + '</select>' +
      '<div class="row" style="margin-top:8px"><button class="btn sm" data-act="mklink">إنشاء الرابط</button></div><div id="lk-out"></div>' +
      '<div class="muted">البريد يُوضع داخل الرابط نفسه فقط، ولا يُحفظ في أي خادم ولا في هذا المتصفح. من يملك الرابط يستطيع رؤية البريد.</div></div>';
  }
  function modelLink(id){return location.origin+location.pathname+'?model='+encodeURIComponent(id);}
  function homeView() {
    var h = '<h2>قسم الأسئلة</h2><div class="card"><label for="nm"><b>اسم الطالب</b></label><input type="text" id="nm" value="' + esc(S.name) + '" placeholder="اكتب اسمك هنا" autocomplete="name"><div class="muted">يُحفظ الاسم والنتائج في هذا المتصفح فقط، ولا تُرسل إلى أي جهة.</div><div id="nmerr" class="note" hidden>اكتب اسم الطالب أولاً ثم اختر النموذج.</div></div>';
    if (!S.link && requestedExamId()) h+='<a href="./">عرض جميع النماذج</a>';
    if (S.link) h += '<div class="card hero"><b>هذا النموذج أُرسل إليك للحل</b><div class="muted">عند الإنهاء ترسل إجاباتك إلى ' + esc(maskMail(S.link.to)) + '. اكتب اسمك ثم ابدأ.</div></div>'; else h += linkCard();
    h += '<div class="grid">' + (requestedExamId()?[examById(requestedExamId())]:EX).map(function (ex) {
      var us = units(ex).length, att = S.name ? attFor(S.name, ex.id) : null, rs = att && KEYS_OK ? result(ex, att) : null;
      return '<div class="card exc"><div class="nm">' + exName(ex) + (ex.official ? '<span class="chip ok">مفتاح مرفق</span>' : '<span class="chip warn">إجابات مقترحة</span>') + '</div>' +
        '<div class="muted">' + ar(us) + ' بنداً للتصحيح</div>' + (ex.note ? '<div class="muted" style="margin-top:4px">' + esc(ex.note) + '</div>' : '') +
        (att && !KEYS_OK ? '<div style="margin:6px 0"><span class="chip ok">تم الإنهاء</span></div>' : '') + (rs ? '<div style="margin:6px 0"><span class="chip ' + (rs.pend&&!rs.tot?'warn':rs.school?'ok':rs.pct >= 80 ? 'ok' : rs.pct >= 50 ? 'warn' : 'bad') + '">آخر نتيجة: ' + esc(evaluationLabel(rs)) + '</span></div>' : '<div style="height:12px"></div>') +
        '<div class="row"><button class="btn sm" data-act="start" data-ex="' + ex.id + '">' + (draftFor(ex.id,S.name)?'استئناف الحل':rs ? 'أعد الحل' : 'ابدأ الحل') + '</button>' +
        (att ? '<button class="btn alt sm" data-act="viewres" data-ex="' + ex.id + '">' + (KEYS_OK ? 'عرض النتيجة' : 'إرسال الإجابات') + '</button>' : '') + '</div><div class="row" style="margin-top:6px"><button class="btn alt sm" data-act="directlink" data-ex="'+esc(ex.id)+'">نسخ رابط النموذج</button>'+(ex.id==='07'?'<button class="btn alt sm" data-act="writingstudy">📖 شرح النص والحفظ</button>':'')+'</div></div>';
    }).join('') + '</div>';
    if(!S.link) h+='<h2>الطباعة والتنزيل</h2>'+EX.map(ex=>'<div class="card"><b>'+exName(ex)+'</b><div class="row">'+['printq','printa','wordq','worda'].map((act,i)=>'<button class="btn alt sm" data-act="'+act+'" data-ex="'+ex.id+'">'+['طباعة الأسئلة / PDF','طباعة الحل / PDF','أسئلة Word','حل Word'][i]+'</button>').join('')+'</div></div>').join('');



    return h + '<div class="card builder-entry"><h3>اختبارات ذكية</h3><div class="row"><button class="btn" data-exam-builder="builder">إنشاء اختبار مخصص</button><button class="btn alt" data-exam-builder="errors">اختبار من أخطاء الطالب</button></div></div>';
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
    h += '<div class="prog"><div class="row" style="justify-content:space-between"><span>أجبت عن <b id="pc">' + ar(answeredCount(ex, c.ans, c.pics)) + '</b> من ' + ar(tot) + '</span></div><div class="bar"><i id="pb" style="width:' + Math.round(answeredCount(ex, c.ans, c.pics) / tot * 100) + '%"></i></div></div>';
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
    if(r.school)h+='<div class="card hero"><div class="lvl">'+esc(evaluationLabel(r))+'</div><p>'+(r.school.state==='pending'?'تم حفظ الحل. لم يُمنح أي تقدير حتى الآن؛ قيّمه وفق المعايير الأربعة أدناه.':r.school.state==='blank'?'لم تُرفق إجابة ولم تكتب فقرة.':'هذه الدرجة تقييم يدوي من ٧ وفق المعايير الموضحة.')+'</p></div>';else if(!r.tot&&r.pend)h+='<div class="card hero"><div class="lvl">بانتظار التقييم اليدوي</div><p>تم حفظ الإجابات الكتابية أو المصورة. تظهر الدرجة بعد تقييمها.</p></div>';else h += '<div class="card hero"><div class="big">' + ar(r.pct) + '٪</div><div class="lvl" style="color:var(--' + (lv.c === 'h' ? 'ok' : lv.c === 'm' ? 'warn' : 'bad') + ')">' + lv.n + '</div><div>' + esc(lv.t) + '</div>' +
      '<div class="stats"><span class="stat">صحيحة: ' + ar(r.ok) + '</span><span class="stat">خاطئة: ' + ar(r.bad) + '</span>' + (r.pend ? '<span class="stat">بانتظار التقييم: ' + ar(r.pend) + '</span>' : '') + '</div>' +
      (r.pend ? '<div class="note">' + ar(r.pend) + ' بنداً كتابياً أو مصوراً ينتظر التقييم. النسبة مؤقتة حتى يقيّم الطالب أو المشرف هذه الإجابات، ولا تُصحّح الصور تلقائيًا.</div>' : '') + '</div>';
    
    if(r.legacyTeacher)h+='<div class="note">هذه محاولة قديمة من ١٤ سؤالًا. أضيف السؤالان ١٥ و١٦ لاحقًا؛ أعد الحل للتدرب عليهما.</div>';
    if(!r.school)h += lessonsBlock(r.byL, true);
    h += '<h2>أسئلتك</h2><div class="tabs"><button data-act="rf" data-v="bad" aria-pressed="' + (S.rf === 'bad') + '">الأخطاء وما ينتظر التقييم</button><button data-act="rf" data-v="all" aria-pressed="' + (S.rf === 'all') + '">كل الأسئلة</button></div>';
    var n = 0, shownP = [];
    itemsOf(ex).forEach(function (it) {
      var gs = units(ex).filter(function (u) { return u.item === it; }).map(function (u) { return r.g[u.uid]; });
      var show = !((r.legacyTeacher)&&['15','16'].includes(it.id))&&(r.school || S.rf === 'all' || gs.indexOf(0) >= 0 || gs.indexOf(null) >= 0);
      if (show) { n++; var sc = secOf(ex, it); if (sc && sc.passage && shownP.indexOf(sc) < 0) { shownP.push(sc); h += passageHtml(sc, false); } h += reviewItem(ex, it, att, r); }
    });
    if (!n) h += '<div class="card empty">ما شاء الله! لا توجد أخطاء في هذا النموذج.</div>';
    h += '<div class="card"><b>إجابات الطالب وصور الحل</b><div class="muted">نزّل ملف الإجابات والصور وأرسله للمشرف، ليستورده من قسم «المشرف». لا تُرسل الصور تلقائياً.</div><button class="btn alt" data-act="package">تحميل ملف الإجابات والصور</button></div>';
    h += sendPanel('result');
    return h + '<div class="card"><button class="btn" data-exam-builder="errors">🎯 تدريب من أخطاء الطالب</button></div>';
  }
  function sentView() {
    var att = attFor(S.name, S.resId), ex = examById(S.resId); if (!att) return homeView();
    return '<div class="row" style="justify-content:space-between"><h2>تم حفظ إجاباتك - ' + exName(ex) + '</h2><button class="btn alt sm" data-act="home">رجوع للنماذج</button></div>' +
      '<div class="card hero"><div class="lvl" style="color:var(--ok)">أحسنت يا ' + esc(att.name) + '!</div><div>أنهيت النموذج. التصحيح عند المشرف (ولي الأمر أو المعلم). أرسل إجاباتك إليه الآن.</div></div>' +
      sendPanel('submit') + '<div class="card"><button class="btn alt" data-act="package">تحميل ملف الإجابات والصور</button></div><div class="card"><h3>رمز الإجابات</h3><div class="muted">إن لم يصل البريد، انسخ هذا الرمز وأرسله بأي وسيلة، الرمز النصي لا يشمل الصور؛ أرسل ملف الإجابات والصور عند وجودها.</div><textarea readonly id="codebox" dir="ltr" style="font-size:13px">' + esc(encodeAtt(att)) + '</textarea><div class="row" style="margin-top:6px"><button class="btn alt sm" data-act="copycode">نسخ الرمز</button></div><div id="cmsg" class="muted" role="status"></div></div>';
  }
  function supervisorView() {
    if (!KEYS_OK) return '<div class="note">تعذر تحميل الإجابات. حدّث الصفحة.</div>';
    if (S.view === 'review' && REV) return resultView();
    return '<h2>المشرف</h2><div class="card"><h3>إنشاء اختبار مخصص أو علاجي</h3><div class="row"><button class="btn" data-exam-builder="builder">اختيار الفصل والدروس والصفحات</button><button class="btn alt" data-exam-builder="errors">اختبار من أخطاء الطالب</button></div></div><div class="card"><b>استيراد ملف إجابات الطالب وصوره</b><div class="muted">اختر ملف JSON الذي نزّله الطالب. تعرض الصور بجوار السؤال لتقييمها يدويًا.</div><label class="btn alt photo-import">فتح ملف الإجابات<input type="file" accept=".json,application/json" id="import-answer"></label><div id="import-status" role="status"></div></div><div class="card"><b>تصحيح إجابات طالب</b><div class="muted">الصق «رمز الإجابات» الذي أرسله الطالب (من البريد أو الرسالة) ليظهر التصحيح والشرح والتوجيه، ويمكنك إرساله للطالب أو لولي أمره.</div><textarea id="codein" dir="ltr" placeholder="الصق الرمز هنا"></textarea><div class="row" style="margin-top:8px"><button class="btn" data-act="review">عرض التصحيح</button></div><div id="rvmsg" class="note" role="status" hidden></div></div>' +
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
      h += '<div class="muted">رتّبنا الدروس من الأضعف إلى الأقوى. ابدأ من الأول، واقرأ صفحاته في أوراق المراجعة، ثم أعد حل الأسئلة التي أخطأت فيها.</div>';
      g.forEach(function (x, i) {
        h += '<div class="tip"><b>' + ar(i + 1) + '. ' + esc(x.les.ch) + '</b><br>' + esc(x.les.ln) + ' <span class="chip ' + (x.p < 50 ? 'bad' : 'warn') + '">' + ar(x.p) + '٪</span><br>' +
          'صفحات الدرس في أوراق المراجعة: ص ' + ar(x.les.a) + '–' + ar(x.les.b) + (x.pages.length ? '<br>صفحات الأسئلة التي أخطأت فيها: ' + x.pages.map(ar).join('، ') : '') + '</div>';
      });
    }
    return h;
  }
  function answersView() {
    if (!KEYS_OK) return '<div class="note">تعذر تحميل الإجابات. حدّث الصفحة.</div>';
    var ex = examById(S.aex) || EX[0];
    var h = '<h2>قسم الإجابات</h2><div class="muted">نماذج الإجابة مع الشرح وصفحة المصدر من أوراق المراجعة. الأفضل أن تحل النموذج أولاً قبل النظر في الإجابات.</div>';
    h += '<div class="tabs">' + EX.map(function (e) { return '<button data-act="aex" data-v="' + e.id + '" aria-pressed="' + (e.id === ex.id) + '">' + exName(e) + '</button>'; }).join('') + '</div>';
    h += '<div class="row" style="margin:6px 0"><label for="alf"><b>تصفية حسب الدرس:</b></label><select id="alf" style="max-width:420px"><option value="all">كل الدروس</option>' +
      LES.concat([WRITING]).map(function (l) { return '<option value="' + l.id + '"' + (S.alf === l.id ? ' selected' : '') + '>' + esc(l.ch.split(':')[0] + ' - ' + l.ln) + '</option>'; }).join('') + '<option value="out"' + (S.alf === 'out' ? ' selected' : '') + '>خارج المقرر</option></select></div>';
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
    var byL = {}, rows = [], tot = 0, ok = 0, pend = 0;
    EX.forEach(function (ex) {
      var a = attFor(name, ex.id); if (!a) return;
      var r = result(ex, a); rows.push({ ex: ex, r: r, ts: a.ts });
      tot += r.tot; ok += r.ok;pend+=r.pend;
      Object.keys(r.byL).forEach(function (k) {
        var L = r.byL[k], T = byL[k] || (byL[k] = { les: L.les, ok: 0, n: 0, pend: 0, pages: [] });
        T.ok += L.ok; T.n += L.n; L.pages.forEach(function (p) { if (T.pages.indexOf(p) < 0) T.pages.push(p); });
      });
    });
    return { byL: byL, rows: rows, tot: tot, ok: ok, pend:pend,pct: tot ? Math.round(ok / tot * 100) : 0 };
  }
  function reportText(name, d) {
    var t = 'تقرير الطالب: ' + name + '\nعدد النماذج المحلولة: ' + ar(d.rows.length) + ' | '+(d.tot?'النسبة العامة للبنود المصححة: '+ar(d.pct)+'٪ ('+level(d.pct).n+')':d.pend?'بانتظار التقييم اليدوي':'لا توجد درجات آلية؛ انظر نتائج التعبير أدناه')+'\n\nالنماذج:\n';
    d.rows.forEach(function (x) { t += '- ' + exName(x.ex) + ': ' + evaluationLabel(x.r) + '\n'; });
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
    h += d.tot?'<div class="card hero"><div class="muted">النسبة العامة للبنود المصححة (درجة التعبير من ٧ تُعرض مستقلة)</div><div class="big">' + ar(d.pct) + '٪</div><div class="lvl">' + lv.n + '</div><div>' + esc(lv.t) + '</div></div>':'<div class="card hero"><div class="lvl">'+(d.pend?'بانتظار التقييم اليدوي':'نتائج التعبير أدناه')+'</div><p>لا توجد درجات آلية حتى الآن.</p></div>';
    h += '<div class="card"><h3>النماذج المحلولة</h3>' + d.rows.map(function (x) {
      return '<div class="lrow"><div class="nm">' + exName(x.ex) + '</div>'+(!x.r.school&&x.r.tot?'<div class="bar"><i class="' + barCls(x.r.pct) + '" style="width:' + x.r.pct + '%"></i></div>':'')+'<b>' + esc(evaluationLabel(x.r)) + '</b></div>';
    }).join('') + '</div>';
    h += lessonsBlock(d.byL, true);
    h += '<div class="row" style="margin-top:12px"><button class="btn alt" data-act="copy">نسخ التقرير</button><button class="btn alt" data-act="clear">حذف نتائج هذا الطالب</button></div><div id="rmsg" class="muted" role="status"></div>';
    return h + '<div class="card"><button class="btn" data-exam-builder="errors">🎯 إنشاء اختبار من الأخطاء</button></div>';
  }

  /* ---------- الرسم والأحداث ---------- */
  var NAV = [['questions', 'الأسئلة'], ['answers', 'الإجابات'], ['report', 'تقرير الطالب'], ['supervisor', 'المشرف']];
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
    if (photoSaveFailed) showStorageWarning();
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
    var c = S.cur; if (!c) return; if (c.pendingPhotos) { $('#fin').innerHTML='<div class="note">انتظر تجهيز الصور أولاً.</div><button class="btn" data-act="finish">إنهاء وتصحيح</button>'; return; } var ex = examById(c.id), left = units(ex).length - answeredCount(ex, c.ans, c.pics);
    if (left > 0 && !force) {
      $('#fin').innerHTML = '<div class="note">بقي ' + ar(left) + ' بنداً بدون إجابة، وستُحسب خاطئة. هل تريد الإنهاء الآن؟</div><div class="row"><button class="btn" data-act="finish" data-force="1">نعم، صحّح الآن</button><button class="btn alt" data-act="back">أكمل الحل</button></div>';
      return;
    }
    var old = attFor(c.name, c.id); if (old) ATT.splice(ATT.indexOf(old), 1);
    ATT.push({ name: c.name, exam: c.id, ts: new Date().toISOString(), revision: 3, ans: c.ans, pics: c.pics || {}, photoIds:Object.keys(c.pics||{}).filter(function(id){return c.pics[id].length;}), hint: c.hint || {}, cut: c.cut || {}, explained: c.explained || {}, self: {}, man: {} });
    removeDraft(c);S.cur = null; S.resId = c.id; S.view = KEYS_OK ? 'result' : 'sent'; S.rf = 'bad'; persist(); render(false);
  }
  function picList(att) { var o = []; Object.keys(att.pics || {}).forEach(function (id) { att.pics[id].forEach(function (d, i) { o.push({ name: 'سؤال-' + id + '-' + (i + 1) + '.jpg', id: id, data: d }); }); }); return o; }
  function dataFile(x) { var b = atob(x.data.split(',')[1]), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new File([u], x.name, { type: 'image/jpeg' }); }
  function shrink(file, cb) {
    var r = new FileReader(); r.onload = function () {
      var im = new Image(); im.onload = function () {
        var m = 1800, s = Math.min(1, m / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); cb(c.toDataURL('image/jpeg', 0.82));
      }; im.onerror = function () { cb(null); }; im.src = r.result;
    }; r.onerror = function () { cb(null); }; try { r.readAsDataURL(file); } catch(e) { cb(null); }
  }
  function sendMail(kind) {
    var st = $('#mst'), to = (($('#mailto') || {}).value || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(to)) { st.innerHTML = '<div class="note">اكتب بريداً إلكترونياً صحيحاً.</div>'; return; }
    var att = kind === 'submit' ? attFor(S.name, S.resId) : curAtt(), ex = examById(att.exam);
    var text = kind === 'submit' ? submitText(att, ex) : resultText(att, ex, result(ex, att));
    var subject = (kind === 'submit' ? 'إجابات الطالب ' : 'نتيجة الطالب ') + att.name + ' - ' + exName(ex);
    var imgs = picList(att);
    if (imgs.length) text += '\nصور مرفقة (' + ar(imgs.length) + '): ' + imgs.map(function (x) { return x.name; }).join('، ') + '\n';
    function fallback(msg) {
      var dl = imgs.length ? '<div class="note">الصور: حمّلها وأرفقها بالرسالة يدوياً (هذه النسخة لا ترسل الصور تلقائياً).<br>' + imgs.map(function (x) { return '<a download="' + esc(x.name) + '" href="' + x.data + '">' + esc(x.name) + '</a>'; }).join(' | ') + '</div>' : '';
      st.innerHTML = dl + '<div class="note">' + msg + '</div><textarea readonly id="mtext" style="font-size:14px;min-height:140px">' + esc(text) + '</textarea><div class="row" style="margin-top:6px"><button class="btn alt sm" data-act="copymail">نسخ الرسالة</button><a class="btn alt sm" style="text-decoration:none;display:inline-flex;align-items:center" href="mailto:' + encodeURIComponent(to).replace('%40', '@') + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text.slice(0, 1500)) + '">فتح تطبيق البريد</a></div><div class="muted">المرسل إليه: <span dir="ltr">' + esc(to) + '</span></div>';
    }
    if (!CFG.MAIL_ENDPOINT && imgs.length && navigator.canShare) {
      try {
        var files = [new File([text], 'إجابات-الطالب.txt', { type: 'text/plain' }), new File([JSON.stringify(packageAtt(att))], 'english6-'+att.exam+'-answers.json', {type:'application/json'})];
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
  async function printUpdated(ex, answers,word) {
    var root=document.createElement('div');root.id='eng6-print';root.dir='rtl';
    root.innerHTML='<h1>اللغة الإنجليزية السادس – '+esc(exName(ex))+(answers?' – الإجابات المحدّثة':' – الأسئلة المحدّثة')+'</h1><p>الفصل الدراسي الأول ١٤٤٨هـ</p>';
    ex.sections.forEach(function(sec){
      root.insertAdjacentHTML('beforeend','<h2>'+esc(sec.title)+'</h2>'+passageHtml(sec,true));
      sec.parts.forEach(function(part){
        if(part.instruction)root.insertAdjacentHTML('beforeend','<p>'+esc(part.instruction)+'</p>');
        part.items.forEach(function(it){
          var h=answers?reviewItem(ex,it,null,null):'<div class="q">'+head(ex,it)+(it.type==='mcq'?it.options.map(function(o){return '<p dir="ltr" lang="en">'+esc(o.k)+' – '+esc(o.t)+'</p>';}).join(''):it.type==='tf'?'<p>صح ( )　 خطأ ( )</p>':'<p>................................................................................</p>')+'</div>';
          root.insertAdjacentHTML('beforeend',h);
        });
      });
    });
    document.body.appendChild(root);
    try { if(word)await ExamWord.export(root,'English-'+ex.id+(answers?'-answers':'')+'.docx');else window.print(); } finally { root.remove(); }
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tab],[data-act]'); if (!t) return;
    if (t.dataset.tab) return setTab(t.dataset.tab);
    var a = t.dataset.act; if(a==='writingstudy'){S.aex='07';S.alf='all';setTab('answers');return;}if(a==='writingpractice'){if(S.cur?.id==='07'||(!S.cur&&requestedExamId()==='07')){setTab('questions');return;}location.href=modelLink('07');return;} if(a==='directlink'){var url=modelLink(t.dataset.ex);if(navigator.clipboard)navigator.clipboard.writeText(url).then(()=>t.textContent='تم النسخ').catch(()=>prompt('انسخ الرابط',url));else prompt('انسخ الرابط',url);return;}
    if(/^(print|word)[qa]$/.test(a)){printUpdated(examById(t.dataset.ex),a.endsWith('a'),a.startsWith('word'));return;}
    if (a === 'package') { var at0=curAtt(); if(at0)downloadPackage(at0); return; }
    if (a === 'hint') { doHint(t.dataset.id); return; }
    if (a === 'explain') {
      var c0 = S.cur, i0 = c0 && itemById(examById(c0.id), t.dataset.id);
      if (!i0 || !i0.k || !i0.k.ex) return;
      var b0 = $('#explain-' + i0.id);
      if (!b0.hidden) { b0.hidden = true; return; }
      c0.explained = c0.explained || {}; c0.explained[i0.id] = 1;
      b0.textContent = i0.k.ex;
      b0.hidden = false; saveDraft(); return;
    }
    if (a === 'cut') { doCut(t.dataset.id); return; }
    if (a === 'board') { openBoard(t.dataset.id); return; }
    if (a === 'start') {
      var nm = (($('#nm') || {}).value || '').trim(); S.name = nm;
      if (!nm) { var er = $('#nmerr'); if (er) er.hidden = false; var inp = $('#nm'); if (inp) inp.focus(); return; }
      var stored=draftFor(t.dataset.ex,nm);if(stored&&confirm('توجد محاولة محفوظة لهذا النموذج. هل تريد استئنافها؟'))activateDraft(stored);else {if(stored&&!confirm('هل تريد بدء حل جديد لهذا النموذج بدل المحاولة المحفوظة؟'))return;if(stored)removeDraft(stored);S.cur = { id: t.dataset.ex, name: nm, ans: {}, pics: {} };} S.view = null; persist(); render(false);
    } else if (a === 'home') { if(S.cur?.pendingPhotos){alert('انتظر تجهيز الصور أولًا.');return;}if(S.cur&&!confirm('هل تريد الرجوع للنماذج؟ ستُحفظ هذه المحاولة ويمكن استئنافها بالاسم نفسه.'))return;rememberDraft(S.cur);S.cur = null; S.view = null; REV = null; storePhotos(); render(false); }
    else if (a === 'back') { render(true); }
    else if (a === 'finish') finish(!!t.dataset.force);
    else if (a === 'viewres') { var nm2 = (($('#nm') || {}).value || '').trim(); if (nm2) S.name = nm2; S.resId = t.dataset.ex; S.view = KEYS_OK ? 'result' : 'sent'; render(false); }
    else if (a === 'rf') { S.rf = t.dataset.v; render(true); }
    else if (a === 'aex') { S.aex = t.dataset.v; render(false); }
    else if(a==='rubricsave'||a==='rubricreset'){var at=curAtt();if(!at||at.exam!=='07')return;var it=itemsOf(examById(at.exam))[0];if(!writingSubmitted(at,it))return;if(a==='rubricreset'){delete at.schoolRubric;persist();render(true);return;}var vals={};for(const c of SCHOOL_CRITERIA){var v=$('#rubric-'+c.key)?.value;if(v==null||v===''){var st=$('#rubric-status');if(st)st.textContent='اختر درجة لكل معيار أولًا.';return;}vals[c.key]=Number(v);}var pts=checkedRubric(vals);if(!pts)return;at.schoolRubric=pts;persist();render(true);}
    else if (a === 'self') { var at = curAtt();if(at?.exam==='07')return; at.self = at.self || {}; at.self[t.dataset.u] = +t.dataset.v; persist(); render(true); }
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
    } else if (a === 'mklink') {
      var lm = (($('#lk-mail') || {}).value || '').trim(), lo = $('#lk-out');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lm)) { lo.innerHTML = '<div class="note">اكتب بريداً إلكترونياً صحيحاً.</div>'; return; }
      var url = location.href.split('#')[0] + '#go=' + $('#lk-ex').value + '&to=' + b64u(lm);
      lo.innerHTML = '<div class="tip good">الرابط جاهز. أرسله للطالب:</div><textarea readonly id="lk-url" dir="ltr" style="min-height:90px;font-size:13px">' + esc(url) + '</textarea><button class="btn alt sm" data-act="cplk">نسخ الرابط</button> <span id="lk-m" class="muted"></span>';
    } else if (a === 'cplk') {
      var lu = $('#lk-url'); lu.select(); try { navigator.clipboard.writeText(lu.value).then(function () { $('#lk-m').textContent = 'تم نسخ الرابط.'; }); } catch (er6) { $('#lk-m').textContent = 'حدّد الرابط وانسخه يدوياً.'; }
    } else if (a === 'rmpic') {
      var pc = S.cur && S.cur.pics && S.cur.pics[t.dataset.id]; if (pc) { pc.splice(+t.dataset.i, 1); if (!pc.length && S.cur.ans[t.dataset.id] === PICMARK) S.cur.ans[t.dataset.id] = ''; var th = $('#th-' + t.dataset.id); if (th) th.innerHTML = thumbs(t.dataset.id, pc); updateProg(); storePhotos(); }
    } else if (a === 'clear2') {
      ATT = ATT.filter(function (x) { return x.name !== S.rn; });savedDrafts=savedDrafts.filter(x=>x.name!==S.rn);if(S.cur?.name===S.rn)S.cur=null; S.rn = ''; persist(); render(false);
    }
  });
  var PICMARK = '(إجابة مصوّرة - انظر الصورة المرفقة)';
  function onPick(el) {
    var id=el.dataset.pic,c=S.cur;if(!c||!photoEligible(itemById(examById(c.id),id)))return;
    c.pics=c.pics||{};var list=c.pics[id]=c.pics[id]||[];
    var files=Array.from(el.files||[]).slice(0,Math.max(0,6-list.length)), status=$('#ps-'+id);
    el.value='';
    if(!files.length){if(status)status.textContent='الحد الأقصى ٦ صور لكل سؤال.';return;}
    c.pendingPhotos=(c.pendingPhotos||0)+1;
    if(status)status.textContent='جارٍ تجهيز الصور…';
    Promise.all(files.map(function(f){return new Promise(function(resolve){if(f.size>25*1024*1024){resolve(null);return;} shrink(f,resolve);});})).then(function(ds){
      c.pendingPhotos--;
      ds.forEach(function(d){if(d && list.length<6)list.push(d);});
      if(S.cur!==c)return;
      var th=$('#th-'+id);if(th)th.innerHTML=thumbs(id,list);
      var st=$('#ps-'+id);if(st)st.textContent=ds.some(function(d){return !d;})?'تعذّر فتح بعض الصور. جرّب JPG أو PNG أصغر من ٢٥ ميغابايت.':'تم إرفاق '+ar(list.length)+' صورة.';
      updateProg(); storePhotos();
    });
  }
  function onInput(e) {
    var el = e.target, id = el.dataset && el.dataset.id; if (!id) return; if(el.matches('textarea') && $('#wc-'+id))$('#wc-'+id).textContent=wordCountLabel(el.value,S.cur&&itemsOf(examById(S.cur.id)).find(x=>x.id===id));
    if (S.cur && el.matches('input[type=text],textarea,select,input[type=radio]')) { S.cur.ans[id] = el.value; updateProg(); saveDraft(); snap(); }
  }
  document.addEventListener('input', onInput);
  document.addEventListener('change', function (e) {
    var el = e.target;
    if (el.id === 'import-answer') {
      var f=el.files&&el.files[0], st=$('#import-status');if(!f)return;
      if(f.size>100*1024*1024){st.textContent='الملف أكبر من الحد المسموح.';return;}
      f.text().then(function(raw){var att=importPackage(raw);REV={att:att};S.view='review';S.rf='all';render(false);}).catch(function(){st.textContent='تعذّر استيراد الملف. اختر ملف الإجابات الصحيح.';});
    } else if (el.id === 'alf') { S.alf = el.value; render(false); }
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
    if(S.tab==='answers'&&requestedExamId())S.aex=requestedExamId();restorePhotos(function(){render(false);});
  }
  if (window.KEYS) mergeKeys(window.KEYS);;

  if(window.ExamBuilder)ExamBuilder.install({
    subject:'eng6',name:'اللغة الإنجليزية الصف السادس',disabled:false,exams:()=>EX,allExams:()=>EX.concat(VEX),lessons:LES.concat([OUT,NEWT,WRITING,NA]),prepare:async()=>{if(!KEYS_OK)throw Error('تعذر تحميل مفاتيح الإجابات. حدّث الصفحة.');},
    attempts:()=>REV&&REV.att?ATT.concat([REV.att]):ATT,decode:decodeAtt,currentName:()=>S.tab==='report'?S.rn||S.name||'':S.tab==='supervisor'&&REV?.att?REV.att.name:S.name||'',units:units,grade:gradeUnit,format:escBr,img:imgTag,table:tableTag,matchChoices:matchChoices,hint:row=>hintText(row.it)
  });
  var hot = window.claude && window.claude.hot;
  if (hot && hot.ready) hot.ready(function (d) { start(d && d.S ? d : null); }); else start(null);
})();
