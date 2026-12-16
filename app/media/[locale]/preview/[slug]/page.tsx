import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import Link from "@media/components/media-link";
import { getHomepageSample } from "@media/lib/homepage-samples";
import "@media/news-home.css";

type Params = { locale: string; slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (locale !== "id" && locale !== "en") return { robots: { index: false, follow: false } };
  const sample = getHomepageSample(locale, slug);
  return {
    title: sample ? (locale === "id" ? "Pratinjau · " : "Preview · ") + sample.title : "Preview",
    robots: { index: false, follow: false },
  };
}

export default async function SamplePreview({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params;
  if (locale !== "id" && locale !== "en") notFound();
  const sample = getHomepageSample(locale, slug);
  if (!sample) notFound();
  const id = locale === "id";
  return (
    <section className="container media-preview">
      <Link className="preview-back" href={"/" + locale}><ArrowLeft size={16} />{id ? "Kembali ke Media" : "Back to Media"}</Link>
      <p className="news-brand"><span aria-hidden="true" /> ASAKAI MEDIA</p>
      <p className="news-sample-label">{id ? "Pratinjau desain" : "Design preview"}</p>
      <h1>{sample.title}</h1>
      <p className="preview-description">{sample.description}</p>
      <div className="preview-image">
        <Image src={"/media-news-samples/" + sample.slug + ".webp"} alt={sample.title} width={1200} height={675} sizes="(max-width: 760px) 90vw, 800px" priority unoptimized />
      </div>
      <p className="preview-credit">{id ? "Gambar dan sumber artikel" : "Image and article source"}{" "}
        <a href={sample.sourceUrl} target="_blank" rel="noopener noreferrer">Anime Corner <ExternalLink size={14} /></a>
      </p>
      <p className="preview-disclaimer">{id ? "Halaman ini merupakan contoh tampilan. Baca artikel sumber untuk informasi lengkap." : "This page is a design preview. Visit the source for the complete article."}</p>
    </section>
  );
}
