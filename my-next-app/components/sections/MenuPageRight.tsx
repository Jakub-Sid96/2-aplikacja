import type { MenuCategory } from "@/data/menu-items";

interface MenuPageRightProps {
  categories: MenuCategory[];
}

export default function MenuPageRight({ categories }: MenuPageRightProps) {
  return (
    <div className="h-full w-full overflow-y-auto bg-cream p-6 md:p-10">
      {categories.map((cat, ci) => (
        <div key={cat.name} className={ci > 0 ? "mt-8" : ""}>
          <h3 className="font-display text-xl text-charcoal md:text-2xl">{cat.name}</h3>
          <div className="mt-4 flex flex-col">
            {cat.items.map((item) => (
              <div
                key={item.id}
                className="group flex items-baseline justify-between gap-3 border-b border-ivory py-4 hover:bg-ivory/50 transition-colors duration-200 px-2 -mx-2 rounded"
              >
                <div className="flex flex-col flex-1 min-w-0">
                  <div className="flex items-baseline gap-2">
                    <span className="font-body text-base font-semibold text-charcoal md:text-lg">
                      {item.name}
                    </span>
                    {item.spiceLevel === "Średni" && (
                      <span className="text-xs text-amber" title="Średnio ostre">
                        🌶
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 font-body text-sm text-stone-500 leading-relaxed">
                    {item.description}
                  </p>
                  {item.allergens.length > 0 && (
                    <p className="mt-1 font-body text-xs text-stone-400">
                      Alergeny: {item.allergens.join(", ")}
                    </p>
                  )}
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="hidden sm:inline-block flex-1 border-b border-dotted border-stone-300 min-w-[2rem]" />
                  <span className="font-body text-base font-semibold text-charcoal whitespace-nowrap md:text-lg">
                    {item.price} zł
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
