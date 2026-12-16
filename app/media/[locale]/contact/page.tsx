import { withMediaSocialMetadata } from "@media/lib/social-metadata";
import type { Metadata } from "next";
import { EditorialStaticPage } from "@media/components/editorial-static-page";
import { localizedMediaUrl, mediaLanguageAlternates, type Locale } from "@media/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return withMediaSocialMetadata(locale, "contact", { title: locale === "id" ? "Kontak Redaksi" : "Editorial Contact", description: locale === "id" ? "Informasi untuk menyampaikan masukan editorial, koreksi artikel, pertanyaan redaksi, dan proposal kerja sama kepada Asakai Media." : "Guidance for sending editorial feedback, article corrections, questions, and partnership proposals to Asakai Media.", alternates: { canonical: localizedMediaUrl(locale, "contact"), languages: mediaLanguageAlternates("contact") } });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const en = locale === "en";
  return <EditorialStaticPage
    locale={locale}
    eyebrow={en ? "GET IN TOUCH" : "HUBUNGI KAMI"}
    title={en ? "Let's start a conversation." : "Mari mulai percakapan."}
    description={en
      ? "For editorial feedback, corrections, collaboration proposals, or general enquiries."
      : "Untuk masukan editorial, koreksi, proposal kerja sama, atau pertanyaan umum."}
    notice={en
      ? "Official contact channels have not been published yet. We will add verified contact details before public launch."
      : "Kanal kontak resmi belum dipublikasikan. Kami akan mencantumkan informasi kontak yang telah diverifikasi sebelum peluncuran publik."}
    sections={en ? [
      { heading: "Editorial feedback", paragraphs: ["We welcome constructive feedback about clarity, accuracy, and reader experience. Please include the article title, URL, and relevant passage when the publication contact channel becomes available."] },
      { heading: "Corrections", paragraphs: ["If you notice a factual error, identify the statement, provide the corrected information, and include supporting sources when available. Correction requests will be reviewed by the editorial team."] },
      { heading: "Partnerships", paragraphs: ["Partnership proposals should identify the organization, goals, proposed collaboration, intended audience, and timing. Promotional proposals will be reviewed separately from independent editorial decisions."] },
    ] : [
      { heading: "Masukan editorial", paragraphs: ["Kami menerima masukan yang membangun mengenai kejelasan, akurasi, dan pengalaman pembaca. Sertakan judul artikel, tautan, dan bagian yang dimaksud setelah kanal kontak publik tersedia."] },
      { heading: "Koreksi", paragraphs: ["Jika menemukan kekeliruan faktual, tunjukkan pernyataan yang dimaksud, sampaikan informasi yang benar, dan sertakan sumber pendukung bila tersedia. Permintaan koreksi akan ditinjau oleh tim redaksi."] },
      { heading: "Kerja sama", paragraphs: ["Proposal kerja sama sebaiknya mencantumkan organisasi, tujuan, bentuk kolaborasi, audiens yang dituju, dan waktu pelaksanaan. Materi promosi akan ditinjau terpisah dari keputusan editorial independen."] },
    ]}
  />;
}
