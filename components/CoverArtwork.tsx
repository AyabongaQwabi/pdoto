"use client";

import Image from "next/image";
import { useState } from "react";
import type { Release } from "@/data/catalog";

export function CoverArtwork({
  release,
  sizes,
}: {
  release: Release;
  sizes?: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  if (release.coverArt && !imageFailed) {
    return (
      <Image
        src={release.coverArt}
        alt={`${release.title} artwork`}
        fill
        className="photo-bw object-cover transition duration-700 hover:scale-[1.015]"
        sizes={sizes || "(min-width: 768px) 33vw, 100vw"}
        onError={() => setImageFailed(true)}
      />
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-charcoal p-5 text-offwhite">
      <div className="absolute -right-[12%] top-[8%] font-serif text-[clamp(10rem,28vw,24rem)] leading-none text-offwhite/[0.06]" aria-hidden="true">
        {release.title.charAt(0)}
      </div>
      <div className="meta relative flex justify-between border-b hairline-inverse pb-3 text-silver">
        <span>PdotO</span>
        <span>{release.year}</span>
      </div>
      <div className="relative">
        <p className="meta text-silver">{release.format} / official archive</p>
        <h3 className="mt-3 max-w-[12ch] font-serif text-4xl leading-[0.9] tracking-[-0.04em] md:text-5xl">{release.title}</h3>
      </div>
    </div>
  );
}
