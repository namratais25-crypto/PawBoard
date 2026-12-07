"use client";

import Link from "next/link";
import { useAnimals } from "../context/AnimalContext";
import AnimalCard from "../components/AnimalCard";

export default function DashboardPage() {
  const { animals, loading, error } = useAnimals();
  const available = animals.filter(a => a.status === "Available").length;
  const treatment = animals.filter(a => a.status === "Under Treatment").length;
  const adopted = animals.filter(a => a.status === "Adopted").length;
  const stats = [
    ["Total animals", animals.length, "🐾", "bg-green-50"],
    ["Available for adoption", available, "🏡", "bg-blue-50"],
    ["Under treatment", treatment, "♡", "bg-amber-50"],
    ["Successfully adopted", adopted, "♥", "bg-purple-50"]
  ];
  return (
    <main className="container-page py-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#155b42] to-[#23825c] p-7 text-white shadow-soft sm:p-10">
        <div className="relative z-10 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-green-100">A better way to care</p>
          <h1 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">Every paw deserves a safe place.</h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-green-50 sm:text-base">Manage rescued animals, keep care information updated and help every animal find a loving home.</p>
          <div className="mt-6 flex flex-wrap gap-3"><Link href="/animals" className="rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-forest">＋ Add an animal</Link><Link href="/adoption" className="rounded-xl border border-white/40 px-5 py-3 text-sm font-bold text-white">Explore adoption board →</Link></div>
        </div>
        <div className="absolute -right-8 -top-10 hidden text-[220px] opacity-15 md:block">🐕</div>
      </section>

      <div className="mt-8 flex flex-wrap items-end justify-between gap-3"><div><p className="text-sm font-bold text-forest">SHELTER OVERVIEW</p><h2 className="mt-1 text-2xl font-extrabold">Dashboard</h2><p className="mt-1 text-sm text-gray-500">A quick view of the shelter's current records.</p></div><Link href="/animals" className="text-sm font-bold text-forest">Manage records →</Link></div>
      {error && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <section className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value, emoji, color]) => <div key={label} className="card flex items-center gap-4 p-5"><div className={`grid h-12 w-12 place-items-center rounded-2xl text-2xl ${color}`}>{emoji}</div><div><p className="text-sm text-gray-500">{label}</p><p className="mt-1 text-2xl font-black">{loading ? "…" : value}</p></div></div>)}
      </section>
      <section className="mt-9">
        <div className="mb-4 flex items-center justify-between"><div><h2 className="text-xl font-extrabold">Recently listed animals</h2><p className="mt-1 text-sm text-gray-500">Latest animal profiles in the shelter.</p></div><Link href="/animals" className="text-sm font-bold text-forest">View all →</Link></div>
        {loading ? <p className="py-10 text-center text-gray-500">Loading animal records...</p> : animals.length ? <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{animals.slice(0, 3).map(animal => <AnimalCard key={animal._id} animal={animal} />)}</div> : <div className="card p-8 text-center"><p className="text-4xl">🐾</p><h3 className="mt-3 font-bold">No animal records yet</h3><p className="mt-1 text-sm text-gray-500">Add your first rescued animal to get started.</p><Link href="/animals" className="btn-primary mt-4">Add first animal</Link></div>}
      </section>
      <section className="mt-8 grid gap-4 md:grid-cols-2">
        <Link href="/care" className="card flex items-center gap-4 p-5 transition hover:-translate-y-1"><span className="text-3xl">📋</span><span><strong className="block">Daily care board</strong><span className="text-sm text-gray-500">Review feeding and care notes</span></span><span className="ml-auto">→</span></Link>
        <Link href="/ai-assistant" className="card flex items-center gap-4 p-5 transition hover:-translate-y-1"><span className="text-3xl">✨</span><span><strong className="block">AI care assistant</strong><span className="text-sm text-gray-500">Generate helpful care summaries</span></span><span className="ml-auto">→</span></Link>
      </section>
      <p className="pb-4 pt-10 text-center text-xs text-gray-400">PawBoard · Smart Digital Information Board for Animal Shelters</p>
    </main>
  );
}
