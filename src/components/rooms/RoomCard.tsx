import { formatCurrency } from "@/lib/utils";

interface RoomCardProps {
  name: string;
  category: string;
  price: number;
  occupancy: number;
  ac: boolean;
  badge: string;
  features: readonly string[];
}

export default function RoomCard({
  name,
  category,
  price,
  occupancy,
  ac,
  badge,
  features,
}: RoomCardProps) {
  return (
    <div className="border border-gold/10 bg-dark-2 p-6 hover:border-gold/30 transition-all">
      <div className="flex items-center justify-between mb-3">
        <span className="text-cream/40 text-xs uppercase tracking-wider">{category}</span>
        <span
          className={`text-xs px-2 py-0.5 ${
            badge === "limited"
              ? "bg-gold/20 text-gold"
              : "bg-cream/10 text-cream/60"
          }`}
        >
          {badge === "limited" ? "Limited" : "Available"}
        </span>
      </div>
      <h3 className="font-cormorant text-xl text-cream mb-1">{name}</h3>
      <p className="text-gold text-lg font-medium mb-3">
        {formatCurrency(price)}
        <span className="text-cream/40 text-sm"> /person/year</span>
      </p>
      <p className="text-cream/50 text-sm mb-3">
        {occupancy}-person occupancy {ac && "· AC"}
      </p>
      <div className="flex flex-wrap gap-2">
        {features.map((f) => (
          <span key={f} className="text-xs text-cream/50 border border-gold/10 px-2 py-1">
            {f}
          </span>
        ))}
      </div>
    </div>
  );
}
