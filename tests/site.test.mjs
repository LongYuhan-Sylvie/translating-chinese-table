import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const baseURL = "http://127.0.0.1:8765/";
const chromePath = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const data = JSON.parse(
  await fs.readFile(new URL("../data/corpus.json", import.meta.url), "utf8")
);
const entries = data.entries;
const entriesById = new Map(entries.map((row) => [row.id, row]));
assert.equal(
  entriesById.get("MENU-0002").target_text,
  "Braised Duck Feet with White Abalone Mushrooms"
);
assert.equal(entriesById.get("MENU-0433").target_text, "Hand-shredded Chicken");
assert.equal(entriesById.get("MENU-1102").target_text, "Steamed Live Mandarin Fish with Scallion Oil");
assert.equal(entriesById.get("MENU-1912").target_text, "Silky Tofu");
assert.equal(entriesById.get("MENU-0219").target_text, "Sautéed Pork with Pepper, Hunan Style");
assert.equal(entries.filter((row) => /^[a-z]/.test(row.target_text)).length, 0);
assert.equal(data.meta.validation_sample_rows, 70);
assert.equal(data.meta.validation_corrections, 12);

function countFor({ q = "", category = "all", secondary = "all", checked = "all" }) {
  const term = q.toLocaleLowerCase();
  return entries.filter((row) => {
    if (category !== "all" && row.category !== category) return false;
    if (secondary !== "all" && row.secondary_category !== secondary) return false;
    if (checked === "yes" && !row.human_checked) return false;
    if (checked === "no" && row.human_checked) return false;
    return !term || `${row.source_text} ${row.target_text}`.toLocaleLowerCase().includes(term);
  }).length;
}

const browser = await chromium.launch({
  headless: true,
  executablePath: chromePath,
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const consoleErrors = [];
page.on("console", (message) => {
  if (message.type() === "error") consoleErrors.push(message.text());
});
page.on("pageerror", (error) => consoleErrors.push(error.message));

try {
  await page.goto(`${baseURL}#home`, { waitUntil: "networkidle" });
  await page.locator("[data-stat=sample]").first().waitFor();
  assert.equal(await page.locator("[data-stat=sample]").first().textContent(), "550");
  assert.equal(await page.locator("[data-stat=pool]").first().textContent(), "2,922");
  assert.equal(await page.locator("[data-stat=primaryCount]").first().textContent(), "3");
  assert.equal(await page.locator("[data-stat=secondaryCount]").first().textContent(), "6");
  assert.deepEqual(
    await page.locator("#siteNav [data-route-link]").allTextContents(),
    ["Home", "Explorer", "Ingredient lab", "Codebook", "Learning report", "AI use"]
  );
  assert.equal(await page.locator(".hero .eyebrow").count(), 0);
  assert.equal(await page.locator(".corridor").count(), 0);
  assert.doesNotMatch(
    await page.locator(".site-footer").textContent(),
    /Final project corpus explorer/
  );
  assert.equal(await page.locator(".photo-primary img").evaluate((img) => img.naturalWidth > 0), true);
  assert.equal(await page.locator(".photo-secondary img").evaluate((img) => img.naturalWidth > 0), true);
  await page.locator(".photo-primary").click();
  assert.equal(await page.locator("#galleryModal").isVisible(), true);
  assert.match(await page.locator("#gallerySummary").textContent(), /available dish images/);
  assert.equal(await page.locator(".gallery-card").count(), 2);
  assert.match(await page.locator("#galleryGrid").textContent(), /Mapo Tofu/);
  assert.match(await page.locator("#galleryGrid").textContent(), /Kung Pao Chicken/);
  const galleryVisuals = await page.locator(".gallery-visual").evaluateAll((nodes) =>
    nodes.every((node) => Boolean(node.querySelector("img")))
  );
  assert.equal(galleryVisuals, true);
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("#galleryModal").isHidden(), true);

  const routeTitles = {
    explorer: "Explore the translation choices",
    "ingredient-lab": "What can I make with these ingredients?",
    report: "From menu names to translation choices",
    codebook: "Codebook: primary and secondary strategies",
    "ai-use": "AI use declaration"
  };
  for (const [route, title] of Object.entries(routeTitles)) {
    await page.locator(`[data-route-link="${route}"]`).click();
    await page.waitForTimeout(100);
    assert.equal(await page.locator(`[data-route="${route}"] h1`).textContent(), title);
  }

  await page.locator('[data-route-link="explorer"]').click();
  await page.waitForTimeout(150);
  assert.equal(countFor({}), 550);
  assert.match(await page.locator("#resultsSummary").textContent(), /550/);
  assert.match(await page.locator("#tableSummary").textContent(), /550/);
  assert.equal(await page.locator("#corpusTableBody tr").count(), 20);
  assert.ok(await page.locator("#networkSvg [data-term]").count() > 0);
  assert.ok(await page.locator("#treemapSvg [data-secondary]").count() >= 3);
  assert.ok(await page.locator("#kwicList .kwic-row").count() > 0);
  const treemapTotal = await page.locator("#treemapSvg [data-count]").evaluateAll(
    (nodes) => nodes.reduce((sum, node) => sum + Number(node.dataset.count), 0)
  );
  assert.equal(treemapTotal, 550);
  const chartPanelBottoms = await page.evaluate(() => [
    document.querySelector(".network-panel").getBoundingClientRect().bottom,
    document.querySelector(".treemap-panel").getBoundingClientRect().bottom
  ]);
  assert.ok(Math.abs(chartPanelBottoms[0] - chartPanelBottoms[1]) <= 2);
  assert.equal(await page.locator("#networkSvg .network-link").count(), 10);
  const nonParallelLinks = await page.locator("#networkSvg .network-link").evaluateAll((paths) =>
    paths.filter((path) => {
      const values = path.getAttribute("d").match(/-?\d+(?:\.\d+)?/g).map(Number);
      return Math.abs(values[1] - values.at(-1)) > 5;
    }).length
  );
  assert.ok(nonParallelLinks >= 7);
  assert.deepEqual(
    await page.locator("#topLinksSelect option").allTextContents(),
    ["10", "20", "30", "40"]
  );
  assert.equal(await page.locator("#kwicTerm").textContent(), "All terms");
  const tableHeaders = await page.locator(".data-table th").allTextContents();
  assert.equal(tableHeaders.some((text) => /^(Cuisine|Source)$/i.test(text)), false);
  assert.equal(tableHeaders.includes("ID"), false);
  assert.equal(tableHeaders.includes("Source type"), true);
  assert.equal(await page.locator("#exportCsv").count(), 0);
  await page.locator("#tableSearch").fill("tofu");
  await page.waitForTimeout(120);
  const tofuTableCount = entries.filter((row) =>
    `${row.source_text} ${row.target_text}`.toLocaleLowerCase().includes("tofu")
  ).length;
  assert.match(
    await page.locator("#tableSummary").textContent(),
    new RegExp(`${tofuTableCount} rows`)
  );
  assert.match(page.url(), /tableq=tofu/);
  await page.locator("#tableSearch").fill("");
  await page.waitForTimeout(120);
  assert.equal(await page.locator("#corpusTableBody tr").count(), 20);
  assert.equal(await page.locator("#firstPage").isDisabled(), true);
  assert.equal(await page.locator("#lastPage").isEnabled(), true);
  await page.locator("#lastPage").click();
  await page.waitForTimeout(100);
  assert.match(await page.locator("#pageInfo").textContent(), /Page 28 of 28/);
  await page.locator("#firstPage").click();
  await page.waitForTimeout(100);
  await page.locator("#tableSortSelect").selectOption("en");
  await page.waitForTimeout(120);
  assert.match(page.url(), /sort=en/);
  const sortedEnglishNames = await page
    .locator("#corpusTableBody tr td:nth-child(3)")
    .allTextContents();
  assert.deepEqual(
    sortedEnglishNames,
    [...sortedEnglishNames].sort((a, b) =>
      new Intl.Collator("en", { numeric: true, sensitivity: "base" }).compare(a, b)
    )
  );
  await page.locator("#tableSortSelect").selectOption("strategy");
  await page.waitForTimeout(120);
  const strategyClasses = await page
    .locator("#corpusTableBody .method-badge")
    .evaluateAll((nodes) =>
      nodes.map((node) => [...node.classList].find((name) => name.startsWith("method-")).slice(7))
    );
  const strategyRank = { literal: 0, semantic: 1, transliteration: 2, mixed: 3 };
  assert.deepEqual(
    strategyClasses.map((code) => strategyRank[code]),
    strategyClasses.map((code) => strategyRank[code]).slice().sort((a, b) => a - b)
  );
  await page.locator("#tableSortSelect").selectOption("corpus");
  await page.waitForTimeout(120);
  assert.doesNotMatch(page.url(), /sort=/);
  assert.equal(await page.locator(".human-check-select").count(), 0);
  assert.equal(await page.locator(".human-check-value").first().textContent(), "Yes");
  assert.equal(await page.locator(".human-check-value").nth(1).textContent(), "No");

  await page.locator("#topLinksSelect").selectOption("30");
  await page.waitForTimeout(150);
  assert.match(page.url(), /top=30/);
  assert.equal(await page.locator("#networkSvg .network-link").count(), 30);

  await page.locator('[data-route-link="ingredient-lab"]').click();
  await page.waitForTimeout(150);
  assert.equal(
    await page.locator("#customChineseName").getAttribute("autocomplete"),
    "off"
  );
  assert.equal(
    await page.locator("#customEnglishName").getAttribute("autocomplete"),
    "off"
  );
  assert.equal(await page.locator("#customStyle").count(), 0);
  assert.deepEqual(
    await page.locator("#customDishForm .form-field > span").allTextContents(),
    ["Chinese name", "English name", "Ingredients", "Primary strategies", "Secondary strategies"]
  );
  const compactPanelHeights = await page.evaluate(() =>
    [
      document.querySelector(".ingredient-picker").getBoundingClientRect().height,
      document.querySelector(".ingredient-results").getBoundingClientRect().height
    ]
  );
  assert.ok(compactPanelHeights.every((height) => height <= 620));
  assert.ok(await page.locator("#ingredientGrid [data-ingredient]").count() >= 20);
  await page.locator('[data-ingredient="chicken"]').click();
  await page.locator('[data-ingredient="garlic"]').click();
  await page.waitForTimeout(150);
  assert.match(page.url(), /ingredients=chicken%2Cgarlic/);
  const anyIngredientCount = entries.filter((row) =>
    ["chicken", "garlic"].some((code) => row.ingredient_tags.includes(code))
  ).length;
  assert.match(await page.locator("#ingredientResultSummary").textContent(), new RegExp(String(anyIngredientCount)));
  assert.ok(await page.locator("#ingredientResults .dish-result").count() > 0);
  assert.ok(await page.locator("#ingredientResults .dish-result").count() <= 6);
  if (anyIngredientCount > 6) {
    assert.equal(await page.locator("#ingredientNext").isEnabled(), true);
    await page.locator("#ingredientLast").click();
    await page.waitForTimeout(100);
    assert.match(await page.locator("#ingredientPageInfo").textContent(), /Page \d+ of \d+/);
  }
  await page.locator("#dishLookupSearch").fill("鱼丸汤");
  await page.waitForTimeout(120);
  assert.equal(await page.locator("#dishLookupResults .dish-lookup-card").count(), 1);
  assert.match(await page.locator("#dishLookupResults").textContent(), /Fish ball soup/);
  assert.match(await page.locator("#dishLookupResults").textContent(), /Fish/);
  assert.match(page.url(), /dishq=/);
  await page.locator("#dishLookupSearch").fill("");
  await page.waitForTimeout(120);
  assert.equal(await page.locator("#dishLookupResults .dish-lookup-card").count(), 0);
  await page.locator("#customIngredientInput").fill("鸭掌");
  await page.locator("#customIngredientForm button[type=submit]").click();
  await page.waitForTimeout(120);
  assert.ok(await page.locator('[data-ingredient^="custom:"]').count() > 0);
  assert.equal(await page.locator("#customIngredientsMenu").isHidden(), true);
  await page.locator("#customIngredientsTrigger").click();
  assert.equal(await page.locator("#customIngredientsMenu").isVisible(), true);
  assert.equal(
    await page.locator("#customDishIngredients [data-custom-ingredient]:checked").count(),
    0
  );
  assert.match(await page.locator("#creatorSelection").textContent(), /Select ingredients above/);
  await page.locator('[data-custom-ingredient="chicken"]').check();
  await page.locator('[data-custom-ingredient="garlic"]').check();
  assert.equal(await page.locator("#creatorSelection .ingredient-tag:not(.is-empty)").count(), 2);
  assert.match(await page.locator("#ingredientSummary").textContent(), /3 ingredients selected/);
  await page.locator('[data-remove-creator-ingredient="chicken"]').click();
  assert.equal(await page.locator("#creatorSelection .ingredient-tag:not(.is-empty)").count(), 1);
  await page.locator("#clearCreatorIngredients").click();
  assert.equal(await page.locator("#creatorSelection .ingredient-tag:not(.is-empty)").count(), 0);
  assert.equal(await page.locator("#clearCreatorIngredients").isHidden(), true);
  assert.match(await page.locator("#ingredientSummary").textContent(), /3 ingredients selected/);
  await page.locator("#customIngredientsTrigger").click();
  await page.locator('[data-custom-ingredient="chicken"]').check();
  await page.locator('[data-custom-ingredient="garlic"]').check();
  await page.locator("#customIngredientDropdownSearch").fill("chick");
  assert.equal(
    await page
      .locator("#customDishIngredients .ingredient-checklist-option")
      .filter({ hasText: "Chicken" })
      .isVisible(),
    true
  );
  assert.equal(
    await page
      .locator("#customDishIngredients .ingredient-checklist-option")
      .filter({ hasText: "Garlic" })
      .isHidden(),
    true
  );
  await page.locator("#customIngredientDropdownSearch").fill("");
  await page.locator("#customIngredientsTrigger").click();
  assert.equal(await page.locator("#customIngredientsMenu").isHidden(), true);
  assert.equal(await page.locator("#generateCustomName").count(), 0);
  await page.locator("#customChineseName").fill("蒜香雞肉小炒");
  await page.locator("#customEnglishName").fill("Stir-fried Chicken with Garlic");
  await page.locator("#authOpen").click();
  assert.equal(await page.locator("#authModal").isVisible(), true);
  assert.equal(await page.locator("#authForm .form-field span").first().textContent(), "Account");
  assert.match(await page.locator("#authModal .auth-note").textContent(), /^Attention:/);
  await page.locator("#authEmail").fill("student@example.com");
  await page.locator("#authPassword").fill("testpass123");
  await page.locator("#authPasswordConfirm").fill("different123");
  await page.locator("#authRegisterButton").click();
  await page.waitForTimeout(250);
  assert.match(await page.locator("#authStatus").textContent(), /do not match/);
  await page.locator("#authPasswordConfirm").fill("testpass123");
  await page.locator("#authRegisterButton").click();
  await page.waitForTimeout(250);
  assert.match(await page.locator("#authAccountText").textContent(), /student@example.com/);
  await page.locator("#authClose").click();
  await page.locator("#customPrimaryCategory").selectOption("literal");
  await page.locator("#customSecondaryCategory").selectOption("exact_literal");
  await page.locator("#customDishForm button[type=submit]").click();
  await page.waitForTimeout(150);
  assert.match(await page.locator("#corpusTableBody tr").first().textContent(), /Personal addition/);
  assert.equal(await page.locator("#corpusTableBody tr").count(), 20);
  await page.locator("#authOpen").click();
  await page.locator("#authLogoutButton").click();
  await page.locator("#authEmail").fill("student@example.com");
  await page.locator("#authPassword").fill("testpass123");
  await page.locator("#authPasswordConfirm").fill("testpass123");
  await page.locator("#authLoginButton").click();
  await page.waitForTimeout(250);
  assert.match(await page.locator("#authAccountText").textContent(), /student@example.com/);
  await page.locator("#authClose").click();
  assert.match(await page.locator("#corpusTableBody tr").first().textContent(), /Personal addition/);
  await page.locator('[data-route-link="home"]').click();
  await page.waitForTimeout(100);
  await page.locator(".photo-primary").click();
  await page.locator("#galleryAddImage").click();
  assert.equal(await page.locator("#galleryUploadPanel").isVisible(), true);
  await page
    .locator("#galleryImageFile")
    .setInputFiles(
      fileURLToPath(new URL("../assets/images/mapo-tofu.jpg", import.meta.url))
    );
  await page.locator("#galleryCreditInput").fill("Student upload");
  await page.locator("#galleryUploadForm button[type=submit]").click();
  await page.waitForTimeout(200);
  assert.match(await page.locator("#galleryUploadStatus").textContent(), /added/);
  await page.locator("#galleryClose").click();
  await page.locator('[data-route-link="explorer"]').click();
  await page.waitForTimeout(150);
  const tableFavorite = page.locator("#corpusTableBody .favorite-button").nth(1);
  const favoriteId = await tableFavorite.getAttribute("data-favorite-id");
  assert.equal(await tableFavorite.textContent(), "☆");
  await tableFavorite.click();
  await page.waitForTimeout(100);
  assert.match(await page.locator("#favoriteCount").textContent(), /1/);
  assert.equal(await tableFavorite.textContent(), "★");
  assert.equal(
    await page.locator(`#kwicList [data-favorite-id="${favoriteId}"]`).getAttribute("aria-pressed"),
    "true"
  );
  const secondKwicFavorite = page.locator("#kwicList .favorite-button").nth(1);
  const secondFavoriteId = await secondKwicFavorite.getAttribute("data-favorite-id");
  await secondKwicFavorite.click();
  await page.waitForTimeout(100);
  assert.match(await page.locator("#favoriteCount").textContent(), /2/);
  assert.equal(
    await page
      .locator(`#corpusTableBody [data-favorite-id="${secondFavoriteId}"]`)
      .getAttribute("aria-pressed"),
    "true"
  );
  await page.locator('[data-table-mode="favorites"]').click();
  await page.waitForTimeout(100);
  assert.match(await page.locator("#tableSummary").textContent(), /2 rows/);
  await page.locator('[data-table-mode="checked"]').click();
  await page.waitForTimeout(100);
  assert.match(await page.locator("#tableSummary").textContent(), /70 rows/);
  assert.ok(
    await page.locator("#corpusTableBody .human-check-value").evaluateAll((values) =>
      values.every((value) => value.textContent === "Yes")
    )
  );
  await page.locator('[data-table-mode="all"]').click();
  await page.waitForTimeout(100);

  await page.locator("#globalSearch").fill("怪味牛腱");
  await page.waitForTimeout(450);
  assert.equal(await page.locator("#categoryFilter").inputValue(), "literal");
  assert.equal(await page.locator("#secondaryFilter").inputValue(), "exact_literal");
  assert.equal(await page.locator("#checkedFilter").inputValue(), "yes");
  await page.locator("#globalSearch").fill("");
  await page.waitForTimeout(350);
  assert.equal(await page.locator("#categoryFilter").inputValue(), "all");
  assert.equal(await page.locator("#secondaryFilter").inputValue(), "all");
  assert.equal(await page.locator("#checkedFilter").inputValue(), "all");

  await page.locator("#globalSearch").fill("tofu");
  await page.waitForTimeout(450);
  const tofuCount = countFor({ q: "tofu" });
  assert.ok(tofuCount > 0);
  assert.match(await page.locator("#resultsSummary").textContent(), new RegExp(String(tofuCount)));
  assert.match(page.url(), /q=tofu/);
  const tofuTreemapTotal = await page.locator("#treemapSvg [data-count]").evaluateAll(
    (nodes) => nodes.reduce((sum, node) => sum + Number(node.dataset.count), 0)
  );
  assert.equal(tofuTreemapTotal, tofuCount);

  await page.locator("#globalSearch").fill("");
  await page.waitForTimeout(350);
  await page.locator("#categoryFilter").selectOption("literal");
  await page.waitForTimeout(150);
  const literalCount = countFor({ category: "literal" });
  assert.equal(literalCount, data.meta.category_counts.literal);
  assert.match(await page.locator("#resultsSummary").textContent(), new RegExp(String(literalCount)));
  const firstNetworkSample = await page
    .locator("#networkSvg .source-node")
    .evaluateAll((nodes) => nodes.slice(0, 8).map((node) => node.dataset.term));
  await page.locator("#networkViewAll").click();
  assert.equal(await page.locator("#networkRecordsModal").isVisible(), true);
  assert.equal(
    await page.locator("#networkRecordsList .network-record-row").count(),
    literalCount
  );
  await page.locator("#networkRecordsClose").click();
  await page.locator("#categoryFilter").selectOption("semantic");
  await page.waitForTimeout(120);
  await page.locator("#categoryFilter").selectOption("literal");
  await page.waitForTimeout(120);
  const secondNetworkSample = await page
    .locator("#networkSvg .source-node")
    .evaluateAll((nodes) => nodes.slice(0, 8).map((node) => node.dataset.term));
  assert.notDeepEqual(secondNetworkSample, firstNetworkSample);
  const literalTreemapTotal = await page.locator("#treemapSvg [data-count]").evaluateAll(
    (nodes) => nodes.reduce((sum, node) => sum + Number(node.dataset.count), 0)
  );
  assert.equal(literalTreemapTotal, literalCount);
  assert.equal(await page.locator("#treemapBack").isVisible(), true);
  await page.locator("#treemapBack").click();
  await page.waitForTimeout(150);
  assert.equal(await page.locator("#categoryFilter").inputValue(), "all");

  await page.locator("#checkedFilter").selectOption("yes");
  await page.waitForTimeout(150);
  const checkedCountAfterEdit = entries.filter((row) => row.human_checked).length;
  assert.match(
    await page.locator("#resultsSummary").textContent(),
    new RegExp(`${checkedCountAfterEdit} entries`)
  );
  assert.equal(await page.locator("#corpusTableBody tr").count(), 20);

  await page.locator("#resetFilters").click();
  await page.waitForTimeout(150);
  assert.equal(await page.locator("#kwicTerm").textContent(), "All terms");
  await page.locator("#kwicTerm").click();
  assert.equal(await page.locator("#kwicKeywordMenu").isVisible(), true);
  await page.locator('[data-keyword-language="en"]').click();
  assert.equal(
    await page.locator('[data-keyword-language="en"]').getAttribute("aria-pressed"),
    "true"
  );
  assert.match(
    (await page.locator("#kwicKeywordMenu .keyword-option").first().textContent()).trim(),
    /[A-Za-z]/
  );
  assert.ok(await page.locator("#kwicKeywordMenu .keyword-option").count() > 0);
  const keyword = await page.locator("#kwicKeywordMenu .keyword-option").nth(1).getAttribute("data-keyword");
  await page.locator("#kwicKeywordMenu .keyword-option").nth(1).click();
  await page.waitForTimeout(180);
  const keywordUrl = new URL(page.url());
  const keywordParams = new URLSearchParams(keywordUrl.hash.split("?")[1] ?? "");
  assert.equal(keywordParams.get("q"), keyword);
  await page.locator("#kwicTerm").click();
  await page.locator("#keywordCustomInput").fill("清蒸");
  await page.locator("#keywordCustomForm button[type=submit]").click();
  await page.waitForTimeout(180);
  const customKeywordUrl = new URL(page.url());
  const customKeywordParams = new URLSearchParams(customKeywordUrl.hash.split("?")[1] ?? "");
  assert.equal(customKeywordParams.get("q"), "清蒸");
  await page.locator("#kwicTerm").click();
  await page.locator("#keywordReset").click();
  await page.waitForTimeout(150);
  assert.equal(await page.locator("#kwicTerm").textContent(), "All terms");
  assert.doesNotMatch(page.url(), /[?&]q=/);
  await page.locator("#resetFilters").click();
  await page.waitForTimeout(150);
  const firstNode = page.locator("#networkSvg [data-term]").first();
  const selectedNodeTerm = await firstNode.getAttribute("data-term");
  await firstNode.dispatchEvent("click");
  await page.waitForTimeout(200);
  assert.match(page.url(), /selected=/);
  assert.match(page.url(), /q=/);
  assert.match(await page.locator("#resultsSummary").textContent(), new RegExp(selectedNodeTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.equal(await page.locator("#corpusTableBody tr").count(), 20);

  await page.locator("#clearSelection").click();
  await page.waitForTimeout(150);
  assert.doesNotMatch(page.url(), /selected=/);
  assert.equal(
    await page.locator(".network-panel #clearSelection").count(),
    1
  );
  const firstTile = page.locator("#treemapSvg [data-secondary]").first();
  const tileSecondary = await firstTile.getAttribute("data-secondary");
  const tilePrimary = await firstTile.getAttribute("data-primary");
  await firstTile.click();
  await page.waitForTimeout(200);
  assert.equal(await page.locator("#categoryFilter").inputValue(), tilePrimary);
  assert.equal(await page.locator("#secondaryFilter").inputValue(), tileSecondary);
  assert.match(await page.locator("#tableSummary").textContent(), /551 rows/);

  await page.locator("#resetFilters").click();
  await page.waitForTimeout(150);
  const firstKwic = page.locator("#kwicList .kwic-link").first();
  await firstKwic.click();
  await page.waitForTimeout(200);
  assert.match(page.url(), /selected=id%3A/);
  assert.match(await page.locator("#tableSummary").textContent(), /551 rows/);
  assert.equal(await page.locator("#networkSvg [data-term]").count(), 2);
  const selectedTreemapTotal = await page.locator("#treemapSvg [data-count]").evaluateAll(
    (nodes) => nodes.reduce((sum, node) => sum + Number(node.dataset.count), 0)
  );
  assert.equal(selectedTreemapTotal, 1);

  await page.locator('[data-route-link="report"]').click();
  await page.waitForTimeout(100);
  assert.equal(await page.locator("#reportPaper > section").count(), 7);
  assert.equal(await page.locator("[data-report-choice]").count(), 0);
  assert.equal(await page.locator(".report-choice-static .choice-card").count(), 1);
  assert.equal(await page.locator(".report-choice-static .choice-index").count(), 0);
  assert.doesNotMatch(page.url(), /report=/);
  assert.match(await page.locator("#reportPaper").textContent(), /Origin and background/);
  assert.match(await page.locator("#reportPaper").textContent(), /70/);
  assert.match(await page.locator("#reportPaper").textContent(), /12/);
  assert.match(await page.locator(".report-kicker").textContent(), /Dish-name retrieval and translation choices/);
  assert.match(await page.locator("#reportPaper").textContent(), /main strategies used when Chinese dish names/);
  assert.match(await page.locator("#reportPaper").textContent(), /244 item-by-item literal/);
  assert.match(await page.locator("#reportPaper").textContent(), /179 descriptive rewrites/);
  const analysisSection = page.locator("#reportPaper > section").filter({ hasText: "Analysis" });
  const conclusionSection = page.locator("#reportPaper > section").filter({ hasText: "Conclusion" });
  const reflectionSection = page.locator("#reportPaper > section").filter({ hasText: "Reflection" });
  assert.doesNotMatch(await analysisSection.textContent(), /Identity is most visible/);
  assert.match(await conclusionSection.textContent(), /Identity is most visible/);
  assert.match(await reflectionSection.textContent(), /several possible translations/);

  await page.locator("#languageToggle").click();
  await page.locator('[data-language="zh-Hant"]').click();
  await page.waitForTimeout(150);
  assert.equal(await page.locator("html").getAttribute("lang"), "zh-Hant");
  assert.match(await page.locator("#reportPaper").textContent(), /研究起源與背景/);
  assert.match(page.url(), /lang=zh-Hant/);
  await page.locator("#languageToggle").click();
  await page.locator('[data-language="zh-Hans"]').click();
  await page.waitForTimeout(150);
  assert.equal(await page.locator("html").getAttribute("lang"), "zh-Hans");
  assert.match(await page.locator("#reportPaper").textContent(), /研究起源与背景/);
  assert.match(page.url(), /lang=zh-Hans/);
  const missingSimplifiedTranslations = await page.evaluate(() =>
    [...document.querySelectorAll("[data-i18n]")]
      .filter((element) => element.textContent.trim() === element.dataset.i18n)
      .map((element) => element.dataset.i18n)
  );
  assert.deepEqual(missingSimplifiedTranslations, []);
  await page.locator("#languageToggle").click();
  await page.locator('[data-language="zh-Hant"]').click();
  await page.waitForTimeout(150);

  await page.locator('[data-route-link="codebook"]').click();
  await page.waitForTimeout(100);
  assert.equal(await page.locator("#primaryCodebook .codebook-card").count(), 3);
  assert.equal(await page.locator("#secondaryCodebook .secondary-item").count(), 6);
  assert.equal(await page.locator("#secondaryCodebook .secondary-group").count(), 3);
  assert.match(await page.locator("#secondaryCodebook .secondary-group-heading").first().textContent(), /直譯/);
  assert.match(await page.locator("#secondaryCodebook .parent-label").first().textContent(), /屬於 直譯/);
  assert.equal(await page.locator(".method-note li").count(), 4);
  const decisionRules = await page.locator(".method-note li").allTextContents();
  assert.doesNotMatch(decisionRules[0], /第一步|第二步/);
  assert.match(decisionRules[1], /次要策略/);
  assert.match(await page.locator(".codebook-criteria").textContent(), /主要策略與次要策略如何區分/);
  assert.equal(
    await page.locator(".codebook-section .section-heading").first().evaluate(
      (node) => getComputedStyle(node).textAlign
    ),
    "left"
  );
  assert.match(await page.locator("#primaryCodebook").textContent(), /直譯/);
  assert.match(await page.locator("#primaryCodebook").textContent(), /Braised Duck Feet with White Abalone Mushrooms/);
  assert.doesNotMatch(await page.locator("#primaryCodebook").textContent(), /Transliteration/);
  assert.equal(await page.locator("#primaryCodebook .example-preview").count(), 3);
  assert.equal(await page.locator("#secondaryCodebook .example-preview").count(), 6);
  assert.equal(await page.locator("#primaryCodebook .example-secondary").count(), 0);
  const firstExamplePreview = page.locator("#secondaryCodebook .example-preview").first();
  const previewCode = await firstExamplePreview.getAttribute("data-example-code");
  await firstExamplePreview.click();
  assert.equal(await page.locator("#codebookExampleModal").isVisible(), true);
  assert.equal(
    await page.locator("#codebookExampleList .codebook-example-row").count(),
    data.meta.secondary_counts[previewCode]
  );
  assert.equal(
    await page.locator("#codebookExampleList .codebook-example-row").first().evaluate(
      (node) => node.tagName
    ),
    "ARTICLE"
  );
  assert.equal(
    await page.locator("#codebookExampleList [data-example-entry]").count(),
    0
  );
  assert.ok(await page.locator("#codebookExampleList .example-secondary").count() > 0);
  await page.locator("#codebookExamplesClose").click();
  assert.equal(await page.locator("#codebookExampleModal").isHidden(), true);

  await page.locator('[data-route-link="ai-use"]').click();
  await page.waitForTimeout(100);
  assert.equal(await page.locator(".ai-page .page-intro .eyebrow").count(), 0);
  assert.equal(await page.locator(".ai-page .page-intro .page-lead").count(), 0);
  assert.match(await page.locator(".ai-page").textContent(), /DeepSeek V4\.1 Flash/);
  assert.match(await page.locator(".ai-page").textContent(), /70/);
  assert.match(await page.locator(".ai-page").textContent(), /12/);
  assert.equal(await page.locator(".credit-list li").count(), 2);
  assert.doesNotMatch(
    await page.locator(".credit-list").textContent(),
    /Jiaozi|Chinese dumplings|Hot egg tarts|Peking Duck/
  );

  await page.locator('[data-route-link="explorer"]').click();
  await page.waitForTimeout(150);
  await page.locator("#globalSearch").fill("tofu");
  await page.waitForTimeout(400);
  await page.locator("#categoryFilter").selectOption("mixed");
  await page.locator("#checkedFilter").selectOption("all");
  const sharedUrl = page.url();
  await page.reload({ waitUntil: "networkidle" });
  assert.equal(page.url(), sharedUrl);
  assert.equal(await page.locator("#globalSearch").inputValue(), "tofu");
  assert.equal(await page.locator("#categoryFilter").inputValue(), "mixed");

  await fs.mkdir(new URL("../tmp/site-test/", import.meta.url), { recursive: true });
  await page.screenshot({
    path: fileURLToPath(new URL("../tmp/site-test/desktop.png", import.meta.url)),
    fullPage: true
  });

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mobile.goto(`${baseURL}#home`, { waitUntil: "networkidle" });
  const overflow = await mobile.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  assert.ok(overflow <= 1, `mobile horizontal overflow: ${overflow}`);
  await mobile.locator("#mobileMenuButton").click();
  assert.equal(await mobile.locator("#siteNav").evaluate((node) => node.classList.contains("is-open")), true);
  assert.equal(await mobile.locator("#mobileMenuButton .menu-lines i").count(), 3);
  assert.notEqual(
    await mobile.locator("#mobileMenuButton").evaluate(
      (node) => getComputedStyle(node).borderRadius
    ),
    "0px"
  );
  await mobile.locator('[data-route-link="explorer"]').click();
  await mobile.waitForTimeout(150);
  assert.equal(await mobile.locator('[data-route="explorer"]').isVisible(), true);
  const explorerOverflow = await mobile.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  assert.ok(explorerOverflow <= 1, `mobile explorer horizontal overflow: ${explorerOverflow}`);
  await mobile.screenshot({
    path: fileURLToPath(new URL("../tmp/site-test/mobile-home.png", import.meta.url)),
    fullPage: true
  });
  await mobile.close();

  assert.deepEqual(consoleErrors, []);
  console.log("All site interaction tests passed.");
} finally {
  await browser.close();
}
