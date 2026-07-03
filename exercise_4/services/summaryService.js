import openai from "../config/openai.js";
import fs from "fs";

export default async function generateSummary(article) {
  const response = await openai.responses.create({
    model: "gpt-5",
    input: `Summarize this article:\n\n${article}`
  });

  const summary = response.output_text;

  fs.mkdirSync("./output/summaries", { recursive: true });
  fs.writeFileSync("./output/summaries/summary.txt", summary);

  return summary;
}