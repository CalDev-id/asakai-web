 "use client";
import { useState } from "react";
export function ExternalArticleImage({ src, alt, title, width, height }: { src: string; alt: string; title: string; width: number; height: number }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return <figure className="rich-article-image"><img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setFailed(true)} />{title && <figcaption>{title}</figcaption>}</figure>;
}
export function ArticleYoutube({ videoId, title }: { videoId: string; title: string }) {
  const label = title || "YouTube video";
  return <figure className="rich-article-image"><div style={{position:"relative", aspectRatio:"16 / 9", overflow:"hidden", background:"#111827", borderRadius:9}}><iframe title={label} src={"https://www.youtube-nocookie.com/embed/" + videoId} loading="lazy" style={{width:"100%",height:"100%",border:0,position:"absolute",inset:0}} allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /></div><figcaption><a href={"https://www.youtube.com/watch?v="+videoId} target="_blank" rel="noopener noreferrer">{label === "YouTube video" ? "YouTube" : label}</a></figcaption></figure>;
}
