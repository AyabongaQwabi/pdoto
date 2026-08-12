import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArchivalImage } from "@/components/ArchivalImage";
import { getMarkdownEntries, getMarkdownEntry } from "@/lib/markdown";
import { formatDate } from "@/lib/format";
import { ARTIST_MUSICGROUP_ID, absoluteUrl, breadcrumbJsonLd, jsonLdScriptProps } from "@/lib/seo";

export function generateStaticParams() {
  return getMarkdownEntries("press").map((item) => ({ slug: item.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const item = getMarkdownEntry("press", params.slug);
  if (!item) return { title: "Press" };

  const url = absoluteUrl(`/press/${item.slug}`);
  const image = absoluteUrl(item.coverImage);
  const description = item.summary || item.excerpt;

  return {
    title: item.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: item.title,
      description,
      publishedTime: item.date,
      images: [{ url: image, width: 1200, height: 800, alt: item.title }]
    },
    twitter: {
      card: "summary_large_image",
      title: item.title,
      description,
      images: [image]
    }
  };
}

function pressJsonLd(item: ReturnType<typeof getMarkdownEntry>) {
  if (!item) return [];
  const url = absoluteUrl(`/press/${item.slug}`);
  return [
    {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      headline: item.title,
      description: item.summary || item.excerpt,
      url,
      datePublished: item.date,
      dateModified: item.date,
      image: absoluteUrl(item.coverImage),
      publisher: { "@id": ARTIST_MUSICGROUP_ID },
      mainEntityOfPage: { "@type": "WebPage", "@id": url }
    },
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Press", path: "/press" },
      { name: item.title, path: `/press/${item.slug}` }
    ])
  ];
}

export default function PressReleasePage({ params }: { params: { slug: string } }) {
  const item = getMarkdownEntry("press", params.slug);
  if (!item) notFound();
  return (
    <article className="editorial-section">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScriptProps(pressJsonLd(item))} />
      <div className="site-shell">
        <div className="mx-auto max-w-5xl">
          <p className="eyebrow">Official press release / {formatDate(item.date)}</p>
          <h1 className="mt-10 font-serif text-[clamp(4.5rem,10vw,9rem)] leading-[0.82] tracking-[-0.05em]">{item.title}</h1>
          <p className="measure mt-8 text-xl text-stone">{item.summary || item.excerpt}</p>
          <ArchivalImage src={item.coverImage} alt="" width={1200} height={800} label="Press image / archive pending" className="photo-bw mt-12 aspect-[3/2] w-full object-cover" />
          <p className="meta mt-3 border-t hairline pt-3 text-stone">Approved press image / official archive</p>
        </div>
        <div className="markdown-body measure mx-auto mt-14" dangerouslySetInnerHTML={{ __html: item.bodyHtml }} />
        {item.sources?.length ? (
          <div className="measure mx-auto mt-10 border-t hairline pt-5">
            <p className="meta">Sources</p>
            <div className="mt-3 grid gap-2 text-sm text-stone">
              {item.sources.map((source) => <a key={source} href={source}>{source}</a>)}
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}
