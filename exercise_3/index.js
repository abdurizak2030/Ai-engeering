import OpenAI from "openai";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Create audio folder if it doesn't exist
const audioDir = path.join(process.cwd(), "audio");

if (!fs.existsSync(audioDir)) {
  fs.mkdirSync(audioDir, { recursive: true });
}

async function generateVoice(fileName, voice, text, instructions) {
  const response = await openai.audio.speech.create({
    model: "gpt-4o-mini-tts",
    voice,
    input: text,
    instructions,
  });

  const buffer = Buffer.from(await response.arrayBuffer());

  fs.writeFileSync(path.join(audioDir, fileName), buffer);

  console.log(`✅ Saved: audio/${fileName}`);
}

async function main() {
  await generateVoice(
    "speaker3.mp3",
    "alloy",
    "Hello! Im abdirizak ziyad ai engineer.",
    "Speak confidently, professionally, and warmly."
  );

  await generateVoice(
    "speaker4.mp3",
    "nova",
    "Today we are learning OpenAI Text to Speech.",
    "Speak cheerfully, excited, and energetic."
  );

  console.log("🎉 All audio files created!");
}

main().catch(console.error);