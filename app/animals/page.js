"use client";

import { useMemo, useState } from "react";
import AnimalCard from "../../components/AnimalCard";
import AnimalForm from "../../components/AnimalForm";
import { useAnimals } from "../../context/AnimalContext";

export default function AnimalsPage() {
  const { animals, loading, error, createAnimal, updateAnimal, deleteAnimal } = useAnimals();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(() => animals.filter(a => {
    const matchesQuery = `${a.name} ${a.species} ${a.breed}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (filter === "All" || a.status === filter);
  }), [animals, query, filter]);

  const save = async (values) => {
    setBusy(true);
    try {
      if (editing) await updateAnimal(editing._id, values);
      else await createAnimal(values);
      setShowForm(false); setEditing(null);
    } finally { setBusy(false); }
  };

  const remove = async (animal) => {
    if (!window.confirm(`Delete ${animal.name}'s record? This cannot be undone.`)) return;
    try { await deleteAnimal(animal._id); }
    catch (e) { alert(e.message); }
  };

  return (
    <main className="container-page py-8">
      <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-bold uppercase tracking-widest text-forest">Shelter database</p><h1 className="mt-1 text-3xl font-black">Animal records</h1><p className="mt-2 text-sm text-gray-500">Create, view, update and delete animal profiles.</p></div><button onClick={() => { setEditing(null); setShowForm(true); }} className="btn-primary">＋ Add animal</button></div>
      {error && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row"><input className="field flex-1" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by name, species or breed..." /><select className="field sm:max-w-56" value={filter} onChange={e => setFilter(e.target.value)}><option>All</option><option>Available</option><option>Under Treatment</option><option>Adopted</option></select></div>
      <p className="mt-4 text-sm text-gray-500">{filtered.length} animal record(s)</p>
      {loading ? <p className="py-12 text-center text-gray-500">Loading...</p> : filtered.length ? <div className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{filtered.map(animal => <AnimalCard key={animal._id} animal={animal} showActions onEdit={a => { setEditing(a); setShowForm(true); }} onDelete={remove} />)}</div> : <div className="card mt-4 p-10 text-center"><div className="text-4xl">🔎</div><h3 className="mt-3 font-bold">No matching animals</h3><p className="mt-1 text-sm text-gray-500">Try another search or add a new animal.</p></div>}
      {showForm && <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/50 p-4 sm:items-center"><div className="my-5 w-full max-w-2xl rounded-2xl bg-white p-5 shadow-2xl sm:p-7"><div className="mb-5"><p className="text-xs font-bold uppercase tracking-widest text-forest">Animal profile</p><h2 className="mt-1 text-2xl font-extrabold">{editing ? "Edit animal" : "Add a new animal"}</h2></div><AnimalForm initialAnimal={editing} onSubmit={save} onCancel={() => { setShowForm(false); setEditing(null); }} busy={busy} /></div></div>}
    </main>
  );
}
