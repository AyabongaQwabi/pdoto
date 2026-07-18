"use client";

import Link from "next/link";
import { useState } from "react";

const nav = ["Home", "Music", "Live", "Journal", "Press", "About", "Contact"];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-deep bg-offwhite/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        <Link href="/" className="font-serif text-2xl">PdotO</Link>
        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <Link key={item} href={item === "Home" ? "/" : `/${item.toLowerCase()}`} className="meta hover:text-stone">
              {item}
            </Link>
          ))}
          <Link href="/music" className="meta border border-deep px-3 py-2">Buy Music</Link>
        </nav>
        <button className="meta min-h-11 border border-deep px-3 md:hidden" onClick={() => setOpen((value) => !value)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <div className="min-h-[calc(100vh-57px)] border-t border-deep bg-deep px-6 py-10 text-offwhite md:hidden">
          <nav className="grid gap-5">
            {nav.map((item) => (
              <Link key={item} href={item === "Home" ? "/" : `/${item.toLowerCase()}`} onClick={() => setOpen(false)} className="font-serif text-4xl">
                {item}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
