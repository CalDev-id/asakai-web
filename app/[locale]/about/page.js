import About from "../../about/page";
import {createPageMetadata} from "../../seo";
export default About;
export async function generateMetadata({params}){const {locale}=await params;return createPageMetadata(locale,{path:"/about/",title:locale==="id"?"Tentang Asakai":"About Asakai",description:locale==="id"?"Kenali Asakai, ekosistem media anime Indonesia yang tumbuh dari komunitas anime dan berkembang ke media, perdagangan kreatif, serta teknologi.":"Discover Asakai, an Indonesian anime media ecosystem rooted in anime communities and growing across media, creative commerce, and technology."})}
