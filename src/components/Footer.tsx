"use client";

import Image from "next/image";
import Link from "next/link";

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/about" },
  { label: "Our Expertise", href: "/services" },
  { label: "Visual Stories", href: "/gallery" },
  { label: "Insights & Blog", href: "/blog" },
  { label: "Let's Connect", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
] as const;

const SERVICE_LINKS = [
  { label: "Custom Software", href: "/services#custom-software" },
  { label: "Web Development", href: "/services#web-development" },
  { label: "Mobile Apps", href: "/services#mobile-app" },
  { label: "AI & ML Solutions", href: "/services#ai-ml" },
  { label: "Maintenance & Support", href: "/services#maintenance-support" },
] as const;

type SocialPlatform = "linkedin" | "instagram" | "facebook" | "x" | "youtube";

const SOCIAL_LINKS: readonly {
  name: string;
  platform: SocialPlatform;
  href: string;
}[] = [
  { name: "LinkedIn", platform: "linkedin", href: "https://www.linkedin.com" },
  { name: "Instagram", platform: "instagram", href: "https://www.instagram.com" },
  { name: "Facebook", platform: "facebook", href: "https://www.facebook.com" },
  { name: "X", platform: "x", href: "https://x.com" },
  { name: "YouTube", platform: "youtube", href: "https://www.youtube.com" },
] as const;

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-4 w-4"
        >
          <rect width="18" height="18" x="3" y="3" rx="4" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.6 28.6 0 0 0 1.96 12a28.6 28.6 0 0 0 .46 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.6 28.6 0 0 0 22.04 12a28.6 28.6 0 0 0-.46-4.81ZM9.98 15.02V8.98L15.22 12l-5.24 3.02Z" />
        </svg>
      );
  }
}

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      aria-label="Site footer"
      className="w-full border-t border-white/10 bg-[#1a1a1a] text-[#F5F1E8]"
    >
      <div className="mx-auto max-w-[1280px] px-6 pb-10 pt-16 sm:px-10 sm:pb-12 sm:pt-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Column 1: Logo & brand overview */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label="Yaa Creations home"
              className="inline-flex items-center rounded-[4px] bg-white px-5 py-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8E01]"
            >
              <Image
                src="/images/image.png"
                alt="Yaa Creations - We Make IT Happen"
                width={5288}
                height={1644}
                className="h-14 w-auto object-contain sm:h-16"
              />
            </Link>

            <p className="mt-6 max-w-sm font-sans text-base leading-relaxed text-[#F5F1E8]/75">
              Engineering dependable custom software, modern web platforms,
              mobile apps, and intelligent AI solutions built to scale globally.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Yaa Creations on ${social.name}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5F1E8]/80 transition-colors duration-200 hover:border-[#FF8E01] hover:bg-[#FF8E01] hover:text-[#1a1a1a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
                >
                  <SocialIcon platform={social.platform} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Primary navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-lg font-bold tracking-wide text-[#FF8E01] sm:text-xl">
              Explore
            </h2>
            <ul className="mt-5 space-y-3">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2.5 font-sans text-base text-[#F5F1E8]/75 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:text-[#FF8E01]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#FF8E01]/70"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-lg font-bold tracking-wide text-[#FF8E01] sm:text-xl">
              Capabilities
            </h2>
            <ul className="mt-5 space-y-3">
              {SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2.5 font-sans text-base text-[#F5F1E8]/75 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:text-[#FF8E01]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#FF8E01]/70"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct contact */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-lg font-bold tracking-wide text-[#FF8E01] sm:text-xl">
              Connect
            </h2>
            <ul className="mt-5 space-y-3 font-sans text-base text-[#F5F1E8]/75">
              <li>
                <a
                  href="mailto:sales@yaacreations.com"
                  className="transition-colors duration-200 hover:text-[#FF8E01]"
                >
                  sales@yaacreations.com
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@yaacreations.com"
                  className="transition-colors duration-200 hover:text-[#FF8E01]"
                >
                  hello@yaacreations.com
                </a>
              </li>
              <li className="pt-1">
                <a
                  href="tel:+919080185828"
                  className="transition-colors duration-200 hover:text-[#FF8E01]"
                >
                  India: +91 90801 85828
                </a>
              </li>
              <li>
                <a
                  href="tel:+18196783604"
                  className="transition-colors duration-200 hover:text-[#FF8E01]"
                >
                  Canada: +1 (819) 678-3604
                </a>
              </li>
              <li>
                <a
                  href="tel:+6593801745"
                  className="transition-colors duration-200 hover:text-[#FF8E01]"
                >
                  Singapore: +65 9380 1745
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 font-sans text-sm text-[#F5F1E8]/60 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-center">
          <div className="hidden sm:block" aria-hidden="true" />

          <p className="text-center">© 2026 Yaa Creations. All rights reserved.</p>

          <div className="flex items-center justify-center sm:justify-end">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5F1E8]/80 transition-colors duration-200 hover:border-[#FF8E01] hover:bg-[#FF8E01] hover:text-[#1a1a1a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-4 w-4"
              >
                <path d="M12 19V5" />
                <path d="m5 12 7-7 7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
