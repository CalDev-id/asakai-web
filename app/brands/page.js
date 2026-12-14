import Filter from "./filter";
import {brands} from "../data";
export const metadata={title:"Our Brands"};
export default function Brands(){return <main className="brands-gallery">
 <section className="gallery-intro">
  <div className="wrap"><h1>Our <em>Brands</em></h1>
  <p>{brands.length} brands, one shared vision. Connecting passionate communities through media, commerce, and technology.</p></div>
 </section>
 <section className="wrap gallery-section"><Filter/></section>
 </main>}