"use client";

import { useState } from "react";
import { useAnimals } from "../../context/AnimalContext";

export default function AIAssistantPage() {
  const { animals } = useAnimals();
  const [animalId, setAnimalId] = useState("");
  const [question, setQuestion] = useState("Create a simple daily care checklist for this animal. Include feeding, comfort, hygiene and when to contact the shelter veterinarian.");
  const [answer, setAnswer] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const selected = animals.find(a => a._id === animalId);

  const generate = async (event) => {
    event.preventDefault();
    setBusy(true); setError(""); setAnswer("");
    try {
      const response = await fetch("/api/ai", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ animal: selected || null, question })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "AI request failed.");
      setAnswer(data.answer);
    } catch (e) { setError(e.message); }
    finally { setBusy(false); }
  };

  return <main className="container-page max-w-4xl py-8">
    <div className="rounded-3xl bg-gradient-to-br from-[#164f3b] to-[#23825c] p-7 text-white sm:p-9"><p className="text-xs font-bold uppercase tracking-widest text-green-100">Powered by Gemini API</p><h1 className="mt-2 text-3xl font-black">PawBoard AI care assistant ✨</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-green-50">Generate animal profile descriptions, volunteer care checklists and easy-to-read summaries from shelter information.</p></div>
    <form onSubmit={generate} className="card mt-6 space-y-4 p-5 sm:p-7">
      <div><label className="mb-2 block text-sm font-bold">Choose an animal (optional)</label><select className="field" value={animalId} onChange={e => setAnimalId(e.target.value)}><option value="">General animal-care request</option>{animals.map(a => <option key={a._id} value={a._id}>{a.name} — {a.species}</option>)}</select></div>
      {selected && <div className="rounded-xl bg-mint p-4 text-sm"><strong>{selected.name}</strong> · {selected.species} · {selected.age} years · {selected.healthStatus}<p className="mt-1 text-gray-600">{selected.description || "No description available."}</p></div>}
      <div><label className="mb-2 block text-sm font-bold">What would you like the AI to help with?</label><textarea className="field min-h-32" value={question} onChange={e => setQuestion(e.target.value)} required minLength={8} /></div>
      <button disabled={busy || !question.trim()} className="btn-primary w-full sm:w-auto">{busy ? "Generating..." : "✨ Generate AI suggestion"}</button>
      <p className="text-xs leading-5 text-gray-400">AI output is informational only. It must not be used to diagnose an animal, prescribe medicine or replace veterinary advice.</p>
    </form>
    {error && <div role="alert" className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">{error}<p className="mt-1">To enable AI, add GEMINI_API_KEY to your .env.local file and restart the development server. See README.md.</p></div>}
    {answer && <section className="card mt-6 p-5 sm:p-7"><div className="flex items-center gap-2"><span className="text-2xl">✨</span><h2 className="text-xl font-extrabold">AI-generated suggestion</h2></div><div className="mt-4 whitespace-pre-wrap text-sm leading-7 text-gray-700">{answer}</div></section>}
  </main>;
}
