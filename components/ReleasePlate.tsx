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
    <article className={featured ? "grid gap-10 py-5 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16" : "grid gap-8 py-10 lg:grid-cols-[0.45fr_1fr]"}>
      <div>
        <Link href={`/music/${release.slug}`} className="relative block aspect-[4/5] overflow-hidden bg-charcoal">
          <CoverArtwork release={release} sizes={featured ? "(min-width: 1024px) 38vw, 100vw" : "(min-width: 1024px) 30vw, 100vw"} />
        </Link>
        <div className="mt-3 flex justify-between border-t hairline pt-3 text-stone">
          <span className="meta">Official artwork</span>
          <span className="meta">{release.year}</span>
        </div>
      </div>
      <div className="flex min-w-0 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b hairline pb-4">
          <span className="meta">{release.format} / {release.year} / {release.tracks.length} tracks</span>
          <span className="meta text-stone">{release.rightsState.replace("-", " ")}</span>
        </div>
        <div>
          <h3 className={featured ? "mt-7 max-w-[10ch] font-serif text-[clamp(4.5rem,8vw,8.5rem)] leading-[0.78] tracking-[-0.055em]" : "mt-6 font-serif text-[clamp(3.5rem,6vw,6rem)] leading-[0.84] tracking-[-0.045em]"}>
            {release.title}
          </h3>
          <p className="measure mt-7 text-base leading-relaxed text-stone">{release.description}</p>
        </div>
        <div className="mt-8 border-t hairline">
          {release.tracks.map((track, index) => (
            <div key={track.title} className="group grid grid-cols-[2rem_1fr_auto] items-center gap-3 border-b hairline py-2.5 text-sm sm:grid-cols-[2rem_1fr_auto_auto]">
              <span className="meta text-stone">{String(index + 1).padStart(2, "0")}</span>
              <span className="truncate transition-transform group-hover:translate-x-1">{track.title}</span>
              <span className="hidden text-xs text-stone sm:block">{track.duration || "—"}</span>
              {track.previewUrl ? (
                <button
                  className="meta min-h-11 px-2 transition-colors hover:text-stone"
                  onClick={() => {
                    const selected = playableTracks.find((item) => item.title === track.title);
                    if (selected) playTrack(selected, playableTracks);
                  }}
                  aria-label={`Listen to a preview of ${track.title}`}
                >
                  Play <span aria-hidden="true">→</span>
                </button>
              ) : (
                <span className="meta px-2 text-stone">Unavailable</span>
              )}
            </div>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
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
