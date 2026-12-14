const SITE_URL="https://asakai.id";
const SOCIAL_IMAGE="/brands/asakai-media.webp";
// Shared brand terms stay concise; each route adds its own search intent.
const KEYWORDS={
 id:["Asakai","media anime Indonesia","komunitas anime Indonesia"],
 en:["Asakai","Indonesian anime media","anime community Indonesia"]
};
export function createPageMetadata(locale,{path="/",title="Asakai - Media Anime Indonesia",description,keywords=[]}){
 const lang=locale==="id"?"id":"en";
 const cleanPath=path==="/"?"":"/"+path.split("/").filter(Boolean).join("/");
 const canonical=`${SITE_URL}/${lang}${cleanPath}/`;
 const fullTitle=title==="Asakai - Media Anime Indonesia"?title:`${title} | Asakai`;
 const pageDescription=description||"Asakai connects anime communities, media, creativity, and technology in Indonesia.";
 return {
  title:{absolute:fullTitle},
  description:pageDescription,
  keywords:[...KEYWORDS[lang],...keywords],
  alternates:{canonical,languages:{en:`${SITE_URL}/en${cleanPath}/`,id:`${SITE_URL}/id${cleanPath}/`,"x-default":`${SITE_URL}/en${cleanPath}/`}},
  openGraph:{type:"website",siteName:"Asakai",title:fullTitle,description:pageDescription,url:canonical,locale:lang==="id"?"id_ID":"en_US",alternateLocale:lang==="id"?["en_US"]:["id_ID"],images:[{url:SOCIAL_IMAGE,width:1200,height:1200,alt:"Asakai — Media Anime Indonesia"}]},
  twitter:{card:"summary_large_image",title:fullTitle,description:pageDescription,images:[SOCIAL_IMAGE]},
  robots:{index:true,follow:true}
 };
}
