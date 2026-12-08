'use client';
import {useState,useTransition} from 'react';
import Link from 'next/link';
import {Check,ChevronDown,ChevronUp,Clock3,ExternalLink,Loader2} from 'lucide-react';
import {updateNotificationRead} from '@/app/(dashboard)/notifications/actions';
type Notice={id:string;title:string;body:string;priority:string;category:string;action_url:string|null;created_at:string;read_at:string|null};
export function NotificationItem({notice}:{notice:Notice}){
 const [expanded,setExpanded]=useState(false);
 const [read,setRead]=useState(Boolean(notice.read_at));
 const [error,setError]=useState('');
 const [pending,startTransition]=useTransition();
 function toggle(){
  const next=!expanded;setExpanded(next);setError('');
  if(next&&!read)startTransition(async()=>{try{await updateNotificationRead(notice.id,true);setRead(true);}catch{setError('Could not update the read status. Please try again.');}});
 }
 function markUnread(){
  startTransition(async()=>{try{await updateNotificationRead(notice.id,false);setRead(false);setExpanded(false);}catch{setError('Could not update the read status. Please try again.');}});
 }
 const date=new Date(notice.created_at);
 return <article style={{borderBottom:'1px solid #e4e7ec',padding:'15px 0'}}>
  <button type="button" onClick={toggle} aria-expanded={expanded} style={{display:'flex',width:'100%',textAlign:'left',alignItems:'flex-start',gap:12,border:0,background:'transparent',padding:0,cursor:'pointer',color:'inherit'}}>
   <span aria-hidden="true" style={{width:9,height:9,marginTop:7,borderRadius:99,flex:'0 0 9px',background:read?'#cbd5df':'#1676b8'}}/>
   <span style={{display:'grid',gap:5,flex:1,minWidth:0}}>
    <span style={{display:'flex',justifyContent:'space-between',gap:10,alignItems:'center',flexWrap:'wrap'}}><strong>{notice.title}</strong><span className="small muted" style={{display:'inline-flex',alignItems:'center',gap:5}}><Clock3 size={12}/>{date.toLocaleString('en-NG')}</span></span>
    <span className="small muted">{notice.category} · {notice.priority} · {read?'Read':'Unread'}</span>
    {!expanded&&<span className="small muted" style={{overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{notice.body}</span>}
   </span>
   <span aria-hidden="true" style={{color:'#667788',paddingTop:3}}>{expanded?<ChevronUp size={17}/>:<ChevronDown size={17}/>}</span>
  </button>
  {expanded&&<div style={{marginLeft:21,paddingTop:12}}>
   <p style={{whiteSpace:'pre-wrap',margin:'0 0 12px',lineHeight:1.65}}>{notice.body}</p>
   <div style={{display:'flex',gap:10,alignItems:'center',flexWrap:'wrap'}}>
    {notice.action_url&&<Link href={notice.action_url} className="btn" onClick={()=>{if(!read)startTransition(async()=>{try{await updateNotificationRead(notice.id,true);setRead(true);}catch{setError('Could not update the read status.');}});}}>View details <ExternalLink size={13}/></Link>}
    {read&&<button type="button" className="btn" onClick={markUnread} disabled={pending}>Mark unread</button>}
    {pending&&<span className="small muted"><Loader2 size={13}/> Saving…</span>}
    {read&&<span className="small muted"><Check size={13}/> Read</span>}
   </div>
   {error&&<p role="alert" className="small" style={{color:'#b42318',marginTop:8}}>{error}</p>}
  </div>}
 </article>;
}
