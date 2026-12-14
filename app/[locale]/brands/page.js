import Brands from "../../brands/page";
import {createPageMetadata} from "../../seo";
export default Brands;
export async function generateMetadata({params}){const {locale}=await params;return createPageMetadata(locale,{path:"/brands/",title:locale==="id"?"Brand Asakai":"Asakai Brands",description:locale==="id"?"Jelajahi brand Asakai yang bergerak di bidang media anime, komunitas digital, perdagangan kreatif, dan teknologi.":"Explore Asakai brands across anime media, digital communities, creative commerce, and technology."})}
