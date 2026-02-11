"use client";

import Image from "next/image";
import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";
import Button from "../ui/Button";
import { popularItems } from "@/data/menu-items";
import { useReveal } from "@/hooks/useReveal";

export default function PopularItems() {
  const { ref, isVisible } = useReveal();

  return (
    <section className="bg-cream py-16 md:py-24 lg:py-32">
      <Container>
        <div
          ref={ref}
          className={`transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          <SectionHeader
            label="NASZE SPECJALNOŚCI"
            heading="Ulubione dania naszych gości"
            dark={false}
          />
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {popularItems.map((item, i) => (
            <div
              key={item.id}
              className={`group flex flex-col bg-warm-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-5"
              }`}
              style={{
                transitionDelay: isVisible ? `${(i + 1) * 100}ms` : "0ms",
              }}
            >
              <div className="relative overflow-hidden aspect-[3/2]">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-body text-lg font-semibold text-charcoal">{item.name}</h3>
                <p className="mt-1 font-body text-sm text-stone-600 line-clamp-2 flex-1">
                  {item.description}
                </p>
                <p className="mt-3 font-body text-lg font-semibold text-amber">
                  {item.price} zł
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button variant="text" href="/menu" dark={false}>
            ZOBACZ PEŁNE MENU
          </Button>
        </div>
      </Container>
    </section>
  );
}
