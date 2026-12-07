"use client";

import { useAnimals } from "../../context/AnimalContext";

export default function CarePage() {
  const { animals, loading } = useAnimals();
  const active = animals.filter(a => a.status !== "Adopted");
  return <main className="container-page py-8">
    <p className="text-sm font-bold uppercase tracking-widest text-forest">Volunteer workspace</p><h1 className="mt-1 text-3xl font-black">Daily care information board</h1><p className="mt-2 text-sm text-gray-500">A quick reference for feeding routines and shelter care notes.</p>
    <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {loading ? <p>Loading care information...</p> : active.map(animal => <article key={animal._id} className="card p-5"><div className="flex items-center justify-between"><h2 className="text-lg font-extrabold">{animal.name}</h2><span className="text-2xl">{animal.species === "Cat" ? "🐈" : "🐕"}</span></div><p className="mt-1 text-xs font-bold uppercase tracking-wider text-forest">{animal.status}</p><div className="mt-4 rounded-xl bg-mint p-3"><p className="text-xs font-bold uppercase text-forest">Feeding schedule</p><p className="mt-1 text-sm text-gray-700">{animal.feedingSchedule || "Not provided. Check with the shelter coordinator."}</p></div><div className="mt-3 rounded-xl bg-amber-50 p-3"><p className="text-xs font-bold uppercase text-amber-800">Medical / care notes</p><p className="mt-1 text-sm text-gray-700">{animal.medicalNotes || "No additional notes."}</p></div><p className="mt-3 text-xs text-gray-400">Health status: {animal.healthStatus} · Vaccination: {animal.vaccinationStatus}</p></article>)}
    </div>
    <p className="mt-7 rounded-xl border border-amber-100 bg-amber-50 p-4 text-sm text-amber-900">Care information is a coordination aid only. Volunteers must follow instructions from the shelter coordinator and qualified veterinarian.</p>
  </main>;
}
