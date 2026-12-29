/* Tools on the original question: free ink is a draft, matching updates the real answer fields. */
(function(){
'use strict';
const NS='http://www.w3.org/2000/svg', palette=['#126567','#ce3d34','#1e64ad','#8e4bac','#a45d02','#087f5b'];
const registry=new Map(), contexts=new WeakMap(), mounted=new WeakMap();
let serial=0, active=null, scanQueued=false;
const el=(tag,cl,txt)=>{const n=document.createElement(tag);if(cl)n.className=cl;if(txt!=null)n.textContent=txt;return n};
const svg=(tag,attrs={})=>{const n=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,String(v)));return n};
const button=(label,on,cl)=>{const b=el('button',cl,label);b.type='button';if(on)b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();on(b,e)});return b};
const cap=(n,min,max)=>Math.max(min,Math.min(max,n));
function attrs(c,it,save,options={}){
 if(!c||!it)return '';
 const id=String(options.id??it.id), map=contexts.get(c)||new Map();contexts.set(c,map);
 let r=map.get(id);if(!r){r={key:'qi'+(++serial),c,id,it,save,options};map.set(id,r);registry.set(r.key,r);}else Object.assign(r,{it,save,options});registry.set(r.key,r);
 return ' data-question-ink="'+r.key+'"';
}
function getStrokes(r){let all=r.c.questionInk;let st=all&&all[r.id];return Array.isArray(st)?st:[]}
function setStrokes(r,st){if(!r.c.questionInk)r.c.questionInk={};if(st.length)r.c.questionInk[r.id]=st;else delete r.c.questionInk[r.id];try{r.save?.()}catch{}}
function point(e,rect){return [+(cap((e.clientX-rect.left)/rect.width,0,1)).toFixed(4),+(cap((e.clientY-rect.top)/rect.width,0,rect.height/rect.width)).toFixed(4)]}
function near(a,b,p){let x=b[0]-a[0],y=b[1]-a[1],d=x*x+y*y,k=d?cap(((p[0]-a[0])*x+(p[1]-a[1])*y)/d,0,1):0;return Math.hypot(p[0]-a[0]-k*x,p[1]-a[1]-k*y)}
function hit(s,p,w){return s.p.some((a,i)=>near(a,s.p[i+1]||a,p)<(s.tool==='marker'?15:12)/w)}
function makePath(s,w){let p=s.p.map(p=>[p[0]*w,p[1]*w]);if(!p.length)return null;let d='M'+p[0].join(' ')+(p.length===1?' l0.01 0':p.slice(1).map(x=>' L'+x.join(' ')).join(''));return svg('path',{d,fill:'none',stroke:s.color, 'stroke-width':s.tool==='marker'?16:s.tool==='line'?3.5:3,'stroke-opacity':s.tool==='marker'?.34:1,'stroke-linecap':'round','stroke-linejoin':'round'})}
function speak(r,q,status){
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){status('القراءة الصوتية غير مدعومة في هذا المتصفح.');return;}
 let synth=window.speechSynthesis;if(synth.speaking){synth.cancel();status('تم إيقاف القراءة.');return;}
 let lang=r.options.lang||'ar',voice=synth.getVoices().find(v=>v.localService&&v.lang.toLowerCase().startsWith(lang.toLowerCase()));
 if(!voice){status('لم يتوفر صوت '+(lang==='en'?'إنجليزي':'عربي')+' محلي. فعّل صوت القراءة في إعدادات جهازك.');return;}
 let prompt=[r.it.text||'',r.it.text2||'',...Array.from(q.querySelectorAll('.opt')).filter(n=>!n.hidden&&!n.querySelector('input:disabled')&&getComputedStyle(n).display!=='none').map(n=>n.innerText)].filter(Boolean).join('، ');
 if(!prompt&&r.it.rows)prompt=[r.it.col1Title,...r.it.rows.map(z=>z.t),r.it.col2Title,...r.it.choices.map(z=>z.t)].filter(Boolean).join('، ');
 if(!prompt){status('لا يوجد نص للقراءة في هذا السؤال.');return;}
 let u=new SpeechSynthesisUtterance(prompt);u.voice=voice;u.lang=voice.lang;u.rate=.85;u.onend=()=>status('انتهت القراءة.');u.onerror=()=>status('تعذرت القراءة الصوتية.');synth.speak(u);status('القراءة جارية. اضغط قراءة مرة أخرى لإيقافها.');
}
function matchPanel(q,r){
 let it=r.it;if(it.type!=='match'||!Array.isArray(it.rows)||!Array.isArray(it.choices))return null;
 const selects=Array.from(q.querySelectorAll('select')).filter(n=>[...Array(it.rows.length)].some((_,i)=>(n.dataset.id||n.dataset.ebAnswer)===it.id+'.'+i));
 if(selects.length!==it.rows.length)return null;
 const lookup=it.rows.map((_,i)=>selects.find(n=>(n.dataset.id||n.dataset.ebAnswer)===it.id+'.'+i));
 const panel=el('div','qink-match');panel.hidden=true;
 const info=el('p','qm-help','المس عنصرًا من العمود الأول ثم الخيار المقابل، أو اسحب خطًا بينهما. تُحتسب الإجابة ويظل الاختيار النصي متاحًا.');
 const grid=el('div','qm-grid'),a=el('div','qm-col'),b=el('div','qm-col'),lines=svg('svg',{class:'qm-lines','aria-hidden':'true'});
 const status=el('span','qm-info');status.setAttribute('role','status');const footer=el('div','qm-footer');
 let selected=null,temp=null,drag=null,skipClick=false;
 const src=[],dst=new Map(),choices=it.choices.slice();
 if(lookup.some(s=>Array.from(s.options).some(o=>o.value==='لا يوجد')))choices.push({k:'لا يوجد',t:'لا يوجد مقابل'});
 const color=i=>palette[i%palette.length];
 const redraw=()=>{
   if(panel.hidden)return;let g=grid.getBoundingClientRect();if(!g.width)return;
   lines.setAttribute('viewBox','0 0 '+g.width+' '+g.height);lines.replaceChildren();
   const anchor=(n,side)=>{let t=n.getBoundingClientRect();return [side==='left'?t.left-g.left:t.right-g.left,t.top+t.height/2-g.top]};
   const line=(p,z,c,dash)=>lines.append(svg('line',{x1:p[0],y1:p[1],x2:z[0],y2:z[1],stroke:c,'stroke-width':3,'stroke-linecap':'round',...(dash?{'stroke-dasharray':'6 4'}:{})}));
   src.forEach((n,i)=>{let v=lookup[i].value,target=dst.get(v);n.classList.toggle('qm-linked',!!target);n.classList.toggle('qm-chosen',selected===i);n.setAttribute('aria-pressed',String(selected===i));n.style.setProperty('--qm-color',color(i));let mark=n.querySelector('.qm-mark');mark.textContent=target?'↔ '+v:'';if(target)line(anchor(n,'left'),anchor(target,'right'),color(i));});
   if(temp&&selected!=null)line(anchor(src[selected],'left'),[temp.x-g.left,temp.y-g.top],color(selected),true);
 };
 function choose(i){selected=i;status.textContent='اختر الطرف المقابل للبند '+(it.rows[i].n??i+1)+'.';redraw();}
 function put(i,val){if(i==null||!lookup[i]||!Array.from(lookup[i].options).some(o=>o.value===val))return;const field=lookup[i];field.value=val;field.dispatchEvent(new Event('input',{bubbles:true}));if(field.isConnected)field.dispatchEvent(new Event('change',{bubbles:true}));selected=null;temp=null;status.textContent=val?'تم تسجيل التوصيل.':'تم إلغاء التوصيل.';redraw();}
 it.rows.forEach((r0,i)=>{
   let n=button((r0.n??i+1)+'. '+r0.t,()=>{if(!skipClick)choose(i);skipClick=false;},'qm-source');n.append(el('span','qm-mark'));src.push(n);a.append(n);
   n.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag={id:e.pointerId,i,x:e.clientX,y:e.clientY,moved:false};choose(i);try{n.setPointerCapture(e.pointerId)}catch{};e.stopPropagation();});
   n.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>7)drag.moved=true;if(drag.moved){temp={x:e.clientX,y:e.clientY};redraw();e.preventDefault();}});
   n.addEventListener('pointerup',e=>{if(!drag||drag.id!==e.pointerId)return;let moved=drag.moved;drag=null;temp=null;if(moved){skipClick=true;setTimeout(()=>skipClick=false,300);const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('.qm-target');if(target&&panel.contains(target))put(i,target.dataset.val);else redraw();e.preventDefault();}else redraw();e.stopPropagation();});
   n.addEventListener('pointercancel',()=>{drag=null;temp=null;redraw()});
 });
 choices.forEach(c=>{let n=button(c.k+' · '+c.t,()=>{if(selected==null){status.textContent='اختر عنصرًا من العمود الأول أولًا.';return;}put(selected,c.k);},'qm-target');n.dataset.val=c.k;dst.set(c.k,n);b.append(n)});
 footer.append(button('إلغاء توصيل البند المحدد',()=>{if(selected!=null)put(selected,'');else status.textContent='حدّد البند الذي تريد إلغاءه أولًا.'}),status);
 grid.append(a,b,lines);panel.append(info,grid,footer);lookup.forEach(s=>s.addEventListener('change',redraw));
 let ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(redraw):null;ro?.observe(grid);
 return {panel,redraw,close:()=>ro?.disconnect()};
}
// Use only the item's visual material; don't capture other questions, aids or answer keys.
function exportInk(st,surface){
 const r=surface.getBoundingClientRect(),w=r.width,h=r.height;
 if(!w||!h||!st.length)throw Error('ارسم أولًا.');
 const ratio=Math.min(2,1600/w,2500/h),can=document.createElement('canvas');can.width=Math.max(1,Math.round(w*ratio));can.height=Math.max(1,Math.round(h*ratio));let ctx=can.getContext('2d');ctx.scale(ratio,ratio);ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);
 const omit='.aids,.exam-aids,.aidLine,.aidReply,.hintbox,.why,.pic,.qink-layer,.shared-pics,.photo-actions,button,input,select,textarea';
 const visible=n=>!n.closest(omit)&&n.getClientRects().length&&getComputedStyle(n).visibility!=='hidden'&&getComputedStyle(n).display!=='none';
 for(let im of surface.querySelectorAll('img'))if(visible(im)){if(!im.complete||!im.naturalWidth)throw Error('انتظر تحميل الرسم');let a=im.getBoundingClientRect();ctx.drawImage(im,a.left-r.left,a.top-r.top,a.width,a.height)}
 for(let cell of surface.querySelectorAll('th,td'))if(visible(cell)){let a=cell.getBoundingClientRect();ctx.strokeStyle='#d0d5d8';ctx.lineWidth=.7;ctx.strokeRect(a.left-r.left,a.top-r.top,a.width,a.height)}
 const walker=document.createTreeWalker(surface,NodeFilter.SHOW_TEXT);let node,count=0;
 while((node=walker.nextNode())&&count<900){
   const text=node.textContent,par=node.parentElement;if(!text.trim()||!par||!visible(par))continue;
   const cs=getComputedStyle(par);ctx.font=cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;ctx.fillStyle=cs.color;ctx.textBaseline='middle';ctx.direction=cs.direction;
   // Group contiguous words on the same line; reproduces the original answer area at its current size.
   const segments=[...text.matchAll(/\S+\s*/g)],groups=[];let range=document.createRange();
   for(let seg of segments){if(++count>900)break;range.setStart(node,seg.index);range.setEnd(node,seg.index+seg[0].length);let rr=range.getBoundingClientRect();if(!rr.width||!rr.height)continue;let last=groups[groups.length-1];if(last&&Math.abs(last.top-rr.top)<4){last.txt+=seg[0];last.left=Math.min(last.left,rr.left);last.right=Math.max(last.right,rr.right);}else groups.push({txt:seg[0],top:rr.top,height:rr.height,left:rr.left,right:rr.right});}
   for(let z of groups){ctx.textAlign=cs.direction==='rtl'?'right':'left';ctx.fillText(z.txt.trim(),(cs.direction==='rtl'?z.right:z.left)-r.left,z.top-r.top+z.height/2,Math.max(1,z.right-z.left+2));}
 }
 for(let s of st){let p=s.p;if(!p.length)continue;ctx.save();ctx.strokeStyle=s.color;ctx.globalAlpha=s.tool==='marker'?.34:1;ctx.lineWidth=s.tool==='marker'?16:s.tool==='line'?3.5:3;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(p[0][0]*w,p[0][1]*w);if(p.length===1)ctx.lineTo(p[0][0]*w+.01,p[0][1]*w);else p.slice(1).forEach(x=>ctx.lineTo(x[0]*w,x[1]*w));ctx.stroke();ctx.restore();}
 return can.toDataURL('image/jpeg',.86);
}
function mount(q,r){
 if(mounted.has(q))return;let tool='off',color='#126567',draw=null,old=[],eraseOld=null,actions=0;
 const toolbar=el('div','qink-toolbar'),surface=el('div','qink-surface');while(q.firstChild)surface.append(q.firstChild);
 const layer=svg('svg',{class:'qink-layer','aria-hidden':'true'});surface.append(layer);
 const more=el('div','qink-more');more.hidden=!getStrokes(r).length;const stat=el('span','qink-status');stat.setAttribute('role','status');const status=t=>stat.textContent=t;
 const modes=new Map();
 function redraw(){let b=surface.getBoundingClientRect();if(!b.width)return;layer.setAttribute('viewBox','0 0 '+b.width+' '+b.height);layer.replaceChildren();for(let s of getStrokes(r).concat(draw&&tool!=='erase'?[draw]:[])){if(s&&Array.isArray(s.p)&&s.p.length){let path=makePath(s,b.width);if(path)layer.append(path)}}}
 function mode(m){if(active&&active!==control)active.off();tool=m;active=m==='off'?null:control;surface.classList.toggle('qink-active',m!=='off');for(let [k,b] of modes)b.setAttribute('aria-pressed',String(k===m));more.hidden=m==='off'&&!getStrokes(r).length;status(m==='off'?'وضع الإجابة: اضغط الخيارات وانقل الصفحة كالعادة.':'ارسم فوق السؤال بإصبعك أو القلم. اضغط إيقاف الرسم للعودة إلى الإجابة.');}
 const control={off:()=>mode('off')};
 for(let [m,t] of [['pen','✏ قلم'],['marker','▰ تحديد'],['line','↗ خط']]){let b=button(t,()=>mode(tool===m?'off':m));b.setAttribute('aria-pressed','false');modes.set(m,b);toolbar.append(b)}
 const mp=matchPanel(surface,r);if(mp){const mb=button('🔗 توصيل',b=>{mp.panel.hidden=!mp.panel.hidden;b.setAttribute('aria-expanded',String(!mp.panel.hidden));if(!mp.panel.hidden){mode('off');mp.redraw();}});mb.setAttribute('aria-expanded','false');toolbar.append(mb);}
 toolbar.append(button('🔊 قراءة',()=>speak(r,q,status)));
 let er=button('ممحاة',()=>mode(tool==='erase'?'off':'erase'));er.setAttribute('aria-pressed','false');modes.set('erase',er);
 more.append(er,button('تراجع',()=>{let st=getStrokes(r);if(old.length)setStrokes(r,old.pop());else if(st.length)setStrokes(r,st.slice(0,-1));redraw();}),button('مسح الرسم',()=>{let st=getStrokes(r);if(st.length){old.push(st);setStrokes(r,[]);redraw();}}));
 const picker=el('input');picker.type='color';picker.value=color;picker.title='لون القلم';picker.setAttribute('aria-label','لون القلم');picker.addEventListener('input',()=>color=picker.value);more.append(picker);
 const download=button(r.options.attach?'اعتماد الرسم كحل':'حفظ الرسم',async b=>{
   let st=getStrokes(r);if(!st.length){status('استخدم القلم أو الخط أولًا.');return;}
   try{let data=exportInk(st,surface);if(r.options.attach){b.disabled=true;let ok=await r.options.attach(data);if(ok!==false){mode('off');status('تم إرفاق الرسم كإجابة مصوّرة تنتظر التقييم.');}else status('تعذّر إرفاق الرسم أو بلغ عدد الصور الحد الأقصى.');b.disabled=false;}
   else {let a=el('a');a.href=data;a.download='question-'+r.it.id+'-drawing.jpg';a.click();status('تم تجهيز صورة الرسم. الرسم الحر ليس تصحيحًا آليًا.');}}
   catch(e){status('تعذّر تجهيز الصورة. جرّب السبورة أو تصوير الورقة.');b.disabled=false;}
 });more.append(download,button('إيقاف الرسم',()=>mode('off')));
 toolbar.append(more,stat);q.append(toolbar);if(mp)q.append(mp.panel);q.append(surface);
 const finish=e=>{if(!draw&&tool!=='erase')return;let st=getStrokes(r);if(draw&&draw.p.length){old.push(st);if(old.length>30)old.shift();setStrokes(r,st.concat(draw).slice(-70));}else if(eraseOld){old.push(eraseOld);if(old.length>30)old.shift();try{r.save?.()}catch{};}draw=null;eraseOld=null;redraw();e?.stopPropagation()};
 layer.addEventListener('pointerdown',e=>{if(tool==='off'||e.button!==0)return;e.preventDefault();e.stopPropagation();let b=surface.getBoundingClientRect(),p=point(e,b);try{layer.setPointerCapture(e.pointerId)}catch{};if(tool==='erase'){eraseOld=getStrokes(r);setStrokes(r,eraseOld.filter(s=>!hit(s,p,b.width)));}else draw={tool,color,p:[p]};redraw();});
 layer.addEventListener('pointermove',e=>{if(!layer.hasPointerCapture(e.pointerId)||tool==='off')return;e.preventDefault();e.stopPropagation();let b=surface.getBoundingClientRect(),p=point(e,b);if(draw){if(tool==='line')draw.p=[draw.p[0],p];else if(draw.p.length<320&&Math.hypot(p[0]-draw.p.at(-1)[0],p[1]-draw.p.at(-1)[1])>.002)draw.p.push(p);}else if(tool==='erase'){let st=getStrokes(r);let next=st.filter(s=>!hit(s,p,b.width));if(next.length!==st.length){r.c.questionInk[r.id]=next;}}redraw();});
 for(let ev of ['pointerup','pointercancel','lostpointercapture'])layer.addEventListener(ev,finish);
 for(let ev of ['touchstart','touchmove','touchend','click','dblclick'])layer.addEventListener(ev,e=>e.stopPropagation(),{passive:true});
 let ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(redraw):null;ro?.observe(surface);
 mounted.set(q,{destroy(){if(active===control)active=null;ro?.disconnect();mp?.close();},r});redraw();
}
function addJump(){
 const app=document.querySelector('#app'),cards=app?[...app.querySelectorAll('.q[data-question-ink]')]:[];
 if(cards.length<2)return;let prog=app.querySelector('.prog');if(!prog||prog.querySelector('.qink-jump'))return;
 function answered(q){let r=registry.get(q.dataset.questionInk);if(!r)return true;let ans=r.c.ans||{},it=r.it,photos=r.c.pics&&r.c.pics[it.id];if(photos?.length)return true;if(['cells','match'].includes(it.type)&&!it.picks){let n=it.type==='cells'?it.labels?.length:it.rows?.length;return n?Array.from({length:n},(_,i)=>String(ans[it.id+'.'+i]||'').trim()).every(Boolean):false}return !!String(ans[it.id]||'').trim()}
 prog.append(button('↘ أول سؤال لم يُجب عنه',()=>{let next=[...app.querySelectorAll('.q[data-question-ink]')].find(q=>!answered(q));if(next){prog.querySelector('.qink-jump').textContent='↘ أول سؤال لم يُجب عنه';next.scrollIntoView({behavior:'smooth',block:'start'});}else{let b=prog.querySelector('.qink-jump');b.textContent='أُجيب عن جميع الأسئلة';}},'qink-jump'));
}
const observed=new Set();
function scan(){scanQueued=false;for(let q of observed)if(!q.isConnected){mounted.get(q)?.destroy();observed.delete(q)}for(let q of document.querySelectorAll('.q[data-question-ink]')){if(mounted.has(q))continue;let r=registry.get(q.dataset.questionInk);if(r){mount(q,r);observed.add(q)}}addJump();const live=new Set([...document.querySelectorAll('.q[data-question-ink]')].map(q=>q.dataset.questionInk));for(let k of registry.keys())if(!live.has(k))registry.delete(k);}
function schedule(){if(!scanQueued){scanQueued=true;queueMicrotask(scan)}}
new MutationObserver(schedule).observe(document.documentElement,{childList:true,subtree:true});
window.ExamInk={attrs,scan,_test:{near,hit,point}};try{window.speechSynthesis?.getVoices()}catch{}
schedule();
})();
