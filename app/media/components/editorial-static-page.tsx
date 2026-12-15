import Link from "@media/components/media-link";
import { PageHeading } from "@media/components/page-heading";
import type { Locale } from "@media/lib/site";

type Section = { heading: string; paragraphs: string[] };

export function EditorialStaticPage({
  locale,
  eyebrow,
  title,
  description,
  sections,
  notice,
  resources,
}: {
  locale: Locale;
  eyebrow: string;
  title: string;
  description: string;
  sections: Section[];
  notice?: string;
  resources?: { href: string; label: string }[];
}) {
  return (
    <div className="content-page">
      <div className="container narrow-container">
        <PageHeading eyebrow={eyebrow} title={title} description={description} />
        {notice && <div className="listing-note">{notice}</div>}
        <div className="static-content">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
        </div>
        {resources?.length ? <nav className="static-content" aria-label={locale === "id" ? "Informasi terkait" : "Related information"}>
          <section>
            <h2>{locale === "id" ? "Informasi terkait" : "Related information"}</h2>
            <ul>{resources.map(item => <li key={item.href}><a className="text-link-dark" href={item.href}>{item.label}</a></li>)}</ul>
          </section>
        </nav> : null}
        <div className="static-page-back">
          <Link className="text-link-dark" href={"/" + locale}>{locale === "id" ? "Kembali ke beranda" : "Back to homepage"}</Link>
        </div>
      </div>
    </div>
  );
}
