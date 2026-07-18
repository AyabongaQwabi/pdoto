import Image from "next/image";
import { notFound } from "next/navigation";
import { getMarkdownEntries, getMarkdownEntry } from "@/lib/markdown";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  return getMarkdownEntries("journal").map((entry) => ({ slug: entry.slug }));
}

export default function JournalEntryPage({ params }: { params: { slug: string } }) {
  const entry = getMarkdownEntry("journal", params.slug);
  if (!entry) notFound();
  return (
    <article className="px-4 py-14 md:px-8">
      <div className="mx-auto max-w-4xl">
        <p className="meta">{entry.category} / {formatDate(entry.date)} / 4 min read</p>
        <h1 className="mt-5 font-serif text-6xl md:text-8xl">{entry.title}</h1>
        <Image src={entry.coverImage} alt="" width={1200} height={800} className="photo-bw mt-10 aspect-[3/2] w-full object-cover" />
        <div className="markdown-body measure mt-10" dangerouslySetInnerHTML={{ __html: entry.bodyHtml }} />
        {entry.sources?.length ? (
          <div className="mt-10 border-t border-deep pt-5">
            <p className="meta">Sources</p>
            <div className="mt-3 grid gap-2 text-sm text-stone">
              {entry.sources.map((source) => <a key={source} href={source}>{source}</a>)}
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}
