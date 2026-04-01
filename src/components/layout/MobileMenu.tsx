"use client";

import Link from "next/link";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: { href: string; label: string }[];
}

export default function MobileMenu({ isOpen, onClose, links }: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="md:hidden fixed inset-0 top-[var(--nav-h)] bg-dark/95 backdrop-blur-md z-40">
      <ul className="flex flex-col items-center gap-6 pt-12">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={onClose}
              className="text-lg text-cream/80 hover:text-gold transition-colors"
            >
              {link.label}
            </Link>
          </li>
        ))}
        <li>
          <Link
            href="/rooms"
            onClick={onClose}
            className="mt-4 inline-flex px-8 py-3 border border-gold text-gold hover:bg-gold hover:text-dark transition-all"
          >
            Book Now
          </Link>
        </li>
      </ul>
    </div>
  );
}
