import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const baseURL = "http://127.0.0.1:8765/";
const outDir = fileURLToPath(new URL("../tmp/site-test/", import.meta.url));
await fs.mkdir(outDir, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const routes = ["home", "explorer", "ingredient-lab", "report", "codebook", "ai-use"];

try {
  for (const route of routes) {
    await page.goto(`${baseURL}#${route}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(250);
    await page.screenshot({
      path: `${outDir}/${route}-en.png`,
      fullPage: true
    });
  }

  await page.goto(`${baseURL}#report?lang=zh&report=identity`, { waitUntil: "networkidle" });
  await page.waitForTimeout(350);
  await page.screenshot({
    path: `${outDir}/report-zh.png`,
    fullPage: true
  });

  await page.goto(`${baseURL}#explorer?lang=zh&category=mixed`, { waitUntil: "networkidle" });
  await page.waitForTimeout(350);
  await page.screenshot({
    path: `${outDir}/explorer-zh.png`,
    fullPage: true
  });
  console.log(await page.locator("#treemapSvg").evaluate((svg) => ({
    text: svg.textContent,
    html: svg.innerHTML.slice(0, 1000),
    box: svg.getBoundingClientRect().toJSON()
  })));

  await page.goto(`${baseURL}#home`, { waitUntil: "networkidle" });
  await page.locator(".photo-primary").click();
  await page.waitForTimeout(150);
  await page.screenshot({
    path: `${outDir}/gallery-en.png`,
    fullPage: true
  });
  await page.keyboard.press("Escape");

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mobile.goto(`${baseURL}#explorer`, { waitUntil: "networkidle" });
  await mobile.waitForTimeout(350);
  await mobile.screenshot({
    path: `${outDir}/explorer-mobile.png`,
    fullPage: true
  });
  await mobile.close();
} finally {
  await browser.close();
}
