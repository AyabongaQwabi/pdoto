import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArchivalImage } from "@/components/ArchivalImage";
import { getMarkdownEntries, getMarkdownEntry } from "@/lib/markdown";
import { formatDate } from "@/lib/format";
import { ARTIST_PERSON_ID, absoluteUrl, breadcrumbJsonLd, jsonLdScriptProps } from "@/lib/seo";

export function generateStaticParams() {
  return getMarkdownEntries("journal").map((entry) => ({ slug: entry.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const entry = getMarkdownEntry("journal", params.slug);
  if (!entry) return { title: "Journal" };

  const url = absoluteUrl(`/journal/${entry.slug}`);
  const image = absoluteUrl(entry.coverImage);

  return {
    title: entry.title,
    description: entry.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: entry.title,
      description: entry.excerpt,
      publishedTime: entry.date,
      authors: ["PdotO"],
      images: [{ url: image, width: 1200, height: 800, alt: entry.title }]
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title,
      description: entry.excerpt,
      images: [image]
    }
  };
}

function journalJsonLd(entry: ReturnType<typeof getMarkdownEntry>) {
  if (!entry) return [];
  const url = absoluteUrl(`/journal/${entry.slug}`);
  return [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: entry.title,
      description: entry.excerpt,
      url,
      datePublished: entry.date,
      dateModified: entry.date,
      image: absoluteUrl(entry.coverImage),
      articleSection: entry.category,
      author: { "@id": ARTIST_PERSON_ID },
      publisher: { "@id": ARTIST_PERSON_ID },
      mainEntityOfPage: { "@type": "WebPage", "@id": url }
    },
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Journal", path: "/journal" },
      { name: entry.title, path: `/journal/${entry.slug}` }
    ])
  ];
}

export default function JournalEntryPage({ params }: { params: { slug: string } }) {
  const entry = getMarkdownEntry("journal", params.slug);
  if (!entry) notFound();
  return (
    <article className="editorial-section">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScriptProps(journalJsonLd(entry))} />
      <div className="site-shell">
        <div className="mx-auto max-w-5xl">
          <p className="eyebrow">{entry.category} / {formatDate(entry.date)} / 4 min read</p>
          <h1 className="mt-10 font-serif text-[clamp(4.5rem,10vw,9rem)] leading-[0.82] tracking-[-0.05em]">{entry.title}</h1>
          <ArchivalImage src={entry.coverImage} alt="" width={1200} height={800} label="Journal image / archive pending" className="photo-bw mt-12 aspect-[3/2] w-full object-cover" />
          <p className="meta mt-3 border-t hairline pt-3 text-stone">Journal plate / official archive</p>
        </div>
        <div className="markdown-body measure mx-auto mt-14" dangerouslySetInnerHTML={{ __html: entry.bodyHtml }} />
        {entry.sources?.length ? (
          <div className="measure mx-auto mt-10 border-t hairline pt-5">
            <p className="meta">Sources</p>
            <div className="mt-3 grid gap-2 text-sm text-stone">
              {entry.sources.map((source) => <a key={source} href={source}>{source}</a>)}
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}
