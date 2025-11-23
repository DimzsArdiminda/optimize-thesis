import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

const ai = new GoogleGenAI({
  apiKey:
    process.env.GOOGLE_AI_API_KEY || "AIzaSyBkoTZeyf1k8c47lSw_mbOV61PG2V4aHBM",
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message } = body;

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const response = await ai.models.generateContentStream({
      model: "gemini-2.5-flash",
      contents: message + " carikan pekerjaan yang sesuai untuk saya",
    });

    // Collect the stream
    let fullText = "";
    for await (const chunk of response) {
      fullText += chunk.text;
    }

    return NextResponse.json({
      success: true,
      result: fullText,
    });
  } catch (error) {
    console.error("Error generating AI message:", error);
    return NextResponse.json(
      { 
        error: "Failed to generate AI response",
        message: error instanceof Error ? error.message : "Unknown error"
      },
      { status: 500 }
    );
  }
}

// Optional: GET method untuk testing
export async function GET() {
  return NextResponse.json({
    message: "API is working. Use POST method with { message: 'your text' }",
  });
}
