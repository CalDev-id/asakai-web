import "./merch.css";
import Catalog from "./catalog";
import {brandSeoContent} from "../brand-content";
import {brands} from "../data";
import {createPageMetadata} from "../seo";
import {brandProfileEntities,serializeEntitySchema} from "../entity-schema";

export function merchMetadata(locale) {
 const content=brandSeoContent.merch[locale];
 const metadata=createPageMetadata(locale,{path:"/merch/",title:content.title,description:content.description,keywords:content.keywords||[]});
 const canonical=locale==="id"?"https://asakai.id/merch/id/":"https://asakai.id/merch/en/";
 return {...metadata,alternates:{canonical,languages:{en:"https://asakai.id/merch/en/",id:"https://asakai.id/merch/id/","x-default":"https://asakai.id/merch/en/"}},openGraph:{...metadata.openGraph,url:canonical}};
}
const copy = {
 en: {
  eyebrow: "ASAKAI MERCH · ANIME & STREET CULTURE",
  title: "Wear what", titleAccent: "you love.",
  intro: "Anime culture, made for everyday life. Discover the world of Asakai Merch.",
  explore: "Explore the concept", label: "A NEW CHAPTER", coming: "COMING SOON",
  heroNote: "Concept visual · not an actual product", first: "01 / THE IDEA",
  heading: "Made for the things", headingAccent: "you love.",
  description: "From anime-inspired graphics to everyday essentials, Asakai Merch brings fandom and streetwear together in one place.",
  second: "02 / EXPLORE", categoryHeading: "A world to wear.", categoryIntro: "A glimpse of what we’re building.",
  categories: [["01", "Graphic tees", "Anime-inspired designs for your everyday rotation."], ["02", "Streetwear", "Easy-to-wear pieces made for life beyond the screen."], ["03", "Merch & more", "More ways to bring your favorite culture along."]],
  third: "03 / WHAT'S NEXT", closing: "The story is", closingAccent: "just beginning.",
  closingBody: "We’re preparing Asakai Merch. Product details and ways to shop will be shared when they’re ready.",
  contact: "Get in touch", top: "Back to top"
 },
 id: {
  eyebrow: "ASAKAI MERCH · ANIME & STREET CULTURE",
  title: "Pakai apa yang", titleAccent: "kamu suka.",
  intro: "Budaya anime untuk keseharianmu. Kenalan dengan dunia Asakai Merch.",
  explore: "Jelajahi konsepnya", label: "AWAL CERITA BARU", coming: "SEGERA HADIR",
  heroNote: "Visual konsep · bukan produk asli", first: "01 / IDE KAMI",
  heading: "Dibuat untuk hal yang", headingAccent: "kamu suka.",
  description: "Dari grafis terinspirasi anime hingga pakaian sehari-hari, Asakai Merch menyatukan fandom dan streetwear dalam satu tempat.",
  second: "02 / JELAJAHI", categoryHeading: "Dunia yang bisa kamu pakai.", categoryIntro: "Sekilas tentang apa yang sedang kami siapkan.",
  categories: [["01", "Graphic tees", "Desain terinspirasi anime untuk keseharianmu."], ["02", "Streetwear", "Pakaian yang nyaman untuk aktivitas di luar layar."], ["03", "Merch & lainnya", "Lebih banyak cara membawa budaya favoritmu." ]],
  third: "03 / SELANJUTNYA", closing: "Ceritanya baru", closingAccent: "dimulai.",
  closingBody: "Asakai Merch sedang kami siapkan. Detail produk dan cara belanja akan diumumkan saat sudah tersedia.",
  contact: "Hubungi kami", top: "Kembali ke atas"
 }
};
export function MerchPage({locale="en"}) {
 const brand=brands.find(item=>item.slug==="merch");
 const t=copy[locale] || copy.en;
 return <>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeEntitySchema(brandProfileEntities(brand,locale,brandSeoContent.merch[locale].description))}}/>
  <main className="merch-page" id="merch-top">
   <section className="merch-hero">
    <div className="wrap merch-hero-inner">
     <div className="merch-hero-copy">
      <div className="merch-kicker"><span/>{t.eyebrow}</div>
      <h1>{t.title}<br/><em>{t.titleAccent}</em></h1>
      <p>{t.intro}</p>
      <div className="merch-actions"><a className="merch-btn merch-btn-primary" href="#catalog">{locale==="id"?"Lihat koleksi":"Explore collection"}<span aria-hidden="true">↘</span></a><span className="merch-status"><i/>{t.coming}</span></div>
     </div>
     <div className="merch-visual">
      <img className="merch-concept" src="/merch/concept.webp" alt="" />
      <div className="merch-visual-top"><span>ASAKAI / MERCH</span><span>EST. / ASAKAI</span></div>
      <div className="merch-visual-bottom"><div><small>{t.label}</small><strong>ASAKAI<br/>MERCH<span>.</span></strong></div><span className="merch-visual-note">{t.heroNote}</span></div>
     </div>
    </div>
    <div className="wrap merch-scroll"><span>ASAKAI MERCH / 01</span><span>ANIME · STREETWEAR · COMMUNITY</span></div>
   </section>
   <Catalog locale={locale}/>
   <section className="wrap merch-story" id="merch-story">
    <div><div className="merch-overline">{t.first}</div><h2>{t.heading}<br/><em>{t.headingAccent}</em></h2></div>
    <p>{t.description}</p>
   </section>
   <section className="merch-collection" id="merch-collection"><div className="wrap">
    <div className="merch-section-head"><div><div className="merch-overline">{t.second}</div><h2>{t.categoryHeading}</h2></div><p>{t.categoryIntro}</p></div>
    <div className="merch-categories">{t.categories.map(([number,title,description])=><article className="merch-category" key={number}><div className="merch-category-top"><span>{number}</span><span aria-hidden="true">↗</span></div><div className="merch-category-name">{title}</div><p>{description}</p></article>)}</div>
   </div></section>
   <section className="wrap merch-closing"><div className="merch-overline">{t.third}</div><h2>{t.closing}<br/><em>{t.closingAccent}</em></h2><p>{t.closingBody}</p><div className="merch-actions"><a className="merch-btn merch-btn-primary" href={"/"+locale+"/contact/"}>{t.contact}<span aria-hidden="true">↗</span></a><a className="merch-btn merch-btn-secondary" href="#merch-top">{t.top} ↑</a></div></section>
  </main>
 </>;
}
