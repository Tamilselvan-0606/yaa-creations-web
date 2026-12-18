import type { Metadata } from "next";
import { BlogListing } from "@/components/blog/BlogListing";
import { HomeClosingCtaSection } from "@/components/HomeClosingCtaSection";
import { BLOG_POSTS, getSortedPosts } from "@/content/blog";

export const metadata: Metadata = {
  title: "Insights & Blog | Yaa Creations",
  description:
    "Articles on AI, business automation, custom software, mobile apps and healthcare technology from the YAA Creations team.",
};

const HEADLINE = ["Ideas,", "insights", "and", "engineering", "notes."];

export default function BlogPage() {
  const posts = getSortedPosts();

  return (
    <>
      <section
        aria-labelledby="blog-heading"
        className="relative isolate w-full overflow-hidden bg-[#080132] px-4 py-20 text-white sm:px-8 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="hero-pulse-glow pointer-events-none absolute -left-24 -top-24 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(245,68,126,0.25)_0%,transparent_70%)] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="hero-pulse-glow pointer-events-none absolute -bottom-32 right-0 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.22)_0%,transparent_70%)] blur-3xl"
          style={{ animationDelay: "1.5s" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        />
        {/* Floating orbit decoration */}
        <div aria-hidden="true" className="absolute right-[8%] top-1/2 hidden h-72 w-72 -translate-y-1/2 lg:block">
          <div className="about-orbit-spin absolute inset-0 rounded-full border border-dashed border-white/20">
            <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF8E01] shadow-[0_0_16px_#FF8E01]" />
          </div>
          <div className="about-orbit-reverse absolute inset-10 rounded-full border border-[#f5447e]/40">
            <span className="absolute bottom-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#f5447e]" />
          </div>
          <div className="absolute inset-20 flex flex-col items-center justify-center rounded-full bg-white/[0.06] ring-1 ring-white/15 backdrop-blur-sm">
            <span className="font-display text-5xl font-bold text-[#FF8E01]">{BLOG_POSTS.length}</span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">Articles</span>
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-[1160px]">
          <p className="hero-word-reveal text-xs font-semibold uppercase tracking-[0.24em] text-[#FF8E01]">
            Insights &amp; Blog
          </p>
          <h1 id="blog-heading" className="mt-4 max-w-3xl text-4xl leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            {HEADLINE.map((word, idx) => (
              <span
                key={word}
                className={`hero-word-reveal mr-[0.25em] inline-block ${idx >= 3 ? "hero-text-shimmer" : ""}`}
                style={{ animationDelay: `${150 + idx * 110}ms` }}
              >
                {word}
              </span>
            ))}
          </h1>
          <p
            className="hero-word-reveal mt-6 max-w-xl text-sm leading-relaxed text-slate-300/85 sm:text-base"
            style={{ animationDelay: "800ms" }}
          >
            Practical guides on AI, automation, custom software and product
            engineering, written by the people who build it every day.
          </p>
          <span
            aria-hidden="true"
            className="hero-accent-sweep mt-8 block h-[3px] w-28 bg-gradient-to-r from-[#FF8E01] to-[#f5447e]"
            style={{ animationDelay: "1000ms" }}
          />
        </div>
      </section>

      <BlogListing posts={posts} />
      <HomeClosingCtaSection />
    </>
  );
}
