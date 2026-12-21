/* Shared navigation + fullscreen component (SBNav) - no dependencies */
(function(){
var SC=document.currentScript,ROOT=new URL('../',SC.src).href,lang='ar';
try{lang=localStorage.getItem('lang')||document.documentElement.lang||'ar'}catch(e){}
if(['ar','es','fr','en'].indexOf(lang)<0)lang='ar';
var LB={home:{ar:'الرئيسية',es:'Inicio',fr:'Accueil',en:'Home'},
games:{ar:'الألعاب التعليمية',es:'Juegos',fr:'Jeux',en:'Games'},
activities:{ar:'الأنشطة التربوية',es:'Actividades',fr:'Activités',en:'Activities'},
arabic:{ar:'اللغة العربية',es:'Lengua árabe',fr:'Langue arabe',en:'Arabic language'},
back:{ar:'رجوع',es:'Volver',fr:'Retour',en:'Back'},
fs:{ar:'ملء الشاشة',es:'Pantalla completa',fr:'Plein écran',en:'Fullscreen'},
xfs:{ar:'إغلاق ملء الشاشة',es:'Salir de pantalla completa',fr:'Quitter le plein écran',en:'Exit fullscreen'},
ext:{ar:'فتح في نافذة جديدة',es:'Abrir en otra pestaña',fr:'Ouvrir dans un nouvel onglet',en:'Open in new tab'}};
function t(k){return LB[k][lang]}
var SB=window.SBNav={root:ROOT,t:t};
var PG={'morocco.html':'games','pirates.html':'games','village.html':'games','quiz.html':'activities','name.html':'activities','dia-mundial.html':'activities','quiz-cultural.html':'activities'};
var IE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
var IX='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>';
var IB='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
/* ---- back ---- */
function sameRef(){try{return !!document.referrer&&new URL(document.referrer).origin===location.origin}catch(e){return false}}
SB.back=function(fb){if(sameRef()&&history.length>1)history.back();else location.href=fb};
SB.trail=function(sec){return [{t:t('home'),href:ROOT+'index.html#home'},{t:LB[sec][lang],href:ROOT+'index.html#'+sec}]};
/* ---- breadcrumbs ---- */
function crumbEl(items,lastCurrent,inline){
 var n=document.createElement('div');n.className='sbn-crumbs'+(inline?' sbn-in':'');n.setAttribute('role','navigation');n.setAttribute('aria-label','breadcrumb');
 items.forEach(function(it,i){
  if(i){var s=document.createElement('span');s.className='sbn-sep';s.setAttribute('aria-hidden','true');s.textContent='›';n.appendChild(s)}
  var cur=lastCurrent&&i==items.length-1,e;
  if(!cur&&(it.href||it.fn)){e=document.createElement('a');e.href=it.href||'#';e.setAttribute('data-sbn','crumb');if(it.fn)e.addEventListener('click',function(ev){ev.preventDefault();it.fn()})}
  else{e=document.createElement('span');if(cur)e.setAttribute('aria-current','page')}
  e.textContent=it.t;n.appendChild(e)});
 return n}
/* ---- fullscreen (API + CSS fallback for browsers without it, e.g. iPhone) ---- */
var pseudo=null;
function fsEl(){return document.fullscreenElement||document.webkitFullscreenElement||null}
function isOn(){return !!fsEl()||!!pseudo}
function pfs(el,on){el.classList[on?'add':'remove']('sbn-pfs');document.documentElement.classList[on?'add':'remove']('sbn-lock');pseudo=on?el:null;sync()}
function enter(el){var r=el.requestFullscreen||el.webkitRequestFullscreen;
 if(!r){pfs(el,true);return}
 try{var p=r.call(el);if(p&&p.catch)p.catch(function(){pfs(el,true)})}catch(e){pfs(el,true)}}
function exit(){if(fsEl())(document.exitFullscreen||document.webkitExitFullscreen).call(document);else if(pseudo)pfs(pseudo,false)}
SB.toggleFS=function(el){isOn()?exit():enter(el)};
SB.isFS=isOn;
function sync(){var on=isOn();document.querySelectorAll('.sbn-fs').forEach(function(b){b.setAttribute('aria-pressed',on?'true':'false');var l=t(on?'xfs':'fs');b.setAttribute('aria-label',l);b.title=l;b.innerHTML=on?IX:IE})}
['fullscreenchange','webkitfullscreenchange'].forEach(function(ev){document.addEventListener(ev,sync)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&pseudo)pfs(pseudo,false)});
/* ---- strip ---- */
SB.mountStrip=function(o){
 var s=document.createElement('div');s.className='sbn-strip';
 var b=document.createElement('button');b.type='button';b.className='sbn-back';b.innerHTML=IB+'<span>'+t('back')+'</span>';b.setAttribute('aria-label',t('back'));
 b.addEventListener('click',function(){o.onBack?o.onBack():SB.back(o.fallback)});s.appendChild(b);
 var cr=document.createElement('div');cr.className='sbn-cr';s.appendChild(cr);
 if(o.extra){var a=document.createElement('a');a.className='sbn-ext';a.href=o.extra.href;a.target='_blank';a.rel='noopener';a.innerHTML='<span>'+t('ext')+'</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';a.setAttribute('aria-label',t('ext'));s.appendChild(a)}
 if(o.target){o.target.classList.add('sbn-ft');
  if(!o.target.style.getPropertyValue('--sbn-bg')){var bg=getComputedStyle(document.body).backgroundColor;o.target.style.setProperty('--sbn-bg',(bg&&bg!=='rgba(0, 0, 0, 0)')?bg:'#fff')}
  var f=document.createElement('button');f.type='button';f.className='sbn-fs';f.addEventListener('click',function(){SB.toggleFS(o.target)});s.appendChild(f)}
 var host=o.host||document.body;host.insertBefore(s,host.firstChild);
 s.setCrumbs=function(items){cr.innerHTML='';cr.appendChild(crumbEl(items,true))};
 if(o.crumbs)s.setCrumbs(o.crumbs);sync();return s};
/* ---- return links inside activities go "back" instead of to a fixed place ---- */
document.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a[href]');
 if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||a.hasAttribute('data-sbn')||!a.closest('.bar,.gwbar'))return;
 var u;try{u=new URL(a.href,location.href)}catch(x){return}
 if(u.origin===location.origin&&/\/index\.html$/.test(u.pathname)){e.preventDefault();SB.back(a.href)}});
/* ---- init per page type ---- */
function indexInit(){
 document.querySelectorAll('section[id^="p-"]').forEach(function(sec){
  if(sec.id==='p-home')return;var h=sec.querySelector('.hero h1');if(!h)return;
  var sp=h.querySelector('span[data-i]');if(!sp)return;
  var c=document.createElement('div');c.className='sbn-crumbs sbn-hero';c.setAttribute('role','navigation');c.setAttribute('aria-label','breadcrumb');
  c.innerHTML='<a href="#home" data-sbn="crumb"><span data-i="nav_home">'+LB.home.ar+'</span></a><span class="sbn-sep" aria-hidden="true">›</span><span aria-current="page" data-i="'+sp.getAttribute('data-i')+'">'+sp.textContent+'</span>';
  h.parentNode.insertBefore(c,h)});
 /* remember scroll per section, restore when coming back */
 var K='sbn-scroll';
 function save(){try{var m=JSON.parse(sessionStorage.getItem(K)||'{}');m[location.hash||'#home']=window.scrollY;sessionStorage.setItem(K,JSON.stringify(m))}catch(e){}}
 addEventListener('pagehide',save);
 document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('a[href]'))save()},true);
 var nv=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];
 if(nv&&nv.type==='back_forward'){var y=0;try{y=(JSON.parse(sessionStorage.getItem(K)||'{}'))[location.hash||'#home']||0}catch(e){}
  if(y){var go=function(){scrollTo(0,y)};setTimeout(go,150);setTimeout(go,600);addEventListener('load',function(){setTimeout(go,100)})}}}
function pageInit(){
 if(document.getElementById('p-home'))return indexInit();
 if(document.body.hasAttribute('data-sbn-manual'))return;
 var m=location.pathname.match(/\/(games|presentations)\/([^\/]+?)(?:\.html)?\/?$/),sec=m&&PG[m[2]+'.html'];if(!sec)return;
 var tr=SB.trail(sec),bt=document.querySelector('.gwbar b,.bar b');
 if(bt){bt.parentNode.insertBefore(crumbEl(tr,false,true),bt);return}   /* activity already has its own bar (+ fullscreen) */
 var title=(document.title||'').replace(/\s*[|–-].*$/,'');
 SB.mountStrip({target:document.documentElement,fallback:ROOT+'index.html#'+sec,crumbs:tr.concat([{t:title}])})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',pageInit);else pageInit();
})();
