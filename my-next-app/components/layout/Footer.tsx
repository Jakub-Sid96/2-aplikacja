import Image from "next/image";
import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";

const contacts = [
  {
    icon: MapPin,
    text: "ul. Krakowska 15, 32-500 Chrzanów",
    href: undefined,
  },
  {
    icon: Mail,
    text: "kontakt@sushimaster.pl",
    href: "mailto:kontakt@sushimaster.pl",
  },
  {
    icon: Phone,
    text: "+48 32 123 45 67",
    href: "tel:+48321234567",
  },
];

export default function Footer() {
  return (
    <footer className="bg-forest-deep">
      {/* Hero area with background image */}
      <div className="relative overflow-hidden py-24 md:py-32">
        <Image
          src="https://images.pexels.com/photos/2098085/pexels-photo-2098085.jpeg?auto=compress&cs=tinysrgb&w=1200"
          alt=""
          fill
          className="object-cover opacity-50"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/80 to-forest-deep/40" />

        <h2 className="relative z-10 mx-auto max-w-xl px-6 text-center font-display text-[2rem] leading-[1.15] text-on-dark md:text-[3.5rem] md:leading-[1.10]">
          Smak tradycji od 2004 roku
        </h2>
      </div>

      {/* Contact bar */}
      <div className="relative z-10 mx-auto max-w-[80rem] px-6 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 py-8 border-t border-on-dark-border">
        {contacts.map((c) => {
          const Icon = c.icon;
          const content = (
            <>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber">
                <Icon className="h-5 w-5 text-white" />
              </span>
              <span className="font-body text-sm text-on-dark-secondary">{c.text}</span>
            </>
          );

          return c.href ? (
            <a key={c.text} href={c.href} className="flex items-center gap-3 hover:text-on-dark transition-colors">
              {content}
            </a>
          ) : (
            <address key={c.text} className="flex items-center gap-3 not-italic">
              {content}
            </address>
          );
        })}
      </div>

      {/* Bottom bar */}
      <div className="mx-auto max-w-[80rem] px-6 flex flex-col md:flex-row items-center justify-between gap-4 py-6 border-t border-on-dark-border font-body text-sm text-on-dark-tertiary">
        <span>&copy; {new Date().getFullYear()} SushiMaster. Wszelkie prawa zastrzeżone.</span>

        <Link href="/" className="flex items-center gap-2 font-display text-lg text-on-dark">
          <Image src="/Logo-restaurant.png" alt="SushiMaster logo" width={40} height={40} className="h-10 w-10 object-contain" />
          SushiMaster
        </Link>

        <nav aria-label="Legal" className="flex items-center gap-6">
          <Link href="#" className="hover:text-on-dark transition-colors uppercase tracking-[0.15em] text-xs">
            Polityka Prywatności
          </Link>
          <Link href="#" className="hover:text-on-dark transition-colors uppercase tracking-[0.15em] text-xs">
            Regulamin
          </Link>
        </nav>
      </div>
    </footer>
  );
}
