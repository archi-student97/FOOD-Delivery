"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useCart } from "@/hooks/use-cart";

export default function CartPage() {
  const { items, subtotal, increaseQty, decreaseQty, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <Card className="mx-auto max-w-xl p-8 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Your cart is empty</h1>
        <p className="mt-2 text-slate-600">Add items from restaurants to continue.</p>
        <Link href="/restaurants">
          <Button className="mt-5">Browse Restaurants</Button>
        </Link>
      </Card>
    );
  }

  return (
    <div className="grid gap-6 pb-12 lg:grid-cols-3">
      <section className="space-y-4 lg:col-span-2">
        <h1 className="text-3xl font-black text-slate-900">Your Cart</h1>

        {items.map(({ item, quantity }) => (
          <Card key={item.id} className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
            <div className="relative h-28 w-full overflow-hidden rounded-xl sm:w-32">
              <Image src={item.image} alt={item.name} fill className="object-cover" />
            </div>

            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-900">{item.name}</h3>
              <p className="text-sm text-slate-600">â‚¹{item.price} each</p>
              <button
                onClick={() => removeItem(item.id)}
                className="mt-2 text-xs font-semibold text-red-500 transition hover:text-red-600"
              >
                Remove
              </button>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="ghost" onClick={() => decreaseQty(item.id)}>
                -
              </Button>
              <span className="w-7 text-center font-semibold">{quantity}</span>
              <Button variant="ghost" onClick={() => increaseQty(item.id)}>
                +
              </Button>
            </div>

            <p className="w-20 text-right font-bold text-slate-900">â‚¹{item.price * quantity}</p>
          </Card>
        ))}
      </section>

      <aside>
        <Card className="sticky top-24 space-y-4 p-5">
          <h2 className="text-xl font-bold text-slate-900">Bill Summary</h2>
          <div className="space-y-2 text-sm text-slate-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>â‚¹{subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span>â‚¹40</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes</span>
              <span>â‚¹{Math.round(subtotal * 0.05)}</span>
            </div>
          </div>
          <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900">
            <span>Total</span>
            <span>â‚¹{subtotal + 40 + Math.round(subtotal * 0.05)}</span>
          </div>
          <Link href="/checkout" className="block">
            <Button className="w-full">Proceed to Checkout</Button>
          </Link>
        </Card>
      </aside>
    </div>
  );
}
