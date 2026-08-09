"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

type OrderPreview = {
  id: string;
  total: number;
  status: string;
  createdAt: string;
  items: Array<{ id: string; productName: string; quantity: number; subtotal: number }>;
};

export default function AccountPage() {
  const { user, loading } = useAuth();
  const [orders, setOrders] = useState<OrderPreview[]>([]);
  const [isLoadingOrders, setIsLoadingOrders] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    setIsLoadingOrders(true);
    fetch("/api/orders", { headers: { Authorization: `Bearer ${localStorage.getItem("custom-tshirt-token")}` } })
      .then(async (res) => {
        if (!res.ok) {
          const data = await res.json().catch(() => null);
          throw new Error(data?.message ?? "Unable to load orders.");
        }
        return res.json();
      })
      .then((data) => {
        setOrders(data.orders || []);
      })
      .catch((error) => {
        setFetchError(error.message);
      })
      .finally(() => setIsLoadingOrders(false));
  }, [user]);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 px-6 py-14 text-slate-100 sm:px-10">
        <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-slate-900/80 p-10 text-center">Loading your account...</div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-slate-950 px-6 py-14 text-slate-100 sm:px-10">
        <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-slate-900/80 p-10 text-center">
          <p className="text-lg font-semibold text-white">You are not signed in.</p>
          <p className="mt-3 text-slate-400">Sign in to view your orders and saved designs.</p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/auth/login" className="rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400">
              Login
            </Link>
            <Link href="/auth/signup" className="rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:border-violet-400">
              Sign up
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100 sm:px-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-8">
          <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-violet-300">Account</p>
              <h1 className="mt-2 text-4xl font-semibold text-white">Welcome back, {user.name}.</h1>
              <p className="mt-3 text-slate-400">Review order status, saved designs, and checkout faster with your account.</p>
            </div>
            <div className="rounded-3xl bg-slate-950/80 p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Profile</p>
              <p className="mt-4 text-lg font-semibold text-white">{user.name}</p>
              <p className="text-sm text-slate-400">{user.email}</p>
            </div>
          </div>
        </div>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-violet-300">Orders</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">Your recent orders</h2>
              </div>
              <span className="rounded-full bg-slate-950/80 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-400">
                {orders.length} orders
              </span>
            </div>
            {isLoadingOrders ? (
              <p className="text-slate-400">Loading orders...</p>
            ) : fetchError ? (
              <p className="text-rose-300">{fetchError}</p>
            ) : orders.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-white/10 p-10 text-center text-slate-400">
                <p>No orders found yet.</p>
                <Link href="/products" className="mt-6 inline-flex rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400">
                  Shop new designs
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <article key={order.id} className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="font-semibold text-white">Order {order.id.slice(0, 8).toUpperCase()}</p>
                        <p className="text-sm text-slate-400">{new Date(order.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div className="flex flex-wrap gap-2 text-sm">
                        <span className="rounded-full bg-violet-500/10 px-3 py-1 text-violet-200">{order.status}</span>
                        <span className="rounded-full bg-slate-900/80 px-3 py-1 text-slate-400">₹{order.total}</span>
                      </div>
                    </div>
                    <div className="mt-4 grid gap-3">
                      {order.items.map((item) => (
                        <div key={item.id} className="rounded-3xl bg-slate-900/90 p-4">
                          <div className="flex items-center justify-between gap-3 text-sm text-slate-300">
                            <span>{item.productName}</span>
                            <span>Qty {item.quantity}</span>
                          </div>
                          <p className="mt-2 text-xs text-slate-500">Item total ₹{item.subtotal}</p>
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
          <aside className="rounded-3xl border border-white/10 bg-slate-900/80 p-8">
            <p className="text-sm uppercase tracking-[0.24em] text-violet-300">Quick actions</p>
            <div className="mt-6 space-y-4">
              <Link href="/products" className="block rounded-3xl bg-violet-500 px-5 py-4 text-center text-sm font-semibold text-white transition hover:bg-violet-400">
                Shop T-shirts
              </Link>
              <Link href="/customize" className="block rounded-3xl border border-white/10 px-5 py-4 text-center text-sm font-semibold text-white transition hover:border-violet-400">
                Customize a new design
              </Link>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
