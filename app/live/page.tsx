import { events } from "@/data/events";
import { eventToICS } from "@/lib/ics";
import { formatDate } from "@/lib/format";

export const metadata = { title: "Live", description: "PdotO performances and live dates." };

export default function LivePage() {
  const now = new Date();
  const upcoming = events.filter((event) => new Date(event.date) >= now);
  const previous = events.filter((event) => new Date(event.date) < now);

  return (
    <section className="px-4 py-14 md:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="meta">Performances</p>
        <h1 className="mt-4 font-serif text-6xl md:text-8xl">Live</h1>
        <div className="mt-12 border-t border-deep">
          {upcoming.length ? upcoming.map((event) => (
            <article key={`${event.date}-${event.name}`} className="grid gap-5 border-b border-deep py-6 md:grid-cols-[10rem_1fr_auto]">
              <div><p className="meta">{formatDate(event.date)}</p></div>
              <div><h2 className="font-serif text-3xl">{event.name}</h2><p className="text-stone">{event.venue}, {event.city}, {event.country} / {event.time}</p></div>
              <a className="meta min-h-11 border border-deep px-4 py-3" download={`${event.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.ics`} href={`data:text/calendar;charset=utf-8,${encodeURIComponent(eventToICS(event))}`}>Add to calendar</a>
            </article>
          )) : <p className="py-10">No shows announced. The work continues.</p>}
        </div>
        <details className="mt-12 border-y border-deep py-5">
          <summary className="cursor-pointer font-serif text-3xl">Previous events</summary>
          <div className="mt-5 grid gap-3">
            {previous.map((event) => <p key={`${event.date}-${event.name}`} className="border-t border-stone/50 pt-3">{formatDate(event.date)} / {event.name} / {event.city}</p>)}
          </div>
        </details>
      </div>
    </section>
  );
}
