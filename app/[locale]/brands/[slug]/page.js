import BrandPage,{generateStaticParams as getBrandParams} from "../../../brands/[slug]/page";
import {brands} from "../../../data";
import {brandSeoContent} from "../../../brand-content";
import {createPageMetadata} from "../../../seo";
import {serializeBreadcrumb} from "../../../breadcrumb-schema";
import {brandProfileEntities,serializeEntitySchema} from "../../../entity-schema";
export const dynamicParams=false;
export function generateStaticParams(){return getBrandParams()}

export default async function LocalizedBrandPage({params}){
 const {locale,slug}=await params;
 const brand=brands.find(item=>item.slug===slug);
 const base="https://asakai.id/"+locale;
 return <>
  {brand && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeBreadcrumb([
   {name:"Asakai",url:base+"/"},
   {name:locale==="id"?"Brand Kami":"Our Brands",url:base+"/brands/"},
   {name:brand.name,url:base+"/brands/"+slug+"/"},
  ])}}/>}
  {brand && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeEntitySchema(brandProfileEntities(brand,locale,brandSeoContent[slug]?.[locale]?.description||brand.desc))}}/>}
  <BrandPage params={{slug}} locale={locale}/>
 </>;
}
export async function generateMetadata({params}){
 const {locale,slug}=await params;
 const brand=brands.find(item=>item.slug===slug);
 const content=brandSeoContent[slug]?.[locale];
 if(!brand)return createPageMetadata(locale,{path:`/brands/${slug}/`,title:"Brand Asakai",description:"Explore Asakai brands and digital communities."});
 return createPageMetadata(locale,{
  path:`/brands/${slug}/`,
  title:content?.title||brand.name,
  description:content?.description||brand.desc,
  keywords:content?.keywords||[]
 });
}
