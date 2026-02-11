"use client";

import Image from "next/image";
import { CalendarDays, UtensilsCrossed } from "lucide-react";
import Button from "../ui/Button";
import { useReservation } from "../providers/ReservationProvider";
import ForestPattern from "../ui/ForestPattern";

export default function Hero() {
  const { open } = useReservation();

  return (
    <section
      aria-label="Powitanie"
      className="relative min-h-screen bg-forest overflow-hidden flex flex-col items-center justify-start pt-32 md:pt-40 pb-0"
    >
      {/* Decorative leaf top-right */}
      <div className="absolute top-0 right-0 w-40 md:w-80 pointer-events-none select-none motion-safe:animate-[sway_6s_ease-in-out_infinite]" aria-hidden="true">
        <Image
          src="/Bambus.png"
          alt=""
          width={400}
          height={600}
          className="w-full h-auto"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-3xl">
        <h1
          className="font-display text-[3rem] leading-[1.05] tracking-tight text-on-dark md:text-[3.5rem] lg:text-[4.5rem] motion-safe:animate-[fade-in-up_0.6s_ease-out_both]"
        >
          Smak, który łączy tradycję z pasją
        </h1>
        <p
          className="mt-5 font-body text-base text-on-dark-secondary md:text-lg motion-safe:animate-[fade-in-up_0.6s_ease-out_0.1s_both]"
        >
          Serwujemy autentyczną kuchnię azjatycką od 2004 roku w Chrzanowie
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 motion-safe:animate-[fade-in-up_0.6s_ease-out_0.2s_both]">
          <Button variant="primary" onClick={open} icon={<CalendarDays className="h-4 w-4" />}>
            ZAREZERWUJ STOLIK
          </Button>
          <Button variant="secondary" href="/menu" dark icon={<UtensilsCrossed className="h-4 w-4" />}>
            NASZE MENU
          </Button>
        </div>
      </div>

      {/* Hero image */}
      <div className="relative z-10 mt-12 w-full max-w-2xl mx-auto px-6">
        <Image
          src="/Miska-Sushi.png"
          alt="Asortyment sushi i sashimi kunsztownie ułożony na ciemnym talerzu"
          width={1200}
          height={800}
          priority
          className="w-full h-auto object-contain rounded-lg motion-safe:animate-[float-up_0.8s_ease-out_0.3s_both]"
        />
      </div>

      {/* Decorative leaf bottom-left */}
      <div className="absolute bottom-[100px] left-0 w-[360px] md:w-[456px] pointer-events-none select-none motion-safe:animate-[soft-pulse_5s_ease-in-out_infinite]" aria-hidden="true">
        <Image
          src="/Liscie-bambusa.png"
          alt=""
          width={400}
          height={600}
          className="w-full h-auto"
        />
      </div>

      <ForestPattern />
    </section>
  );
}
