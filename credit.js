/* Jhatpat — maker credit shown on every page.
   CONTACT: leave '' for now. To turn the link on, set it to
   'https://jhatpat-drop.jhatpat-drop.workers.dev/contact' after the WhatsApp
   number is saved as the CONTACT_WA secret on the worker (the number never
   appears in this site's code). */
(()=>{
window.JP_VERSION='1.1.0';
const CONTACT='https://jhatpat-drop.jhatpat-drop.workers.dev/contact';
const N={bn:'বানিয়েছেন অনিন্দ্য নন্দী',hi:'निर्माता: अनिंद्य नंदी',en:'Made by Anindya Nandy'};
window.JP_CREDIT={contact:CONTACT,text:l=>N[l]||N.en,all:'বানিয়েছেন অনিন্দ্য নন্দী · निर्माता: अनिंद्य नंदी · Made by Anindya Nandy'};
const st=document.createElement('style');
st.textContent='#jpCredit{display:block;width:max-content;max-width:100%;margin:8px auto 0;padding:3px 12px;font-size:13px;font-weight:600;line-height:1.4;color:inherit;opacity:.72;text-align:center;text-decoration:none;border:1px solid currentColor;border-color:color-mix(in srgb,currentColor 25%,transparent);border-radius:999px}#jpCredit[href]:hover{color:#e4002b;opacity:1}@media print{#jpCredit{display:none}}';
document.head.append(st);
let draw=function(){
  let a=document.getElementById('jpCredit');
  if(!a){a=document.createElement('a');a.id='jpCredit';const m=document.querySelector('main')||document.body;m.prepend(a)}
  const tx=N[document.documentElement.lang]||N.en;if(a.textContent!==tx)a.textContent=tx;
  if(CONTACT){a.href=CONTACT;a.target='_blank';a.rel='noopener'}else a.removeAttribute('href');
}
/* small strip when the phone goes offline, so a stalled transfer is never a mystery */
const OFF={bn:'ইন্টারনেট নেই — সংযোগ ফিরলে নিজে থেকেই আবার চলবে',hi:'इंटरनेट नहीं है — कनेक्शन लौटते ही अपने-आप फिर चलेगा',en:'No internet — it carries on by itself when the connection is back'};
const os=document.createElement('style');os.textContent='#jpOffline{position:sticky;top:0;z-index:9998;margin:0 -16px 8px;padding:9px 14px;background:#111;color:#fff;font-weight:700;font-size:14px;text-align:center}#jpOffline::before{content:"⚠ "}';document.head.append(os);
function net(){if(/offline\.html$/.test(location.pathname))return;let b=document.getElementById('jpOffline');
  if(navigator.onLine){if(b)b.remove();return}
  if(!b){b=document.createElement('div');b.id='jpOffline';b.setAttribute('role','status');(document.querySelector('main')||document.body).prepend(b)}
  b.textContent=OFF[document.documentElement.lang]||OFF.en}
addEventListener('online',net);addEventListener('offline',net);
const draw0=draw;draw=function(){draw0();net();const a=document.getElementById('jpCredit');if(a)a.title='Jhatpat v'+window.JP_VERSION};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',draw);else draw();
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
