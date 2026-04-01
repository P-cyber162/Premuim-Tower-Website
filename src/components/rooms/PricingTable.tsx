import { ROOM_TYPES } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";

export default function PricingTable() {
  const categories = [...new Set(ROOM_TYPES.map((r) => r.category))];

  return (
    <div className="space-y-12">
      {categories.map((category) => (
        <div key={category}>
          <h3 className="font-cormorant text-2xl text-gold mb-4">{category}</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gold/10 text-cream/50">
                  <th className="text-left py-3 pr-4">Room Type</th>
                  <th className="text-left py-3 pr-4">AC</th>
                  <th className="text-left py-3 pr-4">Price/Person</th>
                  <th className="text-left py-3 pr-4">Features</th>
                  <th className="text-left py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {ROOM_TYPES.filter((r) => r.category === category).map((room) => (
                  <tr key={room.id} className="border-b border-gold/5 text-cream/70">
                    <td className="py-3 pr-4">{room.name}</td>
                    <td className="py-3 pr-4">{room.ac ? "Yes" : "No"}</td>
                    <td className="py-3 pr-4 text-gold">{formatCurrency(room.price)}</td>
                    <td className="py-3 pr-4">{room.features.join(", ")}</td>
                    <td className="py-3">
                      <span
                        className={`text-xs px-2 py-0.5 ${
                          room.badge === "limited"
                            ? "bg-gold/20 text-gold"
                            : "bg-cream/10 text-cream/60"
                        }`}
                      >
                        {room.badge === "limited" ? "Limited" : "Available"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}
