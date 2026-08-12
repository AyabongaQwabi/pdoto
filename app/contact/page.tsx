import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact — Bookings & Media Enquiries",
  description: "Contact PdotO for performance bookings, media interviews, collaborations, licensing and music purchase support.",
  alternates: { canonical: absoluteUrl("/contact") }
};

export default function ContactPage() {
  return (
    <section className="editorial-section">
      <div className="site-shell">
        <div className="grid gap-10 border-b hairline pb-10 lg:grid-cols-[1fr_0.55fr] lg:items-end">
          <div>
            <p className="eyebrow">Bookings / media / enquiries</p>
            <h1 className="display-title mt-8">Contact.</h1>
          </div>
          <p className="max-w-md text-stone">Tell the team what you need and include as much context as possible. We will direct your message to the right person.</p>
        </div>
        <form action="/api/enquiries" method="post" className="mt-16 grid gap-7 border-y hairline py-10">
          <label className="grid gap-2"><span className="meta">What can we help with?</span><select name="type" className="min-h-12 border-b border-deep bg-transparent px-0"><option>Performance booking</option><option>Media interview</option><option>Collaboration</option><option>Licensing</option><option>Music purchase support</option><option>General</option></select></label>
          <div className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-2"><span className="meta">Your name</span><input required name="name" autoComplete="name" className="min-h-12 border-b border-deep bg-transparent px-0" /></label>
            <label className="grid gap-2"><span className="meta">Email address</span><input required type="email" name="email" autoComplete="email" className="min-h-12 border-b border-deep bg-transparent px-0" /></label>
            <label className="grid gap-2"><span className="meta">Organisation</span><input name="organisation" autoComplete="organization" className="min-h-12 border-b border-deep bg-transparent px-0" /></label>
            <label className="grid gap-2"><span className="meta">Phone number</span><input name="phone" type="tel" autoComplete="tel" className="min-h-12 border-b border-deep bg-transparent px-0" /></label>
            <label className="grid gap-2"><span className="meta">Event name</span><input name="eventName" className="min-h-12 border-b border-deep bg-transparent px-0" /></label>
            <label className="grid gap-2"><span className="meta">Event date</span><input type="date" name="eventDate" className="min-h-12 border-b border-deep bg-transparent px-0" /></label>
            <label className="grid gap-2"><span className="meta">Venue</span><input name="venue" className="min-h-12 border-b border-deep bg-transparent px-0" /></label>
            <label className="grid gap-2"><span className="meta">City</span><input name="city" autoComplete="address-level2" className="min-h-12 border-b border-deep bg-transparent px-0" /></label>
            <label className="grid gap-2"><span className="meta">Budget range</span><input name="budgetRange" className="min-h-12 border-b border-deep bg-transparent px-0" /></label>
            <label className="grid gap-2"><span className="meta">Performance type</span><input name="performanceType" className="min-h-12 border-b border-deep bg-transparent px-0" /></label>
          </div>
          <label className="grid gap-2"><span className="meta">Tell us about your enquiry</span><textarea required name="message" rows={7} className="border border-deep bg-transparent p-4" /></label>
          <div className="flex justify-end">
            <button className="meta min-h-12 bg-deep px-7 text-offwhite transition-colors hover:bg-charcoal" type="submit">Send enquiry →</button>
          </div>
        </form>
      </div>
    </section>
  );
}
