import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Yaa Creations",
  description:
    "How Yaa Creations handles and protects information submitted through our contact forms.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="min-h-[calc(100dvh-81px)] w-full bg-[#F5F1E8] px-6 py-16 text-[#080132] sm:py-24">
      <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-sm sm:p-12">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#FF8E01]/40 bg-[#FF8E01]/15 px-3.5 py-1 text-xs font-bold text-[#080132]">
          Yaa Creations
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#080132]/80 sm:text-base">
          Yaa Creations respects your privacy. Information submitted through our
          contact form—such as your name, email address, job title, organization,
          mobile number, and project message—is used solely to review your
          business inquiry, route it to the appropriate engineering or consulting
          lead, and respond to your request.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-[#080132]/80 sm:text-base">
          We do not sell or rent your personal details to third parties. If you
          opt in to receive alerts and updates, you may request to opt out at
          any time by writing to{" "}
          <a
            href="mailto:hello@yaacreations.com"
            className="font-medium text-[#FF8E01] underline underline-offset-2"
          >
            hello@yaacreations.com
          </a>
          .
        </p>
        <div className="mt-8">
          <Link
            href="/contact"
            className="inline-flex h-10 items-center justify-center rounded-full bg-[#FF8E01] px-6 font-display text-sm font-bold text-[#080132] transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8E01]"
          >
            Back to Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
