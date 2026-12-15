import About from "../../about/page";
import {createPageMetadata} from "../../seo";
export default About;
export async function generateMetadata({params}){
 const {locale}=await params;
 const isId=locale==="id";
 return createPageMetadata(locale,{
  path:"/about/",
  title:isId?"Tentang Asakai | Ekosistem Anime & Digital":"About Asakai | Anime & Digital Ecosystem",
  description:isId
   ?"Kenali perjalanan dan visi Asakai, ekosistem digital Indonesia yang menghubungkan komunitas anime, media editorial, kreativitas, dan teknologi."
   :"Discover Asakai’s story and vision as an Indonesian digital ecosystem connecting anime communities, editorial media, creative projects, and technology.",
  keywords:isId
   ?["Asakai Indonesia","ekosistem media anime","media digital Indonesia","komunitas anime Indonesia"]
   :["Asakai Indonesia","anime media ecosystem","digital media Indonesia","anime fan community"]
 });
}
