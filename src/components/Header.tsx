"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useAppState } from "@/context/AppStateContext";

export default function Header() {
  const pathname = usePathname();
  const { cartCount } = useAppState();
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 sm:px-10">
        <Link href="/" className="text-xl font-semibold text-white">
          LV8 Tees
        </Link>
        <nav className="hidden items-center gap-4 md:flex">
          {[
            { href: "/", label: "Home" },
            { href: "/products", label: "Products" },
            { href: "/customize", label: "Customize" },
            { href: "/cart", label: "Cart" },
            { href: "/account", label: "Account" },
          ].map((item) => (
            <Link key={item.href} href={item.href} className={`rounded-full px-4 py-2 text-sm transition ${pathname === item.href ? "bg-violet-500 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"}`}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/cart" className="relative inline-flex items-center rounded-full border border-white/10 bg-slate-900/80 px-4 py-2 text-sm text-white transition hover:border-violet-400">
            Cart
            {cartCount > 0 ? <span className="ml-2 inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-violet-500 px-2 text-xs font-semibold text-white">{cartCount}</span> : null}
          </Link>
          {user ? (
            <div className="flex items-center gap-2">
              <Link href="/account" className="rounded-full border border-white/10 bg-slate-900/80 px-4 py-2 text-sm text-white transition hover:border-violet-400">
                {user.name}
              </Link>
              <button onClick={logout} className="rounded-full border border-white/10 bg-slate-900/80 px-4 py-2 text-sm text-white transition hover:border-violet-400">
                Logout
              </button>
            </div>
          ) : (
            <Link href="/auth/login" className="rounded-full border border-white/10 bg-slate-900/80 px-4 py-2 text-sm text-white transition hover:border-violet-400">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
