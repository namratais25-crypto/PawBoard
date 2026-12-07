import { NextResponse } from "next/server";
import { connectDB } from "../../../../lib/mongodb";
import Animal from "../../../../models/Animal";
import { getDemoAnimals } from "../../../../lib/animal-store";
import mongoose from "mongoose";

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    if (!body.name?.trim()) return NextResponse.json({ error: "Animal name is required." }, { status: 400 });
    const clean = {
      name: String(body.name).trim(), species: body.species, breed: String(body.breed || ""),
      age: Math.max(0, Number(body.age) || 0), gender: body.gender || "Unknown",
      status: body.status || "Available", healthStatus: String(body.healthStatus || "Healthy"),
      vaccinationStatus: body.vaccinationStatus || "Not sure", description: String(body.description || ""),
      imageUrl: String(body.imageUrl || ""), feedingSchedule: String(body.feedingSchedule || ""),
      medicalNotes: String(body.medicalNotes || "")
    };
    if (process.env.MONGODB_URI) {
      if (!mongoose.Types.ObjectId.isValid(id)) return NextResponse.json({ error: "Invalid animal ID." }, { status: 400 });
      await connectDB();
      const animal = await Animal.findByIdAndUpdate(id, clean, { new: true, runValidators: true }).lean();
      if (!animal) return NextResponse.json({ error: "Animal not found." }, { status: 404 });
      return NextResponse.json({ animal: { ...animal, _id: String(animal._id) } });
    }
    const animals = getDemoAnimals();
    const index = animals.findIndex(a => a._id === id);
    if (index < 0) return NextResponse.json({ error: "Animal not found." }, { status: 404 });
    animals[index] = { ...animals[index], ...clean };
    return NextResponse.json({ animal: animals[index] });
  } catch (error) {
    return NextResponse.json({ error: "Unable to update animal record." }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    if (process.env.MONGODB_URI) {
      if (!mongoose.Types.ObjectId.isValid(id)) return NextResponse.json({ error: "Invalid animal ID." }, { status: 400 });
      await connectDB();
      const deleted = await Animal.findByIdAndDelete(id);
      if (!deleted) return NextResponse.json({ error: "Animal not found." }, { status: 404 });
      return NextResponse.json({ success: true });
    }
    const animals = getDemoAnimals();
    const index = animals.findIndex(a => a._id === id);
    if (index < 0) return NextResponse.json({ error: "Animal not found." }, { status: 404 });
    animals.splice(index, 1);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Unable to delete animal record." }, { status: 500 });
  }
}
