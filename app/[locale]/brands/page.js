import Brands from "../../brands/page";
import {createPageMetadata} from "../../seo";
export default Brands;
export async function generateMetadata({params}){
 const {locale}=await params;
 const isId=locale==="id";
 return createPageMetadata(locale,{
  path:"/brands/",
  title:isId?"Brand":"Brands",
  description:isId
   ?"Jelajahi brand Asakai: media anime Indonesia, komunitas anime, konten kreatif, merchandise, dan teknologi digital."
   :"Explore Asakai brands across Indonesian anime media, fan communities, creative merchandise, and digital technology.",
  keywords:isId
   ?["brand anime Indonesia","media anime","komunitas anime","brand digital Indonesia","ekosistem kreatif"]
   :["anime media brands","anime communities","digital brands Indonesia","creative digital ecosystem"]
 });
}
