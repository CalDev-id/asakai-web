import {notFound} from "next/navigation";
export const dynamicParams=false;
export function generateStaticParams(){return [{locale:"en"},{locale:"id"}]}
export default async function LocaleLayout({children,params}){const {locale}=await params;if(locale!=="en"&&locale!=="id")notFound();return children}
