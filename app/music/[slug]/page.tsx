import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TextButton } from "@/components/Buttons";
import { CoverArtwork } from "@/components/CoverArtwork";
import { ReleaseTrackRows } from "@/components/ReleaseTrackRows";
import { canCheckout, canPurchase, getRelease, publicRelease, visibleCatalogue, type Release } from "@/data/catalog";
import { zar } from "@/lib/format";
import { ARTIST_MUSICGROUP_ID, absoluteUrl, breadcrumbJsonLd, jsonLdScriptProps } from "@/lib/seo";

export function generateStaticParams() {
  return visibleCatalogue.map((release) => ({ slug: release.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const release = getRelease(params.slug);
  if (!release) return { title: "Release" };

  const title = `${release.title} (${release.year})`;
  const description = release.description;
  const image = release.coverArt || "/images/hero-portrait.jpg";
  const url = absoluteUrl(`/music/${release.slug}`);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "music.album",
      url,
      title: `${release.title} — PdotO`,
      description,
      images: [{ url: image, width: 1200, height: 1500, alt: `${release.title} cover art` }]
    },
    twitter: {
      card: "summary_large_image",
      title: `${release.title} — PdotO`,
      description,
      images: [image]
    }
  };
}

function releaseJsonLd(release: Release) {
  const url = absoluteUrl(`/music/${release.slug}`);
  const image = release.coverArt ? absoluteUrl(release.coverArt) : absoluteUrl("/images/hero-portrait.jpg");

  const album = {
    "@context": "https://schema.org",
    "@type": "MusicAlbum",
    "@id": `${url}#album`,
    name: release.title,
    url,
    image,
    byArtist: { "@id": ARTIST_MUSICGROUP_ID },
    datePublished: release.year,
    albumReleaseType: "AlbumRelease",
    recordLabel: release.label,
    numTracks: release.tracks.length,
    genre: "Hip hop",
    track: release.tracks.map((track, index) => ({
      "@type": "MusicRecording",
      position: index + 1,
      name: track.title,
      duration: track.duration ? `PT${track.duration.split(":")[0]}M${track.duration.split(":")[1]}S` : undefined,
      byArtist: { "@id": ARTIST_MUSICGROUP_ID }
    }))
  };

  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Music", path: "/music" },
    { name: release.title, path: `/music/${release.slug}` }
  ]);

  if (!canPurchase(release)) return [album, breadcrumbs];

  return [
    album,
    breadcrumbs,
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: release.title,
      image,
      url,
      brand: { "@id": ARTIST_MUSICGROUP_ID },
      offers: {
        "@type": "Offer",
        url,
        price: release.projectPriceZAR,
        priceCurrency: "ZAR",
        availability: canCheckout(release) ? "https://schema.org/InStock" : "https://schema.org/PreOrder"
      }
    }
  ];
}

export default function ReleasePage({ params }: { params: { slug: string } }) {
  const release = getRelease(params.slug);
  if (!release) notFound();
  const displayRelease = publicRelease(release);

  if (release.rightsState === "unavailable") {
    return <section className="editorial-section"><div className="site-shell"><h1 className="section-title">Documented, currently unavailable.</h1><p className="mt-5 text-stone">This record is not listed for public catalogue browsing or purchase.</p></div></section>;
  }

  return (
    <section className="editorial-section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScriptProps(releaseJsonLd(release))}
      />
      <div className="site-shell grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative aspect-[4/5] overflow-hidden bg-charcoal">
            <CoverArtwork release={displayRelease} sizes="(min-width: 768px) 45vw, 100vw" />
          </div>
          <p className="meta mt-3 border-t hairline pt-3 text-stone">Artwork / archive plate / {release.year}</p>
        </div>
        <div>
          <p className="eyebrow">{release.format} / archive record</p>
          <h1 className="mt-8 font-serif text-[clamp(4.5rem,9vw,9rem)] leading-[0.78] tracking-[-0.055em]">{release.title}</h1>
          <p className="meta mt-6 text-stone">{release.year} / {release.rightsState.replace("-", " ")}</p>
          <p className="measure mt-7 text-stone">{release.description}</p>
          {release.label ? <p className="mt-5">Label: {release.label}</p> : null}
          <ReleaseTrackRows release={displayRelease} purchasable={canPurchase(release)} />
          <div className="mt-8 grid gap-2 text-sm text-stone">
            {release.credits.map((credit) => <p key={credit}>{credit}</p>)}
            <p>{release.downloadFormat} / {canCheckout(release) ? "provided per track" : "streaming access"}</p>
          </div>
          <div id="purchase" className="mt-10 border-t hairline pt-8">
            {canPurchase(release) ? (
              canCheckout(release) ? (
                <form action="/api/checkout" method="post" className="grid gap-4">
                  <input type="hidden" name="releaseSlug" value={release.slug} />
                  <label className="grid gap-2">
                    <span className="meta">Email for receipt and download links</span>
                    <input required name="email" type="email" className="min-h-12 border-b border-deep bg-transparent px-0" />
                  </label>
                  <label className="grid gap-2">
                    <span className="meta">Item</span>
                    <select name="trackTitle" className="min-h-12 border-b border-deep bg-transparent px-0">
                      {release.projectPriceZAR && release.projectBlobKey ? <option value="project">Full project - {zar(release.projectPriceZAR)}</option> : null}
                      {release.tracks.filter((track) => track.fullTrackBlobKey).map((track) => <option key={track.title} value={track.title}>{track.title} - {zar(track.priceZAR)}</option>)}
                    </select>
                  </label>
                  <button className="meta min-h-12 bg-deep px-5 text-offwhite transition-colors hover:bg-charcoal" type="submit">Continue to Yoco →</button>
                </form>
              ) : (
                <TextButton href={release.externalUrl || "https://music.apple.com/us/artist/pdoto/640037749"}>Stream Release</TextButton>
              )
            ) : release.rightsState === "external-label" ? (
              <TextButton href={release.externalUrl || "https://music.apple.com/us/artist/pdoto/640037749"}>Open Streaming Link</TextButton>
            ) : (
              <p className="text-stone">Purchase is not available for this release yet.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
