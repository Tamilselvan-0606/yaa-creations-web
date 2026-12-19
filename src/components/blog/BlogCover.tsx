import type { BlogCategory } from "@/content/blog";

const COVER_STYLES: Record<BlogCategory, { bg: string; glyph: string }> = {
  AI: {
    bg: "from-[#080132] via-[#2a0a5e] to-[#f5447e]",
    glyph: "M14 4v3M14 21v3M4 14h3M21 14h3M9 9h10v10H9zM12 12h4v4h-4z",
  },
  "Business Automation": {
    bg: "from-[#080132] via-[#3b1550] to-[#FF8E01]",
    glyph: "M14 4v4M14 20v4M4 14h4M20 14h4M7 7l3 3M18 18l3 3M7 21l3-3M18 10l3-3M14 11a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z",
  },
  Healthcare: {
    bg: "from-[#0b1d5a] via-[#080132] to-[#f5447e]",
    glyph: "M14 24s-9-5.3-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.7-9 12-9 12ZM9 14h3l1.5-3 2 6 1.5-3h2",
  },
  "Custom Software": {
    bg: "from-[#FF8E01] via-[#c2365f] to-[#080132]",
    glyph: "m10 9-5 5 5 5M18 9l5 5-5 5M15.5 6l-3 16",
  },
  Mobile: {
    bg: "from-[#f5447e] via-[#7a1f6b] to-[#080132]",
    glyph: "M9 3h10a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM12 21h4",
  },
  "HR Tech": {
    bg: "from-[#080132] via-[#5a1d4d] to-[#FF8E01]",
    glyph: "M10 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM3 24c0-4 3-7 7-7s7 3 7 7M19 12a3 3 0 1 0 0-6M21 17c2.5.5 4 3 4 6",
  },
};

interface BlogCoverProps {
  category: BlogCategory;
  className?: string;
  size?: "md" | "lg";
}

/** Brand-coloured generated cover art for a blog category. */
export function BlogCover({ category, className = "", size = "md" }: BlogCoverProps) {
  const style = COVER_STYLES[category];
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden bg-gradient-to-br ${style.bg} ${className}`}
    >
      <div className="blog-cover-zoom absolute inset-0">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="about-orbit-spin absolute -right-16 -top-16 h-64 w-64 rounded-full border border-dashed border-white/30" />
        <div className="about-orbit-reverse absolute -bottom-20 -left-10 h-56 w-56 rounded-full border border-white/20" />
        <div className="absolute inset-0 flex items-center justify-center">
          <svg
            viewBox="0 0 28 28"
            className={`logo-float-breathe text-white/90 drop-shadow-[0_0_24px_rgba(255,255,255,0.35)] ${size === "lg" ? "h-28 w-28" : "h-16 w-16"}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={style.glyph} />
          </svg>
        </div>
      </div>
    </div>
  );
}
