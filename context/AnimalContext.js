"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

const AnimalContext = createContext(null);

export function AnimalProvider({ children }) {
  const [animals, setAnimals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refreshAnimals = useCallback(async () => {
    try {
      setError("");
      const response = await fetch("/api/animals", { cache: "no-store" });
      if (!response.ok) throw new Error("Could not load animal records.");
      const data = await response.json();
      setAnimals(data.animals || []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { refreshAnimals(); }, [refreshAnimals]);

  const createAnimal = async (animal) => {
    const response = await fetch("/api/animals", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(animal)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Unable to add animal.");
    await refreshAnimals();
    return data.animal;
  };

  const updateAnimal = async (id, animal) => {
    const response = await fetch(`/api/animals/${id}`, {
      method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(animal)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Unable to update animal.");
    await refreshAnimals();
  };

  const deleteAnimal = async (id) => {
    const response = await fetch(`/api/animals/${id}`, { method: "DELETE" });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Unable to delete animal.");
    await refreshAnimals();
  };

  return (
    <AnimalContext.Provider value={{ animals, loading, error, refreshAnimals, createAnimal, updateAnimal, deleteAnimal }}>
      {children}
    </AnimalContext.Provider>
  );
}

export function useAnimals() {
  const context = useContext(AnimalContext);
  if (!context) throw new Error("useAnimals must be used inside AnimalProvider.");
  return context;
}
