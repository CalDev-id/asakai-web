import Contact from "../../contact/page";
import {createPageMetadata} from "../../seo";
export default Contact;
export async function generateMetadata({params}){
 const {locale}=await params;
 const isId=locale==="id";
 return createPageMetadata(locale,{
  path:"/contact/",
  title:isId?"Kontak":"Contact",
  description:isId
   ?"Hubungi Asakai untuk kerja sama media anime, kemitraan brand, kolaborasi kreatif, dan proyek teknologi digital."
   :"Contact Asakai for anime media partnerships, brand collaborations, creative projects, and digital technology inquiries.",
  keywords:isId
   ?["kontak Asakai","kerja sama media anime","kemitraan brand","kolaborasi kreatif"]
   :["contact Asakai","anime media partnerships","brand collaborations","creative partnerships"]
 });
}
