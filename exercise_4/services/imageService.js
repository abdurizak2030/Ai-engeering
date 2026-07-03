import openai from "../config/openai.js";
import fs from "fs";

export default async function generateImage(prompt) {
  const response = await openai.images.generate({
    model: "gpt-image-1",
    prompt,
    size: "1024x1024",
  });

  const image = response.data[0].b64_json;

  fs.mkdirSync("./output/images", { recursive: true });

  fs.writeFileSync(
    "./output/images/image.png",
    Buffer.from(image, "base64")
  );
}