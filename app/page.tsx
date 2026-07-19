import Image from "next/image";
import Link from "next/link";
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
  const selectedCatalogue = publicCatalogue
    .filter((release) => release.slug !== featuredRelease.slug)
    .slice(-3)
    .reverse();

  return (
    <>
      <section className="grain relative min-h-[calc(100svh-4.5rem)] overflow-hidden bg-deep text-offwhite">
        <Image
          src="/images/hero-portrait.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="photo-bw object-cover object-[58%_22%] opacity-55"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,11,10,0.92)_0%,rgba(11,11,10,0.7)_48%,rgba(11,11,10,0.18)_100%),linear-gradient(0deg,rgba(11,11,10,0.7)_0%,transparent_48%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 opacity-20" aria-hidden="true">
          <div className="site-shell grid h-full grid-cols-4 border-x hairline-inverse md:grid-cols-12">
            {Array.from({ length: 12 }).map((_, index) => (
              <span key={index} className={`${index > 3 ? "hidden md:block" : ""} border-r hairline-inverse last:border-r-0`} />
            ))}
          </div>
        </div>
        <div className="site-shell relative z-10 grid min-h-[calc(100svh-4.5rem)] grid-rows-[auto_1fr_auto] py-6">
          <div className="reveal flex items-start justify-between border-t hairline-inverse pt-3 text-silver">
            <p className="meta">PdotO / Official artist archive</p>
            <p className="meta text-right">Johannesburg, South Africa<br />Est. MMXII</p>
          </div>

          <div className="grid items-center gap-10 py-16 md:grid-cols-[1fr_0.46fr]">
            <div className="relative z-10">
              <p className="eyebrow reveal text-silver">The work remains</p>
              <h1 className="display-title reveal reveal-delay mt-7 max-w-[9ch]">
                Music Beyond <em className="font-normal">the Moment.</em>
              </h1>
            </div>
            <div className="relative mx-auto hidden aspect-square w-full max-w-[31rem] items-center justify-center md:flex" aria-hidden="true">
              <div className="absolute inset-0 rounded-full border hairline-inverse" />
              <div className="absolute inset-[12%] rounded-full border hairline-inverse" />
              <div className="absolute inset-x-0 top-1/2 h-px bg-offwhite/20" />
              <div className="absolute inset-y-0 left-1/2 w-px bg-offwhite/20" />
              <span className="font-serif text-[15rem] font-normal leading-none tracking-[-0.12em] text-offwhite/[0.12]">P</span>
              <span className="meta absolute bottom-[14%] left-1/2 -translate-x-1/2 whitespace-nowrap text-silver">Persistence / Purpose / Permanence</span>
            </div>
          </div>

          <div className="grid gap-8 border-b hairline-inverse pb-6 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-xl text-base leading-relaxed text-silver md:text-lg">
              South African rapper and songwriter PdotO creates records built to travel beyond seasons, trends and generations.
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-2">
              <Link href="/music" className="editorial-link">Listen</Link>
              <Link href="/music" className="editorial-link">Buy music</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="paper-texture relative editorial-section">
        <div className="site-shell relative z-10">
          <div className="grid gap-10 md:grid-cols-[0.28fr_1fr]">
            <div>
              <p className="eyebrow">Manifesto / 001</p>
            </div>
            <div>
              <blockquote className="max-w-6xl font-serif text-[clamp(3rem,6.6vw,7.2rem)] font-normal leading-[0.9] tracking-[-0.045em]">
                “A vessel for God. A communicator to the people. The decision to <em>continue</em>, no matter the circumstances.”
              </blockquote>
              <div className="mt-12 grid gap-8 border-t hairline pt-7 md:grid-cols-2">
                <p className="measure text-lg">Every record is made not only to be heard now, but to carry meaning beyond the present.</p>
                <p className="measure text-stone">The work represents tenacity, purpose and an uncompromising belief in the long road. It asks to be studied, remembered and revisited.</p>
              </div>
            </div>
          </div>
          <div className="mt-20 grid border-y hairline text-sm sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Identity", artist.legalName],
              ["Origin", artist.birthplace],
              ["Years active", artist.yearsActive],
              ["Imprint", artist.labels.current]
            ].map(([label, value]) => (
              <p key={label} className="border-b hairline px-4 py-5 last:border-b-0 sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0">
                <span className="meta mb-2 block text-stone">{label}</span>{value}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="editorial-section bg-paper">
        <div className="site-shell">
          <div className="mb-10 flex items-end justify-between gap-5 border-b hairline pb-4">
            <div>
              <p className="eyebrow">New in the archive / 002</p>
              <h2 className="section-title mt-7">The latest record.</h2>
            </div>
            <p className="meta hidden text-right text-stone sm:block">Catalogue no.<br />PDO—REC—009</p>
          </div>
          <ReleasePlate release={featured} featured />
        </div>
      </section>

      <section className="editorial-section bg-deep text-offwhite">
        <div className="site-shell">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="eyebrow text-silver">Discography / 003</p>
              <h2 className="section-title mt-7">Selected<br /><em>works.</em></h2>
            </div>
            <Link href="/music" className="editorial-link">Enter full catalogue</Link>
          </div>
          <div className="mt-16 grid border-t hairline-inverse md:grid-cols-3">
            {selectedCatalogue.map((release, index) => (
              <article key={release.slug} className="group border-b hairline-inverse py-5 md:border-b-0 md:border-r md:px-5 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
                <div className="mb-4 flex justify-between text-silver">
                  <span className="meta">{String(index + 1).padStart(2, "0")}</span>
                  <span className="meta">{release.format} / {release.year}</span>
                </div>
                <Link href={`/music/${release.slug}`} className="relative block aspect-[4/5] w-full overflow-hidden bg-charcoal">
                  <CoverArtwork release={publicRelease(release)} />
                </Link>
                <h3 className="mt-5 font-serif text-[2.6rem] leading-[0.9] tracking-[-0.035em]">{release.title}</h3>
                <div className="mt-5 flex items-center justify-between border-t hairline-inverse pt-3">
                  <p className="meta text-silver">{release.tracks.length} tracks</p>
                  <Link href={`/music/${release.slug}`} className="meta transition-colors hover:text-silver">View record →</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="editorial-section">
        <div className="site-shell grid gap-20 lg:grid-cols-[0.82fr_1.18fr]">
          <div>
            <p className="eyebrow">Appearances / 004</p>
            <h2 className="section-title mt-7">Live.</h2>
            <div className="mt-10 border-t hairline">
              {upcoming.length ? upcoming.map((event) => (
                <Link href="/live" key={`${event.date}-${event.name}`} className="archive-card grid grid-cols-[6.5rem_1fr] gap-4 border-b hairline px-3 py-5">
                  <span className="meta">{formatDate(event.date)}</span>
                  <span><strong className="font-medium">{event.name}</strong><br /><span className="text-sm text-stone">{event.city}, {event.country}</span></span>
                </Link>
              )) : <p className="py-8 text-stone">No performances announced. The work continues.</p>}
            </div>
            <Link href="/live" className="editorial-link mt-7">View all dates</Link>
          </div>
          <div>
            <p className="eyebrow">Written in time / 005</p>
            <h2 className="section-title mt-7">Journal.</h2>
            <div className="mt-10 border-t hairline">
              {journalEntries.slice(0, 3).map((entry, index) => (
                <Link href={`/journal/${entry.slug}`} key={entry.slug} className="archive-card grid gap-4 border-b hairline px-3 py-6 sm:grid-cols-[2rem_1fr_auto] sm:items-start">
                  <span className="meta text-stone">{String(index + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="font-serif text-[2rem] leading-none tracking-[-0.025em]">{entry.title}</span>
                    <span className="mt-3 block max-w-lg text-sm text-stone">{entry.excerpt}</span>
                  </span>
                  <span className="meta whitespace-nowrap">{formatDate(entry.date)}</span>
                </Link>
              ))}
            </div>
            <Link href="/journal" className="editorial-link mt-7">Read all transmissions</Link>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-soft text-offwhite">
        <div className="site-shell grid min-h-[42rem] lg:grid-cols-[0.72fr_1.28fr]">
          <div className="relative flex min-h-[22rem] items-center justify-center border-x hairline-inverse lg:min-h-full">
            <div className="absolute inset-[12%] rounded-full border hairline-inverse" />
            <div className="absolute inset-[25%] rounded-full border hairline-inverse" />
            <span className="font-serif text-[clamp(10rem,26vw,25rem)] leading-none text-offwhite/[0.08]" aria-hidden="true">O</span>
            <p className="meta absolute bottom-7 left-7 text-silver">For media / official use</p>
          </div>
          <div className="flex flex-col justify-center border-r hairline-inverse px-5 py-16 md:px-12 lg:px-16">
            <p className="eyebrow text-silver">Press room / 006</p>
            <p className="mt-10 font-serif text-[clamp(3.5rem,7vw,7rem)] leading-[0.86] tracking-[-0.045em]">
              A living body of work, <em>documented with care.</em>
            </p>
            <div className="mt-10 border-t hairline-inverse pt-6">
              <p className="meta text-silver">Latest release</p>
              <h2 className="mt-3 max-w-3xl font-serif text-3xl leading-tight">{pressReleases[0].title}</h2>
              <p className="mt-4 max-w-2xl text-silver">{pressReleases[0].summary || pressReleases[0].excerpt}</p>
              <Link href={`/press/${pressReleases[0].slug}`} className="editorial-link mt-7">Read official release</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="editorial-section" id="newsletter">
        <form action="/api/newsletter" method="post" className="site-shell grid gap-10 border-y hairline py-12 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <div>
            <p className="eyebrow">Correspondence / 007</p>
            <h2 className="section-title mt-7 max-w-[9ch]">Receive the next <em>transmission.</em></h2>
            <p className="mt-7 max-w-lg text-stone">New records, performances and writing—sent only when there is something worth keeping.</p>
          </div>
          <div>
            <label className="grid gap-3">
              <span className="meta">Email address</span>
              <input required type="email" name="email" className="min-h-14 border-b border-deep bg-transparent px-0 text-lg placeholder:text-stone/70" placeholder="you@example.com" />
            </label>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-5">
              <p className="max-w-xs text-xs leading-relaxed text-stone">By subscribing, you agree to receive occasional email from PdotO. Unsubscribe at any time.</p>
              <button className="meta inline-flex min-h-12 items-center bg-deep px-7 text-offwhite transition-colors hover:bg-charcoal" type="submit">Join the record →</button>
            </div>
          </div>
        </form>
      </section>
    </>
  );
}
