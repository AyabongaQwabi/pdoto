import Link from "next/link";

export function TextButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group meta inline-flex min-h-12 items-center justify-between gap-8 border border-current px-5 py-3 transition-opacity hover:opacity-60">
      <span>{children}</span>
      <span className="text-base leading-none transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
    </Link>
  );
}

export function ActionButton({ children, type = "button", onClick }: { children: React.ReactNode; type?: "button" | "submit"; onClick?: () => void }) {
  return (
    <button type={type} onClick={onClick} className="meta inline-flex min-h-12 items-center border border-current bg-deep px-5 py-3 text-offwhite transition-colors hover:bg-charcoal">
      {children}
    </button>
  );
}
