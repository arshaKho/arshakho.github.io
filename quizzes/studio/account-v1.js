'use strict';
const catalog={"paye-1": ["کلیات", 285, 10], "paye-3": ["مبناها", 216, 8], "paye-4": ["تجزیه و تحلیل سیستم‌های اطلاعاتی", 191, 7], "paye-5": ["فناوری‌های نوین", 169, 5], "takhasosi-1": ["دسته‌بندی و انتخاب شبکه", 348, 9], "takhasosi-2": ["تحلیل امنیت در فاوا", 464, 12], "takhasosi-3": ["کسب اطلاعات فنی", 293, 8], "takhasosi-4": ["تحلیل و کاربست شبکه‌های مجازی", 180, 8], "takhasosi-5": ["کاربرد هوش مصنوعی", 181, 10], "tejarat-1": ["ایجاد کار و کسب الکترونیکی", 230, 9], "tejarat-2": ["توسعهٔ کار و کسب الکترونیکی", 299, 8], "tejarat-3": ["راه‌اندازی مسیریاب", 206, 7], "tejarat-4": ["تنظیمات امنیت شبکه", 120, 12], "tejarat-5": ["نصب و راه‌اندازی شبکه‌افزارها", 141, 23], "tolid-1": ["طراحی گرافیکی", 205, 11], "tolid-2": ["طراحی محتوای الکترونیک", 190, 6], "tolid-3": ["تولید چندرسانه‌ای", 180, 6], "tolid-4": ["حل مسائل ساده", 141, 8], "tolid-5": ["حل مسائل شرطی", 136, 9], "tosee-1": ["پیاده‌سازی پایگاه داده", 288, 26], "tosee-2": ["مدیریت مجموعه داده", 228, 24], "tosee-3": ["طراحی واسط گرافیکی", 213, 35], "paye-2": ["حل مسئله (الگوریتم و روندنما)", 248, 8]};
const server='https://wwrpqepcljoluzavvtde.supabase.co',apikey='sb_publishable_8QMX8xXZnxJEhgqaYvQ-5Q_lpJM3sC9';
let token7=sessionStorage.getItem('token7'),user=sessionStorage.getItem('user7');
let refreshing;
async function renew(){
 const refresh_token=sessionStorage.getItem('refresh7');
 if(!refresh_token)return false;
 const r=await fetch(server+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey,'Content-Type':'application/json'},body:JSON.stringify({refresh_token})});
 if(!r.ok)return false;
 const x=await r.json();if(x.user.id!==user)return false;
 sessionStorage.setItem('refresh7',x.refresh_token);sessionStorage.setItem('token7',token7=x.access_token);return true
}
async function api(p,retry=true){
 const r=await fetch(server+'/rest/v1/rpc/arsha_quiz',{method:'POST',headers:{apikey,Authorization:'Bearer '+token7,'Content-Type':'application/json'},body:JSON.stringify({p}),signal:AbortSignal.timeout(20000)});
 if(r.status===401&&retry){
 refreshing??=renew().finally(()=>refreshing=null);
 if(await refreshing)return api(p,false)
 }
 if(r.status===401){sessionStorage.removeItem('token7');location.reload();throw Error('دوباره وارد شو')}
 const x=await r.json();
 if(!r.ok)throw Error(x.message==='quota'?'سقف آزمون ۲۴ ساعت اخیر پر شده.':'ثبت درخواست انجام نشد. دوباره تلاش کن.');
 return x
}
document.getElementById('logout').onclick=async()=>{
 sessionStorage.removeItem('token7');sessionStorage.removeItem('user7');sessionStorage.removeItem('refresh7');
 try{await fetch(server+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey,Authorization:'Bearer '+token7},signal:AbortSignal.timeout(4000)})}finally{location.reload()}
};


const $=id=>document.getElementById(id),fa=n=>Number(n).toLocaleString('fa-IR',{maximumFractionDigits:1}),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const courses={paye:'دانش فنی پایه',takhasosi:'دانش فنی تخصصی',tolid:'تولید محتوای الکترونیک و برنامه‌سازی',tejarat:'تجارت الکترونیک و امنیت شبکه',tosee:'توسعهٔ برنامه‌سازی و پایگاه داده'};
const ids=Object.keys(catalog).sort(),topics=k=>catalog[k][2],mod=k=>'پودمان '+fa(k.at(-1)),selected=()=>[...document.querySelectorAll('#mods :checked')].map(e=>e.value);
function quotas(keys,n){
 const out=Object.fromEntries(keys.map(k=>[k,0]));
 if(!Number.isInteger(n)||n>40||n<keys.length||n>keys.reduce((s,k)=>s+catalog[k][1],0))return null;
 while(n)for(const k of keys)if(n&&out[k]<catalog[k][1]){out[k]++;n--}
 return out
}
function read(k,d){try{return JSON.parse(localStorage.getItem('studio3'+user+k))??d}catch{return d}}
let warned=false;
function write(k,v){try{localStorage.setItem('studio3'+user+k,JSON.stringify(v))}catch{if(!warned)alert('فضای ذخیره در دسترس نیست. با بستن صفحه پیشرفت پاک می‌شود.');warned=true}}
let S=null,H=[],review=false,view=[],seq=0;
function enter(){
 S=read('active',null);H=read('past',[]);$('mount').hidden=true;$('hist').hidden=$('logout').hidden=false;
 if(S){$('course').value=S.course;$('who').value=S.name}
 modules();home()
}
const save=()=>write('active',S),count=()=>S.a.filter(Boolean).length;
function showPage(id){for(let k of ['setup','play','reports'])$(k).hidden=k!==id;window.scrollTo(0,0)}
$('course').innerHTML=Object.entries(courses).map(([v,n])=>'<option value="'+v+'">'+n+'</option>').join('');
$('stat').textContent=fa(ids.reduce((s,k)=>s+catalog[k][1],0))+' تست • '+fa(ids.length)+' پودمان • ۵ درس';

function modules(){
 $('mods').innerHTML=ids.filter(k=>k.startsWith($('course').value+'-')).map((k,i)=>'<label class="module"><input type="checkbox" value="'+k+'" '+(i<2?'checked':'')+'><div><b>'+mod(k)+' · '+esc(catalog[k][0])+'</b><span>'+fa(topics(k))+' مبحث　·　'+fa(catalog[k][1])+' تست</span></div><strong id="'+k+'"></strong></label>').join('');
 preview()
}
function preview(){
 const keys=selected(),n=+$('amount').value,cap=Math.min(40,keys.reduce((s,k)=>s+catalog[k][1],0)),q=quotas(keys,n),m=+$('minutes').value;
 $('capacity').textContent='حداکثر '+fa(cap);$('amount').max=cap;
 $('all').textContent=keys.length===$('mods').children.length?'لغو انتخاب همه':'انتخاب همه';
 [...$('counts').querySelectorAll('button')].forEach((b,i)=>b.classList.toggle('on',n===10*(i+1)));
 $('guide').textContent=($('mode').value==='exam'?'پاسخنامه بعد از پایان آزمون.':'تا زدن «بررسی پاسخ» یا رفتن به سؤال دیگر می‌توانی گزینه را عوض کنی.')+' زمان صفر یعنی بدون محدودیت.';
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
$('start').onclick=async()=>{
 preview();if($('start').disabled)return;
 if(!$('who').value.trim()){$('who').focus();alert('نام یا نام مستعار را وارد کن.');return}
 if(busy){alert('لطفاً صبر کن.');return}
 if(S&&!S.done&&!confirm('آزمون نیمه‌تمام پاک شود؟'))return;
 if(busy)return;busy=true;
 try{
 const opts={name:$('who').value.trim(),mode:$('mode').value,neg:$('negative').checked,minutes:+$('minutes').value,mods:selected(),n:+$('amount').value};
 const result=await api({op:'start',...opts});
 S={...result,...opts,course:$('course').value,i:0,flags:{},deadline:opts.minutes?result.start+opts.minutes*60000:0};
 save();openPlay(false)
 }catch(e){alert(e.message)}finally{busy=false}
};
const data=s=>'data:image/jpeg;base64,'+s;
$('closePast').onclick=()=>$('pop').close();
document.addEventListener('click',e=>{if(e.target.matches('.photo img'))e.target.classList.toggle('big')});
function photo(s){return typeof s==='string' && /^[A-Za-z0-9+/]+=*$/.test(s)?'<div class="photo"><img alt="تصویر آزمون یا مرجع" src="'+data(s)+'"></div>':'تصویر در دسترس نیست'}
function explain(x){
 const summary=x.y?'<p>'+esc(x.y)+'</p>':'';
 if(!Array.isArray(x.analysis)||x.analysis.length!==4||!x.analysis.every(t=>typeof t==='string'&&t.trim()))return summary+'<p><small>تحلیل جداگانهٔ چهار گزینه هنوز بررسی نشده است.</small></p>';
 return summary+'<h3>بررسی چهار گزینه</h3>'+x.analysis.map((t,z)=>'<p><b class="'+(z+1===x.a?'good':'bad')+'">گزینهٔ '+fa(z+1)+(z+1===x.a?' · درست':' · نادرست')+'</b><br>'+esc(t)+'</p>').join('');
}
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
async function commitChoice(){
 if(S.pending===undefined||review||S.done)return;
 const i=S.i;
 const x=await api({op:'answer',id:S.id,i,v:S.pending});
 S.a[i]=x.value;delete S.pending;save();grid();
 return x
}
async function moveAfterSave(action){
 if(busy)return;
 busy=true;
 let x;
 try{x=await commitChoice()}catch(e){alert('پاسخ ثبت نشد. انتخابت محفوظ است. دوباره تلاش کن.');return}
 finally{busy=false}
 if(x?.expired)return finish(true);
 action(x)
}
function go(i){if(i===S.i||!view.includes(i))return;return moveAfterSave(()=>{S.i=i;draw();scrollTo(0,0)})}
async function draw(known){
 const token=++seq,i=S.i,[k,j]=S.list[i],ix=view.indexOf(i),el=$('sheet');
 save();grid();$('num').textContent='سؤال '+fa(i+1)+' از '+fa(S.list.length);
 if(!known)el.textContent='در حال دریافت سؤال…';
 try{
 const x=known||await api({op:'get',id:S.id,i});if(token!==seq)return;
 if(x.a||review||x.expired)delete S.pending;S.a[i]=S.pending??x.value;save();grid();if(x.expired){busy=false;return finish(true)}
 const a=S.a[i],show=review||S.mode==='learn'&&!!x.a;
 el.innerHTML='<div class="row wrap"><span>'+mod(k)+' · '+esc(x.src)+' · سؤال '+esc(x.num)+'</span><button id="flag" class="flag">'+(S.flags[i]?'★ نشان‌دار':'☆ نشان کردن')+'</button></div>'+photo(x.img)+'<div class="answers">'+[1,2,3,4].map(v=>'<button class="'+(show?v===x.a?'good':v===a?'bad':'':v===a?'on':'')+'" '+(show?'disabled':'')+'>'+(show&&v===x.a?'✓ ':v===a?'● ':'')+'گزینهٔ '+fa(v)+'</button>').join('')+'</div><div class="row"><button id="prev" '+(!ix?'disabled':'')+'>قبلی</button>'+(show?'':'<button id="clear" class="link">پاک کردن</button>')+'<button class="main" id="next">'+(ix===view.length-1?(review?'کارنامه':'پایان آزمون'):'بعدی ←')+'</button></div>'+(!show&&S.mode==='learn'?'<button id="checkChoice" disabled>بررسی پاسخ</button>':'')+(show?'<h2 class="'+(a===x.a?'good':'bad')+'">'+(a===x.a?'درست':a?'غلط':'سفید')+' · پاسخ '+fa(x.a)+'</h2><small>'+esc(x.h)+'</small>'+explain(x)+(x.sol&&x.literalQuote?.trim()&&x.analysis?.length===4?'<details><summary>پاسخنامهٔ منبع</summary>'+photo(x.sol)+'</details>':'')+(x.b&&x.literalQuote?.trim()&&x.analysis?.length===4?'<details id="ref"><summary>مرور کتاب · صفحهٔ '+fa(x.b)+'</summary><p>'+esc(x.literalQuote)+'</p><div></div></details>':''):'');
 if($('ref'))$('ref').ontoggle=async function(){if(!this.open)return;let box=this.lastChild;try{box.innerHTML=photo((await api({op:'book',id:S.id,i})).img)}catch{box.textContent='صفحه دریافت نشد. دوباره باز کن.'}};
 $('flag').onclick=()=>{S.flags[i]=!S.flags[i];$('flag').textContent=S.flags[i]?'★ نشان‌دار':'☆ نشان کردن';save();grid()};
 function answer(v){
  if(show||S.done||busy||token!==seq)return;
  if(S.deadline&&Date.now()>=S.deadline)return finish(true);
  S.a[i]=S.pending=v;save();
  el.querySelectorAll('.answers button').forEach((b,n)=>{
    b.classList.toggle('on',n+1===v);b.setAttribute('aria-pressed',String(n+1===v));
    b.textContent=(v===n+1?'● ':'')+'گزینهٔ '+fa(n+1)
  });
  if($('checkChoice'))$('checkChoice').disabled=!v;
  grid()
 }
 if($('checkChoice')){
  $('checkChoice').disabled=!a;
  $('checkChoice').onclick=()=>moveAfterSave(result=>draw(result))
 }
  el.querySelectorAll('.answers button').forEach((b,n)=>b.onclick=()=>answer(n+1));if($('clear'))$('clear').onclick=()=>answer(0);
 $('prev').onclick=()=>go(view[ix-1]);$('next').onclick=()=>ix+1<view.length?go(view[ix+1]):$('end').click()
 }catch{if(token===seq){el.innerHTML='سؤال بارگیری نشد. <button id="retry">تلاش مجدد</button>';$('retry').onclick=()=>draw()}}
}
$('leave').onclick=()=>moveAfterSave(()=>{seq++;review?report():home()});
$('end').onclick=()=>review?report():finish(false);
let busy=false;
function clock(){
 if(!S||$('play').hidden)return;
 if(review){$('time').textContent='مرور';return}
 const t=Math.max(0,Math.floor((S.deadline?S.deadline-Date.now():Date.now()-S.start)/1000));
 $('time').textContent=fa(Math.floor(t/60))+':'+fa(t%60).padStart(2,'۰');
 if(S.deadline&&!busy&&S.deadline-Date.now()<=3000&&Date.now()<S.deadline&&S.pending!==undefined)moveAfterSave(x=>{if(x?.a)draw(x)});else if(S.deadline&&Date.now()>=S.deadline&&!busy)finish(true)
}
setInterval(clock,500);
function score(index){
 let r=0,w=0;for(let i of index)if(S.a[i])S.a[i]===S.keys[i]?r++:w++;
 const n=index.length;return {r,w,u:n-r-w,n,p:100*(r-(S.neg?w/3:0))/n}
}
async function finish(auto){
 if(S.done||busy)return;
 if(!auto&&!confirm('آزمون با '+fa(S.list.length-count())+' سؤال سفید پایان یابد؟'))return;
 busy=true;seq++;try{await commitChoice();Object.assign(S,await api({op:'finish',id:S.id}));S.done=true}catch(e){showPage('setup');home();alert(e.message);return}finally{busy=false}
 const g=score([...S.list.keys()]);H.unshift({...g,name:S.name,course:S.course,date:S.end});H=H.slice(0,40);write('past',H);save();report();
}
function plot(label,I){
 const {r,w,u,n,p}=score(I);
 return '<div class="row wrap"><b>'+esc(label)+'</b><span>'+fa(r)+' درست · '+fa(w)+' غلط · '+fa(u)+' سفید　<bdi>'+fa(p)+'٪</bdi></span></div><div class="line"><b style="width:'+100*r/n+'%"></b><i style="width:'+100*w/n+'%"></i></div>'
}
function report(){
 seq++;showPage('reports');const g=score([...S.list.keys()]),r=100*g.r/g.n,w=r+100*g.w/g.n;
 const mods=[...new Set(S.list.map(v=>v[0]))].sort();
 $('reports').innerHTML='<section class="card"><div class="row"><h2>کارنامهٔ '+esc(S.name)+'</h2><button id="new">آزمون جدید</button></div><small>'+courses[S.course]+' · '+fa(Math.round((S.end-S.start)/1000))+' ثانیه</small><div class="ring" style="background:conic-gradient(var(--g) '+r+'%,var(--r) 0 '+w+'%,#405675 0)"><bdi>'+fa(S.percent)+'٪</bdi></div><center>'+(S.neg?'با نمرهٔ منفی یک‌سوم':'بدون نمرهٔ منفی')+'<br><b class="good">'+fa(g.r)+' درست</b>　<b class="bad">'+fa(g.w)+' غلط</b>　'+fa(g.u)+' سفید</center><div class="row wrap"><button id="rev" class="main">مرور پاسخنامه</button><button id="wrong">غلط و سفید</button><button id="marked">نشان‌دارها</button></div><div id="cloud">کارنامه در سرور ثبت شد.</div></section><section class="card"><h2>عملکرد به تفکیک پودمان</h2>'+mods.map(k=>{
 const I=S.list.map((_,i)=>i).filter(i=>S.list[i][0]===k),topic=i=>S.list[i][1],hs=new Set(I.map(topic));
 return plot(mod(k)+' · '+catalog[k][0],I)+'<details><summary>جزئیات '+fa(hs.size)+' مبحث از '+fa(topics(k))+'</summary>'+[...hs].map(h=>plot(h,I.filter(i=>topic(i)===h))).join('')+'</details>'
 }).join('')+'</section>';
 $('new').onclick=home;$('rev').onclick=()=>openPlay(true);$('wrong').onclick=()=>openPlay(true,'wrong');$('marked').onclick=()=>openPlay(true,'flag');
 
}

$('hist').onclick=()=>{
 $('past').innerHTML='<h2>آخرین کارنامه‌ها</h2>'+(H.map(x=>'<div class="row"><div>'+esc(x.name)+' · '+esc(courses[x.course])+'<br><span>'+new Date(x.date).toLocaleDateString('fa-IR')+' · '+fa(x.r)+' درست از '+fa(x.n)+'</span></div><bdi>'+fa(x.p)+'٪</bdi></div>').join('')||'هنوز آزمونی تموم نکردی.')+'<button id="erase">پاک کردن تاریخچه</button>';
 $('erase').onclick=()=>{if(confirm('خلاصهٔ کارنامه‌های محلی پاک شود؟')){H=[];write('past',H);$('pop').close()}};$('pop').showModal()
};
const returnURL='https://arshakho.github.io/quizzes/studio/';
const pk='studio.google.pkce.v1';
function saveSession(x){
 if(!x.access_token||!x.refresh_token||!x.user?.id||!x.user.email_confirmed_at)throw Error('unconfirmed');
 sessionStorage.removeItem(pk);
 sessionStorage.setItem('refresh7',x.refresh_token);
 sessionStorage.setItem('token7',token7=x.access_token);
 sessionStorage.setItem('user7',user=x.user.id);
 openMember()
}
function base64url(bytes){
 return btoa(String.fromCharCode(...new Uint8Array(bytes))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
}
async function startGoogle(){
 $('google').disabled=true;
 try{
 const verifier=base64url(crypto.getRandomValues(new Uint8Array(48)));
 const challenge=base64url(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier)));
 sessionStorage.setItem(pk,JSON.stringify({verifier,at:Date.now()}));
 const url=new URL(server+'/auth/v1/authorize');
 url.search=new URLSearchParams({provider:'google',redirect_to:returnURL,code_challenge:challenge,code_challenge_method:'s256'});
 location.assign(url.href)
 }catch{$('googleNote').textContent='شروع ورود ممکن نشد. دسترسی مرورگر به حافظهٔ موقت را بررسی کن.';$('google').disabled=false}
}
async function bootLogin(){
 const query=new URLSearchParams(location.search),hash=new URLSearchParams(location.hash.slice(1));
 const code=query.get('code'),failed=query.has('error')||hash.has('error');
 if(code||failed||hash.has('access_token'))history.replaceState(null,'',location.pathname);
 if(token7&&user){await openMember();return}
 const note=$('googleNote'),btn=$('google');
 let msg=failed?'ورود کامل نشد. دوباره امتحان کن.':'';
 if(code&&!failed){

   try{
    const pending=JSON.parse(sessionStorage.getItem(pk));
    sessionStorage.removeItem(pk);
    if(!pending?.verifier||Date.now()-pending.at>900000)throw Error('expired');
    note.textContent='در حال تأیید ورود…';
    const response=await fetch(server+'/auth/v1/token?grant_type=pkce',{method:'POST',headers:{apikey,'Content-Type':'application/json'},body:JSON.stringify({auth_code:code,code_verifier:pending.verifier}),signal:AbortSignal.timeout(15000)});
    if(!response.ok)throw Error('invalid');
    saveSession(await response.json());return
   }catch{msg='تأیید ورود انجام نشد. در همین زبانه دوباره وارد شو.'}

 }
 if(failed)sessionStorage.removeItem(pk);
 try{
   const r=await fetch(server+'/auth/v1/settings',{headers:{apikey},cache:'no-store',signal:AbortSignal.timeout(8000)});
   if(!r.ok)throw Error('settings');
   if((await r.json()).external?.google===true){
    btn.disabled=false;btn.onclick=startGoogle;

    note.textContent=msg||'ورود با گوگل برای حساب‌های قبلی هم فعاله.';
   }else note.textContent='ورود با گوگل فعلاً در دسترس نیست. کمی بعد دوباره تلاش کن.'
 }catch{note.textContent=msg||'بررسی ورود گوگل انجام نشد. صفحه را دوباره بارگذاری کن.'}
}

const latin=s=>s.replace(/[۰-۹٠-٩]/g,d=>String(d.charCodeAt(0)&15));
function normalize(s){
 const t=latin(s.trim()).replace(/[\s()-]/g,'').replace(/^(?:\+98|0098|98)9/,'09');
 return /^09\d{9}$/.test(t)?t:s.trim().toLowerCase()
}
async function account(p,retry=true){
 const r=await fetch(server+'/rest/v1/rpc/studio_account',{method:'POST',headers:{apikey,Authorization:'Bearer '+token7,'Content-Type':'application/json'},body:JSON.stringify({p}),signal:AbortSignal.timeout(15000)});
 if(r.status===401&&retry&&await renew())return account(p,false);
 if(!r.ok)throw Error('session');
 return r.json()
}
async function openMember(){
 $('logout').hidden=false;
 try{
 const m=await account({op:'me'});
 $('mount').hidden=true;
 if(!m.ready){
 $('register').hidden=false;
 $('handle').value=m.handle||'';$('alias').value=m.alias||'';$('mobile').value=m.mobile||'';return
 }
 $('register').hidden=true;$('admin').hidden=!m.admin;$('who').value=m.alias;
 enter()
 }catch{
 $('googleNote').textContent='بررسی حساب انجام نشد. خروج رو بزن و دوباره با گوگل وارد شو.';
 $('passLogin').hidden=true
 }
}
$('memberForm').onsubmit=async e=>{
 e.preventDefault();
 const handle=$('handle').value.toLowerCase(),alias=$('alias').value.trim(),mobile=normalize($('mobile').value),password=$('pw1').value;
 const msg=$('regMsg');
 if(!/^09\d{9}$/.test(mobile))return msg.textContent='شماره موبایل ایران رو درست وارد کن.';
 if(alias.length<2)return msg.textContent='نام مستعار خیلی کوتاهه.';
 if(password!==$('pw2').value)return msg.textContent='رمزها یکی نیستند.';
 if(password.trim().length<10||new TextEncoder().encode(password).length>72)return msg.textContent='طول رمز رو بررسی کن.';
 $('saveMember').disabled=true;msg.textContent='در حال ثبت…';
 try{
 const a=await account({op:'reserve',handle,alias,mobile});
 if(!a.ok)return msg.textContent='نام کاربری یا موبایل قبلاً ثبت شده. مشخصات رو بررسی کن.';
 const r=await fetch(server+'/auth/v1/user',{method:'PUT',headers:{apikey,Authorization:'Bearer '+token7,'Content-Type':'application/json'},body:JSON.stringify({password}),signal:AbortSignal.timeout(20000)});
 if(!r.ok&&(await r.json()).code!=='same_password')return msg.textContent='رمز ذخیره نشد. یک رمز قوی‌تر امتحان کن یا دوباره با گوگل وارد شو.';
 await account({op:'finish',handle,mobile});
 $('memberForm').reset();await openMember()
 }catch{msg.textContent='تکمیل حساب انجام نشد. دوباره با گوگل وارد شو و تلاش کن.'}
 finally{$('saveMember').disabled=false}
};
async function gate(body){
 const r=await fetch(server+'/functions/v1/studio-login',{method:'POST',headers:{apikey,'Content-Type':'application/json'},body:JSON.stringify(body),cache:'no-store',signal:AbortSignal.timeout(18000)});
 const x=await r.json();if(!r.ok)throw Error(x.error||'server');return x
}
let cid='',authBusy=false;
const errors={captcha:'کد نادرست یا منقضی شده. تصویر جدید رو وارد کن.',limit:'درخواست‌های زیادی ثبت شده. ده دقیقه بعد امتحان کن.',invalid:'شناسه یا رمز درست نیست. برای اولین ورود از گوگل استفاده کن.'};
async function newCaptcha(keep=false){
 if(authBusy)return;authBusy=true;
 $('passBtn').disabled=$('reloadCode').disabled=true;$('challenge').hidden=true;$('digits').value='';cid='';
 if(!keep)$('loginMsg').textContent='در حال دریافت تصویر…';
 try{
 const x=await gate({op:'captcha'});
 if(!x.cid||!x.image.startsWith('data:image/bmp;base64,'))throw Error();
 cid=x.cid;$('challenge').src=x.image;$('challenge').hidden=false;$('passBtn').disabled=false;
 if(!keep)$('loginMsg').textContent=''
 }catch(e){$('loginMsg').textContent=errors[e.message]||'تصویر دریافت نشد. دکمهٔ ↻ رو بزن.'}
 finally{$('reloadCode').disabled=false;authBusy=false}
}
$('reloadCode').onclick=()=>newCaptcha();
$('passLogin').onsubmit=async e=>{
 e.preventDefault();if(!cid||authBusy)return;
 const code=latin($('digits').value);
 if(!/^\d{6}$/.test(code))return $('loginMsg').textContent='شش رقم تصویر رو وارد کن.';
 $('passBtn').disabled=$('reloadCode').disabled=authBusy=true;$('loginMsg').textContent='در حال ورود…';
 try{
 const x=await gate({op:'login',cid,code,ident:normalize($('ident').value),password:$('pass').value});
 $('passLogin').reset();saveSession(x)
 }catch(e){$('loginMsg').textContent=errors[e.message]||'ورود انجام نشد. دوباره تلاش کن.';authBusy=false;await newCaptcha(true)}
};
let offsetUsers=0,searchText='',requestNo=0;
const dateFa=s=>s?new Date(s).toLocaleDateString('fa-IR',{timeZone:'Asia/Tehran'}):'—';
async function directory(offset){
 const req=++requestNo;
 $('prevUsers').disabled=$('nextUsers').disabled=true;
 $('dirMsg').textContent='در حال دریافت کاربران…';$('people').replaceChildren();
 try{
 const x=await account({op:'users',q:searchText,offset});
 if(req!==requestNo)return;
 offsetUsers=offset;$('dirMsg').textContent=fa(x.total)+' کاربر'+(x.total?' • صفحهٔ '+fa(offset/25+1):'');
 for(const a of x.users){
 const row=document.createElement('article');
 const add=(tag,t)=>{const el=document.createElement(tag);el.textContent=t;row.append(el)};
 add('strong',a.ready?a.alias_name+'  ·  @'+a.handle:'پروفایل تکمیل نشده');
 add('br','');add('bdi',a.email||'—');add('span','　 •　 ');add('bdi',a.mobile||'—');
 add('p','عضویت '+dateFa(a.created_at)+'　 |　 آخرین ورود '+dateFa(a.last_sign_in_at)+'　 |　 '+fa(a.tests)+' آزمون تمام‌شده');
 $('people').append(row)
 }
 $('prevUsers').disabled=!offset;$('nextUsers').disabled=offset+25>=x.total
 }catch{if(req===requestNo)$('dirMsg').textContent='دسترسی تأیید نشد یا ارتباط قطع شده. با گوگل وارد شو.'}
}
$('admin').onclick=()=>{$('directory').showModal();directory(0)};
$('closeDir').onclick=()=>$('directory').close();
$('directory').onclose=()=>{requestNo++;$('people').replaceChildren();$('searchTerm').value=searchText=''};
$('searchUsers').onsubmit=e=>{e.preventDefault();searchText=latin($('searchTerm').value.trim());directory(0)};
$('prevUsers').onclick=()=>directory(offsetUsers-25);
$('nextUsers').onclick=()=>directory(offsetUsers+25);
if(!token7&&!new URLSearchParams(location.search).has('code'))newCaptcha();
bootLogin().then(()=>{if(!token7&&!cid&&!authBusy)newCaptcha()});
