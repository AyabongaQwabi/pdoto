import type { Metadata } from "next";
import { ReleasePlate } from "@/components/ReleasePlate";
import { canPurchase, publicCatalogue, publicRelease } from "@/data/catalog";
import { ARTIST_MUSICGROUP_ID, absoluteUrl, breadcrumbJsonLd, jsonLdScriptProps } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Music Catalogue — Albums & Releases",
  description:
    "Stream and buy PdotO's full discography — nine studio albums including Take it As You May, Son of Nomsa and the SIPHELELE double album, plus collaborations and mixtapes.",
  alternates: { canonical: absoluteUrl("/music") }
};

function musicIndexJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "PdotO Music Catalogue",
      url: absoluteUrl("/music"),
      about: { "@id": ARTIST_MUSICGROUP_ID },
      description: "Full discography and official music store for PdotO."
    },
    breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Music", path: "/music" }])
  ];
}

export default function MusicPage({ searchParams }: { searchParams: { format?: string; available?: string } }) {
  const releases = [...publicCatalogue]
    .sort((first, second) => Number(second.year) - Number(first.year))
    .filter((release) => {
      const formatMatch = !searchParams.format || searchParams.format === "all" || release.format === searchParams.format;
      const availableMatch = searchParams.available !== "true" || canPurchase(release);
      return formatMatch && availableMatch;
    });

  return (
    <section className="editorial-section">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScriptProps(musicIndexJsonLd())} />
      <div className="site-shell">
        <div className="grid gap-10 border-b hairline pb-10 lg:grid-cols-[1fr_0.6fr] lg:items-end">
          <div>
            <p className="eyebrow">Discography / official record</p>
            <h1 className="display-title mt-8 max-w-[8ch]">Music <em>Catalogue.</em></h1>
          </div>
          <p className="measure text-stone">The official PdotO music store and release archive. Direct purchases appear only where rights have been confirmed.</p>
        </div>
        <form className="mt-14 flex flex-wrap items-center gap-3 border-y hairline py-4">
          <span className="meta mr-3 text-stone">Filter the archive</span>
          <select name="format" defaultValue={searchParams.format || "all"} className="min-h-11 border hairline bg-transparent px-3">
            <option value="all">All formats</option>
            <option value="single">Singles</option>
            <option value="ep">EPs</option>
            <option value="album">Albums</option>
            <option value="collaboration">Collaborations</option>
          </select>
          <label className="meta flex min-h-11 items-center gap-2 border hairline px-3">
            <input type="checkbox" name="available" value="true" defaultChecked={searchParams.available === "true"} />
            Available for purchase
          </label>
          <button className="meta min-h-11 bg-deep px-5 text-offwhite transition-colors hover:bg-charcoal">Apply filters</button>
        </form>
        <div className="mt-14 grid">
          {releases.map((release) => {
            const availableForPurchase = canPurchase(release);

            return (
              <details key={release.slug} open={availableForPurchase} className="group border-t hairline">
                <summary className="grid min-h-20 list-none grid-cols-[4rem_1fr_auto] items-center gap-4 py-4 [&::-webkit-details-marker]:hidden">
                  <span className="font-serif text-3xl text-stone">{release.year}</span>
                  <span>
                    <span className="block font-serif text-3xl leading-none tracking-[-0.025em]">{release.title}</span>
                    <span className="meta mt-2 block text-stone">
                      {release.format} / {release.tracks.length} tracks / {availableForPurchase ? "Available for purchase" : "Not available for direct purchase"}
                    </span>
                  </span>
                  <span className="relative h-5 w-5" aria-hidden="true">
                    <span className="absolute left-0 top-1/2 h-px w-5 bg-current" />
                    <span className="absolute left-1/2 top-0 h-5 w-px bg-current transition-transform group-open:rotate-90 group-open:opacity-0" />
                  </span>
                </summary>
                <ReleasePlate release={publicRelease(release)} />
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
