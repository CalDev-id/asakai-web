import BrandPage,{generateStaticParams as getBrandParams} from "../../../brands/[slug]/page";
import {brands} from "../../../data";
import {createPageMetadata} from "../../../seo";
export const dynamicParams=false;
export function generateStaticParams(){return getBrandParams()}
const seoContent={
 media:{
  id:{description:"Asakai Media menyajikan berita anime Indonesia, informasi anime terbaru, manga, hiburan, dan budaya pop Jepang.",keywords:["berita anime Indonesia","informasi anime terbaru","update anime","berita manga","budaya pop Jepang"]},
  en:{description:"Asakai Media covers anime news, the latest anime updates, manga, entertainment, and Japanese pop culture for Indonesian fans.",keywords:["anime news Indonesia","latest anime updates","manga news","Japanese pop culture"]}
 },
 websekai:{
  id:{description:"Websekai adalah komunitas anime Indonesia dengan konten anime, meme, gaming, dan budaya digital untuk para penggemar.",keywords:["komunitas anime Indonesia","konten anime","meme anime","gaming anime"]},
  en:{description:"Websekai is an Indonesian anime community featuring anime content, memes, gaming, and digital culture for fans.",keywords:["Indonesian anime community","anime content","anime memes","anime gaming"]}
 },
 shitpostsuki:{
  id:{description:"Shitpostsuki menghadirkan meme anime Indonesia, humor, dan konten hiburan untuk komunitas penggemar anime.",keywords:["meme anime Indonesia","humor anime","konten meme anime"]},
  en:{description:"Shitpostsuki shares anime memes, humor, and entertainment for Indonesia's anime fan community.",keywords:["anime memes Indonesia","anime humor","anime meme content"]}
 },
 wibusekai:{
  id:{description:"Wibusekai, juga dikenal sebagai Wibusekaindo, membagikan konten anime dan budaya pop Jepang untuk penggemar di Indonesia.",keywords:["Wibusekaindo","konten anime Indonesia","budaya pop Jepang","komunitas anime"]},
  en:{description:"Wibusekai, also known as Wibusekaindo, shares anime content and Japanese pop culture with fans in Indonesia.",keywords:["Wibusekai","Wibusekaindo","anime content Indonesia","Japanese pop culture"]}
 },
 disbot:{
  id:{description:"Disbot adalah platform bot Discord untuk membuat, mengelola, dan mengotomasi kebutuhan komunitas Discord.",keywords:["bot Discord Indonesia","platform bot Discord","otomasi Discord","Discord community bot"]},
  en:{description:"Disbot is a Discord bot platform for creating, managing, and automating tools for online communities.",keywords:["Discord bot platform","Discord automation","community Discord bots"]}
 },
 merch:{
  id:{description:"Asakai Merch mengembangkan merchandise anime dan streetwear yang terinspirasi budaya pop Jepang.",keywords:["merchandise anime","streetwear anime","pakaian anime"]},
  en:{description:"Asakai Merch is developing anime-inspired merchandise, apparel, and streetwear.",keywords:["anime merchandise","anime streetwear","anime apparel"]}
 },
 topup:{
  id:{description:"Asakai Top Up direncanakan sebagai layanan top up game dan produk digital untuk komunitas gamer.",keywords:["top up game Indonesia","produk digital game","layanan top up game"]},
  en:{description:"Asakai Top Up is planned as a service for game top-ups and digital products for gaming communities.",keywords:["game top up Indonesia","digital game products","game top-up service"]}
 },
 waifu:{
  id:{description:"Waifu Chat direncanakan sebagai pengalaman chat AI interaktif dengan karakter virtual.",keywords:["chat AI karakter","waifu AI chat","karakter virtual AI"]},
  en:{description:"Waifu Chat is planned as an interactive AI character chat experience.",keywords:["AI character chat","waifu AI chat","virtual character chatbot"]}
 }
};
export default BrandPage;
export async function generateMetadata({params}){
 const {locale,slug}=await params;
 const brand=brands.find(item=>item.slug===slug);
 const content=seoContent[slug]?.[locale];
 if(!brand)return createPageMetadata(locale,{path:`/brands/${slug}/`,title:"Brand Asakai",description:"Explore Asakai brands and digital communities."});
 return createPageMetadata(locale,{
  path:`/brands/${slug}/`,
  title:brand.name,
  description:content?.description||brand.desc,
  keywords:content?.keywords||[]
 });
}
