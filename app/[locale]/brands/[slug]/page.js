import BrandPage,{generateStaticParams as getBrandParams} from "../../../brands/[slug]/page";
import {brands} from "../../../data";
import {brandSeoContent} from "../../../brand-content";
import {createPageMetadata} from "../../../seo";
export const dynamicParams=false;
export function generateStaticParams(){return getBrandParams()}

export default async function LocalizedBrandPage({params}){
 const {locale,slug}=await params;
 return <BrandPage params={{slug}} locale={locale}/>;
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
