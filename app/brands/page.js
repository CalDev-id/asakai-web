import Filter from "./filter";
import {brands} from "../data";
export const metadata={title:"Our Brands"};
export default function Brands(){return <main className="brands-directory">
 <section className="directory-intro wrap">
  <div><div className="eyebrow">THE ASAKAI ECOSYSTEM</div><h1>Our <em>Brands.</em></h1></div>
  <p>Different passions, one shared vision. Explore our {brands.length} brands and initiatives across media, commerce, and technology.</p>
 </section>
 <section className="wrap directory-section"><Filter/></section>
 </main>}