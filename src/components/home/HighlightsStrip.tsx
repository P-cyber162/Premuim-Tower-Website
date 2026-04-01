import { HIGHLIGHTS } from "@/lib/constants";

export default function HighlightsStrip() {
  return (
    <section className="bg-dark-2 border-y border-gold/10 py-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
        {HIGHLIGHTS.map((item) => (
          <div key={item.label} className="text-center">
            <p className="text-gold text-lg font-medium">{item.label}</p>
            <p className="text-cream/50 text-sm">{item.sublabel}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
