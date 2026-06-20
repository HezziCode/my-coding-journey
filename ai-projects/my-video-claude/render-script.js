const { bundle } = require("@remotion/bundler");
const { renderMedia, selectComposition } = require("@remotion/renderer");
const path = require("path");

const start = async () => {
  const compositionId = "ChatTask-Horizontal";
  const bundleLocation = await bundle({
    entryPoint: path.resolve("./src/index.ts"),
    webpackOverride: (config) => config,
  });

  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: compositionId,
  });

  console.log("Starting render...");
  await renderMedia({
    composition,
    serveUrl: bundleLocation,
    codec: "h264",
    outputLocation: `out/chattask-horizontal.mp4`,
    chromiumOptions: {
      executablePath: "/mnt/c/Program Files/Google/Chrome/Application/chrome.exe",
    },
  });
  console.log("Render done!");
};

start();
