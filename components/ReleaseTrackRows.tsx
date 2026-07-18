"use client";

import { type Release } from "@/data/catalog";
import { zar } from "@/lib/format";
import { usePlayer } from "./Player";

export function ReleaseTrackRows({ release, purchasable }: { release: Release; purchasable: boolean }) {
  const { playTrack } = usePlayer();
  const playableTracks = release.tracks
    .filter((track) => track.previewUrl)
    .map((track) => ({
      title: track.title,
      releaseTitle: release.title,
      releaseSlug: release.slug,
      url: track.previewUrl as string,
      priceZAR: track.priceZAR
    }));

  return (
    <div className="mt-10 border-y border-deep">
      {release.tracks.map((track, index) => {
        const playableTrack = playableTracks.find((item) => item.title === track.title);
        return (
          <div key={track.title} className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-3 border-b border-stone/50 py-4 last:border-b-0">
            <span className="meta">{String(index + 1).padStart(2, "0")}</span>
            <span>{track.title}</span>
            <span className="text-stone">{track.duration || ""}</span>
            {playableTrack ? (
              <button className="meta min-h-11 border border-deep px-3" onClick={() => playTrack(playableTrack, playableTracks)}>
                Listen
              </button>
            ) : (
              <span className="meta text-stone">{purchasable ? zar(track.priceZAR) : ""}</span>
            )}
          </div>
        );
      })}
    </div>
  );
}
