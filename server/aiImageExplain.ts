import { GoogleGenAI } from "@google/genai";

// DON'T DELETE THIS COMMENT
// Using Gemini AI blueprint for AI-powered image analysis
// Note that the newest Gemini model series is "gemini-2.5-flash" or "gemini-2.5-pro"
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function explainImage(base64Image: string): Promise<string> {
  try {
    // Remove the data URL prefix if present (data:image/jpeg;base64,...)
    const base64Data = base64Image.includes(',') 
      ? base64Image.split(',')[1] 
      : base64Image;

    const systemPrompt = "You are a helpful assistant that describes images in simple, clear 1-2 sentence descriptions. Be concise and accessible for all users including those with visual impairments.";
    
    // Generate content using models.generateContent
    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: systemPrompt,
      },
      contents: [
        {
          role: "user",
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: "image/jpeg",
              },
            },
            {
              text: "Describe this image briefly in 1-2 sentences, focusing on the key elements and what it shows.",
            },
          ],
        },
      ],
    });

    const explanation = result.text || "Unable to generate image description.";
    return explanation.trim();
  } catch (error) {
    console.error("Error generating AI image explanation:", error);
    throw new Error("Failed to generate image description");
  }
}
