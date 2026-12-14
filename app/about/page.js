import {T} from "../language";
import Link from "next/link";
import {BrandMark} from "../components";
import {brands} from "../data";

export const metadata={title:"About",description:"Discover Asakai, an ecosystem connecting anime, digital communities, commerce, and technology."};
const values=[
 ["01","Community first","Build around the people who share our interests."],
 ["02","Creative culture","Celebrate creativity and the stories that inspire us."],
 ["03","Digital innovation","Make technology useful, accessible, and meaningful."],
 ["04","Grow together","Create opportunities through collaboration."]
];
const stages=[
 {label:"ESTABLISHED COMMUNITY",name:"Websekai",desc:"Anime-focused social media and community content."},
 {label:"IN DEVELOPMENT",name:"Asakai Media & Disbot",desc:"Editorial media and Discord automation tools."},
 {label:"PLANNED",name:"Merch, Top Up & Waifu Chat",desc:"Expanding into merchandise, digital commerce, and AI interaction."}
];
export default function About(){return <main className="about-page">
 <section className="about-intro">
  <div className="wrap"><div className="eyebrow"><T>OUR STORY</T></div><h1><T>Built for</T> <em><T>digital culture.</T></em></h1><p><T id="Asakai adalah ekosistem digital yang menghubungkan komunitas anime, media, produk kreatif, dan teknologi untuk membuka peluang baru bagi generasi digital.">Asakai is a digital ecosystem connecting anime communities, media, creative products, and technology to unlock new possibilities for the digital generation.</T></p></div>
 </section>
 <section className="feature-band about-mission-band">
  <div className="wrap feature-grid about-mission-layout">
   <div className="about-mission-copy">
    <div className="eyebrow"><T>OUR MISSION</T></div>
    <h2><T id="Menciptakan ruang untuk">Creating spaces for</T> <em><T id="minat yang menyatukan kita.">the things we love.</T></em></h2>
    <p><T id="Kami membangun brand yang mencerminkan minat komunitas digital, mulai dari anime dan produk kreatif hingga berbagai alat yang membuat pengalaman online menjadi lebih baik.">We build brands that reflect the interests of digital communities, from anime and creative products to tools that make online experiences better.</T></p>
   </div>
   <div className="about-marks" aria-label="Asakai brands">{brands.map(brand=><Link href={"/brands/"+brand.slug+"/"} key={brand.slug}><BrandMark brand={brand}/><small>{brand.name}</small></Link>)}</div>
  </div>
 </section>
 <section className="section wrap about-original-values">
  <div className="section-heading"><div className="eyebrow"><T>OUR VALUES</T></div><h2><T>What drives</T> <em>Asakai.</em></h2></div>
  <div className="values about-original-values-grid">{values.map(([number,title,desc])=><article key={number}><span>{number}</span><h3><T>{title}</T></h3><p><T>{desc}</T></p></article>)}</div>
 </section>
 <section className="section wrap journey about-original-direction">
  <div className="section-heading"><div className="eyebrow"><T>OUR DIRECTION</T></div><h2><T>Building</T> <em><T>the ecosystem.</T></em></h2><p><T>A look at our current initiatives and what we are working towards.</T></p></div>
  <div className="timeline about-original-timeline">{stages.map(stage=><article key={stage.label}><small><T>{stage.label}</T></small><h3><T>{stage.name}</T></h3><p><T>{stage.desc}</T></p></article>)}</div>
 </section>
 <section className="about-closing"><div className="wrap"><div><div className="eyebrow"><T>WORK WITH US</T></div><h2><T>Let's create</T> <em><T>together.</T></em></h2><p><T>Explore opportunities for collaboration and discover what we are building.</T></p></div><Link className="pill primary" href="/contact/"><T>Get in Touch</T> ↗</Link></div></section>
 </main>}
