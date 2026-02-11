"use client";

import Image from "next/image";
import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";
import { Leaf, BookOpen, Heart } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import ForestPattern from "../ui/ForestPattern";

const values = [
  {
    icon: Leaf,
    title: "Świeżość",
    description:
      "Każdego dnia dobieramy najświeższe składniki. Ryby sprowadzamy bezpośrednio od sprawdzonych dostawców, a warzywa pochodzą z lokalnych upraw.",
  },
  {
    icon: BookOpen,
    title: "Tradycja",
    description:
      "Nasze receptury czerpią z wielowiekowej tradycji kuchni japońskiej, chińskiej i tajskiej. Każde danie to hołd dla azjatyckiego rzemiosła kulinarnego.",
  },
  {
    icon: Heart,
    title: "Rodzinna Atmosfera",
    description:
      "SushiMaster to miejsce, gdzie rodziny i przyjaciele spotykają się przy wspólnym stole. Ciepło naszego wnętrza odzwierciedla ciepło naszej kuchni.",
  },
];

const galleryImages = [
  {
    src: "https://images.pexels.com/photos/2098085/pexels-photo-2098085.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Elegancko podane sushi na ciemnym talerzu",
  },
  {
    src: "https://images.pexels.com/photos/3338497/pexels-photo-3338497.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Szef kuchni przygotowujący sushi",
  },
  {
    src: "https://images.pexels.com/photos/67468/pexels-photo-67468.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Wnętrze restauracji z ciepłym oświetleniem",
  },
  {
    src: "https://images.pexels.com/photos/3338681/pexels-photo-3338681.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Świeże składniki do przygotowania sushi",
  },
];

export default function AboutContent() {
  const { ref: founderRef, isVisible: founderVisible } = useReveal();
  const { ref: valuesRef, isVisible: valuesVisible } = useReveal();
  const { ref: galleryRef, isVisible: galleryVisible } = useReveal();

  return (
    <>
      {/* Founder Section */}
      <section className="bg-cream py-16 md:py-24 lg:py-32">
        <Container>
          <div
            ref={founderRef}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center transition-all duration-700 ease-out ${
              founderVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            <div className="relative overflow-hidden rounded-lg">
              <Image
                src="https://images.pexels.com/photos/3298180/pexels-photo-3298180.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Szef kuchni Han Zu przygotowujący danie"
                width={800}
                height={1000}
                className="w-full h-auto object-cover aspect-[4/5]"
              />
            </div>
            <div className="flex flex-col gap-6">
              <SectionHeader
                label="NASZ ZAŁOŻYCIEL"
                heading="Han Zu"
                align="left"
                dark={false}
              />
              <p className="font-body text-base leading-relaxed text-stone-600 lg:text-lg">
                Han Zu przybył do Polski w 1998 roku z prowincji Sichuan w Chinach, niosąc ze sobą
                pokoleniową wiedzę o sztuce kulinarnej Dalekiego Wschodu. Przez sześć lat
                doskonalił swoje umiejętności w najlepszych restauracjach Krakowa, łącząc
                autentyczne azjatyckie techniki z polskimi składnikami.
              </p>
              <p className="font-body text-base leading-relaxed text-stone-600 lg:text-lg">
                W 2004 roku spełnił swoje marzenie i otworzył SushiMaster w Chrzanowie. Jego
                wizja była prosta: stworzyć miejsce, gdzie autentyczne smaki Azji spotkają się z
                polską gościnnością. Dziś SushiMaster to nie tylko restauracja — to miejsce
                spotykania rodzin i przyjaciół, gdzie każdy posiłek staje się świętowaniem.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Values Section */}
      <section className="relative overflow-hidden bg-forest py-16 md:py-24 lg:py-32">
        <Container className="relative z-10">
          <div
            ref={valuesRef}
            className={`transition-all duration-700 ease-out ${
              valuesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            <SectionHeader
              label="NASZE WARTOŚCI"
              heading="Co nas wyróżnia"
              dark
            />
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, i) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className={`flex flex-col items-center text-center p-8 rounded-lg bg-forest-light transition-all duration-500 ${
                    valuesVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-5"
                  }`}
                  style={{
                    transitionDelay: valuesVisible ? `${(i + 1) * 150}ms` : "0ms",
                  }}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber/10">
                    <Icon className="h-7 w-7 text-amber" />
                  </div>
                  <h3 className="mt-5 font-display text-xl text-on-dark">{value.title}</h3>
                  <p className="mt-3 font-body text-sm leading-relaxed text-on-dark-secondary">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
        <ForestPattern />
      </section>

      {/* Gallery Section */}
      <section className="bg-cream py-16 md:py-24 lg:py-32">
        <Container>
          <div
            ref={galleryRef}
            className={`transition-all duration-700 ease-out ${
              galleryVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            <SectionHeader
              label="GALERIA"
              heading="Zapraszamy do środka"
              dark={false}
            />
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryImages.map((img, i) => (
              <div
                key={i}
                className={`relative overflow-hidden rounded-lg ${
                  i === 0 ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : ""
                } transition-all duration-500 ${
                  galleryVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-5"
                }`}
                style={{
                  transitionDelay: galleryVisible ? `${(i + 1) * 100}ms` : "0ms",
                }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={800}
                  height={i === 0 ? 1000 : 500}
                  className={`w-full object-cover ${
                    i === 0 ? "aspect-square lg:aspect-[3/4]" : "aspect-[4/3]"
                  } hover:scale-105 transition-transform duration-500`}
                />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
