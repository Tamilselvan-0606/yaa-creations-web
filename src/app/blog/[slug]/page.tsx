import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleToc, ReadingProgress } from "@/components/blog/ArticleEnhancements";
import { BlogCover } from "@/components/blog/BlogCover";
import {
  BLOG_POSTS,
  formatPostDate,
  getPostBySlug,
  getRelatedPosts,
  readingMinutes,
  slugifyHeading,
  type BlogBlock,
} from "@/content/blog";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article not found | Yaa Creations" };
  return {
    title: `${post.title} | Yaa Creations`,
    description: post.excerpt,
  };
}

function ArticleBlock({ block, index }: { block: BlogBlock; index: number }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 id={slugifyHeading(block.text)} className="mt-12 scroll-mt-24 text-2xl leading-snug text-[#080132] sm:text-3xl">
          {block.text}
        </h2>
      );
    case "p":
      return (
        <p className={`mt-5 text-base leading-[1.85] text-[#080132]/80 sm:text-[1.0625rem] ${index === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:font-bold first-letter:leading-[0.85] first-letter:text-[#FF8E01]" : ""}`}>
          {block.text}
        </p>
      );
    case "ul":
      return (
        <ul className="mt-6 space-y-3">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-base leading-relaxed text-[#080132]/80">
              <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-[#FF8E01]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="relative my-10 overflow-hidden rounded-[6px] bg-[#080132] px-8 py-8 text-white">
          <span aria-hidden="true" className="absolute -left-1 -top-6 font-display text-[8rem] leading-none text-[#FF8E01]/30">
            &ldquo;
          </span>
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#FF8E01] to-[#f5447e]" />
          <p className="relative font-display text-xl font-bold leading-snug sm:text-2xl">{block.text}</p>
        </blockquote>
      );
  }
}

export default async function BlogArticlePage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const headings = post.body
    .filter((block): block is Extract<BlogBlock, { type: "h2" }> => block.type === "h2")
    .map((block) => ({ id: slugifyHeading(block.text), text: block.text }));
  const related = getRelatedPosts(post);

  return (
    <>
      <ReadingProgress targetId="article-body" />

      {/* Article hero */}
      <header className="relative isolate overflow-hidden bg-[#080132] px-4 pb-16 pt-14 text-white sm:px-8 sm:pb-20 sm:pt-20">
        <div
          aria-hidden="true"
          className="hero-pulse-glow pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(255,142,1,0.22)_0%,transparent_70%)] blur-3xl"
        />
        <div className="relative z-10 mx-auto max-w-[860px]">
          <nav aria-label="Breadcrumb" className="hero-word-reveal text-xs text-slate-300/80">
            <Link href="/" className="hover:text-[#FF8E01]">Home</Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <Link href="/blog" className="hover:text-[#FF8E01]">Blog</Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span className="text-white/90">{post.category}</span>
          </nav>
          <p
            className="hero-word-reveal mt-8 inline-block rounded-full border border-[#f5447e]/50 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f5447e]"
            style={{ animationDelay: "100ms" }}
          >
            {post.category}
          </p>
          <h1
            className="hero-word-reveal mt-5 text-4xl leading-[1.1] tracking-tight sm:text-5xl"
            style={{ animationDelay: "200ms" }}
          >
            {post.title}
          </h1>
          <p
            className="hero-word-reveal mt-5 max-w-2xl text-base leading-relaxed text-slate-300/85 sm:text-lg"
            style={{ animationDelay: "320ms" }}
          >
            {post.excerpt}
          </p>
          <div
            className="hero-word-reveal mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-300/85"
            style={{ animationDelay: "440ms" }}
          >
            <span className="flex items-center gap-3">
              <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#FF8E01] to-[#f5447e] font-display text-base font-bold text-white">
                Y
              </span>
              <span className="font-semibold text-white">{post.author}</span>
            </span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/40" />
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/40" />
            <span>{readingMinutes(post)} min read</span>
          </div>
        </div>
      </header>

      <div className="bg-white px-4 sm:px-8">
        <div className="mx-auto max-w-[1100px]">
          <BlogCover
            category={post.category}
            size="lg"
            className="hero-animate-enter relative z-10 -mt-8 aspect-[21/9] rounded-[6px] shadow-2xl shadow-[#080132]/25 sm:-mt-10"
          />
        </div>

        <div className="mx-auto grid max-w-[1100px] gap-12 py-14 lg:grid-cols-[220px_1fr] lg:gap-16 lg:py-20">
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <ArticleToc headings={headings} />
              <Link
                href="/blog"
                className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-[#080132]/70 transition-all hover:gap-3 hover:text-[#FF8E01]"
              >
                <span aria-hidden="true">&larr;</span> All articles
              </Link>
            </div>
          </aside>

          <article id="article-body" className="max-w-[720px]">
            {post.body.map((block, idx) => (
              <ArticleBlock key={idx} block={block} index={idx} />
            ))}

            {/* Author / CTA card */}
            <div className="mt-14 flex flex-col gap-6 rounded-[6px] border border-[#080132]/10 bg-[#F5F1E8] p-7 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-2xl font-bold text-[#080132]">Planning something similar?</p>
                <p className="mt-1 text-sm text-[#080132]/70">
                  Our team can help you scope it, build it and keep it running.
                </p>
              </div>
              <Link
                href="/contact"
                className="relative inline-flex h-12 shrink-0 items-center justify-center overflow-hidden rounded-[4px] bg-[#080132] px-7 font-display text-sm font-bold uppercase tracking-wider text-white transition-all duration-200 hover:-translate-y-0.5"
              >
                <span
                  aria-hidden="true"
                  className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />
                <span className="relative z-10">Talk to our team</span>
              </Link>
            </div>
          </article>
        </div>
      </div>

      {/* Related posts */}
      <section aria-labelledby="related-heading" className="bg-[#F5F1E8] px-4 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-[1160px]">
          <div className="flex items-end justify-between gap-6">
            <h2 id="related-heading" className="text-3xl text-[#080132] sm:text-4xl">
              Keep <span className="text-[#FF8E01]">reading</span>
            </h2>
            <Link href="/blog" className="text-sm font-semibold text-[#080132]/70 transition-colors hover:text-[#FF8E01]">
              All articles &rarr;
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((item, idx) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                style={{ animationDelay: `${idx * 100}ms` }}
                className="blog-card-enter group flex flex-col overflow-hidden rounded-[6px] border border-[#080132]/10 bg-white transition-all duration-500 hover:-translate-y-2 hover:border-[#FF8E01]/50 hover:shadow-2xl hover:shadow-[#080132]/15"
              >
                <BlogCover category={item.category} className="aspect-[16/9]" />
                <div className="p-6">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f5447e]">{item.category}</span>
                  <h3 className="mt-2 text-xl leading-snug text-[#080132] transition-colors group-hover:text-[#c2365f]">{item.title}</h3>
                  <p className="mt-3 text-xs text-[#080132]/60">
                    {formatPostDate(item.date)} &middot; {readingMinutes(item)} min read
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
