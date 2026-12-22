import { ExternalArticleImage, ArticleYoutube } from "./article-multimedia";
import { safeExternalImage, safeYoutubeId } from "@media/lib/article-media";
import Image from "next/image";
import type { ReactNode } from "react";

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function safeHref(value: unknown): string | null {
  if (typeof value !== "string" || value.length > 2048) return null;
  if (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")) return value;

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:" ? value : null;
  } catch {
    return null;
  }
}

function safeMediaSrc(value: unknown): string | null {
  if (typeof value !== "string") return null;
  return /^\/media\/(?:assets\/)?[a-f0-9-]{20,50}\.(?:jpe?g|png|webp|avif)$/i.test(value) ? value.replace(/^\/media\/(?=[a-f0-9-]{20,50}\.)/i, "/media/assets/") : null;
}

function renderMarks(content: ReactNode, marks: unknown): ReactNode {
  if (!Array.isArray(marks)) return content;

  return marks.reduce<ReactNode>((result, mark) => {
    if (!isRecord(mark)) return result;

    switch (mark.type) {
      case "bold":
        return <strong>{result}</strong>;
      case "italic":
        return <em>{result}</em>;
      case "strike":
        return <s>{result}</s>;
      case "underline":
        return <u>{result}</u>;
      case "code":
        return <code>{result}</code>;
      case "link": {
        const href = isRecord(mark.attrs) ? safeHref(mark.attrs.href) : null;
        if (!href) return result;
        const internal = new URL(href, "https://asakai.id").origin === "https://asakai.id";
        return internal ? <a href={href}>{result}</a> :
          <a href={href} target="_blank" rel="nofollow noopener noreferrer">{result}</a>;
      }
      default:
        return result;
    }
  }, content);
}

function renderChildren(content: unknown[], key: string): ReactNode[] {
  const out: ReactNode[] = [];
  let i = 0;
  while (i < content.length) {
    const item = content[i];
    if (isRecord(item) && item.type === "externalImage") {
      const group: unknown[] = [];
      while (i < content.length) {
        const next = content[i];
        if (!isRecord(next) || next.type !== "externalImage") break;
        group.push(next);
        i += 1;
      }
      const rendered = group.map((node, index) => renderNode(node, key + "-media-" + index));
      out.push(group.length > 1
        ? <div key={key + "-media-grid-" + i} className={"rich-article-media-grid media-count-" + Math.min(group.length, 6)}>{rendered}</div>
        : rendered[0]);
      continue;
    }
    out.push(renderNode(item, key + "-" + i));
    i += 1;
  }
  return out;
}

function renderNode(node: unknown, key: string): ReactNode {
  if (!isRecord(node) || typeof node.type !== "string") return null;

  const children = Array.isArray(node.content)
    ? node.type === "doc"
      ? renderChildren(node.content, key)
      : node.content.map((child, index) => renderNode(child, key + "-" + index))
    : [];

  switch (node.type) {
    case "doc":
      return <div key={key} className="rich-article-content">{children}</div>;
    case "paragraph":
      return <p key={key}>{children}</p>;
    case "heading": {
      const level = isRecord(node.attrs) && typeof node.attrs.level === "number"
        ? node.attrs.level
        : 2;
      if (level === 3) return <h3 key={key}>{children}</h3>;
      return <h2 key={key}>{children}</h2>;
    }
    case "bulletList":
      return <ul key={key}>{children}</ul>;
    case "orderedList":
      return <ol key={key}>{children}</ol>;
    case "listItem":
      return <li key={key}>{children}</li>;
    case "blockquote":
      return <blockquote key={key}>{children}</blockquote>;
    case "codeBlock":
      return <pre key={key}><code>{children}</code></pre>;
    case "horizontalRule":
      return <hr key={key} />;
    case "hardBreak":
      return <br key={key} />;
    case "externalImage": {
      const attrs = isRecord(node.attrs) ? node.attrs : {};
      const src = safeExternalImage(attrs.src);
      if (!src) return null;
      const dim = (v: unknown) => typeof v === "number" && Number.isInteger(v) && v >= 320 && v <= 16000 ? v : 1200;
      return <ExternalArticleImage key={key} src={src} alt={typeof attrs.alt === "string" ? attrs.alt.slice(0,220) : ""} title={typeof attrs.title === "string" ? attrs.title.slice(0,220) : ""} width={dim(attrs.width)} height={dim(attrs.height)} />;
    }
    case "youtube": {
      const attrs = isRecord(node.attrs) ? node.attrs : {};
      const videoId = safeYoutubeId(attrs.videoId);
      return videoId ? <ArticleYoutube key={key} videoId={videoId} title={typeof attrs.title === "string" ? attrs.title.slice(0,220) : ""} /> : null;
    }
    case "image": {
      const attrs = isRecord(node.attrs) ? node.attrs : {};
      const src = safeMediaSrc(attrs.src);
      if (!src) return null;
      const alt = typeof attrs.alt === "string" ? attrs.alt.slice(0, 220) : "";
      const title = typeof attrs.title === "string" ? attrs.title.slice(0, 220) : undefined;
      return (
        <figure key={key} className="rich-article-image">
          <Image src={src} alt={alt} title={title} width={1200} height={800} sizes="(max-width: 760px) calc(100vw - 32px), 760px" />
          {title ? <figcaption>{title}</figcaption> : null}
        </figure>
      );
    }
    case "text":
      return (
        <span key={key}>
          {renderMarks(typeof node.text === "string" ? node.text.slice(0, 10000) : "", node.marks)}
        </span>
      );
    default:
      return null;
  }
}

export function RichArticleContent({ document }: { document: unknown }) {
  if (!isRecord(document) || document.type !== "doc" || !Array.isArray(document.content)) {
    return null;
  }

  return <>{renderNode(document, "article-root")}</>;
}
