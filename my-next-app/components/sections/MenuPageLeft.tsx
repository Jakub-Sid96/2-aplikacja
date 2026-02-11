import Image from "next/image";

interface MenuPageLeftProps {
  categoryName: string;
  image: string;
}

export default function MenuPageLeft({ categoryName, image }: MenuPageLeftProps) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-forest-deep">
      <Image
        src={image}
        alt={categoryName}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/40 to-transparent" />
      <div className="absolute inset-0 flex items-end p-8 md:p-12">
        <div>
          <span className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-amber">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-amber align-middle" />
            MENU
          </span>
          <h2 className="mt-2 font-display text-[2rem] leading-[1.15] text-on-dark md:text-[2.5rem]">
            {categoryName}
          </h2>
        </div>
      </div>
    </div>
  );
}
