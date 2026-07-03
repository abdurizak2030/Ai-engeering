import generateArticle from "./services/articleService.js";
import generateSummary from "./services/summaryService.js";
import generateImage from "./services/imageService.js";
import generateSpeech from "./services/speechService.js";

async function main() {
  try {
    const topic = "Artificial Intelligence in Education";

    console.log("🚀 Generating article...");
    const article = await generateArticle(topic);

    console.log("✅ Article Generated\n");

    console.log("📝 Generating summary...");
    const summary = await generateSummary(article);

    console.log("✅ Summary Generated\n");

    console.log("🎨 Generating image...");
    await generateImage(topic);

    console.log("✅ Image Saved\n");

    console.log("🎤 Generating narration...");
    await generateSpeech(summary);

    console.log("✅ Audio Saved\n");

    console.log("🎉 AI Content Studio Finished!");
  } catch (error) {
    console.error("❌", error.message);
  }
}

main();