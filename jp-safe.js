/* Tadit — small safety helpers shared by every page.
   name(): cleans a file name that came from someone else (no hidden direction-flipping or control characters, no paths).
   risky(): true for apps/programs/scripts that can harm a phone or PC when opened.
   sniff(): looks at the first bytes of a file to learn what it really is, whatever its name or label says.
   warn(): adds a red warning under a received risky file. */
(()=>{
const BAD=/[\u0000-\u001f\u007f​-‏‪-‮⁦-⁩﻿]/g;
const name=s=>{let v=String(s==null?'':s).replace(BAD,'').replace(/[\\/]+/g,'_').replace(/\s+/g,' ').trim().slice(0,200);return v&&!/^\.+$/.test(v)?v:'file'};
const RX=/\.(apk|apks|xapk|aab|exe|msi|msix|bat|cmd|com|scr|pif|cpl|js|jse|vbs|vbe|wsf|wsh|ps1|psm1|jar|lnk|reg|hta|dll|sys|dmg|pkg|app|deb|rpm|sh|run|appimage|ipa|html?|xhtml|svg|docm|xlsm|pptm|dotm|iso|img|chm|url)$/i;
const risky=n=>RX.test(String(n||'').trim());
async function sniff(blob){
  try{const b=new Uint8Array(await blob.slice(0,16).arrayBuffer()),s=String.fromCharCode(...b);
    if(s.startsWith('%PDF-'))return'pdf';
    if(b[0]===0x89&&s.slice(1,4)==='PNG')return'png';
    if(b[0]===0xff&&b[1]===0xd8&&b[2]===0xff)return'jpg';
    if(s.startsWith('GIF87a')||s.startsWith('GIF89a'))return'gif';
    if(s.startsWith('RIFF')&&s.slice(8,12)==='WEBP')return'webp';
  }catch(e){}return null}
const W={bn:'⚠ এটি একটি অ্যাপ/প্রোগ্রাম ফাইল। অচেনা কারও পাঠানো হলে খুলবেন না — ফোন বা ব্যাংক অ্যাকাউন্টের ক্ষতি হতে পারে। ফাইলটি প্রেরকের, Tadit-এর নয়।',
 hi:'⚠ यह एक ऐप/प्रोग्राम फ़ाइल है। किसी अनजान ने भेजी हो तो न खोलें — फ़ोन या बैंक खाते को नुक़सान हो सकता है। फ़ाइल भेजने वाले की है, Tadit की नहीं।',
 en:'⚠ This is an app/program file. Don’t open it unless you know and trust the sender — it can harm your phone or bank account. Files come from the sender, not from Tadit.'};
const warnText=()=>W[document.documentElement.lang]||W.en;
function warn(el){if(!el||el.querySelector('.jp-risk'))return;const d=document.createElement('div');d.className='jp-risk';d.setAttribute('role','alert');
  d.style.cssText='grid-column:1/-1;flex-basis:100%;margin-top:8px;padding:10px 12px;border:2px solid #c4001f;border-radius:10px;background:#fde7ea;color:#7a0015;font-weight:700;font-size:14px;line-height:1.4';
  d.textContent=warnText();el.append(d)}
window.JPSafe={name,risky,sniff,warn,warnText};
})();
