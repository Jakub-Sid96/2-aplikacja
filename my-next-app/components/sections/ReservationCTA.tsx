"use client";

import Image from "next/image";
import { CalendarDays } from "lucide-react";
import { useReservation } from "../providers/ReservationProvider";

export default function ReservationCTA() {
  const { open } = useReservation();

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <Image
        src="https://images.pexels.com/photos/67468/pexels-photo-67468.jpeg?auto=compress&cs=tinysrgb&w=1200"
        alt=""
        fill
        className="object-cover"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/90 to-forest-deep/70" />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <h2 className="font-display text-[2rem] leading-[1.15] text-on-dark md:text-[3rem]">
          Zarezerwuj swój stolik
        </h2>
        <p className="mt-4 font-body text-on-dark-secondary max-w-md">
          Zapraszamy na niezapomnianą kulinarną podróż po smakach Dalekiego Wschodu
        </p>
        <button
          onClick={open}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-amber px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.1em] text-white hover:bg-amber-hover active:bg-amber-active transition-all duration-300 hover:shadow-lg hover:shadow-amber/25 motion-safe:hover:scale-[1.02]"
        >
          <CalendarDays className="h-4 w-4" />
          REZERWACJA
        </button>
      </div>
    </section>
  );
}
