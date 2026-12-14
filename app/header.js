"use client";
import {LanguageToggle,useLanguage} from "./language";

import LocalizedLink from "./localized-link";
import {usePathname} from "next/navigation";
import {useEffect,useRef,useState} from "react";
import {ThemeToggle} from "./theme";

const links=[["/","Home"],["/brands/","Our Brands"],["/about/","About"],["/contact/","Contact"]];
export default function Header(){
 const pathname=usePathname();
 const {t}=useLanguage();
 const [open,setOpen]=useState(false);
 const menuButton=useRef(null);
 const headerRef=useRef(null);
 const routePath=pathname?.replace(/^\/(?:en|id)(?=\/|$)/,"")||"/";
 const current=(href)=>href==="/"?routePath==="/":routePath===href.slice(0,-1)||routePath.startsWith(href);
 useEffect(()=>{setOpen(false)},[pathname]);
 useEffect(()=>{
  if(!open)return;
  function onKey(e){if(e.key==="Escape"){setOpen(false);menuButton.current?.focus()}}
  function onOutside(e){if(!headerRef.current?.contains(e.target))setOpen(false)}
  const media=window.matchMedia("(min-width: 901px)");
  const onResize=()=>{if(media.matches)setOpen(false)};
  document.addEventListener("keydown",onKey);document.addEventListener("pointerdown",onOutside);media.addEventListener("change",onResize);
  return()=>{document.removeEventListener("keydown",onKey);document.removeEventListener("pointerdown",onOutside);media.removeEventListener("change",onResize)}
 },[open]);
 return <header className="header site-header" ref={headerRef}>
  <div className="nav wrap">
   <LocalizedLink href="/" className="wordmark" aria-label={t("Asakai home")} onClick={()=>setOpen(false)}>asakai<span>.</span></LocalizedLink>
   <nav className="desktop-nav" aria-label={t("Main navigation")}>
    {links.map(([href,label])=><LocalizedLink key={href} href={href} className={"nav-link"+(current(href)?" is-current":"")} aria-current={current(href)?"page":undefined}>{t(label)}</LocalizedLink>)}
   </nav>
   <div className="nav-actions">
    <LanguageToggle/><ThemeToggle/>
    <LocalizedLink className="pill primary nav-cta" href="/contact/">{t("Get in Touch")} <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12l8-8M5 4h7v7"/></svg></LocalizedLink>
    <button ref={menuButton} className="mobile-menu-toggle" type="button" aria-label={t(open?"Close menu":"Open menu")} aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(v=>!v)}><span/><span/></button>
   </div>
  </div>
  <div className="mobile-navigation" id="mobile-navigation" hidden={!open}>
   <nav aria-label={t("Mobile navigation")}>
    {links.map(([href,label])=><LocalizedLink key={href} href={href} className={"mobile-nav-link"+(current(href)?" is-current":"")} aria-current={current(href)?"page":undefined} onClick={()=>setOpen(false)}>{t(label)}<span aria-hidden="true">↗</span></LocalizedLink>)}
   </nav>
   <LocalizedLink href="/contact/" className="pill primary" onClick={()=>setOpen(false)}>{t("Get in Touch")} <span aria-hidden="true">↗</span></LocalizedLink>
  </div>
 </header>
}
