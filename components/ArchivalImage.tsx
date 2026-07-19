"use client";

import Image from "next/image";
import { useState } from "react";

type ArchivalImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  label?: string;
};

export function ArchivalImage({
  src,
  alt,
  width,
  height,
  className = "",
  label = "Image held in the archive"
}: ArchivalImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`relative flex overflow-hidden bg-charcoal text-offwhite ${className}`} role="img" aria-label={alt || label}>
        <span className="absolute -right-[8%] top-1/2 -translate-y-1/2 font-serif text-[12rem] leading-none text-offwhite/[0.06]" aria-hidden="true">P</span>
        <span className="meta relative m-auto max-w-[16rem] px-6 text-center text-silver">{label}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
