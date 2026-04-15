"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/restaurants", label: "Restaurants" },
  { href: "/checkout", label: "Checkout" },
];

export const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount } = useCart();
  const [query, setQuery] = useState("");

  const onSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const searchParams = new URLSearchParams();
    if (query.trim()) searchParams.set("search", query.trim());
    router.push(`/restaurants?${searchParams.toString()}`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-black tracking-tight text-slate-900">
          FoodFly
        </Link>

        <nav className="hidden items-center gap-5 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition hover:text-orange-500 ${pathname === item.href ? "text-orange-500" : "text-slate-600"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <form onSubmit={onSearch} className="ml-auto hidden w-full max-w-md md:block">
          <Input
            aria-label="Search restaurants"
            placeholder="Search restaurants or cuisines"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </form>

        <Link href="/cart" className="relative rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
          Cart
          {itemCount > 0 ? (
            <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-xs text-white">
              {itemCount}
            </span>
          ) : null}
        </Link>

        <Link href="/auth">
          <Button variant="secondary" className="hidden sm:inline-flex">
            Login
          </Button>
        </Link>
      </div>
    </header>
  );
};
