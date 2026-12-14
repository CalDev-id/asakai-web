"use client";
import Link from "next/link";
import {useState} from "react";
import {BrandMark} from "../components";
import {brands} from "../data";
const categories=["All Brands","Media & Community","Commerce","Technology & SaaS"];
export default function Filter(){
 const [cat,setCat]=useState("All Brands");
 const groups=cat===categories[0]?categories.slice(1):[cat];
 const count=cat===categories[0]?brands.length:brands.filter(b=>b.category===cat).length;
 return <>
  <div className="directory-toolbar">
   <div className="directory-filters" role="group" aria-label="Filter brands">{categories.map(c=><button key={c} type="button" aria-pressed={cat===c} className={cat===c?"selected":""} onClick={()=>setCat(c)}>{c}</button>)}</div>
   <span className="directory-count" aria-live="polite">{count} {count===1?"brand":"brands"}</span>
  </div>
  <div className="directory-results" key={cat}>
   {groups.map(category=><section className="directory-group" key={category} aria-label={category}>
    <h2>{category}<span>{brands.filter(b=>b.category===category).length}</span></h2>
    <div className="directory-grid">{brands.filter(b=>b.category===category).map((b,i)=><Link key={b.slug} href={"/brands/"+b.slug+"/"} className="directory-brand" style={{"--brand":b.color,"--entry-index":i}}>
     <div className="directory-art"><BrandMark brand={b}/></div>
     <div className="directory-copy"><h3>{b.name}</h3><p>{b.desc}</p><div className="directory-status"><i aria-hidden="true"/>{b.status}</div></div>
     <span className="directory-arrow" aria-hidden="true">↗︎</span>
    </Link>)}</div>
   </section>)}
  </div>
 </>;
}