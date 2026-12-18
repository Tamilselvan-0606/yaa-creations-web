"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BLOG_CATEGORIES,
  formatPostDate,
  readingMinutes,
  type BlogCategory,
  type BlogPost,
} from "@/content/blog";
import { useInView } from "../useInView";
import { BlogCover } from "./BlogCover";

type Filter = "All" | BlogCategory;

function PostMeta({ post, light = false }: { post: BlogPost; light?: boolean }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-xs ${light ? "text-slate-300/85" : "text-[#080132]/60"}`}>
      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
      <span aria-hidden="true" className={`h-1 w-1 rounded-full ${light ? "bg-white/40" : "bg-[#080132]/30"}`} />
      <span>{readingMinutes(post)} min read</span>
    </p>
  );
}

export function BlogListing({ posts }: { posts: readonly BlogPost[] }) {
  const [sectionRef, inView] = useInView<HTMLElement>(0.05);
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");

  const featured = posts.find((post) => post.featured) ?? posts[0];

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (filter !== "All" && post.category !== filter) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [posts, filter, query]);

  const showFeatured = filter === "All" && !query.trim();
  const gridPosts = showFeatured ? visible.filter((p) => p.slug !== featured.slug) : visible;
  const filters: Filter[] = ["All", ...BLOG_CATEGORIES];

  return (
    <section
      ref={sectionRef}
      aria-label="Articles"
      className="relative isolate w-full bg-[#F5F1E8] px-4 py-16 sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-[1160px]">
        {/* Featured post */}
        {showFeatured && (
          <Link
            href={`/blog/${featured.slug}`}
            className={`group relative grid overflow-hidden rounded-[6px] bg-[#080132] text-white shadow-2xl shadow-[#080132]/25 transition-all duration-1000 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8E01] lg:grid-cols-[1.1fr_1fr] ${
              inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <BlogCover category={featured.category} size="lg" className="aspect-[16/10] lg:aspect-auto lg:min-h-[380px]" />
            <div className="relative flex flex-col justify-center p-8 sm:p-10">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-white/10">
                <span className="logo-sheen-sweep block h-full w-1/3 bg-gradient-to-r from-transparent via-[#FF8E01] to-transparent" />
              </span>
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-[#FF8E01] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#080132]">
                  Featured
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f5447e]">
                  {featured.category}
                </span>
              </div>
              <h2 className="mt-5 text-3xl leading-tight sm:text-4xl">
                <span className="bg-gradient-to-r from-[#FF8E01] to-[#FF8E01] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
                  {featured.title}
                </span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300/85 sm:text-base">{featured.excerpt}</p>
              <div className="mt-6">
                <PostMeta post={featured} light />
              </div>
              <span className="mt-8 inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-[#FF8E01] transition-all group-hover:gap-4">
                Read article <span aria-hidden="true">&rarr;</span>
              </span>
            </div>
          </Link>
        )}

        {/* Filters + search */}
        <div
          className={`mt-14 flex flex-col gap-5 transition-all delay-200 duration-700 lg:flex-row lg:items-center lg:justify-between ${
            inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {filters.map((item) => {
              const active = item === filter;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(item)}
                  className={`relative overflow-hidden rounded-full border px-4 py-2 font-sans text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01] ${
                    active
                      ? "border-[#080132] bg-[#080132] text-white shadow-lg shadow-[#080132]/20"
                      : "border-[#080132]/15 bg-white text-[#080132]/75 hover:-translate-y-0.5 hover:border-[#FF8E01] hover:text-[#080132]"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <label className="relative block w-full lg:w-72">
            <span className="sr-only">Search articles</span>
            <svg viewBox="0 0 20 20" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#080132]/45" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="9" cy="9" r="6" />
              <path d="m14 14 4 4" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search articles…"
              className="h-11 w-full rounded-full border border-[#080132]/15 bg-white pl-11 pr-4 text-sm text-[#080132] outline-none transition-all placeholder:text-[#080132]/40 focus:border-[#FF8E01] focus:shadow-[0_0_0_4px_rgba(255,142,1,0.15)]"
            />
          </label>
        </div>

        <p className="sr-only" aria-live="polite">
          {visible.length} {visible.length === 1 ? "article" : "articles"} shown
        </p>

        {/* Grid */}
        {gridPosts.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gridPosts.map((post, idx) => (
              <Link
                key={`${filter}-${query}-${post.slug}`}
                href={`/blog/${post.slug}`}
                style={{ animationDelay: `${idx * 80}ms` }}
                className={`group flex flex-col overflow-hidden rounded-[6px] border border-[#080132]/10 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#FF8E01]/50 hover:shadow-2xl hover:shadow-[#080132]/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8E01] ${
                  inView ? "blog-card-enter" : "opacity-0"
                }`}
              >
                <BlogCover category={post.category} className="aspect-[16/9]" />
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f5447e]">
                    {post.category}
                  </span>
                  <h3 className="mt-3 text-xl leading-snug text-[#080132] transition-colors group-hover:text-[#c2365f] sm:text-2xl">
                    {post.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#080132]/70">{post.excerpt}</p>
                  <div className="mt-6 flex items-center justify-between border-t border-[#080132]/10 pt-4">
                    <PostMeta post={post} />
                    <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-[#080132] text-white transition-all duration-300 group-hover:rotate-[-45deg] group-hover:bg-[#FF8E01] group-hover:text-[#080132]">
                      &rarr;
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          !showFeatured && (
            <div className="blog-card-enter mt-10 rounded-[6px] border border-dashed border-[#080132]/20 bg-white/60 p-12 text-center">
              <p className="font-display text-2xl font-bold text-[#080132]">No articles found</p>
              <p className="mt-2 text-sm text-[#080132]/65">Try another category or search term.</p>
            </div>
          )
        )}
      </div>
    </section>
  );
}
