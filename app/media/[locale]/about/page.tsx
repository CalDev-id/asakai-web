import type { Metadata } from "next";
import { EditorialStaticPage } from "@media/components/editorial-static-page";
import { localizedMediaUrl, mediaLanguageAlternates, type Locale } from "@media/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: locale === "id" ? "Tentang Kami" : "About Us", description: locale === "id" ? "Kenali Asakai Media, publikasi digital independen yang membahas anime, manga, gaming, VTuber, dan budaya pop Jepang untuk pembaca Indonesia." : "Learn about Asakai Media, an independent publication covering anime, manga, gaming, VTubers, and Japanese pop culture for readers in Indonesia.", alternates: { canonical: localizedMediaUrl(locale, "about"), languages: mediaLanguageAlternates("about") } };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const en = locale === "en";
  return <EditorialStaticPage
    locale={locale}
    eyebrow={en ? "ABOUT US" : "TENTANG KAMI"}
    title={en ? "A home for stories we love." : "Ruang untuk cerita yang kita sukai."}
    description={en
      ? "Asakai Media is an independent digital publication covering anime, manga, gaming, VTubers, and Japanese pop culture for readers in Indonesia. We help readers discover works, understand announcements, and follow relevant community conversations."
      : "Asakai Media adalah publikasi digital independen yang membahas anime, manga, gaming, VTuber, dan budaya pop Jepang untuk pembaca Indonesia. Kami ingin membantu pembaca menemukan karya, memahami konteks pengumuman, serta mengikuti percakapan yang relevan di komunitas."}
    sections={en ? [
      { heading: "Our focus", paragraphs: ["We aim to make stories and perspectives around Japanese pop culture easier to discover and enjoy. Our editorial channels are designed for readers with different interests and levels of familiarity."] },
      { heading: "Our approach", paragraphs: ["We value clear writing, useful context, transparent sourcing, and respect for creators and communities. We distinguish editorial content from sponsored or promotional material. Our standards emphasize factual verification, source attribution, transparent corrections, and disclosure of relevant commercial relationships."] },
      { heading: "Our publication", paragraphs: ["Asakai Media is being developed in stages. This preview currently contains sample editorial material, not reports of real-world events. Public articles will be published after editorial review and will include relevant source information."] },
    ] : [
      { heading: "Fokus kami", paragraphs: ["Kami ingin membuat cerita dan perspektif seputar budaya pop Jepang lebih mudah ditemukan dan dinikmati. Kanal editorial dirancang untuk pembaca dengan minat dan tingkat pengetahuan yang beragam."] },
      { heading: "Pendekatan kami", paragraphs: ["Kami mengutamakan tulisan yang jelas, konteks yang berguna, sumber yang transparan, serta penghormatan kepada kreator dan komunitas. Konten editorial dibedakan dari materi sponsor atau promosi. Prinsip redaksi kami menekankan pemeriksaan klaim faktual, atribusi sumber, koreksi transparan, dan pengungkapan hubungan komersial yang relevan."] },
      { heading: "Publikasi kami", paragraphs: ["Asakai Media sedang dikembangkan secara bertahap. Pratinjau ini saat ini menampilkan materi editorial contoh, bukan laporan peristiwa aktual. Artikel publik akan diterbitkan setelah melalui pemeriksaan redaksi dan dilengkapi informasi sumber yang relevan."] },
    ]}
  />;
}
