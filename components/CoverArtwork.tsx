import Image from "next/image";
import type { Release } from "@/data/catalog";

export function CoverArtwork({
  release,
  sizes,
}: {
  release: Release;
  sizes?: string;
}) {
  console.log(release.coverArt, release.title);
  if (release.coverArt) {
    return (
      <Image
        src={release.coverArt}
        alt={`${release.title} artwork`}
        fill
        className="photo-bw object-cover"
        sizes={sizes || "(min-width: 768px) 33vw, 100vw"}
      />
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-end bg-charcoal p-5 text-offwhite">
      <h3 className="mt-4 font-serif text-4xl leading-none">{release.title}</h3>
      <p className="meta mt-4 text-silver">
        {release.year} / {release.format}
      </p>
    </div>
  );
}
