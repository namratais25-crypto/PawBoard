import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import Animal from "../../../models/Animal";
import { getDemoAnimals } from "../../../lib/animal-store";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    if (process.env.MONGODB_URI) {
      await connectDB();
      const animals = await Animal.find({}).sort({ createdAt: -1 }).lean();
      return NextResponse.json({ animals: animals.map(a => ({ ...a, _id: String(a._id) })) });
    }
    return NextResponse.json({ animals: getDemoAnimals() });
  } catch (error) {
    return NextResponse.json({ error: "Database connection failed. Check MONGODB_URI." }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (!body.name?.trim() || !["Dog", "Cat", "Other"].includes(body.species)) {
      return NextResponse.json({ error: "Animal name and a valid species are required." }, { status: 400 });
    }
    const clean = {
      name: String(body.name).trim(), species: body.species, breed: String(body.breed || ""),
      age: Math.max(0, Number(body.age) || 0), gender: body.gender || "Unknown",
      status: body.status || "Available", healthStatus: String(body.healthStatus || "Healthy"),
      vaccinationStatus: body.vaccinationStatus || "Not sure", description: String(body.description || ""),
      imageUrl: String(body.imageUrl || ""), feedingSchedule: String(body.feedingSchedule || ""),
      medicalNotes: String(body.medicalNotes || "")
    };
    if (process.env.MONGODB_URI) {
      await connectDB();
      const animal = await Animal.create(clean);
      return NextResponse.json({ animal: { ...animal.toObject(), _id: String(animal._id) } }, { status: 201 });
    }
    const animal = { ...clean, _id: `demo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, createdAt: new Date().toISOString() };
    getDemoAnimals().unshift(animal);
    return NextResponse.json({ animal }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Unable to create animal record." }, { status: 500 });
  }
}
