import type { Metadata } from "next";
import Link from "next/link";
import { ArchivalImage } from "@/components/ArchivalImage";
import { epkContents, coverage } from "@/data/press";
import { getMarkdownEntries } from "@/lib/markdown";
import { formatDate } from "@/lib/format";
import { ARTIST_MUSICGROUP_ID, absoluteUrl, breadcrumbJsonLd, jsonLdScriptProps } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Press & Media Kit",
  description: "Official PdotO press releases, media coverage and downloadable electronic press kit (EPK) for editors, bookers and journalists.",
  alternates: { canonical: absoluteUrl("/press") }
};

function pressIndexJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "PdotO Press & Media",
      url: absoluteUrl("/press"),
      about: { "@id": ARTIST_MUSICGROUP_ID },
      description: "Official press releases, media coverage and electronic press kit for PdotO."
    },
    breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Press", path: "/press" }])
  ];
}

export default function PressPage() {
  const pressReleases = getMarkdownEntries("press");
  return (
    <section className="editorial-section">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScriptProps(pressIndexJsonLd())} />
      <div className="site-shell">
        <div className="border-b hairline pb-10">
          <p className="eyebrow">Media / official material</p>
          <h1 className="display-title mt-8">Press.</h1>
        </div>
        <div className="mt-16 grid gap-16 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="section-title">Official <em>releases.</em></h2>
            {pressReleases.map((item) => (
              <Link key={item.slug} href={`/press/${item.slug}`} className="group mt-8 grid gap-5 border-t hairline pt-5 md:grid-cols-[180px_1fr_auto]">
                <ArchivalImage src={item.coverImage} alt="" width={500} height={500} label="Press image / archive pending" className="photo-bw aspect-square w-full object-cover" />
                <div><p className="meta text-stone">{formatDate(item.date)}</p><h3 className="mt-3 font-serif text-4xl leading-none tracking-[-0.03em]">{item.title}</h3><p className="mt-3 text-stone">{item.summary || item.excerpt}</p></div>
                <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
          <aside className="border-y hairline py-7 lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">For editors and bookers</p>
            <h2 className="mt-6 font-serif text-5xl leading-none tracking-[-0.035em]">Electronic Press Kit</h2>
            <ArchivalImage src="/images/epk-spread.png" alt="" width={900} height={506} label="EPK preview / archive pending" className="photo-bw mt-6 aspect-video w-full object-cover" />
            <ul className="mt-5 grid gap-2 text-sm">
              {epkContents.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <a href="/files/epk.pdf" className="editorial-link mt-6">Download EPK</a>
          </aside>
        </div>
        <div className="mt-24">
          <p className="eyebrow">Selected media record</p>
          <h2 className="section-title mt-7">Coverage.</h2>
          {coverage.map((item) => (
            <a key={item.title} href={item.link} className="archive-card block border-t hairline px-3 py-6">
              <p className="meta">{item.publication} / {formatDate(item.date)}</p>
              <h3 className="mt-2 font-serif text-4xl leading-none tracking-[-0.03em]">{item.title}</h3>
              <p className="mt-2 text-stone">{item.excerpt}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
