import { notFound } from "next/navigation";
import { TextButton } from "@/components/Buttons";
import { CoverArtwork } from "@/components/CoverArtwork";
import { ReleaseTrackRows } from "@/components/ReleaseTrackRows";
import { YouTubePlaylist } from "@/components/YouTubePlaylist";
import { canCheckout, canPurchase, getRelease, publicRelease, visibleCatalogue, type Release } from "@/data/catalog";
import { zar } from "@/lib/format";

export function generateStaticParams() {
  return visibleCatalogue.map((release) => ({ slug: release.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const release = getRelease(params.slug);
  return {
    title: release?.title || "Release",
    description: release?.description,
    openGraph: {
      images: release?.coverArt ? [release.coverArt] : ["/images/hero-portrait.jpg"]
    }
  };
}

function releaseJsonLd(release: Release) {
  const album = {
    "@context": "https://schema.org",
    "@type": "MusicAlbum",
    name: release.title,
    byArtist: {
      "@type": "MusicGroup",
      name: "PdotO"
    },
    datePublished: release.year,
    albumReleaseType: "AlbumRelease",
    recordLabel: release.label,
    numTracks: release.tracks.length,
    track: release.tracks.map((track, index) => ({
      "@type": "MusicRecording",
      position: index + 1,
      name: track.title,
      duration: track.duration ? `PT${track.duration.split(":")[0]}M${track.duration.split(":")[1]}S` : undefined,
      byArtist: {
        "@type": "MusicGroup",
        name: "PdotO"
      }
    }))
  };

  if (!canPurchase(release)) return album;

  return [
    album,
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: release.title,
      brand: {
        "@type": "MusicGroup",
        name: "PdotO"
      },
      offers: {
        "@type": "Offer",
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
    return <section className="px-4 py-20 md:px-8"><div className="mx-auto max-w-4xl"><h1 className="font-serif text-6xl">Documented, currently unavailable.</h1><p className="mt-5 text-stone">This record is not listed for public catalogue browsing or purchase.</p></div></section>;
  }

  return (
    <section className="px-4 py-14 md:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(releaseJsonLd(release)).replace(/</g, "\\u003c") }}
      />
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.95fr_1.05fr]">
        <div>
          <div className="relative aspect-[4/5] overflow-hidden border border-deep bg-charcoal">
            <CoverArtwork release={displayRelease} sizes="(min-width: 768px) 45vw, 100vw" />
          </div>
          <p className="meta mt-3 text-stone">Artwork / archive plate / {release.year}</p>
        </div>
        <div>
          <h1 className="font-serif text-6xl md:text-8xl">{release.title}</h1>
          <p className="meta mt-4">{release.format} / {release.year} / {release.rightsState.replace("-", " ")}</p>
          <p className="measure mt-7 text-stone">{release.description}</p>
          {release.label ? <p className="mt-5">Label: {release.label}</p> : null}
          <ReleaseTrackRows release={displayRelease} purchasable={canPurchase(release)} />
          <div className="mt-8 grid gap-2 text-sm text-stone">
            {release.credits.map((credit) => <p key={credit}>{credit}</p>)}
            <p>{release.downloadFormat} / {canCheckout(release) ? "provided per track" : "streaming access"}</p>
          </div>
          {release.youtubePlaylistId ? (
            <div className="mt-10">
              <YouTubePlaylist playlistId={release.youtubePlaylistId} title={`${release.title} by PdotO`} />
            </div>
          ) : null}
          <div id="purchase" className="mt-10 border-t border-deep pt-8">
            {canPurchase(release) ? (
              canCheckout(release) ? (
                <form action="/api/checkout" method="post" className="grid gap-4">
                  <input type="hidden" name="releaseSlug" value={release.slug} />
                  <label className="grid gap-2">
                    <span className="meta">Email for receipt and download links</span>
                    <input required name="email" type="email" className="min-h-12 border border-deep bg-transparent px-3" />
                  </label>
                  <label className="grid gap-2">
                    <span className="meta">Item</span>
                    <select name="trackTitle" className="min-h-12 border border-deep bg-transparent px-3">
                      {release.projectPriceZAR && release.projectBlobKey ? <option value="project">Full project - {zar(release.projectPriceZAR)}</option> : null}
                      {release.tracks.filter((track) => track.fullTrackBlobKey).map((track) => <option key={track.title} value={track.title}>{track.title} - {zar(track.priceZAR)}</option>)}
                    </select>
                  </label>
                  <button className="meta min-h-12 border border-deep bg-deep px-5 text-offwhite" type="submit">Continue to Yoco</button>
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
