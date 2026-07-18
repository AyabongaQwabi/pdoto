import Image from "next/image";
import Link from "next/link";
import { TextButton } from "@/components/Buttons";
import { CoverArtwork } from "@/components/CoverArtwork";
import { ReleasePlate } from "@/components/ReleasePlate";
import { artist } from "@/data/artist";
import { featuredRelease, publicCatalogue, publicRelease } from "@/data/catalog";
import { events } from "@/data/events";
import { formatDate } from "@/lib/format";
import { getMarkdownEntries } from "@/lib/markdown";

export default function HomePage() {
  const featured = publicRelease(featuredRelease);
  const upcoming = events.filter((event) => new Date(event.date) >= new Date()).slice(0, 3);
  const journalEntries = getMarkdownEntries("journal");
  const pressReleases = getMarkdownEntries("press");

  return (
    <>
      <section className="grain relative min-h-[calc(100vh-57px)] overflow-hidden bg-deep text-offwhite">
        <Image src="/images/hero-portrait.jpg" alt="PdotO portrait" fill priority className="photo-bw object-cover object-[50%_22%] opacity-75" sizes="100vw" />
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-57px)] max-w-7xl flex-col justify-end px-4 pb-16 md:px-8">
          <p className="meta mt-6 text-silver">Featured release / Take it As You May / 2026</p>
          <h1 className="mt-4 max-w-4xl font-serif text-6xl leading-none md:text-8xl">Music Beyond the Moment.</h1>
          <p className="mt-5 max-w-xl text-lg text-offwhite">South African rapper and songwriter PdotO creates music built to travel beyond seasons, trends and generations.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <TextButton href="/music">Listen</TextButton>
            <TextButton href="/music">Buy Music</TextButton>
          </div>
        </div>
      </section>

      <section className="paper-texture relative px-4 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="meta mb-6">Manifesto</p>
          <blockquote className="max-w-5xl font-serif text-4xl leading-tight md:text-6xl">
            "PdotO is a vessel for God and a communicator to the people. His work represents tenacity, purpose and the decision to continue, no matter the circumstances."
          </blockquote>
          <p className="measure mt-8 text-stone">Every record is created not only to be consumed in the present, but to live beyond it.</p>
          <div className="mt-10 grid gap-4 border-y border-deep py-5 text-sm md:grid-cols-4">
            <p><span className="meta block text-stone">Born</span>{artist.legalName}</p>
            <p><span className="meta block text-stone">From</span>{artist.birthplace}</p>
            <p><span className="meta block text-stone">Years Active</span>{artist.yearsActive}</p>
            <p><span className="meta block text-stone">Current Label</span>{artist.labels.current}</p>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="meta mb-5">Featured Release</p>
          <ReleasePlate release={featured} featured />
        </div>
      </section>

      <section className="bg-deep px-4 py-16 text-offwhite md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-end justify-between gap-5">
            <h2 className="font-serif text-5xl">Selected Catalogue</h2>
            <Link href="/music" className="meta">View all</Link>
          </div>
          <div className="grid gap-7 md:grid-cols-3">
            {publicCatalogue.slice(0, 3).map((release) => (
              <article key={release.slug} className="border-t border-offwhite pt-4">
                <div className="relative aspect-[4/5] w-full border border-offwhite">
                  <CoverArtwork release={publicRelease(release)} />
                </div>
                <h3 className="mt-4 font-serif text-3xl">{release.title}</h3>
                <p className="meta mt-2 text-silver">{release.format} / {release.year} / {release.tracks.length} track(s)</p>
                <Link href={`/music/${release.slug}`} className="meta mt-4 inline-block">Listen / View</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-5xl">Live</h2>
            <div className="mt-8 border-t border-deep">
              {upcoming.length ? upcoming.map((event) => (
                <Link href="/live" key={`${event.date}-${event.name}`} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-deep py-4">
                  <span className="meta">{formatDate(event.date)}</span>
                  <span><strong>{event.name}</strong><br /><span className="text-stone">{event.city}, {event.country}</span></span>
                </Link>
              )) : <p className="border-t border-deep py-8">No shows announced. The work continues.</p>}
            </div>
          </div>
          <div>
            <h2 className="font-serif text-5xl">Journal</h2>
            <div className="mt-8 border-t border-deep">
              {journalEntries.slice(0, 3).map((entry) => (
                <Link href={`/journal/${entry.slug}`} key={entry.slug} className="block border-b border-deep py-4">
                  <span className="meta">{formatDate(entry.date)}</span>
                  <h3 className="mt-2 font-serif text-3xl">{entry.title}</h3>
                  <p className="mt-2 text-stone">{entry.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid bg-soft text-offwhite md:grid-cols-2">
        <div className="relative min-h-[420px]">
          <Image src="/images/press-portrait.jpg" alt="PdotO press portrait" fill className="photo-bw object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
        </div>
        <div className="px-4 py-16 md:px-12">
          <p className="meta">Press Preview</p>
          <h2 className="mt-5 font-serif text-5xl">{pressReleases[0].title}</h2>
          <p className="mt-5 text-silver">{pressReleases[0].summary || pressReleases[0].excerpt}</p>
          <div className="mt-8"><TextButton href={`/press/${pressReleases[0].slug}`}>Read Release</TextButton></div>
        </div>
      </section>

      <section className="px-4 py-16 md:px-8" id="newsletter">
        <form action="/api/newsletter" method="post" className="mx-auto grid max-w-7xl gap-6 border-y border-deep py-10 md:grid-cols-[1fr_1.2fr_auto] md:items-end">
          <div>
            <p className="meta">Newsletter</p>
            <h2 className="mt-3 font-serif text-5xl">Receive the Next Transmission.</h2>
          </div>
          <label className="grid gap-2">
            <span className="meta">Email</span>
            <input required type="email" name="email" className="min-h-12 border border-deep bg-transparent px-3" placeholder="you@example.com" />
          </label>
          <button className="meta min-h-12 border border-deep bg-deep px-5 text-offwhite" type="submit">Subscribe</button>
        </form>
      </section>
    </>
  );
}
