"use client";
import {useMemo,useState} from "react";
import Link from "next/link";
import {concepts} from "./concepts.mjs";
export default function Showcase({locale}) {
 const id=locale==="id"; const [search,setSearch]=useState("");
 const visible=useMemo(()=>concepts.filter(p=>(p.name+" "+p.vibe+" "+p.id+" "+p.en).toLowerCase().includes(search.trim().toLowerCase())),[search]);
 return <section className="am-products" id="collection"><div className="wrap">
  <div className="am-section-top"><div><span className="am-kicker">{id?"THE FIRST DROP / 01":"THE FIRST DROP / 01"}</span><h2>{id?"PILIH CERITAMU.":"FIND YOUR WORLD."}</h2></div><p>{id?"Tiga desain, tiga dunia. Jelajahi koleksi perdana Asakai Merch.":"Three designs, three worlds. Explore the first Asakai Merch collection."}</p></div>
  <div className="am-catalog-bar"><div className="am-tabs"><span>{id?"Semua desain":"All designs"}</span><small>{visible.length.toString().padStart(2,"0")}</small></div><label className="am-search"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16 16 4 4"/></svg><span className="am-sr">{id?"Cari desain":"Search designs"}</span><input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder={id?"Cari desain":"Search designs"}/></label></div>
  {visible.length?<div className="am-grid">{visible.map(p=><Link className="am-card" key={p.slug} href={"/merch/"+locale+"/product/"+p.slug+"/"} aria-label={(id?"Lihat detail ":"View details for ")+p.name}><span className="am-card-visual"><img src={p.image} alt="" loading="lazy"/><span className="am-card-badge">{id?"DESAIN KONSEP":"CONCEPT DESIGN"}</span><span className="am-card-arrow" aria-hidden="true">↗</span></span><span className="am-card-meta"><span>{p.vibe}</span><span>ASAKAI / {p.number}</span></span><span className="am-card-title">{p.name}<span>↗</span></span><span className="am-card-bottom">{id?"Harga segera diumumkan":"Price to be announced"}<span>{id?"LIHAT DETAIL":"VIEW DETAILS"}</span></span></Link>)}</div>:<div className="am-no-result"><strong>{id?"Desain tidak ditemukan.":"No designs found."}</strong><p>{id?"Coba kata kunci lain.":"Try another search."}</p><button onClick={()=>setSearch("")}>{id?"Hapus pencarian":"Clear search"}</button></div>}
  <p className="am-concept-note">{id?"Gambar adalah mockup digital; produk fisik dan jadwal pre-order sedang disiapkan.":"Images are digital mockups; physical products and preorder dates are being prepared."}</p>

 </div></section>
}
