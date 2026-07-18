import Image from "next/image";
import { TextButton } from "@/components/Buttons";
import { artist } from "@/data/artist";
import { visibleCatalogue } from "@/data/catalog";

export const metadata = { title: "About", description: "About South African hip hop artist PdotO." };

export default function AboutPage() {
  return (
    <section className="px-4 py-14 md:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="meta">Biography</p>
        <h1 className="mt-4 max-w-5xl font-serif text-6xl leading-none md:text-8xl">{artist.stageName}: South African hip hop artist and songwriter.</h1>
        <div className="mt-12 grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <Image src="/images/gallery-portrait.jpg" alt="PdotO portrait" width={900} height={1200} className="photo-bw w-full border border-deep object-cover" />
          <div className="grid content-start gap-8">
            <p className="measure text-xl leading-8">{artist.legalName}, known professionally as {artist.stageName}, is a South African rapper and songwriter from {artist.birthplace}. His official archive presents the music as a long-form body of work: hip hop, testimony, collaboration and perseverance.</p>
            <div className="grid gap-3 border-y border-deep py-5 text-sm md:grid-cols-2">
              <p><span className="meta block text-stone">Born</span>{artist.born}</p>
              <p><span className="meta block text-stone">Origin</span>{artist.origin}</p>
              <p><span className="meta block text-stone">Years Active</span>{artist.yearsActive}</p>
              <p><span className="meta block text-stone">Current Label</span>{artist.labels.current}</p>
              <p><span className="meta block text-stone">Former Labels</span>{artist.labels.former.join(" / ")}</p>
              <p><span className="meta block text-stone">Genre</span>{artist.genres.join(", ")}</p>
            </div>
            <p className="measure text-stone">The broader story includes collaborations with artists such as {artist.collaborators.join(", ")}, a theatre role in Freedom the Musical, television appearances and multiple South African Hip Hop Awards nominations.</p>
            <blockquote className="border-y border-deep py-6 font-serif text-4xl">"Keep going, no matter what."</blockquote>
            <div>
              <h2 className="font-serif text-4xl">Career Notes</h2>
              <div className="mt-4 border-t border-deep">
                {artist.careerNotes.map((note) => (
                  <p key={note} className="border-b border-deep py-3">{note}</p>
                ))}
              </div>
            </div>
            <div>
              <h2 className="font-serif text-4xl">Studio Albums</h2>
              <div className="mt-4 border-t border-deep">
                {artist.studioAlbums.map(([title, year]) => (
                  <p key={title} className="border-b border-deep py-3">{title} / {year}</p>
                ))}
              </div>
            </div>
            <div>
              <h2 className="font-serif text-4xl">Collaboration Albums</h2>
              <div className="mt-4 border-t border-deep">
                {artist.collaborationAlbums.map(([title, partner, year]) => (
                  <p key={title} className="border-b border-deep py-3">{title} / {partner} / {year}</p>
                ))}
              </div>
            </div>
            <div>
              <h2 className="font-serif text-4xl">Selected Archive Entries</h2>
              <div className="mt-4 border-t border-deep">
                {visibleCatalogue.slice(0, 8).map((release) => (
                  <p key={release.slug} className="border-b border-deep py-3">{release.title} / {release.year}</p>
                ))}
              </div>
            </div>
            <div><TextButton href="/press">Download Press Kit</TextButton></div>
          </div>
        </div>
      </div>
    </section>
  );
}
