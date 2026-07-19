import { events } from "@/data/events";
import { eventToICS } from "@/lib/ics";
import { formatDate } from "@/lib/format";

export const metadata = { title: "Live", description: "PdotO performances and live dates." };

export default function LivePage() {
  const now = new Date();
  const upcoming = events.filter((event) => new Date(event.date) >= now);
  const previous = events.filter((event) => new Date(event.date) < now);

  return (
    <section className="editorial-section">
      <div className="site-shell">
        <div className="grid gap-10 border-b hairline pb-10 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="eyebrow">Performances / on the road</p>
            <h1 className="display-title mt-8">Live.</h1>
          </div>
          <p className="meta text-stone">Past / present / forthcoming</p>
        </div>
        <div className="mt-14 border-t hairline">
          {upcoming.length ? upcoming.map((event) => (
            <article key={`${event.date}-${event.name}`} className="archive-card grid gap-5 border-b hairline px-3 py-7 md:grid-cols-[10rem_1fr_auto] md:items-center">
              <div><p className="meta">{formatDate(event.date)}</p></div>
              <div><h2 className="font-serif text-4xl leading-none tracking-[-0.025em]">{event.name}</h2><p className="mt-2 text-stone">{event.venue}, {event.city}, {event.country} / {event.time}</p></div>
              <a className="meta inline-flex min-h-11 items-center px-4 py-3" download={`${event.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.ics`} href={`data:text/calendar;charset=utf-8,${encodeURIComponent(eventToICS(event))}`}>Add to calendar →</a>
            </article>
          )) : <p className="py-16 font-serif text-4xl text-stone">No shows announced. The work continues.</p>}
        </div>
        <details className="mt-16 border-y hairline py-6">
          <summary className="font-serif text-4xl tracking-[-0.025em]">Previous events <span className="meta ml-3 text-stone">Open archive</span></summary>
          <div className="mt-5 grid gap-3">
            {previous.map((event) => <p key={`${event.date}-${event.name}`} className="border-t hairline pt-3">{formatDate(event.date)} / {event.name} / {event.city}</p>)}
          </div>
        </details>
      </div>
    </section>
  );
}
