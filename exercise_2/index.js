import fs from "fs";
import path from "path";
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function generateImage(prompt) {
  try {
   
    const imagesDir = path.join(process.cwd(), "images");

    if (!fs.existsSync(imagesDir)) {
      fs.mkdirSync(imagesDir);
      console.log("📁 images folder created");
    }

    // Generate image
    const response = await openai.images.generate({
      model: "gpt-image-1",
      prompt,
      size: "1024x1024",
    });

    const imageBytes = Buffer.from(
      response.data[0].b64_json,
      "base64"
    );

   // image name
    const fileName = `image-${Date.now()}.png`;

    // Save image
    const filePath = path.join(imagesDir, fileName);

    fs.writeFileSync(filePath, imageBytes);

    console.log(`✅ Image saved: ${filePath}`);
  } catch (error) {
    console.error(error);
  }
}

generateImage("A man in a suit.");