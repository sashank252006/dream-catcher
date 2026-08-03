import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// Call Groq API for dream interpretation
export async function getDreamInterpretation(dreamText) {
  if (!process.env.GROQ_API_KEY) {
    throw new Error("Server misconfigured: GROQ_API_KEY is missing");
  }

  const model = process.env.GROQ_MODEL || "openai/gpt-oss-20b";

  try {
    const completion = await groq.chat.completions.create({
      model,
      messages: [
        {
          role: "system",
          content:
            "You are a thoughtful dream interpreter. Be insightful but gentle, consider common dream symbolism, and keep your interpretation to 2-3 paragraphs.",
        },
        {
          role: "user",
          content: `Dream: ${dreamText}`,
        },
      ],
      max_tokens: 512,
      temperature: 0.7,
    });

    return completion.choices[0].message.content.trim();
  } catch (error) {
    console.error("Groq API error:", error);
    throw new Error(`API error: ${error.message}`);
  }
}