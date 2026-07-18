import Image from "next/image";
import Link from "next/link";
import { epkContents, coverage } from "@/data/press";
import { getMarkdownEntries } from "@/lib/markdown";
import { formatDate } from "@/lib/format";

export const metadata = { title: "Press", description: "Official PdotO press releases, coverage and electronic press kit." };

export default function PressPage() {
  const pressReleases = getMarkdownEntries("press");
  return (
    <section className="px-4 py-14 md:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="meta">Media</p>
        <h1 className="mt-4 font-serif text-6xl md:text-8xl">Press</h1>
        <div className="mt-12 grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="font-serif text-5xl">Official Press Releases</h2>
            {pressReleases.map((item) => (
              <Link key={item.slug} href={`/press/${item.slug}`} className="mt-6 grid gap-5 border-t border-deep pt-5 md:grid-cols-[220px_1fr]">
                <Image src={item.coverImage} alt="" width={500} height={500} className="photo-bw aspect-square object-cover" />
                <div><p className="meta">{formatDate(item.date)}</p><h3 className="mt-3 font-serif text-4xl">{item.title}</h3><p className="mt-3 text-stone">{item.summary || item.excerpt}</p></div>
              </Link>
            ))}
          </div>
          <aside className="border-y border-deep py-6">
            <h2 className="font-serif text-4xl">Electronic Press Kit</h2>
            <Image src="/images/epk-spread.png" alt="" width={900} height={506} className="photo-bw mt-5 aspect-video w-full object-cover" />
            <ul className="mt-5 grid gap-2 text-sm">
              {epkContents.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <a href="/files/epk.pdf" className="meta mt-6 inline-flex min-h-11 border border-deep px-4 py-3">Download EPK</a>
          </aside>
        </div>
        <div className="mt-16">
          <h2 className="font-serif text-5xl">Coverage</h2>
          {coverage.map((item) => (
            <a key={item.title} href={item.link} className="block border-t border-deep py-5">
              <p className="meta">{item.publication} / {formatDate(item.date)}</p>
              <h3 className="mt-2 font-serif text-3xl">{item.title}</h3>
              <p className="mt-2 text-stone">{item.excerpt}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
