import Link from "next/link";

const templates = [
  {
    name: "Minimal Logo",
    description: "A clean tee with a bold logo and subtle accent.",
    accent: "Violet",
  },
  {
    name: "Retro Badge",
    description: "Vintage-inspired design with soft gradients.",
    accent: "Amber",
  },
  {
    name: "Street Art",
    description: "A modern graphic layout for bold statements.",
    accent: "Sky",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.25),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.18),_transparent_30%),#020617] px-6 py-10 text-slate-100 sm:px-10">
      <div className="mx-auto max-w-7xl">
        <section className="rounded-3xl border border-white/10 bg-slate-950/80 p-8 shadow-[0_25px_120px_-45px_rgba(30,41,59,0.75)] backdrop-blur-xl sm:p-12">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-6">
              <span className="inline-flex rounded-full bg-violet-500/15 px-4 py-1 text-sm font-semibold uppercase tracking-[0.24em] text-violet-200">
                Custom T-Shirt Studio
              </span>
              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  Build your next favorite tee with fast, modern design tools.
                </h1>
                <p className="max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                  Choose a style, customize colors and artwork, and preview your T-shirt instantly. Launch your next drop with a polished product page and seamless purchase experience.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="#templates"
                  className="inline-flex items-center justify-center rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
                >
                  Browse Templates
                </a>
                <a
                  href="#preview"
                  className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-white/25 hover:bg-white/10"
                >
                  View Preview
                </a>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/40">
              <div className="mb-4 flex items-center justify-between rounded-3xl bg-slate-950/90 px-4 py-3 text-sm text-slate-300">
                <span>Preview Board</span>
                <span className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.20em] text-slate-400">
                  Live
                </span>
              </div>
              <div className="relative flex h-[320px] items-center justify-center rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 px-8 py-10">
                <div className="absolute inset-x-6 top-6 h-20 rounded-full bg-white/5 blur-2xl" />
                <div className="relative flex h-full w-full max-w-[260px] items-center justify-center">
                  <div className="relative h-[260px] w-[220px] rounded-[2rem] bg-slate-100 shadow-[inset_0_0_0_1px_rgba(15,23,42,0.2)]">
                    <div className="absolute inset-x-6 top-8 h-24 rounded-3xl bg-violet-500/15" />
                    <div className="absolute inset-x-8 top-16 rounded-2xl border border-white/10 bg-slate-950/10 p-3 text-center text-sm text-white/90">
                      <p className="font-semibold">Bold Studio</p>
                      <p className="mt-2 text-xs text-slate-300">Create your brand-ready statement tee.</p>
                    </div>
                  </div>
                  <div className="absolute -bottom-5 left-1/2 h-2 w-28 -translate-x-1/2 rounded-full bg-slate-400/20 blur-sm" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="templates" className="mt-16 space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-violet-300">Design templates</p>
              <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                Pick a starting point and customize from there.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              Every template includes an editable layout, color palette, and preview mode so you can launch faster and iterate with confidence.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {templates.map((template) => (
              <article key={template.name} className="group rounded-3xl border border-white/10 bg-slate-900/80 p-6 transition hover:-translate-y-1 hover:border-violet-500/30 hover:bg-slate-900/95">
                <div className="mb-4 h-40 rounded-3xl bg-gradient-to-br from-slate-800 to-slate-950 p-4 text-slate-300">
                  <div className="flex h-full flex-col justify-between rounded-3xl border border-white/5 bg-white/5 p-4">
                    <span className="text-xs uppercase tracking-[0.28em] text-slate-400">{template.accent}</span>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-white">{template.name}</p>
                    </div>
                  </div>
                </div>
                <p className="mb-5 text-sm leading-7 text-slate-400">{template.description}</p>
                <Link href={`/customize?template=${encodeURIComponent(template.name)}`} className="inline-flex items-center justify-center rounded-full bg-violet-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-400">
                  Start with {template.name}
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section id="preview" className="mt-16 rounded-3xl border border-white/10 bg-slate-950/80 p-8 shadow-[0_30px_120px_-60px_rgba(15,23,42,0.8)] sm:p-12">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-violet-300">Preview mode</p>
              <h3 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                See your T-shirt design before you publish.
              </h3>
              <p className="mt-5 max-w-xl text-base leading-8 text-slate-400">
                The preview includes fabric color, artwork placement, and a polished product card layout for your customers.
              </p>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6">
              <div className="mb-5 flex items-center justify-between rounded-3xl bg-slate-950/90 px-4 py-3 text-sm text-slate-300">
                <span>Live preview</span>
                <span className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.18em] text-slate-400">
                  Ready
                </span>
              </div>
              <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-950/90 p-5">
                <div className="flex items-center justify-between rounded-3xl bg-slate-900/95 p-4">
                  <div>
                    <p className="text-sm text-slate-400">Selected tee</p>
                    <p className="text-lg font-semibold text-white">Midnight Logo Shirt</p>
                  </div>
                  <span className="rounded-full bg-violet-500/15 px-3 py-1 text-xs uppercase tracking-[0.24em] text-violet-200">
                    Black
                  </span>
                </div>
                <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-6 text-center text-slate-300">
                  <div className="mx-auto mb-5 h-36 w-36 rounded-full bg-slate-800/90" />
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Preview snapshot</p>
                  <p className="mt-3 text-sm leading-7 text-slate-400">A realistic mockup guide helps you place logos, slogans, and artwork accurately.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
