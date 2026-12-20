import {ProductPage,productParams,productMetadata} from "../../../detail-page";
export const dynamicParams=false;
export function generateStaticParams(){return productParams()}
export async function generateMetadata({params}){const {slug}=await params;return productMetadata("id",slug)}
export default async function Page({params}){const {slug}=await params;return <ProductPage locale="id" slug={slug}/> }
