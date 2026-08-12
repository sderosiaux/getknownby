import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

export const metadata: Metadata = {
  title: "Blog | KnownBy",
  description:
    "Essays and guides on B2B influencer marketing, finding independent experts, and building trust-based programs.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-2xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="eyebrow eyebrow-ember">Blog</p>
        <h1 className="font-display mt-4 text-4xl tracking-tight text-ink">
          Writing on B2B influence.
        </h1>
        <p className="mt-6 text-base leading-relaxed text-ink-soft">
          Guides and essays on B2B influencer marketing, finding the
          independent experts your buyers already trust, and measuring
          influence honestly. First articles are on the way.
        </p>
        <p className="mt-8">
          <Link href="/#early-access" className="link-draw text-ember">
            Join the early access list to get them first →
          </Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
