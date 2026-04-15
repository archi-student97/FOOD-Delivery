import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { MenuItem } from "@/types";

interface MenuItemCardProps {
  item: MenuItem;
  onAdd: (item: MenuItem) => void;
}

export const MenuItemCard = ({ item, onAdd }: MenuItemCardProps) => (
  <Card className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
    <div className="relative h-32 w-full overflow-hidden rounded-xl sm:w-44">
      <Image src={item.image} alt={item.name} fill className="object-cover" />
    </div>
    <div className="flex-1">
      <div className="mb-1 flex items-center gap-2">
        <span className={`h-2.5 w-2.5 rounded-full ${item.isVeg ? "bg-emerald-500" : "bg-red-500"}`} />
        <h4 className="text-lg font-semibold text-slate-900">{item.name}</h4>
      </div>
      <p className="text-sm text-slate-600">{item.description}</p>
      <p className="mt-2 text-base font-bold text-slate-900">â‚¹{item.price}</p>
    </div>
    <Button onClick={() => onAdd(item)} className="w-full sm:w-auto">
      Add to Cart
    </Button>
  </Card>
);
