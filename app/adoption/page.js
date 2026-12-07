"use client";

import { useState } from "react";
import { useAnimals } from "../../context/AnimalContext";
import AnimalCard from "../../components/AnimalCard";

export default function AdoptionPage() {
  const { animals, loading } = useAnimals();
  const [search, setSearch] = useState("");
  const available = animals.filter(a => a.status === "Available" && `${a.name} ${a.species} ${a.breed}`.toLowerCase().includes(search.toLowerCase()));
  return <main className="container-page py-8">
    <div className="rounded-3xl bg-mint p-7 sm:p-9"><p className="text-xs font-bold uppercase tracking-widest text-forest">Find your new best friend</p><h1 className="mt-2 text-3xl font-black">Adoption information board</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-gray-600">Meet animals currently marked as available at the shelter. Contact the shelter team to learn about their needs and adoption process.</p></div>
    <div className="mt-7 flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-xl font-extrabold">Looking for a home</h2><p className="text-sm text-gray-500">{available.length} animal(s) currently available</p></div><input className="field sm:max-w-72" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search animals..." /></div>
    {loading ? <p className="py-12 text-center text-gray-500">Loading...</p> : available.length ? <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{available.map(a => <AnimalCard key={a._id} animal={a} />)}</div> : <div className="card mt-5 p-10 text-center"><div className="text-4xl">🐾</div><p className="mt-3 font-bold">No animals available right now</p><p className="mt-1 text-sm text-gray-500">Please check again later.</p></div>}
    <p className="mt-8 rounded-xl border border-amber-100 bg-amber-50 p-4 text-sm leading-6 text-amber-900">Adoption note: This board is a demonstration. A real shelter should verify adopter details, arrange a meeting and follow its official adoption policy before confirming an adoption.</p>
  </main>;
}
