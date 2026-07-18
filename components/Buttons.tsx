import Link from "next/link";

export function TextButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="meta inline-flex min-h-11 items-center border border-current px-4 py-3 transition hover:bg-deep hover:text-offwhite">
      {children}
    </Link>
  );
}

export function ActionButton({ children, type = "button", onClick }: { children: React.ReactNode; type?: "button" | "submit"; onClick?: () => void }) {
  return (
    <button type={type} onClick={onClick} className="meta inline-flex min-h-11 items-center border border-current bg-deep px-4 py-3 text-offwhite transition hover:bg-offwhite hover:text-deep">
      {children}
    </button>
  );
}
