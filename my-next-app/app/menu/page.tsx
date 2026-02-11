import type { Metadata } from "next";
import Image from "next/image";
import MenuBook from "@/components/sections/MenuBook";
import ForestPattern from "@/components/ui/ForestPattern";

export const metadata: Metadata = {
  title: "Menu | SushiMaster",
  description: "Sprawdź nasze menu - sushi, sashimi, nigiri, zupy i dania główne. Restauracja SushiMaster w Chrzanowie.",
};

export default function MenuPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative min-h-[50vh] bg-forest flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.pexels.com/photos/15849845/pexels-photo-15849845.jpeg?auto=compress&cs=tinysrgb&w=1200"
          alt=""
          fill
          priority
          className="object-cover opacity-30"
          aria-hidden="true"
        />
        <div className="absolute bg-gradient-to-b from-forest/70 to-forest/90" />

        <div className="relative z-10 flex flex-col items-center text-center px-6 pt-20">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-amber mb-4">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-amber align-middle" />
            KARTA DAN
          </span>
          <h1 className="font-display text-[2.5rem] leading-[1.10] text-on-dark md:text-[3.5rem] lg:text-[4.5rem]">
            Nasze Menu
          </h1>
          <p className="mt-4 font-body text-base text-on-dark-secondary max-w-lg md:text-lg">
            Odkryj smaki Dalekiego Wschodu w naszej starannie skomponowanej karcie
          </p>
        </div>
      </section>

      {/* Menu Book */}
      <section className="relative overflow-hidden bg-forest py-12 md:py-20 lg:py-24">
        <div className="relative z-10">
          <MenuBook />
        </div>
        <ForestPattern />
      </section>
    </>
  );
}
