import Brands from "../../brands/page";
import {createPageMetadata} from "../../seo";
import {brands} from "../../data";
import {brandSeoContent} from "../../brand-content";
import {brandDirectoryEntities,serializeEntitySchema} from "../../entity-schema";

export default async function LocalizedBrands({params}){
 const {locale}=await params;
 return <>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeEntitySchema(brandDirectoryEntities(brands,locale,brandSeoContent))}}/>
  <Brands/>
 </>;
}
export async function generateMetadata({params}){
 const {locale}=await params;
 const isId=locale==="id";
 return createPageMetadata(locale,{
  path:"/brands/",
  title:isId?"Brand Asakai | Media Anime, Komunitas & Teknologi":"Asakai Brands | Anime Media, Communities & Technology",
  description:isId
   ?"Jelajahi brand Asakai yang bergerak di media anime, komunitas penggemar, produk kreatif, dan teknologi digital."
   :"Explore Asakai brands and initiatives across anime media, fan communities, creative products, and digital technology.",
  keywords:isId
   ?["brand anime Indonesia","media anime","komunitas anime","brand digital Indonesia","ekosistem kreatif"]
   :["anime media brands","anime communities","digital brands Indonesia","creative digital ecosystem"]
 });
}
