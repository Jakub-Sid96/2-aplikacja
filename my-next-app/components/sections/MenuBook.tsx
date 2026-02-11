"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { menuSpreads } from "@/data/menu-items";
import MenuPageLeft from "./MenuPageLeft";
import MenuPageRight from "./MenuPageRight";

type AnimPhase = "idle" | "out" | "in";

export default function MenuBook() {
  const [currentSpread, setCurrentSpread] = useState(0);
  const [animPhase, setAnimPhase] = useState<AnimPhase>("idle");
  const [flipDirection, setFlipDirection] = useState<"next" | "prev">("next");
  const total = menuSpreads.length;
  const timeoutRefs = useRef<ReturnType<typeof setTimeout>[]>([]);

  // Clean up timeouts on unmount
  useEffect(() => {
    return () => {
      timeoutRefs.current.forEach(clearTimeout);
    };
  }, []);

  const goTo = useCallback(
    (index: number) => {
      if (animPhase !== "idle" || index === currentSpread || index < 0 || index >= total) return;
      const dir = index > currentSpread ? "next" : "prev";
      setFlipDirection(dir);
      setAnimPhase("out");

      const t1 = setTimeout(() => {
        setCurrentSpread(index);
        setAnimPhase("in");

        const t2 = setTimeout(() => {
          setAnimPhase("idle");
        }, 300);
        timeoutRefs.current.push(t2);
      }, 300);
      timeoutRefs.current.push(t1);
    },
    [currentSpread, animPhase, total]
  );

  const next = useCallback(() => goTo(currentSpread + 1), [currentSpread, goTo]);
  const prev = useCallback(() => goTo(currentSpread - 1), [currentSpread, goTo]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [next, prev]);

  const spread = menuSpreads[currentSpread];
  const mainCategory = spread.categories[0];

  // Mobile: category tabs
  const allCategories = menuSpreads.map((s) =>
    s.categories.map((c) => c.name).join(" & ")
  );

  // Compute animation classes for the book grid content
  const contentAnimClass =
    animPhase === "out"
      ? `opacity-0 ${flipDirection === "next" ? "-translate-x-5" : "translate-x-5"}`
      : animPhase === "in"
        ? "opacity-100 translate-x-0"
        : "opacity-100 translate-x-0";

  // Compute rotateY tilt for page-flip feel
  const tiltClass =
    animPhase === "out"
      ? flipDirection === "next"
        ? "motion-safe:[transform:rotateY(-3deg)]"
        : "motion-safe:[transform:rotateY(3deg)]"
      : "";

  const navBar = (
    <div className="flex items-center justify-center gap-6">
      <button
        onClick={prev}
        disabled={currentSpread === 0}
        aria-label="Poprzednia strona"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-on-dark-border text-on-dark-secondary hover:border-amber hover:text-amber disabled:opacity-30 disabled:hover:border-on-dark-border disabled:hover:text-on-dark-secondary transition-colors bg-forest-deep/60"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <div className="flex items-center gap-2">
        {allCategories.map((name, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Strona: ${name}`}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              i === currentSpread
                ? "w-8 bg-amber"
                : "w-2.5 bg-stone-400 hover:bg-stone-300"
            }`}
          />
        ))}
      </div>

      <button
        onClick={next}
        disabled={currentSpread === total - 1}
        aria-label="Następna strona"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-on-dark-border text-on-dark-secondary hover:border-amber hover:text-amber disabled:opacity-30 disabled:hover:border-on-dark-border disabled:hover:text-on-dark-secondary transition-colors bg-forest-deep/60"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );

  return (
    <div className="w-full">
      {/* Desktop Book View */}
      <div className="hidden lg:block">
        <div
          className="relative mx-auto max-w-[80rem] px-6 lg:px-12"
          style={{ perspective: "2000px" }}
        >
          {/* Navigation above book */}
          <div className="mb-8">{navBar}</div>

          <div
            className={`relative grid grid-cols-2 rounded-xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.3),0_2px_8px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.05)] border border-charcoal/10 transition-transform duration-300 ease-out ${tiltClass}`}
            style={{ minHeight: "36rem" }}
          >
            <div className={`col-span-2 grid grid-cols-2 transition-all duration-300 ease-out ${contentAnimClass}`}>
              {/* Left page */}
              <div className="relative">
                <MenuPageLeft
                  categoryName={mainCategory.name}
                  image={mainCategory.image}
                />
              </div>

              {/* Right page */}
              <div className="relative">
                <MenuPageRight categories={spread.categories} />
              </div>
            </div>

            {/* Spine */}
            <div className="absolute left-1/2 top-0 bottom-0 z-10 w-3 -translate-x-1/2 bg-gradient-to-r from-charcoal/20 via-charcoal/5 to-charcoal/20" />
          </div>

          {/* Navigation below book */}
          <div className="mt-8">{navBar}</div>
        </div>
      </div>

      {/* Mobile View */}
      <div className="lg:hidden px-4">
        {/* Category tabs - horizontal scroll */}
        <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-none -mx-4 px-4">
          {allCategories.map((name, i) => (
            <button
              key={i}
              onClick={() => setCurrentSpread(i)}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 font-body text-sm font-medium transition-colors ${
                i === currentSpread
                  ? "bg-amber text-white"
                  : "bg-forest-light text-on-dark-secondary hover:bg-forest-muted"
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        {/* Category image */}
        <div className="mt-4 rounded-lg overflow-hidden" style={{ height: "12rem" }}>
          <MenuPageLeft
            categoryName={mainCategory.name}
            image={mainCategory.image}
          />
        </div>

        {/* Items list */}
        <div className="mt-4 rounded-lg overflow-hidden">
          <MenuPageRight categories={spread.categories} />
        </div>
      </div>
    </div>
  );
}
