"use client";

import { useEffect, useState } from "react";

const empty = {
  name: "", species: "Dog", breed: "", age: "1", gender: "Unknown", status: "Available",
  healthStatus: "Healthy", vaccinationStatus: "Not sure", description: "", imageUrl: "",
  feedingSchedule: "", medicalNotes: ""
};

export default function AnimalForm({ initialAnimal, onSubmit, onCancel, busy }) {
  const [form, setForm] = useState(empty);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (initialAnimal) setForm({ ...empty, ...initialAnimal, age: String(initialAnimal.age ?? 0) });
    else setForm(empty);
    setFormError("");
  }, [initialAnimal]);

  const change = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    if (!form.name.trim()) return setFormError("Please enter the animal's name.");
    if (form.age === "" || Number(form.age) < 0) return setFormError("Please enter a valid age.");
    setFormError("");
    try {
      await onSubmit({ ...form, name: form.name.trim(), age: Number(form.age) });
    } catch (error) {
      setFormError(error.message);
    }
  };

  const input = (label, name, type = "text", options = null) => (
    <label className="block"><span className="mb-1.5 block text-sm font-semibold text-gray-700">{label}</span>
      {options ? <select className="field" name={name} value={form[name]} onChange={change}>{options.map(v => <option key={v} value={v}>{v}</option>)}</select>
        : <input className="field" name={name} type={type} min={type === "number" ? "0" : undefined} value={form[name]} onChange={change} />}
    </label>
  );

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {input("Animal name *", "name")}
        {input("Species", "species", "text", ["Dog", "Cat", "Other"])}
        {input("Breed", "breed")}
        {input("Age (years)", "age", "number")}
        {input("Gender", "gender", "text", ["Unknown", "Male", "Female"])}
        {input("Shelter status", "status", "text", ["Available", "Under Treatment", "Adopted"])}
        {input("Health status", "healthStatus")}
        {input("Vaccination", "vaccinationStatus", "text", ["Not sure", "Pending", "Complete"])}
      </div>
      {input("Photo URL (optional)", "imageUrl", "url")}
      <label className="block"><span className="mb-1.5 block text-sm font-semibold text-gray-700">Description</span><textarea className="field min-h-20" name="description" value={form.description} onChange={change} placeholder="Personality, rescue background, special notes..." /></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className="mb-1.5 block text-sm font-semibold text-gray-700">Feeding schedule</span><textarea className="field min-h-20" name="feedingSchedule" value={form.feedingSchedule} onChange={change} placeholder="e.g. 8 AM and 6 PM" /></label>
        <label className="block"><span className="mb-1.5 block text-sm font-semibold text-gray-700">Medical notes</span><textarea className="field min-h-20" name="medicalNotes" value={form.medicalNotes} onChange={change} placeholder="Veterinarian-approved notes..." /></label>
      </div>
      {formError && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{formError}</p>}
      <div className="flex flex-wrap justify-end gap-2 border-t border-gray-100 pt-4">
        <button type="button" onClick={onCancel} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-bold text-gray-600">Cancel</button>
        <button disabled={busy} className="btn-primary" type="submit">{busy ? "Saving..." : initialAnimal ? "Save changes" : "Add animal"}</button>
      </div>
    </form>
  );
}
