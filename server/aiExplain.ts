import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function explainText(text: string, context?: string): Promise<string> {
  try {
    const prompt = context 
      ? `Explain the following text in one simple sentence, considering its context: "${context}"\n\nText to explain: "${text}"`
      : `Explain the following text in one simple sentence: "${text}"`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are a helpful assistant that explains text in simple, clear one-sentence explanations. Be concise and accessible for all users including those with visual impairments."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_completion_tokens: 100,
    });

    return response.choices[0].message.content?.trim() || "Unable to generate explanation.";
  } catch (error) {
    console.error("Error generating AI explanation:", error);
    throw new Error("Failed to generate explanation");
  }
}
