import Link from "next/link";
import {notFound} from "next/navigation";
import {brands} from "../../data";
import {BrandMark} from "../../components";

export const dynamicParams=false;
export function generateStaticParams(){return brands.map(b=>({slug:b.slug}))}
export async function generateMetadata({params}){
 const {slug}=await params;
 const b=brands.find(x=>x.slug===slug);
 return {title:b?.name||"Brand",description:b?.desc};
}
export default async function Brand({params}){
 const {slug}=await params;
 const b=brands.find(x=>x.slug===slug);
 if(!b)notFound();
 const related=brands.filter(x=>x.slug!==slug&&x.category===b.category);
 return <main className="brand-profile" style={{"--profile-accent":b.color}}>
  <section className="profile-hero">
   <div className="wrap">
    <Link className="profile-back" href="/brands/">← <span>All Brands</span></Link>
    <div className="profile-intro">
     <div className="profile-art"><BrandMark brand={b}/></div>
     <div className="profile-heading">
      <div className="profile-category"><i aria-hidden="true"/>{b.category}</div>
      <h1>{b.name}</h1><p>{b.desc}</p>
      <div className="profile-status"><span className="profile-status-dot" aria-hidden="true"/>{b.status}</div>
     </div>
    </div>
   </div>
  </section>
  <section className="wrap profile-info" aria-labelledby="profile-info-title">
   <div><div className="eyebrow">PART OF ASAKAI</div><h2 id="profile-info-title">Discover <em>{b.name}</em></h2><p>{b.domain?"Platform ini merupakan bagian dari ekosistem Asakai. Informasi akses layanan akan diperbarui setelah siap digunakan.":"Brand media dan komunitas dalam ekosistem Asakai. Tautan kanal resmi akan ditambahkan setelah tersedia."}</p><Link className="pill secondary" href="/contact/">Get in Touch <span aria-hidden="true">↗︎</span></Link></div>
   <dl className="profile-facts">
    <div><dt>Category</dt><dd>{b.category}</dd></div>
    <div><dt>Status</dt><dd>{b.status}</dd></div>
    {b.domain&&<div><dt>Planned platform</dt><dd>{b.domain}</dd></div>}
    <div><dt>{b.domain?"Access":"Social channels"}</dt><dd>Link belum tersedia</dd></div>
   </dl>
  </section>
  <section className="wrap profile-related" aria-labelledby="profile-related-title">
   <div className="profile-related-heading"><h2 id="profile-related-title">Explore more <em>brands.</em></h2><Link className="text-link" href="/brands/">View All Brands →</Link></div>
   <div className="profile-related-grid">{related.map(x=><Link key={x.slug} href={"/brands/"+x.slug+"/"} className="profile-related-item"><BrandMark brand={x}/><div><h3>{x.name}</h3><p>{x.category}</p></div><span aria-hidden="true">↗︎</span></Link>)}</div>
  </section>
 </main>
}