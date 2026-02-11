"use client";

import Image from "next/image";
import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";
import { events } from "@/data/events";
import { Clock } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import ForestPattern from "../ui/ForestPattern";

export default function Events() {
  const { ref, isVisible } = useReveal();

  return (
    <section className="relative overflow-hidden bg-forest py-16 md:py-24 lg:py-32">
      <Container className="relative z-10">
        <div
          ref={ref}
          className={`transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          <SectionHeader
            label="WYDARZENIA"
            heading="Muzyka na żywo i wyjątkowe wieczory"
            dark
          />
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {events.map((event, i) => (
            <div
              key={event.id}
              className={`flex flex-col group overflow-hidden rounded-lg bg-forest-light transition-all duration-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-5"
              }`}
              style={{
                transitionDelay: isVisible ? `${(i + 1) * 150}ms` : "0ms",
              }}
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-display text-xl text-on-dark">{event.title}</h3>
                <p className="mt-2 flex-1 font-body text-sm text-on-dark-secondary leading-relaxed">
                  {event.description}
                </p>
                <div className="mt-4 flex items-center gap-2 text-amber">
                  <Clock className="h-4 w-4" />
                  <span className="font-body text-sm font-medium">{event.schedule}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
      <ForestPattern />
    </section>
  );
}
