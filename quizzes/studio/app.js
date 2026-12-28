'use strict';
window.packs={};
const $=id=>document.getElementById(id),fa=n=>Number(n).toLocaleString('fa-IR',{maximumFractionDigits:1}),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const courses={paye:'دانش فنی پایه',takhasosi:'دانش فنی تخصصی',tolid:'تولید محتوای الکترونیک و برنامه‌سازی',tejarat:'تجارت الکترونیک و امنیت شبکه',tosee:'توسعهٔ برنامه‌سازی و پایگاه داده'};
const ids=Object.keys(catalog).sort(),topics=k=>new Set(catalog[k][1]).size,mod=k=>'پودمان '+fa(k.at(-1)),selected=()=>[...document.querySelectorAll('#mods :checked')].map(e=>e.value);
function shuffle(a){
 for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function quotas(keys,n){
 const out=Object.fromEntries(keys.map(k=>[k,0]));
 if(!Number.isInteger(n)||n<keys.length||n>keys.reduce((s,k)=>s+catalog[k][1].length,0))return null;
 while(n)for(const k of keys)if(n&&out[k]<catalog[k][1].length){out[k]++;n--}
 return out
}
function pick(k,n){
 const groups=new Map(),res=[];
 catalog[k][1].forEach((h,i)=>{if(!groups.has(h))groups.set(h,[]);groups.get(h).push(i)});
 for(const g of groups.values())shuffle(g);
 while(n)for(const g of shuffle([...groups.values()]))if(n&&g.length){res.push([k,g.pop()]);n--}
 return res
}
function read(k,d){try{return JSON.parse(localStorage.getItem('akq2'+k))??d}catch{return d}}
let warned=false;
function write(k,v){try{localStorage.setItem('akq2'+k,JSON.stringify(v))}catch{if(!warned)alert('فضای ذخیره در دسترس نیست. با بستن صفحه پیشرفت پاک می‌شود.');warned=true}}
let S=read('active',null),H=read('past',[]),review=false,view=[],seq=0;
const save=()=>write('active',S),count=()=>S.a.filter(Boolean).length;
function showPage(id){for(let k of ['setup','play','reports'])$(k).hidden=k!==id;window.scrollTo(0,0)}
$('course').innerHTML=Object.entries(courses).map(([v,n])=>'<option value="'+v+'">'+n+'</option>').join('');
$('stat').textContent=fa(ids.reduce((s,k)=>s+catalog[k][1].length,0))+' تست • '+fa(ids.length)+' پودمان • ۵ درس';
$('online').hidden=!cloudEnabled;$('offline').hidden=cloudEnabled;
function modules(){
 $('mods').innerHTML=ids.filter(k=>k.startsWith($('course').value+'-')).map((k,i)=>'<label class="module"><input type="checkbox" value="'+k+'" '+(i<2?'checked':'')+'><div><b>'+mod(k)+' · '+esc(catalog[k][0])+'</b><span>'+fa(topics(k))+' مبحث　·　'+fa(catalog[k][1].length)+' تست</span></div><strong id="'+k+'"></strong></label>').join('');
 preview()
}
function preview(){
 const keys=selected(),n=+$('amount').value,cap=keys.reduce((s,k)=>s+catalog[k][1].length,0),q=quotas(keys,n),m=+$('minutes').value;
 $('capacity').textContent='حداکثر '+fa(cap);$('amount').max=cap;
 $('all').textContent=keys.length===$('mods').children.length?'لغو انتخاب همه':'انتخاب همه';
 [...$('counts').querySelectorAll('button')].forEach((b,i)=>b.classList.toggle('on',n===10*(i+1)));
 $('guide').textContent=($('mode').value==='exam'?'پاسخنامه بعد از پایان آزمون.':'بعد از انتخاب، پاسخ همان سؤال قفل و توضیح نمایش داده می‌شود.')+' زمان صفر یعنی بدون محدودیت.';
 let missing=0;
 for(let k of ids)if($(k)){
  $(k).textContent=q?.[k]?fa(q[k])+' سؤال':'';
  if(q?.[k])missing+=Math.max(0,topics(k)-q[k])
 }
 let err=!keys.length?'یک پودمان انتخاب کن.':!q?'تعداد باید بین '+fa(keys.length)+' و '+fa(cap)+' باشد.':(!Number.isInteger(m)||m<0||m>600)?'زمان باید عدد صحیح بین صفر و ۶۰۰ باشد.':'';
 $('plan').textContent=err||(missing?'با این تقسیم، '+fa(missing)+' مبحث به‌صورت تصادفی کنار می‌ماند. برای پوشش کامل تعداد را بیشتر کن.':'از همهٔ '+fa(keys.reduce((a,k)=>a+topics(k),0))+' مبحث انتخابی سؤال می‌گیری.');
 $('start').disabled=!!err
}
$('course').onchange=modules;
$('all').onclick=()=>{let on=selected().length!==$('mods').children.length;for(let el of $('mods').querySelectorAll('input'))el.checked=on;preview()};
$('setup').oninput=preview;
[...$('counts').querySelectorAll('button')].forEach((b,i)=>b.onclick=()=>{$('amount').value=(i+1)*10;preview()});
function home(){
 showPage('setup');$('resume').hidden=!S;
 if(S){$('resume').innerHTML='<div class="row"><b>'+courses[S.course]+' · '+fa(count())+' از '+fa(S.list.length)+'</b><button id="back">'+(S.done?'آخرین کارنامه':'ادامهٔ آزمون')+'</button></div>';$('back').onclick=()=>S.done?report():openPlay(false)}
}
$('start').onclick=()=>{
 preview();if($('start').disabled)return;
 if(!$('who').value.trim()){$('who').focus();alert('نام یا نام مستعار را وارد کن.');return}
 if(S?.sending){alert('ارسال در حال انجام است.');return}
 if(S?.done&&S.cloud&&!S.sent&&!confirm('ثبت یا اعلان آزمون قبل کامل نشده. اگر ادامه بدهی امکان ارسال مجدد آن از بین می‌رود. ادامه می‌دهی؟'))return;
 if(S&&!S.done&&!confirm('آزمون نیمه‌تمام پاک شود؟'))return;
 const q=quotas(selected(),+$('amount').value),list=shuffle(Object.entries(q).flatMap(([k,n])=>pick(k,n))),t=Date.now();
 S={id:globalThis.crypto?.randomUUID?.()||'local'+t,name:$('who').value.trim()||'مهمان',course:$('course').value,mode:$('mode').value,neg:$('negative').checked,cloud:cloudEnabled,list,a:list.map(()=>0),flags:{},i:0,start:t,deadline:+$('minutes').value?t+60000*Number($('minutes').value):0};
 save();openPlay(false)
};
async function load(k){return packs[k]??(packs[k]=await window.bankRead(k))}
function item([k,i]){return packs[k+'/q'+Math.floor(i/6)]?.[i%6]}
const data=s=>'data:image/jpeg;base64,'+s;
function photo(s){return '<div class="photo"><img alt="تصویر آزمون یا مرجع" src="'+data(s)+'" onclick="this.classList.toggle(\'big\')"></div>'}
function openPlay(rev,filter='all'){
 review=rev;view=S.list.map((_,i)=>i).filter(i=>filter==='all'||filter==='flag'&&S.flags[i]||filter==='wrong'&&S.a[i]!==S.keys[i]);
 if(!view.length)return alert('سؤالی در این بخش وجود ندارد.');
 if(rev)S.i=view[0];
 showPage('play');$('leave').textContent=rev?'کارنامه':'بازگشت';$('end').textContent=rev?'کارنامه':'پایان آزمون';draw();clock()
}
function grid(){
 $('grid').replaceChildren();for(const i of view){
  const b=document.createElement('button');b.textContent=(S.flags[i]?'★ ':'')+fa(i+1);b.className=(i===S.i?'current ':'')+(S.a[i]?(review?(S.a[i]===S.keys[i]?'good':'bad'):'on'):'');b.onclick=()=>go(i);$('grid').append(b)
 }
 $('progress').value=count();$('progress').max=S.list.length;
 $('status').textContent=fa(count())+' پاسخ • '+fa(S.list.length-count())+' سفید'
}
function go(i){S.i=i;draw();scrollTo(0,0)}
async function draw(){
 const token=++seq,i=S.i,[k,j]=S.list[i],ix=view.indexOf(i),el=$('sheet');
 save();grid();$('num').textContent='سؤال '+fa(i+1)+' از '+fa(S.list.length);
 el.textContent='در حال دریافت سؤال…';
 try{
 const x=(await load(k+'/q'+Math.floor(j/6)))[j%6];if(token!==seq)return;
 const a=S.a[i],show=review||S.mode==='learn'&&a;
 el.innerHTML='<div class="row wrap"><span>'+mod(k)+' · '+esc(x.src)+' · سؤال '+esc(x.num)+'</span><button id="flag" class="flag">'+(S.flags[i]?'★ نشان‌دار':'☆ نشان کردن')+'</button></div>'+photo(x.img)+'<div class="answers">'+[1,2,3,4].map(v=>'<button class="'+(show?v===x.a?'good':v===a?'bad':'':v===a?'on':'')+'" '+(show?'disabled':'')+'>'+(show&&v===x.a?'✓ ':v===a?'● ':'')+'گزینهٔ '+fa(v)+'</button>').join('')+'</div><div class="row"><button id="prev" '+(!ix?'disabled':'')+'>قبلی</button>'+(show?'':'<button id="clear" class="link">پاک کردن</button>')+'<button class="main" id="next">'+(ix===view.length-1?(review?'کارنامه':'پایان آزمون'):'بعدی ←')+'</button></div>'+(show?'<h2 class="'+(a===x.a?'good':'bad')+'">'+(a===x.a?'درست':a?'غلط':'سفید')+' · پاسخ '+fa(x.a)+'</h2><small>'+esc(x.h)+'</small><p>'+esc(x.y)+'</p>'+(x.sol?'<details><summary>پاسخنامهٔ منبع</summary>'+photo(x.sol)+'</details>':'')+(x.b?'<details id="ref"><summary>مرور کتاب · صفحهٔ '+fa(x.b)+'</summary><div></div></details>':''):'');
 if($('ref'))$('ref').ontoggle=async function(){if(!this.open)return;let box=this.lastChild;try{box.innerHTML=photo(await load(k+'/b'+x.b))}catch{box.textContent='صفحه دریافت نشد. دوباره باز کن.'}};
 $('flag').onclick=()=>{S.flags[i]=!S.flags[i];draw()};
 function answer(v){if(show||S.done||busy)return;if(S.deadline&&Date.now()>=S.deadline)return finish(true);S.a[i]=v;draw()}
 el.querySelectorAll('.answers button').forEach((b,n)=>b.onclick=()=>answer(n+1));if($('clear'))$('clear').onclick=()=>answer(0);
 $('prev').onclick=()=>go(view[ix-1]);$('next').onclick=()=>ix+1<view.length?go(view[ix+1]):$('end').click()
 }catch{if(token===seq){el.innerHTML='سؤال بارگیری نشد. <button id="retry">تلاش مجدد</button>';$('retry').onclick=draw}}
}
$('leave').onclick=()=>review?report():home();
$('end').onclick=()=>review?report():finish(false);
let busy=false;
function clock(){
 if(!S||$('play').hidden)return;
 if(review){$('time').textContent='مرور';return}
 const t=Math.max(0,Math.floor((S.deadline?S.deadline-Date.now():Date.now()-S.start)/1000));
 $('time').textContent=fa(Math.floor(t/60))+':'+fa(t%60).padStart(2,'۰');
 if(S.deadline&&Date.now()>=S.deadline&&!busy)finish(true)
}
setInterval(clock,500);
function score(index){
 let r=0,w=0;for(let i of index)if(S.a[i])S.a[i]===S.keys[i]?r++:w++;
 const n=index.length;return {r,w,u:n-r-w,n,p:100*(r-(S.neg?w/3:0))/n}
}
function finish(auto){
 if(S.done||busy)return;
 if(!auto&&!confirm('آزمون با '+fa(S.list.length-count())+' سؤال سفید پایان یابد؟'))return;
 S.done=true;S.end=auto?S.deadline:Date.now();S.keys=S.list.map(([k,j])=>+answerKey[k][j]);
 const g=score([...S.list.keys()]);H.unshift({...g,name:S.name,course:S.course,date:S.end});H=H.slice(0,40);write('past',H);save();report();if(S.cloud)upload()
}
function plot(label,I){
 const {r,w,u,n,p}=score(I);
 return '<div class="row wrap"><b>'+esc(label)+'</b><span>'+fa(r)+' درست · '+fa(w)+' غلط · '+fa(u)+' سفید　<bdi>'+fa(p)+'٪</bdi></span></div><div class="line"><b style="width:'+100*r/n+'%"></b><i style="width:'+100*w/n+'%"></i></div>'
}
function report(){
 seq++;showPage('reports');const g=score([...S.list.keys()]),r=100*g.r/g.n,w=r+100*g.w/g.n;
 const mods=[...new Set(S.list.map(v=>v[0]))].sort();
 $('reports').innerHTML='<section class="card"><div class="row"><h2>کارنامهٔ '+esc(S.name)+'</h2><button id="new">آزمون جدید</button></div><small>'+courses[S.course]+' · '+fa(Math.round((S.end-S.start)/1000))+' ثانیه</small><div class="ring" style="background:conic-gradient(var(--g) '+r+'%,var(--r) 0 '+w+'%,#405675 0)"><bdi>'+fa(g.p)+'٪</bdi></div><center>'+(S.neg?'با نمرهٔ منفی یک‌سوم':'بدون نمرهٔ منفی')+'<br><b class="good">'+fa(g.r)+' درست</b>　<b class="bad">'+fa(g.w)+' غلط</b>　'+fa(g.u)+' سفید</center><div class="row wrap"><button id="rev" class="main">مرور پاسخنامه</button><button id="wrong">غلط و سفید</button><button id="marked">نشان‌دارها</button></div><div id="cloud">کارنامه روی همین مرورگر است.</div></section><section class="card"><h2>عملکرد به تفکیک پودمان</h2>'+mods.map(k=>{
 const I=S.list.map((_,i)=>i).filter(i=>S.list[i][0]===k),topic=i=>catalog[k][1][S.list[i][1]],hs=new Set(I.map(topic));
 return plot(mod(k)+' · '+catalog[k][0],I)+'<details><summary>جزئیات '+fa(hs.size)+' مبحث از '+fa(topics(k))+'</summary>'+[...hs].map(h=>plot(h,I.filter(i=>topic(i)===h))).join('')+'</details>'
 }).join('')+'</section>';
 $('new').onclick=home;$('rev').onclick=()=>openPlay(true);$('wrong').onclick=()=>openPlay(true,'wrong');$('marked').onclick=()=>openPlay(true,'flag');
 if(S.cloud)cloudStatus()
}

function cloudStatus(){
 if(!$('cloud'))return;
 const box=$('cloud');
 box.textContent=S.sent?'✓ کارنامه ثبت و اعلان تلگرام ارسال شد.':S.sending?'در حال ثبت و ارسال…':S.err||'ثبت آنلاین تأیید نشد.';
 if(!S.sent&&!S.sending){
  if(S.codeError){const c=document.createElement('input');c.type='password';c.placeholder='کد کلاس';c.oninput=()=>$('classCode').value=c.value;box.append(c)}
  const b=document.createElement('button');b.textContent='تلاش مجدد';b.onclick=upload;box.append(b)
 }
}
async function upload(){
 const s=S;if(!cloudEnabled||!s.cloud||s.sent||s.sending)return;
 s.sending=true;s.codeError=false;cloudStatus();
 try{
 const response=await fetch(SUPABASE_URL+'/functions/v1/studio-result',{method:'POST',headers:{apikey:SUPABASE_PUBLISHABLE_KEY,'Content-Type':'application/json'},body:JSON.stringify({id:s.id,name:s.name,course:s.course,mode:s.mode,neg:s.neg,list:s.list,a:s.a,code:$('classCode').value.trim(),seconds:Math.max(0,Math.floor((s.end-s.start)/1000))}),signal:AbortSignal.timeout(24000),keepalive:true});
 const data=await response.json();
 s.sent=!!(response.ok&&data.saved&&data.notified);
 s.codeError=data.error==='code';
 s.err=s.codeError?'کد کلاس درست نیست.':data.saved?'نمره ذخیره شد. اعلان تأیید نشد. بعد از ۳۰ ثانیه دوباره امتحان کن.':response.status===429?'یک دقیقه بعد دوباره امتحان کن.':'ثبت آنلاین تأیید نشد. کارنامه در مرورگر باقی ماند.'
 }catch{s.sent=false;s.err='ارتباط با سرور برقرار نشد. کارنامه را از همین مرورگر دوباره بفرست.'}finally{s.sending=false;if(s===S){save();cloudStatus()}}
}
window.addEventListener('online',()=>{if(S?.done&&S.cloud&&!S.sent&&!S.codeError)upload()});
$('hist').onclick=()=>{
 $('past').innerHTML='<h2>آخرین کارنامه‌ها</h2>'+(H.map(x=>'<div class="row"><div>'+esc(x.name)+' · '+esc(courses[x.course])+'<br><span>'+new Date(x.date).toLocaleDateString('fa-IR')+' · '+fa(x.r)+' درست از '+fa(x.n)+'</span></div><bdi>'+fa(x.p)+'٪</bdi></div>').join('')||'هنوز آزمونی تموم نکردی.')+'<button id="erase">پاک کردن تاریخچه</button>';
 $('erase').onclick=()=>{if(confirm('خلاصهٔ کارنامه‌های محلی پاک شود؟')){H=[];write('past',H);$('pop').close()}};$('pop').showModal()
};
if(S){S.sending=false;$('course').value=S.course;$('who').value=S.name}
modules();home();
