import Link from 'next/link';
import {getServerSupabase} from '@/lib/server/supabase';
import {redirect} from 'next/navigation';
import {updateNotificationPreferences} from '@/app/(dashboard)/notifications/actions';
import {NotificationItem} from '@/components/notification-item';
type Notice={id:string;title:string;body:string;priority:string;category:string;action_url:string|null;created_at:string;read_at:string|null};
export async function NotificationCentre(){
 const client=await getServerSupabase();if(!client)redirect('/login');
 const {data:{user}}=await client.auth.getUser();if(!user)redirect('/login');
 const [result,prefs]=await Promise.all([
  client.from('user_notifications').select('id,title,body,priority,category,action_url,created_at,read_at').eq('recipient_id',user.id).order('created_at',{ascending:false}).limit(100),
  client.from('notification_preferences').select('*').eq('user_id',user.id).maybeSingle()
 ]);
 const notices=(result.data||[]) as Notice[];
 return <div className="tax-page"><p className="small muted">YOUR WORKSPACE</p><h1>Notifications</h1><p className="muted">Activity and important updates for your account. Open a notification to read it; it will automatically be marked as read.</p>
 {result.error?<section className="tax-panel" role="alert">Notifications are temporarily unavailable. Please try again shortly.</section>:<section className="tax-panel"><h2>Inbox <span className="badge">{notices.filter(n=>!n.read_at).length} unread</span></h2>{!notices.length?<p className="muted">No notifications yet. Important updates will appear here.</p>:notices.map(n=><NotificationItem key={n.id} notice={n}/>)}</section>}
 <section className="tax-panel"><h2>Notification preferences</h2><p className="muted small">Essential security alerts may still be delivered regardless of marketing preferences.</p><form action={updateNotificationPreferences}><label className="field"><input type="checkbox" name="email_business" defaultChecked={prefs.data?.email_business??true}/> Business email notifications</label><label className="field"><input type="checkbox" name="email_marketing" defaultChecked={prefs.data?.email_marketing??false}/> Optional marketing emails</label><label className="field"><input type="checkbox" name="in_app_business" defaultChecked={prefs.data?.in_app_business??true}/> In-app business notifications</label><button type="submit" className="btn btn-primary">Save preferences</button></form></section></div>;
}
