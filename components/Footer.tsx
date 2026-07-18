import Link from "next/link";
import { artist } from "@/data/artist";

export function Footer() {
  return (
    <footer className="border-t border-deep bg-deep pb-28 text-offwhite">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-[2fr_1fr_1fr] md:px-8">
        <div>
          <h2 className="font-serif text-5xl">Keep going, no matter what.</h2>
        </div>
        <div className="grid gap-2 text-sm">
          {["Music", "Live", "Journal", "Press", "About", "Contact"].map((item) => (
            <Link key={item} href={`/${item.toLowerCase()}`}>{item}</Link>
          ))}
        </div>
        <div className="grid content-start gap-3 text-sm">
          <p>Booking: booking@pdoto.official</p>
          <p>Media: media@pdoto.official</p>
          <p>Label: {artist.labels.current}</p>
          <p><a href="https://www.youtube.com/playlist?list=OLAK5uy_lB91SFO2HjzXAJzTMeVojraEBvbHcpbng">YouTube playlist</a></p>
          <div className="flex flex-wrap gap-3 pt-3">
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/purchase-policy">Purchase Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
