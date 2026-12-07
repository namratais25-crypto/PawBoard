
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { animal, question } = await request.json();

    if (!question || typeof question !== "string" || question.trim().length < 8) {
      return NextResponse.json(
        { error: "Please enter a more detailed request." },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "Gemini API key is missing from .env.local." },
        { status: 503 }
      );
    }

    const animalDetails = animal
      ? `
Animal profile:
Name: ${animal.name}
Species: ${animal.species}
Breed: ${animal.breed || "Not specified"}
Age: ${animal.age} years
Shelter status: ${animal.status}
Health status: ${animal.healthStatus}
Vaccination status: ${animal.vaccinationStatus}
Description: ${animal.description || "Not specified"}
Feeding schedule: ${animal.feedingSchedule || "Not specified"}
Medical notes: ${animal.medicalNotes || "Not specified"}
`
      : "No specific animal profile was selected.";

    const prompt = `You are PawBoard, a careful assistant for animal shelter staff and volunteers.

Help with practical, general animal shelter communication and organization.

${animalDetails}

User request: ${question}

Rules:
- Give a clear, structured and concise answer.
- Never diagnose an animal or prescribe medication or doses.
- For illness, injury, poisoning or emergencies, advise contacting a veterinarian promptly.
- Do not invent facts about the animal.
- Remind staff to follow shelter veterinarian instructions.`;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 900
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API Error:", data);

      return NextResponse.json(
        {
          error: data.error?.message || "Gemini request failed.",
          code: data.error?.status || "UNKNOWN"
        },
        { status: response.status }
      );
    }

    const answer = data.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || "")
      .join("\n")
      .trim();

    if (!answer) {
      return NextResponse.json(
        { error: "Gemini returned an empty response." },
        { status: 502 }
      );
    }

    return NextResponse.json({ answer });

  } catch (error) {
    console.error("PawBoard AI Error:", error);

    return NextResponse.json(
      { error: error.message || "Unknown server error." },
      { status: 500 }
    );
  }
}
