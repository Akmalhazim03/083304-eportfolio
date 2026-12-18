// Shared navigation, scroll tracking, print support and motion preferences.
const anchors=[...document.querySelectorAll('header nav a[href^="#"],#contents a[href^="#"]')];
const entries=anchors.map(a=>document.getElementById(a.hash.slice(1)));
function trackSection(){
 let active=-1;
 entries.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<=190)active=i});
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-5) active=entries.length-1;
 anchors.forEach((a,i)=>{
   if(i===active)a.setAttribute('aria-current','location');
   else a.removeAttribute('aria-current');
 });
}
addEventListener('scroll',trackSection,{passive:true});
addEventListener('resize',trackSection);
trackSection();
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(items=>items.forEach(item=>{
   if(item.isIntersecting){
     item.target.animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:650,easing:'ease-out'});
     observer.unobserve(item.target);
   }
 }));
 document.querySelectorAll('.spread,h2,blockquote').forEach(el=>observer.observe(el));
}
if(location.hash){
 const target=document.getElementById(location.hash.slice(1));
 if(target)requestAnimationFrame(()=>target.scrollIntoView({behavior:'instant'}));
}
let closed=[];
addEventListener('beforeprint',()=>{
 closed=[...document.querySelectorAll('details:not([open])')];
 closed.forEach(d=>d.open=true);
});
addEventListener('afterprint',()=>closed.forEach(d=>d.open=false));
