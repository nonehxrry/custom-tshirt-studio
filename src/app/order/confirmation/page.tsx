"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function OrderConfirmationPage() {
  const [orderId, setOrderId] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setOrderId(params.get("id"));
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-14 text-slate-100 sm:px-10">
      <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-slate-900/80 p-10 text-center">
        <p className="text-sm uppercase tracking-[0.24em] text-violet-300">Order complete</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Thanks for your order.</h1>
        <p className="mt-4 text-slate-400">Your custom tee order is confirmed and will be prepared for shipment shortly.</p>
        {orderId ? (
          <p className="mt-4 text-slate-300">Order reference: <span className="font-semibold text-white">{orderId}</span></p>
        ) : null}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link href="/products" className="rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400">
            Continue shopping
          </Link>
          <Link href="/account" className="rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:border-violet-400">
            View your account
          </Link>
        </div>
      </div>
    </main>
  );
}
