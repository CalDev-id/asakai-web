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
   <section className="am-hero"><div className="wrap am-hero-grid">
    <div className="am-hero-copy"><div className="am-kicker"><span className="am-dot"/> ASAKAI MERCH / ANIME CULTURE</div><h1>{id?"Cerita yang":"Stories made"}<br/><em>{id?"bisa dipakai.":"to be worn."}</em></h1><p>{id?"Dari dunia yang kamu suka, untuk gaya yang terasa seperti kamu.":"From the worlds you love, to a style that feels like you."}</p><div className="am-actions"><a href="#collection" className="am-button">{id?"Lihat koleksi":"Explore collection"} <span>↗</span></a><span className="am-status"><i/>{id?"PRE-ORDER SEGERA HADIR":"PREORDER COMING SOON"}</span></div><div className="am-hero-foot"><span>ANIME INSPIRED</span><span>MADE FOR EVERYDAY</span><span>ASAKAI / 01</span></div></div>
    <div className="am-hero-visual"><img src="/merch/collection/kitsune.webp" alt={id?"Mockup kaos Kitsune Spirit tampak depan dan belakang":"Kitsune Spirit front and back t-shirt mockup"} fetchPriority="high"/><span className="am-image-top">ASAKAI MERCH <span>DESIGN / 03</span></span><div className="am-image-bottom"><div><small>{id?"KOLEKSI PERTAMA":"FIRST COLLECTION"}</small><strong>KITSUNE<br/>SPIRIT<span>.</span></strong></div><span>{id?"Mockup digital":"Digital mockup"}</span></div></div>
   </div></section>
   <div className="am-marquee" aria-hidden="true"><div>ANIME CULTURE <i>/</i> EVERYDAY STREETWEAR <i>/</i> ASAKAI MERCH <i>/</i> ANIME CULTURE <i>/</i> EVERYDAY STREETWEAR</div></div>
   <Showcase locale={locale}/>
   {publishedProducts(products).length>0&&<Catalog locale={locale}/>}
   <section className="am-story"><div className="wrap am-story-grid"><div><span className="am-kicker">THE STORY / ASAKAI</span><h2>{id?"Dari fandom,":"For the stories"}<br/><em>{id?"untuk keseharian.":"we carry."}</em></h2></div><div><p>{id?"Asakai Merch lahir dari kecintaan pada anime dan budaya kreatif. Kami ingin membawa cerita, karakter, dan imajinasi ke dalam gaya sehari-hari.":"Asakai Merch grows from a love of anime and creative culture, bringing stories and imagination into everyday style."}</p><a href="#collection">{id?"Jelajahi desain":"Explore the designs"} ↗</a></div></div></section>
   <section className="am-end"><div className="wrap am-end-inner"><span className="am-kicker">{id?"IKUTI PERJALANANNYA":"THE JOURNEY STARTS HERE"}</span><h2>{id?"Ini baru":"This is just"} <em>{id?"permulaan.":"the beginning."}</em></h2><p>{id?"Detail koleksi dan pembukaan pre-order akan diumumkan saat siap.":"Collection details and the preorder opening will be announced when ready."}</p><a className="am-button am-outline" href={"/"+locale+"/contact/"}>{id?"Hubungi Asakai":"Contact Asakai"} ↗</a></div></section>
  </main>
 </>;
}
