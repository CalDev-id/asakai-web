import {T} from "../language";
import Link from "next/link";
import {BrandMark} from "../components";
import {brands} from "../data";

export const metadata={title:"About",description:"Discover Asakai, an ecosystem connecting anime, digital communities, commerce, and technology."};
const stages=[
 {year:"2018",desc:"Eventually got banned.",slug:"wibusekai",title:"Wibusekai",image:"/brands/wibusekai-2018.webp"},
 {year:"2020",desc:"Anime community and digital culture content.",slug:"websekai"},
 {year:"2020",desc:"Anime memes and humor for the community.",slug:"shitpostsuki"},
 {year:"2021",desc:"Anime and Japanese pop culture content for fans.",slug:"wibusekai",title:"Wibusekaindo"},
 {year:"2026",desc:"Editorial media for anime, manga, entertainment, and Japanese pop culture.",slug:"media"},
 {year:"2026",desc:"Tools to create and manage Discord bots.",slug:"disbot"},
 {year:"FUTURE",desc:"Anime-inspired apparel and merchandise.",slug:"merch",future:true},
 {year:"FUTURE",desc:"Game top-ups and digital products.",slug:"topup",future:true},
 {year:"FUTURE",desc:"Interactive AI character experiences.",slug:"waifu",future:true}
];
export default function About(){return <main className="about-page">
 <section className="about-intro">
  <div className="wrap"><div className="eyebrow"><T>OUR STORY</T></div><h1><T>Built for</T> <em><T>digital culture.</T></em></h1><p><T id="Asakai adalah ekosistem digital yang menghubungkan komunitas anime, media, produk kreatif, dan teknologi untuk membuka peluang baru bagi generasi digital.">Asakai is a digital ecosystem connecting anime communities, media, creative products, and technology to unlock new possibilities for the digital generation.</T></p></div>
 </section>
 <section className="about-mission-band">
  <div className="wrap about-mission-layout">
   <div className="about-mission-copy">
    <div className="eyebrow"><T>OUR MISSION</T></div>
    <h2><T id="Menciptakan ruang untuk">Creating spaces for</T> <em><T id="minat yang menyatukan kita.">the things we love.</T></em></h2>
    <p><T id="Kami percaya bahwa minat yang sama dapat mempertemukan orang dan membuka peluang baru. Berawal dari komunitas anime dan budaya digital, Asakai membangun ruang untuk menemukan, berbagi, dan merayakan hal yang kita cintai.">We believe shared interests bring people together and open up new possibilities. Rooted in anime communities and digital culture, Asakai builds spaces to discover, share, and celebrate the things we love.</T></p>
    <p><T id="Melalui delapan brand dan inisiatif, kami menghubungkan media, produk kreatif, dan teknologi dalam satu ekosistem. Setiap brand memiliki identitas sendiri, dengan tujuan bersama untuk menciptakan pengalaman digital yang lebih bermakna.">Through eight brands and initiatives, we connect media, creative products, and technology in one ecosystem. Each brand has its own identity, united by a shared purpose: creating more meaningful digital experiences.</T></p>
    <div className="about-mission-numbers"><div><strong>85K+</strong><span><T>Total Followers</T></span></div><div><strong>{brands.length}</strong><span><T>Brands & Initiatives</T></span></div></div>
   </div>
   <div className="about-collage" aria-label="Asakai brands">
    <svg className="about-collage-lines" viewBox="0 0 500 440" fill="none" aria-hidden="true"><circle cx="335" cy="123" r="117"/><circle cx="145" cy="246" r="96"/><circle cx="345" cy="343" r="80"/><path d="M95 66 335 123 455 224 345 343 215 396 60 374 145 246 95 66M145 246 335 123M145 246 345 343"/></svg>
    {[
     ["websekai",67,28,39],["shitpostsuki",29,56,32],["wibusekai",69,78,26],
     ["media",19,15,16],["merch",43,12,13],["disbot",91,51,13],["topup",12,85,14],["waifu",43,90,13]
    ].map(([slug,x,y,size])=>{const b=brands.find(item=>item.slug===slug);return <Link key={slug} href={"/brands/"+slug+"/"} className={"about-collage-brand"+(b.image?" has-art":"")} style={{"--x":x+"%","--y":y+"%","--size":size+"%"}} aria-label={b.name}><BrandMark brand={b}/></Link>})}
   </div>
  </div>
 </section>
 <section className="wrap about-vision">
  <div className="eyebrow"><T id="VISI KAMI">OUR VISION</T></div><h2><T id="Ekosistem penuh">An ecosystem of</T> <em><T id="peluang baru.">possibilities.</T></em></h2>
  <p><T id="Menjadi ekosistem digital yang menghubungkan komunitas, kreativitas, dan teknologi untuk membuka peluang baru bagi generasi digital.">To become a digital ecosystem that connects communities, creativity, and technology to unlock new opportunities for the digital generation.</T></p>
 </section>
 <section className="wrap about-direction">
  <div className="eyebrow"><T>JOURNEY</T></div><h2><T>Our</T> <em><T>Milestones</T></em></h2><p><T>From our early community roots to the ecosystem we are building next.</T></p>
  <div className="timeline about-timeline">{stages.map((stage,index)=>{const brand=brands.find(item=>item.slug===stage.slug);if(!brand)return null;const markBrand=stage.image?{...brand,image:stage.image}:brand;return <article key={stage.year+"-"+stage.slug+"-"+index} className={stage.future?"is-future":""} style={{"--milestone-row":index+1}}><div className="about-timeline-meta"><small className="about-timeline-year"><T>{stage.year}</T></small>{stage.future&&<span className="about-timeline-status"><T>FUTURE DEVELOPMENT</T></span>}</div><Link className={"about-timeline-logo"+(stage.image?" is-full-art":"")} href={"/brands/"+brand.slug+"/"} aria-label={stage.title||brand.name}><BrandMark brand={markBrand}/></Link><h3><Link href={"/brands/"+brand.slug+"/"}>{stage.title||brand.name}</Link></h3><p><T>{stage.desc}</T></p></article>})}</div>
 </section>
 <section className="about-closing"><div className="wrap"><div><div className="eyebrow"><T>WORK WITH US</T></div><h2><T>Let's create</T> <em><T>together.</T></em></h2><p><T>Explore opportunities for collaboration and discover what we are building.</T></p></div><Link className="pill primary" href="/contact/"><T>Get in Touch</T> ↗</Link></div></section>
 </main>}