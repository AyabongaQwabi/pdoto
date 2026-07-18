export default function TermsPage() {
  return <Policy title="Terms" />;
}

function Policy({ title }: { title: string }) {
  return <section className="px-4 py-20 md:px-8"><div className="mx-auto max-w-3xl"><p className="meta">Website terms</p><h1 className="mt-4 font-serif text-6xl">{title}</h1><p className="measure mt-6 text-stone">Final legal copy will be added before public launch.</p></div></section>;
}
