import SiteFrame from "./site-frame";
import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://asakai.id"),
  title: { default: "Asakai - Media Anime Indonesia", template: "%s | Asakai" },
  description: "Asakai is an Indonesian anime media and digital ecosystem connecting anime communities, anime news, manga, Japanese pop culture, creative brands, and technology.",
  applicationName: "Asakai",
  alternates: {
    canonical: "/en/",
    languages: {
      en: "/en/",
      id: "/id/",
      "x-default": "/en/",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Asakai",
    title: "Asakai - Media Anime Indonesia",
    description: "Asakai is an Indonesian anime media and digital ecosystem connecting anime communities, anime news, manga, Japanese pop culture, creative brands, and technology.",
    url: "https://asakai.id/en/",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    images: [{ url: "/brands/asakai-media.webp", width: 1200, height: 1200, alt: "Asakai - Media Anime Indonesia" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Asakai - Media Anime Indonesia",
    description: "Asakai is an Indonesian anime media and digital ecosystem connecting anime communities, anime news, manga, Japanese pop culture, creative brands, and technology.",
    images: ["/brands/asakai-media.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const structuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://asakai.id/#organization",
      name: "Asakai",
      alternateName: ["Asakai Media Indonesia"],
      url: "https://asakai.id/",
      logo: { "@type": "ImageObject", url: "https://asakai.id/brands/asakai-media.webp", width: 1200, height: 1200 },
      description: "An Indonesian anime media and digital ecosystem connecting communities, creativity, and technology.",
      areaServed: { "@type": "Country", name: "Indonesia" },
      knowsAbout: ["Anime", "Manga", "Japanese pop culture", "Digital media", "Online communities"],
    },
    {
      "@type": "WebSite",
      "@id": "https://asakai.id/#website",
      url: "https://asakai.id/",
      name: "Asakai",
      alternateName: "Asakai - Media Anime Indonesia",
      inLanguage: ["id-ID", "en"],
      publisher: { "@id": "https://asakai.id/#organization" },
    },
  ],
});

const bootScript = "try{document.documentElement.dataset.theme=localStorage.getItem('asakai-theme')==='light'?'light':'dark';var p=location.pathname.split('/').filter(Boolean);var l=p[0]==='media'?p[1]:p[0];document.documentElement.lang=(l==='en'||l==='id')?l:'en'}catch(e){};try{var nav=performance.getEntriesByType('navigation')[0];if(nav&&nav.type==='reload'&&(location.pathname==='/'||location.pathname==='/en/'||location.pathname==='/id/')){var old=history.scrollRestoration;history.scrollRestoration='manual';if(location.hash==='#ecosystem')history.replaceState(history.state,'',location.pathname+location.search);if(!location.hash){var topOnReload=function(){window.scrollTo({top:0,left:0,behavior:'instant'})};topOnReload();window.addEventListener('pageshow',function(){topOnReload();requestAnimationFrame(function(){topOnReload();requestAnimationFrame(function(){topOnReload();history.scrollRestoration=old})})},{once:true})}else{history.scrollRestoration=old}}}catch(e){}";

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body><SiteFrame>{children}</SiteFrame></body>
    </html>
  );
}
