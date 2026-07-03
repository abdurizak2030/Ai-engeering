import openai from "../config/openai.js";
import fs from "fs";

export default async function generateArticle(topic) {
  const response = await openai.responses.create({
    model: "gpt-5",
    input: `Write a detailed article about ${topic}`
  });

  const article = response.output_text;

  fs.mkdirSync("./output/articles", { recursive: true });
  fs.writeFileSync("./output/articles/article.txt", article);

  return article;
}