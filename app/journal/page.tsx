import type { Metadata } from "next";
import Link from "next/link";
import { ArchivalImage } from "@/components/ArchivalImage";
import { getMarkdownEntries } from "@/lib/markdown";
import { formatDate } from "@/lib/format";
import { absoluteUrl, breadcrumbJsonLd, jsonLdScriptProps } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Journal — Artist Notes & Reflections",
  description: "Read PdotO's journal — studio notes, reflections on faith and craft, and transmissions from the South African rapper and songwriter behind the records.",
  alternates: { canonical: absoluteUrl("/journal") }
};

function journalIndexJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "PdotO Journal",
      url: absoluteUrl("/journal"),
      description: "Artist notes, studio reflections and transmissions from PdotO."
    },
    breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Journal", path: "/journal" }])
  ];
}

export default function JournalPage() {
  const journalEntries = getMarkdownEntries("journal");
  return (
    <section className="editorial-section">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScriptProps(journalIndexJsonLd())} />
      <div className="site-shell">
        <div className="grid gap-10 border-b hairline pb-10 lg:grid-cols-[1fr_0.55fr] lg:items-end">
          <div>
            <p className="eyebrow">Artist notes / written in time</p>
            <h1 className="display-title mt-8">Journal.</h1>
          </div>
          <p className="max-w-md text-stone">Reflections, studio notes and transmissions from the work behind the records.</p>
        </div>
        <div className="mt-14 grid border-t hairline md:grid-cols-2 lg:grid-cols-3">
          {journalEntries.map((entry, index) => (
            <Link key={entry.slug} href={`/journal/${entry.slug}`} className="group border-b hairline py-6 md:px-5 md:first:pl-0 lg:border-r lg:last:border-r-0">
              <div className="mb-4 flex items-center justify-between">
                <p className="meta text-stone">{String(index + 1).padStart(2, "0")} / {formatDate(entry.date)}</p>
                <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </div>
              <ArchivalImage src={entry.coverImage} alt="" width={700} height={500} label="Journal image / archive pending" className="photo-bw aspect-[5/4] w-full object-cover" />
              <h2 className="mt-5 font-serif text-4xl leading-[0.95] tracking-[-0.035em]">{entry.title}</h2>
              <p className="mt-3 text-stone">{entry.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
