import Link from "next/link";

export default function CtaBanner() {
  return (
    <section className="py-20 bg-dark-2 border-t border-gold/10">
      <div className="max-w-3xl mx-auto text-center px-6">
        <h2 className="font-cormorant text-4xl text-cream mb-4">
          Ready to <span className="text-gold">Move In</span>?
        </h2>
        <p className="text-cream/60 mb-8">
          Secure your room at Premium Tower Palace today. Limited spaces available for the 2026/27 academic year.
        </p>
        <Link
          href="/rooms"
          className="inline-flex px-8 py-3 bg-gold text-dark font-medium hover:bg-gold-light transition-all"
        >
          View Rooms & Book
        </Link>
      </div>
    </section>
  );
}
