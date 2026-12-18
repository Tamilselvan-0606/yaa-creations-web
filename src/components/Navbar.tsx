"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Our Story", href: "/about" },
  { label: "Our Expertise", href: "/services" },
  { label: "Visual Stories", href: "/gallery" },
  { label: "Insights", href: "/blog" },
  { label: "Let's Connect", href: "/contact" },
] as const;

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="relative z-30 w-full border-b border-[#080132]/10 bg-white">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-3.5 md:grid md:grid-cols-[1fr_auto_1fr] md:px-10 md:py-4">
        <Link
          href="/"
          aria-label="Yaa Creations home"
          className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5447e]"
        >
          <Image
            src="/images/image.png"
            alt="Yaa Creations - We Make IT Happen"
            width={5288}
            height={1644}
            preload
            className="h-12 w-auto object-contain sm:h-14 md:h-16"
          />
        </Link>

        <nav
          aria-label="Primary"
          className="order-3 flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-zinc-100 pt-2.5 sm:gap-7 md:order-2 md:w-auto md:flex-nowrap md:gap-9 md:border-t-0 md:pt-0 lg:gap-10"
        >
          {navItems.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`font-display whitespace-nowrap text-base font-bold tracking-[0.03125rem] transition-colors duration-200 [paint-order:stroke_fill] [-webkit-text-stroke:0.5px_currentColor] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8E01] sm:text-[17px] md:text-lg ${
                  isActive
                    ? "text-[#FF8E01]"
                    : "text-[#080132] hover:text-[#FF8E01]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block md:order-3" aria-hidden="true" />
      </div>
    </header>
  );
}
