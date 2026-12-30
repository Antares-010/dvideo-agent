// Usage: node scripts/render-stills.mjs <CompositionId> <outPrefix> <frame,frame,...> [scale]
// Linux-ready still renderer using local Google Chrome (or Remotion default browser).
import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

const [compId = "DemoShort", prefix = "../out/still_", framesArg = "0,45", scale = "0.5"] =
  process.argv.slice(2);

if (process.env.REMOTION_TMP) {
  fs.mkdirSync(process.env.REMOTION_TMP, { recursive: true });
  process.env.TEMP = process.env.TMP = process.env.REMOTION_TMP;
}

const chromeCandidates = [
  process.env.CHROME_PATH,
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const browserExecutable = chromeCandidates.find((p) => fs.existsSync(p));
const chromiumOptions = { gl: "angle" };

fs.mkdirSync(path.dirname(path.resolve(prefix + "0.jpg")), { recursive: true });

const serveUrl = await bundle({
  entryPoint: path.resolve(process.env.STUDIO_ENTRY || "src/index.ts"),
  publicDir: path.resolve("public"),
});

const composition = await selectComposition({
  serveUrl,
  id: compId,
  ...(browserExecutable ? { browserExecutable } : {}),
  chromiumOptions,
});

const onBrowserLog = (l) => {
  if (l.type === "error" || l.type === "warning") {
    console.log(`[${l.type}]`, l.text.slice(0, 300));
  }
};

for (const f of framesArg.split(",").map(Number)) {
  const t0 = Date.now();
  const outPath = path.resolve(`${prefix}${f}.jpg`);
  await renderStill({
    composition,
    serveUrl,
    frame: f,
    output: outPath,
    imageFormat: "jpeg",
    jpegQuality: 88,
    scale: Number(scale),
    ...(browserExecutable ? { browserExecutable } : {}),
    chromiumOptions,
    timeoutInMilliseconds: 180000,
    onBrowserLog,
  });
  console.log("Rendered still:", outPath, ((Date.now() - t0) / 1000).toFixed(1) + "s");
}
