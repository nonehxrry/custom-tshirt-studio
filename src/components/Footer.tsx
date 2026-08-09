export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/95 py-8">
      <div className="mx-auto max-w-7xl px-6 text-sm text-slate-400 sm:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} LV8 Tees. Built for a production-ready customization experience.</p>
          <div className="flex flex-wrap gap-4">
            <a href="/products" className="hover:text-white">Products</a>
            <a href="/customize" className="hover:text-white">Customize</a>
            <a href="/account" className="hover:text-white">Account</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
