import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// 1. Generate Outline
async function generateOutline(topic) {
  const response = await openai.responses.create({
    model: "gpt-4.1-mini",
    input: `Create a detailed blog outline about: ${topic}`,
    temperature: 0.7,
  });

  return response.output_text;
}

// RUN + CONSOLE OUTPUT
(async () => {
  try {
    console.log("🚀 Generating outline...\n");

    const result = await generateOutline("SOMALIA");

    console.log("✅ RESULT:\n");
    console.log(result);
  } catch (error) {
    console.error("❌ Error:", error);
  }
})();
