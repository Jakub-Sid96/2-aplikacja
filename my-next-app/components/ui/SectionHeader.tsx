interface SectionHeaderProps {
  label: string;
  heading: string;
  align?: "center" | "left";
  dark?: boolean;
  headingLevel?: "h1" | "h2" | "h3";
}

export default function SectionHeader({
  label,
  heading,
  align = "center",
  dark = false,
  headingLevel: Tag = "h2",
}: SectionHeaderProps) {
  return (
    <div
      className={`flex flex-col gap-3 ${
        align === "center" ? "items-center text-center" : "items-start text-left"
      }`}
    >
      <span className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-amber">
        <span className="mr-2 inline-block h-2 w-2 rounded-full bg-amber align-middle" />
        {label}
      </span>
      <Tag
        className={`font-display text-[2rem] leading-[1.15] md:text-[2.5rem] lg:text-[3.5rem] lg:leading-[1.10] ${
          dark ? "text-on-dark" : "text-charcoal"
        }`}
      >
        {heading}
      </Tag>
    </div>
  );
}
