import { withMediaSocialMetadata } from "@media/lib/social-metadata";
import type { Metadata } from "next";
import { EditorialStaticPage } from "@media/components/editorial-static-page";
import { localizedMediaUrl, mediaLanguageAlternates, type Locale } from "@media/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return withMediaSocialMetadata(locale, "privacy-policy", { description: locale === "id" ? "Informasi kebijakan privasi pembaca Asakai Media." : "Information about the Asakai Media reader privacy policy.", title: locale === "id" ? "Kebijakan Privasi" : "Privacy Policy", alternates: { canonical: localizedMediaUrl(locale, "privacy-policy"), languages: mediaLanguageAlternates("privacy-policy") } });
}

export default async function PrivacyPolicyPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const en = locale === "en";
  return <EditorialStaticPage
    locale={locale}
    eyebrow={en ? "YOUR PRIVACY" : "PRIVASI PEMBACA"}
    title={en ? "Privacy matters." : "Privasi adalah hal penting."}
    description={en
      ? "This page explains how Asakai Media uses visitor analytics."
      : "Halaman ini menjelaskan penggunaan analitik pengunjung di Asakai Media."}
    notice={en
      ? "Public pages use Google Analytics 4 to understand visits and page popularity. Admin and login pages are excluded."
      : "Halaman publik menggunakan Google Analytics 4 untuk memahami kunjungan dan popularitas halaman. Halaman admin dan login dikecualikan."}
    sections={en ? [
      { heading: "Analytics", paragraphs: ["Google Analytics may collect page URLs, device and browser information, approximate location and interaction data. Google may use cookies to distinguish visits. Advertising personalization and Google signals are disabled in our configuration."] },
      { heading: "Your choices", paragraphs: ["You can limit analytics by changing your browser cookie settings or using the Google Analytics opt-out browser add-on."] },
      { heading: "Technical information", paragraphs: ["Hosting and security systems may record technical logs needed to operate the website."] },
      { heading: "Updates", paragraphs: ["We will update this page when our data practices change."] },
    ] : [
      { heading: "Analitik", paragraphs: ["Google Analytics dapat mengumpulkan URL halaman, informasi perangkat dan browser, perkiraan lokasi, serta data interaksi. Google dapat menggunakan cookie untuk membedakan kunjungan. Personalisasi iklan dan Google signals dinonaktifkan dalam konfigurasi kami."] },
      { heading: "Pilihan Anda", paragraphs: ["Anda dapat membatasi analitik melalui pengaturan cookie browser atau add-on browser Google Analytics opt-out."] },
      { heading: "Informasi teknis", paragraphs: ["Sistem hosting dan keamanan dapat mencatat log teknis yang diperlukan untuk menjalankan situs."] },
      { heading: "Pembaruan", paragraphs: ["Kami akan memperbarui halaman ini ketika praktik pengelolaan data berubah."] },
    ]}
  />;
}
