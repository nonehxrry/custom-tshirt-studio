"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppState } from "@/context/AppStateContext";
import { useAuth } from "@/context/AuthContext";

export default function OrderPage() {
  const router = useRouter();
  const { cart, clearCart } = useAppState();
  const { user } = useAuth();
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("");
  const [phone, setPhone] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [nameOnCard, setNameOnCard] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.subtotal, 0);
  const shipping = cart.length > 0 ? 99 : 0;
  const total = subtotal + shipping;

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    if (!user) {
      setError("Please sign in before placing an order.");
      return;
    }
    if (cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }
    if (!fullName || !address || !city || !postalCode || !country || !phone || !cardNumber || !expiry || !cvc || !nameOnCard) {
      setError("Please complete all billing and shipping fields.");
      return;
    }

    setIsSubmitting(true);

    try {
      const token = localStorage.getItem("custom-tshirt-token");
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          items: cart.map((item) => ({
            productId: item.productId,
            productName: item.productName,
            color: item.color,
            size: item.size,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            subtotal: item.subtotal,
            customization: item.customization,
            thumbnail: item.thumbnail,
          })),
          shippingAddress: {
            fullName,
            address,
            city,
            postalCode,
            country,
            phone,
          },
          paymentMethod: `Card ending ${cardNumber.slice(-4)}`,
        }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result?.message || "Unable to place order.");
      }

      clearCart();
      router.push(`/order/confirmation?id=${result.orderId}`);
    } catch (err: any) {
      setError(err.message || "Unable to place order.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100 sm:px-10">
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-violet-300">Checkout</p>
              <h1 className="mt-2 text-4xl font-semibold text-white">Complete your order</h1>
            </div>
            <div className="rounded-3xl bg-slate-950/80 px-5 py-4 text-right">
              <p className="text-sm text-slate-400">Order total</p>
              <p className="mt-2 text-3xl font-semibold text-white">₹{total}</p>
            </div>
          </div>

          {cart.length === 0 ? (
            <div className="mt-10 rounded-3xl border border-dashed border-white/10 p-10 text-center text-slate-400">
              <p>Your cart is empty. Add a custom tee to continue.</p>
              <Link href="/products" className="mt-6 inline-flex rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400">
                Browse products
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-6 rounded-3xl border border-white/10 bg-slate-950/80 p-6">
                <div className="space-y-4">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-300">Billing details</p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input value={fullName} onChange={(event) => setFullName(event.target.value)} type="text" placeholder="Full name" className="rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none" />
                    <input type="email" placeholder="Email address" value={user?.email ?? ""} disabled className="rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none" />
                  </div>
                  <input value={address} onChange={(event) => setAddress(event.target.value)} type="text" placeholder="Shipping address" className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input value={city} onChange={(event) => setCity(event.target.value)} type="text" placeholder="City" className="rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none" />
                  <input value={postalCode} onChange={(event) => setPostalCode(event.target.value)} type="text" placeholder="Postal code" className="rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input value={country} onChange={(event) => setCountry(event.target.value)} type="text" placeholder="Country" className="rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none" />
                  <input value={phone} onChange={(event) => setPhone(event.target.value)} type="text" placeholder="Phone number" className="rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none" />
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Payment</p>
                  <div className="mt-4 space-y-3">
                    <input value={cardNumber} onChange={(event) => setCardNumber(event.target.value)} type="text" placeholder="Card number" className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none" />
                    <div className="grid gap-4 sm:grid-cols-3">
                      <input value={expiry} onChange={(event) => setExpiry(event.target.value)} type="text" placeholder="MM/YY" className="rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none" />
                      <input value={cvc} onChange={(event) => setCvc(event.target.value)} type="text" placeholder="CVC" className="rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none" />
                      <input value={nameOnCard} onChange={(event) => setNameOnCard(event.target.value)} type="text" placeholder="Name on card" className="rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none" />
                    </div>
                  </div>
                </div>
                {error ? <p className="rounded-2xl bg-rose-500/10 px-4 py-3 text-sm text-rose-200">{error}</p> : null}
                <button type="submit" disabled={isSubmitting} className="inline-flex w-full items-center justify-center rounded-3xl bg-violet-500 px-6 py-4 text-sm font-semibold text-white transition hover:bg-violet-400 disabled:opacity-60">
                  {isSubmitting ? "Placing order..." : "Place order"}
                </button>
              </div>
              <aside className="rounded-3xl border border-white/10 bg-slate-950/80 p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-violet-300">Order summary</p>
                <div className="mt-6 space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="rounded-3xl bg-slate-900/80 p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-semibold text-white">{item.productName}</p>
                          <p className="text-sm text-slate-400">Qty {item.quantity} • {item.color} • {item.size}</p>
                        </div>
                        <p className="text-sm font-semibold text-white">₹{item.subtotal}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 border-t border-white/10 pt-4">
                  <div className="flex items-center justify-between text-slate-400">
                    <span>Shipping</span>
                    <span>₹{shipping}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-white">
                    <span>Total</span>
                    <span className="text-xl font-semibold">₹{total}</span>
                  </div>
                </div>
              </aside>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
