import { GoogleGenAI } from "@google/genai";

// DON'T DELETE THIS COMMENT
// Using Gemini AI blueprint for AI-powered text explanations
// Note that the newest Gemini model series is "gemini-2.5-flash" or "gemini-2.5-pro"
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function explainText(text: string, context?: string): Promise<string> {
  try {
    const systemPrompt = "You are a helpful assistant that explains text in simple, clear one-sentence explanations. Be concise and accessible for all users including those with visual impairments.";
    
    const userPrompt = context 
      ? `Explain the following text in one simple sentence, considering its context: "${context}"\n\nText to explain: "${text}"`
      : `Explain the following text in one simple sentence: "${text}"`;

    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: systemPrompt,
      },
      contents: userPrompt,
    });

    const explanation = result.text || 
      (result as any).candidates?.[0]?.content?.parts?.map((part: any) => part.text ?? "").join("") ||
      "Unable to generate explanation.";
    
    return explanation.trim();
  } catch (error) {
    console.error("Error generating AI explanation:", error);
    throw new Error("Failed to generate explanation");
  }
}
