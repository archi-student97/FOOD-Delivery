"use client";

import { useEffect, useMemo, useState } from "react";
import { RestaurantCard } from "@/components/restaurants/RestaurantCard";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { getRestaurants } from "@/lib/api";
import { Restaurant } from "@/types";

export default function RestaurantListingPage() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState("All");
  const [minRating, setMinRating] = useState(0);

  useEffect(() => {
    const loadData = async () => {
      const data = await getRestaurants();
      setRestaurants(data);
    };

    void loadData();
  }, []);

  const cuisineOptions = useMemo(() => {
    const allCuisines = restaurants.flatMap((restaurant) => restaurant.cuisine);
    return ["All", ...Array.from(new Set(allCuisines))];
  }, [restaurants]);

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((restaurant) => {
      const matchesSearch =
        restaurant.name.toLowerCase().includes(search.toLowerCase()) ||
        restaurant.cuisine.some((item) => item.toLowerCase().includes(search.toLowerCase()));
      const matchesCuisine = selectedCuisine === "All" || restaurant.cuisine.includes(selectedCuisine);
      const matchesRating = restaurant.rating >= minRating;

      return matchesSearch && matchesCuisine && matchesRating;
    });
  }, [restaurants, search, selectedCuisine, minRating]);

  return (
    <div className="space-y-6 pb-12">
      <section>
        <h1 className="text-3xl font-black text-slate-900">Restaurants</h1>
        <p className="mt-1 text-slate-600">Find your next favorite meal</p>
      </section>

      <Card className="grid gap-4 p-4 md:grid-cols-3">
        <Input
          label="Search"
          placeholder="Search by restaurant or cuisine"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-700">Cuisine</label>
          <select
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            value={selectedCuisine}
            onChange={(event) => setSelectedCuisine(event.target.value)}
          >
            {cuisineOptions.map((cuisine) => (
              <option key={cuisine} value={cuisine}>
                {cuisine}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-700">Minimum rating</label>
          <select
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            value={String(minRating)}
            onChange={(event) => setMinRating(Number(event.target.value))}
          >
            <option value="0">Any</option>
            <option value="4">4.0+</option>
            <option value="4.3">4.3+</option>
            <option value="4.5">4.5+</option>
          </select>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredRestaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>

      {filteredRestaurants.length === 0 ? (
        <Card className="p-6 text-center text-slate-600">
          No restaurants found for this filter combination.
        </Card>
      ) : null}
    </div>
  );
}
