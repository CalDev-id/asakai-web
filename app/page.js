"use client";
import {T,useLanguage} from "./language";
import LocalizedLink from "./localized-link";import {brands} from "./data";import {BrandMark,SectionHeading} from "./components";import {RotatingWords} from "./motion";
const heroBrands=["media","websekai","disbot","merch","topup","shitpostsuki","wibusekai"].map(slug=>brands.find(b=>b.slug===slug));
export default function Home(){const {t}=useLanguage();return <main><section className="hero hero-v4">
  <div className="hero-v4-grid" aria-hidden="true"/>
  <div className="hero-v4-blob hero-v4-blob-one" aria-hidden="true"/>
  <div className="hero-v4-blob hero-v4-blob-two" aria-hidden="true"/>
  <div className="hero-v4-wrap">
    <div className="hero-v4-copy">
      <div className="hero-v4-eyebrow"><span/><T>ASAKAI ECOSYSTEM</T><i>2026</i></div>
      <h1><span><T>Where interests become</T></span><em><T>possibilities.</T></em></h1>
      <p><T>Connecting anime, creative communities, commerce, and technology. One ecosystem for the things we love.</T></p>
      <div className="actions">
        <LocalizedLink className="pill primary" href="/brands/"><T>Explore Our Brands</T> <span aria-hidden="true">↗</span></LocalizedLink>
        <LocalizedLink className="pill secondary" href="/about/"><T>Discover Asakai</T> <span aria-hidden="true">→</span></LocalizedLink>
      </div>
      <div className="hero-v4-note"><span/> <T>Culture, made personal.</T></div>
    </div>
    <div className="hero-v4-visual" aria-label={t("Explore Asakai brands")}>
      <div className="hero-v4-card">
        <div className="hero-v4-card-top"><strong>asakai<span>.</span></strong><small><T>THE COLLECTIVE</T></small></div>
        <div className="hero-v4-card-title"><T>Things we love,<br/><em>made to move.</em></T></div>
        <div className="hero-v4-card-rule"/>
        <div className="hero-v4-card-footer"><span><T>MEDIA</T></span><span><T>COMMUNITY</T></span><span><T>COMMERCE</T></span></div>
      </div>
      <LocalizedLink className="hero-v4-sticker hero-v4-sticker-media" href={"/brands/"+heroBrands[0].slug+"/"}><BrandMark brand={heroBrands[0]} priority/><span>{heroBrands[0].name}</span></LocalizedLink>
      <LocalizedLink className="hero-v4-sticker hero-v4-sticker-websekai" href={"/brands/"+heroBrands[1].slug+"/"}><BrandMark brand={heroBrands[1]} priority/><span>{heroBrands[1].name}</span></LocalizedLink>
      <LocalizedLink className="hero-v4-sticker hero-v4-sticker-disbot" href={"/brands/"+heroBrands[2].slug+"/"}><BrandMark brand={heroBrands[2]} priority/><span>{heroBrands[2].name}</span></LocalizedLink>
      <div className="hero-v4-orbit-dot hero-v4-orbit-dot-one" aria-hidden="true"/>
      <div className="hero-v4-orbit-dot hero-v4-orbit-dot-two" aria-hidden="true"/>
    </div>
  </div>
  <a className="scroll-cue" href="#ecosystem" aria-label={t("Explore ecosystem")}>↓</a>
</section>
<section className="section wrap" id="ecosystem" data-reveal><SectionHeading label={<T>OUR ECOSYSTEM</T>} title={<><T>Different passions.</T><br/> <T>Building</T> <RotatingWords/></>}><T>Bringing culture, creativity, and innovation together through brands with their own identity.</T></SectionHeading><div className="brand-strip">{brands.map(b=><LocalizedLink href={"/brands/"+b.slug+"/"} key={b.slug}><BrandMark brand={b}/><span>{b.name}</span></LocalizedLink>)}</div><h3 className="ecosystem-stats-title"><T>Our Ecosystem in</T> <em><T>Numbers</T></em></h3><div className="facts ecosystem-facts"><div><strong><b data-count="85" data-count-digits="1">85</b>K+</strong><small><T>Total Followers</T></small></div><div><strong><b data-count={brands.length} data-count-digits="1">{brands.length}</b></strong><small><T>Brands & Initiatives</T></small></div><div><strong><b data-count={new Set(brands.map(b=>b.category)).size} data-count-digits="1">{new Set(brands.map(b=>b.category)).size}</b></strong><small><T>Business Sectors</T></small></div></div><div className="center"><LocalizedLink className="pill secondary" href="/brands/"><T>View All Brands</T> →</LocalizedLink></div></section>
<section className="marquee-section"><SectionHeading label={<T>MEET THE COLLECTIVE</T>} title={<><T>Our brands,</T> <em><T>always in motion.</T></em></>}/><div className="marquee-window"><div className="marquee-track">{[0,1].map(copy=><div className="marquee-group" key={copy} aria-hidden={copy===1?true:undefined}>{brands.map(b=>copy===0?<LocalizedLink key={b.slug} href={"/brands/"+b.slug+"/"}><BrandMark brand={b}/>{b.name}</LocalizedLink>:<span key={b.slug}><BrandMark brand={b}/>{b.name}</span>)}</div>)}</div></div></section><section className="feature-band" data-reveal><div className="wrap feature-grid"><div><div className="eyebrow"><T>BUILT FOR WHAT'S NEXT</T></div><h2><T>Culture is our starting point.</T><br/><em><T>Creativity takes us further.</T></em></h2></div><div><p><T>Asakai grows at the intersection of entertainment and technology. We create spaces, tools, and products that reflect the passions of digital communities.</T></p><LocalizedLink className="text-link" href="/about/"><T>More about our story</T> ↗</LocalizedLink></div></div></section><section className="section wrap closing" data-reveal><SectionHeading label={<T>LET'S CONNECT</T>} title={<><T>Good ideas grow</T> <em><T>together.</T></em></>}><T>Explore opportunities for collaboration and discover what we are building.</T></SectionHeading><LocalizedLink className="pill primary" href="/contact/"><T>Start a Conversation</T> ↗</LocalizedLink></section></main>}