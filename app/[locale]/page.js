import Home from "../page";
import {createPageMetadata} from "../seo";
export default Home;
export async function generateMetadata({params}){
 const {locale}=await params;
 const isId=locale==="id";
 return createPageMetadata(locale,{
  path:"/",
  title:isId?"Asakai - Media Anime Indonesia":"Asakai - Indonesian Anime Media",
  description:isId
   ?"Asakai adalah ekosistem media anime Indonesia untuk berita anime, informasi anime terbaru, manga, komunitas penggemar, dan budaya pop Jepang."
   :"Asakai is an Indonesian anime media ecosystem for anime news, updates, manga, fan communities, and Japanese pop culture.",
  keywords:isId
   ?["berita anime Indonesia","informasi anime terbaru","anime terbaru","manga","budaya pop Jepang"]
   :["anime news Indonesia","anime updates","manga","Japanese pop culture","anime fan communities"]
 });
}
