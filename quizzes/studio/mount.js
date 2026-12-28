'use strict';
const el=id=>document.getElementById(id);
const bytes=async(f,a,n)=>new DataView(await f.slice(a,a+n).arrayBuffer());
const decode=v=>new TextDecoder().decode(v);
async function openBank(f){
 const tail=await bytes(f,Math.max(0,f.size-65557),65557);
 let i=tail.byteLength-22;
 while(i>=0&&tail.getUint32(i,true)!==0x06054b50)i--;
 if(i<0)throw Error();
 const size=tail.getUint32(i+12,true);
 if(size>5000000)throw Error();
 const toc=await bytes(f,tail.getUint32(i+16,true),size),idx=new Map();
 for(let p=0;p<size;){
  if(toc.getUint32(p,true)!==0x02014b50)throw Error();
  const n=toc.getUint16(p+28,true),path=decode(new DataView(toc.buffer,p+46,n)),key=path.split('quizzes/studio/')[1];
  if(key&&!key.includes('..'))idx.set(key,[toc.getUint32(p+42,true),toc.getUint32(p+20,true),toc.getUint16(p+10,true),toc.getUint32(p+24,true)]);
  p+=46+n+toc.getUint16(p+30,true)+toc.getUint16(p+32,true)
 }
 return async key=>{
  const [pos,len,mode,sz]=idx.get(key);
  if(sz>4000000||len>4000000)throw Error();
  const h=await bytes(f,pos,30),off=pos+30+h.getUint16(26,true)+h.getUint16(28,true);
  let stream=f.slice(off,off+len).stream();
  if(mode===8)stream=stream.pipeThrough(new DecompressionStream('deflate-raw'));
  const reader=stream.getReader();let n=0,s='';
  const dec=new TextDecoder();
  while(true){let {value,done}=await reader.read();if(done)break;n+=value.length;if(n>sz){reader.cancel();throw Error()}s+=dec.decode(value,{stream:true})}
  if(n!==sz)throw Error();return s+dec.decode()
 }
}
async function checked(read,k){
 const s=await read(k);
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));
 if(!hashes[k]||btoa(String.fromCharCode(...new Uint8Array(digest)))!==hashes[k])throw Error();
 return s
}
async function use(read){
 const [c,a]=(await checked(read,'catalog.js')).split('window.answerKey=');
 window.catalog=JSON.parse(c.trim().slice('window.catalog='.length,-1));
 window.answerKey=JSON.parse(a.trim().slice(0,-1));
 window.bankRead=async k=>JSON.parse((await checked(read,k+'.js')).trim().replace(/^[^=]*=/,'').slice(0,-1));
 const script=document.createElement('script');script.src='app.js';script.onload=()=>{el('mount').hidden=true;el('hist').hidden=false;el('setup').hidden=false};document.body.append(script)
}
el('file').onchange=async function(){
 if(!this.files[0])return;
 this.disabled=true;
 try{await use(await openBank(this.files[0]))}catch{el('note').textContent='فایل معتبر نیست یا مرورگر از استخراج پشتیبانی نمی‌کند. نسخهٔ کامل Arsha-Studio-v2.zip را با مرورگر به‌روز باز کن.';this.value='';this.disabled=false}
};
