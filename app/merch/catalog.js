"use client";
import {useMemo,useRef,useState} from "react";
import {publishedProducts,filterProducts,rupiah} from "./catalog-utils.mjs";
import {products as inventory} from "./catalog-data.mjs";

export default function Catalog({locale}) {
 const id=locale==="id";
 const [query,setQuery]=useState(""); const [category,setCategory]=useState("all");
 const [selected,setSelected]=useState(null); const dialog=useRef(null);
 const products=useMemo(()=>publishedProducts(inventory),[]);
 const categories=useMemo(()=>[...new Set(products.map(p=>p.category))].sort(),[products]);
 const visible=filterProducts(products,query,category);
 function open(product){setSelected(product);requestAnimationFrame(()=>dialog.current?.showModal())}
 const availability=p=>p.availability==="ready"?(id?"Tersedia":"Available"):p.availability==="preorder"?"Pre-order":(id?"Habis":"Sold out");
 return <section className="merch-shop" id="catalog"><div className="wrap">
  <div className="shop-title"><div><span className="merch-overline">{id?"KOLEKSI ASAKAI":"THE ASAKAI COLLECTION"}</span><h2>{id?"Temukan koleksimu.":"Find your next favorite."}</h2></div><p>{id?"Kaos dan merchandise untuk keseharianmu.":"Apparel and merchandise for everyday life."}</p></div>
  {products.length>0 ? <>
   <div className="shop-controls"><label><span className="sr-only">{id?"Cari produk":"Search products"}</span><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={id?"Cari produk...":"Search products..."} /></label><label><span className="sr-only">{id?"Kategori":"Category"}</span><select value={category} onChange={e=>setCategory(e.target.value)}><option value="all">{id?"Semua kategori":"All categories"}</option>{categories.map(c=><option value={c} key={c}>{c}</option>)}</select></label><span className="shop-count" aria-live="polite">{visible.length} {id?"produk":"products"}</span></div>
   {visible.length ? <div className="shop-grid">{visible.map(p=><button type="button" className="shop-card" key={p.slug} onClick={()=>open(p)} aria-label={(id?"Lihat detail ":"View details for ")+p.name}><div className="shop-card-image"><img src={p.images[0]} alt={p.name} loading="lazy"/><span>{availability(p)}</span></div><div className="shop-card-info"><small>{p.category}</small><h3>{p.name}</h3><strong>{rupiah(p.price)}</strong><span>{id?"Lihat detail":"View details"} ↗</span></div></button>)}</div> : <div className="shop-empty"><h3>{id?"Produk tidak ditemukan.":"No products found."}</h3><p>{id?"Coba kata kunci atau kategori lain.":"Try another search or category."}</p><button onClick={()=>{setQuery("");setCategory("all")}}>{id?"Hapus filter":"Clear filters"}</button></div>}
  </> : <div className="shop-empty"><div className="shop-empty-icon" aria-hidden="true">✳</div><h3>{id?"Koleksi pertama sedang disiapkan.":"Our first collection is in the works."}</h3><p>{id?"Produk, ukuran, dan harga akan muncul di sini setelah siap.":"Products, sizes, and prices will appear here when ready."}</p></div>}
  <dialog ref={dialog} className="shop-dialog" onClose={()=>setSelected(null)} aria-label={selected?.name}>
   {selected&&<div className="shop-detail"><div className="shop-detail-image"><img src={selected.images[0]} alt={selected.name}/></div><div className="shop-detail-copy"><form method="dialog"><button className="shop-close" aria-label={id?"Tutup":"Close"}>×</button></form><span className="merch-overline">{selected.category} · {availability(selected)}</span><h3>{selected.name}</h3><strong>{rupiah(selected.price)}</strong><p>{id?selected.descriptionId:selected.descriptionEn}</p><h4>{id?"Ukuran":"Sizes"}</h4><div className="shop-sizes">{selected.sizes.map(s=><span key={s}>{s}</span>)}</div>{selected.material&&<p>{id?"Bahan":"Material"}: {selected.material}</p>}{selected.fit&&<p>{id?"Potongan":"Fit"}: {selected.fit}</p>}{selected.sizeGuide&&<p>{id?"Panduan ukuran":"Size guide"}: {selected.sizeGuide}</p>}</div></div>}
  </dialog>
 </div></section>
}
