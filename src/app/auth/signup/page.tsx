"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await signup(name, email, password);
      router.push("/account");
    } catch (err: any) {
      setError(err.message || "Unable to create account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-14 text-slate-100 sm:px-10">
      <div className="mx-auto max-w-md space-y-6 rounded-3xl border border-white/10 bg-slate-900/80 p-8">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.24em] text-violet-300">Create account</p>
          <h1 className="text-3xl font-semibold text-white">Register and save your designs.</h1>
          <p className="text-slate-400">Create a secure account to store orders, save designs, and access order history.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm text-slate-300">Full name</label>
            <input value={name} onChange={(event) => setName(event.target.value)} required className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-violet-400" />
          </div>
          <div>
            <label className="mb-2 block text-sm text-slate-300">Email</label>
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-violet-400" />
          </div>
          <div>
            <label className="mb-2 block text-sm text-slate-300">Password</label>
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-violet-400" />
          </div>
          {error ? <p className="rounded-2xl bg-rose-500/10 px-4 py-3 text-sm text-rose-200">{error}</p> : null}
          <button type="submit" disabled={loading} className="w-full rounded-3xl bg-violet-500 px-5 py-3 text-base font-semibold text-white transition hover:bg-violet-400 disabled:opacity-60">
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>
        <p className="text-center text-sm text-slate-400">
          Already have an account? <a href="/auth/login" className="text-violet-400 hover:text-violet-300">Sign in</a>
        </p>
      </div>
    </main>
  );
}
