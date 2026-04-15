"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { MenuItemCard } from "@/components/restaurants/MenuItemCard";
import { Card } from "@/components/ui/Card";
import { useCart } from "@/hooks/use-cart";
import { getMenu, getRestaurantById } from "@/lib/api";
import { MenuItem, Restaurant } from "@/types";

export default function RestaurantDetailsPage() {
  const params = useParams<{ id: string }>();
  const { addItem } = useCart();

  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [menu, setMenu] = useState<MenuItem[]>([]);

  useEffect(() => {
    const loadData = async () => {
      const [restaurantData, menuData] = await Promise.all([
        getRestaurantById(params.id),
        getMenu(params.id),
      ]);
      setRestaurant(restaurantData);
      setMenu(menuData);
    };

    void loadData();
  }, [params.id]);

  if (!restaurant) {
    return (
      <Card className="p-8 text-center text-slate-600">
        Restaurant not found. <Link href="/restaurants" className="font-semibold text-orange-500">Browse restaurants</Link>
      </Card>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="relative h-56 sm:h-72">
          <Image src={restaurant.image} alt={restaurant.name} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <h1 className="text-3xl font-black">{restaurant.name}</h1>
            <p className="mt-1 text-sm text-white/90">{restaurant.description}</p>
            <div className="mt-2 flex flex-wrap gap-3 text-xs sm:text-sm">
              <span>{restaurant.rating} ?</span>
              <span>{restaurant.deliveryTime}</span>
              <span>{restaurant.cuisine.join(" â€¢ ")}</span>
              <span>{restaurant.location}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Menu</h2>
        {menu.map((menuItem) => (
          <MenuItemCard key={menuItem.id} item={menuItem} onAdd={addItem} />
        ))}
      </section>
    </div>
  );
}
