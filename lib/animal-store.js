// In-memory fallback for local demonstration when MONGODB_URI is not configured.
// Data resets when the development server restarts. Use MongoDB for persistent storage.
const seed = [
  {
    _id: "demo-1", name: "Milo", species: "Dog", breed: "Indie", age: 2, gender: "Male",
    status: "Available", healthStatus: "Healthy", vaccinationStatus: "Complete",
    description: "Friendly, playful and comfortable around people.", imageUrl: "",
    feedingSchedule: "Morning and evening", medicalNotes: ""
  },
  {
    _id: "demo-2", name: "Luna", species: "Cat", breed: "Domestic short hair", age: 1, gender: "Female",
    status: "Under Treatment", healthStatus: "Recovering", vaccinationStatus: "Pending",
    description: "Gentle cat currently receiving care from the shelter team.", imageUrl: "",
    feedingSchedule: "Small meals, three times a day", medicalNotes: "Follow veterinarian's care plan."
  },
  {
    _id: "demo-3", name: "Bruno", species: "Dog", breed: "Mixed breed", age: 4, gender: "Male",
    status: "Adopted", healthStatus: "Healthy", vaccinationStatus: "Complete",
    description: "Calm companion who has found his forever home.", imageUrl: "",
    feedingSchedule: "As advised by adopter", medicalNotes: ""
  }
];

if (!globalThis.animalDemoStore) globalThis.animalDemoStore = seed;

export function getDemoAnimals() {
  return globalThis.animalDemoStore;
}
