import openai from "../config/openai.js";
import fs from "fs";

export default async function generateSpeech(text) {
  const response = await openai.audio.speech.create({
    model: "gpt-4o-mini-tts",
    voice: "alloy",
    input: text,
    instructions: "Speak professionally and clearly."
  });

  const buffer = Buffer.from(await response.arrayBuffer());

  fs.mkdirSync("./output/audio", { recursive: true });

  fs.writeFileSync("./output/audio/narration.mp3", buffer);
}