"use client";

import { notFound } from "next/navigation";
import Link from "next/link";
import { products } from "@/lib/data";
import { useAppState } from "@/context/AppStateContext";

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = products.find((item) => item.slug === params.slug);
  const { setProductColor, setProductSize, setQuantity, resetDesign } = useAppState();

  if (!product) return notFound();

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_0.95fr]">
          <div className="space-y-6 rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <img src={product.images[0]} alt={product.name} className="w-full rounded-[2rem] object-cover" />
            <div className="grid gap-4 sm:grid-cols-2">
              {product.images.slice(1).map((image) => (
                <div key={image} className="overflow-hidden rounded-3xl bg-slate-950 p-2">
                  <img src={image} alt="Product variant" className="h-36 w-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          <section className="space-y-6 rounded-3xl border border-white/10 bg-slate-900/80 p-8">
            <div className="space-y-2">
              <p className="text-sm uppercase tracking-[0.24em] text-violet-300">Product</p>
              <h1 className="text-4xl font-semibold text-white">{product.name}</h1>
              <p className="text-slate-400">{product.description}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-950/80 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-300">Color</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setProductColor(color)}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 transition hover:border-violet-400"
                      style={{ backgroundColor: color }}
                      aria-label={color}
                    >
                      {color === "white" ? <span className="text-slate-950 text-xs font-semibold">W</span> : null}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl bg-slate-950/80 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-300">Size</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setProductSize(size)}
                      className="rounded-2xl border px-4 py-2 text-sm font-semibold transition hover:border-violet-400"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-4 rounded-3xl bg-slate-950/80 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-300">Price</p>
              <p className="text-3xl font-semibold text-white">₹{product.basePrice}</p>
              <p className="text-sm text-slate-400">Base price with customization available in the editor.</p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/customize"
                onClick={() => {
                  resetDesign(product.colors[0] ?? "black");
                  setProductSize(product.sizes[2] ?? "M");
                  setQuantity(1);
                }}
                className="inline-flex items-center justify-center rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
              >
                Customize Now
              </Link>
              <p className="text-sm text-slate-400">Rated {product.rating} ★ from {product.reviewCount} happy customers.</p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
