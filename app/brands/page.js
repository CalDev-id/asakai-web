import {T} from "../language";
import Filter from "./filter";
import {brands} from "../data";
import {createPageMetadata} from "../seo";

export const metadata=createPageMetadata("en",{
 path:"/brands/",
 title:"Asakai Brands | Anime Media, Communities & Technology",
 description:"Explore Asakai brands and initiatives across anime media, fan communities, creative products, and digital technology.",
 keywords:["anime media brands","anime communities","digital brands Indonesia","creative digital ecosystem"]
});
export default function Brands(){return <main className="brands-gallery">
 <section className="gallery-intro">
  <div className="wrap"><h1><T id="Brand Asakai">Our Brands</T></h1>
  <p>{brands.length} <T id="brand, satu visi bersama. Menghubungkan komunitas penuh semangat melalui media, perdagangan, dan teknologi.">brands, one shared vision. Connecting passionate communities through media, commerce, and technology.</T></p></div>
 </section>
 <section className="wrap gallery-section">
  <div className="gallery-section-heading">
   <h2><T id="Jelajahi berdasarkan kategori">Browse the brands</T></h2>
   <p><T id="Pilih kategori untuk melihat brand media, komunitas, commerce, dan teknologi dalam ekosistem Asakai.">Choose a category to explore the media, community, commerce, and technology brands in the Asakai ecosystem.</T></p>
  </div>
  <Filter/>
 </section>
 </main>}