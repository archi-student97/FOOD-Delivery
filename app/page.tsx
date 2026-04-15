import { CategorySection } from "@/components/home/CategorySection";
import { HeroSection } from "@/components/home/HeroSection";
import { RestaurantCard } from "@/components/restaurants/RestaurantCard";
import { getCategories, getRestaurants } from "@/lib/api";

export default async function HomePage() {
  const [categories, restaurants] = await Promise.all([getCategories(), getRestaurants()]);
  const popularRestaurants = restaurants.slice(0, 4);

  return (
    <div className="space-y-10 pb-12">
      <HeroSection />

      <CategorySection categories={categories} />

      <section>
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Popular Near You</h2>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {popularRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </section>
    </div>
  );
}
