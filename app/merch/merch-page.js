import "./merch.css";
import "./storefront.css";
import Showcase from "./showcase";
import {products} from "./catalog-data.mjs";
import {publishedProducts} from "./catalog-utils.mjs";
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
export function MerchPage({locale="en"}) {
 const brand=brands.find(item=>item.slug==="merch"); const id=locale==="id";
 return <>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeEntitySchema(brandProfileEntities(brand,locale,brandSeoContent.merch[locale].description))}}/>
  <main className="asakai-merch">
   <section className="am-hero">
    <div className="am-hero-media"><img src="/merch/collection/editorial-hero.webp" alt="" fetchPriority="high"/></div>
    <div className="wrap am-hero-inner">
     <div className="am-hero-top"><span>ASAKAI MERCH / 001</span><span>{id?"ANIME · STREETWEAR":"ANIME · STREETWEAR"}</span></div>
     <div className="am-hero-content"><span className="am-overline"><i/> {id?"TERINSPIRASI DARI DUNIA ANIME":"INSPIRED BY ANIME CULTURE"}</span><h1>{id?<>PAKAI<br/>CERITAMU<span>.</span></>:<>WEAR<br/>YOUR WORLD<span>.</span></>}</h1><p>{id?"Budaya yang kamu suka, jadi bagian dari gayamu.":"The worlds you love, made part of your everyday."}</p><a href="#collection" className="am-button">{id?"Jelajahi koleksi":"Explore collection"}<span aria-hidden="true">↗</span></a></div>
     <div className="am-hero-bottom"><span>{id?"KOLEKSI PERTAMA":"THE FIRST COLLECTION"}</span><span>{id?"VISUAL KONSEP":"CONCEPT VISUAL"}</span></div>
    </div>
   </section>
   <div className="am-strip"><div className="wrap"><span>ASAKAI / MERCH</span><p>{id?"TERINSPIRASI ANIME. DIRANCANG UNTUK KESEHARIAN.":"INSPIRED BY ANIME. DESIGNED FOR EVERYDAY."}</p><a href="#collection">{id?"LIHAT KOLEKSI":"VIEW COLLECTION"} ↘</a></div></div>
   <Showcase locale={locale}/>
   {publishedProducts(products).length>0&&<Catalog locale={locale}/>}
   <section className="am-editorial"><div className="wrap am-editorial-grid">
    <div className="am-editorial-copy"><span className="am-overline">THE ASAKAI WORLD / 01</span><h2>{id?<>BUKAN<br/>SEKADAR<br/><em>KAOS.</em></>:<>MORE THAN<br/>A <em>TEE.</em></>}</h2><p>{id?"Terinspirasi dari anime, dibuat untuk menemani cerita sehari-hari. Asakai Merch adalah ruang untuk membawa dunia favoritmu lebih dekat.":"Inspired by anime and made for everyday stories. Asakai Merch brings the worlds you love a little closer."}</p><a href="#collection" className="am-editorial-link">{id?"TEMUKAN DESAINMU":"DISCOVER THE COLLECTION"} <span>↗</span></a></div>
    <div className="am-editorial-images"><img src="/merch/collection/neon.webp" alt={id?"Mockup kaos Neon Wanderer":"Neon Wanderer t-shirt mockup"} loading="lazy"/><div className="am-editorial-caption"><span>DESIGN / 01</span><strong>NEON WANDERER</strong><span>{id?"MOCKUP DIGITAL":"DIGITAL MOCKUP"}</span></div></div>
   </div></section>
   <section className="am-end"><div className="wrap am-end-inner"><span className="am-overline">{id?"TETAP TERHUBUNG":"STAY IN THE LOOP"}</span><h2>{id?<>CERITA INI<br/><em>BARU DIMULAI.</em></>:<>THIS IS ONLY<br/><em>THE BEGINNING.</em></>}</h2><p>{id?"Detail koleksi dan pembukaan pre-order akan diumumkan saat siap.":"Collection details and preorder dates will be announced when ready."}</p><a className="am-outline" href={"/"+locale+"/contact/"}>{id?"HUBUNGI ASAKAI":"CONTACT ASAKAI"} ↗</a></div></section>
  </main>
 </>;
}
