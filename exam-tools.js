/* Shared practice tools: local drawing only, no external request. */
(function(){
'use strict';
const colors=[['#173b60','أزرق'],['#111827','أسود'],['#dc2626','أحمر'],['#16803b','أخضر'],['#9333ea','بنفسجي'],['#e68a00','برتقالي']];
const symbols=['+','−','×','÷','=','≠','<','>','≤','≥','٪','√','²','³','π','∠','°','⅟','١/٢','١/٣'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let active=null;
function board(opts={}){
 if(active)active.close();
 const d=document.createElement('dialog');d.className='exam-drawing';d.dir='rtl';
 d.innerHTML='<header><strong>السبورة الذكية</strong><button type="button" data-close>إغلاق ×</button></header>'+(opts.title?'<div class="drawing-problem">'+esc(opts.title)+'</div>':'')+
 '<div class="drawing-controls"><div class="drawing-row" aria-label="الألوان">'+colors.map(([c,n])=>'<button type="button" class="ink-color" data-color="'+c+'" style="--ink-color:'+c+'" title="'+n+'" aria-label="'+n+'"></button>').join('')+'<label>لون مخصص <input type="color" value="#173b60"></label><label>السُمك <select id="ink-size"><option value="2">رفيع</option><option value="4" selected>متوسط</option><option value="8">عريض</option></select></label></div>'+
 '<div class="drawing-row" aria-label="أدوات الرسم"><button type="button" data-tool="pen">✎ قلم</button><button type="button" data-tool="erase">ممحاة</button><button type="button" data-tool="line">مسطرة / خط</button><button type="button" data-tool="rect">مستطيل</button><button type="button" data-tool="square">مربع</button><button type="button" data-tool="circle">دائرة</button><button type="button" data-tool="triangle">مثلث</button><button type="button" data-tool="angle">زاوية</button><button type="button" data-tool="divide">قسمة مطولة</button><button type="button" data-tool="fraction">كسر</button></div>'+
 '<div class="drawing-row" aria-label="رموز المعادلات">'+symbols.map(s=>'<button type="button" data-symbol="'+esc(s)+'">'+esc(s)+'</button>').join('')+'<label>أرقام / معادلة <input type="text" id="ink-text" dir="ltr" maxlength="60" placeholder="25 × 4"></label><button type="button" data-tool="text">وضع النص</button></div>'+
 '<div class="drawing-row"><button type="button" data-action="grid">شبكة</button><button type="button" data-action="undo">تراجع</button><button type="button" data-action="redo">إعادة</button><button type="button" data-action="wipe">مسح الكل</button><button type="button" data-action="download">حفظ صورة السبورة</button>'+(opts.onAnswer?'<button type="button" data-action="answer">إرفاق كحل</button>':'')+'</div><p class="ink-status" role="status">اختر أداة ثم اسحب على السبورة؛ للرموز اضغط المكان المطلوب.</p></div><canvas aria-label="مساحة الرسم"></canvas>';
 document.body.append(d);active=d;
 const canvas=d.querySelector('canvas'),ctx=canvas.getContext('2d');let strokes=[],redo=[],current=null,color=colors[0][0],tool='pen',symbol='',grid=false,size=4,rect;
 if(opts.key)try{const cached=JSON.parse(localStorage.getItem(opts.key)||'null');if(cached&&Array.isArray(cached.strokes))strokes=cached.strokes;if(cached)grid=!!cached.grid;}catch{}
 const save=()=>{if(opts.key)try{localStorage.setItem(opts.key,JSON.stringify({strokes,grid}));}catch{}};
 function drawOne(o){
   if(!o.p.length)return;const w=canvas.width,h=canvas.height,p=o.p.map(([x,y])=>[x*w,y*h]),a=p[0],b=p[p.length-1],dx=b[0]-a[0],dy=b[1]-a[1];
   const scale=Math.max(1,w/canvas.clientWidth);ctx.save();ctx.globalCompositeOperation=o.tool==='erase'?'destination-out':'source-over';ctx.lineWidth=(o.tool==='erase'?24:o.size)*scale;ctx.strokeStyle=o.color;ctx.fillStyle=o.color;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();
   const line=(x,y)=>ctx.lineTo(x,y);
   switch(o.tool){
   case 'pen':case 'erase':ctx.moveTo(...a);p.forEach(pt=>line(...pt));if(p.length===1)line(a[0]+.1,a[1]+.1);break;
   case 'line':ctx.moveTo(...a);line(...b);break;
   case 'rect':ctx.rect(a[0],a[1],dx,dy);break;
   case 'square':{const n=Math.min(Math.abs(dx),Math.abs(dy));ctx.rect(a[0],a[1],Math.sign(dx)*n,Math.sign(dy)*n);break;}
   case 'circle':{const n=Math.max(2,Math.min(Math.abs(dx),Math.abs(dy)));ctx.arc(a[0]+Math.sign(dx)*n/2,a[1]+Math.sign(dy)*n/2,n/2,0,Math.PI*2);break;}
   case 'triangle':ctx.moveTo(a[0]+dx/2,a[1]);line(b[0],b[1]);line(a[0],b[1]);ctx.closePath();break;
   case 'angle':ctx.moveTo(a[0]+dx/3,a[1]);line(a[0],b[1]);line(b[0],b[1]);break;
   case 'divide':ctx.moveTo(a[0],b[1]);ctx.quadraticCurveTo(a[0]+dx*.26,a[1]+dy*.65,a[0]+dx*.12,a[1]);line(b[0],a[1]);break;
   case 'fraction':ctx.moveTo(a[0],a[1]+dy/2);line(b[0],a[1]+dy/2);break;
   case 'text':ctx.font='bold '+Math.max(20,o.size*6)*scale+'px Arial';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(o.text,a[0],a[1]);ctx.restore();return;
   }
   ctx.stroke();ctx.restore();
 }
 function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);strokes.forEach(drawOne);if(current)drawOne(current);}
 function resize(){rect=canvas.getBoundingClientRect();if(rect.width&&rect.height){const dpr=Math.min(2,devicePixelRatio||1);canvas.width=Math.round(rect.width*dpr);canvas.height=Math.round(rect.height*dpr);draw()}}
 const ro=new ResizeObserver(resize);ro.observe(canvas);
 function point(e){const r=canvas.getBoundingClientRect();return [Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))]}
 canvas.addEventListener('pointerdown',e=>{if(current)return;e.preventDefault();canvas.setPointerCapture(e.pointerId);current={tool,color,size,text:symbol,p:[point(e)]};if(tool==='text'){strokes.push(current);current=null;redo=[];draw();save();}});
 canvas.addEventListener('pointermove',e=>{if(!current)return;current.p.push(point(e));draw()});
 function finish(){if(current){strokes.push(current);current=null;redo=[];draw();save();}}
 canvas.addEventListener('pointerup',finish);canvas.addEventListener('lostpointercapture',finish);canvas.addEventListener('pointercancel',finish);
 function status(t){d.querySelector('.ink-status').textContent=t}
 function select(t){tool=t;d.querySelectorAll('[data-tool]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tool===tool)));status(t==='text'?'اضغط على مكان وضع الرمز أو النص.':'اسحب على مساحة الرسم لاستخدام الأداة.')}
 function image(){const c=document.createElement('canvas');c.width=canvas.width;c.height=canvas.height;const x=c.getContext('2d');x.fillStyle='white';x.fillRect(0,0,c.width,c.height);x.drawImage(canvas,0,0);return c.toDataURL('image/jpeg',.9)}
 d.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-close'))return d.close();
 if(b.dataset.color){color=b.dataset.color;select('pen');d.querySelector('input[type=color]').value=color}
 if(b.dataset.tool){if(b.dataset.tool==='text'){symbol=d.querySelector('#ink-text').value.trim();if(!symbol){status('اكتب المعادلة أولاً.');return}}select(b.dataset.tool)}
 if(b.dataset.symbol){symbol=b.dataset.symbol;select('text')}
 const a=b.dataset.action;if(a==='undo'&&strokes.length)redo.push(strokes.pop());if(a==='redo'&&redo.length)strokes.push(redo.pop());
 if(a==='wipe'&&confirm('مسح كل ما كتبته على السبورة؟')){redo=[];strokes=[]}
 if(a==='grid'){grid=!grid;canvas.classList.toggle('grid-lines',grid)}
 if(a==='download'){const a=document.createElement('a');a.href=image();a.download='board-answer.jpg';a.click()}
 if(a==='answer'){if(!strokes.length){status('ارسم الحل أولًا.');return}opts.onAnswer(image());d.close()}
 draw();save();
 });
 d.querySelector('input[type=color]').oninput=e=>{color=e.target.value;select('pen')};d.querySelector('#ink-size').onchange=e=>size=Number(e.target.value);
 d.addEventListener('close',()=>{save();ro.disconnect();if(active===d)active=null;d.remove()});canvas.classList.toggle('grid-lines',grid);select('pen');d.showModal();resize();return d;
}
const openDB=()=>new Promise((resolve,reject)=>{if(!window.indexedDB)return reject(Error('no storage'));const r=indexedDB.open('exam-shared-photos-v1',1);r.onupgradeneeded=()=>r.result.createObjectStore('photos');r.onsuccess=()=>resolve(r.result);r.onerror=reject;r.onblocked=reject;});
async function photoRead(key){const db=await openDB();return new Promise((ok,no)=>{const tr=db.transaction('photos'),r=tr.objectStore('photos').get(key);r.onsuccess=()=>ok(r.result||{});r.onerror=no;tr.oncomplete=()=>db.close();})}
async function photoWrite(key,obj){const db=await openDB();return new Promise((ok,no)=>{const tr=db.transaction('photos','readwrite');tr.objectStore('photos').put(obj,key);tr.oncomplete=()=>{db.close();ok()};tr.onerror=tr.onabort=()=>{db.close();no(Error('storage'))}})}
function validImage(s){return typeof s==='string'&&s.length<=6500000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(s)}
function shrink(f){return new Promise(resolve=>{if(!f||f.size>25*1024*1024)return resolve(null);const r=new FileReader();r.onerror=()=>resolve(null);r.onload=()=>{const im=new Image();im.onerror=()=>resolve(null);im.onload=()=>{try{const s=Math.min(1,1800/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*s));c.height=Math.max(1,Math.round(im.height*s));const x=c.getContext('2d');x.fillStyle='white';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);resolve(c.toDataURL('image/jpeg',.82));}catch{resolve(null)}};im.src=r.result};try{r.readAsDataURL(f)}catch{resolve(null)}})}
function picHTML(id,ps=[]){return '<div class="shared-photo"><b>أو أجب بخط يدك على ورقة</b><div class="photo-actions"><label>📷 تصوير الحل<input type="file" capture="environment" accept="image/*" data-shared-pic="'+esc(id)+'"></label><label>🖼 اختيار صورة<input type="file" accept="image/*" multiple data-shared-pic="'+esc(id)+'"></label></div><small>حتى ٦ صور؛ تُقيّم يدويًا عندما تكون هي الإجابة. لا تُرسل تلقائيًا.</small><div id="shared-th-'+esc(id)+'" class="shared-thumbs">'+thumbs(id,ps)+'</div><div id="shared-ps-'+esc(id)+'" role="status"></div></div>'}
function thumbs(id,ps){return ps.filter(validImage).map((d,i)=>'<figure><img alt="صورة الحل" src="'+d+'"><button type="button" data-shared-remove="'+esc(id)+'" data-index="'+i+'">حذف</button></figure>').join('')}
function reviewPhotos(ps){return '<div class="shared-review">'+ps.filter(validImage).map((d,i)=>'<figure><img src="'+d+'" alt="صورة الحل '+(i+1)+'"><a href="'+d+'" download="answer-'+(i+1)+'.jpg">تحميل الصورة</a></figure>').join('')+'</div>'}
function download(obj,name){const a=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify(obj)],{type:'application/json'}));a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)}
function cleanPics(obj,allowed){const p={};for(const [id,v] of Object.entries(obj||{})){if(allowed.has(id)&&Array.isArray(v))p[id]=v.slice(0,6).filter(validImage)}return p;}
window.ExamTools={board,photoRead,photoWrite,shrink,validImage,picHTML,thumbs,reviewPhotos,download,cleanPics};
})();
