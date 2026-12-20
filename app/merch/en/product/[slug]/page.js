import {ProductPage,productParams,productMetadata} from "../../../detail-page";
export const dynamicParams=false;
export function generateStaticParams(){return productParams()}
export async function generateMetadata({params}){const {slug}=await params;return productMetadata("en",slug)}
export default async function Page({params}){const {slug}=await params;return <ProductPage locale="en" slug={slug}/> }
