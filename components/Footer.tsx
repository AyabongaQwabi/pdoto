import Link from "next/link";
import { artist } from "@/data/artist";

export function Footer() {
  const navigation = ["Music", "Live", "Journal", "Press", "About", "Contact"];

  return (
    <footer className="grain relative overflow-hidden bg-deep pb-28 text-offwhite">
      <div className="site-shell relative z-10 py-14 md:py-20">
        <div className="grid gap-14 border-t hairline-inverse pt-5 lg:grid-cols-[1.4fr_0.6fr_0.7fr]">
          <div>
            <p className="eyebrow text-silver">A note for the road</p>
            <h2 className="mt-8 max-w-[10ch] font-serif text-[clamp(4rem,8vw,8rem)] leading-[0.82] tracking-[-0.05em]">
              Keep going, <em>no matter what.</em>
            </h2>
          </div>
          <nav aria-label="Footer navigation" className="grid content-start">
            <p className="meta mb-5 text-silver">Index</p>
            {navigation.map((item, index) => (
              <Link key={item} href={`/${item.toLowerCase()}`} className="group flex items-center justify-between border-b hairline-inverse py-3 text-sm transition-colors hover:text-silver">
                <span>{item}</span>
                <span className="meta text-silver">{String(index + 1).padStart(2, "0")}</span>
              </Link>
            ))}
          </nav>
          <div className="grid content-start gap-7 text-sm">
            <div>
              <p className="meta mb-4 text-silver">Correspondence</p>
              <p>Booking<br /><a className="text-silver hover:text-offwhite" href="mailto:booking@pdoto.official">booking@pdoto.official</a></p>
              <p className="mt-3">Media<br /><a className="text-silver hover:text-offwhite" href="mailto:media@pdoto.official">media@pdoto.official</a></p>
            </div>
            <div>
              <p className="meta mb-3 text-silver">Imprint</p>
              <p>{artist.labels.current}</p>
            </div>
          </div>
        </div>
        <div className="mt-20 flex flex-col gap-5 border-t hairline-inverse pt-5 text-[0.64rem] uppercase tracking-[0.14em] text-silver md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} PdotO. The official record.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/purchase-policy">Purchase Policy</Link>
          </div>
        </div>
        <p className="-mb-[5vw] mt-10 select-none text-center font-serif text-[clamp(8rem,27vw,26rem)] leading-[0.72] tracking-[-0.08em] text-offwhite/[0.05]" aria-hidden="true">
          PdotO
        </p>
      </div>
    </footer>
  );
}
