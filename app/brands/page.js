import {T} from "../language";
import Filter from "./filter";
import {brands} from "../data";
export const metadata={title:"Our Brands"};
export default function Brands(){return <main className="brands-gallery">
 <section className="gallery-intro">
  <div className="wrap"><h1><T id="Brand Asakai">Our Brands</T></h1>
  <p>{brands.length} <T id="brand, satu visi bersama. Menghubungkan komunitas penuh semangat melalui media, perdagangan, dan teknologi.">brands, one shared vision. Connecting passionate communities through media, commerce, and technology.</T></p></div>
 </section>
 <section className="wrap gallery-section"><Filter/></section>
 </main>}