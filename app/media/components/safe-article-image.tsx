"use client";
import Image, { type ImageProps } from "next/image";
import { useState } from "react";

export function SafeArticleImage({ fallbackLabel = "ASAKAI MEDIA", ...props }: ImageProps & { fallbackLabel?: string }) {
  const [failedSrc, setFailedSrc] = useState<unknown>(null);
  if (failedSrc === props.src) return <span role="img" aria-label={props.alt || fallbackLabel} className="news-image-fallback" style={{display:"grid",placeItems:"center",width:"100%",height:"100%",minHeight:"80px",background:"#202637",color:"#e5e7eb",fontSize:"0.85rem"}}>{fallbackLabel}</span>;
  return <Image {...props} onError={() => setFailedSrc(props.src)} />;
}
