/* Jhatpat — people who arrive by scanning someone's QR are VISITORS.
   A visitor must never be dropped onto a page's own start screen (a fresh QR, a shop
   set-up form, the presenter screen). This remembers, for this browser tab only, that
   the tab came from a scan; catches the first Back press; and shows a plain "Done" screen. */
(()=>{
const K='jp-visit',TTL=3*3600e3;
const L={
 bn:{done:'শেষ হয়েছে ✓',sub:'এই আদান-প্রদান শেষ। সেভ করা ফাইল ফোনের Downloads-এ আছে।',stay:'এই পাতায় থাকুন',own:'আমিও কিছু পাঠাতে চাই',leave:'এখনও ফাইল আসছে/যাচ্ছে। সত্যিই চলে যাবেন?'},
 hi:{done:'पूरा हुआ ✓',sub:'यह लेन-देन पूरा हुआ। सेव की गई फ़ाइलें फ़ोन के Downloads में हैं।',stay:'इसी पेज पर रहें',own:'मैं भी कुछ भेजना चाहता हूँ',leave:'अभी फ़ाइल आ/जा रही है। सच में जाना है?'},
 en:{done:'Done ✓',sub:'This transfer is finished. Files you saved are in your phone’s Downloads.',stay:'Stay on this page',own:'I want to send something too',leave:'A file is still on its way. Leave anyway?'}};
const lang=()=>{let l=document.documentElement.lang;if(!L[l]){try{l=localStorage.getItem('qrp-lang')}catch(e){}}return L[l]?l:'en'};
const t=k=>L[lang()][k];
function mark(){try{sessionStorage.setItem(K,JSON.stringify({p:location.pathname,t:Date.now()}))}catch(e){}}
function recent(){try{const v=JSON.parse(sessionStorage.getItem(K)||'null');return!!(v&&v.p===location.pathname&&Date.now()-v.t<TTL)}catch(e){return false}}
function clear(){try{sessionStorage.removeItem(K)}catch(e){}}
let armed=false,listening=false,busy=()=>false,onBack=null;
/* catch the first Back: busyFn() says whether something is still transferring */
function arm(){if(armed)return;try{history.pushState({jpGuard:1},'',location.href);armed=true}catch(e){}}
function guard(busyFn,onFirstBack){
  if(busyFn)busy=busyFn;if(onFirstBack)onBack=onFirstBack;
  if(!listening){listening=true;window.addEventListener('popstate',()=>{
    if(!armed)return;armed=false;
    if(busy()&&!confirm(t('leave'))){arm();return}
    (onBack||done)();
  })}
  arm();
}
const rearm=arm;
/* the plain "Done" screen */
function done(opt={}){
  let o=document.getElementById('jpDone');
  if(!o){
    o=document.createElement('div');o.id='jpDone';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
    o.style.cssText='position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:24px;background:light-dark(#f3f1ec,#0e0e0e);color:light-dark(#111,#f2f2f2);font-family:"Hind Siliguri","Hind",system-ui,sans-serif;color-scheme:light dark';
    o.innerHTML='<div style="max-width:420px;width:100%;text-align:center"><div style="width:72px;height:72px;border-radius:50%;background:#0a7a3d;color:#fff;display:grid;place-items:center;margin:0 auto 16px"><svg viewBox="0 0 24 24" width="38" height="38" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>'
      +'<h2 id="jpDoneT" style="font-size:28px;margin:0 0 8px"></h2><p id="jpDoneS" style="margin:0 0 20px;line-height:1.5;opacity:.8"></p>'
      +'<button id="jpDoneStay" style="font:inherit;font-weight:700;width:100%;min-height:50px;border-radius:12px;border:2px solid currentColor;background:none;color:inherit;margin-bottom:10px;cursor:pointer"></button>'
      +'<a id="jpDoneOwn" href="send.html" style="display:flex;align-items:center;justify-content:center;font-weight:700;min-height:50px;border-radius:12px;background:#e4002b;color:#fff;text-decoration:none"></a></div>';
    document.body.append(o);
    o.querySelector('#jpDoneStay').onclick=()=>{o.remove();if(opt.canStay!==false)rearm()};
    o.querySelector('#jpDoneOwn').onclick=()=>clear();
  }
  o.querySelector('#jpDoneT').textContent=opt.title||t('done');
  o.querySelector('#jpDoneS').textContent=opt.sub||t('sub');
  o.querySelector('#jpDoneStay').textContent=t('stay');o.querySelector('#jpDoneStay').hidden=opt.canStay===false;
  o.querySelector('#jpDoneOwn').textContent=t('own');
}
window.JPVisit={mark,recent,clear,guard,done};
})();
