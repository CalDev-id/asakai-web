import About from "../../about/page";
import {createPageMetadata} from "../../seo";
export default About;
export async function generateMetadata({params}){
 const {locale}=await params;
 const isId=locale==="id";
 return createPageMetadata(locale,{
  path:"/about/",
  title:isId?"Tentang":"About",
  description:isId
   ?"Kenali Asakai, ekosistem media anime Indonesia yang menghubungkan komunitas penggemar, kreativitas, produk digital, dan teknologi."
   :"Discover Asakai, an Indonesian anime media and digital ecosystem connecting fan communities, creative projects, commerce, and technology.",
  keywords:isId
   ?["Asakai Indonesia","ekosistem media anime","media digital Indonesia","komunitas anime Indonesia"]
   :["Asakai Indonesia","anime media ecosystem","digital media Indonesia","anime fan community"]
 });
}
