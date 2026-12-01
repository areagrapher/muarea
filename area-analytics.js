/* Shared opt-in analytics for areagrapher.com and muarea. */
(()=>{
'use strict';
const ID='G-W30D1BDGLL', host=location.hostname, domain='areagrapher.com';
if(location.protocol!=='https:'||!['areagrapher.com','muarea.areagrapher.com'].includes(host))return;
const mu=host.startsWith('muarea.'), key='area_analytics_v1', disabled='ga-disable-'+ID;
const read=()=>{try{return (document.cookie.match(/(?:^|;\s*)area_analytics_v1=(granted|denied)(?:;|$)/)||[])[1]||''}catch{return ''}};
let choice=read(), started=false;
window[disabled]=true;
const ads={ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
function start(){
 if(started||choice!=='granted')return;
 started=true;window[disabled]=false;
 window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};
 const g=window.gtag;
 g('consent','default',{...ads,analytics_storage:'denied'});
 g('consent','update',{...ads,analytics_storage:'granted'});
 g('js',new Date());
 let ref='';try{if(document.referrer)ref=new URL(document.referrer).origin+'/'}catch{}
 g('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:domain,cookie_expires:15552000,cookie_update:false,page_location:location.origin+'/',page_referrer:ref});
 const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.append(s);
}
const allowed={
 share_click:{},site_navigation:{destination:['muarea','areagrapher','profile','spotify','melon','youtube','instagram','threads','other']},
 music_search:{search_mode:['all','artist','song','album'],catalog_market:['KR','US','JP','GB']},
 music_search_result:{search_mode:['all','artist','song','album'],search_outcome:['results','partial','empty','error']},
 artist_select:{},album_detail:{},track_detail:{},preview_open:{},content_scroll:{},
 platform_click:{platform:['apple','spotify','melon','genie','bugs','flo','youtube','tidal','qobuz','amazon','deezer','vibe','other']}
};
window.areaTrack=(name,params={})=>{
 if(!started||choice!=='granted'||read()!=='granted'||window[disabled]||!Object.hasOwn(allowed,name))return;
 const data={};for(const [k,v] of Object.entries(allowed[name]))if(v.includes(params[k]))data[k]=params[k];
 try{window.gtag('event',name,{...data,send_to:ID})}catch{}
};
function stop(){
 window[disabled]=true;
 if(started)window.gtag('consent','update',{...ads,analytics_storage:'denied'});
 try{for(const entry of document.cookie.split(';')){
  const n=entry.split('=')[0].trim();
  if(n==='_ga'||/^_ga_[A-Z0-9]+$/i.test(n)){
   document.cookie=n+'=; Max-Age=0; Path=/; Secure; SameSite=Lax';
   document.cookie=n+'=; Max-Age=0; Path=/; Domain='+domain+'; Secure; SameSite=Lax';
  }
 }}catch{}
}
const ko=mu||/^ko(?:-|$)/i.test(navigator.language||''), t=(a,b)=>ko?a:b;
const style=document.createElement('style');
style.textContent='#area-analytics-panel{position:fixed;bottom:16px;left:16px;right:16px;margin:0 auto;max-width:540px;z-index:1000;background:#191c22;color:#f5f3fa;border:1px solid #50515a;border-radius:14px;padding:16px;box-shadow:0 12px 40px #0008;font:14px/1.55 system-ui,sans-serif;text-align:left}#area-analytics-panel[hidden]{display:none!important}#area-analytics-panel p{margin:6px 0;color:#d0d0d8;font-size:13px}#area-analytics-panel a{color:inherit;text-decoration:underline}#area-analytics-panel .area-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}#area-analytics-panel button,#area-analytics-settings{font:inherit;cursor:pointer;color:inherit;background:transparent;border:1px solid #787982;border-radius:7px;padding:7px 12px}#area-analytics-panel button{flex:1}#area-analytics-panel button:focus-visible,#area-analytics-settings:focus-visible{outline:2px solid var(--accent,#d1c0ff);outline-offset:3px}#area-analytics-settings{font-size:12px;padding:5px 10px;margin:8px 0}';
document.head.append(style);
const panel=document.createElement('section');panel.id='area-analytics-panel';panel.hidden=!!choice;
panel.setAttribute('aria-label',t('방문 분석 설정','Analytics preferences'));
const title=document.createElement('strong');title.textContent=t('선택적 방문 분석','Optional analytics');
const desc=document.createElement('p');desc.textContent=t('동의 시 Google Analytics가 쿠키, 기기·접속 정보, 페이지 및 기능 이용 통계를 수집하여 서비스 개선에 사용합니다. Google로 정보가 전송될 수 있습니다. 거부해도 사이트를 이용할 수 있습니다.','With your permission, Google Analytics uses cookies, device and visit information and interaction statistics to improve the sites. Data may be sent to Google. You may decline and still use the sites.');
const note=document.createElement('p');note.textContent=t('선택은 두 사이트의 GA4에 적용되며 180일간 보관됩니다. 하단에서 변경할 수 있습니다. muarea 음악 검색과 기존 방문 카운터는 별도 기능입니다.','Your choice applies to both sites for 180 days and can be changed below. muarea music search and its existing visitor counter are separate features.');
const link=document.createElement('a');link.href='https://policies.google.com/technologies/partner-sites';link.target='_blank';link.rel='noopener noreferrer';link.textContent=t('Google의 데이터 사용 안내','How Google uses data');
const actions=document.createElement('div');actions.className='area-actions';
function setChoice(v){
 const was=started;
 try{document.cookie=key+'='+v+'; Max-Age=15552000; Path=/; Domain='+domain+'; Secure; SameSite=Lax'}catch{}
 choice=v;
 if(v==='granted'){if(read()!=='granted'){choice='';return}start()}else stop();
 panel.hidden=true;if(v==='denied'&&was)location.reload();
}
for(const [v,label] of [['denied',t('거부','Decline')],['granted',t('동의','Accept')]]){
 const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',()=>setChoice(v));actions.append(b);
}
panel.append(title,desc,note,link,actions);document.body.append(panel);
const settings=document.createElement('button');settings.type='button';settings.id='area-analytics-settings';settings.textContent=t('방문 분석 설정','Analytics settings');
settings.addEventListener('click',()=>{panel.hidden=!panel.hidden;if(!panel.hidden)actions.querySelector('button').focus()});
(document.querySelector('footer')||document.body).append(settings);
if(choice==='granted')start();else if(choice==='denied')stop();
function sync(){const v=read();if(v===choice)return;choice=v;if(v==='granted'){if(started&&window[disabled])location.reload();else start();panel.hidden=true}else{stop();panel.hidden=!!v;if(started)location.reload()}}
window.addEventListener('focus',sync);document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
function platform(h){
 const map={apple:['apple.com'],spotify:['spotify.com'],melon:['melon.com'],genie:['genie.co.kr'],bugs:['bugs.co.kr'],flo:['music-flo.com','flo.co.kr'],youtube:['youtube.com','youtu.be'],tidal:['tidal.com'],qobuz:['qobuz.com'],amazon:['amazon.com'],deezer:['deezer.com'],vibe:['vibe.naver.com']};
 for(const [p,ds] of Object.entries(map))if(ds.some(d=>h===d||h.endsWith('.'+d)))return p;
 return 'other';
}
document.addEventListener('click',e=>{
 if(!e.isTrusted||!(e.target instanceof Element))return;
 if(e.target.closest(mu?'#muShareButton':'#share')){window.areaTrack('share_click');return}
 if(e.target.closest('#area-analytics-panel,#area-analytics-settings'))return;
 const a=e.target.closest('a[href]');if(!a)return;
 let u;try{u=new URL(a.href,location.href)}catch{return}
 if(!/^https?:$/.test(u.protocol)||u.hostname===host)return;
 const h=u.hostname,p=platform(h);
 if(!mu){const d=h==='muarea.areagrapher.com'?'muarea':h==='profile.areagrapher.com'||h==='litt.ly'?'profile':h.endsWith('instagram.com')?'instagram':h.endsWith('threads.net')?'threads':p;window.areaTrack('site_navigation',{destination:d})}
 else if(h==='areagrapher.com')window.areaTrack('site_navigation',{destination:'areagrapher'});
 else if(p!=='other'||a.closest('#links,#followGrid,#muTrackLinks,#fallbackSearch,#albums,#muUniversalResults,#playerEmbed'))window.areaTrack('platform_click',{platform:p});
},true);
let scrolled=false;
window.addEventListener('scroll',()=>{if(scrolled||choice!=='granted')return;const el=document.documentElement;if(el.scrollHeight>innerHeight&&(scrollY+innerHeight)/el.scrollHeight>=.9){scrolled=true;window.areaTrack('content_scroll')}},{passive:true});
})();
