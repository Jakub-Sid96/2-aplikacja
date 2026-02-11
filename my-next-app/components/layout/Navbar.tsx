"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, Home, Info, UtensilsCrossed, CalendarDays } from "lucide-react";
import { useReservation } from "../providers/ReservationProvider";
import MobileMenu from "./MobileMenu";

const links = [
  { href: "/", label: "HOME", icon: Home },
  { href: "/o-nas", label: "O NAS", icon: Info },
  { href: "/menu", label: "MENU", icon: UtensilsCrossed },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { open } = useReservation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        aria-label="Main navigation"
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "bg-forest-deep/95 backdrop-blur-md border-b border-on-dark-border"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[80rem] items-center justify-between px-6 lg:px-12 h-20">
          <Link href="/" className="flex items-center gap-2 font-display text-2xl text-on-dark tracking-tight">
            <Image src="/Logo-restaurant.png" alt="SushiMaster logo" width={48} height={48} className="h-12 w-12 object-contain" />
            SushiMaster
          </Link>

          <div className="hidden lg:flex items-center gap-10">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group flex items-center gap-1.5 font-body text-sm font-medium tracking-wide transition-colors duration-300 ${
                    isActive
                      ? "text-on-dark"
                      : "text-on-dark-secondary hover:text-on-dark"
                  }`}
                >
                  <Icon className="h-4 w-4 opacity-70" />
                  <span className="flex flex-col">
                    {link.label}
                    <span
                      className={`block h-[2px] bg-amber transition-transform duration-300 origin-left ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={open}
              className="hidden lg:inline-flex items-center gap-2 rounded-full bg-amber px-6 py-2.5 text-sm font-semibold text-white hover:bg-amber-hover transition-all duration-300 hover:shadow-lg hover:shadow-amber/25"
            >
              <CalendarDays className="h-4 w-4" />
              REZERWACJA
            </button>

            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Otwórz menu"
              className="lg:hidden text-on-dark hover:text-amber transition-colors"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </nav>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
