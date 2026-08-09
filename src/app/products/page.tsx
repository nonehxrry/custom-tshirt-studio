"use client";

import Link from "next/link";
import { products } from "@/lib/data";

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100 sm:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-violet-300">Shop T-Shirts</p>
            <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">Browse our ready-to-customize T-shirts.</h1>
          </div>
          <Link href="/customize" className="inline-flex items-center justify-center rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400">
            Start Designing
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article key={product.id} className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 p-6 transition hover:-translate-y-1 hover:border-violet-500/30 hover:bg-slate-900/95">
              <div className="relative mb-6 h-72 rounded-[2rem] bg-slate-950 p-4">
                <img src={product.images[0]} alt={product.name} className="h-full w-full rounded-[1.75rem] object-cover" />
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-semibold text-white">{product.name}</h2>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{product.description}</p>
                  </div>
                  <p className="text-xl font-semibold text-white">₹{product.basePrice}</p>
                </div>
                <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.24em] text-slate-500">
                  {product.colors.slice(0, 5).map((color) => (
                    <span key={color} className="rounded-full bg-white/5 px-3 py-1">{color}</span>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between gap-3 text-sm text-slate-400">
                  <div>{product.rating} ★ ({product.reviewCount})</div>
                  <Link href={`/products/${product.slug}`} className="rounded-full bg-violet-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-violet-400">
                    View Product
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
