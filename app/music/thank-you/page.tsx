export default function ThankYouPage({ searchParams }: { searchParams: { checkoutId?: string } }) {
  return (
    <section className="px-4 py-20 md:px-8">
      <div className="mx-auto max-w-4xl">
        <p className="meta">Order confirmation</p>
        <h1 className="mt-4 font-serif text-6xl">Thank you.</h1>
        <p className="measure mt-5 text-stone">Once Yoco confirms payment, this page can retrieve order status and your download links. Please also check your email.</p>
        <pre className="mt-8 overflow-auto border border-deep p-4 text-sm">Checkout ID: {searchParams.checkoutId || "pending"}</pre>
      </div>
    </section>
  );
}
