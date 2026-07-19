"use client";

import Link from "next/link";
import { useState } from "react";

const nav = ["Home", "Music", "Live", "Journal", "Press", "About", "Contact"];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b hairline bg-offwhite/95 backdrop-blur-md">
      <div className="site-shell flex h-[4.5rem] items-center justify-between">
        <Link href="/" className="group flex items-baseline gap-3" aria-label="PdotO home">
          <span className="font-serif text-[2rem] leading-none tracking-[-0.06em]">PdotO</span>
          <span className="hidden text-[0.52rem] font-semibold uppercase tracking-[0.2em] text-stone transition-colors group-hover:text-deep sm:inline">
            Official archive
          </span>
        </Link>
        <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex">
          {nav.map((item, index) => (
            <Link
              key={item}
              href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              className="group flex items-center gap-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.16em] transition-colors hover:text-stone"
            >
              <span className="text-[0.5rem] text-stone">{String(index + 1).padStart(2, "0")}</span>
              {item}
            </Link>
          ))}
          <Link href="/music" className="meta ml-2 inline-flex min-h-11 items-center bg-deep px-5 text-offwhite transition-colors hover:bg-charcoal">
            Buy music
          </Link>
        </nav>
        <button
          className="meta inline-flex min-h-11 items-center gap-3 border-l hairline pl-4 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          <span className="relative h-2.5 w-5" aria-hidden="true">
            <span className={`absolute left-0 top-0 h-px w-5 bg-current transition-transform ${open ? "translate-y-[5px] rotate-45" : ""}`} />
            <span className={`absolute bottom-0 left-0 h-px w-5 bg-current transition-transform ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
          </span>
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <div id="mobile-navigation" className="absolute inset-x-0 top-full min-h-[calc(100vh-4.5rem)] bg-deep text-offwhite lg:hidden">
          <nav aria-label="Mobile navigation" className="site-shell grid py-8">
            {nav.map((item, index) => (
              <Link
                key={item}
                href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="group grid grid-cols-[2.5rem_1fr_auto] items-center border-b hairline-inverse py-2"
              >
                <span className="meta text-silver">{String(index + 1).padStart(2, "0")}</span>
                <span className="font-serif text-[clamp(2.5rem,10vw,5rem)] leading-none tracking-[-0.04em]">{item}</span>
                <span className="text-xl transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </Link>
            ))}
            <Link href="/music" onClick={() => setOpen(false)} className="meta mt-8 inline-flex min-h-12 items-center justify-center bg-offwhite px-5 text-deep">
              Enter the music store
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
