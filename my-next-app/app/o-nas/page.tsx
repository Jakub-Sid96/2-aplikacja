import type { Metadata } from "next";
import Image from "next/image";
import AboutContent from "@/components/sections/AboutContent";
import ForestPattern from "@/components/ui/ForestPattern";

export const metadata: Metadata = {
  title: "O Nas | SushiMaster",
  description: "Poznaj historię SushiMaster - restauracji sushi w Chrzanowie działającej od 2004 roku.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative min-h-[60vh] bg-forest flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.pexels.com/photos/2098085/pexels-photo-2098085.jpeg?auto=compress&cs=tinysrgb&w=1200"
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
            NASZA HISTORIA
          </span>
          <h1 className="font-display text-[2.5rem] leading-[1.10] text-on-dark md:text-[3.5rem] lg:text-[4.5rem]">
            Nasza Historia
          </h1>
          <p className="mt-4 font-body text-base text-on-dark-secondary max-w-lg md:text-lg">
            Od 2004 roku serwujemy smaki Dalekiego Wschodu w sercu Chrzanowa
          </p>
        </div>
        <ForestPattern />
      </section>

      <AboutContent />
    </>
  );
}
