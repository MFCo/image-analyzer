import { GoogleGenAI } from "@google/genai";
import { IMAGE_ANALYSIS_PROMPT } from "@/lib/prompts";
import { NextRequest, NextResponse } from "next/server";

const client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { image } = await req.json();

    if (!image) {
      return NextResponse.json(
        { error: "No image provided" },
        { status: 400 }
      );
    }

    // Extract base64 data and mime type from data URL
    const matches = image.match(/^data:([^;]+);base64,(.+)$/);
    if (!matches) {
      return NextResponse.json(
        { error: "Invalid image format. Expected base64 data URL." },
        { status: 400 }
      );
    }

    const mimeType = matches[1];
    const base64Data = matches[2];

    // Use Interactions API with correct multimodal input format
    const interaction = await client.interactions.create({
      model: "gemini-3.1-flash-lite-preview",
      system_instruction: IMAGE_ANALYSIS_PROMPT,
      input: [
        {
          type: "image",
          data: base64Data,
          mime_type: mimeType,
        },
        {
          type: "text",
          text: "Please analyze this image and describe what you see.",
        },
      ],
    });

    // Extract text from the last output
    const textOutput = (interaction.outputs as any)?.[
      (interaction.outputs as any)?.length - 1
    ]?.text;

    if (!textOutput) {
      return NextResponse.json(
        { description: "Unable to analyze the image. Please try again." },
        { status: 200 }
      );
    }

    return NextResponse.json({
      description: textOutput,
    });
  } catch (error: any) {
    console.error("Image analysis error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to analyze image" },
      { status: 500 }
    );
  }
}
