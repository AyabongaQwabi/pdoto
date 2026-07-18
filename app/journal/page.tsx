import Image from "next/image";
import Link from "next/link";
import { getMarkdownEntries } from "@/lib/markdown";
import { formatDate } from "@/lib/format";

export const metadata = { title: "Journal", description: "PdotO transmissions, artist notes and reflections." };

export default function JournalPage() {
  const journalEntries = getMarkdownEntries("journal");
  return (
    <section className="px-4 py-14 md:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="meta">Artist Notes</p>
        <h1 className="mt-4 font-serif text-6xl md:text-8xl">Journal</h1>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {journalEntries.map((entry) => (
            <Link key={entry.slug} href={`/journal/${entry.slug}`} className="border-t border-deep pt-4">
              <Image src={entry.coverImage} alt="" width={700} height={500} className="photo-bw aspect-[5/4] w-full object-cover" />
              <p className="meta mt-4">{formatDate(entry.date)}</p>
              <h2 className="mt-3 font-serif text-4xl">{entry.title}</h2>
              <p className="mt-3 text-stone">{entry.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
