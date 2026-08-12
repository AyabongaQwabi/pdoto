import type { Metadata } from "next";
import { ArchivalImage } from "@/components/ArchivalImage";
import { TextButton } from "@/components/Buttons";
import { artist } from "@/data/artist";
import { visibleCatalogue } from "@/data/catalog";
import { ARTIST_MUSICGROUP_ID, absoluteUrl, breadcrumbJsonLd, jsonLdScriptProps, personJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About PdotO — Biography",
  description:
    "PdotO (Siphelele Mnyande) is a South African rapper and songwriter from East London, Eastern Cape, active since 2010. Read his biography, discography and career milestones.",
  alternates: { canonical: absoluteUrl("/about") }
};

function aboutJsonLd() {
  const person = {
    "@context": "https://schema.org",
    ...personJsonLd(),
    description: `${artist.legalName}, known professionally as ${artist.stageName}, is a South African rapper and songwriter from ${artist.birthplace}, active since ${artist.yearsActive.split("-")[0]}.`,
    memberOf: { "@id": ARTIST_MUSICGROUP_ID }
  };

  return [person, breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])];
}

export default function AboutPage() {
  return (
    <section className="editorial-section">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScriptProps(aboutJsonLd())} />
      <div className="site-shell">
        <p className="eyebrow">Biography / the person behind the record</p>
        <h1 className="mt-10 max-w-[12ch] font-serif text-[clamp(4.5rem,10vw,10rem)] leading-[0.8] tracking-[-0.055em]">
          {artist.stageName}: a vessel, a voice, <em>a timeless record.</em>
        </h1>
        <div className="mt-16 grid gap-12 border-t hairline pt-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <ArchivalImage src="/images/gallery-portrait.jpg" alt="PdotO portrait" width={900} height={1200} label="Artist portrait / archive pending" className="photo-bw aspect-[3/4] w-full object-cover" />
            <p className="meta mt-3 border-t hairline pt-3 text-stone">PdotO / Artist portrait / Official archive</p>
          </div>
          <div className="grid content-start gap-8">
            <p className="measure font-serif text-4xl leading-[1.05] tracking-[-0.025em]">{artist.legalName}, known professionally as {artist.stageName}, is a South African rapper and songwriter from {artist.birthplace}.</p>
            <p className="measure text-lg leading-8">His official archive presents the music as a long-form body of work: hip hop, testimony, collaboration and perseverance.</p>
            <div className="grid gap-3 border-y hairline py-5 text-sm md:grid-cols-2">
              <p><span className="meta block text-stone">Born</span>{artist.born}</p>
              <p><span className="meta block text-stone">Origin</span>{artist.origin}</p>
              <p><span className="meta block text-stone">Years Active</span>{artist.yearsActive}</p>
              <p><span className="meta block text-stone">Current Label</span>{artist.labels.current}</p>
              <p><span className="meta block text-stone">Former Labels</span>{artist.labels.former.join(" / ")}</p>
              <p><span className="meta block text-stone">Genre</span>{artist.genres.join(", ")}</p>
            </div>
            <p className="measure text-stone">The broader story includes collaborations with artists such as {artist.collaborators.join(", ")}, a theatre role in Freedom the Musical, television appearances and multiple South African Hip Hop Awards nominations.</p>
            <blockquote className="border-y hairline py-8 font-serif text-6xl leading-[0.9] tracking-[-0.04em]">“Keep going, <em>no matter what.</em>”</blockquote>
            <div>
              <h2 className="font-serif text-4xl">Career Notes</h2>
              <div className="mt-4 border-t hairline">
                {artist.careerNotes.map((note) => (
                  <p key={note} className="border-b hairline py-3">{note}</p>
                ))}
              </div>
            </div>
            <div>
              <h2 className="font-serif text-4xl">Studio Albums</h2>
              <div className="mt-4 border-t hairline">
                {artist.studioAlbums.map(([title, year]) => (
                  <p key={title} className="border-b hairline py-3">{title} / {year}</p>
                ))}
              </div>
            </div>
            <div>
              <h2 className="font-serif text-4xl">Collaboration Albums</h2>
              <div className="mt-4 border-t hairline">
                {artist.collaborationAlbums.map(([title, partner, year]) => (
                  <p key={title} className="border-b hairline py-3">{title} / {partner} / {year}</p>
                ))}
              </div>
            </div>
            <div>
              <h2 className="font-serif text-4xl">Selected Archive Entries</h2>
              <div className="mt-4 border-t hairline">
                {visibleCatalogue.slice(0, 8).map((release) => (
                  <p key={release.slug} className="border-b hairline py-3">{release.title} / {release.year}</p>
                ))}
              </div>
            </div>
            <div><TextButton href="/press">Download Press Kit</TextButton></div>
          </div>
        </div>
      </div>
    </section>
  );
}
