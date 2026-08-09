"use client";

import Link from "next/link";
import { useAppState } from "@/context/AppStateContext";
import { calculateCustomizationPrice } from "@/lib/pricing";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, clearCart } = useAppState();
  const subtotal = cart.reduce((sum, item) => sum + item.subtotal, 0);
  const shipping = cart.length > 0 ? 99 : 0;
  const total = subtotal + shipping;

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100 sm:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-violet-300">Your cart</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Review your selected custom tees.</h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <button onClick={clearCart} className="rounded-full border border-white/10 bg-slate-900/80 px-5 py-3 text-sm text-white transition hover:border-violet-400">
              Clear cart
            </button>
            <Link href="/products" className="rounded-full bg-violet-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-400">
              Continue shopping
            </Link>
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-10 text-center">
            <p className="text-xl font-semibold text-white">Your cart is empty.</p>
            <p className="mt-3 text-slate-400">Add a customized T-shirt to proceed to checkout.</p>
            <Link href="/products" className="mt-6 inline-flex rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400">
              Shop T-Shirts
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1.5fr_0.8fr]">
            <div className="space-y-4">
              {cart.map((item) => (
                <article key={item.id} className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                    <div className="h-36 w-36 overflow-hidden rounded-3xl bg-slate-950/90">
                      <img src={item.thumbnail} alt={item.productName} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-xl font-semibold text-white">{item.productName}</h2>
                      <p className="mt-2 text-sm text-slate-400">Color: {item.color}</p>
                      <p className="text-sm text-slate-400">Size: {item.size}</p>
                      <p className="mt-3 text-sm leading-6 text-slate-300">Customization items: {item.customization.front.length + item.customization.back.length}</p>
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="rounded-full border border-white/10 px-3 py-2 text-sm">-</button>
                        <span className="min-w-[2rem] text-center text-sm font-semibold">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="rounded-full border border-white/10 px-3 py-2 text-sm">+</button>
                        <button onClick={() => removeFromCart(item.id)} className="rounded-full border border-white/10 px-3 py-2 text-sm text-rose-300">Remove</button>
                      </div>
                    </div>
                    <div className="space-y-2 text-right">
                      <p className="text-sm text-slate-400">Unit price</p>
                      <p className="text-xl font-semibold text-white">₹{item.unitPrice}</p>
                      <p className="text-sm text-slate-400">Total ₹{item.subtotal}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <aside className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-violet-300">Order summary</p>
              <div className="mt-6 space-y-4">
                <div className="flex justify-between text-slate-400"><span>Subtotal</span><span>₹{subtotal}</span></div>
                <div className="flex justify-between text-slate-400"><span>Shipping</span><span>₹{shipping}</span></div>
                <div className="flex justify-between text-white"><span>Total</span><span>₹{total}</span></div>
              </div>
              <Link href="/order" className="mt-8 inline-flex w-full items-center justify-center rounded-3xl bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400">
                Checkout
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
