import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const f=p=>readFileSync(p,'utf8');

test('cookie banner remembers explicit choice and migrates older consent versions',()=>{
 const s=f('components/cookie-preferences.tsx');
 assert.match(s,/businessos_cookie_notice_v3/);
 assert.match(s,/getCookie\(COOKIE_NAME\)/);
 assert.match(s,/businessos_cookie_notice_v2/);
 assert.match(s,/businessos_cookie_notice_v1/);
 assert.match(s,/putCookie\(COOKIE_NAME,choice\)/);
 assert.match(s,/decision===null/);
 assert.match(s,/Accept all/);
 assert.match(s,/Reject optional/);
 assert.match(s,/Customise/);
});

test('privacy panel persists and revokes the optional reduced-motion preference',()=>{
 const s=f('components/cookie-preferences.tsx');
 assert.match(s,/businessos_visual_motion_v1/);
 assert.match(s,/putCookie\(MOTION_COOKIE,'reduce'\)/);
 assert.match(s,/putCookie\(MOTION_COOKIE,'',0\)/);
 assert.match(s,/onChange=\{event=>setReduceMotion\(event.target.checked\)\}/);
 assert.match(s,/Save my choices/);
 assert.match(s,/Reject optional/);
});

test('analytics and advertising are explicitly inactive',()=>{
 const s=f('components/cookie-preferences.tsx');
 assert.match(s,/Not in use/);
 assert.match(s,/Optional analytics and advertising cookies are not currently in use/);
 assert.doesNotMatch(s,/gtag\(|fbq\(|GoogleAnalytics|posthog\.init/);
});

test('cookie settings can reopen through the footer without a persistent floating chip',()=>{
 const s=f('components/cookie-preferences.tsx');
 assert.match(s,/OPEN_COOKIE_SETTINGS_EVENT/);
 assert.match(s,/addEventListener\(OPEN_COOKIE_SETTINGS_EVENT/);
 assert.doesNotMatch(s,/bo-cookie-floating-trigger/);
 assert.doesNotMatch(s,/decision!==null&&publicArea&&<button/);
 assert.match(f('components/public-footer.tsx'),/CookieSettingsButton/);
});

test('hero has real keyboard tabs, reduced motion support, no heavy 3d runtime',()=>{
 const s=f('components/public-hero-experience.tsx');
 assert.match(s,/useState/);
 assert.match(s,/aria-pressed/);
 assert.match(s,/onPointerMove/);
 assert.match(s,/pointerType!=='mouse'/);
 assert.match(s,/prefers-reduced-motion/);
 assert.match(f('app/page.tsx'),/PublicHeroExperience/);
 assert.doesNotMatch(f('package.json'),/@react-three\/fiber|@react-three\/drei|three":/);
});

test('hero and cookie CSS honor reduced motion and accessible dialog controls',()=>{
 const s=f('app/globals.css');
 assert.match(s,/html\[data-bo-motion='reduce'\] \.bo-showcase-light/);
 assert.match(s,/\.bo-cookie-dialog-v3/);
 assert.match(s,/\.bo-cookie-switch input:focus-visible/);
});

test('workspace cookie settings remain mounted without showing the public banner in workspace routes',()=>{
 const s=f('components/cookie-preferences.tsx');
 assert.match(s,/if\(!ready\)return null/);
 assert.doesNotMatch(s,/if\(!ready\|\|!publicArea\)return null/);
 assert.match(s,/publicArea&&decision===null&&<aside/);
 assert.match(s,/CookieSettingsButton/);
 assert.match(f('app/(dashboard)/settings/privacy/page.tsx'),/CookieSettingsButton/);
});
