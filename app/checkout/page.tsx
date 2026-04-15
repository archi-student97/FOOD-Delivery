"use client";

import { FormEvent, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { useCart } from "@/hooks/use-cart";

const paymentModes = ["UPI", "Credit / Debit Card", "Cash on Delivery"];

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [payment, setPayment] = useState(paymentModes[0]);
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);

  const total = useMemo(() => subtotal + 40 + Math.round(subtotal * 0.05), [subtotal]);

  const onPlaceOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (items.length === 0) return;
    setIsOrderPlaced(true);
    clearCart();
  };

  return (
    <>
      <div className="grid gap-6 pb-12 lg:grid-cols-3">
        <form onSubmit={onPlaceOrder} className="space-y-5 lg:col-span-2">
          <h1 className="text-3xl font-black text-slate-900">Checkout</h1>

          <Card className="space-y-4 p-5">
            <h2 className="text-lg font-bold text-slate-900">Delivery Address</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input id="fullName" label="Full Name" placeholder="Enter your name" required />
              <Input id="phone" label="Phone Number" placeholder="Enter phone number" required />
              <Input id="line1" label="Address Line 1" placeholder="Flat, building, street" required />
              <Input id="line2" label="Address Line 2" placeholder="Area, landmark" />
              <Input id="city" label="City" placeholder="City" required />
              <Input id="pincode" label="Pincode" placeholder="Pincode" required />
            </div>
          </Card>

          <Card className="space-y-4 p-5">
            <h2 className="text-lg font-bold text-slate-900">Payment Method</h2>
            <div className="space-y-2">
              {paymentModes.map((mode) => (
                <label key={mode} className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 px-3 py-2 text-sm">
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === mode}
                    onChange={() => setPayment(mode)}
                  />
                  <span>{mode}</span>
                </label>
              ))}
            </div>
          </Card>

          <Button type="submit" className="w-full sm:w-auto" disabled={items.length === 0}>
            Place Order
          </Button>
        </form>

        <aside>
          <Card className="sticky top-24 space-y-4 p-5">
            <h3 className="text-lg font-bold text-slate-900">Order Summary</h3>
            <div className="space-y-2 text-sm text-slate-600">
              <div className="flex justify-between">
                <span>Items ({items.length})</span>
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
              <span>â‚¹{total}</span>
            </div>
          </Card>
        </aside>
      </div>

      <Modal
        isOpen={isOrderPlaced}
        onClose={() => setIsOrderPlaced(false)}
        title="Order placed successfully"
        description={`Your payment method: ${payment}. Your delicious meal is on the way.`}
      />
    </>
  );
}
