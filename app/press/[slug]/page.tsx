import Image from "next/image";
import { notFound } from "next/navigation";
import { getMarkdownEntries, getMarkdownEntry } from "@/lib/markdown";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  return getMarkdownEntries("press").map((item) => ({ slug: item.slug }));
}

export default function PressReleasePage({ params }: { params: { slug: string } }) {
  const item = getMarkdownEntry("press", params.slug);
  if (!item) notFound();
  return (
    <article className="px-4 py-14 md:px-8">
      <div className="mx-auto max-w-4xl">
        <p className="meta">Official press release / {formatDate(item.date)}</p>
        <h1 className="mt-5 font-serif text-6xl md:text-8xl">{item.title}</h1>
        <p className="measure mt-6 text-xl text-stone">{item.summary || item.excerpt}</p>
        <Image src={item.coverImage} alt="" width={1200} height={800} className="photo-bw mt-10 aspect-[3/2] w-full object-cover" />
        <div className="markdown-body measure mt-10" dangerouslySetInnerHTML={{ __html: item.bodyHtml }} />
        {item.sources?.length ? (
          <div className="mt-10 border-t border-deep pt-5">
            <p className="meta">Sources</p>
            <div className="mt-3 grid gap-2 text-sm text-stone">
              {item.sources.map((source) => <a key={source} href={source}>{source}</a>)}
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}
