import { TESTIMONIALS } from "@/lib/constants";

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-cormorant text-4xl text-cream text-center mb-12">
          What Our <span className="text-gold">Residents</span> Say
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="border border-gold/10 p-6 bg-dark-2">
              <p className="text-cream/70 text-sm mb-6 italic">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium"
                  style={{ background: t.avatarColor, color: "var(--gold)" }}
                >
                  {t.initial}
                </div>
                <div>
                  <p className="text-cream text-sm">{t.name}</p>
                  <p className="text-cream/40 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
