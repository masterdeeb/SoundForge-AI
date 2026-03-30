import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

async function generateContentWithFallback(ai: GoogleGenAI, contents: any) {
  const models = [
    "gemini-3.1-pro-preview",
    "gemini-3-pro-preview",
    "gemini-3-flash-preview"
  ];
  
  let lastError;
  for (const model of models) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents,
      });
      if (response.text) return response.text.trim();
    } catch (error: any) {
      console.warn(`Model ${model} failed:`, error.message);
      lastError = error;
      // Continue to the next model
    }
  }
  throw lastError || new Error("All Gemini models failed");
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const prompt = formData.get("prompt") as string;
    const duration = formData.get("duration") as string;
    const isLoop = formData.get("isLoop") === "true";
    const enhancePrompt = formData.get("enhancePrompt") === "true";
    const file = formData.get("file") as File | null;
    
    if (!prompt && !file) {
      return NextResponse.json({ error: "Prompt or file is required" }, { status: 400 });
    }

    const customApiKey = formData.get("customApiKey") as string | null;
    const elevenLabsApiKey = customApiKey || process.env.NEXT_PUBLIC_ELEVENLABS_API_KEY;
    if (!elevenLabsApiKey) {
      return NextResponse.json({ error: "ElevenLabs API key is not configured. Please add NEXT_PUBLIC_ELEVENLABS_API_KEY to your secrets or provide a custom key." }, { status: 500 });
    }

    let finalPrompt = prompt || "";
    const geminiApiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

    // Use Gemini for analysis and/or prompt enhancement
    if (geminiApiKey && geminiApiKey !== "MY_GEMINI_API_KEY" && (file || enhancePrompt)) {
      try {
        const ai = new GoogleGenAI({ apiKey: geminiApiKey });
        let contents: any;

        if (file) {
          const arrayBuffer = await file.arrayBuffer();
          const buffer = Buffer.from(arrayBuffer);
          const base64Data = buffer.toString("base64");

          let textPrompt = `Analyze this audio file and describe its sound characteristics in detail. Focus on the mood, instruments, effects, and overall vibe. Then, combine this description with the following user prompt to create a comprehensive prompt for a sound effect generator: "${prompt}". Return ONLY the combined prompt, nothing else.`;
          
          if (enhancePrompt) {
            textPrompt = `Analyze this audio file and describe its sound characteristics in detail. Focus on the mood, instruments, effects, and overall vibe. Then, combine this description with the following user prompt and ENHANCE it to be highly descriptive, professional, and perfect for a text-to-sound-effect AI model: "${prompt}". Return ONLY the enhanced combined prompt, nothing else.`;
          }

          contents = {
            parts: [
              {
                inlineData: {
                  data: base64Data,
                  mimeType: file.type || "audio/mpeg",
                },
              },
              { text: textPrompt },
            ],
          };
        } else if (enhancePrompt) {
          contents = {
            parts: [
              { text: `Enhance the following prompt to make it highly detailed, professional, and perfect for a text-to-sound-effect AI model. Add descriptive keywords about acoustics, mood, and texture. Return ONLY the enhanced prompt, nothing else. Original prompt: "${prompt}"` }
            ]
          };
        }

        if (contents) {
          const enhancedText = await generateContentWithFallback(ai, contents);
          if (enhancedText) {
            finalPrompt = enhancedText;
          }
        }
      } catch (geminiError: any) {
        console.error("Gemini processing failed:", geminiError);
        // Fallback to original prompt if Gemini fails completely
      }
    }

    // Enhance prompt for looping if requested
    if (isLoop) {
      finalPrompt = `${finalPrompt}, perfectly seamless loop, the end of the audio must seamlessly transition into the beginning without any gap or restart, infinite connectivity, continuous`;
    }

    return NextResponse.json({ 
      finalPrompt,
      name: prompt || "Generated Audio",
      enhancedPrompt: enhancePrompt || file ? finalPrompt : undefined
    });

  } catch (error: any) {
    console.error("Error generating prompt:", error);
    return NextResponse.json({ error: error.message || "Failed to generate prompt" }, { status: 500 });
  }
}
