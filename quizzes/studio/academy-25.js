'use strict';
// Accessible, in-page messages and input. Never insert message text as HTML.
const ui26style=document.createElement('style')
ui26style.textContent=`
dialog.ui26{position:fixed;inset:0;margin:auto;width:min(410px,92vw);max-height:88dvh;overflow:auto;padding:24px;border-radius:24px;background:#fff;color:#142e47;box-shadow:0 20px 80px #061d3650;text-align:center;direction:rtl}
dialog.ui26::backdrop{background:#07192db0;backdrop-filter:blur(4px)}
.ui26 strong{display:grid;place-items:center;margin:auto;width:50px;height:50px;border-radius:18px;background:#d6f7ef;color:#06786d;font-size:26px}
.ui26 h2{font-size:1.2rem;margin:14px 0 6px}.ui26 p,.bk26 p{white-space:pre-line;overflow-wrap:anywhere;line-height:2}
.ui26 textarea,.ui26 input{box-sizing:border-box;width:100%;font:inherit;margin-bottom:10px}
.ui26 footer,.nav26,.top26{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.ui26 footer button{flex:1;min-height:46px}.ui26 .ok26,#bkAll{background:#00776f;color:white;border-color:transparent}
.ui26 .danger26{background:#b33149;color:white}.night dialog.ui26{background:#142940;color:#f1f8ff}
.bk26{min-width:0;scroll-margin-top:90px}.bk26 article{margin:18px 0;padding:clamp(12px,2vw,24px);border:1px solid #849cb84a;border-radius:19px;overflow-wrap:anywhere}
.top26{padding-bottom:12px;border-bottom:1px solid #8298ad42}.top26 b,.bk26 summary{color:#08766e}.night .top26 b,.night .bk26 summary{color:#66e2ce}
.bk26 summary{cursor:pointer;padding:12px 0;font-weight:bold}.bk26 img{max-width:100%;height:auto}.nav26 select{width:auto;max-width:100%}
.bk26 .qt24 p:not(:first-child){padding:8px 12px;border-radius:12px;background:#8ba2ba16;margin:5px 0}
@media(prefers-reduced-motion:no-preference){dialog.ui26[open]{animation:in26 .17s ease-out}@keyframes in26{from{opacity:0;transform:translateY(10px) scale(.97)}}}
`
document.head.append(ui26style)
function box26(kind,message,initial=''){
 return new Promise(resolve=>{
 const d=document.createElement('dialog'),input=kind==='input',ask=kind==='ask',notice=kind==='notice',report=input&&message.includes('اعتراض'),link=input&&message==='لینک خصوصی',risk=ask&&/حذف|پاک شود|قطع شود|لغو شود|از دست|ذخیره نشده|جایگزین/.test(message)
 d.className='ui26';d.setAttribute('aria-labelledby','title26');d.setAttribute('aria-describedby','message26')
 d.innerHTML='<strong aria-hidden="true"></strong><h2 id="title26"></h2><p id="message26"></p><footer><button type="button" class="ok26"></button><button type="button">لغو</button></footer>'
 const [yes,no]=d.querySelectorAll('button')
 d.querySelector('strong').textContent=input?'✎':risk?'!':ask?'؟':'i'
 d.querySelector('h2').textContent=report?'گزارش سؤال':link?'کپی لینک':input?'ورود مقدار':notice?'پیام آرشا':message.includes('تحویل')?'تحویل آزمون':'تأیید عملیات'
 d.querySelector('p').textContent=message
 yes.textContent=notice||link?'باشه':report?'ارسال گزارش':ask&&message.includes('تحویل')?'تحویل آزمون':ask?'تأیید':'ادامه'
 if(risk)yes.classList.add('danger26')
 if(notice||link)no.remove()
 let field
 if(input){
 field=document.createElement(report||link?'textarea':'input');field.value=initial;field.setAttribute('aria-label',message)
 if(report){field.maxLength=500;field.rows=5;field.placeholder='توضیحت را اینجا بنویس…'}
 else if(link){field.readOnly=true;field.dir='ltr';field.rows=4}
 else{field.inputMode='numeric';field.dir='ltr';field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();yes.click()}}}
 d.querySelector('footer').before(field)
 }
 let result=input?null:false
 yes.onclick=()=>{
 if(input&&!field.value.trim()){field.focus();field.setCustomValidity('این قسمت را پر کن.');field.reportValidity();field.oninput=()=>field.setCustomValidity('');return}
 result=input?(report||link?field.value:field.value.trim().replace(/[۰-۹٠-٩]/g,c=>String(c.charCodeAt(0)&15))):true;d.close()
 }
 no.onclick=()=>d.close()
 d.onclose=()=>{d.remove();resolve(result)}
 document.body.append(d);d.showModal()
 if(input){field.focus();field.select()}else (ask?no:yes).focus()
 })
}
const ask26=m=>box26('ask',m),notice26=m=>box26('notice',m),input26=(m,x)=>box26('input',m,x)

const catalog={"paye-1": ["کلیات", 285, 10], "paye-3": ["مبناها", 216, 8], "paye-4": ["تجزیه و تحلیل سیستم‌های اطلاعاتی", 191, 7], "paye-5": ["فناوری‌های نوین", 169, 5], "takhasosi-1": ["دسته‌بندی و انتخاب شبکه", 348, 9], "takhasosi-2": ["تحلیل امنیت در فاوا", 464, 12], "takhasosi-3": ["کسب اطلاعات فنی", 293, 8], "takhasosi-4": ["تحلیل و کاربست شبکه‌های مجازی", 180, 8], "takhasosi-5": ["کاربرد هوش مصنوعی", 181, 10], "tejarat-1": ["ایجاد کار و کسب الکترونیکی", 230, 9], "tejarat-2": ["توسعهٔ کار و کسب الکترونیکی", 299, 8], "tejarat-3": ["راه‌اندازی مسیریاب", 206, 7], "tejarat-4": ["تنظیمات امنیت شبکه", 120, 12], "tejarat-5": ["نصب و راه‌اندازی شبکه‌افزارها", 141, 23], "tolid-1": ["طراحی گرافیکی", 205, 11], "tolid-2": ["طراحی محتوای الکترونیک", 190, 6], "tolid-3": ["تولید چندرسانه‌ای", 180, 6], "tolid-4": ["حل مسائل ساده", 141, 8], "tolid-5": ["حل مسائل شرطی", 136, 9], "tosee-1": ["پیاده‌سازی پایگاه داده", 288, 26], "tosee-2": ["مدیریت مجموعه داده", 228, 24], "tosee-3": ["طراحی واسط گرافیکی", 213, 35], "paye-2": ["حل مسئله (الگوریتم و روندنما)", 248, 8]};
const server='https://wwrpqepcljoluzavvtde.supabase.co',apikey='sb_publishable_8QMX8xXZnxJEhgqaYvQ-5Q_lpJM3sC9';
let token7=sessionStorage.getItem('token7'),user=sessionStorage.getItem('user7');
if(token7&&!user){sessionStorage.removeItem('token7');token7=null}
let refreshing;
async function renew(){
 const refresh_token=sessionStorage.getItem('refresh7');
 if(!refresh_token)return false;
 const r=await fetch(server+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey,'Content-Type':'application/json'},body:JSON.stringify({refresh_token})});
 if(!r.ok)return false;
 const x=await r.json();if(x.user.id!==user)return false;if(leaving)return false;
 sessionStorage.setItem('refresh7',x.refresh_token);sessionStorage.setItem('token7',token7=x.access_token);return true
}
async function api(p,retry=true){
 const r=await fetch(server+'/rest/v1/rpc/arsha_quiz',{method:'POST',headers:{apikey,Authorization:'Bearer '+token7,'Content-Type':'application/json'},body:JSON.stringify({p:{...p,media25:true}}),signal:AbortSignal.timeout(20000)});
 if(r.status===401&&retry){
 refreshing??=renew().finally(()=>refreshing=null);
 if(await refreshing)return api(p,false)
 }
 if(r.status===401){void endSession('expired');throw Error('دوباره وارد شو')}
 const x=await r.json();if(!r.ok)checkService(x);
 if(!r.ok)throw Error(x.message==='media_rate'?'تعداد درخواست‌های نمایش سؤال زیاده. تا ده دقیقه دیگه دوباره امتحان کن.':x.message==='nodue'?'موردی برای مرور امروز نمانده.':x.message==='quota'?'سقف آزمون ۲۴ ساعت اخیر پر شده.':'ثبت درخواست انجام نشد. دوباره تلاش کن.');
 return x
}
const idleLimit=15*60*1000;
let idleSince=0,idlePulse=0,idleTimer=0,sendPending=null;
const logoutBus=typeof BroadcastChannel==='function'?new BroadcastChannel('academy-logout-v14'):null;
if(logoutBus)logoutBus.onmessage=e=>{if(user&&e.data===user)endSession('peer')};
window.addEventListener('pageshow',e=>{if(e.persisted){document.body.hidden=true;location.reload()}});
function expireIfIdle(){
 if(!idleSince||leaving)return leaving;
 const gap=Date.now()-idleSince;
 if(gap>=idleLimit||gap<0){endSession('idle');return true}
 return false
}
function touchFounder(){
 if(!idleSince||expireIfIdle())return;
 account({op:'touch'}).then(z=>{if(z.step==='expired')endSession('idle')}).catch(()=>{})
}
function watchFounder(){
 if(idleSince)return;
 idleSince=Date.now();
 for(const kind of ['pointerdown','keydown','wheel','touchstart','input'])window.addEventListener(kind,e=>{
  if(!e.isTrusted||document.hidden||expireIfIdle())return;
  idleSince=Date.now();
  if(!idlePulse)idlePulse=setTimeout(()=>{idlePulse=0;touchFounder()},15000)
 },{capture:true,passive:true});
 document.addEventListener('visibilitychange',expireIfIdle);
 window.addEventListener('focus',expireIfIdle);
 window.addEventListener('online',touchFounder);
 idleTimer=setInterval(expireIfIdle,2000)
}
async function endSession(reason='manual'){
 if(leaving)return;
 if(reason==='manual'){
  if(logoutBusy)return;
  logoutBusy=true;
  const veil=document.createElement('dialog');
  veil.textContent='در حال ذخیرهٔ پاسخ‌ها و خروج امن…';
  veil.oncancel=e=>e.preventDefault();document.body.append(veil);veil.showModal();
  const btn=document.getElementById('logout');btn.disabled=true;
  try{
   if(vault&&navigator.onLine){
    if(!busy&&S&&!S.done&&S.pending!==undefined)await commitChoice().catch(()=>{});
    if(sendPending)await sendPending().catch(()=>{})
   }
   await jobChain;
   if(vault?.failed.size&&!await ask26('بعضی تغییرها ذخیره نشده‌اند. برای تلاش مجدد «لغو» را بزن. با خروج ممکن است آن‌ها را از دست بدهی.'))return
  }finally{veil.close();veil.remove();btn.disabled=false;logoutBusy=false}
 }
 if(leaving)return;
 leaving=true;
 clearInterval(idleTimer);clearTimeout(idlePulse);
 const lastToken=token7,uid=user,bag=vault;
 document.body.hidden=true;
 if(reason!=='peer'&&uid)logoutBus?.postMessage(uid);
 token7=null;user=null;
 const clean=()=>{
  for(const key of ['token7','refresh7','user7','returnAcademy','studio.google.pkce.v1'])sessionStorage.removeItem(key)
 };
 clean();
 const revoke=lastToken?fetch(server+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey,Authorization:'Bearer '+lastToken},signal:AbortSignal.timeout(4500),keepalive:true}).catch(()=>null):null;
 try{
  await jobChain;
  if(bag){
   for(const k of ['past','lastNews']){
    try{localStorage.removeItem(bag.prefix+k)}catch{}
   }
   if(bag.cache.get('active')?.done)try{localStorage.removeItem(bag.prefix+'active')}catch{}
   bag.cache.clear();vault=null
  }
  S=null;H=[];
  const result=await revoke;
  if(reason==='idle'||(lastToken&&reason!=='peer'&&!result?.ok))sessionStorage.setItem('academyNotice',(!result?.ok&&lastToken)?'از این مرورگر خارج شدی. پایان نشست روی سرور تأیید نشد.':'به دلیل ۱۵ دقیقه بی‌فعالیتی از حساب فاندر خارج شدی.')
 }finally{clean();location.replace(location.pathname)}
}
document.getElementById('logout').onclick=()=>endSession();






const $=id=>document.getElementById(id),fa=n=>Number(n).toLocaleString('fa-IR',{maximumFractionDigits:1}),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const courses={paye:'دانش فنی پایه',takhasosi:'دانش فنی تخصصی',tolid:'تولید محتوای الکترونیک و برنامه‌سازی',tejarat:'تجارت الکترونیک و امنیت شبکه',tosee:'توسعهٔ برنامه‌سازی و پایگاه داده'};
const ids=Object.keys(catalog).sort(),topics=k=>catalog[k][2],mod=k=>'پودمان '+fa(k.at(-1)),selected=()=>[...document.querySelectorAll('#mods :checked')].map(e=>e.value);
function quotas(keys,n){
 const out=Object.fromEntries(keys.map(k=>[k,0]));
 if(!Number.isInteger(n)||n>40||n<keys.length||n>keys.reduce((s,k)=>s+catalog[k][1],0))return null;
 while(n)for(const k of keys)if(n&&out[k]<catalog[k][1]){out[k]++;n--}
 return out
}
// Private browser data. Only the authenticated account can retrieve its key.
let vault=null,leaving=false,logoutBusy=false,jobChain=Promise.resolve(),dirty=0;
const utf=new TextEncoder();
function pack64(data){
 let str='';for(let i=0;i<data.length;i+=8192)str+=String.fromCharCode(...data.subarray(i,i+8192));return btoa(str)
}
const unpack64=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));
function diskNames(){try{return Object.keys(localStorage)}catch{return []}}
function read(k,d){return vault?.cache.get(k)??d}
function write(k,v){
 const bag=vault;if(!bag||leaving||bag.uid!==user)return Promise.resolve(false);
 if(v==null)bag.cache.delete(k);else bag.cache.set(k,v);
 const key=bag.prefix+encodeURIComponent(k),plain=v==null?null:utf.encode(JSON.stringify(v));
 dirty++;
 jobChain=jobChain.then(async()=>{
  if(plain===null){localStorage.removeItem(key)}
  else{
   const iv=crypto.getRandomValues(new Uint8Array(12));
   const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:utf.encode(key)},bag.cryptoKey,plain);
   localStorage.setItem(key,pack64(iv)+'.'+pack64(new Uint8Array(cipher)));
  }
  bag.failed.delete(k);return true
 }).catch(()=>{
  if(!bag.failed.size)notice26('ذخیرهٔ امن روی دستگاه ممکن نیست. تا ثبت پاسخ روی سرور این برگه را نبند.');
  bag.failed.add(k);return false
 }).finally(()=>{dirty--});
 return jobChain
}
async function unlockLocal(info){
 if(!info.key||info.uid!==user||leaving)throw Error('session');
 const cryptoKey=await crypto.subtle.importKey('raw',unpack64(info.key),'AES-GCM',false,['encrypt','decrypt']);
 const bag={uid:user,cryptoKey,prefix:'arsha14:'+user+':',cache:new Map(),failed:new Set()};
 const old='studio3'+user;
 let damaged=false;
 for(const key of diskNames().filter(x=>x.startsWith(bag.prefix))){
  try{
   const [nonce,raw]=localStorage.getItem(key).split('.');
   const data=await crypto.subtle.decrypt({name:'AES-GCM',iv:unpack64(nonce),additionalData:utf.encode(key)},cryptoKey,unpack64(raw));
   bag.cache.set(decodeURIComponent(key.slice(bag.prefix.length)),JSON.parse(new TextDecoder().decode(data)));
  }catch{damaged=true}
 }
 if(leaving)return;
 vault=bag;
 for(const key of diskNames().filter(x=>x.startsWith(old))){
  if(leaving)return;
  const k=key.slice(old.length);
  try{
   const val=JSON.parse(localStorage.getItem(key));
   if(!bag.cache.has(k)&&val!=null&&!await write(k,val)){damaged=true;continue}
   localStorage.removeItem(key)
  }catch{damaged=true}
 }
 if(damaged)notice26('بعضی داده‌های قدیمی دستگاه بازیابی یا منتقل نشدند. قبل از خروج ثبت پاسخ‌ها را بررسی کن.');
}
window.addEventListener('beforeunload',e=>{
 if(!leaving&&(dirty||vault?.failed.size)){e.preventDefault();e.returnValue=''}
});



let S=null,H=[],review=false,view=[],seq=0;
function enter(){
 S=read('active',null);H=read('past',[]);$('mount').hidden=true;$('hist').hidden=$('logout').hidden=false;
 if(S){$('course').value=S.course;$('who').value=S.name}
 modules();home()
}
const save=()=>write('active',S),count=()=>S.a.filter(Boolean).length;
function showPage(id){if(id!=='play')endFocus28();$('schoolBox').hidden=true;if($('trail28')){$('trail28').hidden=false;$('trail28').textContent='پیشخوان ‹ تمرین شخصی'+(id==='play'?' ‹ آزمون':id==='reports'?' ‹ کارنامه':'')}
 $('workTitle').textContent=({setup:'تمرین شخصی',play:'آزمون',reports:'کارنامه'})[id];for(let k of ['setup','play','reports'])$(k).hidden=k!==id;window.scrollTo(0,0)}
$('course').innerHTML=Object.entries(courses).map(([v,n])=>'<option value="'+v+'">'+n+'</option>').join('');
$('stat').textContent=fa(ids.reduce((s,k)=>s+catalog[k][1],0))+' تست • '+fa(ids.length)+' پودمان • ۵ درس';

function modules(){
 course28()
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
 const mixed=$('selection').value==='review';$('reviewNote').hidden=!mixed;
 if(mixed&&!err){$('plan').textContent='هدف مرور '+fa(Math.round(n*.7))+' سؤال از '+fa(n)+' سؤال است. تعداد هر پودمان به سابقهٔ غلط‌ها بستگی دارد.';for(let k of keys)if($(k))$(k).textContent='';}
 $('start').disabled=!!err
}
$('course').onchange=modules;
$('all').onclick=()=>{let on=selected().length!==$('mods').children.length;for(let el of $('mods').querySelectorAll('input'))el.checked=on;preview()};
$('setup').oninput=preview;
[...$('counts').querySelectorAll('button')].forEach((b,i)=>b.onclick=()=>{$('amount').value=(i+1)*10;preview()});
function home(){
 showPage('setup');$('resume').hidden=!S;
 if(S){$('resume').innerHTML='<div class="row"><b>'+(S.selection==='mock'?'آزمون ترکیبی':courses[S.course])+' · '+fa(count())+' از '+fa(S.list.length)+'</b><button id="back">'+(S.done?'آخرین کارنامه':'ادامهٔ آزمون')+'</button></div>';$('back').onclick=()=>S.done?report():openPlay(false)}
}
$('start').onclick=async()=>{
 preview();if($('start').disabled)return;
 if(!$('who').value.trim()){$('who').focus();notice26('نام یا نام مستعار را وارد کن.');return}
 if(busy){notice26('لطفاً صبر کن.');return}
 if(S?.pending!==undefined)try{await commitChoice()}catch{notice26('ابتدا پاسخ قبلی را ثبت کن.');return}
 if(S&&!S.done&&!await ask26('آزمون نیمه‌تمام پاک شود؟'))return;
 if(busy)return;busy=true;
 try{
 const opts={selection:$('selection').value,name:$('who').value.trim(),mode:$('mode').value,neg:$('negative').checked,minutes:+$('minutes').value,mods:selected(),n:+$('amount').value};
 const result=await api({op:'start',...opts});
 S={...result,...opts,course:$('course').value,i:0,flags:{},deadline:opts.minutes?result.start+opts.minutes*60000:0};
 save();openPlay(false)
 }catch(e){notice26(e.message)}finally{busy=false}
};
const data=s=>'data:image/'+(s.startsWith('UklGR')?'webp':'jpeg')+';base64,'+s;
$('closePast').onclick=()=>$('pop').close();
document.addEventListener('click',ev=>{
 const img=ev.target;if(!img.matches('.photo img,#schoolView img[alt="پیوست"]'))return
 zoom31(img)
});
function swipe31(dx,dy,ms){
 return ms>=65&&ms<=780&&Math.abs(dx)>=Math.max(62,2.2*Math.abs(dy))?(dx<0?1:-1):0
}
let finger31=null
const blocked31=()=>document.querySelector('dialog[open]')||$('side').classList.contains('open')||$('academy').hidden||(window.visualViewport?.scale||1)>1.05||window.getSelection()?.toString()
document.addEventListener('touchstart',ev=>{
 finger31=null
 const el=ev.target,p=ev.touches[0]
 if(ev.touches.length!==1||p.clientX<26||p.clientX>innerWidth-26||!matchMedia('(max-width:900px)').matches)return
 if(!el.closest('#sheet,#schoolView')||el.closest('img,.photo,input,select,textarea,summary,details,a,dialog,[contenteditable]')||blocked31())return
 if(el.closest('button')&&!el.closest('.answers,#answers'))return
 const personal=!!el.closest('#sheet')&&!$('play').hidden
 if(!personal&&(!$('track22')||!el.closest('#schoolView')||$('schoolBox').hidden))return
 const anchor=$(personal?'flag':'mark22')
 if(anchor)finger31={x:p.clientX,y:p.clientY,start:performance.now(),personal,anchor}
},{passive:true})
document.addEventListener('touchcancel',()=>{finger31=null},{passive:true})
document.addEventListener('touchend',ev=>{
 const f=finger31;finger31=null
 if(!f||ev.touches.length||ev.changedTouches.length!==1||!f.anchor.isConnected||blocked31())return
 const p=ev.changedTouches[0],dir=swipe31(p.clientX-f.x,p.clientY-f.y,performance.now()-f.start)
 if(!dir)return
 if(ev.cancelable)ev.preventDefault()
 if(f.personal&&dir>0&&view.indexOf(S.i)>=view.length-1)return
 const btn=$(f.personal?(dir>0?'next':'prev'):(dir>0?'nextQ':'prevQ'))
 if(btn&&!btn.disabled&&btn.getClientRects().length)btn.click()
},{passive:false})
function zoom31(img){
 const dlg=document.createElement('dialog')
 dlg.className='zoom22 lens31';dlg.setAttribute('aria-label','نمایش تصویر سؤال')
 dlg.innerHTML='<div class="actions"><button>بستن ×</button><button aria-label="بزرگ‌نمایی">＋</button><button aria-label="اندازهٔ اصلی">۱۰۰٪</button><button aria-label="کوچک‌نمایی">−</button></div><div dir="ltr"></div>'
 const frame=dlg.lastChild,copy=img.cloneNode(),[exit,plus,reset,minus]=dlg.querySelectorAll('button')
 copy.removeAttribute('id');copy.draggable=false;frame.append(copy);document.body.append(dlg)
 let scale=1,gesture=null
 const anchor=(x,y)=>({x:(x+frame.scrollLeft)/scale,y:(y+frame.scrollTop)/scale})
 function resize(next,x=frame.clientWidth/2,y=frame.clientHeight/2,a=anchor(x,y)){
  scale=Math.min(5,Math.max(1,next));copy.style.width=100*scale+'%'
  frame.scrollLeft=a.x*scale-x;frame.scrollTop=a.y*scale-y
  reset.textContent=fa(Math.round(scale*100))+'٪';plus.disabled=scale>=5;minus.disabled=scale<=1
 }
 exit.onclick=()=>dlg.close();plus.onclick=()=>resize(scale+.5);minus.onclick=()=>resize(scale-.5)
 reset.onclick=()=>{resize(1);frame.scrollTop=0}
 function locate(touches){
  const a=touches[0],b=touches[1]||a,r=frame.getBoundingClientRect()
  return {x:(a.clientX+b.clientX)/2-r.left,y:(a.clientY+b.clientY)/2-r.top,d:Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY))}
 }
 function begin(e){
  if(!e.touches.length){gesture=null;return}
  const {x,y,d}=locate(e.touches);gesture={a:anchor(x,y),d,scale}
 }
 frame.ontouchstart=frame.ontouchend=begin;frame.ontouchcancel=()=>{gesture=null}
 frame.addEventListener('touchmove',e=>{
  if(!gesture)return
  if(e.cancelable)e.preventDefault()
  const {x,y,d}=locate(e.touches)
  resize(gesture.scale*d/gesture.d,x,y,gesture.a)
 },{passive:false})
 dlg.onclose=()=>dlg.remove();dlg.showModal();resize(1)
}
function typed24(q){return q?.typed24===true&&typeof q.stem==='string'&&q.stem.trim()&&Array.isArray(q.choices)&&q.choices.length===4&&q.choices.every(a=>typeof a==='string'&&a.trim())&&(!q.pic||/^UklGR[A-Za-z0-9+/]+=*$/.test(q.pic))}
function prompt24(q,full=false){
 if(!typed24(q))return photo(q.img)
 return '<section class="qt24"><p>'+esc(q.stem)+'</p>'+(q.pic?'<div class="photo"><img alt="شکل سؤال" src="data:image/webp;base64,'+q.pic+'"></div>':'')+(full?q.choices.map((a,i)=>'<p>'+fa(i+1)+' · <bdi>'+esc(a)+'</bdi></p>').join(''):'')+'</section>'
}
function choice24(q,n){return typed24(q)?'\u2068'+q.choices[n-1]+'\u2069':'گزینهٔ '+fa(n)}
function answerLabel29(q,n,mark=''){
 const prefix=typed24(q)?'<span class="num29">'+fa(n)+'</span>':''
 return prefix+'<span>'+mark+esc(choice24(q,n))+'</span>'
}
function photo(s){return typeof s==='string' && /^[A-Za-z0-9+/]+=*$/.test(s)?'<div class="photo"><img alt="تصویر آزمون یا مرجع" src="'+data(s)+'"></div>':'تصویر در دسترس نیست'}
function explain(x){
 const summary=x.y?'<p>'+esc(x.y)+'</p>':'';
 if(!Array.isArray(x.analysis)||x.analysis.length!==4||!x.analysis.every(t=>typeof t==='string'&&t.trim()))return summary+'<p><small>تحلیل جداگانهٔ چهار گزینه هنوز بررسی نشده است.</small></p>';
 return summary+'<h3>بررسی چهار گزینه</h3>'+x.analysis.map((t,z)=>'<p class="reason31 '+(z+1===x.a?'correct31':'')+'"><b class="'+(z+1===x.a?'good':'bad')+'">گزینهٔ '+fa(z+1)+(z+1===x.a?' · درست':' · نادرست')+'</b><br>'+esc(t)+'</p>').join('');
}
let mapPractice31
function personalReview31(final){
 if(busy||review||!S||S.done||document.querySelector('dialog[open]'))return false
 const attempt=S,answered=new Set(S.list.map((_,i)=>i).filter(i=>S.a[i]))
 return mapPractice31({personal31:true,n:S.list.length},S.i,answered,S.flags,final,i=>{
  if(S===attempt&&!S.done&&!$('play').hidden)go(i)
 })
}
function openPlay(rev,filter='all'){
 review=rev;view=S.list.map((_,i)=>i).filter(i=>filter==='all'||filter==='flag'&&S.flags[i]||filter==='blank'&&!S.a[i]||filter==='missed31'&&(!S.a[i]||S.a[i]!==S.keys[i])||filter==='wrong'&&!!S.a[i]&&S.a[i]!==S.keys[i]);
 if(!view.length)return notice26('سؤالی در این بخش وجود ندارد.');
 if(rev)S.i=view[0];
 showPage('play');$('mixReport')?.remove();if(S.reviewed!=null){let note=document.createElement('p');note.id='mixReport';note.textContent='مرور ترکیبی • '+fa(S.reviewed)+' سؤال از غلط‌های قبلی و '+fa(S.list.length-S.reviewed)+' سؤال دیگر';$('play').prepend(note)}$('leave').textContent=rev?'کارنامه':'بازگشت';$('end').textContent=rev?'کارنامه':'بازبینی و تحویل';draw();clock()
}
function grid(){
 if(!$('jump31')){
  const b=document.createElement('button');b.id='jump31';b.textContent='نقشهٔ سؤال‌ها';b.onclick=()=>personalReview31(false)
  $('num').parentElement.append(b)
 }
 $('jump31').hidden=review
 $('grid').replaceChildren();for(const i of view){
  const b=document.createElement('button');b.textContent=(S.flags[i]?'★ ':'')+fa(i+1);b.className=(i===S.i?'current ':'')+(S.a[i]?(review?(S.a[i]===S.keys[i]?'good':'bad'):'on'):'');b.onclick=()=>go(i);$('grid').append(b)
 }
 $('progress').value=count();$('progress').max=S.list.length;
 $('status').textContent=fa(count())+' پاسخ • '+fa(S.list.length-count())+' سفید'
}
async function commitChoice(){
 if(S.pending===undefined||review||S.done)return;
 const i=S.i;
 const attempt22=S.id,chosen22=S.pending
 const x=await api({op:'answer',id:S.id,i,v:S.pending,secs:spentFrom?Math.round((Date.now()-spentFrom)/1000):0});
 if(S.id===attempt22&&S.i===i&&S.pending===chosen22){S.a[i]=x.value;delete S.pending;save();grid()}
 return x
}
async function moveAfterSave(action){
 if(busy)return;
 busy=true;
 let x;
 try{x=await commitChoice()}catch(e){notice26('پاسخ ثبت نشد. انتخابت محفوظ است. دوباره تلاش کن.');return}
 finally{busy=false}
 if(x?.expired)return finish(true);
 action(x)
}
function go(i){if(i===S.i||!view.includes(i))return;return moveAfterSave(()=>{S.i=i;draw();scrollTo(0,0)})}
async function draw(known){
 const token=++seq,i=S.i,[k,j]=S.list[i],ix=view.indexOf(i),el=$('sheet');
 save();grid();$('num').textContent='سؤال '+fa(i+1)+' از '+fa(S.list.length);
 if(!known)el.innerHTML='<div class="sk22" role="status" aria-label="در حال دریافت سؤال"><i></i><i></i><i></i></div>';
 try{
 const x=known||await api({op:'get',id:S.id,i});if(token!==seq)return;
 if(x.a||review||x.expired)delete S.pending;S.a[i]=S.pending??x.value;save();grid();if(x.expired){busy=false;return finish(true)}
 spentFrom=Date.now();const a=S.a[i],show=review||S.mode==='learn'&&!!x.a;
 el.innerHTML='<div class="row wrap"><span>'+mod(k)+' · '+esc(x.src)+' · سؤال '+esc(x.num)+'</span><button id="flag" class="flag">'+(S.flags[i]?'★ نشان‌دار':'☆ نشان کردن')+'</button></div>'+prompt24(x)+'<div class="answers'+(typed24(x)?' choices24':'')+'">'+[1,2,3,4].map(v=>'<button class="'+(show?v===x.a?'good':v===a?'bad':'':v===a?'on':'')+'" '+(show?'disabled':'')+'>'+answerLabel29(x,v,show&&v===x.a?'✓ ':v===a?'● ':'')+'</button>').join('')+'</div><div class="row"><button id="prev" '+(!ix?'disabled':'')+'>قبلی</button>'+(show?'':'<button id="clear" class="link">پاک کردن</button>')+'<button class="main" id="next">'+(ix===view.length-1?(review?'کارنامه':'بازبینی'):'بعدی ←')+'</button></div>'+(!show&&S.mode==='learn'?'<button id="checkChoice" disabled>بررسی پاسخ</button>':'')+(show?'<h2 class="'+(a===x.a?'good':'bad')+'">'+(a===x.a?'درست':a?'غلط':'سفید')+' · پاسخ '+fa(x.a)+'</h2><small>'+esc(x.h)+'</small>'+explain(x)+(x.sol&&x.literalQuote?.trim()&&x.analysis?.length===4?'<details><summary>پاسخنامهٔ منبع</summary>'+photo(x.sol)+'</details>':'')+(x.b&&x.literalQuote?.trim()&&x.analysis?.length===4?'<details id="ref"><summary>مرور کتاب · صفحهٔ '+fa(x.b)+'</summary><p>'+esc(x.literalQuote)+'</p><div></div></details>':''):'');
 if(!review){examTools28(el.querySelector('.row'));el.dataset.start28=performance.now()}
 if($('ref'))$('ref').ontoggle=async function(){if(!this.open)return;let box=this.lastChild;try{box.innerHTML=photo((await api({op:'book',id:S.id,i})).img)}catch{box.textContent='صفحه دریافت نشد. دوباره باز کن.'}};
 el.insertAdjacentHTML('beforeend','<button id="flagIssue">گزارش خطای سؤال</button>');$('flagIssue').onclick=()=>fileIssue({attempt:S.id,index:i})
 $('flag').onclick=()=>{S.flags[i]=!S.flags[i];$('flag').textContent=S.flags[i]?'★ نشان‌دار':'☆ نشان کردن';save();grid()};
 function answer(v){
  if(logoutBusy||show||S.done||busy||token!==seq)return;
  if(S.deadline&&Date.now()>=S.deadline)return finish(true);
  S.a[i]=S.pending=v;save();
  el.querySelectorAll('.answers button').forEach((b,n)=>{
    b.classList.toggle('on',n+1===v);b.setAttribute('aria-pressed',String(n+1===v));
    b.innerHTML=answerLabel29(x,n+1,v===n+1?'● ':'')
  });
  if($('checkChoice'))$('checkChoice').disabled=!v;
  if($('clear'))$('clear').disabled=!v;
  grid()
 }
 if($('checkChoice')){
  $('checkChoice').disabled=!a;
  $('checkChoice').onclick=()=>moveAfterSave(result=>draw(result))
 }
  el.querySelectorAll('.answers button').forEach((b,n)=>{if(!show)b.setAttribute('aria-pressed',String(a===n+1));b.onclick=()=>answer(n+1)});if($('clear')){$('clear').disabled=!a;$('clear').onclick=()=>answer(0)}
 $('prev').onclick=()=>go(view[ix-1]);$('next').onclick=()=>ix+1<view.length?go(view[ix+1]):$('end').click()
 }catch{if(token===seq){el.innerHTML='سؤال بارگیری نشد. <button id="retry">تلاش مجدد</button>';$('retry').onclick=()=>draw()}}
}
$('leave').onclick=()=>moveAfterSave(()=>{seq++;review?report():home()});
$('end').onclick=()=>review?report():finish(false);
let busy=false;
function clock(){
 if(!S||$('play').hidden)return;
 if(review){$('time').removeAttribute('data-urgency');$('time').textContent='مرور';return}
 timeRing28($('time'),S.deadline-Date.now(),S.deadline?S.deadline-S.start:0)
 elapsed28($('sheet').querySelector('.elapsed28'),Number($('sheet').dataset.start28))
 const t=Math.max(0,Math.floor((S.deadline?S.deadline-Date.now():Date.now()-S.start)/1000));
 $('time').textContent=fa(Math.floor(t/60))+':'+fa(t%60).padStart(2,'۰');
 if(S.deadline&&S.minutes>=5&&t>0&&t<=300)warnTime22(S.id)
 if(S.deadline&&!busy&&S.deadline-Date.now()<=3000&&Date.now()<S.deadline&&S.pending!==undefined)moveAfterSave(x=>{if(x?.a)draw(x)});else if(S.deadline&&Date.now()>=S.deadline&&!busy)finish(true)
}
setInterval(clock,500);
function score(index){
 let r=0,w=0;for(let i of index)if(S.a[i])S.a[i]===S.keys[i]?r++:w++;
 const n=index.length;return {r,w,u:n-r-w,n,p:100*(r-(S.neg?w/3:0))/n}
}
async function finish(auto){
 if(S.done||busy)return;
 const pending26=S
 if(auto){document.querySelector('dialog.map27[open]')?.close();document.querySelector('dialog.lens31[open]')?.close()}
 else if(!await personalReview31(true))return
 if(S!==pending26||S.done||busy)return;
 busy=true;seq++;try{await commitChoice();Object.assign(S,await api({op:'finish',id:S.id}));S.done=true}catch(e){showPage('setup');home();notice26(e.message);return}finally{busy=false}
 const g=score([...S.list.keys()]);H.unshift({...g,name:S.name,course:S.course,date:S.end});H=H.slice(0,40);write('past',H);save();report(true);
}
function plot(label,I){
 const {r,w,u,n,p}=score(I);
 return '<div class="row wrap"><b>'+esc(label)+'</b><span>'+fa(r)+' درست · '+fa(w)+' غلط · '+fa(u)+' سفید　<bdi>'+fa(p)+'٪</bdi></span></div><div class="line"><b style="width:'+100*r/n+'%"></b><i style="width:'+100*w/n+'%"></i></div>'
}
function report(autoPdf=false){
 seq++;showPage('reports');const g=score([...S.list.keys()]),r=100*g.r/g.n,w=r+100*g.w/g.n;
 const mods=[...new Set(S.list.map(v=>v[0]))].sort();
 $('reports').innerHTML='<section class="card"><div class="row"><h2>کارنامهٔ '+esc(S.name)+'</h2><div class="actions"><button id="pdf23" class="action">دانلود کارنامه PDF</button><button id="new">آزمون جدید</button></div></div><small>'+(S.selection==='mock'?'آزمون ترکیبی':courses[S.course])+' · '+fa(Math.round((S.end-S.start)/1000))+' ثانیه</small><div class="ring" style="background:conic-gradient(var(--g) '+r+'%,var(--r) 0 '+w+'%,#405675 0)"><bdi>'+fa(S.percent)+'٪</bdi></div><center>'+(S.neg?'با نمرهٔ منفی یک‌سوم':'بدون نمرهٔ منفی')+'<br><b class="good">'+fa(g.r)+' درست</b>　<b class="bad">'+fa(g.w)+' غلط</b>　'+fa(g.u)+' سفید</center><div class="row wrap"><button id="rev" class="main">مرور پاسخنامه</button><button id="wrong">غلط‌ها · '+fa(g.w)+'</button><button id="blank31">نزده‌ها · '+fa(g.u)+'</button><button id="missed31">غلط و نزده با هم</button><button id="marked">نشان‌دارها</button></div><div id="cloud">کارنامه در سرور ثبت شد.</div></section><section class="card"><h2>عملکرد به تفکیک پودمان</h2>'+mods.map(k=>{
 const I=S.list.map((_,i)=>i).filter(i=>S.list[i][0]===k),topic=i=>S.list[i][1],hs=new Set(I.map(topic));
 return plot(courses[k.split('-')[0]]+' · '+mod(k)+' · '+catalog[k][0],I)+'<details><summary>جزئیات '+fa(hs.size)+' مبحث از '+fa(topics(k))+'</summary>'+[...hs].map(h=>plot(h,I.filter(i=>topic(i)===h))).join('')+'</details>'
 }).join('')+'</section>';
 if(S.study33&&schoolInfo?.role==='founder')$('new').insertAdjacentHTML('beforebegin','<button data-route="study30" class="action">بازگشت به دفتر مطالعه</button>')
 const attemptId=S.id,download=$('pdf23')
 download.onclick=()=>download23(attemptId,download)
 if(autoPdf===true)void download23(attemptId,download,true)
 $('missed31').onclick=()=>openPlay(true,'missed31');$('missed31').disabled=!(g.u+g.w)
 $('blank31').onclick=()=>openPlay(true,'blank');$('blank31').disabled=!g.u;$('wrong').disabled=!g.w;$('marked').disabled=!Object.values(S.flags).some(Boolean)
 $('new').onclick=home;$('rev').onclick=()=>openPlay(true);$('wrong').onclick=()=>openPlay(true,'wrong');$('marked').onclick=()=>openPlay(true,'flag');
 
}

$('hist').onclick=()=>{
 $('past').innerHTML='<h2>آخرین کارنامه‌ها</h2>'+(H.map(x=>'<div class="row"><div>'+esc(x.name)+' · '+esc(courses[x.course])+'<br><span>'+new Date(x.date).toLocaleDateString('fa-IR')+' · '+fa(x.r)+' درست از '+fa(x.n)+'</span></div><bdi>'+fa(x.p)+'٪</bdi></div>').join('')||'هنوز آزمونی تموم نکردی.')+'<button id="erase">پاک کردن تاریخچه</button>';
 $('erase').onclick=async()=>{if(await ask26('خلاصهٔ کارنامه‌های محلی پاک شود؟')){H=[];write('past',H);$('pop').close()}};$('pop').showModal()
};
const returnURL='https://arshakho.github.io/quizzes/studio/';
const pk='studio.google.pkce.v1';
function saveSession(x){
 if(!x.access_token||!x.refresh_token||!x.user?.id||!x.user.email_confirmed_at)throw Error('unconfirmed');
 if(leaving)return;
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
let manualTicket='',mailCode='';
function beginManual(ticket,phone){
 manualTicket=ticket;clearTimeout(capTimer);
 $('mount').hidden=true;$('register').hidden=false;$('manualFields').hidden=false;$('manualBack').hidden=false;
 $('manualMail').required=true;$('mobile').value=phone;$('mobile').readOnly=true;
 $('manualBack').onclick=()=>location.replace(location.pathname);$('manualMail').focus()
}
async function bootLogin(){
 const query=new URLSearchParams(location.search),hash=new URLSearchParams(location.hash.slice(1));
 if(/^[a-f0-9]{64}$/.test(hash.get('confirmMail')||'')){
 mailCode=hash.get('confirmMail');history.replaceState(null,'',location.pathname);
 $('manualHint').textContent='برای تأیید جیمیل، با شماره یا نام کاربری و رمز شخصی حساب دستی وارد شو.';}
 const code=query.get('code'),failed=query.has('error')||hash.has('error');
 if(code||failed||hash.has('access_token'))history.replaceState(null,'',location.pathname);
 if(token7&&user&&!code){await openMember();return}
 const note=$('googleNote'),btn=$('google');
 let msg=failed?'ورود کامل نشد. دوباره امتحان کن.':'';
 if(!msg)msg=sessionStorage.getItem('academyNotice')||'';sessionStorage.removeItem('academyNotice');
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
 await checkProvider(msg)
}
async function checkProvider(msg=''){
 const note=$('googleNote'),btn=$('google'),ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),18000)
 btn.disabled=true;note.textContent='بررسی سرویس ورود…'
 
 try{
 const r=await fetch(server+'/auth/v1/settings',{headers:{apikey},credentials:'omit',cache:'no-store',signal:ctrl.signal})
 if(!r.ok)throw Error('HTTP '+r.status)
 const data=await r.json()
 if(data.external?.google===true){
 btn.disabled=false;btn.onclick=startGoogle;note.textContent=msg||''
 
 }else{note.textContent='ورود با گوگل در تنظیمات فعال نیست.';}
 }catch(e){let reason=netReason(e);note.textContent=msg||'بررسی ورود انجام نشد. '+reason;}
 finally{clearTimeout(timeout)}
}
function netReason(e){
 if(navigator.onLine===false)return 'مرورگر آفلاین است'
 if(e.name==='AbortError'||e.name==='TimeoutError')return 'پایان مهلت اتصال'
 if(/^HTTP [0-9]{3}$/.test(e.message))return e.message
 if(e.name==='SyntaxError')return 'پاسخ نامعتبر'
 return ({display:'خطای نمایش تصویر',format:'پاسخ نامعتبر',limit:'محدودیت درخواست',origin:'HTTP 403',unavailable:'سرویس موقتاً در دسترس نیست'})[e.message]||'پاسخ قابل خواندن نرسید'
}
const latin=s=>s.replace(/[۰-۹٠-٩]/g,d=>String(d.charCodeAt(0)&15));
function normalize(s){
 const t=latin(s.trim()).replace(/[\s()-]/g,'').replace(/^(?:\+98|0098|98)9/,'09');
 return /^09\d{9}$/.test(t)?t:s.trim().toLowerCase()
}
function serviceScreen(){
 const d=$('serviceDialog');
 if(leaving||d.open)return;
 d.oncancel=e=>e.preventDefault();
 $('serviceRetry').onclick=()=>location.reload();
 $('serviceExit').onclick=()=>endSession();
 d.showModal()
}
function checkService(data){
 if(data?.message==='maintenance'){serviceScreen();throw Error('maintenance')}
}
const signupErrors={
 handle_taken:['handle','این نام کاربری قبلاً ثبت شده. یک نام دیگه انتخاب کن.'],
 mobile_taken:['mobile','این شماره همراه قبلاً ثبت شده. شماره رو بررسی کن یا وارد حسابت شو.'],
 mail_taken:['manualMail','این جیمیل برای ثبت‌نام در دسترس نیست. آدرس رو بررسی کن.'],
 taken:['','نام کاربری یا اطلاعات تماس قبلاً ثبت شده. لطفاً بررسی کن.'],
 weak:['pw1','رمز قوی‌تری انتخاب کن.'],
 input:['','مشخصات واردشده رو بررسی کن.'],
 wait:['','۴۵ ثانیه صبر کن و دوباره تلاش کن.'],
 creation:['','ساخت حساب انجام نشد. کمی بعد دوباره تلاش کن.'],
 expired:['','دعوت لغو شده یا مهلتش تموم شده. به صفحهٔ ورود برگرد.'],
 invite:['mobile','برای این شماره دعوت فعاله. خارج شو و در کادر ورود با رمز، شماره و رمز موقتت رو بنویس.'],
 limit:['','تعداد تلاش‌ها زیاده. ده دقیقه دیگه دوباره امتحان کن.']
};
function clearRegError(){
 $('regAlert').hidden=true;$('regAlert').textContent='';
 const old=$('memberForm').querySelector('[aria-invalid="true"]');
 if(old){old.removeAttribute('aria-invalid');old.removeAttribute('aria-describedby')}
 $('regInline')?.remove()
}
function regError(id,message){
 clearRegError();$('regMsg').textContent='';
 const banner=$('regAlert');banner.textContent=message;banner.hidden=false;
 const field=id&&$(id);
 if(field){
  const line=document.createElement('strong');line.className='fieldError';line.id='regInline';line.textContent=message;
  field.closest('label').after(line);
  field.setAttribute('aria-invalid','true');field.setAttribute('aria-describedby','regInline')
 }
 const target=field&&!field.readOnly?field:banner;
 target.focus({preventScroll:true});target.scrollIntoView({block:'center',behavior:'instant'})
}
function regFailure(reason){
 regError(...(signupErrors[reason]||['','ثبت‌نام کامل نشد. اتصال رو بررسی کن و دوباره تلاش کن.']))
}
$('memberForm').noValidate=true;
$('memberForm').addEventListener('input',e=>{if(e.target.getAttribute('aria-invalid')==='true'||!$('regInline'))clearRegError()});

async function account(p,retry=true){
 const r=await fetch(server+'/rest/v1/rpc/studio_account',{method:'POST',headers:{apikey,Authorization:'Bearer '+token7,'Content-Type':'application/json'},body:JSON.stringify({p}),signal:AbortSignal.timeout(15000)});
 if(r.status===401&&retry&&await renew())return account(p,false);
 if(!r.ok){const data=await r.json().catch(()=>({}));checkService(data);throw Error(data.message==='blocked'?'blocked':'session')}
 return r.json()
}
async function founderStep(setup){
 const modal=document.createElement('dialog');
 modal.lang='fa';modal.dir='rtl';modal.setAttribute('aria-labelledby','mfaTitle');
 modal.style.cssText='max-height:92dvh;overflow:auto;max-width:94vw;line-height:1.85';
 modal.innerHTML='<small>امنیت حساب فاندر</small><h2 id="mfaTitle"></h2><p id="mfaHelp"></p><form><div id="mfaArea"></div><p role="status" aria-live="polite"></p><div class="flex" style="flex-wrap:wrap;gap:8px"><button class="primary" type="submit"></button><button type="button" id="mfaExit"></button></div></form>';
 document.body.append(modal);
 const find=s=>modal.querySelector(s),form=find('form'),area=find('#mfaArea'),send=find('[type=submit]'),quit=find('#mfaExit'),note=find('[role=status]');
 let current='',busy=false;
 find('h2').textContent=setup?'ورود دومرحله‌ای را فعال کن':'تأیید ورود فاندر';
 find('#mfaHelp').textContent=setup?'قبل از شروع، برنامهٔ Authenticator را آماده کن و مطمئن شو به داشبورد Supabase برای بازیابی دسترسی داری. بعد از تأیید اولین کد، برای ورود جدید به برنامه نیاز داری. کدهای پشتیبان گوگل برای این مرحله کار نمی‌کنند.':'کد فعلی حساب Arsha Academy را از برنامهٔ رمزساز وارد کن. اگر به گوشی دسترسی نداری، از مالک پروژه بخواه در بخش Authentication داشبورد Supabase، عامل دوم حساب را پس از احراز هویت بازنشانی کند.';
 quit.textContent=setup?'فعلاً رد می‌کنم':'خروج';
 send.textContent=setup?'ساخت کد QR':'دریافت اطلاعات ورود';
 modal.oncancel=e=>e.preventDefault();modal.showModal();
 const call=async(path,body,again=true)=>{
 const r=await fetch(server+'/auth/v1/'+path,{method:body?'POST':'GET',headers:{apikey,Authorization:'Bearer '+token7,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(16000)});
 if(r.status===401&&again&&await renew())return call(path,body,false);
 if(!r.ok)throw Error(r.status===429?'limit':'request');
 return r.json()
 };
 function promptCode(){
 area.insertAdjacentHTML('beforeend','<label>کد شش‌رقمی<input required dir="ltr" inputmode="numeric" autocomplete="one-time-code" maxlength="6" style="text-align:center;letter-spacing:.35em;font-size:20px"></label>');
 send.textContent=setup?'تأیید و فعال‌سازی':'تأیید و ورود';find('input').focus();
 }
 async function init(){
 const me=await call('user');
 if(me.id!==user)throw Error('identity');
 const factors=(me.factors||[]).filter(x=>x.status==='verified'&&x.factor_type==='totp');
 if(factors.length){
 if(setup){location.reload();return}
 area.replaceChildren();current=factors[0].id;
 if(factors.length>1){
 const sel=document.createElement('select');sel.setAttribute('aria-label','انتخاب دستگاه');
 factors.forEach((x,i)=>sel.add(new Option(x.friendly_name||'دستگاه '+(i+1),x.id)));
 sel.onchange=()=>current=sel.value;area.append(sel);
 }
 }else{
 if(!setup)throw Error('missing');
 const x=await call('factors',{factor_type:'totp',issuer:'Arsha Academy',friendly_name:'Arsha Academy '+Date.now().toString().slice(-6)});
 const svg=x.totp?.qr_code;
 if(!x.id||!svg||!x.totp.secret)throw Error('setup');
 area.innerHTML='<p>در برنامهٔ رمزساز روی + بزن و این تصویر را اسکن کن. تصویر و کلید را برای کسی نفرست.</p><img alt="کد راه‌اندازی" style="display:block;width:210px;max-width:100%;background:white;margin:auto;padding:10px"><details><summary>روی همین گوشی هستم، کلید دستی را نشان بده</summary><code dir="ltr" style="overflow-wrap:anywhere"></code></details>';
 find('img').src=svg.startsWith('data:image/svg+xml')?svg:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
 find('code').textContent=x.totp.secret;current=x.id;
 quit.textContent='فعلاً فعال نکن';
 }
 promptCode();
 }
 return new Promise(resolve=>{
 function close(){modal.close();modal.remove();area.replaceChildren()}
 quit.onclick=()=>{if(busy)return;close();if(setup)resolve(true);else{$('logout').click();resolve(false)}};
 form.onsubmit=async e=>{
 e.preventDefault();if(busy)return;busy=true;send.disabled=quit.disabled=true;note.textContent='در حال بررسی…';
 let verified=false;
 try{
 if(!current){await init();note.textContent='';return}
 const input=find('input'),code=input.value.replace(/[۰-۹٠-٩]/g,c=>String(c.charCodeAt(0)%16));
 if(!/^\d{6}$/.test(code)){note.textContent='کد باید شش رقم باشد.';return}
 const path='factors/'+encodeURIComponent(current);
 const challenge=await call(path+'/challenge',{});
 if(!challenge.id)throw Error('challenge');
 const result=await call(path+'/verify',{challenge_id:challenge.id,code});
 verified=true;
 if(result.user?.id!==user||!result.access_token||!result.refresh_token)throw Error('session');
 if(leaving)return;
 sessionStorage.setItem('refresh7',result.refresh_token);sessionStorage.setItem('token7',token7=result.access_token);
 close();resolve(false);location.reload()
 }catch(err){
 if(verified){close();resolve(false);$('logout').click();return}
 note.textContent=err.message==='limit'?'تعداد درخواست‌ها زیاد است. کمی صبر کن.':current?'تأیید نشد. اتصال و ساعت خودکار گوشی را بررسی کن و با کد جدید امتحان کن.':'ارتباط با سرویس تأیید برقرار نشد. دوباره تلاش کن.';
 if(find('input')){find('input').value='';find('input').focus()}
 }finally{busy=false;send.disabled=quit.disabled=false}
 };
 if(!setup)form.requestSubmit()
 });
}

async function openMember(){
 $('logout').hidden=false;
 try{
 if(mailCode){
 const code=mailCode;mailCode='';
 try{const check=await account({op:'confirm_manual',code});await notice26(check.ok?'جیمیل تأیید شد.':'لینک منقضی شده یا به این حساب تعلق نداره.')}catch{await notice26('تأیید انجام نشد. لینک رو دوباره با حساب درست باز کن.')}
 }
 const m=await account({op:'me'});
 if(m.step==='expired'){await endSession('idle');return}
 if(m.step==='mail_required'){$('mount').hidden=true;$('mailRequired').hidden=false;$('leaveRequired').onclick=()=>$('logout').click();return}
 if(m.step==='verify'||m.step==='setup'){if(!await founderStep(m.step==='setup'))return}
 $('mount').hidden=true;
 if(!m.ready){
 $('register').hidden=false;
 $('handle').value=m.handle||'';$('alias').value=m.alias||'';$('mobile').value=m.mobile||'';return
 }
 $('register').hidden=true;$('admin').hidden=!m.admin;$('who').value=m.alias;
 const info=await account({op:'privacy'});
 if(info.step==='expired'){await endSession('idle');return}
 if(info.founder)watchFounder();
 await unlockLocal(info);
 if(!leaving){enter();await window.openAcademy(m)}
 }catch(err){
 if(err.message==='maintenance')return;
 $('mount').hidden=false;$('publicHome').hidden=false;
 $('googleNote').textContent=err.message==='blocked'?'دسترسی این حساب محدود شده. به فاندر پیام بده.':'بررسی حساب انجام نشد. صفحه رو دوباره بارگذاری کن یا از حساب خارج شو.';
 $('passLogin').hidden=true
 }
}
$('memberForm').onsubmit=async e=>{
 e.preventDefault();
 const handle=$('handle').value.toLowerCase(),alias=$('alias').value.trim(),mobile=normalize($('mobile').value),password=$('pw1').value;
 const msg=$('regMsg');clearRegError();
 const mail=$('manualMail').value.trim().toLowerCase();
 if(manualTicket&&(!/^[a-z0-9][a-z0-9.]{0,62}[a-z0-9]@gmail\.com$/.test(mail)||mail.includes('..')))return regError('manualMail','یک آدرس معتبر با پسوند ‎@gmail.com وارد کن.');
 if(!/^[a-z][a-z0-9_]{2,23}$/.test(handle))return regError('handle','نام کاربری باید ۳ تا ۲۴ کاراکتر باشه، با حرف انگلیسی شروع بشه و فقط حرف انگلیسی، عدد یا زیرخط داشته باشه.');
 if(alias.length<2||alias.length>40)return regError('alias','نام مستعار باید بین ۲ تا ۴۰ کاراکتر باشه.');
 if(!/^09\d{9}$/.test(mobile))return regError('mobile','شماره همراه ۱۱ رقمی رو با ۰۹ وارد کن.');
 if(password.trim().length<10||new TextEncoder().encode(password).length>72)return regError('pw1','رمز باید حداقل ۱۰ کاراکتر و حداکثر ۷۲ بایت باشه.');
 if(password!==$('pw2').value)return regError('pw2','تکرار رمز با رمز عبور جدید یکی نیست.');
 $('saveMember').disabled=true;$('saveMember').textContent='در حال ثبت…';
 try{
 if(manualTicket){
  let x;try{x=await gate({op:'manual',ticket:manualTicket,mail,handle,alias,password})}
  catch(err){return regFailure(err.message)}
  manualTicket='';$('memberForm').reset();
  if(x.access_token){saveSession(x);return}
  sessionStorage.setItem('academyNotice','حساب ساخته شد. با شماره و رمز جدید وارد شو.');location.replace(location.pathname);return
 }
 const a=await account({op:'reserve',handle,alias,mobile});
 if(!a.ok)return regFailure(a.error);
 const r=await fetch(server+'/auth/v1/user',{method:'PUT',headers:{apikey,Authorization:'Bearer '+token7,'Content-Type':'application/json'},body:JSON.stringify({password}),signal:AbortSignal.timeout(20000)});
 if(!r.ok){const fail=await r.json();if((fail.error_code||fail.code)!=='same_password')return regError('pw1','رمز ذخیره نشد. یک رمز قوی‌تر انتخاب کن و دوباره تلاش کن.')}
 await account({op:'finish',handle,mobile});
 $('memberForm').reset();await openMember()
 }catch{regFailure('network')}
 finally{$('saveMember').disabled=false;$('saveMember').textContent='تکمیل ثبت‌نام'}
};
async function gate(body){
 const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),18000)
 try{
 const r=await fetch(server+'/functions/v1/studio-login',{method:'POST',credentials:'omit',headers:{apikey,'Content-Type':'application/json'},body:JSON.stringify(body),cache:'no-store',signal:ctrl.signal})
 if(r.status===429)throw Error('limit')
 if(r.status>=500)throw Error('unavailable')
 if(r.status===403)throw Error('origin')
 let x;try{x=await r.json()}catch{throw Error('format')}
 if(!r.ok)throw Error(x.error||'server')
 return x
 }finally{clearTimeout(timeout)}
}
let cid='',authBusy=false,capTimer,capAttempted=false
const errors={captcha:'کد نادرست یا منقضی شده. تصویر جدید رو وارد کن.',limit:'درخواست‌های زیادی ثبت شده. ده دقیقه بعد امتحان کن.',invalid:'شناسه یا رمز درست نیست. اگر دعوت شدی شماره و رمز موقت رو بررسی کن.',origin:'درخواست مجاز نیست. صفحه را از نشانی اصلی arshakho.github.io باز کن.',unavailable:'سرویس ورود موقتاً پاسخ نداد. دوباره تلاش کن.',format:'تصویر معتبر دریافت نشد. تصویر جدید بگیر.',display:'مرورگر نتوانست تصویر را نمایش دهد. تصویر جدید بگیر.',network:'اتصال به سرویس ورود برقرار نشد. اینترنت را بررسی کن و تصویر جدید بگیر.'}
function captchaPNG(src){
 // Convert the login service's fixed-size, bottom-up 24-bit BMP to PNG for webviews.
 let raw=atob(src.split(',')[1])
 if(raw.length!==39990||raw.slice(0,2)!=='BM')throw Error('format')
 let canvas=document.createElement('canvas');canvas.width=208;canvas.height=64
 let ctx=canvas.getContext('2d'),im=ctx.createImageData(208,64)
 for(let y=0;y<64;y++)for(let x=0;x<208;x++){
 let i=54+((63-y)*208+x)*3,j=(y*208+x)*4
 im.data[j]=raw.charCodeAt(i+2);im.data[j+1]=raw.charCodeAt(i+1);im.data[j+2]=raw.charCodeAt(i);im.data[j+3]=255
 }
 ctx.putImageData(im,0,0);return canvas.toDataURL('image/png')
}
function showCaptcha(src){
 const img=$('challenge')
 return new Promise((ok,no)=>{
 let timer=setTimeout(()=>finish(false),4000)
 function finish(valid){clearTimeout(timer);img.onload=img.onerror=null;if(valid&&img.naturalWidth&&img.naturalHeight)ok();else no(Error('display'))}
 img.onload=()=>finish(true);img.onerror=()=>finish(false);img.src=src
 })
}
async function newCaptcha(keep=false){
 if(authBusy||token7)return
 capAttempted=authBusy=true;clearTimeout(capTimer)
 const img=$('challenge'),note=$('loginMsg')
 $('passBtn').disabled=$('reloadCode').disabled=true;img.hidden=true;$('digits').value='';cid=''
 const prior=keep?note.textContent:''
 note.classList.toggle('loginError',!!prior)
 note.textContent=prior||'در حال دریافت تصویر…'
 img.setAttribute('aria-busy','true')
 try{
 let x,created
 for(let attempt=0;attempt<2;attempt++){
 created=Date.now()
 try{x=await gate({op:'captcha'});break}
 catch(e){if(attempt||['origin','limit','format','server'].includes(e.message)||navigator.onLine===false)throw e
 note.textContent='اتصال برقرار نشد. یک بار دیگر تلاش می‌کنیم…';await new Promise(r=>setTimeout(r,1100))}
 }
 if(!x?.cid||typeof x.image!=='string'||!x.image.startsWith('data:image/bmp;base64,'))throw Error('format')
 try{await showCaptcha(x.image)}catch{try{await showCaptcha(captchaPNG(x.image))}catch{throw Error('display')}}
 cid=x.cid;img.hidden=false;$('passBtn').disabled=false;note.textContent=prior
 capTimer=setTimeout(()=>{if(authBusy||token7||cid!==x.cid)return;cid='';img.hidden=true;$('passBtn').disabled=true;note.textContent='مهلت این تصویر تمام شد. «تصویر جدید» را بزن.'},Math.max(1,created+180000-Date.now()))
 }catch(e){note.textContent=errors[e.message]||errors.network}
 finally{img.removeAttribute('aria-busy');$('reloadCode').disabled=false;authBusy=false}
}
window.addEventListener('online',()=>{if(!cid&&!token7&&!authBusy&&$('loginMsg').textContent===errors.network)newCaptcha()})
$('reloadCode').onclick=()=>newCaptcha();
const pass27=$('pass'),eye27=$('eye27')||document.createElement('button')
 function mask27(show){pass27.type=show?'text':'password';eye27.textContent=show?'پنهان کردن':'نمایش رمز';eye27.setAttribute('aria-pressed',String(show))}
 eye27.onclick=()=>mask27(pass27.type==='password')
 ;($('help27')||document.createElement('button')).onclick=()=>notice26('اگر با گوگل ثبت‌نام کردی، با همان حساب وارد شو. برای حسابی که فاندر ساخته، از فاندر رمز موقت جدید بخواه. رمزت را برای کسی نفرست.')
 $('passLogin').onsubmit=async e=>{
 mask27(false)
 e.preventDefault();if(!cid||authBusy)return;
 $('loginMsg').classList.remove('loginError');const code=latin($('digits').value);
 if(!/^\d{6}$/.test(code)){$('loginMsg').classList.add('loginError');$('digits').focus();$('loginMsg').textContent='شش رقم تصویر رو وارد کن.';return}
 $('passBtn').disabled=$('reloadCode').disabled=authBusy=true;$('loginMsg').textContent='در حال ورود…';
 try{
 const x=await gate({op:'login',cid,code,ident:normalize($('ident').value),password:$('pass').value});
 const phone=normalize($('ident').value);$('passLogin').reset();if(x.invite){beginManual(x.ticket,phone);return}saveSession(x)
 }catch(e){$('loginMsg').textContent=errors[e.message]||'ورود انجام نشد. دوباره تلاش کن.';$('loginMsg').classList.add('loginError');authBusy=false;await newCaptcha(true)}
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
 if(a.manual_id){
 add('p',a.verified?'جیمیل تأیید شده':a.requested?'در انتظار تأیید جیمیل':'جیمیل ثبت شده، تأیید نشده');
 if(!a.verified){
 const make=(label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=async()=>{b.disabled=true;try{await fn()}catch{$('dirMsg').textContent='انجام نشد. دوباره تلاش کن.'}finally{b.disabled=false}};row.append(b);return b};
 const tools=document.createElement('div');
 make(a.requested?'لینک تازه':'درخواست تأیید',async()=>{
 if(!await ask26('با تأیید، ورود بعدی این کاربر تا تأیید جیمیل یا لغو درخواست محدود می‌شه. باید ایمیل رو خودت ارسال کنی. ادامه می‌دی؟'))return;
 const out=await account({op:'require_mail',target:a.manual_id});
 const link=returnURL+'#confirmMail='+out.code;
 const mail=document.createElement('a');mail.textContent='باز کردن پیش‌نویس در Gmail';mail.target='_blank';mail.rel='noopener noreferrer';
 mail.href='https://mail.google.com/mail/?'+new URLSearchParams({view:'cm',fs:'1',to:a.email,su:'تأیید جیمیل آکادمی آرشا',body:'برای تأیید جیمیل حساب خودت، این لینک را باز کن و با شماره و رمز شخصی وارد شو. اعتبار لینک ۲۴ ساعت است. اگر این حساب برای تو نیست لینک را باز نکن.\n'+link});
 const copy=document.createElement('button');copy.type='button';copy.textContent='کپی لینک';copy.onclick=async()=>{try{await navigator.clipboard.writeText(link);copy.textContent='کپی شد'}catch{await input26('لینک خصوصی',link)}};
 tools.replaceChildren('لینک ۲۴ ساعته آماده است. هنوز ایمیلی ارسال نشده. ',mail,copy);cancel.hidden=false;
 });
 const cancel=make('لغو درخواست',async()=>{await account({op:'cancel_mail',target:a.manual_id});await directory(offsetUsers)});cancel.hidden=!a.requested;
 row.append(tools)
 }
 }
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
bootLogin().then(()=>{if(!token7&&!capAttempted&&!authBusy)newCaptcha()});


let schoolInfo
async function plus(op,data={},retry=true){
 let r=await fetch(server+'/rest/v1/rpc/'+(op==='study30'?'arsha_study30':op==='audit'?'arsha_audit':['backup','restore','copies'].includes(op)?'studio_settings_copy':'studio_plus'),{method:'POST',headers:{apikey,Authorization:'Bearer '+token7,'Content-Type':'application/json'},body:JSON.stringify({p:{op,...data}}),signal:AbortSignal.timeout(20000)})
 if(r.status===401&&retry){refreshing??=renew().finally(()=>refreshing=null);if(await refreshing)return plus(op,data,false)}
 let x=await r.json();if(!r.ok)checkService(x);if(!r.ok)throw Error(({conflict:'جلسه در جای دیگری تغییر کرده. دفتر را دوباره باز کن.',active:'در زمان آزمون فعال نمی‌توان تعمیرات را شروع کرد.',maintenance:'سامانه در حال تعمیر است.',blocked:'دسترسی حساب محدود شده است.',invalid:'اطلاعات واردشده را بررسی کن.',forbidden:'دسترسی مجاز نیست.'})[x.message]||'درخواست انجام نشد. دوباره تلاش کن.');return x
}
const scheme28=matchMedia('(prefers-color-scheme: dark)')
const appearance28=document.createElement('dialog')
appearance28.id='appearance28'
appearance28.setAttribute('aria-labelledby','displayTitle28')
appearance28.innerHTML=`<form method="dialog"><div class="between"><h2 id="displayTitle28">تنظیمات نمایش</h2><button aria-label="بستن" value="close">×</button></div>
<fieldset><legend>رنگ صفحه</legend><div>
<label><input type="radio" name="palette" value="light">روشن</label><label><input type="radio" name="palette" value="night">تاریک</label><label><input type="radio" name="palette" value="system">دستگاه</label>
</div></fieldset>
<fieldset><legend>اندازهٔ نوشته‌ها</legend><div>
<label><input type="radio" name="size" value="base">معمولی</label><label><input type="radio" name="size" value="lg">بزرگ</label><label><input type="radio" name="size" value="xl">بزرگ‌تر</label>
</div></fieldset>
<fieldset><legend>فاصلهٔ خطوط سؤال</legend><div>
<label><input type="radio" name="spacing" value="compact">فشرده</label><label><input type="radio" name="spacing" value="normal">معمولی</label><label><input type="radio" name="spacing" value="wide">باز</label>
</div></fieldset><p>نمونهٔ سؤال<br>اولین مرحلهٔ حل مسئله چیست؟</p>
<button class="action" value="close">انجام شد</button></form>`
document.body.append(appearance28)
const theme=()=>{
 const pref=localStorage.getItem('arshaTheme')||'night'
 const dark=pref==='night'||(pref==='system'&&scheme28.matches)
 const root=document.documentElement
 const size=localStorage.getItem('arshaSize28')||'base'
 root.dataset.type28=size
 root.dataset.spacing31=localStorage.getItem('arshaSpacing31')||'normal'
 root.classList.toggle('night',dark)
 document.querySelector('meta[name="theme-color"]')?.setAttribute('content',dark?'#040817':'#edf5ff')
 document.getElementById('auditHost')?.classList.toggle('auditNight',dark)
 const toggle=$('themeSwitch')
 toggle.setAttribute('aria-haspopup','dialog')
 toggle.setAttribute('aria-label','تنظیمات نمایش، رنگ، اندازه و فاصلهٔ خطوط')
 toggle.textContent=(dark?'☾':'☀')+' نمایش'
 toggle.title='تنظیم رنگ و اندازهٔ متن'
 for(const r of appearance28.querySelectorAll('input'))r.checked=r.value===(r.name==='palette'?pref:r.name==='spacing'?root.dataset.spacing31:size)
}
theme()
scheme28.addEventListener('change',theme)
window.addEventListener('storage',e=>{if(['arshaTheme','arshaSize28','arshaSpacing31',null].includes(e.key))theme()})
appearance28.onchange=e=>{const el=e.target;localStorage.setItem(el.name==='palette'?'arshaTheme':el.name==='spacing'?'arshaSpacing31':'arshaSize28',el.value);theme()}
$('themeSwitch').onclick=()=>{theme();appearance28.showModal()}
function placeSwitch28(){
 const toggle=$('themeSwitch')
 if($('academy').hidden)$('publicHome').firstElementChild.append(toggle)
 else $('brandBar').insertBefore(toggle,$('today'))
}
placeSwitch28()
new MutationObserver(placeSwitch28).observe($('academy'),{attributes:true,attributeFilter:['hidden']})
function timeRing28(el,ms,total){
 const ratio=total>0?Math.max(0,Math.min(1,ms/total)):1
 el.style.setProperty('--sweep28',(ratio*360)+'deg')
 el.dataset.urgency=total>0&&ms<60000?'end':total>=300000&&ms<=300000?'soon':'normal'
}
function course28(){
 const key=$('course').value
 const badge=$('courseBadge28')
 if(!badge)return
 badge.dataset.subject=key
 const paths28={paye:'M3 5h18v12H3zM8 21h8M12 17v4',takhasosi:'M9 3h6v6H9zM3 16h6v5H3zM15 16h6v5h-6zM12 9v4M6 16v-3h12v3',tolid:'M3 4h18v16H3zM10 8l6 4-6 4z',tejarat:'M4 8h16l1 13H3zM8 10V6a4 4 0 0 1 8 0v4',tosee:'M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16'}
 badge.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="'+(paths28[key]||paths28.paye)+'"/></svg>'
}
course28()
// Exam controls operate on the current page only.
function examTools28(host){
 const node=document.createElement('div')
 node.className='study28'
 node.innerHTML='<span class="elapsed28"></span><button type="button" class="focus28">تمرکز</button><details><summary>میانبرها</summary><small>۱ تا ۴ انتخاب گزینه · پیکان چپ بعدی · پیکان راست قبلی · ستاره نشان‌گذاری</small></details>'
 host.append(node)
 const focus=node.querySelector('button')
 const refresh=()=>{focus.textContent=document.documentElement.classList.contains('reading28')?'خروج از تمرکز':'تمرکز';focus.setAttribute('aria-pressed',String(document.documentElement.classList.contains('reading28')))}
 focus.onclick=async()=>{
  if(document.documentElement.classList.contains('reading28')){endFocus28();return}
  document.documentElement.classList.add('reading28')
  refresh()
  if(document.fullscreenEnabled&&!document.fullscreenElement)try{await document.documentElement.requestFullscreen()}catch{}
 }
 refresh()
}
function endFocus28(){
 const root=document.documentElement
 if(!root.classList.contains('reading28'))return
 root.classList.remove('reading28')
 if(document.fullscreenElement===root)document.exitFullscreen().catch(()=>{})
 document.querySelectorAll('.focus28').forEach(b=>{b.textContent='تمرکز';b.setAttribute('aria-pressed','false')})
}
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)endFocus28()})
document.addEventListener('keydown',ev=>{
 if(ev.defaultPrevented||ev.repeat||ev.isComposing||ev.altKey||ev.ctrlKey||ev.metaKey||document.querySelector('dialog[open]')||ev.target.closest?.('input,select,textarea,[contenteditable],summary')||$('academy').hidden||$('side').classList.contains('open'))return
 if(ev.key==='Escape'){endFocus28();return}
 const practice=!$('play').hidden,live=!!$('track22')&&!$('schoolBox').hidden
 if(!practice&&!live)return
 const key=ev.key.replace(/[۰-۹٠-٩]/g,c=>String(c.charCodeAt(0)&15))
 let el
 if(/^[1-4]$/.test(key))el=practice?$('sheet').querySelectorAll('.answers button')[Number(key)-1]:$('a'+key)
 if(key==='ArrowRight')el=$(practice?'prev':'prevQ')
 if(key==='ArrowLeft'&&(!practice||view.indexOf(S.i)+1<view.length))el=$(practice?'next':'nextQ')
 if(key==='*')el=$(practice?'flag':'mark22')
 if(el&&!el.disabled&&el.getClientRects().length){ev.preventDefault();el.click()}
})
function elapsed28(node,start){
 if(!node)return
 const sec=Math.floor((performance.now()-start)/1000)
 node.textContent='این بازدید · '+fa(Math.floor(sec/60))+':'+fa(sec%60).padStart(2,'۰')
 node.title='زمان سپری‌شده از آخرین بار نمایش این سؤال'
}
let spentFrom=0
async function fileIssue(info){
 let body=await input26('اشتباه سؤال یا دلیل اعتراض را بنویس. حداکثر ۵۰۰ حرف')
 if(body==null)return
 try{await plus('report',{...info,body});toast22('گزارش سؤال برای بررسی ثبت شد.')}catch(e){notice26(e.message)}
}
async function schoolRPC(p,retry=true){
 let res=await fetch(server+'/rest/v1/rpc/school_studio',{method:'POST',headers:{apikey,Authorization:'Bearer '+token7,'Content-Type':'application/json'},body:JSON.stringify({p:{...p,media25:true}}),signal:AbortSignal.timeout(25000)})
 if(res.status===401&&retry){refreshing??=renew().finally(()=>refreshing=null);if(await refreshing)return schoolRPC(p,false)}
 let x=await res.json();if(!res.ok)checkService(x);
 if(!res.ok)throw Error(({blocked:'دسترسی این حساب محدود است.',maintenance:'سامانه در حال تعمیر است.',delay:'زمان انتشار کلید نرسیده.',device:'آزمون در نشست دیگری باز است. پس از خروج از آن، ۹۰ ثانیه صبر کن.',taken:'این شماره حساب یا دعوت فعال دارد.',forbidden:'دسترسی لازم را نداری.',slow:'دو ثانیه بین پیام‌ها فاصله بگذار.',google:'برای مدیریت با گوگل وارد شو.',locked:'زمان ورود یا پاسخ‌گویی مجاز نیست.',invalid:'اطلاعات و زمان شروع را بررسی کن.',rate:'کمی صبر کن و دوباره تلاش کن.',room:'کلاس و دسترسی را بررسی کن.'})[x.message]||'درخواست انجام نشد. دسترسی یا اتصال را بررسی کن.')
 return x
}
async function initSchool(){schoolInfo=await schoolRPC({op:'me'})}
;(()=>{
const box=$('schoolBox'),v=$('schoolView'),nav=$('schoolNav'),msg=t=>{ $('schoolMsg').textContent=t;if(t)toast22(t,/خطا|نشد|نیست|نداری|نامعتبر|بررسی کن/.test(t)?'warn22':'ok')},roles={founder:'فاندر',manager:'مدیر مدرسه',teacher:'معلم',student:'دانش‌آموز',member:'عضو'}
let room='',timer,ver=0,teacher,admin,founder,student
const rpc=(op,p={})=>schoolRPC({op,room,...p}),safe=fn=>async ev=>{let b=ev?.currentTarget;if(b?.tagName==='BUTTON')b.disabled=true;msg('');try{await fn(ev)}catch(e){msg(e.message);window.scrollTo(0,0)}finally{if(b)b.disabled=false}},click=(id,fn)=>$(id).onclick=safe(fn),button=(id,t,primary=false)=>`<button id="${id}" class="${primary?'action':''}">${esc(t)}</button>`,opt=(id,t)=>`<option value="${esc(id).replaceAll('"','&quot;')}">${esc(t)}</option>`,value=id=>$(id).value.trim(),date=t=>new Date(t).toLocaleString('fa-IR',{weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit',timeZone:'Asia/Tehran',hourCycle:'h23'}),roomName=s=>s.split(':')[0]+' · '+courses[s.split(':')[1]]
function reset(html=''){if(monitor&&html)endFocus28();document.querySelector('dialog.map27[open]')?.close();monitor=null;clearInterval(timer);v.innerHTML=html.startsWith('در حال')?'<div class="sk22" role="status" aria-label="در حال دریافت اطلاعات"><i></i><i></i><i></i></div>':html;msg('');window.scrollTo(0,0);return ++ver}
const paths={home:'M3 10L12 3 21 10V21H15V14H9V21H3Z',users:'M15 21V18Q15 14 9 14T3 18V21M13 7A4 4 0 1 1 5 7A4 4 0 1 1 13 7M17 4Q23 7 17 10M18 14Q22 15 21 21',book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',exam:'M9 5H5V22H20V5H16M9 3H16V7H9ZM9 12H16M9 17H14',live:'M2 12H7L10 4 14 20 17 12H22',chart:'M4 20V10M10 20V4M16 20V14M22 20V7',chat:'M4 17L3 22 10 19H17Q22 19 22 14V8Q22 3 17 3H7Q2 3 2 8V13Q2 16 4 17M7 9H17M7 13H13',send:'M2 10L22 2 16 22 10 16 18 7 7 13Z',add:'M12 4V20M4 12H20',reset:'M4 10A8.5 8.5 0 1 1 5 17M4 4V10H10',menu:'M3 5H21M3 12H21M3 19H21',teacher:'M1 9L12 3 23 9 12 15ZM5 12V18Q12 23 19 18V12M22 10V17',star:'M6 3H18V22L12 17 6 22Z',arrow:'M20 12H4M10 6L4 12 10 18'}
const icon=k=>'<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
const art=`<svg viewBox="0 0 400 220" fill="none"><defs><linearGradient id="top" x2="1" y2="1"><stop stop-color="#9bf5e2"/><stop offset="1" stop-color="#21bca5"/></linearGradient><linearGradient id="side"><stop stop-color="#224679"/><stop offset="1" stop-color="#132640"/></linearGradient><g id="book"><path d="M92 123L192 90 291 125V149L188 186 92 149Q80 136 92 123" fill="currentColor"/><path d="M188 163L286 129V145L188 180 94 145Q87 137 94 129" fill="#ecf8fb"/><path d="M188 163V180L94 145Q87 137 94 129" fill="#accbda"/><path d="M92 124L192 90 291 125 188 164Z" fill="currentColor"/><path d="M198 165L275 138M198 172L275 145" stroke="#90b5c9"/></g></defs>
<g stroke="#86eddb" opacity=".23"><ellipse cx="198" cy="114" rx="188" ry="70" transform="rotate(-16 198 114)"/><circle cx="200" cy="110" r="104"/><circle cx="200" cy="110" r="138" stroke-dasharray="3 8"/></g>
<ellipse cx="195" cy="190" rx="121" ry="12" fill="#0b314b" opacity=".35"/><use href="#book" color="#7762e2" transform="translate(0 13)"/><use href="#book" color="#1cc8b6" transform="translate(14 -15)"/><path d="M137 64V101Q198 146 258 101V64" fill="url(#side)"/><path d="M91 62L196 19 307 62V69L196 111 91 69Z" fill="#13243f"/><path d="M91 62L196 19 307 62 196 104Z" fill="url(#side)" stroke="#82acd6" stroke-width="2"/><path d="M198 62L111 81V116" stroke="#ffcd5f" stroke-width="4"/><ellipse cx="198" cy="60" rx="10" ry="5" fill="#ffdb7c"/><path d="M104 139L108 115H115L120 139Z" fill="#ffcb58"/><circle cx="111" cy="114" r="6" fill="#ffe894"/><path fill="#ffe17e" d="M315 97l4 10 10 4-10 4-4 10-4-10-10-4 10-4ZM68 34l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z"/><g stroke="#76e7d8" stroke-width="4" stroke-linecap="round"><path d="M50 127H65M57 120V134M311 35H323M317 29V41"/><circle cx="335" cy="162" r="5"/></g></svg>`
function hero(t,s,b){return `<div class="hero">${art}<div class="desc"><h1>${t}</h1><p>${s}</p><div class="actions">${b}</div></div></div>`}



let active='home',profileUser={},overview={},ready=false
const pages={study30:['اتاق مطالعهٔ من','book'],audit:['گزارش فعالیت','chart'],control:['مدیریت سامانه','users'],issues:['گزارش خطا و اعتراض','chat'],learn:['مسیر یادگیری','chart'],mock:['آزمون ترکیبی','exam'],bulletin:['اعلان‌ها','send'],original:['بانک اصلی سؤالات','exam'],telegram:['بات تلگرام','chat'],invite:['افزودن کاربر','add'],moderation:['مدیریت چت','chat'],directory:['فهرست کاربران','users'],home:['پیشخوان','home'],people:['اعضا و دسترسی‌ها','users'],classes:['کلاس‌ها','teacher'],events:['آزمون‌ها','exam'],mine:['سؤال‌های من','star'],create:['ساخت آزمون','add'],live:['نظارت زنده','live'],report:['کارنامه‌ها','chart'],chat:['گفت‌وگوی کلاس','chat'],profile:['پروفایل','users'],practice:['تمرین شخصی','book'],roster:['شاگردان من','users'],stars:['نشان‌شده‌ها','star']}
const action=(k,t=pages[k][0],cls='')=>`<button data-route="${k}" class="${cls}">${icon(pages[k][1])}${t}</button>`
const brand=`<span class="ico">${icon('teacher')}</span><div><b>آرشـا</b><small>آکادمی کامپیوتر</small></div>`
$('brand').innerHTML=brand
$('cover').innerHTML=hero('آکادمی کامپیوتر آرشا','شبکه و نرم‌افزار رایانه • تمرین، آزمون و کارنامه','<span class="tag">'+$('stat').textContent+'</span>')
$('sideBrand').innerHTML=brand+'<button class="mobile" id="hideNav">×</button>'
$('today').textContent=new Date().toLocaleDateString('fa-IR',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Tehran'})
$('signOut').onclick=()=>$('logout').click()
$('menuToggle').onclick=()=>$('side').classList.add('open')
$('hideNav').onclick=()=>$('side').classList.remove('open')
$('academy').addEventListener('click',ev=>{
 let el=ev.target.closest('[data-route]')
 if(!el)return
 let run=()=>route(el.dataset.route).catch(e=>msg(e.message))
 if(monitor&&el.dataset.route!==active){ask26('از صفحهٔ آزمون خارج می‌شوی؟ زمان آزمون ادامه دارد.').then(ok=>{if(ok)run()});return}
 if(monitor)return
 if(!$('play').hidden){if(busy)return;moveAfterSave(()=>{seq++;run()})}else run()
})
let startPanel=async m=>{
 profileUser=m
 $('publicHome').hidden=true;$('academy').hidden=false
 try{await menu()}catch(err){if(!ready){$('navBtns').innerHTML='';v.innerHTML='<section class="card">دسترسی حساب دریافت نشد. '+button('again','تلاش دوباره',true)+button('retryLogin','ورود با گوگل')+'</section>';click('again',()=>startPanel(m));click('retryLogin',startGoogle)}msg(err.message)}
}
window.openAcademy=startPanel
function dashboard32(role,n,hasRoom){
 const pages32={
 founder:['study30','control','book','مدیریت آرشا','از دفتر مطالعه تا بررسی بانک سؤال و مدیریت کاربران.',['original','issues','directory','invite','people','audit','moderation','live','report','mine']],
 manager:['live','people','users','مدرسهٔ من','وضعیت آزمون‌ها، کلاس‌ها و کارنامه‌های مدرسه را دنبال کن.',['classes','report','events','bulletin','profile']],
 teacher:[n?'live':'create',n?'create':'live','exam','میز تدریس',n?fa(n)+' آزمون در حال برگزاری است. روند پاسخ‌گویی کلاس را ببین.':'آزمون بعدی را بساز یا عملکرد کلاس را بررسی کن.',['mine','roster','report','events','issues','profile']],
 student:[n?'events':'practice',n?'practice':'report','teacher','کلاس و تمرین',n?'آزمون کلاسی در حال برگزاری است.':'برای مرور امروز از تمرین شخصی یا آخرین کارنامه شروع کن.',['events','learn','stars','report','mock','profile']],
 member:['practice','learn','chart','مسیر تمرین','درس و پودمان را انتخاب کن و روند پیشرفتت را ببین.',['report','stars','mock','profile']]
 }
 const [primary,second,symbol,label,hint,items]=pages32[role]||pages32.member
 const available=menuFor(role)
 const links=[...items,...(hasRoom?['chat']:[])].filter(k=>k!==primary&&k!==second&&available.includes(k))
 return {primary,second,symbol,label,hint,links}
}
function menuFor(role){let founder=role==='founder',admin=founder||role==='manager',teacher=founder||role==='teacher';
 let keys=['home',...(admin?['people','classes']:teacher?['roster']:[]),...(role!=='member'?['events']:[]),...(teacher?['mine','create']:[]),...(admin||teacher?['live']:[]),...(admin||teacher?[]:['practice']),'report',...(role!=='member'?['chat']:[]),...(!admin&&!teacher?['stars']:[]),'profile']
 keys.push('bulletin');if(!admin&&!teacher||founder)keys.splice(1,0,'learn','mock')
 if(teacher)keys.push('issues')
 if(founder){keys.splice(2,0,'study30','control','audit','original','invite','directory');keys.splice(-1,0,'telegram','moderation','practice','stars')}

return keys}
function configure(){
 let {role,rooms}=schoolInfo;rooms=rooms||[];founder=role==='founder';admin=founder||role==='manager';student=role==='student';teacher=founder||role==='teacher'
 if(!rooms.includes(room))room=rooms[0]||''
 $('schoolTitle').textContent=roles[role];$('accountTag').textContent=profileUser.alias
 $('profileLine').innerHTML='<span class="avatar tone2">'+esc(profileUser.alias[0])+'</span><div>'+esc(profileUser.alias)+'<br><small>'+roles[role]+'</small></div>'
 let keys=menuFor(role)
 $('admin').hidden=true
 const links=keys=>keys.map(k=>action(k)).join('')
 const groups=[['آموزش',['learn','practice','mock','stars','report']],['آزمون‌ها',['events','live','mine','create']],['بانک سؤال',['original','issues']],['مدرسه و کاربران',['classes','people','directory','invite']],['ارتباطات',['chat','bulletin','moderation','telegram']],['سامانه',['control','audit','profile']]]
 $('navBtns').innerHTML=founder?action('home')+action('study30')+groups.map(([title,items])=>'<details><summary>'+title+'</summary>'+links(items.filter(k=>keys.includes(k)))+'</details>').join(''):links(keys)
 ready=true
}
async function menu(){await initSchool();configure();if(navigator.onLine){if(student)void sendPending();void syncPractice22()}clearInterval(watch);await pulse().catch(()=>{});watch=setInterval(()=>pulse().catch(()=>{}),150000);let k=sessionStorage.getItem('returnAcademy');if(!k&&founder&&new URLSearchParams(location.search).get('mini')==='22')k='control';sessionStorage.removeItem('returnAcademy');await route(founder&&['invite','people','directory','classes','moderation','telegram','original','control','audit','study30'].includes(k)?k:'home')}
function selectRoom(){
 nav.innerHTML=room?'<label>کلاس و درس<select id="room">'+schoolInfo.rooms.map(s=>opt(s,roomName(s))).join('')+'</select></label>':''
 if(room){$('room').value=room;$('room').onchange=safe(async()=>{room=value('room');await route(active)})}
}
function selectTab(k){
 active=k;$('side').classList.remove('open')
 for(let el of $('navBtns').querySelectorAll('[data-route]')){
  const on=el.dataset.route===k
  el.classList.toggle('active',on)
  if(on){el.setAttribute('aria-current','page');if(el.closest('details'))el.closest('details').open=true}
  else el.removeAttribute('aria-current')
 }
 $('workTitle').textContent=pages[k][0]
 const trail=$('trail28')
 if(trail){
  const group=$('navBtns').querySelector('[data-route="'+k+'"]')?.closest('details')?.querySelector('summary')?.textContent
  trail.hidden=k==='home'
  trail.innerHTML=action('home','پیشخوان')+(group?' ‹ '+esc(group):'')+' ‹ '+esc(pages[k][0])
 }
}
let monitor=null,newsCache=null,watch
const dayKey=(t=Date.now())=>new Date(t+12600000).toISOString().slice(0,10)
async function pulse(){
 if(!token7||document.hidden||!ready)return
 newsCache=await plus('pulse')
 let fresh22=(newsCache.feed22||[]).filter(t=>Date.parse(t.at_time)>read('lastFeed22',0))
 const n=newsCache.news.filter(z=>z.id>+read('lastNews',0)).length+fresh22.length
 if(newsCache.avatar22&&$('profileLine').firstElementChild)$('profileLine').firstElementChild.textContent=newsCache.avatar22
 $('bell22').lastChild.textContent=n?fa(n):''
 $('bell22').setAttribute('aria-label','اعلان‌ها · '+fa(n)+' خوانده نشده')
 const b=document.querySelector('[data-route="bulletin"]')
 if(b)b.innerHTML=icon('send')+'اعلان‌ها'+(n?' · '+fa(n):'')
}
function csv(rows){
 let blob=new Blob(['\uFEFF'+rows.map(r=>r.map(z=>'"'+String(z??'').replace(/^[\s]*[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'})
 let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='arsha-'+dayKey()+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
async function extraPage(k,period='week'){
 const id=reset('در حال دریافت…')
 if(k==='bulletin'){
 const p=await plus('pulse');if(ver!==id)return
 v.innerHTML='<section class="card stack"><h2>مرکز اعلان‌ها</h2>'+(p.news.map(z=>'<article><small>'+date(z.at_time)+'</small><p>'+esc(z.body)+'</p></article>').join('')||empty22('اعلان جدیدی نداری.'))+'</section>'

 if(p.feed22?.length){
 let group=document.createElement('section');group.className='card';group.innerHTML='<h2>کلاس و آزمون</h2>'+p.feed22.map(z=>'<article><small>'+date(z.at_time)+'</small><p>'+esc(z.body)+'</p>'+action(z.dest,'مشاهده')+'</article>').join('');v.prepend(group);write('lastFeed22',Date.parse(p.feed22[0].at_time))}
 write('lastNews',p.news[0]?.id||0);await pulse();return
 }
 if(k==='issues'){
 const r=await plus('issues');if(ver!==id)return
 v.innerHTML=r.map((a,i)=>'<article><b>'+esc(a.title||courses[a.k.split('-')[0]])+' · '+mod(a.k)+' · '+esc(a.j)+'</b><p>'+esc(a.body)+'</p><small>'+date(a.at_time)+'</small>'+button('inspect22'+i,'مشاهدهٔ سؤال و پاسخ',true)+button('resolve'+i,'بررسی شد')+'<div id="case22'+i+'"></div>'+'</article>').join('')||'<section class="card">گزارش بازی وجود ندارد.</section>'
 r.forEach((a,i)=>click('inspect22'+i,async()=>{
 let z=await plus('inspect22',{id:a.id});if(id!==ver)return
 let q=z?.question,el=$('case22'+i)
 if(!q||(!q.img&&!q.stem)){el.textContent='اصل سؤال موجود نیست.';return}
 el.innerHTML='<div class="metric22"><b>'+esc(z.alias||'کاربر')+' · '+esc(z.room||'تمرین شخصی')+' · '+esc(z.topic)+' · '+fa(z.count)+' گزارش باز</b><p>'+(z.index==null?'':'سؤال '+fa(1+z.index)+' · ')+esc(q.src||'')+' '+esc(q.num||'')+' · صفحه '+esc(q.p||'—')+'</p>'+question(q)+'<b>پاسخ گزارش‌دهنده '+(z.choice==null?'ثبت نشده':z.choice?fa(z.choice):'سفید')+' · کلید فعلی '+fa(q.a)+'</b>'+explain(q)+pic(q.sol)+'<p>'+esc(q.reason||'')+'</p>'+(founder&&z.bank?button('editCase'+i,'ویرایش در بانک اصلی',true):'')+'</div>'
 if($('editCase'+i))click('editCase'+i,()=>{selectTab('original');return originalBank(a)})
 }))
 r.forEach((a,i)=>click('resolve'+i,async()=>{await plus('resolve',{id:a.id});await extraPage(k)}));return
 }
 if(k==='control'&&founder){
 let p=await plus('ops');if(ver!==id)return
 v.innerHTML='<div class="stack">'+stats([['users','حساب فعال‌شده',fa(p.users.length)],['live','فعال در ۴ دقیقه',fa(p.users.filter(m=>m.online).length)],['chart','حجم دیتابیس به مگابایت',fa(p.size)],['book','سقف رایگان اعلام‌شده','۵۰۰']])+'<section class="card stack"><h2>مدیریت سامانه</h2>'+button('maint',p.maintenance?'پایان تعمیرات':'ورود به حالت تعمیرات')+'<small>در حالت تعمیرات دسترسی آموزشی همه به‌جز فاندر بسته می‌شود. در زمان آزمون فعال نکن.</small><label>تاریخ کنکور برای شمارش معکوس<input type="date" id="examDate"></label>'+button('dateSave','ثبت تاریخ')+'</section><section class="card stack"><h2>ارسال اطلاعیه داخل سایت</h2><select id="targetNews">'+opt('','همه')+['teacher','student','manager','member'].map(t=>opt('role:'+t,'نقش · '+roles[t])).join('')+(schoolInfo.rooms||[]).map(t=>opt('room:'+t,'کلاس · '+roomName(t))).join('')+p.users.map(m=>opt(m.uid,m.name+' · '+m.handle)).join('')+'</select><textarea id="newsBody" rows="3" maxlength="500"></textarea>'+button('announce','انتشار',true)+'</section><section class="card"><h2>کاربران و دستگاه‌ها</h2>'+p.users.map((m,i)=>'<article><b>'+esc(m.name)+' · '+esc(m.handle)+'</b><p>'+(m.blocked?'محدود شده':m.online?'فعال':m.seen?date(m.seen):'بدون فعالیت اخیر')+'</p>'+button('devices'+i,'نشست‌ها')+(m.self?'':button('limit'+i,m.blocked?'رفع محدودیت':'محدودیت ۷ روزه')+button('ban'+i,'مسدودسازی دائم'))+'<div id="dev'+i+'"></div></article>').join('')+'</section><section class="card"><h2>آخرین عملیات</h2>'+p.log.map(z=>'<p>'+esc(z.name)+' · '+esc(z.action)+' · '+date(z.at_time)+'</p>').join('')+'</section></div>'
 $('examDate').value=p.exam||''
 if(new URLSearchParams(location.search).get('mini')==='22')v.insertAdjacentHTML('afterbegin','<section class="hero22"><h2>پنل سریع فاندر</h2><div class="actions">'+['issues','live','directory','invite','audit','original','moderation','telegram'].map(t=>action(t)).join('')+'</div></section>')
 plus('usage22').then(z=>{if(id===ver)v.firstElementChild.firstElementChild.insertAdjacentHTML('afterend','<details><summary>فعالیت امروز '+fa(z.daily)+' رویداد · ۳۰ روز '+fa(z.month)+' · فعال در ۴ دقیقه '+fa(z.online)+'</summary>'+z.history.map(d=>'<p>'+date(d.dt)+' · '+fa(d.hits)+' رویداد · '+fa(d.people)+' کاربر</p>').join('')+'</details>')}).catch(()=>{})
 v.insertAdjacentHTML('beforeend','<section class="card stack"><h2>پشتیبان تنظیمات</h2><p>پنج نسخهٔ آخر از تاریخ کنکور، سطح و وضعیت فعال بودن سؤال‌ها. متن سؤالات و حساب‌ها در این نسخه نیستند.</p>'+button('backupSet','ذخیرهٔ نسخه')+'<div id="copyList"></div></section><section class="card stack"><h2>پیش‌نمایش منوی نقش‌ها</h2><select id="demoRole">'+Object.keys(roles).map(r=>opt(r,roles[r])).join('')+'</select><div id="rolePreview"></div></section>')
 const demo=()=>{let r=value('demoRole');$('rolePreview').innerHTML=menuFor(r).map(t=>'<span class="tag">'+esc(pages[t][0])+'</span> ').join('')}
 $('demoRole').onchange=demo;demo()
 function copies(z){if(ver!==id)return;$('copyList').innerHTML=z.map((a,i)=>button('restore'+i,'بازگردانی '+date(a.at_time))).join('');z.forEach((a,i)=>click('restore'+i,async()=>{if(await ask26('تنظیمات این نسخه بازگردانی شود؟')){await plus('restore',{id:a.id});await extraPage(k)}}))}
 click('backupSet',async()=>copies(await plus('backup')))
 plus('copies').then(copies).catch(e=>msg(e.message))
 click('dateSave',async()=>{await plus('examdate',{date:value('examDate')||null});msg('ذخیره شد.')})
 click('maint',async()=>{if(await ask26('حالت تعمیرات تغییر کند؟')){await plus('maintenance',{on:!p.maintenance});await extraPage(k)}})
 click('announce',async()=>{if(await ask26('اطلاعیه برای '+$('targetNews').selectedOptions[0].textContent+' منتشر شود؟')){let res=await plus(value('targetNews').includes(':')?'audience22':'news',{target:value('targetNews')||null,body:value('newsBody')});if(res?.n===0)return msg('این گروه عضوی ندارد.');$('newsBody').value='';msg('منتشر شد.')}})
 p.users.forEach((m,i)=>{
 click('devices'+i,async()=>{let r=await plus('sessions',{target:m.uid});if(id!==ver)return
 $('dev'+i).innerHTML=r.map((z,j)=>'<p>'+date(z.created_at)+' · '+esc(z.device)+(z.current?' · همین نشست':button('kill'+i+'_'+j,'قطع دسترسی نشست'))+'</p>').join('')||'بدون نشست'
 r.forEach((z,j)=>{if(!z.current)click('kill'+i+'_'+j,async()=>{if(await ask26('دسترسی این نشست به سامانه قطع شود؟')){await plus('revoke22',{target:m.uid,sid:z.sid});$('devices'+i).click()}})})})
 if(!m.self)for(let [prefix,duration] of [['ban','forever'],['limit',m.blocked?'off':'week']])click(prefix+i,async()=>{if(await ask26($(prefix+i).textContent+' برای '+m.handle+'؟')){await plus('block',{target:m.uid,duration});await extraPage(k)}})
 });return
 }
 if(k==='mock'){
 v.innerHTML='<section class="card stack"><h2>آزمون ترکیبی زمان‌دار</h2><p>از ۲ تا ۵ پودمان انتخاب کن. حداکثر ۴۰ تست، پاسخ‌برگ و نمرهٔ منفی یک‌سوم. این تمرین برای درس‌های تخصصی موجود است.</p>'+Object.keys(courses).map(c=>'<details><summary>'+esc(courses[c])+'</summary>'+ids.filter(t=>t.startsWith(c+'-')).map(t=>'<label><input class="mixModule" type="checkbox" value="'+t+'"> '+mod(t)+' · '+esc(catalog[t][0])+'</label>').join('')+'</details>').join('')+'<label>تعداد<input type="number" id="mixN" value="20" min="2" max="40"></label><label>دقیقه<input id="mixM" type="number" value="30" min="1" max="180"></label>'+button('mixStart','شروع آزمون',true)+'</section>'
 $('mixN').value=20;click('mixStart',()=>beginMix([...v.querySelectorAll('.mixModule:checked')].map(a=>a.value),+value('mixN'),+value('mixM'),'mock'));return
 }
 const p=await plus('learn',{period});if(ver!==id)return
 const daily=ids[Math.floor(Date.parse(dayKey())/86400000)%ids.length]
 const today=p.days.find(z=>z.dt===dayKey())?.n||0
 let streak=0;while(p.days.some(z=>z.dt===dayKey(Date.now()-86400000*streak)))streak++
 let due=p.wrong.filter(z=>z.due<=dayKey()),weak=p.topics[0]
 const bar=(label,n,total)=>'<p>'+esc(label)+' · '+fa(n)+' از '+fa(total)+' · '+fa(100*n/total)+'٪</p><progress max="'+total+'" value="'+n+'"></progress>'
 v.innerHTML='<div class="stack">'+stats([['star','امتیاز تمرین',fa(p.xp)],['chart','سطح',fa(1+Math.floor(p.xp/500))],['live','روز متوالی تا امروز',fa(streak)],['book','مرور امروز',fa(due.length)]])+'<section class="card stack"><h2>'+esc(p.avatar||'📚')+' هدف روزانه</h2>'+bar('پاسخ‌های امروز',today,p.goal)+button('daily','چالش روز · ۵ تست '+courses[daily.split('-')[0]]+' · '+mod(daily),true)+'<small>هر پاسخ درست ۱۰ امتیاز دارد. '+(today>=p.goal?'🏅 هدف امروز را زدی.':'')+(streak>=7?' 🏆 یک هفته تمرین پیوسته':'')+'</small><label>هدف<input type="number" id="goal" value="'+p.goal+'" min="1" max="120"></label><label>نشان پروفایل<select id="avatar">'+['📚','🎯','🚀','💻','🌱','🏆','🦉','🐼','🦊','🐬','🌙','🪐'].map(a=>opt(a,a)).join('')+'</select></label><label><input type="checkbox" id="contest"> نمایش نام مستعار در رقابت</label>'+button('saveGoal','ذخیره')+(weak?button('weak','تمرین پیشنهادی · '+esc(courses[weak.k.split('-')[0]])+' '+mod(weak.k),true):'')+'</section><section class="card"><h2>دفترچهٔ اشتباهات تمرین</h2><div id="mistakes31"></div></section><section class="card"><h2>درصد پاسخ صحیح به تفکیک مبحث</h2>'+p.topics.map(t=>bar(courses[t.k.split('-')[0]]+' · '+t.h,t.good,t.n)+'<small>مجموع زمان ثبت‌شده '+fa(t.seconds)+' ثانیه</small>').join('')+'</section><section class="card"><h2>فعالیت ۳۰ روز اخیر</h2>'+p.days.filter(z=>z.dt>=dayKey(Date.now()-29*86400000)).map(z=>bar(new Date(z.dt+'T12:00:00+03:30').toLocaleDateString('fa-IR'),z.good,z.n)).join('')+'</section><section class="card"><h2>رقابت اختیاری</h2>'+button('week','۷ روز',period==='week')+button('month','۳۰ روز',period==='month')+p.top.map((z,i)=>'<p>'+fa(i+1)+' · '+esc(z.name)+' · '+fa(z.xp)+' امتیاز</p>').join('')+'</section></div>'
 const medals=[p.xp>=10?'🌱 اولین پاسخ درست':'',p.xp>=1000?'🏅 صد پاسخ درست':'',streak>=3?'🔥 سه روز پیوسته':'',streak>=7?'🏆 یک هفته تمرین':'',today>=p.goal?'🎯 هدف امروز':''].filter(Boolean)
 v.firstElementChild.firstElementChild.insertAdjacentHTML('afterend','<section class="card"><h2>نشان‌های من</h2><p>'+esc(medals.join(' · ')||'با اولین پاسخ درست، اولین نشانت را بگیر.')+'</p>'+bar('امتیاز تا سطح بعد',p.xp%500,500)+'<small>'+fa(500-p.xp%500)+' امتیاز دیگر تا ارتقا · چالش امروز برای همه یکسان است.</small></section>')
 click('daily',()=>beginMix([daily],5,5,'daily22'))
 $('contest').checked=!!p.contest;$('avatar').value=p.avatar||'📚'
 click('saveGoal',async()=>{await plus('settings',{contest:$('contest').checked,goal:+value('goal'),avatar:value('avatar')});await extraPage(k,period)})
 for(let a of ['week','month'])click(a,()=>extraPage(k,a))
 if(weak)click('weak',()=>beginMix([weak.k],10,10,'random'))
 mistakes31(p.wrong)
}
function filterMist31(rows,course,module,mode,today){
 return rows.filter(x=>(!course||x.mk.split('-')[0]===course)&&(!module||x.mk===module)&&(!mode||(mode==='due'?x.due<=today:x.due>today))).sort((a,b)=>a.due.localeCompare(b.due))
}
function mistakes31(rows){
 const box=$('mistakes31'),today=dayKey()
 if(!rows.length){box.innerHTML=empty22('هنوز اشتباهی برای مرور ثبت نشده.');return}
 const unique=arr=>[...new Set(arr)].sort()
 box.innerHTML='<small>اولین مرور یک روز بعد از اشتباه است. با پاسخ درست، فاصلهٔ مرور به ۳، ۷، ۱۴ و ۳۰ روز می‌رسد.</small><div class="filter31"><label>درس<select id="course31">'+opt('','همهٔ درس‌ها')+unique(rows.map(x=>x.mk.split('-')[0])).map(c=>opt(c,courses[c]||c)).join('')+'</select></label><label>پودمان<select id="module31"></select></label><label>زمان مرور<select id="when31">'+opt('','همه')+opt('due','موعد رسیده')+opt('later','روزهای آینده')+'</select></label></div><div id="summary31" role="status"></div><div id="mistList31"></div><div class="pager31">'+button('old31','صفحهٔ قبل')+'<span id="page31"></span>'+button('more31','صفحهٔ بعد')+'</div>'
 let page=0
 function selectModule(){
  const c=value('course31')
  $('module31').innerHTML=opt('','همهٔ پودمان‌ها')+unique(rows.map(x=>x.mk).filter(m=>!c||m.split('-')[0]===c)).map(m=>opt(m,(c?'':(courses[m.split('-')[0]]||m)+' · ')+mod(m)+' · '+(catalog[m]?.[0]||''))).join('')
  render(0)
 }
 function render(n){
  const list=filterMist31(rows,value('course31'),value('module31'),value('when31'),today)
  const due=list.filter(x=>x.due<=today),mods=[...new Set(due.map(x=>x.mk))].slice(0,5)
  const total=Math.min(40,due.filter(x=>mods.includes(x.mk)).length)
  const pages=Math.ceil(list.length/8)
  page=Math.max(0,Math.min(n,pages-1))
  const part=list.slice(page*8,page*8+8)
  $('summary31').innerHTML='<b>'+fa(list.length)+' سؤال · '+fa(due.length)+' موعد رسیده</b>'+(total?button('due','تمرین مرور · '+fa(total)+' سؤال',true):'')
  if(total)click('due',()=>beginMix(mods,total,0,'due'))
  $('page31').parentElement.hidden=pages<=1
  $('page31').textContent=fa(page+1)+' از '+fa(pages)
  $('old31').disabled=!page;$('more31').disabled=page>=pages-1
  $('mistList31').innerHTML=part.map((z,i)=>'<article><small>'+esc(courses[z.mk.split('-')[0]]||z.mk)+' · '+mod(z.mk)+'</small><h3>'+esc(z.topic)+'</h3><div class="between"><span class="'+(z.due<=today?'due31':'')+'">'+(z.due<=today?'موعد رسیده · ':'مرور · ')+day30(z.due)+'</span>'+button('mist'+i,'مشاهدهٔ تست')+'</div><div id="detail'+i+'"></div></article>').join('')||empty22('با این فیلتر سؤالی پیدا نشد.')
  part.forEach((z,i)=>{
   const b=$('mist'+i),el=$('detail'+i)
   b.setAttribute('aria-expanded','false')
   click('mist'+i,async()=>{
    if(el.innerHTML){el.innerHTML='';b.textContent='مشاهدهٔ تست';b.setAttribute('aria-expanded','false');return}
    b.textContent='در حال دریافت…'
    try{
     const q=await api({op:'get',id:z.ref,i:z.pos})
     if(!el.isConnected)return
     el.innerHTML=prompt24(q,true)+(q.a?'<p>گزینهٔ درست '+fa(q.a)+'</p>'+explain(q):'<p>پاسخنامه در دسترس نیست.</p>')
     b.textContent='بستن تست';b.setAttribute('aria-expanded','true')
    }catch(e){b.textContent='تلاش دوباره';throw e}
   })
  })
 }
 function turn(d){render(page+d);box.scrollIntoView({block:'start'})}
 $('old31').onclick=()=>turn(-1);$('more31').onclick=()=>turn(1)
 $('course31').onchange=selectModule;$('module31').onchange=$('when31').onchange=()=>render(0)
 selectModule()
}
async function beginMix(mods,n,minutes,selection){
 if(!mods.length||mods.length>5||selection==='mock'&&mods.length<2||!Number.isInteger(n)||n<mods.length||n>40||!Number.isInteger(minutes)||minutes>180||minutes<(selection==='due'?0:1))return msg('تعداد پودمان‌ها، تست و زمان را بررسی کن.')
 if(S?.pending!==undefined)await commitChoice();
 if(S&&!S.done&&!await ask26('تمرین جاری جایگزین شود؟'))return
 let opts={mods,n,minutes,selection,mode:selection==='due'?'learn':'exam',neg:true,name:profileUser.alias}
 let r=await api({op:'start',...opts})
 S={...opts,...r,n:r.list.length,course:mods[0].split('-')[0],i:0,flags:{},deadline:minutes?r.start+minutes*60000:0};save();openPlay(false)
}
async function originalBank(jump22=null){
 const version=reset('<section class="card stack"><h2>بانک اصلی سؤالات</h2><label>درس<select id="bkCourse">'+Object.keys(courses).map(k=>opt(k,courses[k])).join('')+'</select></label><label>پودمان<select id="bkMod"></select></label><label>جست‌وجو در شماره، مبحث، منبع یا سال<input id="bkFind" maxlength="100"></label><label>سؤال<select id="bkList"></select></label><div class="flex">'+button('bkAll','مرور فهرست پودمان')+button('bkOpen','نمایش و ویرایش',true)+button('bkNew','سؤال جدید')+button('bkPrev','قبلی')+button('bkNext','بعدی')+'</div><small id="bkCount"></small></section><section id="bkGallery" class="card bk26" hidden></section><section id="bkEdit" class="card stack"></section>')
 let seq=0,dirty=false,rows=[],module='',id='',lastCourse='',lastModule=''
 const valid=()=>version===ver
 const leave=async()=>!dirty||await ask26('تغییرات ذخیره نشده است. از ویرایش این سؤال خارج می‌شوی؟')
 async function call(p,retry=true){
 const r=await fetch(server+'/rest/v1/rpc/arsha_bank_edit',{method:'POST',headers:{apikey,Authorization:'Bearer '+token7,'Content-Type':'application/json'},body:JSON.stringify({p:{media25:true,...p}}),signal:AbortSignal.timeout(25000)})
 if(r.status===401&&retry){refreshing??=renew().finally(()=>refreshing=null);if(await refreshing)return call(p,false)}
 const x=await r.json()
 if(!r.ok)throw Error(({duplicate:'این تصویر قبلاً در پودمان ثبت شده.',forbidden:'با حساب گوگل فاندر وارد شو.',active:'این سؤال در آزمون باز یا برنامه‌ریزی‌شده است.',analysis:'برای اصلاح کلید یا تحلیل، هر چهار توضیح را کامل کن.',stale:'این سؤال هم‌زمان تغییر کرده. دوباره بازش کن.',image:'تصویر معتبر نیست.',invalid:'مقادیر و طول متن را بررسی کن.'})[x.message]||'درخواست انجام نشد. دوباره تلاش کن.')
 return x
 }
 
 let matches27=null,search27=0
 $('bkFind').closest('label').insertAdjacentHTML('afterend','<div class="row">'+button('deep27','جست‌وجو در متن و گزینه‌ها')+button('clear27','پاک کردن فیلترها')+'</div><label>نوع سؤال<select id="kind27"><option value="">همه</option><option value="text">فقط متن</option><option value="pic">متن همراه شکل</option><option value="scan">اسکن</option><option value="missing">تحلیل ناقص</option></select></label><div id="progress27"></div>')
 click('deep27',async()=>{
  const term=value('bkFind'),ticket=++search27
  if(!term){matches27=null;filter();return}
  const result=await call({op:'list',module,q:term,ux27:true})
  if(ticket!==search27||!valid())return
  matches27=new Set(result.map(a=>a.j));filter()
 })
 $('kind27').onchange=filter
 $('clear27').onclick=()=>{search27++;matches27=null;$('bkFind').value='';$('kind27').value='';filter()}
 let browsing=false,page26=0,shown26=[],job26=0,delay26
 const pane=$('bkGallery')
 function hide26(){
  job26++;clearTimeout(delay26);browsing=false;pane.hidden=true;pane.replaceChildren();$('bkEdit').hidden=false
 }
 function pageView26(next,scroll=false){
  if(!valid()||!browsing)return
  const ticket=++job26,size=8,pages=Math.ceil(shown26.length/size),m=module
  page26=Math.max(0,Math.min(next,pages-1))
  const start=page26*size,part=shown26.slice(start,start+size),alive=()=>valid()&&ticket===job26&&browsing&&module===m
  pane.innerHTML='<div class="top26"><h3>'+esc(courses[lastCourse])+' · '+esc(mod(m))+' · '+esc(catalog[m][0])+'</h3>'+button('bkClose26','بستن مرور')+'</div><p role="status">'+(part.length?'سؤال‌های '+fa(start+1)+' تا '+fa(start+part.length)+' از '+fa(shown26.length):'سؤالی با این فیلتر پیدا نشد.')+'</p><div class="results26"></div>'
  $('bkClose26').onclick=()=>{hide26();$('bkAll').focus()}
  const results=pane.querySelector('.results26')
  if(pages>1)for(const bottom of [false,true]){
   const bar=document.createElement('div');bar.className='nav26'
   bar.innerHTML='<button>صفحهٔ قبل</button><select aria-label="انتخاب صفحه">'+Array.from({length:pages},(_,n)=>opt(n,'صفحهٔ '+fa(n+1)+' از '+fa(pages))).join('')+'</select><button>صفحهٔ بعد</button>'
   const [prev,sel,forward]=bar.children;sel.value=page26;prev.disabled=!page26;forward.disabled=page26===pages-1
   prev.onclick=()=>pageView26(page26-1,true);forward.onclick=()=>pageView26(page26+1,true);sel.onchange=()=>pageView26(+sel.value,true)
   if(bottom)results.after(bar);else results.before(bar)
  }
  if(scroll)pane.scrollIntoView({block:'start'})
  const slots=part.map((a,i)=>{
   const card=document.createElement('article')
   card.innerHTML='<div class="top26"><b>سؤال '+fa(rows.indexOf(a)+1)+' · '+esc(a.h)+'</b><button>ویرایش</button></div><small>'+esc(a.src)+' · شماره در منبع '+esc(a.num)+'</small><div class="body26">در حال دریافت سؤال…</div>'
   card.querySelector('button').onclick=safe(async()=>{if(!alive())return;$('bkList').value=String(a.j);await openItem()})
   results.append(card);return card.lastElementChild
  })
  async function showOne(i){
   if(!alive())return
   const box=slots[i];box.textContent='در حال دریافت سؤال…'
   try{
    const data=(await call({op:'read',module:m,id:String(part[i].j)})).data
    if(!alive())return
    box.innerHTML=prompt24(data,true)+'<details><summary>پاسخ و تحلیل</summary><b>گزینهٔ صحیح '+fa(data.a)+'</b>'+explain(data)+'</details>'
   }catch(e){if(alive()){box.textContent='دریافت سؤال ممکن نشد. ';const b=document.createElement('button');b.textContent='تلاش دوباره';b.onclick=()=>showOne(i);box.append(b)}}
  }
  let cursor=0
  async function worker(){while(alive()&&cursor<part.length)await showOne(cursor++)}
  worker();worker()
 }
 click('bkAll',async()=>{
  if(!await leave()||!valid())return
  dirty=false;seq++;$('bkEdit').replaceChildren();$('bkEdit').hidden=true
  filter();clearTimeout(delay26);browsing=true;pane.hidden=false;pageView26(0,true)
 })

 function filter(){
 const q=value('bkFind').toLowerCase().replace(/[۰-۹٠-٩]/g,c=>String(c.charCodeAt(0)&15)),kind=value('kind27'),list=rows.filter((a,i)=>(!kind||(kind==='missing'?!a.complete:kind==='scan'?!a.typed:kind==='pic'?a.figure:a.typed&&!a.figure))&&(matches27?matches27.has(a.j):[a.j,i+1,a.num,a.h,a.src].join(' ').toLowerCase().replace(/[۰-۹٠-٩]/g,c=>String(c.charCodeAt(0)&15)).includes(q)))
 const typed=rows.filter(a=>a.typed).length
 $('progress27').innerHTML='<progress max="'+(rows.length||1)+'" value="'+typed+'"></progress> '+fa(typed)+' از '+fa(rows.length)+' تبدیل شده · '+fa(rows.filter(a=>a.figure).length)+' شکل‌دار'
 const missing30=rows.filter(a=>!a.complete).length
 $('progress27').insertAdjacentHTML('beforeend','<div class="health30">'+[['','همه',rows.length],['scan','اسکن',rows.length-typed],['text','متن',rows.filter(a=>a.typed&&!a.figure).length],['pic','شکل‌دار',rows.filter(a=>a.figure).length],['missing','تحلیل ناقص',missing30]].map(([f,t,n])=>'<button data-check30="'+f+'" aria-pressed="'+(kind===f)+'">'+t+' · '+fa(n)+'</button>').join('')+'</div><small>تحلیل کامل · '+fa(rows.length-missing30)+' از '+fa(rows.length)+'</small><progress max="'+(rows.length||1)+'" value="'+(rows.length-missing30)+'"></progress>')
 $('progress27').onclick=ev=>{let b=ev.target.closest('[data-check30]');if(b){$('kind27').value=b.dataset.check30;filter()}}
 $('bkList').innerHTML=list.map(a=>opt(a.j,fa(a.j)+' · '+a.h+' · '+a.src+' · '+a.num)).join('')
 if(list.some(x=>String(x.j)===id))$('bkList').value=id
 $('bkCount').textContent=fa(list.length)+' سؤال از '+fa(rows.length)
 shown26=list;$('bkAll').disabled=!rows.length;if(browsing){job26++;clearTimeout(delay26);delay26=setTimeout(()=>pageView26(0),280)}
 }
 async function loadRows(courseChange){
 if(!await leave()){$('bkCourse').value=lastCourse;$('bkMod').value=lastModule;return}
 hide26();search27++;matches27=null;$('kind27').value='';const r=++seq;dirty=false;id='';rows=[];$('bkEdit').innerHTML='';$('bkFind').value=''
 lastCourse=value('bkCourse')
 if(courseChange)$('bkMod').innerHTML=Object.keys(catalog).filter(k=>k.startsWith(lastCourse+'-')).sort().map(k=>opt(k,mod(k)+' · '+catalog[k][0])).join('')
 module=lastModule=value('bkMod');filter();$('bkCount').textContent='در حال دریافت فهرست…'
 const result=await call({op:'list',module,ux27:true})
 if(!valid()||seq!==r)return
 rows=result;filter()
 }
 async function openItem(step=0,creating=false){
 const sel=$('bkList'),i=sel.selectedIndex+step
 if(i<0||i>=sel.options.length||!await leave())return
 if(!valid())return;hide26();sel.selectedIndex=i
 const request=++seq;id=value('bkList');dirty=false
 const box=$('bkEdit');box.innerHTML='در حال دریافت سؤال…'
 const item=creating?{data:{a:1,src:'تألیفی'},rev:0}:await call({op:'read',module,id})
 if(!valid()||request!==seq)return
 const d=item.data
 const fields=[['h','مبحث',150],['src','منبع',180],['num','شماره در منبع',40],['page','صفحهٔ کتاب',80],['y','توضیح پاسخ',4000],...[1,2,3,4].map(n=>['an'+n,'تحلیل گزینهٔ '+fa(n),2500])]
 box.innerHTML='<h3>'+(creating?'سؤال جدید':'ویرایش سؤال '+fa(id))+' · '+esc(catalog[module][0])+'</h3><div id="bkImg">'+(creating?'تصویر صورت سؤال و گزینه‌ها را انتخاب کن.':prompt24(d,true))+'</div><label>جایگزینی صورت سؤال و گزینه‌ها با تصویر WebP تا ۱۸۰ کیلوبایت<input type="file" id="bkFile" accept="image/webp"></label><label>گزینهٔ صحیح<select id="bkA">'+[1,2,3,4].map(n=>opt(n,fa(n))).join('')+'</select></label>'+fields.map(([k,l,max])=>'<label>'+l+'<textarea style="width:100%;font:inherit" rows="'+(max>200?'3':'1')+'" maxlength="'+max+'" id="bk_'+k+'"></textarea></label>').join('')+'<small>این تغییر روی بانک اصلی اعمال می‌شود. نمرات ثبت‌شده دوباره محاسبه نمی‌شوند.</small><div class="flex">'+button('bkSave','ذخیره در بانک اصلی',true)+(item.rev?button('bkUndo','بازگردانی نسخهٔ قبل'):'')+'</div>'
 if(!creating&&typed24(d)){
  const compare=document.createElement('button');compare.textContent='مقایسه با تصویر اصلی'
  $('bkImg').insertAdjacentElement('beforebegin',compare)
  compare.onclick=safe(async()=>{
   const target=$('bkImg')
   if(target.querySelector('.source27')){target.querySelector('.source27').remove();target.classList.remove('compare27');compare.textContent='مقایسه با تصویر اصلی';return}
   const raw=await call({op:'read',module,id,media25:false})
   if(!valid()||request!==seq)return
   if(!raw.data?.img)return msg('برای این سؤال اسکن اصلی موجود نیست.')
   target.classList.add('compare27');target.insertAdjacentHTML('beforeend','<div class="source27">'+photo(raw.data.img)+'</div>');compare.textContent='بستن مقایسه'
  })
 }
 if(!creating){const back=document.createElement('button');back.textContent='بازگشت به فهرست پودمان';back.onclick=safe(async()=>{if(!await leave()||!valid()||seq!==request)return;dirty=false;seq++;box.replaceChildren();box.hidden=true;browsing=true;pane.hidden=false;pageView26(Math.floor(i/8),true)});box.prepend(back)}
 if(!creating){
 const qid=id
 box.insertAdjacentHTML('beforeend','<section class="stack" id="bkQuality"></section>')
 plus('quality',{module,id}).then(a=>{
 if(!valid()||seq!==request)return
 $('bkQuality').innerHTML='<h3>آمار تمرین و وضعیت سؤال</h3><p>'+(a.n?fa(a.good*100/a.n)+'٪ صحیح از '+fa(a.n)+' پاسخ و سفید · پرتکرارترین گزینهٔ غلط '+(a.trap?fa(a.trap):'ندارد'):'هنوز داده‌ای ثبت نشده.')+'</p><label>سطح<select id="bkDiff">'+['تعیین نشده','آسان','متوسط','سخت','خیلی سخت'].map((t,i)=>opt(i,t)).join('')+'</select></label><label><input id="bkDisabled" type="checkbox"> کنار گذاشتن از آزمون‌های جدید</label>'+button('bkLevel','ذخیرهٔ سطح و وضعیت')
 $('bkDiff').value=a.level;$('bkDisabled').checked=a.disabled
 click('bkLevel',async()=>{await plus('level',{module,id:qid,level:+value('bkDiff'),disabled:$('bkDisabled').checked});msg('سطح و وضعیت ذخیره شد.');window.scrollTo(0,0)})
 }).catch(e=>msg(e.message))
 }
 $('bkA').value=d.a
 fields.forEach(([k],i)=>$('bk_'+k).value=i>=5?d.analysis?.[i-5]||'':d[k==='page'?'p':k]??'')
 box.oninput=e=>{if(!e.target.closest('#bkQuality'))dirty=true}
 let image='',busy=false
 $('bkFile').onchange=safe(async()=>{
 image='';$('bkImg').innerHTML=prompt24(d,true)
 const f=$('bkFile').files[0];if(!f)return
 if(f.type!=='image/webp'||!f.name.toLowerCase().endsWith('.webp')||f.size>180000){$('bkFile').value='';throw Error('فایل WebP تا ۱۸۰ کیلوبایت انتخاب کن.')}
 busy=true
 try{
 const b=await createImageBitmap(f)
 if(!valid()||seq!==request){b.close();return}
 if(b.width*b.height>12000000){b.close();throw Error('ابعاد تصویر بیش از حد بزرگ است.')}
 b.close()
 const bytes=new Uint8Array(await f.arrayBuffer())
 if(!valid()||seq!==request)return
 if(String.fromCharCode(...bytes.slice(0,4))!=='RIFF'||String.fromCharCode(...bytes.slice(8,12))!=='WEBP')throw Error('ساختار فایل WebP معتبر نیست.')
 let raw=''
 for(let offset=0;offset<bytes.length;offset+=8192)raw+=String.fromCharCode(...bytes.subarray(offset,offset+8192))
 image=btoa(raw);$('bkImg').innerHTML=photo(image)
 }finally{busy=false}
 })
 async function save(op){
 if(busy||($('bkFile').files.length&&!image))throw Error('ابتدا تصویر معتبر را انتخاب کن.')
 let p={op,module,id,rev:item.rev}
 if(op==='save'){
 p.a=Number(value('bkA'));for(const [k] of fields.slice(0,5))p[k]=value('bk_'+k)
 if(!p.h)throw Error('مبحث را وارد کن.')
 const analysis=[1,2,3,4].map(n=>value('bk_an'+n))
 if(creating||analysis.some(Boolean)||p.a!==+d.a){if(!analysis.every(Boolean))throw Error('تحلیل هر چهار گزینه را کامل کن.');p.analysis=analysis}
 if(creating&&!image)throw Error('تصویر سؤال را انتخاب کن.');if(image)p.img=image;if(creating)p.op='create'
 }
 if(!await ask26((op==='save'?'ذخیرهٔ تغییرات':'بازگردانی نسخهٔ قبلی')+' سؤال '+fa(id)+' در بانک اصلی؟'))return
 const saved=await call(p);if(!valid()||request!==seq)return
 dirty=false
 if(creating){await loadRows(false);$('bkList').value=saved.id;await openItem();msg('سؤال اضافه شد.');return}
 const old=rows.find(a=>String(a.j)===id)
 const fresh=await call({op:'read',module,id})
 if(!valid()||request!==seq)return
 Object.assign(old,{h:fresh.data.h,num:fresh.data.num,src:fresh.data.src})
 Object.assign(old,{typed:!!typed24(fresh.data),figure:!!fresh.data.pic,complete:fresh.data.analysis?.length===4&&fresh.data.analysis.every(t=>t?.trim())})
 filter();if(value('bkList')===id)await openItem();else{box.replaceChildren();browsing=true;pane.hidden=false;pageView26(0)}
 msg('نسخهٔ سؤال ذخیره شد.');window.scrollTo(0,0)
 }
 click('bkSave',()=>save('save'));if(item.rev)click('bkUndo',()=>save('undo'))
 if(item.rev&&!creating){
 box.insertAdjacentHTML('beforeend','<section>'+button('versions22','تاریخچهٔ تغییرات')+'<div id="versionRows"></div></section>')
 click('versions22',async()=>{
 let versions=await call({op:'versions22',module,id});if(!valid()||seq!==request)return
 $('versionRows').innerHTML=versions.map((z,i)=>'<article>'+date(z.at_time)+' · '+esc(z.editor||'فاندر')+' · پیش از تغییر · '+esc(z.topic)+' · کلید '+fa(z.a)+button('pv'+i,'دیدن نسخه')+'<div id="pvBody'+i+'"></div></article>').join('')
 versions.forEach((z,i)=>click('pv'+i,async()=>{
 let old=await call({op:'preview22',module,id,version:z.id});if(!valid()||seq!==request)return
 $('pvBody'+i).innerHTML=question(old)+explain(old)+button('backV'+i,'بازیابی این نسخه')
 click('backV'+i,async()=>{if(await leave()&&await ask26('این نسخه جایگزین سؤال فعلی شود؟')){await call({op:'restore22',module,id,rev:item.rev,version:z.id});if(valid()&&seq===request){dirty=false;await originalBank({k:module,j:id})}}})
 }))
 })
 }
 box.scrollIntoView({block:'start'})
 }
 $('bkCourse').onchange=safe(()=>loadRows(true));$('bkMod').onchange=safe(()=>loadRows(false));$('bkFind').oninput=()=>{search27++;matches27=null;filter()}
 click('bkNew',()=>{$('clear27').click();return openItem(0,true)});click('bkOpen',()=>openItem());click('bkPrev',()=>openItem(-1));click('bkNext',()=>openItem(1))
 if(jump22)$('bkCourse').value=jump22.k.split('-')[0];await loadRows(true)
 if(jump22&&valid()){$('bkMod').value=jump22.k;await loadRows(false);if(valid()){$('bkList').value=jump22.j;await openItem()}}
}
async function telegramPanel(){
 const rev=ver
 async function api(op,data={},retry=true){
 const r=await fetch(server+'/functions/v1/arsha-telegram/panel',{method:'POST',headers:{apikey,Authorization:'Bearer '+token7,'Content-Type':'application/json'},body:JSON.stringify({op,...data}),signal:AbortSignal.timeout(30000)})
 if(r.status===401&&retry){refreshing??=renew().finally(()=>refreshing=null);if(await refreshing)return api(op,data,false)}
 if(!r.ok){
 const res=await r.json().catch(()=>({}))
 if(r.status===403||r.status===401)throw Error('برای مدیریت بات با حساب گوگل فاندر وارد شو.')
 throw Error(({busy:'تعداد درخواست‌ها زیاد است یا بات قبلاً متصل شده. وضعیت را بررسی کن و در صورت نیاز ۱۰ دقیقه بعد تلاش کن.',database:'ذخیره یا خواندن اطلاعات اتصال در پایگاه داده انجام نشد. دوباره تلاش کن.',webhook:'تلگرام ثبت مسیر دریافت پیام را نپذیرفت. دوباره لینک بساز.',telegram:'پاسخ معتبر از تلگرام دریافت نشد. وضعیت بات را بررسی کن.'})[res.reason]||'درخواست اتصال کامل نشد. بررسی دوباره را بزن.')
 }
 return r.json()
 }
 v.innerHTML='<section class="card stack"><h2>بات تلگرام</h2><div id="tgBody" role="status">بررسی اتصال بات…</div><div class="flex">'+button('tgRefresh','بررسی دوباره')+button('tgStop','لغو اتصال و دعوت')+'</div></section>'
 click('tgRefresh',()=>route('telegram'))
 click('tgStop',async()=>{if(await ask26('دسترسی تلگرام به سامانه و همهٔ اعلان‌ها قطع شود؟')){await api('unlink');await route('telegram')}})
 const t=await api('state');if(rev!==ver)return
 const body=$('tgBody')
 if(t.missing){body.innerHTML='<p>توکن بات هنوز تنظیم نشده. در بخش <a href="https://supabase.com/dashboard/project/wwrpqepcljoluzavvtde/functions/secrets" target="_blank" rel="noopener noreferrer">Secrets پروژه</a> مقدار TELEGRAM_BOT_TOKEN را ذخیره کن و بررسی دوباره را بزن.</p>';return}
 if(t.conflict){body.textContent='این بات به سرویس دیگری وصل است. اتصال قبلی حفظ شد. یک بات اختصاصی برای آزمون انتخاب کن.';return}
 const name='<b dir="ltr">@'+esc(t.name)+'</b>'
 if(t.linked){
 body.innerHTML=name+(t.online?'<p>متصل به حساب خصوصی فاندر</p><p>برای دعوت <bdi>/add 09xxxxxxxxx</bdi> و برای حذف <bdi>/delete 09xxxxxxxxx</bdi> را بفرست. تأیید نهایی دو دقیقه اعتبار دارد.</p><p>برای آمار کلی <bdi>/stats</bdi> و برای نظارت زنده <bdi>/live</bdi> را در بات بفرست.</p><p>اعلان تحویل آزمون فقط نوع آزمون را نشان می‌دهد و نام و نمره ارسال نمی‌شود.</p>'+button('tgToggle',t.alerts?'خاموش کردن اعلان‌ها':'فعال کردن اعلان تحویل آزمون',true):'<p>اتصال بات تغییر کرده. اتصال را لغو کن و دوباره وصل شو.</p>')
 if(t.online)click('tgToggle',async()=>{await api('alerts',{on:!t.alerts});await route('telegram')})
 return
 }
 const verify=()=>{click('tgConfirm',async()=>{const r=await api('confirm',{pin:value('tgPin')});if(!r.ok)return msg('کد اشتباه است یا مهلت دعوت تمام شده.');await route('telegram')})}
 const form='<label>کد دریافتی در تلگرام<input id="tgPin" dir="ltr" maxlength="10" autocomplete="off"></label>'+button('tgConfirm','تأیید اتصال',true)
 body.innerHTML=name+'<p>فقط حساب شخصی خودت را متصل کن. لینک خصوصی را برای کسی نفرست. با ساخت لینک، دریافت پیام‌های این بات به سامانه سپرده می‌شود.</p><div id="tgStep">'+(t.waiting?form:'')+'</div>'+button('tgPair',t.waiting?'ساخت لینک جایگزین':'ساخت لینک پنج‌دقیقه‌ای',true)
 if(t.waiting)verify()
 click('tgPair',async()=>{const x=await api('pair');if(rev!==ver)return
 if(!/^https:\/\/t\.me\/\w+\?start=[a-f0-9]{32}$/.test(x.link))return msg('وضعیت بات تغییر کرد. بررسی دوباره را بزن.')
 $('tgStep').innerHTML='<p><a target="_blank" rel="noopener noreferrer" href="'+x.link+'">باز کردن بات در تلگرام</a> را بزن، Start را انتخاب کن و کد را اینجا بنویس.</p>'+form
 $('tgPair').textContent='ساخت لینک جایگزین';verify()})
}
async function auditView(){
const rev=reset('در حال دریافت گزارش فعالیت…')
try{
let rows=[],before,stamp
for(;;){
 const result=await plus('audit',{before})
 if(rev!==ver||!token7)return
 stamp??=result.now
 rows.push(...result.rows)
 if(result.rows.length<500)break
 before=result.rows.at(-1).id
}
v.innerHTML='<div style="min-width:0"></div>'
v.firstChild.id='auditHost';v.firstChild.classList.toggle('auditNight',document.documentElement.classList.contains('night'))
const root=v.firstChild.attachShadow({mode:'closed'})
root.innerHTML="<style>*{box-sizing:border-box}.auditRoot{--paper:#fff;--bg:#f4f7f9;--ink:#172e3b;--sub:#607686;--line:#e4ebee;--accent:#007d70;--light:#e2f6f1;margin:0;font-size:14px;line-height:1.65;color:var(--ink);background:var(--bg)}:host(.auditNight) .auditRoot{color-scheme:dark;--paper:#162934;--bg:#0e1e28;--ink:#effafa;--sub:#a4b9c7;--line:#2a404b;--accent:#5ce1c3;--light:#1e4445}\nbutton,input,select{font:inherit;color:inherit;background:none;border:0;min-width:0}button,select{cursor:pointer}button{padding:0;transition:.18s}button:disabled{opacity:.42;cursor:default}button:hover:not(:disabled){color:var(--accent)}button:focus-visible,select:focus-visible,input:focus-visible,summary:focus-visible{outline:2px solid #19a495;outline-offset:3px}select option{background:var(--paper)}i,button,.flex,.bar,.brand,nav,.profile,.between,.control,#roles,.distribution,.person,.legend{display:flex;align-items:center;gap:10px}i{color:inherit;justify-content:center}svg{display:block;flex-shrink:0}.wrap{width:min(1190px,93%);margin:auto}header{background:var(--paper);border-bottom:1px solid var(--line)}.bar{min-height:77px;gap:6%}.brand{font-size:20px;letter-spacing:-.7px;font-weight:bold;white-space:nowrap}nav{gap:26px;align-self:stretch}nav button{color:var(--sub);position:relative;font-weight:bold;height:100%;font-size:14px}nav button.active{color:var(--accent)}nav button.active:after{content:'';position:absolute;bottom:0;height:3px;border-radius:4px;width:100%;background:var(--accent)}.profile{margin-right:auto;font-weight:bold}small,.dim,.note{display:block;color:var(--sub);font-weight:400;font-size:13px}.profile small{font-size:11px}.avatar{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:50%;font-weight:bold;font-size:14px}.owner{background:#124d54;color:#91ffe0;width:40px;height:40px;font-size:18px}#theme{margin-left:10px;border-left:1px solid var(--line);padding:5px 0 5px 18px}.between{justify-content:space-between}.heading{margin:28px 0 22px}.heading small{margin-top:3px}h1,h2,h3,p{margin:0}h1{font-size:27px;letter-spacing:-.8px}h2{font-size:17px}.tag,#change,.pill{font-size:12px;border-radius:40px;font-weight:bold;padding:4px 11px}.tag{color:var(--accent);background:var(--light)}.control,.primary,#filters select,#paging button,.close{border-radius:11px;background:var(--paper);border:1px solid var(--line);padding:0 15px;min-height:43px;justify-content:center;font-size:13px}.control select{height:40px}.primary{background:#007c70;color:white;border-color:#007c70;font-weight:bold}.primary:hover:not(:disabled){background:#05635c;color:white}.charts{display:grid;grid-template-columns:1.75fr 1fr;gap:18px;margin-bottom:20px}.card,.trend,dialog{border:1px solid var(--line);background:var(--paper);border-radius:20px;box-shadow:0 3px 8px #17314b04}.trend,.split{padding:21px 24px 12px;min-width:0}.trend{color:white;background:radial-gradient(ellipse at 2% 25%,#15545a,transparent 65%),linear-gradient(115deg,#113e4b,#102f41);border:0}.trend .dim,#chartInfo{color:#c3dfdf;font-size:13px}#total{font-size:31px;line-height:1.45}#change{color:#70f1ce;background:#8bffe11a}#change.neg{color:#ffc580}#chartInfo{text-align:left}#plot{direction:ltr;position:relative;margin:8px 0 0 26px;height:155px}#plot svg{width:100%;height:126px;overflow:visible}#plot .tick{position:absolute;color:#add2d5;font:12px Ar;transform:translateX(-50%);white-space:nowrap}#plot .hit{position:absolute;height:128px;top:0;transform:translateX(-50%);justify-content:center}#plot .hit:after{position:absolute;content:'';width:7px;height:7px;background:#163e49;border:2px solid #5de7ca;border-radius:50%;top:var(--pos);transform:translateY(-50%)}#plot .hit:hover:after,#plot .hit:focus:after{background:white;box-shadow:0 0 0 5px #4cede653}#plot.dense .hit:not(:hover,:focus):after{display:none}.split>div>i{color:var(--sub)}.distribution{margin:auto;min-height:192px;gap:7%}#ring{position:relative;flex:0 0 43%;max-width:163px}#ring svg{width:100%}#ring>div{position:absolute;inset:0;display:grid;place-content:center;text-align:center;pointer-events:none}#ring b{font-size:24px}#legend{flex:1}.legend{width:100%;font-size:13px;padding:10px 0;white-space:nowrap}.legend b{margin-right:auto}.dot{display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--c);flex:none}.log{overflow:hidden}.controls{padding:20px 24px 12px}.search input{width:190px;height:38px}.search i{color:var(--sub)}#count:empty{display:none}#count{color:var(--accent);font-weight:bold}#filters{background:var(--bg);padding:14px 24px}#filters:not([hidden]){display:flex;flex-wrap:wrap;gap:16px;align-items:end}#filters label{font-size:12px;display:grid;gap:4px;flex:auto}#clear{height:42px;color:var(--accent)}#roles{padding:0 24px;gap:24px;overflow:auto}#roles button{padding:9px 0 13px;border-bottom:3px solid transparent;color:var(--sub);white-space:nowrap;font-size:13px}#roles button.active{border-color:var(--accent);color:var(--accent);font-weight:bold}#roles span{background:var(--bg);border-radius:7px;padding:1px 7px;font-size:11px}#roles .active span{background:var(--light)}\n.row{display:grid;grid-template-columns:1.4fr .95fr 2fr 1.24fr .9fr 22px;gap:12px;align-items:center;width:100%;border-top:1px solid var(--line);padding:13px 24px;text-align:right;font-size:13px}.row.head{padding-block:10px;background:var(--bg);color:var(--sub);font-size:12px}.row:not(.head):hover{background:var(--bg)}.person{font-weight:bold}.row small{font-size:11.5px}.pill{display:inline-flex;align-items:center;gap:6px;justify-self:start;white-space:nowrap}.pill:before{content:'';border-radius:50%;width:6px;height:6px;background:currentColor}.s0{color:#067861;background:#e1f8ed}.s1{color:#bd3449;background:#ffeaef}.s2{color:#945000;background:#fff2d6}.role{display:flex;gap:8px;align-items:center}.row>i{color:var(--sub)}footer{padding:16px 24px;border-top:1px solid var(--line)}#paging button,.close{min-height:34px;padding:0 9px}#paging .active{color:white;background:#087d70}.note{text-align:center;margin:20px 0 35px;font-size:12px}dialog{width:min(480px,94%);padding:24px;color:var(--ink)}dialog::backdrop{background:#07243788;backdrop-filter:blur(3px)}dialog .person{margin:22px 0;font-size:17px}dialog .between:not(:first-child){border-top:1px solid var(--line);padding:13px 0;font-size:13px}dialog .primary{margin-top:16px;width:100%}dialog p{margin:16px 0;padding:15px;background:var(--bg);border-radius:12px}.empty{text-align:center;padding:35px}.empty button{margin:12px auto;color:var(--accent)}\n[hidden]{display:none!important}\n@media(max-width:970px){.charts{grid-template-columns:1.45fr 1fr}.split,.trend{padding:18px}.bar{gap:4%}nav{gap:16px}.distribution{gap:5%}.row{grid-template-columns:1.2fr .85fr 1.55fr 1fr .8fr 15px;padding-inline:16px}.brand{font-size:17px}.person{gap:6px}.row .avatar{width:30px;height:30px}}\n@media(max-width:800px){.bar{flex-wrap:wrap;padding-top:12px}nav{order:3;flex:100%;height:46px;justify-content:space-around}nav button{gap:5px;font-size:13px}.charts{grid-template-columns:1fr;gap:12px}.distribution{min-height:0;gap:10%;justify-content:center;margin-top:8px}#ring{max-width:120px}#legend{max-width:250px}.heading,.controls{align-items:stretch;flex-direction:column}.heading{margin:20px 0 15px}h1{font-size:22px}.actions>*{flex:1}.row.head{display:none}.row{grid-template-columns:1fr auto 16px;gap:6px 10px;padding:13px 15px}.row .role{font-size:11px;grid-row:1;grid-column:2}.row .role .dot{display:none}.row .desc{grid-column:1;grid-row:2}.row .when{grid-column:1;grid-row:3;display:flex;align-items:center;gap:8px;color:var(--sub);font-size:12px}.row .pill{grid-column:2;grid-row:2}.row>i{grid-column:3;grid-row:1/4}.person{font-size:13px}.controls,#roles,footer{padding-inline:14px}#roles{gap:17px}#roles button{gap:4px}.tools .search{flex:1;min-width:0}.search input{width:100%}.control,.primary{padding:0 10px}#chartInfo{font-size:11px;max-width:46%}#paging{gap:3px}.profile{gap:6px}#theme{margin-left:3px;padding-left:9px}#paging button{padding:0 6px}footer small{font-size:11px}.tag{font-size:11px}.trend{padding-bottom:10px}#plot{margin-right:8px}#change{font-size:10px;padding:4px 6px}}\n.wrap{width:100%}.auditRoot{padding:10px;border-radius:20px;overflow-wrap:anywhere}button,input,select{font-family:inherit}.bar{flex-wrap:wrap;height:auto;min-height:64px}.brand,.profile>span,.profile>div{display:none}.heading{flex-wrap:wrap}nav{overflow:auto}.charts{grid-template-columns:minmax(0,1.6fr) minmax(310px,1fr)}@media(max-width:1150px){.charts{grid-template-columns:1fr}.row{font-size:12px}}[hidden]{display:none!important}#personal20{display:grid;gap:15px;overflow-wrap:anywhere}.banner20{padding:22px;border-radius:18px;background:linear-gradient(115deg,#087e78,#112e49);color:white}.banner20 small{color:#cbf9f0}.banner20 h2{margin:6px 0;font-size:21px}.tools20{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.tools20 input[type=search]{flex:1;min-width:min(100%,230px)}.tools20 input[type=checkbox]{width:auto}.entry20{display:grid;width:100%;text-align:right;grid-template-columns:2fr 1fr 1.2fr 90px;align-items:center;gap:10px;border-bottom:1px solid var(--line);padding:16px}.entry20 small{display:block;color:var(--sub)}.entry20:hover{background:var(--light)}.entry20 .pill{justify-self:start}#personal20 .control{color:var(--ink)}@media(max-width:680px){.entry20{grid-template-columns:1fr auto;font-size:13px;padding:12px}.tools20 input[type=search]{flex-basis:100%}#personal20 .between{flex-wrap:wrap;gap:6px}}</style><div class=\"auditRoot\"><header><div class=\"wrap bar\"><div class=\"brand\"><svg width=\"42\" height=\"43\" viewBox=\"0 0 42 43\" fill=\"none\"><path d=\"M1 12 21 2 41 12 21 22Z\" fill=\"#09b69d\"/><path d=\"M2 17 21 27 40 17V24L21 34 2 24Z\" fill=\"#087672\"/><path d=\"M2 28 21 38 40 28\" stroke=\"#103d4a\" stroke-width=\"4\" stroke-linejoin=\"round\"/></svg>آکادمی آرشا</div><nav id=\"nav\"></nav></div></header>\n<main class=\"wrap\">\n<div class=\"between heading\"><div><div class=\"flex\"><h1 id=\"title\"></h1><span class=\"tag\">ویژهٔ فاندر</span></div><small><button id=\"reloadAudit\">↻ به‌روزرسانی گزارش</button> · <span id=\"asof\"></span></small></div>\n<div class=\"flex actions\"><label class=\"control\"><i data-i=\"date\"></i><select id=\"period\" aria-label=\"بازه زمانی\"><option value=\"1\">امروز</option><option value=\"7\" selected>۷ روز اخیر</option><option value=\"30\">۳۰ روز اخیر</option></select></label><button class=\"primary\" id=\"export\"><i data-i=\"down\"></i>خروجی CSV</button></div></div>\n<section class=\"charts\" id=\"charts\"><article class=\"trend\"><div class=\"between\"><div><span class=\"dim\" id=\"chartLabel\">کل فعالیت‌ها</span><div class=\"flex\"><b id=\"total\"></b><span id=\"change\"></span></div></div><div id=\"chartInfo\"></div></div><div id=\"plot\"></div></article>\n<article class=\"split card\"><div class=\"between\"><h2>سهم نقش‌ها</h2><i data-i=\"pie\"></i></div><div class=\"distribution\"><div id=\"ring\"></div><div id=\"legend\"></div></div></article></section>\n<section class=\"card log\"><div class=\"between controls\"><h2 id=\"listTitle\"></h2><div class=\"flex tools\"><label class=\"control search\"><i data-i=\"search\"></i><input id=\"query\" type=\"search\" placeholder=\"جستجوی نام یا فعالیت…\" aria-label=\"جستجو\"></label><button class=\"control\" id=\"toggle\" aria-expanded=\"false\"><i data-i=\"filter\"></i>فیلترها <span id=\"count\"></span></button></div></div>\n<div id=\"filters\" hidden><label>نوع فعالیت<select id=\"cat\"></select></label><label>وضعیت<select id=\"status\"><option value=\"\">همهٔ وضعیت‌ها</option><option>موفق</option><option>هشدار</option></select></label><label>کلاس<select id=\"cls\"></select></label><button id=\"clear\">پاک کردن فیلترها</button></div>\n<div id=\"roles\"></div><div id=\"rows\"></div><footer class=\"between\"><small id=\"meta\"></small><div class=\"flex\" id=\"paging\"></div></footer></section><div class=\"note\">زمان‌ها به وقت تهران نمایش داده می‌شوند. گزارش بر اساس فعالیت‌های ثبت‌شده است. هشدار تغییر پنجره به‌تنهایی نشانهٔ تقلب نیست.</div></main>\n<section id=\"personal20\" hidden></section><dialog id=\"detail\" aria-labelledby=\"modalTitle\"></dialog>\n</div>"
const safe=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const $=id=>root.getElementById(id), fa=n=>Number(n).toLocaleString('fa-IR'), paths={
log:'M3 12h4l3-9 5 18 3-9h3',users:'M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2 M12 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M16 4q6 3 0 7m2 4q4 1 4 6',bell:'M3 17q3-3 3-9a6 6 0 1 1 12 0q0 6 3 9z M10 21q2 2 4 0',moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0m-2 5.5 5 5',date:'M4 5h16v16H4z M4 10h16M8 3v4M16 3v4',filter:'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 0-4 0 2 2 0 1 0 4 0M18 17a2 2 0 1 0-4 0 2 2 0 1 0 4 0',pie:'M10 3a9 9 0 1 0 11 11H10zM14 2v8h8a9 9 0 0 0-8-8',down:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',left:'M15 6l-6 6 6 6',right:'M9 6l6 6-6 6',x:'M6 6l12 12M6 18 18 6'};
function icon(k){return '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'}
root.querySelectorAll('[data-i]').forEach(x=>x.innerHTML=icon(x.dataset.i))
const roles=['دانش‌آموز','مدیر'],colors=['#0ab398','#f4ac42'],states=['موفق','ناموفق','هشدار'],titles=['گزارش فعالیت','کاربران','هشدارها'],classes=[...new Set(rows.map(y=>y.room).filter(Boolean))],cats=['حساب','آزمون','کلاس','کارنامه','مدیریت','گفت‌وگو'];

const now=new Date(stamp),day=86400000,clock=(d,time=false)=>new Intl.DateTimeFormat('fa-IR',{timeZone:'Asia/Tehran',...(time?{hour:'2-digit',minute:'2-digit',hourCycle:'h23'}:{day:'numeric',month:'short'})}).format(d)
$('reloadAudit').onclick=()=>route('audit')
$('asof').textContent='تا ساعت '+clock(now,true)
const localDay=t=>Math.floor((+t+12600000)/day)
const logs=rows.map(y=>({key:y.id,u:{id:y.actor,name:y.name||'بدون نام',r:['student','manager'].indexOf(y.kind)},tm:new Date(y.at_time),d:localDay(now)-localDay(new Date(y.at_time)),cat:y.category,action:y.label,context:y.subject||y.room||'—',cl:y.room||'',state:y.status,before:y.prev,after:y.nextval_text,device:y.device||'ثبت نشده',info:y.historical?'سابقهٔ قبلی تمرین با نقش فعلی کاربر':'نقش در زمان ثبت رویداد'})).sort((a,b)=>b.tm-a.tm||b.key-a.key)
let only=null
let mode=0,role=-1,page=1,list=[],shown=[],days=7,per=7;
const norm=s=>s.toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\s‌ٔ]/g,'');
function records(){
 let text=norm($('query').value)
 return logs.filter(x=>(!only||x.u.id===only)&&x.d<days*2&&(mode!==2||x.state)&&(!$('cat').value||$('cat').value===x.cat)&&(!$('status').value||$('status').value===states[x.state])&&(!$('cls').value||$('cls').value===x.cl)&&norm([x.u.name,x.action,x.context,x.cat,x.cl,fa(x.key),x.key].join(' ')).includes(text))
}
function aggregate(arr){let m=new Map;for(const x of arr){if(!m.has(x.u.id))m.set(x.u.id,{...x,n:0,alerts:0});let y=m.get(x.u.id);y.n++;if(x.state)y.alerts++}return [...m.values()]}
function render(reset=true){
 if(reset)page=1
 days=+$('period').value
 $('title').textContent=titles[mode]
 $('nav').innerHTML=titles.map((x,i)=>'<button data-tab="'+i+'" class="'+(mode===i?'active':'')+'">'+icon(['log','users','bell'][i])+x+'</button>').join('')
 const selected=records(),all=selected.filter(x=>x.d<days)
 const matches=x=>role===-1||x.u.r===role;
 list=all.filter(matches);shown=mode===1?aggregate(list):list
 $('roles').innerHTML=['همه',...roles].map((r,i)=>{
 let subset=i?all.filter(x=>x.u.r===i-1):all
 return '<button data-role="'+(i-1)+'" class="'+(role===i-1?'active':'')+'">'+r+'<span>'+fa(mode===1?aggregate(subset).length:subset.length)+'</span></button>'}).join('')
 $('listTitle').textContent=['آخرین رویدادها','فعالیت هر کاربر','رویدادهای نیازمند بررسی'][mode]
 $('count').textContent=['cat','status','cls'].filter(id=>$(id).value).length?fa(['cat','status','cls'].filter(id=>$(id).value).length):''
 $('export').disabled=!shown.length
 draw(selected.filter(x=>x.d>=days&&matches(x)));table()
}
function draw(previous){
 const old=previous.length,n=list.length,maxN=days===1?6:days;
 $('chartLabel').textContent=(mode===2?'هشدارها و خطاها':'تعداد رویدادها')+(role<0?'':' · '+roles[role])
 $('total').textContent=fa(n)
 let delta=old?Math.round((n-old)*100/old):0
 $('change').className=delta<0?'neg':''
 $('change').textContent=old?((delta<0?'↓ ':delta>0?'↑ ':'')+fa(Math.abs(delta))+'٪ نسبت به '+(days===1?'دیروز':'دورهٔ قبل')):''
 const buckets=Array(maxN).fill(0)
 for(let x of list)buckets[days===1?Math.floor(((x.tm.getUTCHours()*60+x.tm.getUTCMinutes()+210)%1440)/240):days-1-x.d]++
 const ceil=Math.max(4,Math.ceil(Math.max(...buckets)/4)*4),w=600,pt=buckets.map((v,i)=>[i*w/(maxN-1),124-v*120/ceil])
 let path='M'+pt[0]
 for(let i=1;i<pt.length;i++){const [x,y]=pt[i],[a,b]=pt[i-1],m=(x+a)/2;path+=' C'+m+' '+b+' '+m+' '+y+' '+x+' '+y}
 let grid='',labels='',hits='';
 const label=i=>days===1?fa(i*4)+' تا '+fa(i*4+4):clock(new Date(+now-(days-1-i)*day))
 for(let i=0;i<=4;i++){let y=124-30*i;grid+='<path d="M0 '+y+'H600" stroke="#88ccc8" opacity=".23" stroke-dasharray="4 5"/>';labels+='<span class="tick" style="left:-22px;top:'+(y-10)+'px">'+fa(i*ceil/4)+'</span>'}
 const display=i=>{$('chartInfo').textContent=label(i)+'  ·  '+fa(buckets[i])+' رویداد'}
 display(days===1?Math.floor(((+now+12600000)%day)/14400000):maxN-1)
 pt.forEach(([x,y],i)=>{
 const l=x/6+'%';
 if((maxN<10&&innerWidth>550)||i===0||i===maxN-1||((maxN===30?i%6===0&&i<24:i%2===0)&&i<maxN-1))labels+='<span class="tick" style="top:133px;left:'+l+'">'+label(i)+'</span>'
 hits+='<button class="hit" aria-label="'+label(i)+'، '+fa(buckets[i])+' رویداد" data-point="'+i+'" style="left:'+l+';--pos:'+y+'px;width:'+Math.min(35,470/maxN)+'px"></button>'
 })
 $('plot').className=maxN>10?'dense':''
 $('plot').innerHTML='<svg viewBox="0 0 600 126" preserveAspectRatio="none"><defs><linearGradient id="wash" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#36efc9" stop-opacity=".38"/><stop offset="1" stop-color="#39e5cc" stop-opacity=".01"/></linearGradient></defs>'+grid+'<path d="'+path+' L600 126H0Z" fill="url(#wash)"/><path d="'+path+'" stroke="#5befd1" stroke-width="3" vector-effect="non-scaling-stroke" fill="none"/></svg>'+labels+hits
 $('plot').querySelectorAll('button').forEach(b=>b.onclick=b.onfocus=b.onmouseenter=()=>display(+b.dataset.point))
 let offset=0,arcs='',legend=''
 roles.forEach((r,i)=>{
 let k=list.filter(x=>x.u.r===i).length,f=n?100*k/n:0
 arcs+='<circle transform="rotate(-90 60 60)" cx="60" cy="60" r="50" pathLength="100" stroke="'+colors[i]+'" stroke-width="13" stroke-dasharray="'+Math.max(0,f-(f===100?0:.65))+' 100" stroke-dashoffset="-'+offset+'" fill="none"/>'
 offset+=f
 legend+='<button class="legend" data-role="'+(i===role?-1:i)+'">'+dot(i)+r+'<b>'+fa(k)+'</b></button>'
 })
 $('legend').innerHTML=legend
 $('ring').innerHTML='<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" fill="none" stroke="var(--line)" stroke-width="13"/>'+arcs+'</svg><div><b>'+fa(aggregate(list).length)+'</b><small>کاربر فعال</small></div>'
}
function dot(i){return '<span class="dot" style="--c:'+colors[i]+'"></span>'}
function person(x){return '<span class="person"><span class="avatar" style="color:'+['#06665e','#935809'][x.u.r]+';background:'+['#d7f4ef','#ffefcc'][x.u.r]+'">'+safe(x.u.name[0])+'</span>'+safe(x.u.name)+'</span>'}
function pill(x){return '<span class="pill s'+x.state+'">'+states[x.state]+'</span>'}
function table(){
 let users=mode===1,pages=Math.ceil(shown.length/per)
 let html='<div class="row head"><span>کاربر</span><span>نقش</span><span>'+(users?'آخرین فعالیت':'شرح فعالیت')+'</span><span>تاریخ و ساعت</span><span>'+(users?'تعداد رویداد':'وضعیت')+'</span></div>'
 let start=(page-1)*per
 shown.slice(start,start+per).forEach((x,i)=>{html+='<button class="row" data-row="'+(start+i)+'">'+person(x)+'<span class="role">'+dot(x.u.r)+roles[x.u.r]+'</span><span class="desc">'+safe(x.action)+'<small>'+safe(x.context)+'</small></span><span class="when">'+clock(x.tm,true)+'<small>'+(x.d===0?'امروز':clock(x.tm))+'</small></span>'+(users?'<span class="pill s0">'+fa(x.n)+'</span>':pill(x))+'<i>'+icon('left')+'</i></button>'})
 $('rows').innerHTML=shown.length?html:'<div class="empty">موردی پیدا نشد.<button data-reset>نمایش همه</button></div>'
 $('meta').textContent=shown.length?fa(start+1)+' تا '+fa(Math.min(start+per,shown.length))+' از '+fa(shown.length):'۰ نتیجه'
 let nums=Array.from({length:Math.min(pages,3)},(_,i)=>Math.max(1,Math.min(pages-2,page-1))+i)
 $('paging').innerHTML=pages>1?'<button aria-label="قبلی" data-page="'+(page-1)+'" '+(page===1?'disabled':'')+'>'+icon('right')+'</button>'+nums.map(n=>'<button data-page="'+n+'" class="'+(n===page?'active':'')+'">'+fa(n)+'</button>').join('')+'<button aria-label="بعدی" data-page="'+(page+1)+'" '+(page===pages?'disabled':'')+'>'+icon('left')+'</button>':''
}
const dialog=$('detail')
function openHistory(x){
 const pane=$('personal20'),main=root.querySelector('main'),head=root.querySelector('header'),restore=window.scrollY
 const all=logs.filter(z=>z.u.id===x.u.id)
 let page20=0,filtered=all
 main.hidden=head.hidden=true;pane.hidden=false
 pane.innerHTML='<div class="between"><button class="control" id="back20">→ بازگشت به گزارش‌ها</button><button class="primary" id="save20">خروجی CSV</button></div><div class="banner20"><small>سوابق ثبت‌شده در ۶۰ روز اخیر</small><h2 tabindex="-1" id="title20">فعالیت‌های '+safe(all[0].u.name)+'</h2><div>'+fa(all.length)+' رویداد · '+fa(new Set(all.map(z=>z.d)).size)+' روز فعال · '+fa(all.filter(z=>z.state).length)+' هشدار یا خطا</div></div><div class="tools20"><input class="control" type="search" id="search20" aria-label="جستجو در سوابق" placeholder="جستجوی فعالیت، کلاس یا موضوع…"><select class="control" id="kind20" aria-label="نوع رویداد"><option value="">همهٔ فعالیت‌ها</option>'+[...new Set(all.map(z=>z.cat))].map(k=>'<option>'+safe(k)+'</option>').join('')+'</select><label><input type="checkbox" id="alerts20"> فقط هشدار و خطا</label></div><div id="trail20" class="card"></div><div class="between"><button class="control" id="prev20">قبلی</button><small id="meta20"></small><button class="control" id="next20">بعدی</button></div>'
 function paint(){
  const start=page20*12
  $('trail20').innerHTML=filtered.slice(start,start+12).map((z,i)=>'<button class="entry20" data-event20="'+(start+i)+'"><span><b>'+safe(z.action)+'</b><small>'+safe(z.context)+(z.cl&&z.cl!==z.context?' · '+safe(z.cl):'')+'</small></span><span>'+safe(roles[z.u.r])+'</span><span>'+clock(z.tm)+' · '+clock(z.tm,true)+'</span>'+pill(z)+'</button>').join('')||'<div class="empty">رویدادی با این مشخصات پیدا نشد.</div>'
  $('prev20').disabled=!page20;$('next20').disabled=start+12>=filtered.length
  $('save20').disabled=!filtered.length
  $('meta20').textContent=filtered.length?fa(start+1)+' تا '+fa(Math.min(start+12,filtered.length))+' از '+fa(filtered.length):'۰ نتیجه'
 }
 function filter20(){
  page20=0
  filtered=all.filter(z=>(!$('alerts20').checked||z.state)&&(!$('kind20').value||$('kind20').value===z.cat)&&norm([z.action,z.cl,z.context,z.device,z.cat,z.key,fa(z.key)].join(' ')).includes(norm($('search20').value)))
  paint()
 }
 $('trail20').onclick=ev=>{let b=ev.target.closest('[data-event20]');if(b)detail(filtered[+b.dataset.event20],true)}
 $('save20').onclick=()=>downloadRows(filtered,false)
 $('prev20').onclick=()=>{page20--;paint();$('trail20').scrollIntoView()}
 $('next20').onclick=()=>{page20++;paint();$('trail20').scrollIntoView()}
 $('search20').oninput=$('alerts20').onchange=$('kind20').onchange=filter20
 $('back20').onclick=()=>{pane.hidden=true;pane.replaceChildren();main.hidden=head.hidden=false;window.scrollTo(0,restore)}
 paint();window.scrollTo(0,0);$('title20').focus({preventScroll:true})
}
function detail(x,personal=false){
 const pairs=(!personal&&mode===1)?[['نقش',roles[x.u.r]],['رویدادها',fa(x.n)],['هشدار و خطا',fa(x.alerts)],['آخرین فعالیت',x.action],['آخرین حضور',clock(x.tm)+'، '+clock(x.tm,true)]]:[['زمان',clock(x.tm)+'، '+clock(x.tm,true)],['نقش',roles[x.u.r]],['دسته',x.cat],['فعالیت',x.action],['موضوع',x.context],...(x.before?[['قبل',x.before],['بعد',x.after]]:[]),['دستگاه',x.device],['شناسهٔ رویداد',fa(x.key)]]
 dialog.innerHTML='<div class="between"><h2 id="modalTitle">'+((!personal&&mode===1)?'خلاصهٔ کاربر':'جزئیات رویداد')+'</h2><button class="close" aria-label="بستن">'+icon('x')+'</button></div><div class="between" style="border:0;padding:0">'+person(x)+((!personal&&mode===1)?'':pill(x))+'</div>'+pairs.map(([k,v])=>'<div class="between"><small>'+k+'</small><b>'+safe(v)+'</b></div>').join('')+((!personal&&mode===1)?'':'<p>'+x.info+'</p>')+'<button class="primary" id="history">تمام فعالیت‌های این کاربر</button>'
 dialog.querySelector('.close').onclick=()=>dialog.close()
 $('history').hidden=personal; $('history').onclick=()=>{dialog.close();openHistory(x)}
 dialog.showModal();dialog.scrollTop=0
}
function resetFilters(q='',uid=null){only=uid;role=-1;for(let s of ['cat','cls','status'])$(s).value='';$('query').value=q;render()}
for(let [id,arr] of [['cat',cats],['cls',classes]])$(id).innerHTML='<option value="">همه</option>'+arr.map(c=>'<option>'+safe(c)+'</option>').join('')
root.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset
 if('role'in d){role=+d.role;render()}
 if('page'in d){page=+d.page;table();$('listTitle').scrollIntoView({block:'start'})}
 if('tab'in d){mode=+d.tab;resetFilters()}
 if('row'in d)detail(shown[+d.row])
 if('reset'in d)resetFilters()
})


$('clear').onclick=()=>resetFilters()
$('toggle').onclick=()=>{let f=$('filters');f.hidden=!f.hidden;$('toggle').setAttribute('aria-expanded',!f.hidden)}
for(let id of ['period','cat','status','cls'])$(id).onchange=()=>render()
$('query').oninput=()=>{only=null;render()}
$('export').onclick=()=>downloadRows(list,mode===1)
function downloadRows(list,grouped){
 const data=grouped?[['نام','نقش','تعداد','هشدار و خطا','آخرین فعالیت'],...shown.map(x=>[x.u.name,roles[x.u.r],x.n,x.alerts,x.action])]:[['شناسه','نام','نقش','تاریخ','ساعت','شرح','موضوع','وضعیت','دستگاه'],...list.map(x=>[x.key,x.u.name,roles[x.u.r],clock(x.tm),clock(x.tm,true),x.action,x.context,states[x.state],x.device])]
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+data.map(r=>r.map(v=>'"'+String(v??'').replace(/^([\s]*[=+@-])/,"'$1").replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='arsha-activity.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
render()

}catch(err){if(rev===ver){v.innerHTML='<section class="card"><p>گزارش دریافت نشد. دسترسی فاندر را بررسی کن.</p><button id="retryAudit">تلاش مجدد</button></section>';$('retryAudit').onclick=()=>route('audit')}}
}
async function route(k){
 endFocus28()
 selectTab(k);reset();nav.innerHTML='';window.scrollTo(0,0)
 if(k==='practice'){home();return}
 for(let key of ['setup','reports','play'])$(key).hidden=true
 box.hidden=false
 if(founder&&['invite','people','directory','classes','moderation','telegram','original','control','audit','study30'].includes(k)&&!profileUser.admin)return elevate(k)
 if(['learn','mock','bulletin'].includes(k)||k==='issues'&&teacher||k==='control'&&founder)return extraPage(k)
 if(k==='study30')return founder?studyRoom30():route('home')
 if(k==='audit'&&founder)return auditView()
 if(k==='original'&&founder)return originalBank()
 if(k==='telegram'&&founder)return telegramPanel()
 if(k==='invite'&&founder)return invites()
 if(k==='directory'&&founder){v.innerHTML='<section class="card">'+button('openUsers','نمایش فهرست کاربران',true)+'</section>';click('openUsers',()=>$('admin').click());$('admin').click();return}
 if(k==='moderation'&&founder)return moderate()
 if(k==='people'&&admin)return people()
 if(k==='classes')return classPage()
 if(k==='home'||k==='profile'||k==='report'||k==='stars')return overviewPage(k)
 if(!room){v.innerHTML='<section class="card">هنوز کلاس و درسی تعیین نشده است. '+(admin?action('classes'):'')+'</section>';return}
 selectRoom()
 if(k==='roster')return rosterPage()
 if(k==='mine'||k==='create')return builder(k==='mine')
 if(k==='chat')return chat()
 return events()
}
function stats(list){return '<div class="grid stats">'+list.map(([i,t,val])=>`<div class="card stat flex"><span class="ico">${icon(i)}</span><div><small>${t}</small><b>${val}</b></div></div>`).join('')+'</div>'}
function trends(xs){return xs.length?'<div class="trend">'+xs.slice(0,7).reverse().map(x=>'<div style="height:'+Math.max(4,Math.min(100,+x))+'px"><small>'+fa(x)+'٪</small></div>').join('')+'</div>':'<p>با پایان اولین آزمون، نمودار پیشرفتت اینجا نمایش داده می‌شود.</p>'}
function classPage(){
 let rooms=schoolInfo.rooms||[]
 v.innerHTML='<div class="grid">'+(founder?'<section class="card"><h2>کلاس جدید</h2><label>نام کلاس<input id="classLabel" maxlength="35" placeholder="دوازدهم شبکه ۱"></label><label>درس<select id="classSub">'+Object.keys(courses).map(k=>opt(k,courses[k])).join('')+'</select></label><p>برای درس دوم، همین نام کلاس را با درس دیگری ثبت کن.</p>'+button('addClass','افزودن کلاس و درس',true)+'</section>':'')+'<section class="card"><h2>کلاس‌های مدرسه</h2>'+rooms.map((s,i)=>'<div class="row">'+esc(roomName(s))+button('room'+i,'شاگردان')+'</div>').join('')+action('people')+'</section></div>'
 if(founder)click('addClass',async()=>{let c=value('classLabel');if(!c||c.includes(':'))return msg('نام کلاس را بررسی کن.');let label=c+':'+value('classSub');await rpc('addClass',{room:label});room=label;await initSchool();configure();await route('classes');msg('کلاس و درس ثبت شد.')})
 rooms.forEach((s,i)=>click('room'+i,async()=>{room=s;await route('roster')}))
}
async function rosterPage(){
 let id=reset('در حال دریافت کارنامه‌ها…'),rows=await rpc('roster');if(id!==ver)return
 v.innerHTML='<section class="card"><h2>شاگردان کلاس</h2>'+(rows.map(x=>'<details><summary>'+esc(x.name)+' · '+fa(x.history.length)+' آزمون</summary>'+trends(x.history.map(z=>z.score))+x.history.map(z=>'<div class="row">'+esc(z.title)+'<bdi>'+fa(z.score)+'٪</bdi></div>').join('')+'</details>').join('')||'<p>هنوز دانش‌آموزی به این کلاس اختصاص داده نشده.</p>')+'</section>'
}
async function overviewPage(k){
 let id=reset('در حال دریافت اطلاعات…')
 if(k==='stars'){
 let marked=S&&Object.keys(S.flags||{}).filter(i=>S.flags[i])
 v.innerHTML='<section class="card"><h2>نشان‌های آخرین تمرین</h2>'+(marked?.length?marked.map(i=>button('star'+i,'سؤال '+fa(+i+1))).join(''):empty22('هنوز سؤالی نشان نکرده‌ای. برای مرور بعدی روی ستارهٔ سؤال بزن.'))+'</section>'
 marked?.forEach(i=>click('star'+i,()=>{S.i=+i;openPlay(!!S.done)}));return
 }
 let data=await rpc('overview');if(id!==ver)return;overview=data
 let tests=data.tests,personal=data.personal,now=Date.now(),live=tests.filter(x=>Date.parse(x.starts)<=now&&Date.parse(x.ends)>now),classes=new Set((schoolInfo.rooms||[]).map(x=>x.split(':')[0])),staff=admin||teacher
 const display=tests.filter(t=>Date.parse(t.ends)<=now||k!=='report')
 if(k==='home'){
  const rank=t=>Date.parse(t.ends)<=now?2:Date.parse(t.starts)>now?1:0
  display.sort((a,b)=>rank(a)-rank(b)||(rank(a)===2?Date.parse(b.ends)-Date.parse(a.ends):Date.parse(a.starts)-Date.parse(b.starts)))
 }
 const cards=(k==='home'?display.slice(0,4):display).map((t,i)=>`<div class="row"><div><h3>${esc(t.title)}</h3><small>${esc(roomName(t.room))} • ${fa(t.total)} سؤال<br>${date(t.starts)}${staff?' • '+fa(t.joined)+' شرکت‌کننده':''}</small></div>${button('test'+i,Date.parse(t.ends)<=now?'نتایج':Date.parse(t.starts)>now?'زمان شروع':staff?'نظارت':'ورود',Date.parse(t.ends)>now&&Date.parse(t.starts)<=now)}</div>`).join('')
 const historyCard='<section class="card"><h2>روند پیشرفت تمرین‌های من</h2>'+trends(personal.map(t=>t.percent))+(k==='home'?personal.slice(0,3):personal).map((t,i)=>'<div class="row"><div>'+esc(courses[t.module.split('-')[0]])+'<br><small>'+date(t.finished)+' · '+fa(t.total)+' سؤال</small></div><bdi>'+fa(t.percent)+'٪</bdi>'+(t.id?button('pdfHistory'+i,'دانلود PDF'):'')+'</div>').join('')+(S?.done?button('lastReport','آخرین پاسخنامهٔ این دستگاه'):'')+'</section>'
 const testsCard='<section class="card"><div class="between title"><h2>'+(k==='report'?'نتایج کلاسی':'وضعیت آزمون')+'</h2>'+action('events','همه','link')+'</div>'+(cards||empty22('هنوز آزمونی برای نمایش نداری.'))+'</section>'
 const plan32=dashboard32(schoolInfo.role,live.length,!!room)
 const quick='<section class="card stack quick quick32"><h2>'+plan32.label+'</h2>'+plan32.links.map(key=>action(key,esc(pages[key][0]))).join('')+'</section>'
 const metrics=stats(staff?[['users','دانش‌آموز',fa(data.students)],['book','کلاس',fa(classes.size)],['exam','آزمون کلاسی',fa(tests.length)],['live','در جریان',fa(live.length)]]:[['exam','تمرین‌های ثبت‌شده',fa(personal.length)],['chart','آخرین درصد',personal.length?fa(personal[0].percent)+'٪':'—'],['book','کلاس',fa(classes.size)],['live','در جریان',fa(live.length)]])
 const hour28=Number(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Tehran',hour:'2-digit',hourCycle:'h23'}).format(new Date()))
 const greeting32=(hour28>=5&&hour28<12?'صبح بخیر، ':hour28>=12&&hour28<17?'ظهر بخیر، ':hour28>=17&&hour28<21?'عصر بخیر، ':'سلام ')+esc(profileUser.alias)+'!'
 const intro='<section class="hero dash32"><div class="desc"><span class="role32">'+roles[schoolInfo.role]+'</span><h1>'+greeting32+'</h1><p>'+plan32.hint+'</p><div class="actions">'+action(plan32.primary)+action(plan32.second,pages[plan32.second][0],'alt')+'</div></div><div class="orbit32" aria-hidden="true">'+icon(plan32.symbol)+'</div></section>'
 let profile='<div class="card"><h2>'+esc(profileUser.alias)+'</h2><p><bdi>@'+esc(profileUser.handle)+'</bdi> · '+roles[schoolInfo.role]+'</p>'+(schoolInfo.rooms||[]).map(s=>'<span class="tag">'+esc(roomName(s))+'</span> ').join('')+'</div>'
 v.innerHTML='<div class="stack">'+(k==='home'?intro:k==='profile'?profile:'')+metrics+'<div class="grid lower">'+(k==='home'?(staff||student?testsCard:historyCard)+quick:historyCard+(staff||student?testsCard:quick))+'</div></div>'
 if(['home','report'].includes(k)&&(!staff||founder))insight22(k,id).catch(()=>{if(ver===id)msg('گزارش تکمیلی فعلاً در دسترس نیست.')})
 if(k==='profile'){let info=await plus('learn');if(ver!==id)return;avatars22(info);$('profileLine').firstElementChild.textContent=info.avatar||'📚';v.insertAdjacentHTML('afterbegin','<article>'+esc(info.avatar||'📚')+' '+esc(profileUser.alias)+' · '+fa(info.xp)+' امتیاز · هدف روزانه '+fa(info.goal)+'</article>')}
 if(k==='home'&&!staff){
 const next=display.find(t=>Date.parse(t.ends)>now)
 if(S&&!S.done){
  v.querySelector('.hero')?.insertAdjacentHTML('afterend','<section class="card row"><b>تمرین ناتمام · '+fa(count())+' از '+fa(S.list.length)+'</b>'+button('resume27','ادامهٔ تمرین',true)+'</section>')
  if($('resume27'))click('resume27',async()=>{await route('practice');if(S&&!S.done)openPlay(false)})
 }
 if(next&&student){
  v.querySelector('.hero')?.insertAdjacentHTML('afterend','<section class="card row upcoming27"><div><small>'+esc(roomName(next.room))+'</small><h3>'+esc(next.title)+'</h3><b id="count27"></b></div>'+button('go27','مشاهدهٔ آزمون',true)+'</section>')
  if($('go27')){
   click('go27',()=>{$('test0')?.click()})
   const tick=()=>{if(id!==ver||!$('count27'))return
    const wait=Date.parse(next.starts)-Date.now(),left=Date.parse(next.ends)-Date.now()
    $('count27').textContent=wait>0?'تا شروع '+duration(wait):left>0?'تا پایان '+duration(left):'پایان یافته'}
   tick();timer=setInterval(tick,1000)
  }
 }
 }
 if(k==='home'&&newsCache?.exam)v.insertAdjacentHTML('afterbegin','<article>تا کنکور · '+fa(Math.max(0,Math.round((Date.parse(newsCache.exam)-Date.parse(dayKey()))/86400000)))+' روز</article>')
 personal.forEach((t,i)=>{const el=$('pdfHistory'+i);if(el)el.onclick=()=>download23(t.id,el)})
 if($('lastReport'))click('lastReport',report)
 display.forEach((t,i)=>{if($('test'+i))click('test'+i,async()=>{room=t.room;await route('events');$('joinEvent'+t.id)?.scrollIntoView({block:'center'})})})
}



const activities30={study:'مطالعه',test:'تست خارج سایت',review:'مرور',video:'فیلم آموزشی',auto:'تمرین سایت'}
const duration30=n=>[Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(x=>String(x).padStart(2,'0')).join(':').replace(/\d/g,x=>fa(x))
const elapsed30=(r,now)=>r.since?Math.min(r.goal||86400,r.secs+Math.max(0,Math.floor((now-Date.parse(r.since))/1000))):r.secs
const fmt30=new Intl.DateTimeFormat('fa-IR',{timeZone:'Asia/Tehran',year:'numeric',month:'long',day:'numeric'}),day30=d=>fmt30.format(new Date(d+'T12:00:00Z'))
const clean30=s=>s.trim().replace(/[۰-۹٠-٩]/g,c=>String(c.charCodeAt(0)%16))
function collect30(data){
 const auto=data.auto.map(x=>({...x,activity:'auto',lesson:[...new Set(x.parts.map(k=>courses[k.split('-')[0]]||k))].join('، '),part:x.parts.map(k=>catalog[k]?mod(k):k).join('، '),note:x.percent==null?'':fa(x.percent)+'٪'}))
 return [...data.logs.filter(x=>x.done),...auto].sort((a,b)=>b.studied.localeCompare(a.studied))
}
function summary32(rows,days,today,scope,lesson){
 const end=Date.parse(today+'T00:00:00Z'),span=+days
 const filtered=rows.filter(x=>(!scope||x.activity===scope)&&(!lesson||x.lesson===lesson))
 function period(offset){
  const list=filtered.filter(x=>{
   const ago=(end-Date.parse(x.studied+'T00:00:00Z'))/86400000
   return ago>=span*offset&&(!span||ago<span*(offset+1))
  })
  const active=new Set(list.map(x=>x.studied)).size
  const manual=list.filter(x=>x.activity!=='auto'),auto=list.filter(x=>x.activity==='auto')
  const sum=(rows,k)=>rows.reduce((n,x)=>n+Number(x[k]||0),0)
  return {list,active,tests:sum(list,'tests'),time:sum(manual,'secs'),site:sum(auto,'secs')}
 }
 return {current:period(0),prior:span?period(1):null}
}
function compare32(current,prior,scope){
 const delta=(n,unit)=>n===0?'بدون تغییر':(n>0?'↑ ':'↓ ')+fa(Math.abs(n))+' '+unit
 const cell=(name,value,change)=>'<div><small>'+name+'</small><b>'+value+'</b>'+(prior?'<span>'+change+'</span>':'')+'</div>'
 const time=scope==='auto'?'site':'time',mean=Math.round(current[time]/(current.active||1)/60)
 return '<h3>'+(prior?'مقایسه با بازهٔ قبلی':'خلاصهٔ کل سوابق')+'</h3><div class="comparison32">'+
 cell('روز فعال',fa(current.active),delta(current.active-(prior?.active||0),'روز'))+
 cell('مجموع تست‌ها',fa(current.tests),delta(current.tests-(prior?.tests||0),'تست'))+
 cell(scope==='auto'?'میانگین تمرین در روز فعال':'میانگین مطالعه در روز فعال',fa(mean)+' دقیقه',delta(mean-Math.round((prior?.[time]||0)/(prior?.active||1)/60),'دقیقه'))+'</div>'
}
function advisor33(list,name,range,notes){
 const sum=(xs,k)=>xs.reduce((n,x)=>n+Number(x[k]||0),0)
 const manual=list.filter(x=>x.activity!=='auto'),online=list.filter(x=>x.activity==='auto')
 const rows=list.map(x=>'<tr><td>'+esc(day30(x.studied))+'</td><td>'+esc(x.lesson)+(x.part?'<br>'+esc(x.part):'')+'</td><td>'+esc(activities30[x.activity])+'</td><td dir="ltr">'+duration30(x.secs)+'</td><td>'+fa(x.tests)+(x.activity==='auto'?' از '+fa(x.total):'')+'</td><td>'+(x.activity==='auto'?esc(x.note||'—'):'—')+'</td>'+(notes?'<td>'+esc(x.activity==='auto'?'':x.note||'')+'</td>':'')+'</tr>').join('')
 return '<header><b>آرشا · گزارش مطالعه و تست</b><h1>'+esc(name)+'</h1><p>'+esc(range)+'</p></header><p>روزهای فعال · '+fa(new Set(list.map(x=>x.studied)).size)+'　 |　 زمان مطالعه و فعالیت · <bdi>'+duration30(sum(manual,'secs'))+'</bdi>　 |　 زمان تمرین سایت · <bdi>'+duration30(sum(online,'secs'))+'</bdi></p><p>تست خارج سایت · '+fa(sum(manual,'tests'))+'　 |　 پاسخ در آرشا · '+fa(sum(online,'tests'))+'　 |　 مجموع تست‌ها · '+fa(sum(list,'tests'))+'</p><table><thead><tr><th>تاریخ</th><th>درس و مبحث</th><th>فعالیت</th><th>زمان</th><th>تست زده</th><th>درصد</th>'+(notes?'<th>یادداشت</th>':'')+'</tr></thead><tbody>'+rows+'</tbody></table><p>تاریخ‌ها به وقت تهران هستند. زمان تمرین سایت از شروع تا تحویل است و وقفه‌ها را هم شامل می‌شود.</p>'
}
function printAdvisor33(html){
 $('advisor33')?.remove()
 const sheet=document.createElement('section')
 sheet.id='advisor33';sheet.dir='rtl';sheet.innerHTML=html
 document.body.append(sheet)
 const clean=()=>{sheet.remove();window.removeEventListener('afterprint',clean)}
 window.addEventListener('afterprint',clean)
 try{window.print()}catch(e){clean();throw e}
}
async function studyRoom30(){
 const version=reset('در حال دریافت سوابق…'),data=await plus('study30',{cmd:'list'})
 if(ver!==version||!founder)return
 const now=()=>Date.parse(data.now)+Date.now()-sync
 let sync=Date.now(),days='7',scope='',current=data.logs.find(x=>!x.done),busy30=false
 const today=()=>dayKey(now()),recent=n=>dayKey(now()-86400000*n)
 const lessons=[...new Set(collect30(data).map(x=>x.lesson))].sort((a,b)=>a.localeCompare(b,'fa'))
 v.innerHTML=`<div id="study30" class="stack">
 <section class="card" id="desk30"></section>
 <section class="card stack"><div class="between"><h2>دفتر فعالیت من</h2><div class="actions30">${button('advisorBtn33','گزارش مشاور · چاپ یا PDF',true)}${button('export30','خروجی اکسل')}</div></div><label class="notes33"><input type="checkbox" id="include33"> درج یادداشت‌های شخصی در گزارش مشاور و اکسل</label>
 <div class="pair30"><label>بازهٔ گزارش<select id="range30">${opt(1,'امروز')+opt(7,'۷ روز اخیر')+opt(30,'۳۰ روز اخیر')+opt(0,'همهٔ سوابق')}</select></label>
 <label>نوع فعالیت<select id="filter30">${opt('','همهٔ فعالیت‌ها')+Object.entries(activities30).map(a=>opt(...a)).join('')}</select></label></div>
 <label>درس گزارش<select id="lessonFilter32">${opt('','همهٔ درس‌ها')+lessons.map((l,i)=>opt(i,l)).join('')}</select></label>
 <div id="stats30"></div><div id="compare32" aria-live="polite"></div><div id="week30"></div><div id="bars30"></div><small>تمرین‌های شخصی پایان‌یافتهٔ سایت خودکار اضافه می‌شوند. زمان آن‌ها از شروع تا پایان تمرین است و جدا از زمان مطالعه حساب می‌شود.</small>
 <div id="rows30"></div></section></div>`
 const report32=()=>summary32(collect30(data),days,today(),scope,lessons[value('lessonFilter32')])
 const history=()=>report32().current.list
 function drawHistory(){
  const {current:period32,prior}=report32()
  $('compare32').innerHTML=compare32(period32,prior,scope)
  const list=period32.list,manual=list.filter(x=>x.activity!=='auto'),auto=list.filter(x=>x.activity==='auto'),sum=(rows,k)=>rows.reduce((n,x)=>n+x[k],0)
  $('stats30').innerHTML=stats([['book','زمان مطالعه و فعالیت',duration30(sum(manual,'secs'))],['exam','تست دستی',fa(sum(manual,'tests'))],['chart','پاسخ در سایت',fa(sum(auto,'tests'))],['live','زمان تمرین سایت',duration30(sum(auto,'secs'))]])
  const span32=days==='30'?30:7
  const series=Array.from({length:span32},(_,i)=>{
   const d=recent(span32-1-i),records=list.filter(x=>x.studied===d)
   return {d,t:sum(records.filter(x=>scope==='auto'||x.activity!=='auto'),'secs'),n:sum(records,'tests'),label:new Date(d+'T12:00:00Z').toLocaleDateString('fa-IR',{timeZone:'Asia/Tehran',weekday:'short'})}
  })
  function graph32(){
   const tests=value('series32')==='tests'
   const values=series.map(x=>tests?x.n:x.t),peak=Math.max(1,...values)
   $('chart32').innerHTML=series.map((x,i)=>'<button aria-label="'+day30(x.d)+' · '+fa(x.n)+' تست · '+duration30(x.t)+'" data-day32="'+i+'"><small>'+fa(tests?x.n:Math.round(x.t/60))+'</small><span style="height:'+Math.max(3,Math.round(86*values[i]/peak))+'px"></span><small>'+x.label+'</small></button>').join('')
   function detail(i){
    const x=series[i]
    $('detailDay32').textContent=day30(x.d)+' · '+fa(x.n)+' تست · '+(scope==='auto'?'تمرین سایت':'مطالعه')+' '+duration30(x.t)
    for(const b of $('chart32').children)b.setAttribute('aria-pressed',String(+b.dataset.day32===i))
   }
   $('chart32').onclick=ev=>{const b=ev.target.closest('button');if(b)detail(+b.dataset.day32)}
   detail(series.length-1);$('chart32').scrollLeft=-$('chart32').scrollWidth
  }
  $('week30').hidden=days==='1'
  $('week30').innerHTML='<div class="between"><b>'+fa(span32)+' روز اخیر</b><select id="series32" aria-label="معیار نمودار">'+opt('time',scope==='auto'?'دقیقهٔ تمرین سایت':'دقیقهٔ مطالعه')+opt('tests','تعداد تست')+'</select></div><div id="chart32"></div><p id="detailDay32" role="status"></p>'
  $('series32').onchange=graph32;graph32()
  const by=new Map()
  for(const x of manual)by.set(x.lesson,(by.get(x.lesson)||0)+x.secs)
  const max=Math.max(1,...by.values())
  $('bars30').innerHTML=[...by].sort((a,b)=>b[1]-a[1]).map(([k,t])=>'<div class="bar30"><span>'+esc(k)+'</span><bdi>'+duration30(t)+'</bdi><progress max="'+max+'" value="'+t+'"></progress></div>').join('')
  $('advisorBtn33').disabled=$('export30').disabled=!list.length
  $('rows30').innerHTML=list.map((x,i)=>`<article><div class="between"><b>${esc(x.lesson)} · ${esc(x.part)}</b><small>${day30(x.studied)}</small></div><div class="between"><span>${activities30[x.activity]} · <bdi>${duration30(x.secs)}</bdi> · ${fa(x.tests)} تست</span>${x.id?button('change30'+i,'ویرایش'):''}</div><p>${esc(x.note)}</p></article>`).join('')||empty22('در این بازه فعالیتی ثبت نشده.')
  list.forEach((x,i)=>{if(x.id)click('change30'+i,async()=>{
   if(busy30||!await ask26('فرم بالا برای ویرایش این فعالیت باز شود؟ تغییرات ثبت‌نشدهٔ فرم کنار می‌روند.'))return
   if(version===ver&&!busy30){desk(x);$('desk30').scrollIntoView({block:'start'})}
  })})
 }
 $('range30').value=days
 $('range30').onchange=$('lessonFilter32').onchange=$('filter30').onchange=()=>{days=value('range30');scope=value('filter30');drawHistory()}
 click('advisorBtn33',()=>{
  if(!founder||!profileUser.admin||version!==ver)return
  const range=['range30','filter30','lessonFilter32'].map(id=>$(id).selectedOptions[0].textContent).join(' · ')
  const label=range+' · '+(days==='0'?'تا '+day30(today()):day30(recent(+days-1))+' تا '+day30(today()))
  printAdvisor33(advisor33(history(),profileUser.alias,label,$('include33').checked))
 })
 click('export30',()=>excel22([['تاریخ شمسی','تاریخ میلادی','درس','پودمان یا مبحث','فعالیت','مدت (ثانیه)','مدت','تعداد تست پاسخ‌داده','یادداشت یا درصد'],...history().map(x=>[day30(x.studied),x.studied,x.lesson,x.part,activities30[x.activity],x.secs,duration30(x.secs),x.tests,x.activity==='auto'||$('include33').checked?x.note:''])],'Arsha-Study'))
 function setupQuiz33(){
  const key=Object.keys(courses).find(k=>courses[k]===value('lesson30'))
  const lesson=$('quizCourse33'),part=$('quizPart33'),amount=$('quizN33')
  lesson.innerHTML=Object.keys(courses).map(k=>opt(k,courses[k])).join('')
  lesson.value=key||'paye'
  function limit(){
   const cap=Math.min(40,catalog[part.value]?.[1]||0)
   amount.max=cap;amount.value=Math.min(+amount.value||10,cap)
   $('cap33').textContent='حداکثر '+fa(cap)+' سؤال'
  }
  function fill(){
   const mods=ids.filter(k=>k.startsWith(lesson.value+'-'))
   part.innerHTML=mods.map(k=>opt(k,mod(k)+' · '+catalog[k][0])).join('')
   const chosen=mods.find(k=>mod(k)===value('part30'))
   if(chosen)part.value=chosen
   limit()
  }
  lesson.onchange=fill;part.onchange=limit;fill()
  $('back33').onclick=()=>{$('quizPanel33').hidden=true;$('manual33').hidden=false;$('kind30').value='study';$('kind30').focus()}
  if(S?.study33&&!S.done){
   $('resume33').hidden=false
   $('resume33').onclick=()=>{if(version===ver&&!busy){clearInterval(timer);openPlay(false)}}
  }
  $('start33').onclick=async()=>{
   const n=Number(clean30(amount.value)),mk=part.value,mode=value('quizMode33'),err=$('quizErr33')
   if(busy||busy30||version!==ver)return
   if(!Number.isInteger(n)||n<1||n>Number(amount.max)||!ids.includes(mk)){err.textContent='تعداد تست را در محدودهٔ مجاز وارد کن.';amount.focus();return}
   if(S&&!S.done&&!await ask26('تمرین ناتمام فعلی با تمرین جدید جایگزین شود؟'))return
   if(busy||version!==ver)return
   busy=true;err.textContent='در حال دریافت سؤال‌ها…'
   const controls=[...$('quizPanel33').querySelectorAll('button,select,input')]
   controls.forEach(b=>b.disabled=true)
   try{
    if(S&&!S.done&&S.pending!==undefined)await commitChoice()
    if(version!==ver)return
    const opts={selection:'random',mods:[mk],mode,n,minutes:0,neg:mode==='exam',name:profileUser.alias}
    const result=await api({op:'start',...opts})
    S={...result,...opts,study33:true,course:mk.split('-')[0],i:0,flags:{},deadline:0}
    save()
    if(version===ver){clearInterval(timer);openPlay(false)}
   }catch(e){err.textContent=e.message||'شروع تمرین ممکن نشد.'}
   finally{busy=false;controls.forEach(b=>b.disabled=false)}
  }
 }
 function desk(existing){
  clearInterval(timer)
  const row=existing||{id:crypto.randomUUID(),rev:0,studied:today(),lesson:courses.paye,part:'',note:'',activity:'study',tests:0,secs:0,goal:0}
  const activeRow=!!existing&&!row.done,run=!!row.since
  const dates=Array.from({length:366},(_,i)=>recent(i));if(!dates.includes(row.studied))dates.push(row.studied)
  $('desk30').innerHTML=`<div class="clock30"><div><small>خصوصی · فقط فاندر</small><h2>${row.done?'ویرایش فعالیت':activeRow?'جلسهٔ مطالعه':'اتاق مطالعهٔ من'}</h2><span id="state30"></span></div><bdi id="watch30"></bdi></div><div id="manual33">
  <div class="pair30"><label>درس<input id="lesson30" list="subjects30" maxlength="100" autocomplete="off"><datalist id="subjects30">${Object.values(courses).map(x=>opt(x,x)).join('')}</datalist></label>
  <label>پودمان یا مبحث<input id="part30" list="parts30" placeholder="اختیاری" maxlength="80"><datalist id="parts30"></datalist></label>
  <label>نوع فعالیت<select id="kind30">${opt('study','مطالعه')+(!existing?opt('inside33','تست در آرشا'):'')+opt('test','تست خارج از سایت')+opt('review','مرور')+opt('video','فیلم آموزشی')}</select></label>
  <label>تاریخ شمسی · تهران<select id="day30" ${row.done?'':'disabled'}>${dates.map((d,i)=>opt(d,(i===0?'امروز · ':'')+day30(d))).join('')}</select></label>
  <label>تست خارج از سایت<input id="tests30" inputmode="numeric" maxlength="4"></label>
  ${row.done?'<label>اصلاح مدت به دقیقه<input id="mins30" inputmode="numeric" maxlength="4"></label>':''}
  </div><label>یادداشت<textarea rows="2" id="note30" maxlength="700" placeholder="امروز چی خوندی؟"></textarea></label>
  <div class="actions30">${row.done?button('cancel30','انصراف'):button('timer30',run?'مکث':activeRow?'ادامه':'شروع',!activeRow)}${activeRow?button('draft30','ذخیرهٔ موقت'):''}${existing?button('save30',row.done?'ذخیرهٔ تغییرات':'پایان و ذخیره',true):button('openQuiz33','تست در آرشا')}</div>
  <small id="help30">${row.done?'':activeRow?'تا زمان مکث یا پایان، زمان ثبت می‌شود؛ حتی با بستن صفحه. سقف هر جلسه ۲۴ ساعت است.':'شروع را بزن. بعد از مطالعه، پایان و ذخیره را بزن. برای تست داخل سایت از «تست در آرشا» استفاده کن.'}</small><p id="error30" role="alert"></p></div>
  ${existing?'':`<div id="quizPanel33" hidden><h3>تست در آرشا</h3><div class="pair30">
  <label>درس<select id="quizCourse33"></select></label><label>پودمان<select id="quizPart33"></select></label>
  <label>تعداد تست<input id="quizN33" inputmode="numeric" value="10"><small id="cap33"></small></label>
  <label>روش تمرین<select id="quizMode33"><option value="learn">آموزشی · بررسی هر پاسخ</option><option value="exam">آزمونی · با نمرهٔ منفی</option></select></label></div>
  <p>سؤال‌ها تصادفی‌اند. زمان از شروع تمرین تا تحویل محاسبه می‌شود. تعداد پاسخ‌ها، زمان و درصد پس از تحویل به دفترت اضافه می‌شوند.</p>
  <div class="actions30">${button('start33','شروع تست',true)}<button id="resume33" hidden>ادامهٔ تمرین ناتمام</button>${button('back33','بازگشت به مطالعه')}</div><p id="quizErr33" role="alert"></p></div>`}`
  if(!existing){
   const open=()=>{
    $('manual33').hidden=true;$('quizPanel33').hidden=false
    setupQuiz33();$('quizCourse33').focus()
   }
   $('openQuiz33').onclick=open
   $('kind30').onchange=()=>{if(value('kind30')==='inside33')open()}
  }
  const field={lesson30:row.lesson,part30:row.part,tests30:row.tests,day30:row.studied,kind30:row.activity,note30:row.note,mins30:Math.floor(row.secs/60)}
  for(let [k,x] of Object.entries(field))if($(k))$(k).value=x
  const fill=()=>{$('parts30').innerHTML=ids.filter(k=>courses[k.split('-')[0]]===value('lesson30')).map(k=>opt(mod(k),catalog[k][0])).join('')}
  $('lesson30').oninput=fill;fill()
  const minutes=()=>row.done?clean30(value('mins30')):String(field.mins30)
  const secs=()=>minutes()===String(field.mins30)?row.secs:Number(minutes())*60
  function tick(){
   if(version!==ver)return
   const t=run?elapsed30(row,now()):Math.min(86400,Math.max(0,secs()||0))
   $('watch30').textContent=duration30(t)
   $('state30').textContent=run?(t>=86400?'سقف ۲۴ ساعت · جلسه را ثبت کن':'زمان سپری‌شده'):activeRow?'زمان‌سنج متوقف است':row.done?'مدت ثبت‌شده':'آمادهٔ شروع'
  }
  if(row.done)$('mins30').oninput=tick
  tick();if(run)timer=setInterval(tick,1000)
  async function send(cmd){
   if(busy30)return
   const err=$('error30'),tests=clean30(value('tests30'))||'0',goal=row.goal
   if(!value('lesson30')){err.textContent='نام درس را وارد کن.';$('lesson30').focus();return}
   if(!/^\d+$/.test(tests)||+tests>5000){err.textContent='تعداد تست باید از صفر تا ۵۰۰۰ باشد.';return}
   if(!run&&(!/^\d*$/.test(minutes())||secs()>86400)){err.textContent='مدت باید بین صفر و ۱۴۴۰ دقیقه باشد.';return}
   if(cmd==='save'&&row.done&&!await ask26('تغییرات این فعالیت ذخیره شوند؟'))return
   if(version!==ver||busy30)return
   if(cmd==='save'&&!+tests&&!(run?elapsed30(row,now()):secs())){err.textContent='زمان یا تعداد تست را وارد کن.';return}
   const payload={cmd,id:row.id,rev:row.rev,lesson:value('lesson30'),part:value('part30'),activity:value('kind30'),studied:cmd==='start'?today():value('day30'),secs:secs(),goal,note:value('note30'),tests:+tests}
   busy30=true;err.textContent='در حال ثبت…'
   const inputs=[...$('desk30').querySelectorAll('button,input,textarea,select')].filter(e=>!e.disabled)
   inputs.forEach(e=>e.disabled=true)
   try{
    const out=await plus('study30',payload)
    if(version!==ver)return
    data.now=out.now;sync=Date.now()
    data.logs=[out.row,...data.logs.filter(x=>x.id!==out.row.id)]
    current=data.logs.find(x=>!x.done);busy30=false;desk(current)
    const selectedLesson=lessons[value('lessonFilter32')]
    lessons.splice(0,lessons.length,...new Set(collect30(data).map(x=>x.lesson)))
    $('lessonFilter32').innerHTML=opt('','همهٔ درس‌ها')+lessons.map((l,i)=>opt(i,l)).join('')
    if(lessons.includes(selectedLesson))$('lessonFilter32').value=String(lessons.indexOf(selectedLesson))
    drawHistory()
    toast22(cmd==='save'?'فعالیت در دفترت ثبت شد.':cmd==='start'||cmd==='resume'?'تایمر فعال شد.':'جلسه ذخیره شد.')
   }catch(e){if(version===ver){inputs.forEach(e=>e.disabled=false);err.textContent=e.message+' اگر پاسخ سرور نرسید، پیش از ثبت دوباره دفتر را باز کن.'}}
   finally{busy30=false}
  }
  if(existing)$('save30').onclick=()=>send('save')
  if(row.done)$('cancel30').onclick=()=>desk(current)
  else $('timer30').onclick=()=>send(run?'pause':activeRow?'resume':'start')
  if(activeRow)$('draft30').onclick=()=>send('draft')
 }
 desk(current);drawHistory()
}

function elevate(k){
 v.innerHTML='<section class="card stack"><h2>تأیید دسترسی فاندر</h2><p>برای مدیریت اطلاعات کاربران و دسترسی‌های حساس با همان حساب گوگل فاندر تأیید کن. بعد از تأیید به همین بخش برمی‌گردی.</p>'+button('authorize','تأیید با گوگل',true)+'<p id="reAuth"></p></section>'
 click('authorize',async()=>{sessionStorage.setItem('returnAcademy',k);await startGoogle();$('reAuth').textContent=$('googleNote').textContent})
}
async function invites(){
 let id=reset('در حال بررسی دعوت‌ها…'),rows=await rpc('invites');if(ver!==id)return
 v.innerHTML=`<div class="grid lower"><section class="card stack"><h2>افزودن کاربر</h2><p>یک شمارهٔ همراه ثبت کن. رمز موقت یک‌بار نمایش داده می‌شود و ۲۴ ساعت اعتبار دارد. کاربر باید در بخش ورود با رمز، شماره و رمز موقت را بنویسد. ثبت جیمیل در مرحلهٔ بعد است. پیامک خودکار ارسال نمی‌شود.</p><label>شماره همراه<input dir="ltr" id="invitePhone" inputmode="tel" autocomplete="off" placeholder="09xxxxxxxxx"></label>${button('createInvite','ساخت رمز موقت',true)}<div id="inviteResult"></div></section><section class="card stack"><h2>اولین ورود کاربر</h2><p>کاربر از کادر سمت چپ با شماره، رمز موقت و کد تصویر شروع می‌کند. بعد جیمیل، نام کاربری، نام مستعار و رمز شخصی را ثبت می‌کند. برای درخواست تأیید جیمیل، از فهرست کاربران لینک بساز و پیش‌نویس ایمیل را ارسال کن.</p><p>پس از تکمیل حساب، نقش اولیه «عضو» است. از بخش اعضا برای او نقش و کلاس مشخص کن.</p>${action('people')}</section></div><section class="card"><h2>دعوت‌های فعال</h2>${rows.map((t,i)=>'<div class="row"><bdi>'+esc(t.mobile)+'</bdi><small>تا '+date(t.expires)+'</small>'+button('revoke'+i,'لغو دعوت')+'</div>').join('')||'<p>دعوت فعالی نداری.</p>'}</section>`
 click('createInvite',async()=>{
 let phone=normalize(value('invitePhone'));if(!/^09\d{9}$/.test(phone))return msg('شمارهٔ همراه را درست وارد کن.')
 let a=await rpc('invite',{phone});if(id!==ver)return
 await invites();if(!$('inviteResult'))return
 $('inviteResult').innerHTML='<div class="sched"><bdi>'+esc(phone)+'</bdi><p>رمز موقت را در جای امن یادداشت کن.</p><bdi style="font: bold 17px monospace">'+esc(a.code)+'</bdi>'+button('hideCode','پنهان کردن')+'</div>'
 click('hideCode',()=>{$('inviteResult').replaceChildren()})
 })
 rows.forEach((t,i)=>click('revoke'+i,async()=>{if(await ask26('دعوت لغو شود؟')){await rpc('revokeInvite',{phone:t.mobile});await invites()}}))
}
async function moderate(){
 let id=reset(),a=await rpc('moderation');if(ver!==id)return
 v.innerHTML='<section class="card"><h2>اخطارها و محدودیت‌ها</h2><p>هر اخطار پس از هفت روز منقضی می‌شود. سومین اخطار فعال، ارسال را هفت روز می‌بندد. برای حذف پیام به گفت‌وگوی همان کلاس برو.</p>'+action('chat')+(a.map((t,i)=>'<div class="row"><b>'+esc(t.name)+'</b><span>'+fa(t.strikes)+' اخطار</span><small>'+(t.muted?'محدود تا '+date(t.muted):'انقضای اولین اخطار '+date(t.next_expiry))+'</small>'+button('clearStrike'+i,'رفع محدودیت و پاک کردن اخطارها')+'</div>').join('')||'<p>اخطار فعالی نیست.</p>')+'</section>'
 a.forEach((z,i)=>click('clearStrike'+i,async()=>{if(await ask26('اخطارهای این کاربر پاک شود؟')){await rpc('pardon',{target:z.uid});await moderate()}}))
}
async function inspectPaper(e,z,index=0){
 let id=reset('در حال دریافت پاسخ…'),q=await rpc('inspect',{event:e.id,target:z.target,index});if(id!==ver)return
 v.innerHTML='<section class="card"><h2>'+esc(z.name)+' · '+esc(e.name)+'</h2><small>سؤال '+fa(index+1)+' از '+fa(e.n)+'</small>'+question(q)+'<article>گزینهٔ درست '+fa(q.a)+' · پاسخ دانش‌آموز '+(q.value?fa(q.value):'نزده')+pic(q.sol)+(q.reason?'<p>'+esc(q.reason)+'</p>':explain(q))+'</article>'+(index?button('prevPaper','قبلی'):'')+(index+1<e.n?button('nextPaper','بعدی',true):'')+button('backScores','بازگشت به نتایج')+'</section>'
 if(index)click('prevPaper',()=>inspectPaper(e,z,index-1))
 if(index+1<e.n)click('nextPaper',()=>inspectPaper(e,z,index+1))
 click('backScores',()=>examBoard(e))
}

async function people(){
 let id=reset(),rows=await rpc('people');if(ver!==id)return
 if(founder)nav.innerHTML=action('invite')+action('directory')
 if(!rows.length){v.innerHTML='<div class="card">هنوز عضو دیگری برای تعیین نقش وجود ندارد.</div>';return}
 v.innerHTML='<datalist id="schoolClasses">'+[...new Set((schoolInfo.rooms||[]).map(t=>t.split(':')[0]))].map(t=>opt(t,t)).join('')+'</datalist><p>برای هر نفر می‌توانی چند ترکیب کلاس و درس تعیین کنی. نام یک کلاس را برای همه یکسان بنویس.</p>'+rows.map((p,i)=>`<details><summary>${esc(p.name)} · ${esc(p.handle)} · ${roles[p.kind]}</summary><select id="role${i}">${(founder?['member','manager','teacher','student']:['teacher','student']).map(k=>opt(k,roles[k])).join('')}</select>${founder?'<label id="scopeLabel'+i+'"><input id="inSchool'+i+'" type="checkbox" '+(p.inSchool?'checked':'')+'> عضو مدرسه باشد تا مدیر بتواند نقش بدهد</label>':''}<div id="pairs${i}"></div>${button('add'+i,'+ کلاس و درس')}${button('set'+i,'ذخیرهٔ نقش',true)}</details>`).join('')||'عضوی نیست.'
 rows.forEach((p,i)=>{
 let sel=$('role'+i);if(!founder&&p.kind==='member'){sel.insertAdjacentHTML('afterbegin','<option value="" disabled>تعیین نقش</option>');sel.value=''}else sel.value=p.kind
 function add(s=''){let el=document.createElement('div');el.className='r';el.innerHTML='<input placeholder="نام کلاس" maxlength="35"><select>'+Object.keys(courses).map(k=>opt(k,courses[k])).join('')+'</select><button>حذف ردیف</button>';el.children[0].setAttribute('list','schoolClasses');el.children[0].value=s.split(':')[0];el.children[1].value=s.split(':')[1]||'paye';el.lastChild.onclick=()=>el.remove();$('pairs'+i).append(el)}
 ;(p.rooms?.length?p.rooms:['']).forEach(add);click('add'+i,()=>add())
 sel.onchange=()=>{if(founder)$('scopeLabel'+i).hidden=sel.value!=='member';$('pairs'+i).hidden=$('add'+i).hidden=!['teacher','student'].includes(sel.value)};sel.onchange()
 click('set'+i,async()=>{let rooms=[...$('pairs'+i).children].map(el=>el.children[0].value.trim()+':'+el.children[1].value);if(!sel.value)return msg('نقش را انتخاب کن.');await rpc('assign',{uid:p.id,kind:sel.value,rooms,inSchool:founder&&$('inSchool'+i).checked});await initSchool();configure();await route('people');msg('دسترسی ذخیره شد.')})
 })
}
async function chat(attachment=null){
 let id=reset('<section class="talk"><div class="azHead">'+icon('chat')+'<div><b>'+esc(roomName(room))+'</b><small>گفت‌وگوی کلاس</small></div><span id="chatCount"></span></div><input type="search" id="findChat27" placeholder="جست‌وجو در پیام‌های اخیر" aria-label="جست‌وجو در پیام‌های اخیر"><div id="feed" tabindex="0" aria-label="پیام‌های کلاس"></div><button id="toLatest" hidden>پیام‌های جدید ↓</button>'+(schoolInfo.role==='manager'?'<div class="readOnly">گفت‌وگو برای مدیر فقط خواندنی است.</div>':'<div class="composer"><div id="attachPreview"></div><div id="quote"></div><div class="writeLine"><textarea id="chatBody" rows="1" maxlength="700" aria-label="پیام برای کلاس" placeholder="پیامت رو بنویس…"></textarea><button class="action" id="send">'+icon('send')+' ارسال</button></div><small><details><summary>قوانین گفت‌وگو</summary>سه اخطار در هفت روز، یک هفته محدودیت ارسال دارد.</details></small></div>')+'</section>'),parent=null,last=-1,fetching=false
 const bottom=()=>{let f=$('feed');f.scrollTop=f.scrollHeight;$('toLatest').hidden=true}
 const find27=()=>{
  const term=value('findChat27').toLowerCase()
  let total=0
  for(const el of $('feed').querySelectorAll('article')){
   el.hidden=!el.textContent.toLowerCase().includes(term)
   if(!el.hidden)total++
  }
  for(const el of $('feed').querySelectorAll('.talkDay'))el.hidden=!!term
  $('chatCount').textContent=fa(total)+(term?' نتیجه':' پیام اخیر')
 }
 $('findChat27').oninput=find27
 $('toLatest').onclick=()=>{$('findChat27').value='';find27();bottom()}
 $('feed').onscroll=()=>{let f=$('feed');if(f&&f.scrollHeight-f.scrollTop-f.clientHeight<45)$('toLatest').hidden=true}
 if(attachment&&$('chatBody')){$('attachPreview').innerHTML='<details open><summary>پیوست سؤال '+fa(attachment.index+1)+'</summary>'+question(attachment.q)+'</details>';$('chatBody').value='لطفاً این سؤال را توضیح می‌دهید؟'}
 async function readFeed(){
 if(fetching)return;fetching=true;try{
 let rows=await rpc('feed');if(id!==ver||last===rows.map(z=>z.id).join(','))return
 let list=$('feed'),pos=list.scrollTop,follow=last===-1||list.scrollHeight-pos-list.clientHeight<65
 last=rows.map(z=>z.id).join(',')
 $('chatCount').textContent=fa(rows.length)+' پیام اخیر'
 list.innerHTML=rows.map((z,i)=>{
 const day=i&&dayKey(Date.parse(z.sent))===dayKey(Date.parse(rows[i-1].sent))?'':'<div class="talkDay">'+new Date(z.sent).toLocaleDateString('fa-IR',{timeZone:'Asia/Tehran',weekday:'long',month:'long',day:'numeric'})+'</div>'
 const stamp=new Date(z.sent).toLocaleTimeString('fa-IR',{timeZone:'Asia/Tehran',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
 return day+`<article id="chat27-${i}" class="${z.mine?'mine':''}"><div class="bubbleInfo"><span class="who27">${esc((z.name||'؟').slice(0,1))}</span><b>${z.mine?'شما':esc(z.name)}</b><time>${stamp}</time></div>${z.quote?'<blockquote>'+esc(z.quote)+'</blockquote>':''}<div class="talkText" dir="auto">${esc(z.body)}</div>${z.question_number!=null?'<div id="attachment'+i+'">'+button('load'+i,'نمایش سؤال '+fa(z.question_number+1))+'</div>':''}<div class="bubbleActions">${$('chatBody')?button('reply'+i,'پاسخ'):''}${founder?button('remove'+i,'حذف پیام'):''}</div></article>`}).join('')||'<div class="azEmpty">'+icon('chat')+'هنوز پیامی در این کلاس نیست.</div>'
 find27()
 rows.forEach((z,i)=>{
  const quote=$('chat27-'+i).querySelector('blockquote')
  if(!quote||z.parent27==null)return
  const target=rows.findIndex(t=>t.id===z.parent27)
  if(target<0)return
  quote.tabIndex=0;quote.setAttribute('role','button');quote.title='رفتن به پیام اصلی'
  quote.onclick=()=>{$('findChat27').value='';find27();const el=$('chat27-'+target);el.scrollIntoView({block:'center'});el.classList.add('jump27');setTimeout(()=>el.classList.remove('jump27'),1800)}
  quote.onkeydown=ev=>{if(['Enter',' '].includes(ev.key)){ev.preventDefault();quote.click()}}
 })
 if(follow)bottom();else{list.scrollTop=pos;$('toLatest').hidden=false}
 rows.forEach((z,i)=>{
 if(founder)click('remove'+i,async()=>{if(!profileUser.admin)return elevate('moderation');if(await ask26('پیام حذف شود؟')){await rpc('remove',{message:z.id});last=-1;await readFeed()}})
 if(z.question_number!=null)click('load'+i,async()=>{let el=$('attachment'+i),q=await rpc('attachment',{message:z.id});el.innerHTML=question(q);el.scrollIntoView({block:'nearest'})})
 })
 if($('chatBody'))rows.forEach((z,i)=>click('reply'+i,()=>{parent=z.id;$('quote').innerHTML='<blockquote>'+button('cancelReply','×')+'<b>پاسخ به '+esc(z.name)+'</b> · '+esc(z.body)+'</blockquote>';click('cancelReply',()=>{parent=null;$('quote').innerHTML=''});$('chatBody').focus()}))
 }finally{fetching=false}}
 if($('chatBody')){click('send',async()=>{let body=value('chatBody');if(!body)return;let r
 const input=$('chatBody'),send=$('send')
 input.readOnly=true
 try{r=await rpc('send',{body,parent,event:attachment?.event,index:attachment?.index});send.innerHTML=icon('send')+' ارسال'}
 catch(err){send.textContent='تلاش دوباره';throw err}
 finally{input.readOnly=false}
 if(id!==ver)return
 if(r.mute||r.warning)return msg(r.mute?'محدود تا '+date(r.mute):r.warning>=3?'اخطار سوم، ارسال برای یک هفته بسته شد.':'پیام ارسال نشد. اخطار '+fa(r.warning)+' از ۳')
 $('chatBody').value='';parent=null;attachment=null;$('attachPreview').innerHTML='';$('quote').innerHTML='';last=-1;await readFeed()});$('chatBody').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('send').click()}}}
 timer=setInterval(()=>{if(!document.hidden)readFeed().catch(()=>msg('ارتباط چت قطع شد.'))},6000);await readFeed()
}
const question=q=>typed24(q)?prompt24(q,true):q.img?photo(q.img):'<h3>'+esc(q.stem)+'</h3>'+pic(q.pic)+q.choices.map((a,i)=>'<p>'+fa(i+1)+' · '+esc(a)+'</p>').join('')
function pic(s){return s&&/^[a-zA-Z0-9+/=]+$/.test(s)?'<img alt="پیوست" src="data:image/webp;base64,'+s+'">':''}
async function events(){
 let id=reset('در حال دریافت آزمون‌ها…'),list=await rpc('events');if(ver!==id)return
 if(active==='live')list=list.filter(t=>Date.parse(t.end)>Date.parse(t.now));let sync=performance.now(),now=()=>Date.parse(list[0]?.now)+performance.now()-sync
 const parts=(t,opt)=>new Date(t).toLocaleString('fa-IR',{timeZone:'Asia/Tehran',hourCycle:'h23',...opt}),hm=t=>parts(t,{hour:'2-digit',minute:'2-digit'})
 const phase=e=>now()>=Date.parse(e.end)?2:now()<Date.parse(e.start)?0:1
 const title=active==='live'?'نظارت زنده':'آزمون‌های کلاس'
 v.innerHTML='<div class="azHead">'+icon(active==='live'?'live':'exam')+'<div><b>'+esc(roomName(room))+'</b><small>'+title+' · ساعت تهران</small></div><div id="azStats"></div></div>'+ (list.map((e,i)=>`<article class="azCard" id="joinEvent${e.id}"><div class="azLine"><div class="azDate"><strong>${parts(e.start,{day:'numeric'})}</strong>${parts(e.start,{month:'long'})}</div><div class="azInfo"><h3>${esc(e.name)}</h3><small>${parts(e.start,{weekday:'long'})} · ${hm(e.start)} تا ${dayKey(Date.parse(e.start))===dayKey(Date.parse(e.end))?hm(e.end):date(e.end)}</small><div class="azTags"><span>${fa(e.n)} سؤال</span><span>${fa(Math.round((Date.parse(e.end)-Date.parse(e.start))/60000))} دقیقه</span><span>${e.neg?'با':'بدون'} نمره منفی</span></div></div><div class="azState"><b id="azBadge${i}"></b><div id="clock${i}"></div><progress aria-label="زمان سپری‌شده" max="100" id="azTime${i}"></progress></div></div><div class="azActions" id="azActions${i}">${button('join'+i,'ورود به آزمون',true)}${button('scores'+i,'نتایج')}${teacher?'<span id="controls'+i+'">'+button('extend'+i,'۵ دقیقه بیشتر')+button('stop'+i,'پایان برای همه')+'</span>':''}</div><div class="azResults" id="rank${i}"></div></article>`).join('')||'<div class="azEmpty">'+icon('exam')+(active==='live'?'آزمون در حال برگزاری یا پیش رو ندارید.':'هنوز آزمونی برای این کلاس ثبت نشده.')+'</div>')
 if(list.length&&active!=='live'){
 let days=[...new Set(list.map(e=>dayKey(Date.parse(e.start))))].sort()
 v.firstElementChild.insertAdjacentHTML('afterend','<section class="azCal"><b>تقویم آزمون‌ها</b>'+days.map((d,i)=>button('dayJump'+i,new Date(d+'T12:00:00+03:30').toLocaleDateString('fa-IR',{weekday:'short',year:'numeric',month:'short',day:'numeric'}))).join('')+'</section>')
 days.forEach((d,i)=>click('dayJump'+i,()=>$('joinEvent'+list.find(e=>dayKey(Date.parse(e.start))===d).id).scrollIntoView()))
 }
 function tick(){
 let counts=[0,0,0]
 list.forEach((e,i)=>{let state=phase(e);counts[state]++
 const card=$('joinEvent'+e.id),bar=$('azTime'+i)
 if(card.dataset.phase!==String(state)){
 card.dataset.phase=state;$('azBadge'+i).textContent=['پیش رو','در حال برگزاری','پایان‌یافته'][state];bar.hidden=state!==1
 }
 if(state===1)bar.value=Math.max(0,Math.min(100,100*(now()-Date.parse(e.start))/(Date.parse(e.end)-Date.parse(e.start))))
 let wait=Date.parse(e.start)-now(),ended=now()>=Date.parse(e.end),j=$('join'+i),s=$('scores'+i)
 if(teacher)$('controls'+i).hidden=wait>0||ended
 j.hidden=!student||ended&&Date.parse(e.reveal)>now()||(ended?!e.attempted:e.done);j.disabled=wait>0;j.textContent=ended?'مرور پاسخ‌ها':e.attempted?'ادامهٔ آزمون':'ورود به آزمون'
 s.hidden=student&&!ended;s.textContent=ended?'رتبه‌ها و درصدها':'نظارت'
 $('clock'+i).textContent=ended?(Date.parse(e.reveal)>now()?'انتشار پاسخ‌ها '+date(e.reveal):''):wait>0?'تا شروع '+duration(wait):e.done?'تحویل شد':'تا پایان '+duration(Date.parse(e.end)-now())
 });let stats=$('azStats');if(stats.dataset.n!==counts.join()){stats.dataset.n=counts.join();stats.innerHTML=counts.map((n,i)=>i===2&&active==='live'?'':'<span>'+fa(n)+' '+['پیش رو','در حال برگزاری','پایان‌یافته'][i]+'</span>').join('')}}
 tick();timer=setInterval(tick,1000)
 list.forEach((e,i)=>{
 if(teacher)for(let [prefix,op,t] of [['extend','extend','زمان آزمون ۵ دقیقه بیشتر شود؟'],['stop','endNow','آزمون برای همه پایان یابد و نتایج منتشر شود؟']])click(prefix+i,async()=>{if(await ask26(t)){await rpc(op,{event:e.id});await events()}})
 if(teacher){
 $('azActions'+i).insertAdjacentHTML('beforeend',button('copy'+i,'کپی آزمون')+button('release'+i,'زمان پاسخنامه')+(Date.parse(e.end)<=now()?button('omit'+i,'اصلاح نمره'):''))
 click('copy'+i,async()=>{let z=await plus('copy',{event:e.id});write('draft:'+room,z);builder(false,z)})
 click('release'+i,async()=>{let d=await input26('چند دقیقه پس از پایان، کلید منتشر شود؟ از ۰ تا ۴۳۲۰۰','0');if(d===null)return;if(!Number.isInteger(+d)||+d<0||+d>43200)throw Error('زمان را بررسی کن.');await plus('release',{event:e.id,delay:+d});await events()})
 if($('omit'+i))click('omit'+i,async()=>{let n=await input26('شمارهٔ سؤال را وارد کن تا از محاسبه کنار برود یا دوباره لحاظ شود. موارد حذف‌شده '+(e.omit.map(z=>z+1).join('، ')||'ندارد'));if(n&&await ask26('محاسبهٔ مجدد نمرات کلاس برای سؤال '+n+'؟')){await plus('omit',{event:e.id,index:+n-1});await events()}})
 }
 click('join'+i,async()=>{if(e.attempted||await ask26('در این آزمون، تغییر تب و قطع اتصال برای نظارت آموزشی ثبت می‌شود. بدون دوربین یا میکروفون. شروع می‌کنی؟'))return play(e)});click('scores'+i,()=>examBoard(e))
 const panel=$('joinEvent'+e.id),line=panel.querySelector('.azLine')
 line.tabIndex=0;line.setAttribute('role','button');line.setAttribute('aria-label','جزئیات آزمون '+e.name)
 function show(){
 if(id!==ver)return
 if(student&&now()<Date.parse(e.end)){
 if(now()<Date.parse(e.start))return msg('آزمون هنوز شروع نشده. زمان شروع '+date(e.start))
 if(e.done)return msg('پاسخ‌ها تحویل شده‌اند. رتبه‌ها پس از پایان آزمون نمایش داده می‌شوند.')
 return $('join'+i).click()
 }
 $('scores'+i).click()
 }
 panel.onclick=ev=>{if(!ev.target.closest('button,a,input,select,textarea')&&!window.getSelection()?.toString())show()}
 line.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();show()}}
 })
}
async function examBoard(e){
function teacherEntry(){
 const area=$('askArea20')
 if(!student||!ended||!e.attempted){area.hidden=true;return}
 area.hidden=false
 if(Date.parse(e.reveal)>Date.parse(e.now)){
 area.textContent='بعد از انتشار پاسخنامه در '+date(e.reveal)+' می‌تونی سؤال رو برای معلم بفرستی.'
 return
 }
 if($('ask20'))return
 area.innerHTML='<label>شمارهٔ سؤال<select id="pick20">'+Array.from({length:e.n},(_,i)=>'<option value="'+i+'">سؤال '+fa(i+1)+'</option>').join('')+'</select></label>'+button('ask20','از معلم بپرس',true)+'<small>پیش از ارسال، سؤال و متن پیام را در گفت‌وگوی کلاس می‌بینی.</small>'
 click('ask20',async()=>{
  const index=Number(value('pick20')),event=e.id
  const q=await rpc('get',{event,index})
  if(id!==ver)return
  selectTab('chat');await chat({event,index,q})
 })
}

 const id=reset(),staff=admin||teacher
 let rows=[],busy=false,ended=false,early=false,next=0,sync=performance.now()
 const time=()=>Date.parse(e.now)+performance.now()-sync
 const miss=z=>Math.max(0,e.n-z.answered),pct=x=>'<bdi dir="ltr">'+Number(x).toLocaleString('fa-IR',{maximumFractionDigits:2})+'٪</bdi>',sum=k=>rows.reduce((n,z)=>n+Number(z[k]||0),0)
 v.innerHTML=`<div class="board19"><div class="between">${button('bBack','→ فهرست آزمون‌ها')}${button('bRefresh','↻ به‌روزرسانی')}</div>
 <div class="azHead">${icon('live')}<div><small>${esc(roomName(room))} · ${fa(e.n)} سؤال</small><h2>${esc(e.name)}</h2></div><div style="margin-inline-start:auto"><b id="bTime"></b><small id="bStamp" role="status"></small></div></div>
 <div id="askArea20" hidden></div><div id="bStats"></div><div id="bTop"></div>
 <div class="card"><div class="btBar"><h3 id="bTitle">شرکت‌کنندگان</h3><input id="bQuery" type="search" placeholder="جستجوی نام…" aria-label="جستجوی نام">${staff?'<select id="bFilter" aria-label="فیلتر فعالیت"><option value="">همه</option><option value="done">تحویل داده</option><option value="open">تحویل نداده</option><option value="switches">خروج از صفحه</option><option value="drops">قطع اتصال</option></select><button id="bCsv" disabled>خروجی CSV</button>':''}</div><div id="bRows">در حال دریافت آمار…</div></div>
 ${staff?'<small>خروج از صفحه و قطع اتصال به‌تنهایی نشانهٔ تقلب نیستند. قطع اتصال در صورت گزارش مرورگر پس از اتصال مجدد ثبت می‌شود.</small>':''}</div>`
 click('bBack',async()=>{await events();$('joinEvent'+e.id)?.scrollIntoView({block:'center'})})
 const norm=t=>String(t).replace(/ي/g,'ی').replace(/ك/g,'ک').toLowerCase()
 function selected(){let q=norm(value('bQuery')),k=staff?value('bFilter'):''
 return rows.filter(z=>norm(z.name).includes(q)&&(!k||(k==='done'?z.done:k==='open'?!z.done:z[k]>0)))}
 function draw(){
 const a=selected()
 if(staff)$('bCsv').disabled=!a.length
 $('bTitle').textContent=(ended?'رتبه‌بندی':'شرکت‌کنندگان')+' · '+fa(a.length)
 $('bRows').innerHTML=a.map(z=>`<div class="btRow${z.mine?' self19':''}"><div class="btUser"><span>${ended?fa(z.rank):esc(String(z.name||'؟')[0])}</span><div><b>${esc(z.name)}${z.mine?' (شما)':''}</b><small>${ended?'رتبهٔ '+fa(z.rank):z.done?'تحویل داده':'آخرین فعالیت '+date(z.touched)}</small></div></div>
 ${staff||z.mine?'<div class="btTrack"><div class="between"><b>'+fa(z.answered)+' پاسخ</b><small>'+fa(miss(z))+' نزده</small></div><progress value="'+Number(z.answered)+'" max="'+Number(e.n)+'"></progress></div>':''}
 ${staff?['switches','drops'].map((k,i)=>'<div class="btFlag '+(z[k]>0?'btWarn':'')+'">'+icon(i?'live':'reset')+(i?' قطع اتصال ':' خروج از صفحه ')+' <b>'+fa(z[k]??0)+'</b></div>').join(''):''}
 ${ended?'<strong>'+pct(z.score)+'</strong>':''}${ended&&staff&&z.target?button('bp'+z.i,'پاسخ‌ها'):''}</div>`).join('')||'<div class="azEmpty">'+(rows.length?'نتیجه‌ای یافت نشد.':early?'آزمون هنوز شروع نشده.':'هنوز کسی شرکت نکرده.')+'</div>'
 if(ended&&staff)for(const z of a)if(z.target)click('bp'+z.i,()=>inspectPaper(e,z))
 }
 $('bQuery').oninput=draw
 if(staff){$('bFilter').onchange=draw;click('bCsv',()=>csv([['نام','پاسخ','نزده','خروج از صفحه','قطع اتصال','تحویل','رتبه','درصد'],...selected().map(z=>[z.name,z.answered,miss(z),z.switches,z.drops,z.done?'بله':'خیر',ended?z.rank:'',ended?z.score:''])]))}
 function render(){
 const n=rows.length,d=rows.filter(z=>z.done).length
 const stats=ended?[['شرکت‌کننده',fa(n)],['میانگین کلاس',n?pct(sum('score')/n):'—'],['بالاترین درصد',n?pct(rows[0].score):'—'],['تعداد سؤال',fa(e.n)]]:[['شرکت‌کننده',fa(n)],['تحویل داده',fa(d)],['تحویل نداده',fa(n-d)],['پیشرفت کل',n?pct(100*sum('answered')/(n*e.n)):'—']]
 $('bStats').innerHTML=stats.map(([k,x],i)=>'<div>'+icon(['users','chart','star','exam'][i])+'<span>'+k+'</span><strong>'+x+'</strong></div>').join('')
 $('bTop').innerHTML=ended&&n?'<h3>رتبه‌های برتر</h3><div class="btPod">'+[1,2,3].map(r=>{let g=rows.filter(z=>z.rank===r);return g.length?'<div data-r="'+r+'">'+icon('star')+' رتبهٔ '+fa(r)+'<strong>'+g.map(z=>esc(z.name)).join('، ')+'</strong>'+pct(g[0].score)+'</div>':''}).join('')+'</div>':staff&&!ended&&n?'<div class="btFlag">'+fa(sum('switches'))+' خروج از صفحه · '+fa(sum('drops'))+' قطع اتصال در مجموع</div>':''
 draw()
 }
 function tick(){let t=time();$('bTime').textContent=ended?'نتایج نهایی':t>=Date.parse(e.end)?'در انتظار نتایج':t<Date.parse(e.start)?'تا شروع '+duration(Date.parse(e.start)-t):'تا پایان '+duration(Date.parse(e.end)-t)}
 async function refresh(){
 if(busy||ver!==id)return
 busy=true;$('bRefresh').disabled=true
 try{
 const list=await rpc('events');if(ver!==id)return
 const fresh=list.find(x=>x.id===e.id)
 if(!fresh){clearInterval(timer);await events();return}
 e=fresh;sync=performance.now()
 const final=Date.parse(e.now)>=Date.parse(e.end);early=Date.parse(e.now)<Date.parse(e.start)
 if(!staff&&!final){await events();return}
 const a=early?[]:await rpc('scores',{event:e.id})
 if(id!==ver)return
 if(final&&a.some(z=>z.score==null))throw Error()
 ended=final
 a.sort((x,y)=>ended?y.score-x.score:String(x.name).localeCompare(String(y.name),'fa'))
 let rank=0
 rows=a.map((z,i)=>{if(!i||z.score!==a[i-1].score)rank=i+1;return {...z,i,rank}})
 render();teacherEntry();tick()
 if(teacher&&ended&&rows.length&&!$('dist22'))teacher22(e,rows,id)
 $('bStamp').textContent='به‌روز شده در '+new Date(e.now).toLocaleTimeString('fa-IR',{timeZone:'Asia/Tehran',hourCycle:'h23'})
 if(ended)clearInterval(timer)
 }catch(err){if(id===ver){$('bStamp').textContent='به‌روزرسانی انجام نشد';if(!rows.length)$('bRows').textContent='دریافت آمار ممکن نشد. دوباره تلاش کن.'}}
 finally{busy=false;next=performance.now()+10000;if(id===ver)$('bRefresh').disabled=false}
 }
 $('bRefresh').onclick=refresh
 timer=setInterval(()=>{if(id!==ver||document.hidden)return;tick();if(!ended&&performance.now()>=next)refresh()},1000)
 await refresh()
}
function duration(ms){let n=Math.max(0,Math.ceil(ms/1000));return [Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(x=>String(x).padStart(2,'0').replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d])).join(':')}
async function signal(signal){if(monitor)try{await rpc('signal',{...monitor,signal})}catch{}}
// One durable record per question. Also drain older single-answer records.
const flights27=new WeakMap()
function pending27(event){
 if(!vault)return []
 return [...vault.cache].filter(([key,x])=>key.startsWith('queued:')&&x?.event===event)
}
function enqueue27(event,index,value){
 const legacy='queued:'+event
 const key=read(legacy,null)?.index===index?legacy:legacy+':'+index
 return write(key,{event,index,value,room})
}
function flushAnswer(event){
 const owner=vault
 if(!owner)return Promise.reject(Error('ورود دوباره لازم است.'))
 let jobs=flights27.get(owner)
 if(!jobs)flights27.set(owner,jobs=new Map())
 if(jobs.has(event))return jobs.get(event)
 const job=Promise.resolve().then(async()=>{
  while(vault===owner&&!leaving){
   const pair=pending27(event)[0]
   if(!pair)return
   if(!navigator.onLine)throw Error('اتصال قطع است.')
   const [key,item]=pair
   await rpc('answer',item)
   if(vault!==owner||leaving)throw Error('حساب تغییر کرده است.')
   if(read(key,null)===item)await write(key,null)
  }
  throw Error('حساب تغییر کرده است.')
 }).finally(()=>{jobs.delete(event);if(vault===owner&&monitor?.event===event)monitor.repaint?.()})
 jobs.set(event,job)
 return job
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)signal('hide')})
window.addEventListener('offline',()=>{if(monitor){write('disconnected:'+monitor.event,true);monitor.repaint?.()}})
sendPending=async()=>{
 if(!vault)return
 const owner=vault
 for(const event of new Set([...vault.cache].filter(([k,z])=>k.startsWith('queued:')&&z?.event&&z.room).map(([,z])=>z.event))){
  if(vault!==owner||leaving)return
  try{await flushAnswer(event)}catch{}
 }
}
window.addEventListener('online',()=>{syncPractice22();if(monitor){signal('offline');write('disconnected:'+monitor.event,false);monitor.repaint?.()}sendPending().catch(()=>{})})
function answered27(q,event){
 const ids=new Set((q.answered27||[]).map(Number))
 for(const [,x] of pending27(event))x.value?ids.add(x.index):ids.delete(x.index)
 return ids
}
mapPractice31=drawMap27
function drawMap27(e,index,ids,flags,review,jump){
 let pending=new Set(),category=0
 const dlg=document.createElement('dialog')
 dlg.className='ui26 map27'
 dlg.setAttribute('aria-label','مرور سؤال‌ها')
 const count=Object.values(flags).filter(Boolean).length
 dlg.innerHTML='<h2>'+(review?'بازبینی قبل از تحویل':'نقشهٔ سؤال‌ها')+'</h2><p>'+fa(ids.size)+' پاسخ · '+fa(e.n-ids.size)+' نزده · '+fa(count)+' شک‌دار</p><div class="filters27"><button>همه</button><button>نزده</button><button>★ شک‌دار</button><button>در صف</button></div><div class="cells27"></div><small>✓ پاسخ داده‌ای · ★ شک‌دار · … در صف ارسال</small><footer><button>بازگشت</button>'+(review?'<button class="ok26">تحویل نهایی</button>':'')+'</footer>'
 document.body.append(dlg)
 const grid=dlg.querySelector('.cells27'),filters=[...dlg.querySelectorAll('.filters27 button')]
 function show(f){
  category=f
  pending=new Set(e.personal31?[]:pending27(e.id).map(([,z])=>z.index))
  filters[3].hidden=!!e.personal31
  filters[3].textContent='در صف · '+fa(pending.size)
  filters.forEach((b,j)=>b.setAttribute('aria-pressed',j===f))
  grid.replaceChildren()
  for(let i=0;i<e.n;i++){
   const a=ids.has(i)
   if(f===1&&a||f===2&&!flags[i]||f===3&&!pending.has(i))continue
   const b=document.createElement('button')
   b.textContent=fa(i+1)+(pending.has(i)?' …':a?' ✓':'')+(flags[i]?' ★':'')
   if(i===index)b.setAttribute('aria-current','step')
   b.className=(pending.has(i)?'waiting29 ':'')+(a?'filled27 ':'')+(flags[i]?'flag27 ':'')+(i===index?'here27':'')
   b.setAttribute('aria-label','سؤال '+fa(i+1)+(a?' پاسخ داده':' نزده')+(flags[i]?' شک‌دار':'')+(pending.has(i)?' در صف':''))
   b.onclick=()=>{dlg.close();if(i!==index)jump(i)}
   grid.append(b)
  }
  if(!grid.children.length)grid.innerHTML='<p role="status">'+['سؤالی وجود ندارد.','همهٔ سؤال‌ها را پاسخ داده‌ای.','سؤال شک‌دار نداری.','پاسخی در صف ارسال نیست.'][f]+'</p>'
 }
 if(e.personal31){
  dlg.classList.add('personal31')
  dlg.querySelector('small').textContent='برای بازگشت به سؤال، شماره‌اش را بزن. ✓ پاسخ داده‌ای · ★ نشان‌دار'
 }
 dlg.sync29=()=>{if(pending.size!==pending27(e.id).length){const pos=grid.scrollTop;show(category);grid.scrollTop=pos}}
 filters.forEach((b,j)=>b.onclick=()=>show(j));show(0)
 dlg.querySelector('footer button').onclick=()=>dlg.close()
 if(review){
  const submit=dlg.querySelector('.ok26')
  submit.disabled=true
  setTimeout(()=>{if(dlg.open)submit.disabled=false},650)
  submit.onclick=()=>{if(!submit.disabled)dlg.close('submit')}
 }
 return new Promise(resolve=>{dlg.onclose=()=>{dlg.remove();resolve(dlg.returnValue==='submit')};dlg.showModal()})
}
async function play(e,index=0,session=null){
 const event=e.id,owner=vault,group=room,serial=ver
 if(!session)session={cache:new Map(),active:0,changes:new Map(),lock:false}
 if(session.lock||owner!==vault)return
 const ticket=++session.active,valid=()=>serial===ver&&owner===vault&&group===room&&ticket===session.active
 const get=async i=>{
  const q=await rpc('get',{event,index:i,room:group})
  return {q,at:performance.now()}
 }
 let packet=session.cache.get(index)
 const first=!monitor||monitor.event!==event
 if(first){clearInterval(timer);reset27()}
 function reset27(){v.innerHTML='<div class="sk22" role="status" aria-label="دریافت سؤال"><i></i><i></i><i></i></div>'}
 if(packet&&performance.now()-packet.at>45000)packet=null
 if(!packet){
  if(!first&&$('onlineStatus'))$('onlineStatus').textContent='در حال دریافت سؤال '+fa(index+1)+'…'
  try{
   if(!navigator.onLine)throw Error('این سؤال هنوز روی دستگاه نیست. دوباره متصل شو.')
   packet=await get(index)
  }catch(err){
   if(valid()){
    if(first){v.innerHTML=button('again27','تلاش دوباره',true)+button('exit27','فهرست آزمون‌ها');click('again27',()=>play(e,index));click('exit27',events)}
    msg(err.message);monitor?.repaint?.()
   }
   return
  }
 }
 if(!valid())return
 let {q,at:sync}=packet,left=Date.parse(e.end)-Date.parse(q.now),done=left<=0
 if(!done&&performance.now()-sync>=left){session.cache.clear();return events()}
 if(!q.img&&q.stem&&Array.isArray(q.choices)&&!q.typed24)q={...q,typed24:true}
 document.querySelector('dialog.map27[open]')?.close()
 const id=reset(),current=()=>ver===id&&vault===owner&&room===group
 if(done)endFocus28()
 if(!done){
  session.cache.set(index,packet)
  for(const i of session.cache.keys())if(Math.abs(i-index)>1)session.cache.delete(i)
  if(index+1<e.n&&navigator.onLine&&!session.cache.has(index+1)&&!navigator.connection?.saveData&&left-performance.now()+sync>5000){
   setTimeout(()=>{if(current()&&navigator.onLine)get(index+1).then(r=>{if(current()&&Date.parse(r.q.now)<Date.parse(e.end))session.cache.set(index+1,r)}).catch(()=>{})},500)
  }
 }
 const jump=i=>{if(current())return play(e,i,session)}
 v.innerHTML='<div class="row"><b>سؤال '+fa(index+1)+' از '+fa(e.n)+'</b><b id="remain"></b></div>'+(typed24(q)&&!done?prompt24(q):question(q))+'<div id="answers" class="'+(typed24(q)?'choices24':'')+'">'+[1,2,3,4].map(k=>button('a'+k,k?(typed24(q)?fa(k)+' · '+choice24(q,k):fa(k)):'پاک کردن',Number(q.value)===k)).join('')+'</div>'+(done?'<article>کلید '+fa(q.a)+' · پاسخ شما '+(q.value?fa(q.value):'نزده')+pic(q.sol)+(q.reason?'<p>'+esc(q.reason)+'</p>':explain(q))+'</article>':'')+(done?'':button('a0','پاک کردن پاسخ'))+'<div class="row examNav27">'+(index?button('prevQ','قبلی'):'')+(index+1<e.n?button('nextQ','بعدی',true):'')+(done?button('askTeacher','از معلم بپرس',true)+button('leaveQ','بازگشت'):button('submitQ','بازبینی و تحویل'))+'</div>'
 if(!done){
 if(typed24(q))for(let k=1;k<=4;k++)$('a'+k).innerHTML=answerLabel29(q,k)
 const flags22=read('flags:'+event,{})
 v.insertAdjacentHTML('afterbegin','<div id="track22"><progress aria-label="پاسخ‌های آزمون" max="'+e.n+'"></progress><small></small>'+button('map27','نقشهٔ سؤال‌ها')+button('mark22',flags22[index]?'★ شک‌دار':'☆ علامت شک')+'</div>')
 v.querySelector('.examNav27').insertAdjacentHTML('beforebegin','<p role="status" id="onlineStatus"></p>')
 const started28=performance.now()
 examTools28($('track22').nextElementSibling)
 const ids=answered27(q,event)
 for(const [,x] of pending27(event))session.changes.set(x.index,x.value)
 let selected=Number(session.changes.get(index)??q.value??0)
 function repaint(){
  if(!current())return
  for(const [i,k] of session.changes)k?ids.add(i):ids.delete(i)
  updateTrack22(ids.size)
  for(let k=1;k<=4;k++){
   $('a'+k).classList.toggle('action',selected===k)
   $('a'+k).setAttribute('aria-pressed',selected===k)
  }
  const n=pending27(event).length
  $('a0').disabled=!selected
  $('onlineStatus').classList.toggle('pending29',!!n||!navigator.onLine)
  document.querySelector('dialog.map27[open]')?.sync29?.()
  $('onlineStatus').textContent=(navigator.onLine?'':'اتصال قطع است. ')+(n?fa(n)+' پاسخ در صف ارسال · پیش از پایان زمان متصل شو.':session.changes.size?'✓ پاسخ‌ها روی سرور ثبت شدند.':'خروج از صفحه و قطع اتصال ثبت می‌شود.')
 }
 monitor={event,index,repaint};repaint()
 if(read('disconnected:'+event,false)&&navigator.onLine){signal('offline');write('disconnected:'+event,false)}
 const syncNow=()=>flushAnswer(event).catch(()=>{if(current())toast22('ارسال کامل نشد. پاسخ‌های در صف را پیش از پایان زمان ثبت کن.','warn22')})
 if(pending27(event).length&&navigator.onLine)void syncNow()
 click('mark22',()=>{flags22[index]=!flags22[index];$('mark22').textContent=flags22[index]?'★ شک‌دار':'☆ علامت شک';return write('flags:'+event,flags22)})
 click('map27',()=>drawMap27(e,index,ids,flags22,false,jump))
 $('remain').textContent=duration(left-performance.now()+sync)
 let ticks=0;timer=setInterval(()=>{let t=left-performance.now()+sync;
 timeRing28($('remain'),t,Date.parse(e.end)-Date.parse(e.start))
 elapsed28(v.querySelector('.elapsed28'),started28)
 if(e&&Date.parse(e.end)-Date.parse(e.start)>=300000&&t>0&&t<=300000)warnTime22(event)
 if(++ticks%20===0&&!document.hidden){if(ticks%80===0)signal('ping');rpc('events').then(arr=>{let fresh=arr.find(x=>x.id===event);if(fresh&&id===ver){e.end=fresh.end;left=Date.parse(fresh.end)-Date.parse(fresh.now);sync=performance.now()}}).catch(()=>{})}if(ticks%16===0&&navigator.onLine&&pending27(event).length)void syncNow()
 if(t<=0){document.querySelector('dialog.lens31[open]')?.close();document.querySelector('dialog.map27[open]')?.close();session.cache.clear();events().catch(()=>msg('آزمون تمام شد.'));return}$('remain').textContent=duration(t)},500)
 for(let k=0;k<=4;k++)$('a'+k).onclick=()=>{
  if(!current()||session.lock||left-performance.now()+sync<=0)return
  selected=k;session.changes.set(index,k)
  const stored=enqueue27(event,index,k)
  repaint()
  stored.then(()=>{if(owner===vault&&navigator.onLine)void syncNow()})
 }
 click('submitQ',async()=>{
  if(!await drawMap27(e,index,ids,flags22,true,jump)||!current())return
  session.lock=true;session.active++;$('onlineStatus').textContent='در حال بررسی ثبت همهٔ پاسخ‌ها…'
  try{
   if(!navigator.onLine)throw Error('برای تحویل نهایی به اینترنت وصل شو.')
   await flushAnswer(event)
   if(!current())return
   if(pending27(event).length)throw Error('پاسخ در انتظار ثبت داری. دوباره تلاش کن.')
   const info=await rpc('get',{event,index})
   if(!current())return
   const confirmed=new Set((info.answered27||[]).map(Number))
   if(confirmed.size!==ids.size||[...ids].some(i=>!confirmed.has(i)))throw Error('تعداد پاسخ‌های ثبت‌شده متفاوت است. پیش از تحویل، دوباره وارد آزمون شو.')
   await rpc('submit',{event})
   if(!current())return
   session.cache.clear();await write('flags:'+event,null);if(current())await events()
  }finally{session.lock=false;if(current())repaint()}
 })
 }
 else{$('answers').hidden=true;v.insertAdjacentHTML('beforeend',button('objection','اعتراض به سؤال'));click('objection',()=>fileIssue({event,index}));click('leaveQ',events);click('askTeacher',async()=>{selectTab('chat');await chat({event,index,q})})}
 if(index)click('prevQ',()=>jump(index-1));if(index+1<e.n)click('nextQ',()=>jump(index+1))
}
function builder(mine=false,draft=null){
 let steps=i=>'<div class="steps">'+['تنظیمات','سؤال‌ها','بازبینی'].map((l,k)=>'<button disabled style="opacity:1" class="'+(k===i?'primary':k<i?'selected':'')+'">'+fa(k+1)+' · '+l+'</button>').join('')+'</div>'
 let modules=ids.filter(k=>k.split('-')[0]===room.split(':')[1]),module=modules[0],name='آزمون کلاسی',mins=15,n=10,neg=true,starts=null,items=[],pool=[],pins=[],method='mix',source='all',topics=[],day='',time='07:00'
 if(draft){module=draft.module;name=draft.name;n=draft.items.length;mins=draft.mins;neg=draft.neg;pins=draft.items.slice();method='manual'}
 const zone29='Asia/Tehran',iso29=t=>new Date(t+12600000).toISOString().slice(0,10)
 const stamp29=(d,t)=>d+'T'+t+':00+03:30'
 const label29=t=>new Date(t).toLocaleString('fa-IR',{timeZone:zone29,weekday:'long',year:'numeric',month:'long',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
 function summary29(start,duration){
  if(!Number.isInteger(duration)||duration<1||duration>180)return 'مدت آزمون باید بین ۱ و ۱۸۰ دقیقه باشد.'
  if(!start)return 'شروع با تأیید نهایی · '+fa(duration)+' دقیقه فرصت پاسخ‌گویی'
  return 'شروع · '+label29(start)+'\nپایان · '+label29(Date.parse(start)+duration*60000)
 }
 function schedule29(){
  const nums=n=>Array.from({length:n},(_,i)=>opt(String(i).padStart(2,'0'),fa(i).padStart(2,'۰'))).join('')
  return `<section id="schedule29" aria-label="زمان برگزاری">
  <strong>زمان برگزاری</strong> <small>به وقت تهران · ۲۴ ساعته</small>
  <div class="pair29"><button id="instant29">شروع با انتشار</button><button id="later29">زمان‌بندی</button></div>
  <div id="picker29" hidden>
   <div><div class="months29"><button id="prevMonth29" aria-label="ماه قبل">→</button><strong id="month29" aria-live="polite"></strong><button id="nextMonth29" aria-label="ماه بعد">←</button></div>
   <div id="days29"></div></div>
   <div><div class="pair29"><button id="today29">امروز</button><button id="tomorrow29">فردا</button></div>
   <div class="clock29" dir="ltr"><label>ساعت<select id="hour29">${nums(24)}</select></label><span>:</span><label>دقیقه<select id="minute29">${nums(60)}</select></label></div>
   <div class="pair29">${['07:00','08:30','14:00','18:00'].map((t,i)=>'<button dir="ltr" id="slot29'+i+'">'+t.replace(/\d/g,x=>fa(x))+'</button>').join('')}</div></div>
  </div><output id="range29" aria-live="polite"></output></section>`
 }
 function bind29(){
  const base=Date.now(),months=new Map(),dates=[]
  for(let i=0;i<90;i++){
   const d=iso29(base+i*86400000),noon=new Date(d+'T12:00:00Z')
   const fmt=o=>noon.toLocaleDateString('fa-IR',{timeZone:zone29,...o})
   const m=fmt({month:'long',year:'numeric'})
   if(!months.has(m))months.set(m,[])
   const item={d,m,weekday:(noon.getUTCDay()+1)%7,num:fmt({day:'numeric'}),full:fmt({day:'numeric',month:'long',weekday:'long',year:'numeric'})}
   months.get(m).push(item);dates.push(item)
  }
  const titles=[...months.keys()]
  let planned=!!day,choice=dates.find(x=>x.d===day)||dates[1],page=titles.indexOf(choice.m)
  const setTime=t=>{[$('hour29').value,$('minute29').value]=t.split(':')}
  setTime(time)
  function refresh(){
   day=planned?choice.d:'';time=value('hour29')+':'+value('minute29')
   starts=day?stamp29(day,time):null
   const bad=planned&&Date.parse(starts)<=Date.now()
   $('range29').textContent=bad?'این ساعت گذشته است. ساعت دیگری یا روز بعد را انتخاب کن.':summary29(starts,+value('minQ'))
   $('range29').classList.toggle('bad29',bad)
   $('picker29').hidden=!planned
   const press=(id,on)=>$(id).setAttribute('aria-pressed',String(on))
   press('instant29',!planned);press('later29',planned)
   press('today29',choice===dates[0]);press('tomorrow29',choice===dates[1])
   ;['07:00','08:30','14:00','18:00'].forEach((t,i)=>press('slot29'+i,t===time))
   return !bad
  }
  function pick(x){choice=x;page=titles.indexOf(x.m);render();refresh()}
  function render(){
   const group=months.get(titles[page])
   $('month29').textContent=titles[page]
   $('prevMonth29').disabled=!page;$('nextMonth29').disabled=page===titles.length-1
   $('days29').innerHTML=['ش','ی','د','س','چ','پ','ج'].map(w=>'<small>'+w+'</small>').join('')+
    group.map((x,i)=>`<button id="date29${i}" style="grid-column:${x.weekday+1}" aria-pressed="${choice===x}" aria-label="${x.full}" ${x===dates[0]?'aria-current="date"':''}>${x.num}</button>`).join('')
   group.forEach((x,i)=>$('date29'+i).onclick=()=>{pick(x);$('date29'+i).focus({preventScroll:true})})
  }
  $('prevMonth29').onclick=()=>{page--;render()};$('nextMonth29').onclick=()=>{page++;render()}
  $('instant29').onclick=()=>{planned=false;refresh()};$('later29').onclick=()=>{planned=true;pick(choice)}
  $('today29').onclick=()=>pick(dates[0]);$('tomorrow29').onclick=()=>pick(dates[1])
  ;['07:00','08:30','14:00','18:00'].forEach((t,i)=>$('slot29'+i).onclick=()=>{setTime(t);refresh()})
  $('hour29').onchange=$('minute29').onchange=$('minQ').oninput=refresh
  render();refresh();return refresh
 }
 let level29="0",budget29=new Map()
 function modulePicker(){return '<label>پودمان<select id="module">'+modules.map(k=>opt(k,fa(k.split('-')[1])+' · '+catalog[k][0])).join('')+'</select></label>'}
 function first(){
 reset(steps(0)+'<h3>مشخصات آزمون</h3>'+modulePicker()+'<label>نام آزمون<input id="nameQ" maxlength="70"></label><div class="r"><label>تعداد سؤال (۱ تا ۴۰)<input type="number" id="nQ" inputmode="numeric" min="1" max="40" value="'+n+'"></label><label>مدت به دقیقه (۱ تا ۱۸۰)<input type="number" id="minQ" inputmode="numeric" min="1" max="180" value="'+mins+'"></label></div><label><input id="negQ" type="checkbox"> نمره منفی</label>'+schedule29()+button('chooseQ','انتخاب سؤال‌ها ←',true))
 if(read('draft:'+room,null)){v.insertAdjacentHTML('afterbegin',button('resumeDraft','ادامهٔ آخرین پیش‌نویس این کلاس'));click('resumeDraft',()=>builder(false,read('draft:'+room,null)))}
 $('nameQ').value=name;$('module').value=module;$('negQ').checked=neg;const checkTime=bind29()
 click('chooseQ',async()=>{if(module!==value('module')){pins=[];topics=[];level29="0";budget29.clear()}module=value('module');name=value('nameQ');mins=+value('minQ');n=+value('nQ');neg=$('negQ').checked;if(!checkTime())return $('range29').scrollIntoView({block:'center'})
 for(const [key,invalid,hint] of [['nameQ',!name,'نام آزمون را وارد کن.'],['nQ',!Number.isInteger(n)||n<1||n>40,'بین ۱ تا ۴۰ سؤال انتخاب کن.'],['minQ',!Number.isInteger(mins)||mins<1||mins>180,'مدت باید بین ۱ و ۱۸۰ دقیقه باشد.']]){
 if(invalid){$(key).focus();$(key).setAttribute('aria-invalid','true');$(key).oninput=()=>{$(key).removeAttribute('aria-invalid');msg('');checkTime()};return msg(hint)}
 }
 if(starts&&!(Date.parse(starts)>Date.now()))return msg('زمانی در آینده انتخاب کن.')
 await second()})
 }
 async function file(id){
 let z=$(id).files[0];if(!z)return ''
 if(!/\.webp$/i.test(z.name)||z.type!=='image/webp'||z.size>180000)throw Error('تصویر WebP تا ۱۸۰ کیلوبایت مجاز است.')
 let img=await createImageBitmap(z);img.close()
 return new Promise((ok,no)=>{let r=new FileReader;r.onload=()=>ok(r.result.split(',')[1]);r.onerror=no;r.readAsDataURL(z)})
 }
 function createQ(){
 reset('<h3>سؤال جدید · '+esc(catalog[module][0])+'</h3>'+['مبحث','صورت سؤال','گزینه ۱','گزینه ۲','گزینه ۳','گزینه ۴','توضیح پاسخ'].map((l,i)=>'<label>'+l+'<input id="field'+i+'"></label>').join('')+'<label>گزینه صحیح<select id="keyQ">'+[1,2,3,4].map(i=>opt(i,fa(i))).join('')+'</select></label><p>فقط WebP تا ۱۸۰ کیلوبایت · <a target="_blank" rel="noopener noreferrer" href="https://squoosh.app/">تبدیل رایگان با Squoosh</a></p><label>عکس سؤال<input type="file" id="picQ" accept=".webp"></label><label>عکس جواب<input type="file" id="solQ" accept=".webp"></label>'+button('saveQ',mine?'ذخیره':'ذخیره و افزودن به آزمون',true)+button('returnQ','بازگشت'))
 click('returnQ',second);click('saveQ',async()=>{let data={module,topic:value('field0'),stem:value('field1'),choices:[2,3,4,5].map(k=>value('field'+k)),key:+value('keyQ'),reason:value('field6'),pic:await file('picQ'),sol:await file('solQ')}
 if(!data.topic||!data.stem||data.choices.some(x=>!x)||new Set(data.choices).size!==4)return msg('مبحث، متن و چهار گزینهٔ متفاوت را کامل کن.')
 let q=await rpc('new',data);if(!mine){pins.push(q.id);if(method==='random')method='mix';n=Math.max(n,pins.length)}topics=[];source='all';await second()})
 }
 async function showQ(el,it){let q=await rpc('image',{module,q:it.id});el.innerHTML=question(q)+'<small>پاسخ درست · '+fa(q.a)+'</small>'}
 async function second(){
 let id=reset('در حال بارگیری فهرست…');pool=await rpc('bank',{module})||[];if(id!==ver)return;pins=pins.filter(t=>pool.some(q=>q.id===t))
 let names=[...new Set(pool.filter(q=>!mine||q.mine).map(q=>q.topic))]
 v.innerHTML=(mine?'<h3>سؤال‌های من</h3>'+modulePicker():steps(1)+'<h3>انتخاب '+fa(n)+' سؤال</h3><div class="r"><label>روش<select id="methodQ">'+opt('mix','ترکیبی')+opt('random','تصادفی')+opt('manual','دستی')+'</select></label><label>منبع<select id="sourceQ">'+opt('all','همه')+opt('base','بانک سؤال')+opt('mine','سؤال‌های من')+'</select></label></div><small id="hintQ"></small>')+button('newQ','＋ سؤال جدید')+'<details open><summary>فیلتر مبحث</summary><div id="tagsQ">'+button('clearQ','همه')+names.map((t,i)=>button('topic'+i,t)).join('')+'</div></details><div id="pinsQ"></div><div id="qList"></div>'+(mine?'':'<div class="sticky"><b id="totQ" role="status"></b><div>'+button('priorQ','قبلی')+button('reviewQ','پیش‌نمایش',true)+'</div></div>')
 click('newQ',createQ)
 if(!mine){
 $('qList').insertAdjacentHTML('beforebegin','<details id="budgetPanel29"><summary>بودجه‌بندی دقیق مباحث</summary><p>برای هر مبحث حداقل تعداد دلخواه را بنویس. بقیهٔ آزمون با فیلترهای انتخابی تکمیل می‌شود.</p>'+names.map((t,i)=>'<label>'+esc(t)+'<input type="number" min="0" max="40" value="0" id="budget'+i+'"></label>').join('')+'</details>')
 $('methodQ').parentNode.insertAdjacentHTML('afterend','<label>سختی<select id="difficulty">'+['همه','آسان','متوسط','سخت','خیلی سخت'].map((a,i)=>opt(i,a)).join('')+'</select></label>');$('difficulty').value=level29;$('difficulty').onchange=()=>{level29=value('difficulty');drawPool()}
 names.forEach((t,i)=>{let input=$('budget'+i);input.value=budget29.get(t)??'0';input.oninput=()=>{budget29.set(t,input.value);tally()}})}
 function filtered(){return pool.filter(q=>(mine||!+value('difficulty')||q.difficulty===+value('difficulty'))&&(mine?q.mine:source==='all'||q.mine===(source==='mine'))&&(!topics.length||topics.includes(q.topic)))}
 function tally(){
 if(mine)return
 let chosen=method==='random'?[]:pins
 const available=filtered(),open=n-chosen.length,free=available.filter(q=>!chosen.includes(q.id)).length
 $('budgetPanel29').hidden=method==='manual'
 let warn=open<0?'تعداد انتخاب اضافه · '+fa(-open):method==='manual'&&open?'باقی‌مانده · '+fa(open):method!=='manual'&&free<open?'کمبود سؤال · '+fa(open-free):''
 $('totQ').textContent=fa(available.length)+' نتیجه · '+fa(chosen.length)+' دستی · '+(warn||(open?fa(open)+' تصادفی':'انتخاب کامل'))
 $('totQ').classList.toggle('bad29',!!warn)
 $('reviewQ').disabled=!!warn
 $('hintQ').textContent=method==='mix'?'انتخاب‌های دستی ثابت‌اند. بقیه از نتایج فیلتر به‌صورت تصادفی پر می‌شوند.':method==='manual'?'همهٔ سؤال‌ها را علامت بزن.':'از مباحث فیلترشده به صورت متوازن انتخاب می‌شود.'
 $('pinsQ').innerHTML=chosen.length?'<details><summary>انتخاب‌های ثابت</summary>'+chosen.map((k,i)=>button('del'+i,'× '+pool.find(q=>q.id===k).label)).join('')+'</details>':''
 chosen.forEach((k,i)=>click('del'+i,()=>{pins=pins.filter(t=>t!==k);drawPool()}))
 }
 function drawPool(){
 names.forEach((t,i)=>$('topic'+i).classList.toggle('active',topics.includes(t)));$('clearQ').classList.toggle('active',!topics.length)
 let arr=filtered();$('qList').innerHTML=arr.map((q,i)=>'<article>'+(!mine&&method!=='random'?'<label><input type="checkbox" id="pin'+i+'" '+(pins.includes(q.id)?'checked':'')+'> انتخاب</label>':'')+'<small>'+esc(q.topic)+(q.mine?' · سؤال من':'')+'</small><details id="see'+i+'"><summary>'+fa(i+1)+' · '+esc(q.label)+'</summary><div></div></details></article>').join('')||'<p>سؤالی پیدا نشد.</p>'
 arr.forEach((q,i)=>{let el=$('see'+i);el.ontoggle=safe(async()=>{if(el.open&&!el.lastChild.innerHTML)await showQ(el.lastChild,q)})
 if($('pin'+i))$('pin'+i).onchange=ev=>{pins=ev.target.checked?pins.concat(q.id):pins.filter(k=>k!==q.id);tally()}})
 tally()}
 names.forEach((t,i)=>click('topic'+i,()=>{topics=topics.includes(t)?topics.filter(x=>x!==t):topics.concat(t);drawPool()}));click('clearQ',()=>{topics=[];drawPool()})
 if(mine){$('module').value=module;$('module').onchange=safe(async()=>{module=value('module');topics=[];await second()})}
 else{
 $('methodQ').value=method;$('sourceQ').value=source;$('methodQ').onchange=$('sourceQ').onchange=()=>{method=value('methodQ');source=value('sourceQ');drawPool()}
 click('priorQ',first);click('reviewQ',async()=>{
 items=method==='random'?[]:pins.slice();let rest=filtered().filter(q=>!items.includes(q.id))
 if(items.length>n||items.length+rest.length<n||method==='manual'&&items.length!==n)return msg('تعداد انتخاب‌ها یا محدودهٔ فیلتر را بررسی کن.')
 let by=new Map(pool.map(q=>[q.id,q.topic]))
 if(method!=='manual')for(let [z,t] of names.entries()){
 let min=+value('budget'+z),need=Math.max(0,min-items.filter(k=>by.get(k)===t).length),arr=rest.filter(q=>q.topic===t)
 if(!Number.isInteger(min)||min<0||need>arr.length||items.length+need>n){$('budgetPanel29').open=true;$('budget'+z).focus();return msg('بودجه یا فیلتر مبحث '+t+' را بررسی کن.')}
 while(need-->0){let a=arr.splice(Math.floor(Math.random()*arr.length),1)[0];items.push(a.id);rest=rest.filter(q=>q!==a)}
 }
 while(items.length<n){let freq=t=>items.filter(k=>by.get(k)===t).length,min=Math.min(...rest.map(q=>freq(q.topic))),opts=rest.filter(q=>freq(q.topic)===min),q=opts[Math.floor(Math.random()*opts.length)];items.push(q.id);rest=rest.filter(x=>x!==q)}
 await reviewSheet()})}
 drawPool()
 }
 async function reviewSheet(){
 let id=reset(steps(2)+'<h3>بازبینی نهایی</h3><article>'+esc(name)+' · '+esc(roomName(room))+' · '+esc(catalog[module][0])+'<p>'+fa(n)+' سؤال · '+fa(mins)+' دقیقه · '+(neg?'با':'بدون')+' نمره منفی</p>'+'<div class="reviewTime29">به وقت تهران\n'+summary29(starts,mins)+'</div>'+'</article>'+button('editTime29','ویرایش زمان')+button('editQ','ویرایش انتخاب‌ها')+items.map((_,i)=>'<article>سؤال '+fa(i+1)+'<div id="view'+i+'">در حال بارگیری…</div></article>').join('')+button('publishQ','تأیید و انتشار در کلاس',true))
 v.insertAdjacentHTML('afterbegin',button('saveDraft','ذخیرهٔ پیش‌نویس روی این دستگاه'));click('saveDraft',async()=>{if(await write('draft:'+room,{module,name,mins,neg,items}))msg('برای ادامه از ساخت آزمون وارد شو. زمان را دوباره انتخاب کن.')})
 $('publishQ').disabled=true;click('editQ',second)
 click('editTime29',()=>{
  const old=[day,time,starts,mins]
  reset('<h3>ویرایش زمان · '+esc(name)+'</h3><label>مدت به دقیقه (۱ تا ۱۸۰)<input type="number" id="minQ" min="1" max="180" value="'+mins+'"></label>'+schedule29()+button('applyTime29','ثبت زمان و بازبینی',true)+button('cancelTime29','انصراف'))
  const validate=bind29()
  click('cancelTime29',()=>{[day,time,starts,mins]=old;return reviewSheet()})
  click('applyTime29',()=>{if(!validate())return $('range29').scrollIntoView({block:'center'})
   let m=+value('minQ');if(!Number.isInteger(m)||m<1||m>180)return $('minQ').focus()
   mins=m;return reviewSheet()})
 })
 for(let i=0;i<items.length;i+=4){if(ver!==id)return;await Promise.all(items.slice(i,i+4).map((k,j)=>showQ($('view'+(i+j)),{id:k})))}
 if(ver!==id)return
 $('publishQ').disabled=false;click('publishQ',async()=>{if(starts&&Date.parse(starts)<=Date.now()){$('editTime29').focus();return msg('زمان شروع گذشته است. زمان آزمون را ویرایش کن.')};await rpc('publish',{name,module,items,starts,mins,neg});await route('events');msg('آزمون برای کلاس منتشر شد.')})
 }
 return mine?second():first()
}


function empty22(t){return '<div class="blank22">'+icon(/آزمون/.test(t)?'exam':/نشان/.test(t)?'star':/گزارش|نتیجه/.test(t)?'chart':'book')+'<p>'+esc(t)+'</p></div>'}
const bell22=document.createElement('button');bell22.id='bell22';bell22.dataset.route='bulletin';bell22.setAttribute('aria-label','اعلان‌ها');bell22.innerHTML='<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 10a7 7 0 0 1 14 0v4l2 3H3l2-3ZM10 20q2 3 4 0"/></svg><b></b>';$('brandBar').firstElementChild.append(bell22)
const fold=document.createElement('button')
fold.id='fold22';fold.setAttribute('aria-controls','side')
$('brandBar').firstElementChild.prepend(fold)
function compact22(on){
 document.documentElement.classList.toggle('compact22',on)
 fold.setAttribute('aria-expanded',String(!on));fold.textContent=on?'☰ نمایش منو':'☰ جمع کردن'
}
compact22(localStorage.getItem('fold22')==='1')
fold.onclick=()=>{let on=!document.documentElement.classList.contains('compact22');compact22(on);localStorage.setItem('fold22',on?'1':'0')}
function avatars22(p){
 let choices=['📚','🎯','🚀','💻','🌱','🏆','🦉','🐼','🦊','🐬','🌙','🪐']
 v.insertAdjacentHTML('afterbegin','<section class="card"><h3>تصویر پروفایل</h3><div class="actions">'+choices.map((a,i)=>button('av22'+i,a,p.avatar===a)).join('')+'</div></section>')
 choices.forEach((a,i)=>click('av22'+i,async()=>{await plus('avatar22',{body:a});toast22('تصویر پروفایل تغییر کرد');if(active==='profile')await overviewPage('profile')}))
}



async function insight22(k,id){
 let [r,p]=await Promise.all([plus('insight22'),plus('learn')]);if(ver!==id)return
 let today=p.days.find(d=>d.dt===dayKey())?.n||0,remain=Math.max(0,p.goal-today)
 let weak=r.topics.find(x=>catalog[x.k]&&x.n>x.good),mk=weak?.k||ids[0],n=Math.min(10,remain||5,catalog[mk][1]||5)
 let title=esc(courses[mk.split('-')[0]])+' · '+mod(mk)
 let plan='<section class="hero22"><h2>امروز چی بخونم؟</h2><p>'+title+' · '+fa(n)+' سؤال</p><p>'+(weak?'در مبحث «'+esc(weak.h)+'» از '+fa(weak.n)+' سؤال، '+fa(weak.good)+' پاسخ درست داشتی.':'برای شروع، یک تمرین کوتاه از این پودمان بزن.')+'</p><p>'+fa(today)+' از '+fa(p.goal)+' تست امروز'+(!remain?' · هدف امروز کامل شد، ادامه اختیاریه.':'')+'</p>'+button('plan22','تمرین تصادفی همین پودمان',true)+'</section>'
 if(k==='home'){const priority=v.querySelector('.upcoming27')||v.querySelector('.hero');priority?.insertAdjacentHTML('afterend',plan)}
 else{
 let rows=r.topics.map(t=>'<div class="metric22"><b>'+esc(courses[t.k.split('-')[0]])+' · '+mod(t.k)+' · '+esc(t.h)+'</b><progress max="'+t.n+'" value="'+t.good+'"></progress><span>'+fa(t.good)+' درست از '+fa(t.n)+' · '+fa(100*t.good/t.n)+'٪ · میانگین زمان پاسخ '+(t.seconds?fa(t.seconds)+' ثانیه':'ثبت نشده')+' · '+fa(t.repeated)+' سؤال با خطای تکراری</span></div>').join('')
 let compare=r.classes.map(c=>'<div class="metric22"><b>'+esc(c.title)+' · '+date(c.ends)+'</b><span>تو '+fa(c.mine)+'٪ · میانگین '+fa(c.total)+' نفر کلاس '+fa(c.mean)+'٪</span>'+(c.feedback?'<p>بازخورد خصوصی معلم · '+esc(c.feedback)+'</p>':'')+'</div>').join('')
 v.insertAdjacentHTML('afterbegin',plan+'<section class="card"><h2>نتایج من و کلاس</h2>'+trends(r.classes.map(c=>c.mine))+(compare||empty22('بعد از اولین آزمون کلاسی، میانگین کلاس را اینجا می‌بینی.'))+'</section><section class="card"><h2>تحلیل تمرین‌ها</h2><small>به ترتیب درصد پاسخ درست از کم به زیاد. خطای تکراری یعنی دست‌کم دو بار پاسخ اشتباه به یک سؤال.</small>'+(rows||empty22('اولین تمرینت را تمام کن تا تحلیل مبحثی فعال شود.'))+'</section>')
 }
 if($('plan22'))click('plan22',()=>beginMix([mk],n,n,'random'))
}



async function syncPractice22(){
 if(busy||!S||S.done||review||S.pending===undefined||!navigator.onLine)return
 busy=true
 try{let r=await commitChoice();if(!r?.expired){toast22('پاسخ تمرین همگام شد.');if(r?.a&&!$('play').hidden)await draw(r)}else toast22('زمان آزمون تمام شد. پاسخ جدید ثبت نشد.','warn22')}
 catch{toast22('ثبت پاسخ موفق نشد. پیش از اتمام زمان دوباره تلاش کن.','warn22')}finally{busy=false}
}
function updateTrack22(n){
 let root=$('track22');if(!root)return
 root.firstChild.value=n;root.querySelector('small').textContent=fa(n)+' پاسخ · '+fa(root.firstChild.max-n)+' نزده'
}
function excel22(rows,title='grades'){
 const xml='<?xml version="1.0" encoding="UTF-8"?><?mso-application progid="Excel.Sheet"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Worksheet ss:Name="'+(title==='grades'?'نمرات':'دفتر مطالعه')+'" ><Table>'+rows.map(r=>'<Row>'+r.map(t=>'<Cell><Data ss:Type="'+(typeof t==='number'?'Number':'String')+'">'+esc(t??'').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,'')+'</Data></Cell>').join('')+'</Row>').join('')+'</Table></Worksheet></Workbook>'
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([xml],{type:'application/vnd.ms-excel'}));a.download=title+'-'+dayKey()+'.xml';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function teacher22(e,rows,id){
 $('bTop').insertAdjacentHTML('afterend','<section class="card stack" id="dist22"><div class="actions">'+button('distBtn','سختی و توزیع گزینه‌ها',true)+button('excel22','خروجی اکسل')+'</div><div id="distRows"></div><details><summary>بازخورد خصوصی کارنامه</summary><select id="recipient22">'+rows.map(z=>opt(z.target,z.name+' · رتبه '+fa(z.rank))).join('')+'</select><textarea id="feedback22" maxlength="500" placeholder="پیام جدید جایگزین بازخورد قبلی می‌شود"></textarea>'+button('fbSend','ثبت بازخورد')+'</details></section>')
 click('excel22',()=>excel22([['نام','رتبه','درصد','پاسخ','سفید'],...rows.map(z=>[z.name,z.rank,+z.score,z.answered,e.n-z.answered])]))
 click('fbSend',async()=>{let body=value('feedback22');if(body&&await ask26('ثبت برای '+$('recipient22').selectedOptions[0].textContent+'؟')){await plus('feedback22',{event:e.id,target:value('recipient22'),body});if(ver===id){$('feedback22').value='';toast22('بازخورد در کارنامه ثبت شد.')}}})
 click('distBtn',async()=>{
 let arr=await plus('distribution22',{event:e.id});if(ver!==id)return
 let rates=arr.filter(a=>!a.omitted).map(a=>a.good/a.n),min=Math.min(...rates),max=Math.max(...rates)
 $('distRows').innerHTML=arr.map(a=>'<div class="metric22"><b>سؤال '+fa(a.ix)+' · '+(a.omitted?'حذف‌شده':fa(100*a.good/a.n)+'٪ درست '+(max===min?'':a.good/a.n===min?' · سخت‌ترین':a.good/a.n===max?' · ساده‌ترین':''))+'</b>'+a.counts.map((n,i)=>'<span>'+(i?'گزینه '+fa(i)+(i===a.correct?' ✓':''):'سفید')+' · '+fa(n)+' نفر · '+fa(100*n/a.n)+'٪</span><progress max="'+a.n+'" value="'+n+'"></progress>').join('')+'</div>').join('')
 })
}


})()
function toast22(t,kind='ok'){
 let el=$('notice22');if(!el){el=document.createElement('aside');el.id='notice22';el.setAttribute('role','status');document.body.append(el)}
 el.className=kind;el.textContent=t;el.hidden=false;clearTimeout(el.timeout);el.timeout=setTimeout(()=>el.hidden=true,4500)
}
const alarms22=new Set()
function warnTime22(id){if(!alarms22.has(id)){alarms22.add(id);toast22('پنج دقیقه یا کمتر تا پایان آزمون فرصت داری.','warn22')}}
// Local A4 export. Only the signed-in student's completed attempt is requested.
function pdfBytes23(pages,w,h){
 const parts=[],offsets=[0],enc=new TextEncoder();let length=0
 function add(s){let bytes=typeof s==='string'?enc.encode(s):s;parts.push(bytes);length+=bytes.length}
 function obj(i,s){offsets[i]=length;add(i+' 0 obj\n'+s+'\nendobj\n')}
 add('%PDF-1.4\n%âãÏÓ\n')
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>')
 obj(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+3*i)+' 0 R').join(' ')+'] >>')
 pages.forEach((jpeg,i)=>{
  const id=3+i*3,draw='q 595.28 0 0 841.89 0 0 cm /PageImage Do Q\n'
  obj(id,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /PageImage '+(id+2)+' 0 R >> >> /Contents '+(id+1)+' 0 R >>')
  obj(id+1,'<< /Length '+draw.length+' >>\nstream\n'+draw+'endstream')
  offsets[id+2]=length
  add((id+2)+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+w+' /Height '+h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpeg.length+' >>\nstream\n')
  add(jpeg);add('\nendstream\nendobj\n')
 })
 let pos=length
 add('xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+pos+'\n%%EOF\n')
 return new Blob(parts,{type:'application/pdf'})
}
function reportData23(d){
 if(!d?.rows?.length||d.rows.length!==d.total)throw Error('جزئیات کامل این تمرین پیدا نشد.')
 const rows=d.rows.map(([k,h,a,key,sec],i)=>({k,h:h||'سایر',i:i+1,a:+a,key:+key,sec:+sec,state:!+a?2:+a===+key?0:1}))
 const stats=list=>{
  const counts=[0,0,0];for(let r of list)counts[r.state]++
  return {n:list.length,counts,p:100*(counts[0]-(d.neg?counts[1]/3:0))/list.length}
 }
 let all=stats(rows),groups=[...new Set(rows.map(r=>r.k))].map(k=>({k,...stats(rows.filter(r=>r.k===k))}))
 let [right,wrong,blank]=all.counts,answered=right+wrong
 let weak=rows.filter(r=>r.state!==0).sort((a,b)=>a.state-b.state).map(r=>({...r,n:rows.filter(x=>x.k===r.k&&x.h===r.h&&x.state!==0).length})).sort((a,b)=>b.n-a.n)[0]
 const focus=weak?'«'+weak.h.slice(0,42)+'» در '+mod(weak.k)+' '+(courses[weak.k.split('-')[0]]||''):''
 let note=!answered?'این بار سؤالی جواب ندادی. از سؤال اول شروع کن و فقط برای سه سؤال بعدی وقت بگذار.':
 right===rows.length?'همهٔ '+fa(right)+' پاسخ درست بود! فردا یک تمرین ترکیبی بزن تا ببینی چقدر از امروز یادت مانده.':
 !right?'با همین تمرین فهمیدی از کجا شروع کنی. دلیل پاسخ سؤال '+fa(weak.i)+' را بخوان و بعد بدون نگاه به کلید دوباره حلش کن.':
 !wrong?'هر '+fa(right)+' سؤالی که جواب دادی درست بود! برای قدم بعدی از سؤال سفید شمارهٔ '+fa(weak.i)+' شروع کن.':
 fa(right)+' پاسخ درست داری. هدف بعدی‌ات فقط یک پاسخ درست بیشتره! '+(blank>wrong?'اول یک سؤال سفید را بدون فشار زمان حل کن.':'جواب سؤال '+fa(weak.i)+' را با کلید مقایسه کن و دلیل انتخابت را بنویس.')
 if(weak&&answered)note+=' در تمرین بعدی '+focus+' را مرور کن.'
 return {rows,groups,all,note,answered}
}
async function makeReport23(d){
 const {rows,groups,all,note,answered}=reportData23(d)
 await document.fonts.ready;await document.fonts.load('700 18px ArshaFa','کارنامه آرشا').catch(()=>{})
 const canvas=document.createElement('canvas'),w=canvas.width=1684,h=canvas.height=2382,c=canvas.getContext('2d')
 c.scale(2,2)
 const ink='#122e48',sub='#466079',teal='#00786e',light='#eff5f8',white='#fff',colors=['#008675','#bb394b','#657e99'],tones=['#dcf6ef','#ffebed','#eaf0f6'],labels=['درست','غلط','سفید']
 const F=n=>fa(n),pct=n=>(n<0?'\u200e−':'')+F(Math.abs(n))+'٪',course=k=>courses[k.split('-')[0]]||k
 function box(x,y,width,height,color,r=10){
  c.fillStyle=color;c.beginPath();if(c.roundRect)c.roundRect(x,y,width,height,r);else c.rect(x,y,width,height);c.fill()
 }
 function txt(s,x,y,size=15,color=ink,bold=500,align='right',max=730){
  c.font=bold+' '+size+'px ArshaFa,Tahoma,sans-serif';c.textAlign=align;c.textBaseline='middle';c.direction='rtl';c.fillStyle=color
  s=String(s).replace(/[\r\n\t]/g,' ');if(c.measureText(s).width>max*1.25){while(s.length>1&&c.measureText(s+'…').width>max*1.2)s=s.slice(0,-1);s+='…'}
  c.fillText(s,x,y,max)
 }
 const mid=(s,x,y,max,color=ink,b=600,size=15)=>txt(s,x,y,size,color,b,'center',max)
 const pages=[],dateFa=new Date(d.end).toLocaleString('fa-IR',{timeZone:'Asia/Tehran',year:'numeric',month:'long',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
 let y
 function page(){
  box(0,0,842,1191,white,0)
  let gradient=c.createLinearGradient(40,0,802,0);gradient.addColorStop(0,'#096960');gradient.addColorStop(1,ink)
  box(38,34,766,96,gradient,18)
  txt('کارنامهٔ تمرین شخصی',779,68,26,white,800)
  txt(d.name+'  •  '+dateFa+'  •  تهران',779,104,15,'#dcf8f4',500,'right',515)
  txt('آرشا',65,67,29,'#9af4d9',900,'left');txt('آکادمی کامپیوتر',65,102,14,white,500,'left')
  y=152
 }
 function finishPage(){
  box(38,1133,766,1,'#d4e2ec',0)
  txt('آرشا   /   شبکه و نرم‌افزار رایانه',802,1155,13,sub)
  txt('صفحهٔ '+F(pages.length+1),40,1155,13,sub,600,'left')
  const data=atob(canvas.toDataURL('image/jpeg',.945).split(',')[1])
  pages.push(Uint8Array.from(data,x=>x.charCodeAt(0)))
 }
 function section(t,subt=''){txt(t,800,y+13,18,ink,800);txt(subt,40,y+13,13,sub,500,'left',490);y+=35}
 function table(head,columns){
  box(38,y,766,35,ink,9);head.forEach((v,i)=>mid(v,columns[i],y+18,166,white,650,14));y+=35
 }
 page()
 let time=Math.max(0,Math.round((d.end-d.start)/1000))
 box(38,y,766,155,light,16)
 let angle=-Math.PI/2
 all.counts.forEach((n,i)=>{if(!n)return;let end=angle+2*Math.PI*n/all.n;c.strokeStyle=colors[i];c.lineWidth=13;c.beginPath();c.arc(716,y+77,56,angle,end);c.stroke();angle=end})
 mid(pct(+d.percent),716,y+73,87,ink,850,23);mid('نمره',716,y+98,80,sub,500,13)
 let title=groups.length===1?course(groups[0].k)+'   •   '+mod(groups[0].k)+'   •   '+(catalog[groups[0].k]?.[0]||''):'تمرین ترکیبی   •   '+F(groups.length)+' پودمان'
 txt(title,618,y+29,19,ink,800,'right',557)
 txt(F(all.n)+' سؤال   •   '+F(Math.floor(time/60))+' دقیقه و '+F(time%60)+' ثانیه   •   '+(d.neg?'نمرهٔ منفی یک‌سوم':'بدون نمرهٔ منفی'),618,y+60,15,sub,500,'right',550)
 ;[...labels,'دقت پاسخ‌ها'].forEach((t,i)=>{let x=558-i*144;mid(t,x,y+94,124,sub,500,14);mid(i===3?(answered?pct(100*all.counts[0]/answered):'—'):F(all.counts[i]),x,y+125,124,colors[i]||ink,800,22)})
 y+=175
 section('عملکرد به تفکیک پودمان','سهم پاسخ‌ها   •   سبز درست، قرمز غلط، خاکستری سفید')
 let cols=[685,533,459,385,312,211,93]
 table(['درس و پودمان','تعداد','درست','غلط','سفید','سهم پاسخ‌ها','نمره'],cols)
 groups.forEach((g,i)=>{
  box(38,y,766,36,i%2?white:light,0)
  mid(course(g.k)+' · '+mod(g.k),685,y+18,218,ink,650,14)
  ;[g.n,...g.counts].forEach((n,j)=>mid(F(n),cols[j+1],y+18,62,colors[j-1]||ink))
  let x=151;g.counts.forEach((n,j)=>{if(n)box(x,y+13,120*n/g.n,10,colors[j],0);x+=120*n/g.n})
  mid(pct(g.p),93,y+18,90);y+=36
 })
 y+=21
 function header(){
  section('پاسخ‌برگ تحلیلی','زمان ثبت‌شده به ثانیه است. خط تیره یعنی داده‌ای ثبت نشده.')
  table(['شماره','پودمان','مبحث','انتخاب تو','کلید','وضعیت','زمان'],[767,696,500,310,236,151,68])
 }
 header()
 const firstCap=Math.floor((1115-y)/36),restCap=24,lastCap=20;let cut=rows.length<=Math.floor((1115-y-154)/36)?Infinity:Math.min(firstCap,Math.ceil(rows.length/2));let breaks=[cut];if(rows.length-cut>lastCap)breaks.push(cut+Math.min(restCap,Math.ceil((rows.length-cut)/2)))
 rows.forEach((r,i)=>{
  if(breaks.includes(i)){finishPage();page();header()}
  if(i%2===0)box(38,y,766,36,light,0)
  mid(F(r.i),767,y+18,52);mid(F(r.k.split('-')[1]),696,y+18,65)
  mid(r.h,500,y+18,285,ink,500,14)
  mid(r.a?F(r.a):'—',310,y+18,62,colors[r.state],700);mid(F(r.key),236,y+18,54,teal,750)
  box(112,y+5,78,26,tones[r.state],12);mid(labels[r.state],151,y+18,74,colors[r.state],700,14)
  mid(r.sec>0?F(r.sec):'—',68,y+18,53,sub,500,14);y+=36
 })
 y+=18
 box(38,y,766,130,'#e4f7f1',14);box(794,y+20,5,90,teal,2)
 txt('قدم بعدی تو',774,y+27,18,teal,850)
 c.font='500 16px ArshaFa,Tahoma,sans-serif'
 let lines=[''];for(let word of note.split(' ')){let s=lines.at(-1)+' '+word;if(c.measureText(s).width>699)lines.push(word);else lines[lines.length-1]=s}
 lines.forEach((s,i)=>txt(s.trim(),774,y+58+i*25,16,ink,500,'right',705))
 finishPage();canvas.width=1
 return pdfBytes23(pages,w,h)
}
async function download23(id,btn,automatic=false){
 if(!id||btn.disabled)return
 const label=btn.textContent,who=user
 btn.disabled=true;btn.textContent='آماده‌سازی کارنامه…'
 try{
  let d=await plus('pdf23',{id})
  if(!btn.isConnected||user!==who||leaving)return
  let blob=await makeReport23(d)
  if(!btn.isConnected||user!==who||leaving)return
  let link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download='Arsha-'+new Date(d.end).toISOString().slice(0,10)+'-'+String(id).slice(0,8)+'.pdf'
  document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),60000)
  if(automatic)toast22('کارنامه آماده شد. اگر دانلود شروع نشد، دکمهٔ دانلود PDF را بزن.')
 }catch(err){toast22('کارنامه دریافت نشد. از بخش کارنامه‌ها دوباره تلاش کن.','warn22')}
 finally{btn.disabled=false;btn.textContent=label}
}

