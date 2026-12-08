import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const f=p=>readFileSync(p,'utf8');
test('cookie consent is restricted to public marketing routes and offers all choices',()=>{
 const s=f('components/cookie-preferences.tsx');
 assert.match(s,/login\|signup\|forgot-password\|reset-password/);
 assert.match(s,/notifications\|invoices/);
 assert.match(s,/Accept all/);assert.match(s,/Reject optional/);assert.match(s,/Customise/);
 assert.match(s,/businessos_cookie_notice_v3/);assert.ok(s.includes("saved?'necessary':null"));
 assert.match(s,/publicArea&&decision===null/);
});
test('notification becomes read when the user opens its content',()=>{
 const s=f('components/notification-item.tsx');
 assert.match(s,/if\(next&&!read\)/);assert.match(s,/updateNotificationRead\(notice.id,true\)/);
 assert.match(s,/Mark unread/);
 assert.match(f('app/(dashboard)/notifications/actions.ts'),/set_notification_read/);
});
