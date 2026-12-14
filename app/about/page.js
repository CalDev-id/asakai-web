import {T} from "../language";
import Link from "next/link";
import {BrandMark} from "../components";
import {brands} from "../data";

export const metadata={title:"About",description:"Discover Asakai, an ecosystem connecting anime, digital communities, commerce, and technology."};
const values=[
 ["Community first","Build around the people who share our interests."],
 ["Creative culture","Celebrate creativity and the stories that inspire us."],
 ["Digital innovation","Make technology useful, accessible, and meaningful."],
 ["Grow together","Create opportunities through collaboration."]
];
const stages=[
 {label:"ESTABLISHED COMMUNITY",desc:"Anime-focused social media and community content.",slugs:["websekai","shitpostsuki","wibusekai"]},
 {label:"IN DEVELOPMENT",desc:"Editorial media and Discord automation tools.",slugs:["media","disbot"]},
 {label:"PLANNED",desc:"Expanding into merchandise, digital commerce, and AI interaction.",slugs:["merch","topup","waifu"]}
];
export default function About(){return <main className="about-page">
 <section className="about-intro">
  <div className="wrap"><h1><T>Built for</T> <em><T>digital culture.</T></em></h1><p><T>Asakai brings together entertainment, commerce, communities, and technology.</T></p></div>
 </section>
 <section className="wrap about-story">
  <div className="about-story-copy" data-reveal>
   <div className="eyebrow"><T>OUR STORY</T></div>
   <h2><T id="Berawal dari minat.">It starts with passion.</T><br/><em><T id="Tumbuh bersama.">It grows together.</T></em></h2>
   <p><T id="Asakai dibangun dengan satu gagasan: minat yang sama dapat membuka peluang baru. Berawal dari komunitas anime dan budaya digital, kami mengembangkan ekosistem yang menghubungkan media, produk kreatif, serta teknologi.">Asakai is built around a simple idea: shared interests can open up new possibilities. Rooted in anime communities and digital culture, we are developing an ecosystem that connects media, creative products, and technology.</T></p>
   <p><T id="Setiap brand memiliki identitas dan tujuannya sendiri, tetapi semuanya terhubung oleh semangat untuk menciptakan pengalaman yang bermakna bagi komunitas.">Each brand has its own identity and purpose, connected by a shared ambition to create meaningful experiences for communities.</T></p>
   <Link className="text-link" href="/brands/"><T>Explore Our Brands</T> →</Link>
  </div>
  <div className="about-collective" aria-label="Asakai brands">
   <div className="about-collective-center" aria-hidden="true">asakai<span>.</span></div>
   {brands.map((b,i)=><Link key={b.slug} href={"/brands/"+b.slug+"/"} className="about-collective-brand" style={{"--angle":(i*45-90)+"deg"}} aria-label={b.name}><BrandMark brand={b}/></Link>)}
  </div>
 </section>
 <section className="about-purpose">
  <div className="wrap about-purpose-grid">
   <article><div className="eyebrow"><T id="VISI KAMI">OUR VISION</T></div><h2><T id="Ekosistem tanpa batas minat.">An ecosystem of possibilities.</T></h2><p><T id="Menjadi ekosistem digital yang menghubungkan komunitas, kreativitas, dan teknologi untuk membuka peluang baru bagi generasi digital.">To become a digital ecosystem that connects communities, creativity, and technology to unlock new opportunities for the digital generation.</T></p></article>
   <article><div className="eyebrow"><T>OUR MISSION</T></div><h2><T>Make room for</T> <em><T>what we love.</T></em></h2><p><T>We build brands that reflect the interests of digital communities, from anime and creative products to tools that make online experiences better.</T></p></article>
  </div>
 </section>
 <section className="wrap about-values">
  <div className="eyebrow"><T>OUR VALUES</T></div><h2><T>What drives</T> <em>Asakai.</em></h2>
  <div className="about-values-grid">{values.map(([title,desc])=><article key={title}><span className="about-value-mark" aria-hidden="true"/><h3><T>{title}</T></h3><p><T>{desc}</T></p></article>)}</div>
 </section>
 <section className="wrap about-direction">
  <div className="eyebrow"><T>OUR DIRECTION</T></div><h2><T>Building</T> <em><T>the ecosystem.</T></em></h2><p><T>A look at our current initiatives and what we are working towards.</T></p>
  <div className="about-stages">{stages.map((stage,i)=><article className="about-stage" key={stage.label}><div className="about-stage-copy"><div className="about-stage-label"><span aria-hidden="true" className={"stage-dot stage-dot-"+i}/><T>{stage.label}</T></div><p><T>{stage.desc}</T></p></div><div className="about-stage-brands">{stage.slugs.map(slug=>{const b=brands.find(x=>x.slug===slug);return <Link href={"/brands/"+slug+"/"} key={slug}><BrandMark brand={b}/><span>{b.name}</span><span className="about-stage-arrow" aria-hidden="true">↗︎</span></Link>})}</div></article>)}</div>
 </section>
 <section className="about-closing"><div className="wrap"><div><div className="eyebrow"><T>WORK WITH US</T></div><h2><T>Let's create</T> <em><T>together.</T></em></h2><p><T>Explore opportunities for collaboration and discover what we are building.</T></p></div><Link className="pill primary" href="/contact/"><T>Get in Touch</T> ↗</Link></div></section>
 </main>}