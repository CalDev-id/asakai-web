"use client";
import {T,useLanguage} from "./language";
import LocalizedLink from "./localized-link";import {brands} from "./data";import {BrandMark,SectionHeading} from "./components";import {RotatingWords,HeroTypewriter} from "./motion";
const heroBrands=["media","websekai","disbot","merch","topup","shitpostsuki","wibusekai"].map(slug=>brands.find(b=>b.slug===slug));
export default function Home(){const {t}=useLanguage();return <main><section className="hero hero-v2">
<div className="hero-v2-noise" aria-hidden="true"/>
<div className="hero-v2-shell">
  <div className="hero-v2-copy">
    <div className="hero-v2-eyebrow"><span className="hero-v2-pulse"/> <T>ASAKAI ECOSYSTEM</T><span className="hero-v2-live"><T>07 ACTIVE</T></span></div>
    <h1><HeroTypewriter/></h1>
    <p><T>Connecting anime, creative communities, commerce, and technology. One ecosystem for the things we love.</T></p>
    <div className="actions">
      <LocalizedLink className="pill primary" href="/brands/"><T>Explore Our Brands</T> <span aria-hidden="true">↗</span></LocalizedLink>
      <LocalizedLink className="pill secondary" href="/about/"><T>Discover Asakai</T> <span aria-hidden="true">→</span></LocalizedLink>
    </div>
    <div className="hero-v2-metrics" aria-label={t("Asakai ecosystem metrics")}>
      <div><strong>07</strong><span><T>Brands in motion</T></span></div>
      <div><strong>04</strong><span><T>Creative sectors</T></span></div>
      <div><strong>∞</strong><span><T>Room to grow</T></span></div>
    </div>
  </div>
  <div className="hero-v2-stage" aria-label={t("Explore Asakai brands")}>
    <div className="hero-v2-stage-grid" aria-hidden="true"/>
    <div className="hero-v2-sweep" aria-hidden="true"/>
    <div className="hero-v2-core" aria-hidden="true"><span>A</span><strong>ASAKAI</strong><small><T>ONE ECOSYSTEM</T></small></div>
    {heroBrands.map((b,i)=><LocalizedLink key={b.slug} href={"/brands/"+b.slug+"/"} className={"hero-v2-node hero-v2-node-"+i+(b.image?" hero-v2-image":"")} style={{"--node-delay":(i*.12)+"s"}}>
      {b.image&&<span className="sr-only">{b.name}</span>}
      <BrandMark brand={b} priority/>
      <span>{b.name}</span>
    </LocalizedLink>)}
    <div className="hero-v2-legend" aria-hidden="true"><i/><span><T>Explore the collective</T></span></div>
  </div>
</div>
<a className="scroll-cue" href="#ecosystem" aria-label={t("Explore ecosystem")}>↓</a>
</section>
<section className="section wrap" id="ecosystem" data-reveal><SectionHeading label={<T>OUR ECOSYSTEM</T>} title={<><T>Different passions.</T><br/> <T>Building</T> <RotatingWords/></>}><T>Bringing culture, creativity, and innovation together through brands with their own identity.</T></SectionHeading><div className="brand-strip">{brands.map(b=><LocalizedLink href={"/brands/"+b.slug+"/"} key={b.slug}><BrandMark brand={b}/><span>{b.name}</span></LocalizedLink>)}</div><h3 className="ecosystem-stats-title"><T>Our Ecosystem in</T> <em><T>Numbers</T></em></h3><div className="facts ecosystem-facts"><div><strong><b data-count="85" data-count-digits="1">85</b>K+</strong><small><T>Total Followers</T></small></div><div><strong><b data-count={brands.length} data-count-digits="1">{brands.length}</b></strong><small><T>Brands & Initiatives</T></small></div><div><strong><b data-count={new Set(brands.map(b=>b.category)).size} data-count-digits="1">{new Set(brands.map(b=>b.category)).size}</b></strong><small><T>Business Sectors</T></small></div></div><div className="center"><LocalizedLink className="pill secondary" href="/brands/"><T>View All Brands</T> →</LocalizedLink></div></section>
<section className="marquee-section"><SectionHeading label={<T>MEET THE COLLECTIVE</T>} title={<><T>Our brands,</T> <em><T>always in motion.</T></em></>}/><div className="marquee-window"><div className="marquee-track">{[0,1].map(copy=><div className="marquee-group" key={copy} aria-hidden={copy===1?true:undefined}>{brands.map(b=>copy===0?<LocalizedLink key={b.slug} href={"/brands/"+b.slug+"/"}><BrandMark brand={b}/>{b.name}</LocalizedLink>:<span key={b.slug}><BrandMark brand={b}/>{b.name}</span>)}</div>)}</div></div></section><section className="feature-band" data-reveal><div className="wrap feature-grid"><div><div className="eyebrow"><T>BUILT FOR WHAT'S NEXT</T></div><h2><T>Culture is our starting point.</T><br/><em><T>Creativity takes us further.</T></em></h2></div><div><p><T>Asakai grows at the intersection of entertainment and technology. We create spaces, tools, and products that reflect the passions of digital communities.</T></p><LocalizedLink className="text-link" href="/about/"><T>More about our story</T> ↗</LocalizedLink></div></div></section><section className="section wrap closing" data-reveal><SectionHeading label={<T>LET'S CONNECT</T>} title={<><T>Good ideas grow</T> <em><T>together.</T></em></>}><T>Explore opportunities for collaboration and discover what we are building.</T></SectionHeading><LocalizedLink className="pill primary" href="/contact/"><T>Start a Conversation</T> ↗</LocalizedLink></section></main>}