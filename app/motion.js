"use client";
import {useEffect,useState} from "react";
import {usePathname} from "next/navigation";
export function SiteMotion(){const path=usePathname();useEffect(()=>{const main=document.querySelector("main");if(!main)return;const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(reduced)return;
const hero=main.querySelector(".hero");let stopOrbit=()=>{};
if(hero){
 const layer=hero.querySelector(".orbit-layer"),items=[...hero.querySelectorAll(".orbit")];
 if(layer&&items.length){
  let frame=0,start=0;
  const easeOut=t=>1-Math.pow(1-t,3);
  const clamp=t=>Math.max(0,Math.min(1,t));
  const finish=()=>{hero.classList.remove("orbit-intro");hero.classList.add("orbit-settled");items.forEach(el=>{el.style.removeProperty("transform");el.style.removeProperty("opacity")})};
  const animate=now=>{
   if(!start)start=now;
   const ms=now-start,w=layer.clientWidth,h=layer.clientHeight,cx=w/2,cy=h/2,mobile=w<681;
   const spawn=easeOut(clamp(ms/380)),spin=clamp((ms-180)/1900),split=easeOut(clamp((ms-2080)/950));
   // One true circle, six equally spaced positions (60 degrees apart).
   // Sort by final bearing so the retreat doesn't make adjacent paths cross.
   const radius=Math.min(mobile?112:155,w*.30,h*.24);
   const positions=items.map(el=>({el,fx:el.offsetLeft+el.offsetWidth/2,fy:el.offsetTop+el.offsetHeight/2}));
   positions.sort((a,b)=>Math.atan2(a.fy-cy,a.fx-cx)-Math.atan2(b.fy-cy,b.fx-cx));
   const firstAngle=Math.atan2(positions[0].fy-cy,positions[0].fx-cx);
   positions.forEach(({el,fx,fy},i)=>{
    const a=firstAngle+i*Math.PI*2/positions.length-(1-spin)*Math.PI*2;
    const x=cx+Math.cos(a)*radius*spawn,y=cy+Math.sin(a)*radius*spawn;
    const px=x+(fx-x)*split,py=y+(fy-y)*split,scale=.28+.49*spawn+.23*split;
    el.style.transform="translate3d("+(px-fx)+"px,"+(py-fy)+"px,0) scale("+scale+")";
    el.style.opacity=String(clamp(ms/280));
   });
   if(ms<3030){frame=requestAnimationFrame(animate)}else{finish()}
  };
  hero.classList.add("orbit-intro");items.forEach(el=>{el.style.opacity="0"});frame=requestAnimationFrame(animate);
  stopOrbit=()=>{cancelAnimationFrame(frame);finish();hero.classList.remove("orbit-settled")};
 }
}
const selectors=".section-heading,.pillar,.brand-strip a,.facts>div,.feature-grid>div,.values article,.timeline article,.about-marks a,.contact-card,.inquiry,.closing>.pill,.marquee-section";
const targets=[...main.querySelectorAll(selectors)];const active=new Set();const animations=[];let raf=0;const obs=new IntersectionObserver(entries=>{for(const e of entries){if(!e.isIntersecting)continue;const el=e.target;el.classList.add("motion-in");obs.unobserve(el);const counter=el.querySelector("[data-count]");if(counter){const total=Number(counter.dataset.count);const start=performance.now();const draw=now=>{const progress=Math.min(1,(now-start)/1100);counter.textContent=String(Math.round(total*(1-Math.pow(1-progress,3)))).padStart(2,"0");if(progress<1){const id=requestAnimationFrame(draw);animations.push(id)}};animations.push(requestAnimationFrame(draw))}}},{threshold:.12});
targets.forEach(el=>{const siblings=[...el.parentElement.children];el.style.setProperty("--stagger",Math.min(siblings.indexOf(el),5)*85+"ms");if(el.getBoundingClientRect().top>=window.innerHeight*.8){el.classList.add("motion-pending");active.add(el);obs.observe(el)}else if(el.querySelector("[data-count]"))obs.observe(el)});
const timeline=main.querySelector(".timeline");const update=()=>{raf=0;if(timeline){const r=timeline.getBoundingClientRect();const progress=Math.max(0,Math.min(1,(window.innerHeight*.7-r.top)/r.height));timeline.style.setProperty("--timeline-progress",progress*100+"%")}const header=document.querySelector(".header");header?.classList.toggle("scrolled",scrollY>12)};const scroll=()=>{if(!raf)raf=requestAnimationFrame(update)};update();window.addEventListener("scroll",scroll,{passive:true});return()=>{obs.disconnect();window.removeEventListener("scroll",scroll);cancelAnimationFrame(raf);animations.forEach(cancelAnimationFrame);active.forEach(el=>el.classList.remove("motion-pending","motion-in"));stopOrbit()}},[path]);return null}
export function RotatingWords(){const words=["digital culture.","creative communities.","new possibilities."];const [index,setIndex]=useState(0);useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const id=setInterval(()=>setIndex(i=>(i+1)%words.length),3200);return()=>clearInterval(id)},[]);return <span className="rotating-wrap" aria-label="digital culture, creative communities, new possibilities"><em key={index} aria-hidden="true" className="rotating-word">{words[index]}</em></span>}

export function HeroTypewriter(){
 const first="Where interests become",second="possibilities.";
 const [count,setCount]=useState(first.length+second.length);
 useEffect(()=>{
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  setCount(0);let i=0,timer;
  const type=()=>{i++;setCount(i);if(i<first.length+second.length)timer=setTimeout(type,i===first.length?180:i<first.length?43:75)};
  timer=setTimeout(type,240);return()=>clearTimeout(timer);
 },[]);
 const firstDone=count>=first.length;
 return <span className="hero-type" aria-label={first+" "+second}>
  <span className="typewriter typewriter-first"><span className="typewriter-reserve" aria-hidden="true">{first}</span><span className="typewriter-live" aria-hidden="true">{first.slice(0,count)}{!firstDone&&<span className="typewriter-caret"/>}</span></span>
  <span className="typewriter typewriter-second"><span className="typewriter-reserve" aria-hidden="true">{second}</span><span className="typewriter-live" aria-hidden="true"><em>{second.slice(0,Math.max(0,count-first.length))}</em>{firstDone&&<span className="typewriter-caret"/>}</span></span>
 </span>
}
