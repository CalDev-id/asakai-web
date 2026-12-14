import type { Metadata } from "next";
import "./media.css";

export const metadata: Metadata = {
  title: {
    default: "Asakai Media — Media Anime Indonesia",
    template: "%s | Asakai Media",
  },
  description: "Berita, ulasan, dan perspektif tentang anime, manga, gaming, VTuber, dan budaya pop Jepang.",
  applicationName: "Asakai Media",
  alternates: {
    canonical: "https://asakai.id/media/id",
  },
};

export default function MediaRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="media-site">{children}</div>;
}
