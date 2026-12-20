import Link from "next/link";
import {notFound} from "next/navigation";
import {concepts} from "./concepts.mjs";
import ProductGallery from "./product-gallery";
import "./storefront.css";
import "./product.css";

export function productParams(){return concepts.map(p=>({slug:p.slug}))}
export function productMetadata(locale,slug){
 const p=concepts.find(x=>x.slug===slug); if(!p)return {};
 const base="https://asakai.id/merch/";const url=base+locale+"/product/"+p.slug+"/";
 const desc=locale==="id"?p.id:p.en;
 return {title:p.name+" | Asakai Merch",description:desc,alternates:{canonical:url,languages:{id:base+"id/product/"+p.slug+"/",en:base+"en/product/"+p.slug+"/","x-default":base+"en/product/"+p.slug+"/"}},openGraph:{type:"website",title:p.name+" | Asakai Merch",description:desc,url,images:[{url:"https://asakai.id"+p.image,alt:p.name+" mockup"}]}};
}
export function ProductPage({locale,slug}){
 const p=concepts.find(x=>x.slug===slug);if(!p)notFound();
 const id=locale==="id";const others=concepts.filter(x=>x.slug!==slug);
 return <main className="mp-page"><div className="wrap">
  <nav className="mp-breadcrumb" aria-label={id?"Navigasi lokasi":"Breadcrumb"}><Link href={"/merch/"+locale+"/"}>ASAKAI MERCH</Link><span>/</span><Link href={"/merch/"+locale+"/#collection"}>{id?"KOLEKSI":"COLLECTION"}</Link><span>/</span><span>{p.name.toUpperCase()}</span></nav>
  <div className="mp-product"><ProductGallery product={p} locale={locale}/><section className="mp-info" aria-labelledby="product-title">
   <div className="mp-topline"><span>ASAKAI / {p.number}</span><span>{p.vibe}</span></div>
   <div className="mp-pill"><i/>{id?"DESAIN KONSEP":"CONCEPT DESIGN"}</div>
   <h1 id="product-title">{p.name}<span>.</span></h1>
   <p className="mp-tagline">{id?p.id:p.en}</p>
   <div className="mp-price"><small>{id?"HARGA":"PRICE"}</small><strong>{id?"Segera diumumkan":"To be announced"}</strong></div>
   <div className="mp-spec"><div><span>{id?"Status":"Status"}</span><strong>{id?"Pre-order belum dibuka":"Preorder not open yet"}</strong></div><div><span>{id?"Ukuran & bahan":"Sizes & material"}</span><strong>{id?"Akan diumumkan":"To be announced"}</strong></div></div>
   <div className="mp-market"><span>{id?"NANTINYA TERSEDIA DI":"COMING TO"}</span><div className="mp-marketplaces"><span>Shopee <small>{id?"segera":"soon"}</small></span><span>Tokopedia <small>{id?"segera":"soon"}</small></span></div><p>{id?"Tautan pembelian akan tersedia saat pre-order dibuka.":"Purchase links will be available when preorders open."}</p></div>
   <details className="mp-accordion"><summary>{id?"Tentang desain":"About the design"} <span>+</span></summary><p>{id?p.id:p.en}</p></details>
   <details className="mp-accordion"><summary>{id?"Ukuran dan panduan":"Size information"} <span>+</span></summary><p>{id?"Panduan ukuran akan diumumkan saat detail produk sudah siap.":"The size guide will be announced when product details are ready."}</p></details>
   <details className="mp-accordion"><summary>{id?"Informasi pre-order":"Preorder information"} <span>+</span></summary><p>{id?"Jadwal dan tautan marketplace akan diumumkan saat pre-order dibuka.":"Preorder dates and marketplace links will be announced when available."}</p></details>
  </section></div>
  <section className="mp-related"><div className="mp-related-head"><div><span>ASAKAI / COLLECTION</span><h2>{id?"LANJUT JELAJAHI.":"EXPLORE MORE."}</h2></div><Link href={"/merch/"+locale+"/#collection"}>{id?"LIHAT SEMUA":"VIEW ALL"} ↗</Link></div><div className="mp-related-grid">{others.map(x=><Link className="mp-related-card" key={x.slug} href={"/merch/"+locale+"/product/"+x.slug+"/"}><div><img src={x.image} alt={(id?"Mockup ":"Mockup of ")+x.name} loading="lazy"/><span>↗</span></div><small>{x.vibe}</small><h3>{x.name}</h3><p>{id?"Harga segera diumumkan":"Price to be announced"}</p></Link>)}</div></section>
 </div></main>
}
