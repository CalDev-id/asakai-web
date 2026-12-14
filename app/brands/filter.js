"use client";
import {useState} from "react";
import {BrandCards} from "../components";
import {brands} from "../data";
const categories=["All Brands","Media & Community","Commerce","Technology & SaaS"];
export default function Filter(){
 const [cat,setCat]=useState(categories[0]);
 const items=cat===categories[0]?brands:brands.filter(b=>b.category===cat);
 return <>
 <div className="filters" role="group" aria-label="Filter brands">{categories.map(c=><button key={c} type="button" aria-pressed={cat===c} className={cat===c?"selected":""} onClick={()=>setCat(c)}>{c}</button>)}</div>
 <div className="filter-results" key={cat}><BrandCards items={items}/></div>
 </>;
}