import Link from "next/link";
import { Button } from "@/components/ui/Button";

export const HeroSection = () => (
  <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 px-6 py-12 text-white sm:px-10 lg:px-14">
    <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-white/20 blur-2xl" />
    <div className="absolute -bottom-10 left-1/3 h-28 w-28 rounded-full bg-white/20 blur-2xl" />
    <div className="relative max-w-2xl">
      <p className="inline-flex rounded-full border border-white/40 bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
        Lightning-fast delivery
      </p>
      <h1 className="mt-4 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
        Craving something delicious? We deliver in minutes.
      </h1>
      <p className="mt-4 text-sm text-white/90 sm:text-base">
        Discover top-rated restaurants, curated menus, and exclusive offers tailored to your taste.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link href="/restaurants">
          <Button className="bg-slate-900 hover:bg-slate-800">Explore Restaurants</Button>
        </Link>
        <Link href="/cart">
          <Button variant="ghost" className="border-white/40 bg-white/10 text-white hover:bg-white/20">
            View Cart
          </Button>
        </Link>
      </div>
    </div>
  </section>
);
