"use client";

import Link from "next/link";
import { canCheckout, canPurchase, type Release } from "@/data/catalog";
import { zar } from "@/lib/format";
import { TextButton } from "./Buttons";
import { CoverArtwork } from "./CoverArtwork";
import { usePlayer } from "./Player";

export function ReleasePlate({ release, featured = false }: { release: Release; featured?: boolean }) {
  const { playTrack } = usePlayer();
  const playableTracks = release.tracks
    .map((track, index) => ({ track, index }))
    .filter(({ track }) => track.previewUrl)
    .map(({ track }) => ({
      title: track.title,
      releaseTitle: release.title,
      releaseSlug: release.slug,
      url: track.previewUrl as string,
      priceZAR: track.priceZAR
    }));

  return (
    <article className={featured ? "grid gap-8 border-y border-deep py-8 md:grid-cols-[0.9fr_1.1fr]" : "border-t border-deep py-5"}>
      <Link href={`/music/${release.slug}`} className="relative block aspect-[4/5] overflow-hidden border border-deep bg-charcoal">
        <CoverArtwork release={release} sizes={featured ? "(min-width: 768px) 45vw, 100vw" : "(min-width: 768px) 33vw, 100vw"} />
      </Link>
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="meta">{release.format} / {release.year}</span>
          <span className="meta">{release.rightsState.replace("-", " ")}</span>
        </div>
        <div>
          <h3 className={featured ? "font-serif text-5xl md:text-7xl" : "font-serif text-4xl"}>{release.title}</h3>
          <p className="measure mt-3 text-stone">{release.description}</p>
        </div>
        <div className="grid gap-2">
          {release.tracks.map((track, index) => (
            <div key={track.title} className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-3 border-t border-stone/50 py-3 text-sm">
              <span className="meta">{String(index + 1).padStart(2, "0")}</span>
              <span>{track.title}</span>
              <span className="text-stone">{track.duration || ""}</span>
              {track.previewUrl ? (
                <button
                  className="meta min-h-11 border border-deep px-3"
                  onClick={() => {
                    const selected = playableTracks.find((item) => item.title === track.title);
                    if (selected) playTrack(selected, playableTracks);
                  }}
                >
                  Listen
                </button>
              ) : (
                <span className="meta text-stone">No preview</span>
              )}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <TextButton href={`/music/${release.slug}`}>View Record</TextButton>
          {canPurchase(release) ? (
            canCheckout(release) ? (
              <TextButton href={`/music/${release.slug}#purchase`}>Buy from {release.projectBlobKey && release.projectPriceZAR ? zar(release.projectPriceZAR) : zar(release.tracks.find((track) => track.fullTrackBlobKey)?.priceZAR || release.tracks[0].priceZAR)}</TextButton>
            ) : (
              <TextButton href={release.externalUrl || "/music"}>Stream Release</TextButton>
            )
          ) : null}
        </div>
      </div>
    </article>
  );
}
