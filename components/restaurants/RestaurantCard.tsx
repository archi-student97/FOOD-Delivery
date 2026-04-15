import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Restaurant } from "@/types";

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export const RestaurantCard = ({ restaurant }: RestaurantCardProps) => (
  <Link href={`/restaurants/${restaurant.id}`}>
    <Card hoverable className="overflow-hidden">
      <div className="relative h-44">
        <Image src={restaurant.image} alt={restaurant.name} fill className="object-cover" />
      </div>
      <div className="space-y-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold text-slate-900">{restaurant.name}</h3>
          <span className="rounded-lg bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700">
            {restaurant.rating} rating
          </span>
        </div>
        <p className="text-sm text-slate-600">{restaurant.cuisine.join(" . ")}</p>
        <div className="flex items-center justify-between text-sm text-slate-500">
          <span>{restaurant.deliveryTime}</span>
          <span>Rs {restaurant.priceForTwo} for two</span>
        </div>
      </div>
    </Card>
  </Link>
);
