import Link from "next/link";
import {brands} from "./data";
export function BrandMark({brand}){return <span className="brand-mark" style={{"--brand":brand.color}} aria-hidden="true">{brand.mark}</span>}
export function BrandCards(){return <div className="cards">{brands.map(b=><Link key={b.slug} href={"/brands/"+b.slug+"/"} className="brand-card"><div className="card-top"><BrandMark brand={b}/><span className="category">{b.category}</span></div><h3>{b.name}</h3><p>{b.desc}</p><div className="card-bottom"><span>{b.status}</span><span aria-hidden="true">↗</span></div></Link>)}</div>}
export function SectionHeading({label,title,children}){return <div className="section-heading"><div className="eyebrow">{label}</div><h2>{title}</h2>{children&&<p>{children}</p>}</div>}