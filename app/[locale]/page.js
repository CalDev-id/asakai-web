import Home from "../page";
import {createPageMetadata} from "../seo";
export default Home;
export async function generateMetadata({params}){const {locale}=await params;return createPageMetadata(locale,{path:"/",title:"Asakai - Media Anime Indonesia",description:locale==="id"?"Asakai adalah ekosistem media anime Indonesia yang menghubungkan komunitas anime, berita anime, informasi anime, manga, budaya pop Jepang, kreativitas, dan teknologi.":"Asakai is an Indonesian anime media and digital ecosystem connecting anime communities, anime news, manga, Japanese pop culture, creative brands, and technology."})}
