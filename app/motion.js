"use client";
import {useLanguage} from "./language";

import {useEffect,useState,useRef,useLayoutEffect} from "react";
import {usePathname} from "next/navigation";
export function SiteMotion(){const path=usePathname();const {lang}=useLanguage();useEffect(()=>{const main=document.querySelector("main");if(!main)return;const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(reduced)return;
const hero=main.querySelector(".hero");let stopOrbit=()=>{};
if(hero){
 const layer=hero.querySelector(".orbit-layer"),items=[...hero.querySelectorAll(".orbit")];
 if(layer&&items.length){
  let frame=0,start=0,splitStart=null,finalStart=null;
  const content=hero.querySelector(".hero-content"),subtitle=content?.querySelector(":scope > p"),actions=content?.querySelector(":scope > .actions");
  const easeOut=t=>1-Math.pow(1-t,3);
  const clamp=t=>Math.max(0,Math.min(1,t));
  const finish=()=>{hero.classList.remove("orbit-intro");hero.classList.add("orbit-settled");items.forEach(el=>{el.style.removeProperty("transform");el.style.removeProperty("opacity")})};
  const animate=now=>{
   if(!start)start=now;
   const ms=now-start,w=layer.clientWidth,h=layer.clientHeight,cx=w/2,cy=h/2,mobile=w<681;
   // Grow the entire ring and each logo together while rotating from frame one.
   const growth=clamp(ms/1300);
   const spawn=growth*growth*(3-2*growth);
   const spin=clamp(ms/2080);
   // One shared start signal for the subtitle, both buttons and brand retreat.
   if(splitStart===null&&content?.dataset.headlinePhase==="final"&&subtitle&&actions){
    if(finalStart===null)finalStart=now;
    const headline=content.querySelector(".hero-type");
    const matrix=headline?getComputedStyle(headline).transform:"none";
    const shift=matrix==="none"?0:new DOMMatrixReadOnly(matrix).m42;
    if(Math.abs(shift)<.5||now-finalStart>=500){
     splitStart=now;
     content.dataset.heroReveal="true";
    }
   }
   const split=splitStart===null?0:easeOut(clamp((now-splitStart)/950));
   // One true circle with equally spaced brand positions.
   // Sort by final bearing so the retreat doesn't make adjacent paths cross.
   // Reference proportions: a wide ring around the headline, not a tight cluster.
   const headlineWidth=content?.querySelector(".typewriter-first")?.offsetWidth||w*.65;
   const radius=mobile?Math.min(132,w*.34,h*.26):Math.min(280,w*.30,h*.36,Math.max(215,headlineWidth*.27));
   const orbitSize=mobile?Math.min(60,radius*.46):Math.min(104,radius*.42);
   const positions=items.map(el=>({el,fx:el.offsetLeft+el.offsetWidth/2,fy:el.offsetTop+el.offsetHeight/2}));
   positions.sort((a,b)=>Math.atan2(a.fy-cy,a.fx-cx)-Math.atan2(b.fy-cy,b.fx-cx));
   const step=Math.PI*2/positions.length;
   const firstAngle=-Math.PI/2-step;
   positions.forEach(({el,fx,fy},i)=>{
    const a=firstAngle+i*Math.PI*2/positions.length-(1-spin)*Math.PI*2;
    const x=cx+Math.cos(a)*radius*spawn,y=cy+Math.sin(a)*radius*spawn;
    const orbitScale=orbitSize/el.offsetWidth;
    const px=x+(fx-x)*split,py=y+(fy-y)*split,scale=.04+(orbitScale-.04)*spawn+(1-orbitScale)*split;
    el.style.transform="translate3d("+(px-fx)+"px,"+(py-fy)+"px,0) scale("+scale+")";
    el.style.opacity=String(clamp(ms/280));
   });
   if(split<1){frame=requestAnimationFrame(animate)}else{finish()}
  };
  hero.classList.add("orbit-intro");items.forEach(el=>{el.style.opacity="0"});frame=requestAnimationFrame(animate);
  stopOrbit=()=>{cancelAnimationFrame(frame);finish();hero.classList.remove("orbit-settled");if(content)delete content.dataset.heroReveal};
 }
}
const selectors=".section-heading,.pillar,.brand-strip a,.facts>div,.feature-grid>div,.values article,.timeline article,.about-marks a,.contact-card,.inquiry,.closing>.pill,.marquee-section";
const targets=[...main.querySelectorAll(selectors)];const active=new Set();const animations=[];let raf=0;const obs=new IntersectionObserver(entries=>{for(const e of entries){if(!e.isIntersecting)continue;const el=e.target;el.classList.add("motion-in");obs.unobserve(el);const counter=el.querySelector("[data-count]");if(counter){const total=Number(counter.dataset.count);const start=performance.now();const draw=now=>{const progress=Math.min(1,(now-start)/1100);counter.textContent=String(Math.round(total*(1-Math.pow(1-progress,3)))).padStart(Number(counter.dataset.countDigits||2),"0");if(progress<1){const id=requestAnimationFrame(draw);animations.push(id)}};animations.push(requestAnimationFrame(draw))}}},{threshold:.12});
targets.forEach(el=>{const siblings=[...el.parentElement.children];el.style.setProperty("--stagger",Math.min(siblings.indexOf(el),5)*85+"ms");const milestone=el.matches(".about-timeline article");if(milestone||el.getBoundingClientRect().top>=window.innerHeight*.8){el.classList.add("motion-pending");active.add(el);obs.observe(el)}else if(el.querySelector("[data-count]"))obs.observe(el)});
const timeline=main.querySelector(".timeline");const update=()=>{raf=0;if(timeline){const r=timeline.getBoundingClientRect();const progress=Math.max(0,Math.min(1,(window.innerHeight*.7-r.top)/r.height));timeline.style.setProperty("--timeline-progress",progress*100+"%")}const header=document.querySelector(".header");header?.classList.toggle("scrolled",scrollY>12)};const scroll=()=>{if(!raf)raf=requestAnimationFrame(update)};update();window.addEventListener("scroll",scroll,{passive:true});return()=>{obs.disconnect();window.removeEventListener("scroll",scroll);cancelAnimationFrame(raf);animations.forEach(cancelAnimationFrame);active.forEach(el=>el.classList.remove("motion-pending","motion-in"));stopOrbit()}},[path,lang]);return null}
export function RotatingWords(){const {t}=useLanguage();const words=["digital culture.","creative communities.","new possibilities."].map(t);const [index,setIndex]=useState(0);useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const id=setInterval(()=>setIndex(i=>(i+1)%words.length),3200);return()=>clearInterval(id)},[]);return <span className="rotating-wrap"><span className="sr-only">{words[index]}</span><em key={index} aria-hidden="true" className="rotating-word">{words[index]}</em></span>}

export function HeroTypewriter(){const {lang,t}=useLanguage();return <LocalizedHeroTypewriter key={lang} first={t("Where interests become")} second={t("possibilities.")}/> }
function LocalizedHeroTypewriter({first,second}){
 const total=first.length+second.length;
 const [count,setCount]=useState(total);
 const [phase,setPhase]=useState("static");
 const root=useRef(null);
 useLayoutEffect(()=>{
  const el=root.current,hero=el?.closest(".hero"),content=el?.closest(".hero-content");
  if(!hero||!content||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  let timer,disposed=false;
  const measure=()=>{
   const bounds=(hero.querySelector(".orbit-layer")||hero).getBoundingClientRect();
   const transform=getComputedStyle(el).transform;
   const shift=transform==="none"?0:new DOMMatrixReadOnly(transform).m42;
   const a=el.querySelector(".typewriter-first").getBoundingClientRect();
   const b=el.querySelector(".typewriter-second").getBoundingClientRect();
   const center=bounds.top+bounds.height/2;
   // Center the first line alone, then the complete two-line block.
   el.style.setProperty("--headline-start",(center-(a.top+a.height/2-shift))+"px");
   el.style.setProperty("--headline-middle",(center-((a.top+b.bottom)/2-shift))+"px");
  };
  measure();
  const observer=new ResizeObserver(measure);observer.observe(hero);observer.observe(el);
  document.fonts?.ready.then(()=>{if(!disposed)measure()});
  content.dataset.headlinePhase="first";
  setCount(0);setPhase("first");
  let i=0;
  const typeFirst=()=>{
   i++;setCount(i);
   if(i<first.length){timer=setTimeout(typeFirst,43);return}
   content.dataset.headlinePhase="second";setPhase("second");
   timer=setTimeout(typeSecond,43);
  };
  const typeSecond=()=>{
   i++;setCount(i);
   if(i<total){timer=setTimeout(typeSecond,75);return}
   timer=setTimeout(()=>{content.dataset.headlinePhase="final";setPhase("final")},180);
  };
  timer=setTimeout(typeFirst,240);
  return()=>{disposed=true;clearTimeout(timer);observer.disconnect();delete content.dataset.headlinePhase;el.style.removeProperty("--headline-start");el.style.removeProperty("--headline-middle")};
 },[]);
 return <span ref={root} className="hero-type" data-type-phase={phase}>
  <span className="sr-only">{first} {second}</span>
  <span className="typewriter typewriter-first" aria-hidden="true"><span className="typewriter-reserve" data-text={first}/><span className="typewriter-live">{first.slice(0,count)}{phase==="first"&&<span className="typewriter-caret"/>}</span></span>
  <span className="typewriter typewriter-second" aria-hidden="true"><span className="typewriter-reserve" data-text={second}/><span className="typewriter-live"><em>{second.slice(0,Math.max(0,count-first.length))}</em>{(phase==="second"||phase==="final"||phase==="static")&&<span className="typewriter-caret"/>}</span></span>
 </span>
}
