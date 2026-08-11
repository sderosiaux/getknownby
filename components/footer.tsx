export function Footer() {
  return (
    <footer className="border-t border-line bg-paper-deep/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <p className="font-display text-lg text-ink">
            Known<span className="text-ember">By</span>
          </p>
          <p className="eyebrow mt-1">
            getknownby.com — The B2B Influence Platform
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          <a href="/blog" className="link-draw text-sm text-ink-soft hover:text-ink">
            Blog
          </a>
          <a
            href="/privacy"
            className="link-draw text-sm text-ink-soft hover:text-ink"
          >
            Privacy
          </a>
          <a
            href="mailto:hello@getknownby.com"
            className="link-draw text-sm text-ink-soft hover:text-ink"
          >
            Contact
          </a>
        </nav>
        <p className="text-sm text-ink-faint">
          © {new Date().getFullYear()} KnownBy
        </p>
      </div>
    </footer>
  );
}
