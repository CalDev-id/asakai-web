"use client";
import {useMemo,useState} from "react";
import Link from "next/link";
import {concepts} from "./concepts.mjs";
import {collectionStyles,filterCollection} from "./showcase-filter.mjs";
export default function Showcase({locale}) {
 const id=locale==="id"; const [search,setSearch]=useState(""); const [style,setStyle]=useState("all"); const [sort,setSort]=useState("featured");
 const styles=useMemo(()=>collectionStyles(concepts),[]);
 const visible=useMemo(()=>filterCollection(concepts,{search,style,sort}),[search,style,sort]);
 const activeFilter=search.trim()!==""||style!=="all"||sort!=="featured";
 function reset(){setSearch("");setStyle("all");setSort("featured")}
 return <section className="am-products" id="collection"><div className="wrap">
  <div className="am-section-top"><div><span className="am-kicker">{id?"THE FIRST DROP / 01":"THE FIRST DROP / 01"}</span><h2>{id?"PILIH CERITAMU.":"FIND YOUR WORLD."}</h2></div><p>{id?"Jelajahi desain yang membawa dunia anime ke gaya sehari-hari.":"Explore designs that bring anime culture into your everyday style."}</p></div>
  <div className="am-catalog-bar"><div className="am-tabs"><span>{id?"Semua desain":"All designs"}</span><small aria-live="polite">{visible.length.toString().padStart(2,"0")}</small></div><div className="am-controls">
   <label className="am-search"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16 16 4 4"/></svg><span className="am-sr">{id?"Cari desain":"Search designs"}</span><input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder={id?"Cari desain":"Search designs"}/></label>
   <label className="am-select"><span className="am-sr">{id?"Filter gaya":"Filter style"}</span><select value={style} onChange={e=>setStyle(e.target.value)}><option value="all">{id?"Semua gaya":"All styles"}</option>{styles.map(item=><option key={item} value={item}>{item}</option>)}</select></label>
   <label className="am-select"><span className="am-sr">{id?"Urutkan desain":"Sort designs"}</span><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">{id?"Pilihan utama":"Featured"}</option><option value="name-asc">{id?"Nama A–Z":"Name A–Z"}</option><option value="name-desc">{id?"Nama Z–A":"Name Z–A"}</option></select></label>
  </div></div>
  {visible.length?<div className="am-grid">{visible.map(p=><Link className="am-card" key={p.slug} href={"/merch/"+locale+"/product/"+p.slug+"/"} aria-label={(id?"Lihat detail ":"View details for ")+p.name}><span className="am-card-visual"><img src={p.image} alt="" loading="lazy"/><span className="am-card-badge">{"ASAKAI / "+p.number}</span><span className="am-card-arrow" aria-hidden="true">↗</span></span><span className="am-card-meta"><span>{p.vibe}</span><span>ASAKAI / {p.number}</span></span><span className="am-card-title">{p.name}<span>↗</span></span><span className="am-card-bottom">{id?"Harga segera diumumkan":"Price to be announced"}<span>{id?"LIHAT DETAIL":"VIEW DETAILS"}</span></span></Link>)}</div>:<div className="am-no-result"><strong>{id?"Desain tidak ditemukan.":"No designs found."}</strong><p>{id?"Coba kata kunci lain.":"Try another search."}</p><button onClick={reset}>{id?"Hapus filter":"Clear filters"}</button></div>}
  {activeFilter&&visible.length>0&&<button type="button" className="am-reset" onClick={reset}>{id?"Hapus filter":"Clear filters"} ×</button>}
  <p className="am-concept-note">{id?"Gambar produk berupa ilustrasi digital.":"Product images are digital illustrations."}</p>

 </div></section>
}
