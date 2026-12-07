import Link from "next/link";

function statusStyle(status) {
  if (status === "Available") return "bg-green-100 text-green-800";
  if (status === "Under Treatment") return "bg-amber-100 text-amber-800";
  return "bg-slate-100 text-slate-700";
}

export default function AnimalCard({ animal, onEdit, onDelete, showActions = false }) {
  return (
    <article className="card overflow-hidden">
      <div className="relative grid h-40 place-items-center bg-gradient-to-br from-mint to-green-50 text-6xl">
        {animal.imageUrl ? <img src={animal.imageUrl} alt={animal.name} className="h-full w-full object-cover" /> : animal.species === "Cat" ? "🐱" : animal.species === "Dog" ? "🐶" : "🐾"}
        <span className={`badge absolute right-3 top-3 ${statusStyle(animal.status)}`}>{animal.status}</span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div><h3 className="text-lg font-extrabold">{animal.name}</h3><p className="text-sm text-gray-500">{animal.breed || animal.species} · {animal.age} {Number(animal.age) === 1 ? "year" : "years"}</p></div>
          <span className="rounded-lg bg-gray-50 px-2 py-1 text-xs text-gray-500">{animal.gender}</span>
        </div>
        <p className="mt-3 line-clamp-2 min-h-10 text-sm leading-5 text-gray-600">{animal.description || "No description added yet."}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="badge bg-blue-50 text-blue-700">💉 {animal.vaccinationStatus}</span>
          <span className="badge bg-purple-50 text-purple-700">♡ {animal.healthStatus}</span>
        </div>
        {showActions ? <div className="mt-4 flex gap-2"><button onClick={() => onEdit(animal)} className="btn-secondary flex-1 text-sm">Edit</button><button onClick={() => onDelete(animal)} className="rounded-lg border border-red-100 px-3 text-sm font-bold text-red-600 hover:bg-red-50">Delete</button></div> : <Link href="/adoption" className="mt-4 inline-block text-sm font-bold text-forest hover:underline">View adoption board →</Link>}
      </div>
    </article>
  );
}
