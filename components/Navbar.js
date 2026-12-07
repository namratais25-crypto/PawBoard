"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["Dashboard", "/"], ["Animal Records", "/animals"], ["Adoption Board", "/adoption"],
  ["Care Tasks", "/care"], ["AI Assistant", "/ai-assistant"]
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-30 border-b border-green-100 bg-white/95 backdrop-blur">
      <div className="container-page flex min-h-[72px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-mint text-2xl">🐾</span>
          <span><span className="block text-lg font-extrabold tracking-tight text-forest">PawBoard</span><span className="block text-[10px] font-semibold uppercase tracking-[.18em] text-gray-500">Shelter information system</span></span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${pathname === href ? "bg-mint text-forest" : "text-gray-600 hover:bg-gray-50 hover:text-forest"}`}>
              {label}
            </Link>
          ))}
        </nav>
        <Link href="/animals" className="btn-primary text-sm">＋ <span className="hidden sm:inline">Add animal</span><span className="sm:hidden">Add</span></Link>
      </div>
      <nav className="container-page flex gap-2 overflow-x-auto pb-2 lg:hidden">
        {links.map(([label, href]) => <Link key={href} href={href} className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold ${pathname === href ? "bg-mint text-forest" : "text-gray-500"}`}>{label}</Link>)}
      </nav>
    </header>
  );
}
