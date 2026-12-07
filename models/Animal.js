import mongoose from "mongoose";

const AnimalSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    species: { type: String, required: true, enum: ["Dog", "Cat", "Other"] },
    breed: { type: String, default: "" },
    age: { type: Number, min: 0, default: 0 },
    gender: { type: String, enum: ["Male", "Female", "Unknown"], default: "Unknown" },
    status: { type: String, enum: ["Available", "Under Treatment", "Adopted"], default: "Available" },
    healthStatus: { type: String, default: "Healthy" },
    vaccinationStatus: { type: String, enum: ["Complete", "Pending", "Not sure"], default: "Not sure" },
    description: { type: String, default: "" },
    imageUrl: { type: String, default: "" },
    feedingSchedule: { type: String, default: "" },
    medicalNotes: { type: String, default: "" }
  },
  { timestamps: true }
);

export default mongoose.models.Animal || mongoose.model("Animal", AnimalSchema);
