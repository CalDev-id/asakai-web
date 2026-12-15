import Home from "../page";
import {createPageMetadata} from "../seo";
export default Home;
export async function generateMetadata({params}){
 const {locale}=await params;
 const isId=locale==="id";
 return createPageMetadata(locale,{
  path:"/",
  title:isId?"Asakai Indonesia | Ekosistem Anime & Digital":"Asakai | Indonesian Anime & Digital Ecosystem",
  description:isId
   ?"Asakai adalah ekosistem anime dan digital Indonesia yang menghubungkan komunitas, media editorial, kreativitas, dan teknologi melalui berbagai brand."
   :"Asakai is an Indonesian anime and digital ecosystem connecting communities, editorial media, creativity, and technology through distinct brands.",
  keywords:isId
   ?["Asakai Indonesia","ekosistem anime Indonesia","komunitas anime Indonesia","media digital Indonesia"]
   :["Asakai Indonesia","Indonesian anime ecosystem","anime communities","digital media Indonesia"]
 });
}
