/* Custom and remedial exam builder. All records stay in this browser unless the user exports them. */
(function(){
'use strict';
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[+d]);
const en=s=>String(s??'').replace(/[٠-٩]/g,d=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/[۰-۹]/g,d=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plain=s=>en(s).replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/\s+/g,' ').trim();
const encode=o=>{let b=new TextEncoder().encode(JSON.stringify(o)),s='';for(let v of b)s+=String.fromCharCode(v);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const decode=s=>{if(typeof s!=='string'||s.length>20000||!/^[A-Za-z0-9_-]+$/.test(s))throw Error('الرابط غير صالح.');s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0))))};
function ranges(pg){
 if(Array.isArray(pg))return pg.flatMap(ranges);
 let s=en(pg);if(/خارج|جديد/.test(s))return [];
 return [...s.matchAll(/(\d+)(?:\s*[-–—إلى]+\s*(\d+))?/g)].map(m=>[+m[1],+(m[2]||m[1])]).filter(([a,b])=>a>0&&b>=a&&b<=2000);
}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;}
function validSpec(o,subject,bank){if(!o||o.v!==1||o.subject!==subject||!Array.isArray(o.ids)||o.ids.length<1||o.ids.length>100||new Set(o.ids).size!==o.ids.length||!o.ids.every(id=>typeof id==='string'&&bank.has(id)))throw Error('هذا الرابط لا يطابق بنك أسئلة المادة.');return {v:1,subject,ids:o.ids.slice(),help:o.help!==false,kind:o.kind==='remedial'?'remedial':'custom'}}
function fingerprint(row){let i=row.it,origin=row.ex.kid||row.ex.id;
 let norm=t=>en(t).replace(/\s+/g,' ').trim();let base=i.original||i,text=norm(base.text||i.text),pass=row.sec.passage;
 // Generic wording requires its choices/table/context; visual questions must not be merged by text alone.
 let extras={context:row.context?norm(row.context.originalText||row.context.text):'',t2:norm(i.text2),pass:pass?norm([pass.title,...(pass.paras||[])].join(' ')):'',table:i.table||i.original?.table||null,rows:i.rows||null,labels:i.labels||null,images:[row.part.image,i.image,i.group,row.context?.image].filter(Boolean).map(x=>origin+'/'+x),options:text.length<28?(base.options||[]).map(o=>norm(o.t)).sort():null,answer:base.options?.find(o=>o.k===base.k?.a)?.t||null};
 return text+'|'+JSON.stringify(extras);
}
function bankRows(exams,units,lessons){let rows=[];for(const ex of exams){for(const sec of ex.sections)for(const part of sec.parts)for(const it of part.items){
 if(!it.k||it.k.a==null)continue;
 let us=units(ex).filter(u=>u.item===it);if(!us.length)continue;
 let pages=us.flatMap(u=>ranges(u.pg));let ls=new Set(us.map(u=>u.les&&u.les.id).filter(Boolean));
 for(let l of lessons)if(pages.some(([a,b])=>a<=l.b&&b>=l.a))ls.add(l.id);
 const contextIds={'02:2d-2':'2d-1','02:3b-2':'3b-1','02:3b-3':'3b-1','02:3b-5':'3b-4','02:3b-6':'3b-4','02:3b-7':'3b-4','02:4a-2':'4a-1','02:4a-4':'4a-3','02:4a-6':'4a-5','03:4b-2':'4b-1','04:3b-2':'3b-1','04:3b-3':'3b-1','04:3b-4':'3b-1','07:4a-2':'4a-1','10:3b-2':'3b-1','11:4b-2':'4b-1'};
 let context=ex.builderSubject==='sci6'?part.items.find(x=>x.id===contextIds[ex.id+':'+it.id]):null;
 let row={id:ex.id+':'+it.id,ex,sec,part,it,us,pages,ls:[...ls],context};row.fp=fingerprint(row);rows.push(row);
 }}return rows;}
function selectRows(rows,filter){
 let seen=new Set();return rows.filter(r=>{
  if(filter.lessons?.length&&!r.ls.some(l=>filter.lessons.includes(l)))return false;
  if(filter.from&&(!r.pages.some(([a,b])=>a<=filter.to&&b>=filter.from)))return false;
  let type=r.it.builderType||(r.it.picks?'mcq':r.it.type); if(filter.type&&filter.type!=='all'&&!(filter.type==='written'?['text','fill','cells'].includes((r.it.original||r.it).type):type===filter.type))return false;
  if(filter.dedupe!==false){if(seen.has(r.fp))return false;seen.add(r.fp);}return true;
 });
}
function attemptTime(v){
 if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/.test(v))return '';
 let t=Date.parse(v);return Number.isFinite(t)?new Date(t).toISOString():'';
}
function chronology(a){return attemptTime(a?.ts)||''}
function resultPayload(a){return {format:'exam-builder-result-v1',spec:a.spec,run:a.run,name:a.name,ts:chronology(a)||null,answers:a.answers,manual:a.manual,photoIds:a.photoIds||[],pics:a.pics||{}}}
function importIdentity(o,history){
 if(typeof o.run!=='string'||!/^eb-[\w-]{1,70}$/.test(o.run))throw Error('Invalid run');
 let name=String(o.name||'طالب').slice(0,60),previous=history.find(x=>x.run===o.run);
 if(previous&&(previous.name!==name||previous.spec.subject!==o.spec.subject||JSON.stringify(previous.spec.ids)!==JSON.stringify(o.spec.ids)))throw Error('Conflicting run');
 return {run:o.run,name,ts:attemptTime(o.ts)||chronology(previous),importedAt:new Date().toISOString(),previous};
}
function install(api){
 if(!api||api.disabled)return;let subject=api.subject, key='exam-builder-history-v1:'+subject, bank=null,allRows=[],fullRows=[],dlg=null,mode='builder',current=null,history=[],imports=[];
 try{history=JSON.parse(localStorage.getItem(key)||'[]');if(!Array.isArray(history))history=[];imports=JSON.parse(localStorage.getItem(key+':imports')||'[]');if(!Array.isArray(imports))imports=[];}catch{}
 const draftKey=key+':draft';
 function savedDraft(){try{let d=JSON.parse(localStorage.getItem(draftKey)||'null');if(!d||!d.run||d.done||typeof d.name!=='string'||!d.answers||!d.aids)return null;d.spec=validSpec(d.spec,subject,bank);d.pos=Math.max(0,Math.min(d.spec.ids.length-1,Number(d.pos)||0));return d}catch{return null}}
 function saveDraft(){if(!current?.run||current.done)return;try{localStorage.setItem(draftKey,JSON.stringify(current,(k,v)=>k==='pics'||k==='pending'?undefined:v));}catch{note('تعذر حفظ المسودة. أكمل المحاولة قبل إغلاق الصفحة.');}}
 function saveDraftPhotos(){if(!current?.run||current.done)return;let a=current;saveDraft();ExamTools.photoWrite(key+':'+a.run,a.pics||{}).catch(()=>note('تعذر حفظ الصور في المسودة؛ أكمل المحاولة ونزّل ملف النتيجة.'));}
 function draftCard(spec){let d=savedDraft();if(!d||spec&&JSON.stringify(d.spec.ids)!==JSON.stringify(spec.ids))return '';return '<div class="card"><b>محاولة محفوظة غير مكتملة</b><div class="muted">'+esc(d.name)+' · '+ar(d.spec.ids.length)+' سؤالًا</div><button class="btn" data-eb="resume-draft">استئناف المحاولة</button></div>'}
 async function resumeDraft(){let d=savedDraft();if(!d){note('لا توجد مسودة متاحة.');return}current={...d,pics:{},pending:0};let a=current;try{a.pics=await ExamTools.photoRead(key+':'+a.run)}catch{}if(current!==a||!dlg)return;renderQuestion();if((a.photoIds||[]).some(id=>!a.pics[id]?.length))note('بعض الصور السابقة غير متاحة؛ أعد إرفاقها قبل الإنهاء.');}
 function clearDraft(run){try{const d=JSON.parse(localStorage.getItem(draftKey)||'null');if(d?.run===run)localStorage.removeItem(draftKey)}catch{}}
 const localSave=()=>{try{localStorage.setItem(key,JSON.stringify(history,(k,v)=>k==='pics'?undefined:v));return true}catch{return false}};
 function getNames(){return [...new Set([...[...api.attempts(),...imports].map(a=>a.name),...history.map(a=>a.name)].filter(x=>typeof x==='string'&&x.trim()))].sort((a,b)=>a.localeCompare(b,'ar'))}
 function createDialog(){if(dlg?.open)return dlg;if(dlg)dlg.remove();dlg=document.createElement('dialog');dlg.className='builder-dialog';dlg.dir='rtl';dlg.addEventListener('cancel',e=>{if(current?.pending){e.preventDefault();note('انتظر تجهيز الصور أولًا.')}});dlg.addEventListener('close',()=>{saveDraft();dlg.remove();dlg=null;current=null});document.body.appendChild(dlg);dlg.showModal();return dlg}
 function shell(title,html){let d=createDialog();d.innerHTML='<header class="builder-head"><div><strong>'+esc(api.name)+'</strong><h2>'+esc(title)+'</h2></div><button class="btn alt sm" data-eb="close">إغلاق ×</button></header><div class="builder-body">'+html+'</div>';d.onclick=click;d.oninput=input;d.onchange=change;return d}
 function note(msg){let el=dlg?.querySelector('#eb-status');if(el)el.textContent=msg}
 function loading(){shell('منشئ الاختبارات','<div class="card" role="status">جارٍ تجهيز بنك الأسئلة والدروس…</div>')}
 async function prepare(){if(bank)return;await api.prepare();const exams=api.exams();allRows=bankRows(exams,api.units,api.lessons);fullRows=bankRows(api.allExams(),api.units,api.lessons);if(!allRows.length)throw Error('تعذر تحميل بنك الأسئلة.');bank=new Map(allRows.map(r=>[r.id,r]));}
 function open(mode0='builder',preferred=''){mode=mode0;loading();prepare().then(()=>{if(!dlg)return;builder(preferred)}).catch(e=>{if(dlg)shell('منشئ الاختبارات','<div class="note">'+esc(e.message||'تعذر تحميل البنك. تحقق من الاتصال.')+'</div><button class="btn" data-eb="retry">حاول مرة أخرى</button>')})}
 function lessonOptions(){let groups=new Map();for(let l of api.lessons){if(!groups.has(l.ch))groups.set(l.ch,[]);groups.get(l.ch).push(l);}
 return [...groups].map(([ch,ls],j)=>'<details class="card lesson-group" '+(ls.length<4?'open':'')+'><summary><label><input type="checkbox" data-eb-ch="'+j+'"> '+esc(ch)+'</label></summary><div>'+ls.map(l=>'<label class="lesson-check"><input type="checkbox" name="lesson" value="'+esc(l.id)+'" data-group="'+j+'"> '+esc(l.ln)+(l.none?' <small>بلا صفحات محددة</small>':' <small>ص '+ar(l.a)+'–'+ar(l.b)+'</small>')+'</label>').join('')+'</div></details>').join('');
 }
 function builder(preferred=''){current=null;let ns=getNames(),saved=preferred||api.currentName()||'';
  shell('منشئ الاختبارات المخصصة والعلاجية',
 draftCard()+'<div class="builder-tabs"><button data-eb="tab" data-mode="builder" class="btn '+(mode==='builder'?'':'alt')+'">📝 اختبار مخصص</button><button data-eb="tab" data-mode="errors" class="btn '+(mode==='errors'?'':'alt')+'">🎯 اختبار من الأخطاء</button><button data-eb="history" class="btn alt">سجل الاختبارات</button></div>'+
 (mode==='errors'?'<div class="card"><label>اسم الطالب<select id="eb-student"><option value="">اختر اسمًا</option>'+ns.map(n=>'<option value="'+esc(n)+'" '+(n===saved?'selected':'')+'>'+esc(n)+'</option>').join('')+'</select></label><label><input type="checkbox" id="eb-blanks"> تضمين الأسئلة التي تركها دون إجابة</label><div class="muted">تُجمع الأخطاء المؤكدة من نتائج النماذج وهذه الاختبارات على هذا المتصفح. تُستبعد الإجابات التي تنتظر تقييمًا يدويًا، وتُزال الأخطاء بعد إتقانها في محاولة أحدث.</div><div id="eb-error-stats"></div></div>':'')+
 '<div class="card"><h3>اختر نطاق الاختبار</h3><p class="muted">اترك الدروس والصفحات دون اختيار لتشمل كامل البنك؛ يمكن الجمع بين الدروس والصفحات (تقاطع النطاقين). صفحات المصدر وفق الفهرسة الموجودة في الموقع.</p><div class="builder-filters"><label>من صفحة<input type="text" inputmode="numeric" id="eb-from" placeholder="اختياري"></label><label>إلى صفحة<input type="text" inputmode="numeric" id="eb-to" placeholder="اختياري"></label><label>نوع الأسئلة<select id="eb-type"><option value="all">جميع الأنواع</option><option value="mcq">اختيار من متعدد</option><option value="tf">صح / خطأ</option><option value="written">كتابية أو كانت كتابية في الأصل</option></select></label><label>عدد الأسئلة<input type="text" inputmode="numeric" id="eb-count" value="20"></label></div><details class="card" open><summary>الفصول والدروس (اختيار متعدد)</summary>'+lessonOptions()+'</details><label><input type="checkbox" id="eb-dedupe" checked> استبعاد التكرار المطابق مع مراعاة سياق السؤال</label><label><input type="checkbox" id="eb-random" checked> ترتيب عشوائي</label><label><input type="checkbox" id="eb-help" checked> السماح بالتلميح وحذف خيار والشرح</label><div id="eb-available" class="note" role="status"></div><button class="btn" data-eb="generate">إنشاء الاختبار</button><div role="status" id="eb-status"></div></div>'+
 '<div class="card"><h3>استيراد نتائج الطالب</h3><label>رمز الإجابات من نموذج سابق (اختياري)<textarea dir="ltr" id="eb-legacy-code" placeholder="الصق الرمز الذي أرسله الطالب"></textarea></label><button class="btn alt sm" data-eb="import-code">إضافة نتيجة النموذج السابق</button><h3>أو استيراد ملف نتيجة مخصصة</h3><label class="btn alt photo-import">فتح ملف النتيجة<input type="file" id="eb-import" accept=".json,application/json"></label><div class="muted">لا تُغادر بيانات الطالب جهازه إلا عند اختياره مشاركة الملف. يمكن استيرادها هنا لإكمال التقييم وتحديث السجل.</div></div>');
 refresh();
 }
 function readFilter(){let q=id=>dlg.querySelector(id),f=en(q('#eb-from').value).trim(),t=en(q('#eb-to').value).trim(),from=0,to=0;if(f||t){if(!/^\d+$/.test(f)||!/^\d+$/.test(t)||+f<1||+t<+f||+t>2000)throw Error('اكتب نطاق صفحات صحيحًا: من وإلى.');from=+f;to=+t}
 let n=en(q('#eb-count').value).trim();if(!/^\d+$/.test(n)||+n<1||+n>100)throw Error('عدد الأسئلة من ١ إلى ١٠٠.');
 return {lessons:[...dlg.querySelectorAll('input[name=lesson]:checked')].map(x=>x.value),from,to,type:q('#eb-type').value,count:+n,dedupe:q('#eb-dedupe').checked,random:q('#eb-random').checked,help:q('#eb-help').checked};
 }
 function oldOutcome(row,att,blanks){
  if(subject==='ar5'&&att.exam==='01'&&Number(att.revision||0)<3&&/^3a?-[1-4]$/.test(row.it.id))return null;
  const r=row.us.map(u=>{let filled=String((att.ans||{})[u.uid]||'').trim()||((att.pics||{})[row.it.id]||[]).length||(att.photoIds||[]).includes(row.it.id);if(!filled)return blanks?0:null;try{return api.grade(u,att)}catch{return null}});
  if(r.includes(0))return 0;if(r.length&&r.every(x=>x===1))return 1;return null;
 }
 function errorInfo(name,blanks){
  let latest=new Map(),events=[];
  if(!name)return {rows:[],wrong:0,mastered:0};
  let existing=[...api.attempts(),...imports].filter(a=>a.name===name).map(a=>({ts:chronology(a),a}));
  let custom=history.filter(a=>a.name===name).map(a=>({ts:chronology(a),custom:a}));
  [...existing,...custom].sort((a,b)=>String(a.ts).localeCompare(String(b.ts))).forEach(e=>{
    if(e.a){for(let row of fullRows.filter(r=>r.ex.id===e.a.exam)){let g=oldOutcome(row,e.a,blanks);if(g!==null)events.push([row.fp,g]);}}
    else {for(let id of e.custom.spec.ids){let row=bank.get(id);if(!row)continue;let out=e.custom.outcomes?.[id];if(out===0&&!blanks&&!e.custom.answered?.[id])continue;if(out===0||out===1)events.push([row.fp,out]);}}
  });
  const everWrong=new Set();for(let [f,g] of events){latest.set(f,g);if(g===0)everWrong.add(f)}
  let wrongSet=new Set([...latest].filter(([f,g])=>g===0).map(([f])=>f)),chosen=new Map();
  for(let r of allRows)if(wrongSet.has(r.fp)&&!chosen.has(r.fp))chosen.set(r.fp,r);
  // A comprehensive-only question may not have identical numbering but remains available from the bank.
  return {rows:[...chosen.values()],wrong:chosen.size,mastered:[...everWrong].filter(f=>latest.get(f)===1).length};
 }
 function available(){let f=readFilter(),rows=allRows;if(mode==='errors'){let nm=dlg.querySelector('#eb-student').value;let e=errorInfo(nm,dlg.querySelector('#eb-blanks').checked);dlg.querySelector('#eb-error-stats').innerHTML='<div class="stats"><span>أخطاء للمراجعة: '+ar(e.wrong)+'</span><span>أخطاء أتقنها لاحقًا: '+ar(e.mastered)+'</span></div>';rows=e.rows;}
 return {f,rows:selectRows(rows,f)};
 }
 function refresh(){if(!dlg?.querySelector('#eb-available'))return;try{let {f,rows}=available();dlg.querySelector('#eb-available').textContent='الأسئلة المتاحة الآن: '+ar(rows.length)+' · سيُنشأ '+ar(Math.min(f.count,rows.length))+' سؤالًا.';note('')}catch(e){dlg.querySelector('#eb-available').textContent=e.message}}
 function generate(){try{let {f,rows}=available();if(!rows.length)throw Error('لا توجد أسئلة مطابقة. غيّر النطاق أو نوع الأسئلة، أو حل نموذجًا أولًا.');if(f.random)rows=shuffle(rows);let spec={v:1,subject,ids:rows.slice(0,f.count).map(r=>r.id),kind:mode==='errors'?'remedial':'custom',help:f.help};let nm=mode==='errors'?dlg.querySelector('#eb-student').value:'';preview(spec,nm,rows.length<f.count?'المتاح أقل من العدد المطلوب؛ لم نضف أسئلة مكررة أو خارج النطاق.':'');}catch(e){note(e.message)}}
 function preview(spec,nm='',message=''){spec=validSpec(spec,subject,bank);current={spec,name:nm};let u=new URL(location.pathname,location.origin);u.searchParams.set('custom',encode(spec));
  let rows=spec.ids.map(id=>bank.get(id)),lessonMap=new Map();rows.forEach(r=>{let l=r.us[0].les?.ln||'غير محدد';lessonMap.set(l,(lessonMap.get(l)||0)+1)});
  shell(spec.kind==='remedial'?'اختبار علاجي جاهز':'نموذج مخصص جاهز',draftCard(spec)+'<div class="card"><div class="stats"><span>الأسئلة: '+ar(rows.length)+'</span><span>المساعدة: '+(spec.help?'مفعلة':'معطلة')+'</span></div>'+(message?'<p class="note">'+esc(message)+'</p>':'')+'<h3>توزيع الأسئلة</h3>'+[...lessonMap].map(([l,n])=>'<div>'+esc(l)+' — '+ar(n)+'</div>').join('')+'</div><div class="card"><h3>رابط مباشر للطالب</h3><p class="muted">الرابط يحمل معرّفات الأسئلة فقط؛ لا يحمل اسم الطالب أو درجاته.</p><textarea readonly dir="ltr" id="eb-link">'+esc(u.href)+'</textarea><div class="row"><button class="btn alt" data-eb="copy">نسخ الرابط</button><button class="btn alt" data-eb="back">تعديل الاختيار</button><button class="btn alt" data-eb="printq">طباعة الأسئلة / PDF</button><button class="btn alt" data-eb="printa">طباعة الإجابات</button></div></div><div class="card"><label>اسم الطالب<input id="eb-name" type="text" value="'+esc(nm||api.currentName()||'')+'" maxlength="60" placeholder="أدخل الاسم"></label><button class="btn" data-eb="start">ابدأ الحل</button><div role="status" id="eb-status"></div></div>');
 }
 function start(){let name=dlg.querySelector('#eb-name').value.trim();if(!name){note('أدخل اسم الطالب أولًا.');return}let spec=current.spec;if(savedDraft()&&!confirm('توجد محاولة سابقة غير مكتملة. هل تريد بدء محاولة جديدة بدلها؟'))return;current={spec,name,run:'eb-'+Date.now()+'-'+Math.random().toString(36).slice(2,8),pos:0,answers:{},pics:{},manual:{},aids:{},ts:'',done:false,pending:0};renderQuestion();}
 function activeRow(){return bank.get(current.spec.ids[current.pos])}
 function source(i){return api.format(i)}
 function question(row){
  let i=row.it;let s=(row.sec.passage?'<details class="passage" open><summary>'+source(row.sec.passage.title||'النص القرائي')+'</summary>'+(row.sec.passage.paras||[]).map(x=>'<p>'+source(x)+'</p>').join('')+'</details>':'');
  if(row.part.instruction)s+='<p class="muted">'+source(row.part.instruction)+'</p>';
  if(i.type==='match'&&!i.text)s+='<div class="qt">صل بين العناصر بما يناسبها من الخيارات الآتية.</div>';
  if(row.context)s+='<div class="card"><b>معطيات السؤال من المصدر</b><p>'+source(row.context.originalText||row.context.text)+'</p>'+(row.context.table?api.table(row.context.table):'')+'</div>';
  if(!row.part.instruction&&!row.context&&(i.text||'').length<30&&row.sec.title)s+='<p class="muted">'+source(row.sec.title)+'</p>';
  let imgs=[row.part.image,i.group,i.image,row.context?.image].filter(Boolean);let unique=[...new Set(imgs)];s+=unique.map(im=>api.img(row.ex,im)).join('');
  s+='<div class="qt">'+source(i.text||'')+'</div>';
  if(i.table)s+=api.table(i.table);
  if(i.text2)s+='<div class="qt">'+source(i.text2)+'</div>';
  if(i.type==='match')s+=api.matchChoices(i);
  return s;
 }
 function options(row){let i=row.it;if(i.type==='mcq')return i.options||[];if(i.picks&&i.k.pick!=null)return i.picks.map((t,n)=>({k:t,t,lb:'أبجده'[n]||String(n+1)}));if(i.type==='tf')return ['صح','خطأ'].map(t=>({k:t,t,lb:''}));return null}
 function answerFields(row){let i=row.it,vals=current.answers[row.id]||{},a=current.aids[row.id]||{},opts=options(row);
  if(opts)return opts.filter(o=>o.k!==a.cut).map(o=>'<label class="opt"><input type="radio" name="eb-choice" data-eb-answer="'+esc(i.id)+'" value="'+esc(o.k)+'" '+(vals[i.id]===o.k?'checked':'')+'><span class="k">'+esc(o.lb??o.k)+'</span><span>'+source(o.t)+'</span></label>').join('');
  if(i.levels)return i.labels.map((l,n)=>'<label>'+source(l)+'<select data-eb-answer="'+esc(i.id+'.'+n)+'"><option value="">اختر</option>'+i.levels.map(v=>'<option '+(vals[i.id+'.'+n]===v?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>').join('');
  if(i.type==='match')return i.rows.map((r,n)=>'<label>'+source(r.t)+'<select data-eb-answer="'+esc(i.id+'.'+n)+'"><option value="">اختر</option>'+i.choices.map(o=>'<option value="'+esc(o.k)+'" '+(vals[i.id+'.'+n]===o.k?'selected':'')+'>'+esc(o.k)+'</option>').join('')+(i.choices.some(o=>o.k==='لا يوجد')?'':'<option '+(vals[i.id+'.'+n]==='لا يوجد'?'selected':'')+'>لا يوجد</option>')+'</select></label>').join('');
  if(i.type==='cells')return i.labels.map((l,n)=>'<label>'+source(l)+'<input type="text" data-eb-answer="'+esc(i.id+'.'+n)+'" value="'+esc(vals[i.id+'.'+n]||'')+'"></label>').join('');
  return '<textarea data-eb-answer="'+esc(i.id)+'" placeholder="اكتب إجابتك هنا">'+esc(vals[i.id]||'')+'</textarea>';
 }
 function canPhoto(row){return ['text','fill','cells'].includes((row.it.original||row.it).type)&&!row.it.picks;}
 function correct(row){let i=row.it,opts=options(row),k=i.k;if(opts){let v=i.picks?k.pick:k.a;let o=opts.find(o=>o.k===v);return o?o.t:String(k.a??'');}return Array.isArray(k.a)?k.a.join(' | '):String(k.a??'')}
 function explanation(row){let e=row.it.k.ex;return Array.isArray(e)?e.join(' — '):e||'الإجابة النموذجية: '+correct(row)}
 function answered(id){let a=current.answers[id]||{};return Object.values(a).some(v=>String(v).trim())||!!current.pics[id]?.length||(current.photoIds||[]).includes(id)}
 function renderQuestion(){
  let row=activeRow(),a=current.aids[row.id]||{},num=current.pos+1,total=current.spec.ids.length,done=current.spec.ids.filter(answered).length,opts=options(row);
  shell(current.spec.kind==='remedial'?'الاختبار العلاجي':'الاختبار المخصص','<div class="prog"><b>السؤال '+ar(num)+' من '+ar(total)+'</b><span> · تم حل '+ar(done)+'</span><div class="bar"><i style="width:'+Math.round(done/total*100)+'%"></i></div></div><div class="q"'+(window.ExamInk?ExamInk.attrs(current,row.it,saveDraft,{id:row.id,lang:subject==='eng6'?'en':'ar',attach:canPhoto(row)?d=>{if(!ExamTools.validImage(d)||(current.pics[row.id]||[]).length>=6)return false;storePhoto(row,d);renderQuestion();return true;}:null}):'')+'>'+question(row)+answerFields(row)+(canPhoto(row)?ExamTools.picHTML(row.id,current.pics[row.id]||[]):'')+'<div class="exam-aids">'+(current.spec.help?'<button class="btn alt sm" data-eb="hint">💡 تلميح</button>'+(opts&&opts.length>2?'<button class="btn alt sm" data-eb="cut" '+(a.cut?'disabled':'')+'>✂ حذف خيار</button>':'')+'<button class="btn alt sm" data-eb="explain">📖 شرح</button>':'')+'<button class="btn alt sm" data-eb="board">🖊 سبورة</button></div>'+(a.hint?'<div class="hintbox">'+source(api.hint(row)||'راجع القاعدة أو الدرس ثم حدّد المطلوب قبل الحل.')+'</div>':'')+(a.explain?'<div class="hintbox">'+source(explanation(row))+'</div>':'')+'</div><div class="row">'+(num>1?'<button class="btn alt" data-eb="prev">السابق</button>':'')+(num<total?'<button class="btn" data-eb="next">التالي</button>':'')+'<button class="btn alt" data-eb="map">خريطة الأسئلة</button><button class="btn" data-eb="finish">إنهاء وتصحيح</button></div><div role="status" id="eb-status"></div>');
  saveDraft();
 }
 function storePhoto(row,d){if(!ExamTools.validImage(d))return;let l=current.pics[row.id]||=[];if(l.length>=6){note('الحد الأقصى ٦ صور.');return}l.push(d);current.photoIds=[...new Set([...(current.photoIds||[]),row.id])];delete current.answers[row.id];saveDraftPhotos();}
 function assessRow(row,a){
  let ans=a.answers[row.id]||{},photo=a.pics?.[row.id]?.length||a.photoIds?.includes(row.id),filled=Object.values(ans).some(v=>String(v).trim());
  if(a.manual&&Object.hasOwn(a.manual,row.id))return a.manual[row.id]===1?1:0;
  if(photo)return null;if(!filled)return 0;
  let vals=row.us.map(u=>{try{return api.grade(u,{ans,choice:!row.it.picks||row.it.k.pick!=null,mobile:true,mathRevision:2,self:{},man:{}})}catch{return null}});
  if(vals.includes(null))return null;
  return vals.every(x=>x===1)?1:0;
 }
 function updateOutcomes(a){a.outcomes={};a.answered={};for(let id of a.spec.ids){let row=bank.get(id);if(!row)continue;a.outcomes[id]=assessRow(row,a);a.answered[id]=!!((a.pics||{})[id]?.length||a.photoIds?.includes(id)||Object.values(a.answers[id]||{}).some(v=>String(v).trim()))}a.photoIds=[...new Set([...(a.photoIds||[]),...Object.keys(a.pics||{}).filter(id=>a.pics[id].length)])].filter(id=>a.spec.ids.includes(id));}
 function persistResult(a){updateOutcomes(a);let idx=history.findIndex(x=>x.run===a.run);if(idx>=0)history[idx]=a;else history.push(a);if(history.length>100)history=history.slice(-100);if(!localSave())note('تعذر حفظ السجل؛ نزّل ملف النتيجة.');if(Object.keys(a.pics||{}).length)ExamTools.photoWrite(key+':'+a.run,a.pics).catch(()=>note('تعذر حفظ الصور، نزّل ملف النتيجة.'))}
 function finish(){if(current.pending){note('انتظر تحميل الصورة أولًا.');return}let blank=current.spec.ids.filter(id=>!answered(id)).length;if(blank&&!confirm('بقي '+ar(blank)+' سؤالًا بدون إجابة. هل تريد الإنهاء؟'))return;current.ts=new Date().toISOString();current.done=true;clearDraft(current.run);persistResult(current);renderResult();}
 function gradeReview(row,a){let vals=a.answers[row.id]||{},opts=options(row);return Object.entries(vals).map(([k,v])=>{let o=opts&&opts.find(x=>x.k===v);return '<div>'+esc(o?o.t:v)+'</div>'}).join('')||((a.pics||{})[row.id]?.length?'إجابة مصورة':a.photoIds?.includes(row.id)?'إجابة مصورة (الملف غير متاح)':'بدون إجابة')}
 function renderResult(){
  let a=current;if(!a)return;let n=a.spec.ids.length,ok=Object.values(a.outcomes).filter(x=>x===1).length,bad=Object.values(a.outcomes).filter(x=>x===0).length,pend=n-ok-bad,by=new Map();
  for(let id of a.spec.ids){let r=bank.get(id),l=r.us[0].les?.ln||'غير محدد';let g=a.outcomes[id],e=by.get(l)||{ok:0,bad:0,pend:0};e[g===1?'ok':g===0?'bad':'pend']++;by.set(l,e);}
  shell('نتيجة الاختبار – '+a.name,'<div class="card hero">'+(!ok&&!bad&&pend?'<div class="lvl">بانتظار التقييم اليدوي</div>':'<div class="big">'+ar(Math.round(ok/Math.max(1,ok+bad)*100))+'٪</div>')+'<div class="stats"><span>صحيحة '+ar(ok)+'</span><span>خاطئة '+ar(bad)+'</span><span>بانتظار التقييم '+ar(pend)+'</span></div>'+(pend?'<p class="note">'+(!ok&&!bad?'لم تصحّح أي إجابة بعد؛ تُعرض النسبة بعد تقييمها.':'النسبة مؤقتة حتى يتم تقييم الإجابات الكتابية أو المصورة.')+'</p>':'')+(a.spec.kind==='remedial'?'<p>من الأسئلة العلاجية: أتقن '+ar(ok)+' من '+ar(n)+' سؤالًا؛ تبقى الخاطئة في قائمة المراجعة.</p>':'')+'</div><div class="card"><h3>تحليل حسب الدرس</h3>'+[...by].map(([l,e])=>'<div>'+esc(l)+' · صحيحة '+ar(e.ok)+' · خاطئة '+ar(e.bad)+' · معلقة '+ar(e.pend)+'</div>').join('')+'</div><div class="row"><button class="btn" data-eb="againerrors">اختبار من الأخطاء المتبقية</button><button class="btn alt" data-eb="export">تحميل النتيجة والصور</button><button class="btn alt" data-eb="history">السجل</button></div><div role="status" id="eb-status"></div>'+
 a.spec.ids.map((id,n)=>{let r=bank.get(id),g=a.outcomes[id],ps=(a.pics||{})[id]||[];return '<div class="q '+(g===1?'good':g===0?'bad':'')+'"><b>السؤال '+ar(n+1)+' · '+(g===1?'صحيحة':g===0?'خاطئة':'تحتاج التقييم')+'</b>'+question(r)+'<div class="mine">إجابة الطالب: '+gradeReview(r,a)+'</div>'+ExamTools.reviewPhotos(ps)+'<div class="ans">الإجابة النموذجية: '+source(correct(r))+'</div><div class="why">'+source(explanation(r))+'</div>'+(r.it.studyGuide?'<div class="note">التعبير يقبل إجابات مختلفة. الاختبار المخصص يحتسب بندًا واحدًا؛ للتقييم بدرجات المدرسة السبع افتح النموذج الأصلي.</div>':'')+'<div class="muted">'+esc(r.us[0].les?.ln||'')+(r.pages.length?' · ص '+r.pages.map(([p,q])=>ar(p)+(q!==p?'–'+ar(q):'')).join('، '):'')+'</div>'+(g===null||Object.hasOwn(a.manual||{},id)?'<div class="row"><button class="btn alt sm" data-eb="manual" data-id="'+esc(id)+'" data-val="1">صحيحة</button><button class="btn alt sm" data-eb="manual" data-id="'+esc(id)+'" data-val="0">خاطئة</button></div>':'')+'</div>'}).join(''));
 }
 function historyView(){current=null;let list=history.slice().reverse();shell('سجل الاختبارات المخصصة','<div class="row"><button class="btn alt" data-eb="back">إنشاء اختبار</button></div><div class="muted">تُحفظ النتائج في هذا المتصفح فقط.</div>'+(!list.length?'<div class="card">لا توجد نتائج مخصصة بعد.</div>':list.map(a=>'<div class="card"><b>'+esc(a.name)+' · '+(a.spec.kind==='remedial'?'علاجي':'مخصص')+'</b><div>'+ar(a.spec.ids.length)+' سؤالًا · '+esc(chronology(a)?new Date(a.ts).toLocaleDateString('ar-SA'):'تاريخ المحاولة غير متاح')+'</div><button class="btn alt sm" data-eb="history-open" data-id="'+esc(a.run)+'">عرض النتيجة</button></div>').join('')));}
 async function openHistory(id){let a=history.find(x=>x.run===id);if(!a)return;current=a;try{a.pics=await ExamTools.photoRead(key+':'+a.run)}catch{a.pics=a.pics||{}}renderResult();}
 async function importFile(f){if(!f||f.size>100*1024*1024){note('الملف غير صالح أو كبير جدًا.');return}try{let o=JSON.parse(await f.text());if(o.format!=='exam-builder-result-v1')throw Error();let spec=validSpec(o.spec,subject,bank),answers={},manual={};for(let id of spec.ids){let row=bank.get(id),allowed=new Set(row.us.map(u=>u.uid));answers[id]={};for(let [k,v] of Object.entries(o.answers?.[id]||{}))if(allowed.has(k))answers[id][k]=String(v).slice(0,4000);if(o.manual?.[id]===0||o.manual?.[id]===1)manual[id]=o.manual[id];}
 let {run,name,ts,importedAt,previous}=importIdentity(o,history),allowed=new Set(spec.ids),pics=ExamTools.cleanPics(o.pics,allowed);
 // A repeated transfer is the same attempt, not a more recent one. Keep prior local manual decisions and attached work.
 if(previous){let saved=previous.pics||{};try{saved={...await ExamTools.photoRead(key+':'+run),...saved}}catch{};for(let id of spec.ids){let both=[...(saved[id]||[]),...(pics[id]||[])];if(both.length)pics[id]=[...new Set(both)].slice(0,6)};manual={...manual,...previous.manual};}
 current={spec,name,run,ts,importedAt,answers,manual,pics,photoIds:[...new Set([...(Array.isArray(o.photoIds)?o.photoIds:[]),...(previous?.photoIds||[])])].filter(id=>allowed.has(id)),done:true,aids:previous?.aids||{}};persistResult(current);renderResult();}catch{note('تعذر استيراد الملف. تأكد أنه نتيجة من هذه المادة.');}}
 function click(e){let b=e.target.closest('[data-eb]');if(!b){let rm=e.target.closest('[data-shared-remove]');if(rm&&current&&!current.done){let list=current.pics[rm.dataset.sharedRemove];if(list){list.splice(+rm.dataset.index,1);if(!list.length)current.photoIds=(current.photoIds||[]).filter(id=>id!==rm.dataset.sharedRemove);saveDraftPhotos();}renderQuestion()}return}
 let a=b.dataset.eb;if(a==='close'){if(current?.pending){note('انتظر تجهيز الصور أولًا.');return}if(current&&!current.done&&current.run&&!confirm('إغلاق الاختبار؟ يمكنك استئناف المحاولة المحفوظة.'))return;dlg.close();return}if(a==='resume-draft'){resumeDraft();return}
 if(a==='import-code'){try{let code=dlg.querySelector('#eb-legacy-code').value.trim();if(!code||code.length>2000000)throw Error();let at=api.decode(code);if(!at||!at.exam||!at.name)throw Error();imports=imports.filter(x=>!(x.name===at.name&&x.exam===at.exam&&x.ts===at.ts));imports.push(at);localStorage.setItem(key+':imports',JSON.stringify(imports.slice(-100),(k,v)=>k==='pics'?undefined:v));mode='errors';builder(at.name);note('تم استيراد النتيجة.');}catch{note('تعذر استيراد الرمز. ألصق رمز الإجابات الكامل الخاص بهذه المادة.');}return}
 if(a==='retry'){bank=null;open(mode);return}if(a==='tab'){mode=b.dataset.mode;builder();return}if(a==='back'){builder();return}if(a==='generate'){generate();return}if(a==='history'){historyView();return}if(a==='history-open'){openHistory(b.dataset.id);return}if(a==='copy'){let t=dlg.querySelector('#eb-link');t.select();if(navigator.clipboard)navigator.clipboard.writeText(t.value).then(()=>b.textContent='تم نسخ الرابط').catch(()=>note('انسخ الرابط المحدد يدويًا.'));return}
 if(a==='start'){start();return}if(!current)return;
 if(a==='printq'||a==='printa'){
  let r=document.createElement('section');r.id='eb-print';r.dir='rtl';r.innerHTML='<h1>'+esc(api.name)+' – '+(a==='printa'?'الإجابة النموذجية':'نموذج اختبار مخصص')+'</h1><p>الفصل الدراسي الأول ١٤٤٨هـ</p><p>الاسم: .....................................</p>'+current.spec.ids.map((id,n)=>{let row=bank.get(id),opts=options(row);return '<article><h3>السؤال '+ar(n+1)+'</h3>'+question(row)+(opts?opts.map(o=>'<p>'+source(o.t)+'</p>').join(''):'<p>.............................................................................</p>')+(a==='printa'?'<div>الإجابة: '+source(correct(row))+'</div><div>'+source(explanation(row))+'</div>':'')+'</article>'}).join('');
  document.body.append(r);Promise.all([...r.querySelectorAll('img')].map(im=>im.decode().catch(()=>{}))).then(()=>{window.addEventListener('afterprint',()=>r.remove(),{once:true});window.print()});return;
 }
 if(a==='againerrors'){mode='errors';builder(current.name);return}
 if(a==='export'){ExamTools.download(resultPayload(current),subject+'-custom-result.json');return}
 if(a==='manual'){current.manual=current.manual||{};current.manual[b.dataset.id]=+b.dataset.val;persistResult(current);renderResult();return}
 if(a==='finish'){finish();return}
 if(a==='next'||a==='prev'){current.pos=Math.max(0,Math.min(current.spec.ids.length-1,current.pos+(a==='next'?1:-1)));renderQuestion();return}
 if(a==='map'){let grid='<div class="builder-map">'+current.spec.ids.map((id,n)=>'<button class="btn '+(answered(id)?'':'alt')+'" data-eb="goto" data-val="'+n+'">'+ar(n+1)+'</button>').join('')+'</div>';let box=dlg.querySelector('#eb-map');if(box){box.remove();return}b.insertAdjacentHTML('afterend','<div id="eb-map">'+grid+'</div>');return}
 if(a==='goto'){current.pos=+b.dataset.val;renderQuestion();return}
 let row=activeRow();let h=current.aids[row.id]||={};
 if(a==='hint'||a==='explain'){if(current.spec.help)h[a]=!h[a];renderQuestion();return}
 if(a==='cut'&&current.spec.help){let opts=options(row),right=row.it.picks?row.it.k.pick:row.it.k.a;let wrong=opts?.find(o=>o.k!==right&&o.k!==(current.answers[row.id]||{})[row.it.id]);if(wrong&&opts.length>2)h.cut=wrong.k;renderQuestion();return}
 if(a==='board'){ExamInk.openBoard(row.id,{title:row.it.text,onAnswer:canPhoto(row)?d=>{storePhoto(row,d);renderQuestion()}:undefined});return}
 }
 function input(e){let el=e.target;if(el.dataset.ebAnswer&&current&&!current.done){let row=activeRow(),a=current.answers[row.id]||={};a[el.dataset.ebAnswer]=el.value;saveDraft();let d=current.spec.ids.filter(answered).length,t=current.spec.ids.length,p=dlg.querySelector('.prog');if(p){let z=p.querySelector('span'),b=p.querySelector('.bar i');if(z)z.textContent=' · تم حل '+ar(d);if(b)b.style.width=Math.round(d/t*100)+'%';}}else if(el.id==='eb-count'||el.id==='eb-from'||el.id==='eb-to')refresh();}
 function change(e){let el=e.target;if(el.id==='eb-import'){importFile(el.files?.[0]);return}
 if(el.dataset.sharedPic&&current&&!current.done){let row=activeRow(),run=current,files=Array.from(el.files||[]).slice(0,6-(current.pics[row.id]||[]).length);current.pending++;note('جارٍ تجهيز الصور…');Promise.all(files.map(ExamTools.shrink)).then(ds=>{run.pending--;if(current!==run)return;ds.forEach(d=>{if(d)storePhoto(row,d)});renderQuestion();if(ds.some(d=>!d))note('تعذر فتح بعض الصور؛ جرّب JPG أو PNG.');});return}
 if(el.dataset.ebCh!==undefined){dlg.querySelectorAll('input[data-group="'+el.dataset.ebCh+'"]').forEach(x=>x.checked=el.checked);refresh();return}
 if(el.closest('.builder-body')&&dlg.querySelector('#eb-available'))refresh();
 }
 document.addEventListener('click',e=>{let b=e.target.closest('[data-exam-builder]');if(b){e.preventDefault();open(b.dataset.examBuilder||'builder',api.currentName())}});
 function inject(){if(document.querySelector('#exam-builder-launch')||!document.querySelector('#nav'))return;let nav=document.querySelector('#nav'),b=document.createElement('button');b.id='exam-builder-launch';b.type='button';b.dataset.examBuilder='builder';b.textContent='اختبار مخصص';nav.appendChild(b);}
 let mo=new MutationObserver(inject);mo.observe(document.querySelector('#nav'),{childList:true});inject();
 let q=new URLSearchParams(location.search);if(q.has('custom')){loading();prepare().then(()=>preview(validSpec(decode(q.get('custom')),subject,bank))).catch(e=>shell('الرابط غير متاح','<div class="note">'+esc(e.message)+'</div><button class="btn" data-eb="back">إنشاء اختبار جديد</button>'));}else if(q.has('builder'))open(q.get('builder')==='errors'?'errors':'builder');
}
window.ExamBuilder={install,_test:{ranges,bankRows,selectRows,validSpec,encode,decode,fingerprint,attemptTime,chronology,resultPayload,importIdentity}};
})();

