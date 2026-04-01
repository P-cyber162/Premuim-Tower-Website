import { STATS } from "@/lib/constants";

export default function StatsStrip() {
  return (
    <section className="bg-dark-2 py-16 border-y border-gold/10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {STATS.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-cormorant text-4xl text-gold">{stat.number}</p>
            <p className="text-cream/60 text-sm mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
