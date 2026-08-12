import Link from "next/link";

const navLinks = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#influence-graph", label: "Influence Graph" },
  { href: "/#integrations", label: "Integrations" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link
          href="/#top"
          className="font-display text-xl tracking-tight text-ink"
          aria-label="KnownBy home"
        >
          Known<span className="text-ember">By</span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-5 sm:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="link-draw hidden text-sm text-ink-soft hover:text-ink sm:inline"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#early-access"
            className="rounded-sm bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-ember"
          >
            Early access
          </Link>
        </nav>
      </div>
    </header>
  );
}
