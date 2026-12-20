"use client";
import {useState} from "react";
export default function ProductGallery({product,locale}) {
 const id=locale==="id";
 const views=[{key:"back",label:id?"Belakang":"Back",pos:"back"},{key:"front",label:id?"Depan":"Front",pos:"front"},{key:"both",label:id?"Keduanya":"Both",pos:"both"}];
 const [active,setActive]=useState(views[0]);
 return <div className="mp-gallery"><div className={"mp-main-image mp-image-"+active.pos}><img src={product.image} alt={(id?"Mockup ":"Mockup of ")+product.name+" — "+active.label}/><span className="mp-photo-note">{"ASAKAI MERCH"}</span><span className="mp-photo-number">{product.number} / ASAKAI</span></div><div className="mp-thumbs" aria-label={id?"Pilih tampilan gambar":"Choose image view"}>{views.map(view=><button type="button" key={view.key} className={"mp-thumb mp-thumb-"+view.pos+(active.key===view.key?" is-active":"")} onClick={()=>setActive(view)} aria-pressed={active.key===view.key} aria-label={(id?"Lihat ":"View ")+view.label}><span><img src={product.image} alt=""/></span><small>{view.label}</small></button>)}</div><p className="mp-image-disclaimer">{id?"Ilustrasi digital; detail produk dapat berubah.":"Digital illustration; product details may change."}</p></div>
}
