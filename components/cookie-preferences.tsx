'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {Cookie,ShieldCheck,SlidersHorizontal,X,Info,Check,MousePointer2,BarChart3,Megaphone} from 'lucide-react';
const COOKIE_NAME='businessos_cookie_notice_v3';
const MOTION_COOKIE='businessos_visual_motion_v1';
const MAX_AGE=60*60*24*180;
export const OPEN_COOKIE_SETTINGS_EVENT='businessos:open-cookie-settings';
type Choice='all'|'necessary'|'custom';
function getCookie(key:string){if(typeof document==='undefined')return null;const pair=document.cookie.split(';').map(v=>v.trim()).find(v=>v.startsWith(key+'='));if(!pair)return null;try{return decodeURIComponent(pair.slice(key.length+1));}catch{return null;}}
function putCookie(key:string,value:string,maxAge=MAX_AGE){const secure=window.location.protocol==='https:'?'; Secure':'';document.cookie=key+'='+encodeURIComponent(value)+'; Path=/; Max-Age='+maxAge+'; SameSite=Lax'+secure;}
function applyMotion(reduce:boolean){document.documentElement.dataset.boMotion=reduce?'reduce':'normal';}
export function CookieSettingsButton({className=''}:{className?:string}){return <button type="button" className={className} onClick={()=>window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))}>Cookie settings</button>;}
export function CookiePreferences(){
 const pathname=usePathname();
 const publicArea=!/^\/(login|signup|forgot-password|reset-password|auth|logout|invitation|account|admin|dashboard|settings|upgrade|orders|customers|expenses|inventory|pos|accounting|reports|tax|tax-centre|tax-compliance|tax-profile|products|communications|onboarding|renewals|notifications|invoices|payments|receivables|returns|tasks|purchasing|wholesale|growth|insights|exports|retail-reports|team|automations|campaigns|getting-started|marketplace|partners|quotes|support)(?:\/|$)/.test(pathname||'');
 const modal=useRef<HTMLDialogElement>(null);
 const [ready,setReady]=useState(false);
 const [decision,setDecision]=useState<Choice|null>(null);
 const [reduceMotion,setReduceMotion]=useState(false);
 const [open,setOpen]=useState(false);
 const [feedback,setFeedback]=useState('');
 useEffect(()=>{
  const saved=getCookie(COOKIE_NAME)||getCookie('businessos_cookie_notice_v2')||getCookie('businessos_cookie_notice_v1');
  setDecision(saved==='all'||saved==='necessary'||saved==='custom'?saved:saved?'necessary':null);
  const reduced=getCookie(MOTION_COOKIE)==='reduce';setReduceMotion(reduced);applyMotion(reduced);setReady(true);
  const openSettings=()=>{setReduceMotion(getCookie(MOTION_COOKIE)==='reduce');setFeedback('');setOpen(true);};
  window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT,openSettings);
  return ()=>window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT,openSettings);
 },[]);
 useEffect(()=>{const d=modal.current;if(!d)return;if(open&&!d.open)d.showModal();if(!open&&d.open)d.close();},[open]);
 function saveChoice(choice:Choice,reduced:boolean){
  putCookie(COOKIE_NAME,choice);if(reduced)putCookie(MOTION_COOKIE,'reduce');else putCookie(MOTION_COOKIE,'',0);
  applyMotion(reduced);setReduceMotion(reduced);setDecision(choice);setFeedback('Your cookie preferences were saved.');setOpen(false);
 }
 if(!ready)return null;
 return <>
  {publicArea&&decision===null&&<aside className="bo-cookie-banner bo-cookie-banner-v4" aria-label="Cookie choices" role="region">
   <div className="bo-cookie-icon" aria-hidden="true"><Cookie size={21}/></div><div className="bo-cookie-banner-copy">
    <span className="bo-cookie-eyebrow">YOUR PRIVACY</span><strong>Choose your cookie preferences</strong>
    <p>We use essential cookies to keep BusinessOS secure and working. Optional analytics and advertising cookies are not currently in use. You can change your choice at any time.</p>
    <div className="bo-cookie-banner-actions">
     <button type="button" className="bo-cookie-primary" onClick={()=>saveChoice('all',false)}>Accept all</button>
     <button type="button" className="bo-cookie-outline" onClick={()=>saveChoice('necessary',false)}>Reject optional</button>
     <button type="button" className="bo-cookie-text-action" onClick={()=>setOpen(true)}><SlidersHorizontal size={14}/> Customise</button>
    </div><Link href="/cookies" className="bo-cookie-banner-link">Read our Cookie Notice</Link>
   </div>
  </aside>}
  {publicArea&&decision!==null&&<button className="bo-cookie-floating-trigger" type="button" onClick={()=>{setReduceMotion(getCookie(MOTION_COOKIE)==='reduce');setOpen(true);}} aria-label="Review cookie preferences"><Cookie size={15} aria-hidden="true"/> Cookie settings</button>}
  <dialog ref={modal} className="bo-cookie-dialog bo-cookie-dialog-v3" aria-labelledby="bo-cookie-heading" aria-describedby="bo-cookie-description" onClose={()=>setOpen(false)} onCancel={()=>setOpen(false)}>
   <div className="bo-cookie-dialog-top"><span className="bo-cookie-dialog-icon" aria-hidden="true"><ShieldCheck size={23}/></span><button type="button" className="bo-cookie-close" onClick={()=>setOpen(false)} aria-label="Close cookie settings"><X size={20}/></button></div>
   <span className="bo-cookie-eyebrow">BUSINESSOS PRIVACY CENTRE</span><h2 id="bo-cookie-heading">Your cookie preferences</h2>
   <p id="bo-cookie-description">Choose how BusinessOS remembers your experience. Essential cookies are always active because they support sign-in, security and core functions.</p>
   <div className="bo-cookie-status"><Info size={16}/><span>Optional analytics and advertising cookies are not currently active.</span></div>
   <div className="bo-cookie-category"><div><strong><ShieldCheck size={16}/> Essential cookies</strong><p>Secure sign-in, account protection and core website functions. These cannot be switched off.</p></div><span className="bo-cookie-pill">Always active</span></div>
   <label className="bo-cookie-category bo-cookie-category-switch" htmlFor="bo-motion-preference"><span className="bo-cookie-category-text"><strong><MousePointer2 size={16}/> Display preference</strong><span className="bo-cookie-descriptor">Optional — remember my preference to reduce decorative motion and animation.</span></span><span className="bo-cookie-switch"><input type="checkbox" id="bo-motion-preference" checked={reduceMotion} onChange={event=>setReduceMotion(event.target.checked)}/><span className="bo-cookie-switch-track" aria-hidden="true"/></span></label>
   <div className="bo-cookie-category bo-cookie-inactive"><div><strong><BarChart3 size={16}/> Analytics cookies</strong><p>Not currently installed or used on this website.</p></div><span className="bo-cookie-pill bo-cookie-off">Not in use</span></div>
   <div className="bo-cookie-category bo-cookie-inactive"><div><strong><Megaphone size={16}/> Advertising cookies</strong><p>Not currently installed or used on this website.</p></div><span className="bo-cookie-pill bo-cookie-off">Not in use</span></div>
   <div className="bo-cookie-dialog-actions bo-cookie-dialog-actions-v3"><button type="button" className="bo-cookie-outline" onClick={()=>saveChoice('necessary',false)}>Reject optional</button><button type="button" className="bo-cookie-primary" onClick={()=>saveChoice('custom',reduceMotion)}><Check size={16}/> Save my choices</button></div>
   <p className="bo-cookie-dialog-footnote">You can review your choice any time using Cookie settings in the website footer. Read the <Link href="/cookies" onClick={()=>setOpen(false)}>Cookie Notice</Link>.</p>
  </dialog>
  <span className="sr-only" role="status" aria-live="polite">{feedback}</span>
 </>;
}
