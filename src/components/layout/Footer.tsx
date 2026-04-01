import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-dark-2 border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div>
            <h3 className="font-cormorant text-2xl text-gold mb-2">Premium Tower Palace</h3>
            <p className="text-cream/50 text-sm">Comfort · Class · Convenience</p>
          </div>

          <div className="flex gap-12">
            <div>
              <h4 className="text-cream/80 text-sm font-medium mb-3">Quick Links</h4>
              <ul className="space-y-2">
                {["Rooms", "Availability", "About", "Contact"].map((item) => (
                  <li key={item}>
                    <Link
                      href={`/${item.toLowerCase()}`}
                      className="text-cream/50 text-sm hover:text-gold transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gold/10 text-center">
          <p className="text-cream/30 text-xs">
            &copy; {new Date().getFullYear()} Premium Tower Palace. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
