export const metadata = { title: "Contact", description: "Contact PdotO for bookings, media, licensing and support." };

export default function ContactPage() {
  return (
    <section className="px-4 py-14 md:px-8">
      <div className="mx-auto max-w-5xl">
        <p className="meta">Bookings and enquiries</p>
        <h1 className="mt-4 font-serif text-6xl md:text-8xl">Contact</h1>
        <form action="/api/enquiries" method="post" className="mt-12 grid gap-5 border-y border-deep py-8">
          <label className="grid gap-2"><span className="meta">Enquiry type</span><select name="type" className="min-h-12 border border-deep bg-transparent px-3"><option>Performance booking</option><option>Media interview</option><option>Collaboration</option><option>Licensing</option><option>Music purchase support</option><option>General</option></select></label>
          <div className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-2"><span className="meta">Name</span><input required name="name" className="min-h-12 border border-deep bg-transparent px-3" /></label>
            <label className="grid gap-2"><span className="meta">Email</span><input required type="email" name="email" className="min-h-12 border border-deep bg-transparent px-3" /></label>
            <label className="grid gap-2"><span className="meta">Organisation</span><input name="organisation" className="min-h-12 border border-deep bg-transparent px-3" /></label>
            <label className="grid gap-2"><span className="meta">Phone</span><input name="phone" className="min-h-12 border border-deep bg-transparent px-3" /></label>
            <label className="grid gap-2"><span className="meta">Event name</span><input name="eventName" className="min-h-12 border border-deep bg-transparent px-3" /></label>
            <label className="grid gap-2"><span className="meta">Event date</span><input type="date" name="eventDate" className="min-h-12 border border-deep bg-transparent px-3" /></label>
            <label className="grid gap-2"><span className="meta">Venue</span><input name="venue" className="min-h-12 border border-deep bg-transparent px-3" /></label>
            <label className="grid gap-2"><span className="meta">City</span><input name="city" className="min-h-12 border border-deep bg-transparent px-3" /></label>
            <label className="grid gap-2"><span className="meta">Budget range</span><input name="budgetRange" className="min-h-12 border border-deep bg-transparent px-3" /></label>
            <label className="grid gap-2"><span className="meta">Performance type</span><input name="performanceType" className="min-h-12 border border-deep bg-transparent px-3" /></label>
          </div>
          <label className="grid gap-2"><span className="meta">Message</span><textarea required name="message" rows={7} className="border border-deep bg-transparent p-3" /></label>
          <button className="meta min-h-12 border border-deep bg-deep px-5 text-offwhite" type="submit">Send enquiry</button>
        </form>
      </div>
    </section>
  );
}
