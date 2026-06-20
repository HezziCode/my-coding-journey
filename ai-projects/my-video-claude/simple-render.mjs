import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const start = async () => {
  try {
    console.log("Step 1: Bundling...");
    const bundleLocation = await bundle({
      entryPoint: path.resolve(__dirname, "./src/index.ts"),
      webpackOverride: (config) => config,
    });

    console.log("Step 2: Selecting composition...");
    const composition = await selectComposition({
      serveUrl: bundleLocation,
      id: "Execution-Clarity",
      inputProps: {},
    });

    console.log("Step 3: Rendering video...");
    console.log(`Duration: ${composition.durationInFrames} frames at ${composition.fps}fps`);

    await renderMedia({
      composition,
      serveUrl: bundleLocation,
      codec: "h264",
      outputLocation: path.resolve(__dirname, "out/execution-clarity.mp4"),
      onProgress: ({ renderedFrames, encodedFrames, encodedDoneIn }) => {
        if (renderedFrames % 60 === 0) {
          console.log(`Rendered ${renderedFrames}/${composition.durationInFrames} frames`);
        }
      },
    });

    console.log("✅ Video rendered successfully!");
    console.log("Location: out/execution-clarity.mp4");
    process.exit(0);
  } catch (err) {
    console.error("Error:", err);
    process.exit(1);
  }
};

start();
