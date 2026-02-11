"use client";

import Link from "next/link";
import { X, Home, Info, UtensilsCrossed, CalendarDays } from "lucide-react";
import { useReservation } from "../providers/ReservationProvider";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}

const links = [
  { href: "/", label: "HOME", icon: Home },
  { href: "/o-nas", label: "O NAS", icon: Info },
  { href: "/menu", label: "MENU", icon: UtensilsCrossed },
];

export default function MobileMenu({ isOpen, onClose, pathname }: MobileMenuProps) {
  const { open: openReservation } = useReservation();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-forest-deep">
      <button
        onClick={onClose}
        aria-label="Zamknij menu"
        className="absolute right-6 top-6 text-on-dark hover:text-amber transition-colors"
      >
        <X className="h-7 w-7" />
      </button>

      <nav className="flex flex-col items-center gap-8">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className={`flex items-center gap-3 font-display text-[2rem] transition-all duration-300 ${
                pathname === link.href ? "text-on-dark" : "text-on-dark-secondary hover:text-on-dark"
              }`}
            >
              <Icon className="h-6 w-6 opacity-70" />
              {link.label}
            </Link>
          );
        })}
      </nav>

      <button
        onClick={() => {
          onClose();
          openReservation();
        }}
        className="mt-12 inline-flex items-center gap-2 rounded-full bg-amber px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.1em] text-white hover:bg-amber-hover transition-all duration-300 hover:shadow-lg hover:shadow-amber/25"
      >
        <CalendarDays className="h-4 w-4" />
        REZERWACJA
      </button>
    </div>
  );
}
