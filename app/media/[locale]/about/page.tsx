import { withMediaSocialMetadata } from "@media/lib/social-metadata";
import type { Metadata } from "next";
import { EditorialStaticPage } from "@media/components/editorial-static-page";
import { localizedMediaUrl, mediaLanguageAlternates, type Locale } from "@media/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return withMediaSocialMetadata(locale, "about", { title: locale === "id" ? "Tentang Kami" : "About Us", description: locale === "id" ? "Kenali Asakai Media, publikasi editorial Asakai yang membahas anime, manga, gaming, VTuber, dan budaya pop Jepang untuk pembaca Indonesia." : "Learn about Asakai Media, Asakai’s editorial publication covering anime, manga, gaming, VTubers, and Japanese pop culture for readers in Indonesia.", alternates: { canonical: localizedMediaUrl(locale, "about"), languages: mediaLanguageAlternates("about") } });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const en = locale === "en";
  return <EditorialStaticPage
    locale={locale}
    eyebrow={en ? "ABOUT US" : "TENTANG KAMI"}
    title={en ? "About Asakai Media" : "Tentang Asakai Media"}
    description={en
      ? "Asakai Media is the editorial publication of Asakai, an Indonesian anime and digital ecosystem. It covers anime, manga, gaming, VTubers, and Japanese pop culture for readers in Indonesia. We help readers discover works, understand announcements, and follow relevant community conversations."
      : "Asakai Media adalah publikasi editorial dari Asakai, ekosistem anime dan digital Indonesia. Liputannya mencakup anime, manga, gaming, VTuber, dan budaya pop Jepang untuk pembaca Indonesia. Kami ingin membantu pembaca menemukan karya, memahami konteks pengumuman, serta mengikuti percakapan yang relevan di komunitas."}
    resources={[
      { href: "/"+locale+"/brands/media/", label: en ? "Asakai Media brand profile" : "Profil brand Asakai Media" },
      { href: "/media/"+locale+"/editorial-policy/", label: en ? "Editorial policy" : "Kebijakan editorial" },
      { href: "/media/"+locale+"/contact/", label: en ? "Editorial contact and corrections" : "Kontak redaksi dan koreksi" },
    ]}
    sections={en ? [
      { heading: "Our focus", paragraphs: ["We aim to make stories and perspectives around Japanese pop culture easier to discover and enjoy. Our editorial channels are designed for readers with different interests and levels of familiarity."] },
      { heading: "Our approach", paragraphs: ["We value clear writing, useful context, transparent sourcing, and respect for creators and communities. We distinguish editorial content from sponsored or promotional material. Our standards emphasize factual verification, source attribution, transparent corrections, and disclosure of relevant commercial relationships."] },
      { heading: "Our publication", paragraphs: ["Asakai Media is designed for news, reviews, and editorial perspectives. Sample material is labelled as such and is not reporting on real-world events. Published editorial articles are subject to our editorial standards, including relevant source attribution and transparent corrections."] },
    ] : [
      { heading: "Fokus kami", paragraphs: ["Kami ingin membuat cerita dan perspektif seputar budaya pop Jepang lebih mudah ditemukan dan dinikmati. Kanal editorial dirancang untuk pembaca dengan minat dan tingkat pengetahuan yang beragam."] },
      { heading: "Pendekatan kami", paragraphs: ["Kami mengutamakan tulisan yang jelas, konteks yang berguna, sumber yang transparan, serta penghormatan kepada kreator dan komunitas. Konten editorial dibedakan dari materi sponsor atau promosi. Prinsip redaksi kami menekankan pemeriksaan klaim faktual, atribusi sumber, koreksi transparan, dan pengungkapan hubungan komersial yang relevan."] },
      { heading: "Publikasi kami", paragraphs: ["Asakai Media dirancang untuk berita, ulasan, dan perspektif editorial. Materi contoh diberi label dan bukan laporan peristiwa aktual. Artikel editorial yang diterbitkan mengikuti standar redaksi, termasuk atribusi sumber yang relevan dan koreksi yang transparan."] },
    ]}
  />;
}
