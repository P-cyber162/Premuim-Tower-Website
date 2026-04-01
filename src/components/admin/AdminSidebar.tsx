"use client";

import Link from "next/link";

export default function AdminSidebar() {
  return (
    <aside className="w-64 bg-dark-2 border-r border-gold/10 min-h-screen p-6">
      <h2 className="font-cormorant text-xl text-gold mb-8">PTP Admin</h2>
      <nav className="space-y-3">
        <Link href="/admin" className="block text-cream/70 hover:text-gold text-sm transition-colors">
          Dashboard
        </Link>
        <Link href="/admin/bookings" className="block text-cream/70 hover:text-gold text-sm transition-colors">
          Bookings
        </Link>
        <Link href="/admin/rooms" className="block text-cream/70 hover:text-gold text-sm transition-colors">
          Rooms
        </Link>
      </nav>
    </aside>
  );
}
