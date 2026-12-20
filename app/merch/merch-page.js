import BrandPage from "../brands/[slug]/page";
import {brandSeoContent} from "../brand-content";
import {brands} from "../data";
import {createPageMetadata} from "../seo";
import {brandProfileEntities,serializeEntitySchema} from "../entity-schema";

export function merchMetadata(locale) {
 const content=brandSeoContent.merch[locale];
 const metadata=createPageMetadata(locale,{path:"/merch/",title:content.title,description:content.description,keywords:content.keywords||[]});
 const canonical=locale==="id"?"https://asakai.id/id/merch/":"https://asakai.id/merch/";
 return {...metadata,alternates:{canonical,languages:{en:"https://asakai.id/merch/",id:"https://asakai.id/id/merch/","x-default":"https://asakai.id/merch/"}},openGraph:{...metadata.openGraph,url:canonical}};
}
export function MerchPage({locale="en"}) {
 const brand=brands.find(item=>item.slug==="merch");
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeEntitySchema(brandProfileEntities(brand,locale,brandSeoContent.merch[locale].description))}}/><BrandPage params={{slug:"merch"}} locale={locale}/></>;
}
