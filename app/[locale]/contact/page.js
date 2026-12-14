import Contact from "../../contact/page";
import {createPageMetadata} from "../../seo";
export default Contact;
export async function generateMetadata({params}){const {locale}=await params;return createPageMetadata(locale,{path:"/contact/",title:locale==="id"?"Kontak":"Contact",description:locale==="id"?"Hubungi Asakai untuk kemitraan, kolaborasi kreatif, pertanyaan media anime, dan proyek digital.":"Contact Asakai for partnerships, creative collaborations, anime media inquiries, and digital projects."})}
