import BrandPage,{generateStaticParams as getBrandParams} from "../../../brands/[slug]/page";
import {brands} from "../../../data";
import {createPageMetadata} from "../../../seo";
export const dynamicParams=false;
export function generateStaticParams(){return getBrandParams()}
const copy={
 media:{id:"Asakai Media menyajikan berita anime, informasi anime terbaru, manga, dan budaya pop Jepang untuk penggemar di Indonesia.",en:"Asakai Media covers anime news, anime updates, manga, and Japanese pop culture for fans in Indonesia."},
 websekai:{id:"Websekai adalah komunitas anime Indonesia yang berbagi konten anime, gaming, meme, dan budaya digital.",en:"Websekai is an Indonesian anime community sharing anime, gaming, memes, and digital culture."},
 shitpostsuki:{id:"Shitpostsuki menghadirkan meme anime dan humor untuk komunitas penggemar anime Indonesia.",en:"Shitpostsuki brings anime memes and humor to Indonesia's anime community."},
 wibusekai:{id:"Wibusekaindo membagikan konten anime dan budaya pop Jepang untuk penggemar di Indonesia.",en:"Wibusekaindo shares anime and Japanese pop culture content for fans in Indonesia."},
 disbot:{id:"Disbot adalah platform otomasi Discord untuk membuat dan mengelola bot komunitas.",en:"Disbot is a Discord automation platform for creating and managing community bots."},
 merch:{id:"Asakai Merch mengembangkan pakaian dan merchandise yang terinspirasi budaya anime.",en:"Asakai Merch develops apparel and merchandise inspired by anime culture."},
 topup:{id:"Asakai Top Up menyediakan layanan top up game dan produk digital.",en:"Asakai Top Up provides game top-ups and digital products."},
 waifu:{id:"Waifu Chat menghadirkan pengalaman percakapan interaktif dengan karakter AI.",en:"Waifu Chat offers interactive conversations with AI characters."}
};
export default BrandPage;
export async function generateMetadata({params}){const {locale,slug}=await params;const brand=brands.find(item=>item.slug===slug);if(!brand)return createPageMetadata(locale,{path:`/brands/${slug}/`,title:"Brand Asakai",description:"Explore Asakai brands and digital communities."});return createPageMetadata(locale,{path:`/brands/${slug}/`,title:brand.name,description:copy[slug]?.[locale]||brand.desc,keywords:slug==="media"?["berita anime Indonesia","informasi anime terbaru","anime manga"]:[]})}
