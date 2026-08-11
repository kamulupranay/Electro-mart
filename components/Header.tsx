"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./CartProvider";

function CartIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="M3 3h2l2.1 10.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 1.9-1.4L21 6H6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM18 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
    </svg>
  );
}

const navItems = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
];

export function Header() {
  const pathname = usePathname();
  const { isSessionReady, totalItems, userName, userMode } = useCart();
  const accountLabel = !isSessionReady ? "Account" : userMode === "member" ? userName : "Guest";

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-screen-2xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <Link className="text-xl font-black tracking-tight text-slate-950 sm:text-2xl" href="/">
          Electro Mart
        </Link>
        <nav aria-label="Primary navigation" className="grid grid-cols-2 gap-2 text-sm min-[480px]:grid-cols-5 lg:flex lg:items-center">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                className={`flex min-h-10 items-center justify-center rounded-md px-3 py-2 text-center font-semibold transition lg:min-h-0 ${
                  active ? "bg-slate-950 text-white" : "text-slate-700 hover:bg-slate-100"
                }`}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            className={`flex min-h-10 items-center justify-center truncate rounded-md px-3 py-2 text-center font-semibold transition lg:min-h-0 lg:max-w-40 ${
              pathname === "/login" ? "bg-slate-950 text-white" : "text-slate-700 hover:bg-slate-100"
            }`}
            href={`/login?redirectTo=${encodeURIComponent(pathname)}`}
          >
            {accountLabel}
          </Link>
          <Link className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-amber-400 px-3 py-2 font-bold text-slate-950 hover:bg-amber-300 min-[480px]:min-h-0" href="/cart">
            <CartIcon />
            <span>Cart ({totalItems})</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
