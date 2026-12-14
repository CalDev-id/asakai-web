import {T} from "../../language";
import LocalizedLink from "../../localized-link";
import {notFound} from "next/navigation";
import {brands} from "../../data";
import {BrandMark} from "../../components";
import {brandSeoContent} from "../../brand-content";
import {createPageMetadata} from "../../seo";

export const dynamicParams=false;
export function generateStaticParams(){return brands.map(b=>({slug:b.slug}))}
export async function generateMetadata({params}){
 const {slug}=await params;
 const b=brands.find(x=>x.slug===slug);
 const content=brandSeoContent[slug]?.en;
 if(!b)return createPageMetadata("en",{path:`/brands/${slug}/`,title:"Brand",description:"Explore brands and digital communities in the Asakai ecosystem."});
 return createPageMetadata("en",{
  path:`/brands/${slug}/`,
  title:content?.title||b.name,
  description:content?.description||b.desc,
  keywords:content?.keywords||[]
 });
}
export default async function Brand({params,locale="en"}){
 const {slug}=await params;
 const b=brands.find(x=>x.slug===slug);
 if(!b)notFound();
 const related=brands.filter(x=>x.slug!==slug&&x.category===b.category);
 const story=brandSeoContent[slug]?.[locale]||brandSeoContent[slug]?.en;
 return <main className="brand-profile" style={{"--profile-accent":b.color}}>
  <section className="profile-hero">
   <div className="wrap">
    <LocalizedLink className="profile-back" href="/brands/">← <span><T>All Brands</T></span></LocalizedLink>
    <div className="profile-intro">
     <div className="profile-art"><BrandMark brand={b}/></div>
     <div className="profile-heading">
      <div className="profile-category"><i aria-hidden="true"/><T>{b.category}</T></div>
      <h1>{b.name}</h1><p><T>{b.desc}</T></p>
      <div className="profile-status"><span className="profile-status-dot" aria-hidden="true"/><T>{b.status}</T></div>
     </div>
    </div>
   </div>
  </section>
  <section className="wrap profile-info" aria-labelledby="profile-info-title">
   <div><div className="eyebrow"><T>PART OF ASAKAI</T></div><h2 id="profile-info-title"><T>Discover</T> <em>{b.name}</em></h2><p><T>{b.slug==="media"?"Asakai Media is live. Explore our editorial platform for anime, manga, entertainment, and Japanese pop culture.":b.slug==="disbot"?"Disbot is live and ready to use. Open the platform to create and manage your Discord bots.":b.domain?"Platform ini merupakan bagian dari ekosistem Asakai. Informasi akses layanan akan diperbarui setelah siap digunakan.":"Brand media dan komunitas dalam ekosistem Asakai. Tautan kanal resmi akan ditambahkan setelah tersedia."}</T></p>{b.slug==="media"?<a className="pill primary" href="https://media.asakai.id/" target="_blank" rel="noopener noreferrer"><T>Open Asakai Media</T> <span aria-hidden="true">↗︎</span></a>:b.slug==="disbot"?<a className="pill primary" href="https://disbot.asakai.id/" target="_blank" rel="noopener noreferrer"><T>Open Disbot</T> <span aria-hidden="true">↗︎</span></a>:b.instagram?<a className="pill primary" href={b.instagram} target="_blank" rel="noopener noreferrer"><T>Visit Instagram</T> <span aria-hidden="true">↗︎</span></a>:<LocalizedLink className="pill secondary" href="/contact/"><T>Get in Touch</T> <span aria-hidden="true">↗︎</span></LocalizedLink>}</div>
   <dl className="profile-facts">
    <div><dt><T>Category</T></dt><dd><T>{b.category}</T></dd></div>
    <div><dt><T>Status</T></dt><dd><T>{b.status}</T></dd></div>
    {b.domain&&<div><dt><T>{b.slug==="disbot"||b.slug==="media"?"Live platform":"Planned platform"}</T></dt><dd>{b.domain}</dd></div>}
    <div><dt><T>{b.domain?"Access":"Social channels"}</T></dt><dd>{b.slug==="media"?<a href="https://media.asakai.id/" target="_blank" rel="noopener noreferrer"><T>Open Asakai Media</T> ↗</a>:b.slug==="disbot"?<a href="https://disbot.asakai.id/" target="_blank" rel="noopener noreferrer"><T>Open Disbot</T> ↗</a>:b.instagram?<a href={b.instagram} target="_blank" rel="noopener noreferrer"><T>Visit Instagram</T> ↗</a>:<T>Link belum tersedia</T>}</dd></div>
   </dl>
  </section>
  <section className="wrap profile-story" aria-labelledby="profile-story-title">
   <div className="profile-story-copy">
    <div className="eyebrow"><T>PART OF ASAKAI</T></div>
    <h2 id="profile-story-title">{story?.heading||b.name}</h2>
    {story?.paragraphs?.map((paragraph,index)=><p key={index}>{paragraph}</p>)}
   </div>
  </section>
  <section className="wrap profile-related" aria-labelledby="profile-related-title">
   <div className="profile-related-heading"><h2 id="profile-related-title"><T>Explore more</T> <em><T>brands.</T></em></h2><LocalizedLink className="text-link" href="/brands/"><T>View All Brands</T> →</LocalizedLink></div>
   <div className="profile-related-grid">{related.map(x=><LocalizedLink key={x.slug} href={"/brands/"+x.slug+"/"} className="profile-related-item"><BrandMark brand={x}/><div><h3>{x.name}</h3><p><T>{x.category}</T></p></div><span aria-hidden="true">↗︎</span></LocalizedLink>)}</div>
  </section>
 </main>
}