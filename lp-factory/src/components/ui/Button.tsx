import Link from "next/link";

export function Button({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex rounded-lg bg-sky-500 px-6 py-3 font-semibold text-white transition hover:bg-sky-600"
    >
      {children}
    </Link>
  );
}
