/* never run inside another website's frame (stops hidden-frame click tricks) */
if(window.top!==window.self){try{document.documentElement.style.display='none';window.top.location=window.location.href}catch(e){}}
/* Jhatpat — maker credit shown on every page.
   CONTACT: leave '' for now. To turn the link on, set it to
   'https://jhatpat-drop.tadit.workers.dev/contact' after the WhatsApp
   number is saved as the CONTACT_WA secret on the worker (the number never
   appears in this site's code). */
(()=>{
window.JP_VERSION='1.4.0';
const CONTACT='about.html';   // the maker's page: story, privacy, thanks. (No phone number anywhere.)
const API='https://jhatpat-drop.tadit.workers.dev';
const N={bn:'বানিয়েছেন অনিন্দ্য নন্দী',hi:'निर्माता: अनिंद्य नंदी',en:'Made by Anindya Nandy'};
window.JP_CREDIT={contact:CONTACT,text:l=>N[l]||N.en,all:'বানিয়েছেন অনিন্দ্য নন্দী · निर्माता: अनिंद्य नंदी · Made by Anindya Nandy'};
const st=document.createElement('style');
st.textContent='#jpCredit{display:block;width:max-content;max-width:100%;margin:8px auto 0;padding:3px 12px;font-size:13px;font-weight:600;line-height:1.4;color:inherit;opacity:.8;text-align:center;text-decoration:none;border:1px solid color-mix(in srgb,currentColor 25%,transparent);border-radius:999px}'
 /* in a page header the name sits right under the app's name, as a signature: always in view, never in the way */
 +'.brand #jpCredit{width:auto;margin:2px 0 0;padding:0;border:0;border-radius:0;font-size:12.5px;line-height:1.25;text-align:left;white-space:nowrap;opacity:.86}'
 +'.brand #jpCredit::before{content:"";display:inline-block;width:7px;height:7px;border-radius:2px;background:#ffd400;box-shadow:0 0 0 1px #1113;margin-right:6px;vertical-align:1px}'
 +'.brand svg{border-radius:27%;box-shadow:0 0 0 1px light-dark(transparent,#ffffff40)}'
 +'.brand:has(#jpCredit) .tag{display:none}#jpCredit[href]:hover{opacity:1;text-decoration:underline}@media print{#jpCredit{display:none}}';
document.head.append(st);
let draw=function(){
  let a=document.getElementById('jpCredit');
  if(!a){a=document.createElement('a');a.id='jpCredit';const h=document.querySelector('.brand h1'),m=document.querySelector('main')||document.body;if(h&&h.parentNode)h.parentNode.append(a);else m.prepend(a)}
  const tx=N[document.documentElement.lang]||N.en;if(a.textContent!==tx)a.textContent=tx;
  if(CONTACT&&!/about\.html$/.test(location.pathname))a.href=CONTACT;else a.removeAttribute('href');
}
/* small strip when the phone goes offline, so a stalled transfer is never a mystery */
const OFF={bn:'ইন্টারনেট নেই — সংযোগ ফিরলে নিজে থেকেই আবার চলবে',hi:'इंटरनेट नहीं है — कनेक्शन लौटते ही अपने-आप फिर चलेगा',en:'No internet — it carries on by itself when the connection is back'};
const os=document.createElement('style');os.textContent='#jpOffline{position:sticky;top:0;z-index:9998;margin:0 -16px 8px;padding:9px 14px;background:#111;color:#fff;font-weight:700;font-size:14px;text-align:center}#jpOffline::before{content:"⚠ "}';document.head.append(os);
function net(){if(/offline\.html$/.test(location.pathname))return;let b=document.getElementById('jpOffline');
  if(navigator.onLine){if(b)b.remove();return}
  if(!b){b=document.createElement('div');b.id='jpOffline';b.setAttribute('role','status');(document.querySelector('main')||document.body).prepend(b)}
  b.textContent=OFF[document.documentElement.lang]||OFF.en}
addEventListener('online',net);addEventListener('offline',net);
const draw0=draw;draw=function(){draw0();net();const a=document.getElementById('jpCredit');if(a)a.title='Tadit v'+window.JP_VERSION};
/* ---- counter: when a transfer finishes, one tiny anonymous note goes out: a number of files, nothing else ---- */
let pend=0,pt=0;
function flush(){clearTimeout(pt);if(!pend)return;const n=pend;pend=0;
  try{const b=JSON.stringify({files:n});if(!(navigator.sendBeacon&&navigator.sendBeacon(API+'/c',new Blob([b],{type:'text/plain'}))))fetch(API+'/c',{method:'POST',body:b,keepalive:true}).catch(()=>{})}catch(e){}}
window.JPCount=n=>{n=Math.floor(+n||0);if(n<1||location.hostname==='localhost'||navigator.webdriver)return;pend+=n;clearTimeout(pt);pt=setTimeout(flush,4000)};
addEventListener('pagehide',flush);
const lg=()=>document.documentElement.lang;
const nf=n=>{try{return n.toLocaleString(lg()==='en'?'en-IN':lg()+'-IN')}catch(e){return String(n)}};
const ST={bn:n=>`এ পর্যন্ত ${n}টি ফাইল পৌঁছে দিয়েছে তড়িৎ`,hi:n=>`अब तक तड़ित ने ${n} फ़ाइलें पहुँचाई हैं`,en:n=>`${n} files delivered by Tadit so far`};
const BY={bn:' · অনিন্দ্য নন্দীর তৈরি',hi:' · अनिंद्य नंदी की रचना',en:' · made by Anindya Nandy'};
let stats=null;
window.JPStats=()=>stats?Promise.resolve(stats):fetch(API+'/s').then(r=>r.json()).then(j=>stats=j).catch(()=>null);
function drawStat(){const v=document.getElementById('vStart');if(!v||!stats||!(stats.files>=1000))return;
  let p=document.getElementById('jpStat');if(!p){p=document.createElement('p');p.id='jpStat';p.style.cssText='text-align:center;font-size:14px;font-weight:600;opacity:.75;margin:18px 0 0';v.append(p)}
  p.textContent=(ST[lg()]||ST.en)(nf(stats.files))+(BY[lg()]||BY.en)}
/* ---- thank-you: asked once, only after something worked, never sent unless the person taps ---- */
const TH={bn:{q:'কাজে লাগল? এটি বিনামূল্যে বানিয়েছেন অনিন্দ্য নন্দী।',b:'ধন্যবাদ জানান 🙏',ok:'ধন্যবাদ পৌঁছে গেছে ✓',more:'দু-কথা লিখতে চান?'},
 hi:{q:'काम आया? इसे अनिंद्य नंदी ने मुफ़्त में बनाया है।',b:'धन्यवाद कहें 🙏',ok:'धन्यवाद पहुँच गया ✓',more:'दो शब्द लिखना चाहेंगे?'},
 en:{q:'Was this useful? Anindya Nandy built it for free.',b:'Say thanks 🙏',ok:'Your thanks was sent ✓',more:'Want to add a few words?'}};
const thx=()=>{try{return localStorage.getItem('jp-thx')}catch(e){return'1'}};
window.JPThanks={
  send:(o)=>fetch(API+'/t',{method:'POST',body:JSON.stringify(Object.assign({lang:lg()},o))}).then(r=>r.ok),
  mount(host){if(!host||thx()||host.querySelector('.jp-thx'))return;const L=TH[lg()]||TH.en;
    const d=document.createElement('div');d.className='jp-thx';d.style.cssText='max-width:420px;margin:22px auto 0;padding:14px 16px;border:1px solid color-mix(in srgb,currentColor 22%,transparent);border-radius:14px;text-align:center;font-size:15px;line-height:1.45';
    const p=document.createElement('p');p.style.margin='0 0 10px';p.textContent=L.q;
    const b=document.createElement('button');b.type='button';b.textContent=L.b;b.style.cssText='font:inherit;font-weight:700;min-height:44px;padding:0 18px;border-radius:12px;border:2px solid currentColor;background:none;color:inherit;cursor:pointer';
    b.onclick=async()=>{b.disabled=true;try{localStorage.setItem('jp-thx','1')}catch(e){}
      try{await window.JPThanks.send({kind:'thanks'})}catch(e){}
      p.textContent=L.ok;const a=document.createElement('a');a.href='about.html#thanks';a.textContent=L.more;a.style.cssText='color:inherit;font-weight:700';b.replaceWith(a)};
    d.append(p,b);host.append(d)}};
const draw1=draw;draw=function(){draw1();drawStat()};
if(document.getElementById('vStart'))window.JPStats().then(drawStat);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',draw);else draw();
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
