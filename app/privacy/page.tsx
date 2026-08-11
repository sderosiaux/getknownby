import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

export const metadata: Metadata = {
  title: "Privacy | KnownBy",
  description: "How KnownBy handles waitlist data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-2xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="eyebrow eyebrow-ember">Privacy</p>
        <h1 className="font-display mt-4 text-4xl tracking-tight text-ink">
          A short, honest privacy note.
        </h1>
        <div className="mt-8 space-y-5 text-base leading-relaxed text-ink-soft">
          <p>
            KnownBy is not launched yet. Today, this site does one thing:
            collect email addresses from people who want early access.
          </p>
          <p>
            When you join the waitlist, we store your email address, the date,
            and basic source information (such as which page section you signed
            up from and campaign parameters in the URL). We use this only to
            contact you about KnownBy and to understand where interest comes
            from.
          </p>
          <p>
            We do not sell this data. We do not store IP addresses. We do not
            collect anything beyond what is described here.
          </p>
          <p>
            To have your email removed from the list, write to{" "}
            <a
              href="mailto:hello@getknownby.com"
              className="link-draw text-ember"
            >
              hello@getknownby.com
            </a>{" "}
            and we will delete it.
          </p>
          <p>
            The profiles shown in the product demo on the homepage are
            synthetic. They do not describe real people.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
