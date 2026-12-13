"use client";
import {useEffect,useState} from "react";
import {usePathname} from "next/navigation";
export function SiteMotion(){const path=usePathname();useEffect(()=>{const main=document.querySelector("main");if(!main)return;const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(reduced)return;
const hero=main.querySelector(".hero");let stopOrbit=()=>{};
if(hero){
 const layer=hero.querySelector(".orbit-layer"),items=[...hero.querySelectorAll(".orbit")];
 if(layer&&items.length){
  let frame=0,last=0,elapsed=0,hovered=false,visible=true;
  const pause=()=>{hovered=true},resume=()=>{hovered=layer.contains(document.activeElement)};
  const focus=()=>{hovered=true},blur=()=>{requestAnimationFrame(resume)};
  layer.addEventListener("pointerover",pause);layer.addEventListener("pointerout",resume);layer.addEventListener("focusin",focus);layer.addEventListener("focusout",blur);
  const view=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting},{threshold:0});view.observe(hero);
  const animate=now=>{
   const dt=last?Math.min(now-last,50):0;last=now;
   if(visible&&!hovered)elapsed+=dt;
   const w=layer.clientWidth,h=layer.clientHeight,mobile=w<681;
   const launch=Math.min(1,elapsed/850),ease=1-Math.pow(1-launch,3);
   items.forEach((el,i)=>{
    const t=elapsed/23000*Math.PI*2+i*Math.PI*2/items.length-Math.PI/2;
    let x,y;
    if(mobile){
     const lane=i<3?0:1,slot=i%3,phase=elapsed/6500*Math.PI*2+slot*Math.PI*2/3;
     x=w*(.18+slot*.32)+Math.sin(phase)*Math.min(12,w*.026);
     y=h*(lane===0?.10:.90)+Math.cos(phase)*8;
    }else{
     const rx=Math.max(0,w/2-92),ry=Math.max(0,h/2-55),c=Math.cos(t),v=Math.sin(t);
     x=w/2+Math.sign(c)*Math.pow(Math.abs(c),.72)*rx;
     y=h/2+Math.sign(v)*Math.pow(Math.abs(v),.72)*ry;
    }
    const xx=w/2+(x-w/2)*ease,yy=h/2+(y-h/2)*ease;
    el.style.transform="translate3d("+xx+"px,"+yy+"px,0) translate(-50%,-50%) scale("+(.55+.45*ease)+")";
    el.style.opacity=String(Math.min(1,launch*2));
   });frame=requestAnimationFrame(animate);
  };
  hero.classList.add("orbit-active");frame=requestAnimationFrame(animate);
  stopOrbit=()=>{cancelAnimationFrame(frame);view.disconnect();layer.removeEventListener("pointerover",pause);layer.removeEventListener("pointerout",resume);layer.removeEventListener("focusin",focus);layer.removeEventListener("focusout",blur);hero.classList.remove("orbit-active");items.forEach(el=>{el.style.removeProperty("transform");el.style.removeProperty("opacity")})};
 }
}
const selectors=".section-heading,.pillar,.brand-strip a,.facts>div,.feature-grid>div,.values article,.timeline article,.about-marks a,.contact-card,.inquiry,.closing>.pill,.marquee-section";
const targets=[...main.querySelectorAll(selectors)];const active=new Set();const animations=[];let raf=0;const obs=new IntersectionObserver(entries=>{for(const e of entries){if(!e.isIntersecting)continue;const el=e.target;el.classList.add("motion-in");obs.unobserve(el);const counter=el.querySelector("[data-count]");if(counter){const total=Number(counter.dataset.count);const start=performance.now();const draw=now=>{const progress=Math.min(1,(now-start)/1100);counter.textContent=String(Math.round(total*(1-Math.pow(1-progress,3)))).padStart(2,"0");if(progress<1){const id=requestAnimationFrame(draw);animations.push(id)}};animations.push(requestAnimationFrame(draw))}}},{threshold:.12});
targets.forEach(el=>{const siblings=[...el.parentElement.children];el.style.setProperty("--stagger",Math.min(siblings.indexOf(el),5)*85+"ms");if(el.getBoundingClientRect().top>=window.innerHeight*.8){el.classList.add("motion-pending");active.add(el);obs.observe(el)}else if(el.querySelector("[data-count]"))obs.observe(el)});
const timeline=main.querySelector(".timeline");const update=()=>{raf=0;if(timeline){const r=timeline.getBoundingClientRect();const progress=Math.max(0,Math.min(1,(window.innerHeight*.7-r.top)/r.height));timeline.style.setProperty("--timeline-progress",progress*100+"%")}const header=document.querySelector(".header");header?.classList.toggle("scrolled",scrollY>12)};const scroll=()=>{if(!raf)raf=requestAnimationFrame(update)};update();window.addEventListener("scroll",scroll,{passive:true});return()=>{obs.disconnect();window.removeEventListener("scroll",scroll);cancelAnimationFrame(raf);animations.forEach(cancelAnimationFrame);active.forEach(el=>el.classList.remove("motion-pending","motion-in"));stopOrbit()}},[path]);return null}
export function RotatingWords(){const words=["digital culture.","creative communities.","new possibilities."];const [index,setIndex]=useState(0);useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const id=setInterval(()=>setIndex(i=>(i+1)%words.length),3200);return()=>clearInterval(id)},[]);return <span className="rotating-wrap" aria-label="digital culture, creative communities, new possibilities"><em key={index} aria-hidden="true" className="rotating-word">{words[index]}</em></span>}

export function HeroTypewriter(){
 const full="possibilities.";
 const [typed,setTyped]=useState(full);
 useEffect(()=>{
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  setTyped("");let i=0;let timer;
  const type=()=>{i++;setTyped(full.slice(0,i));if(i<full.length)timer=setTimeout(type,i===full.length-1?140:95)};
  timer=setTimeout(type,650);return()=>clearTimeout(timer);
 },[]);
 return <span className="typewriter" aria-label={full}><span className="typewriter-reserve" aria-hidden="true">{full}</span><span className="typewriter-live" aria-hidden="true"><em>{typed}</em><span className="typewriter-caret"/></span></span>
}
