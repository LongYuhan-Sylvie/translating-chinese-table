import fs from "node:fs/promises";
import path from "node:path";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const root = process.cwd();
const inputPath = path.join(root, "output", "corpus", "chinese-menu-workbook.csv");
const outputDir = path.join(
  root,
  "outputs",
  "01a22618-e721-7a90-9eca-a20ee31af2c5",
);
const outputPath = path.join(outputDir, "中国菜名中英翻译与方式标注.xlsx");
const previewDir = path.join(root, "tmp", "spreadsheet-preview");

const font = "Arial";
const navy = "#315968";
const teal = "#3E7481";
const bodyText = "#25313A";
const rule = "#D8E3E6";
const light = "#F4F8F9";
const gold = "#B7812E";

let csvText = await fs.readFile(inputPath, "utf8");
csvText = csvText.replace(/^\uFEFF/, "");
const workbook = await Workbook.fromCSV(csvText, { sheetName: "翻译标注" });
const detail = workbook.worksheets.getItem("翻译标注");
const summary = workbook.worksheets.add("语料总览");
const notes = workbook.worksheets.add("分类说明");

const rowCount = 551;
const lastRow = rowCount;
const headers = [
  "编号",
  "中文菜名",
  "英文译名",
  "翻译方式",
  "细分方式",
  "判定依据",
  "菜系",
  "人工核查",
  "来源记录",
  "来源网址",
  "检索日期",
];

detail.getRange(`A1:K1`).values = [headers];
detail.getRange(`A1:K${lastRow}`).format.font = {
  name: font,
  size: 10,
  color: bodyText,
};
detail.getRange(`A1:K1`).format = {
  fill: navy,
  font: { name: font, size: 10, bold: true, color: "#FFFFFF" },
  verticalAlignment: "center",
};
detail.getRange(`A1:K1`).format.rowHeight = 28;
detail.getRange(`A1:K1`).format.borders = {
  bottom: { style: "thin", color: "#FFFFFF" },
};
detail.getRange(`A2:K${lastRow}`).format.verticalAlignment = "center";
detail.getRange(`A2:B${lastRow}`).format.alignment = "left";
detail.getRange(`C2:F${lastRow}`).format.alignment = "left";
detail.getRange(`C2:C${lastRow}`).format.wrapText = true;
detail.getRange(`E2:F${lastRow}`).format.wrapText = true;
detail.getRange(`I2:J${lastRow}`).format.wrapText = true;
detail.getRange(`A2:K${lastRow}`).format.rowHeight = 30;

const widths = {
  A: 11,
  B: 18,
  C: 38,
  D: 15,
  E: 20,
  F: 38,
  G: 11,
  H: 12,
  I: 38,
  J: 42,
  K: 13,
};
for (const [column, width] of Object.entries(widths)) {
  detail.getRange(`${column}:${column}`).format.columnWidth = width;
}

detail.getRange(`G2:G${lastRow}`).dataValidation = {
  rule: {
    type: "list",
    values: ["川菜", "鲁菜", "粤菜", "苏菜", "浙菜", "闽菜", "湘菜", "徽菜"],
  },
};
detail.getRange(`D2:D${lastRow}`).dataValidation = {
  rule: {
    type: "list",
    values: ["直译", "意译", "音译", "多种方式结合"],
  },
};
detail.getRange(`H2:H${lastRow}`).dataValidation = {
  rule: { type: "list", values: ["yes", "no"] },
};

for (const [method, fill, text] of [
  ["直译", "#DDECF0", "#245363"],
  ["意译", "#F4EADB", "#7D551A"],
  ["音译", "#E1EFE5", "#326344"],
  ["多种方式结合", "#E9E2F0", "#5D4776"],
]) {
  detail.getRange(`D2:D${lastRow}`).conditionalFormats.add("cellIs", {
    operator: "equal",
    formula: `"${method}"`,
    format: { fill, font: { bold: true, color: text } },
  });
}
detail.getRange(`H2:H${lastRow}`).conditionalFormats.add("cellIs", {
  operator: "equal",
  formula: `"no"`,
  format: { fill: "#FCE8E6", font: { color: "#A73A2F" } },
});
detail.getRange(`H2:H${lastRow}`).conditionalFormats.add("cellIs", {
  operator: "equal",
  formula: `"yes"`,
  format: { fill: "#E1EFE5", font: { color: "#326344" } },
});

const dates = detail.getRange(`K2:K${lastRow}`).values.map(([value]) => {
  const [year, month, day] = String(value).split("-").map(Number);
  return [new Date(year, month - 1, day)];
});
detail.getRange(`K2:K${lastRow}`).values = dates;
detail.getRange(`K2:K${lastRow}`).setNumberFormat("yyyy-mm-dd");
detail.getRange(`A2:A${lastRow}`).setNumberFormat("@");

const table = detail.tables.add(`A1:K${lastRow}`, true, "DishTranslationTable");
table.style = "TableStyleMedium2";
table.showFilterButton = true;
table.showBandedColumns = false;
detail.freezePanes.freezeRows(1);
detail.freezePanes.freezeColumns(3);
detail.showGridLines = false;
detail.tabColor = navy;

summary.showGridLines = false;
summary.tabColor = teal;
summary.getRange("A1:O28").format.font = { name: font, size: 10, color: bodyText };
summary.getRange("A1:O1").format.rowHeight = 30;
summary.getRange("A1").values = [["中国菜名中英翻译语料"]];
summary.getRange("A1").format.font = {
  name: font,
  size: 16,
  bold: true,
  color: navy,
};
summary.getRange("A2").values = [
  ["随机抽样 550 条；来源、原始行号和翻译方式均可追溯。"],
];
summary.getRange("A2").format.font = {
  name: font,
  size: 9,
  italic: true,
  color: "#5D6B74",
};
summary.getRange("A3:O3").format.borders = {
  bottom: { style: "thin", color: rule },
};

summary.getRange("A5:B9").values = [
  ["项目指标", "数值"],
  ["语料条目", `=COUNTA('翻译标注'!B2:B${lastRow})`],
  ["待人工核查", `=COUNTIF('翻译标注'!H2:H${lastRow},"no")`],
  ["已填菜系", `=COUNTIF('翻译标注'!G2:G${lastRow},"?*")`],
  ["候选池", 2922],
];
summary.getRange("A5:B5").format = {
  fill: navy,
  font: { name: font, size: 10, bold: true, color: "#FFFFFF" },
};
summary.getRange("A5:B9").format.borders = {
  insideHorizontal: { style: "thin", color: rule },
  top: { style: "thin", color: rule },
  bottom: { style: "thin", color: rule },
  left: { style: "thin", color: rule },
  right: { style: "thin", color: rule },
};
summary.getRange("A6:A9").format.fill = "#F7FAFB";
summary.getRange("B6:B9").format.alignment = "right";
summary.getRange("B6:B9").setNumberFormat("#,##0");
summary.getRange("A5:B9").format.rowHeight = 26;

summary.getRange("D5:E10").values = [
  ["翻译方式", "条目数"],
  ["直译", `=COUNTIF('翻译标注'!D2:D${lastRow},D6)`],
  ["意译", `=COUNTIF('翻译标注'!D2:D${lastRow},D7)`],
  ["音译", `=COUNTIF('翻译标注'!D2:D${lastRow},D8)`],
  ["多种方式结合", `=COUNTIF('翻译标注'!D2:D${lastRow},D9)`],
  ["合计", "=SUM(E6:E9)"],
];
summary.getRange("D5:E5").format = {
  fill: navy,
  font: { name: font, size: 10, bold: true, color: "#FFFFFF" },
};
summary.getRange("D5:E10").format.borders = {
  insideHorizontal: { style: "thin", color: rule },
  top: { style: "thin", color: rule },
  bottom: { style: "thin", color: rule },
  left: { style: "thin", color: rule },
  right: { style: "thin", color: rule },
};
summary.getRange("E6:E10").format.alignment = "right";
summary.getRange("E6:E10").setNumberFormat("#,##0");
summary.getRange("D6:D10").format.rowHeight = 25;
summary.getRange("D10:E10").format.fill = "#EAF1F3";
summary.getRange("D10:E10").format.font = { name: font, size: 10, bold: true };

summary.getRange("G5:O5").merge();
summary.getRange("G5").values = [["翻译方式分布"]];
summary.getRange("G5").format.font = {
  name: font,
  size: 12,
  bold: true,
  color: navy,
};
const chart = summary.charts.add("bar", summary.getRange("D5:E9"));
chart.setPosition("G6", "O19");
chart.title = "翻译方式分布";
chart.titleTextStyle.typeface = font;
chart.titleTextStyle.fontSize = 12;
chart.hasLegend = false;
chart.xAxis = {
  axisType: "textAxis",
  textStyle: { typeface: font, fontSize: 10 },
};
chart.yAxis = {
  numberFormatCode: "#,##0",
  numberFormatSourceLinked: false,
  textStyle: { typeface: font, fontSize: 10 },
};
chart.series.items[0].fill = teal;

summary.getRange("A12:C16").values = [
  ["工作状态", "说明", "下一步"],
  ["中英文对照", "已填入", "抽查原文与译文"],
  ["翻译方式", "规则初标", "逐条复核边界案例"],
  ["菜系", "待标注", "按川、鲁、粤、苏、浙、闽、湘、徽填写"],
  ["人工核查", "核查 70 条，更正 12 条", "未更正记录在其他设备上仍需核查"],
];
summary.getRange("A12:C12").format = {
  fill: navy,
  font: { name: font, size: 10, bold: true, color: "#FFFFFF" },
};
summary.getRange("A12:C16").format.borders = {
  insideHorizontal: { style: "thin", color: rule },
  top: { style: "thin", color: rule },
  bottom: { style: "thin", color: rule },
  left: { style: "thin", color: rule },
  right: { style: "thin", color: rule },
};
summary.getRange("A12:C16").format.wrapText = true;
summary.getRange("A12:C16").format.verticalAlignment = "center";
summary.getRange("A12:C16").format.rowHeight = 34;

summary.getRange("A22:O22").merge();
summary.getRange("A22").values = [
  ["来源：pythonik/Menu-Translation-Automation（GitHub，data.txt）；仓库未声明许可证，公开使用前需确认授权。"],
];
summary.getRange("A22").format.font = {
  name: font,
  size: 9,
  color: "#6A4C20",
};
summary.getRange("A22").format.fill = "#FAF2E4";
summary.getRange("A22").format.wrapText = true;
summary.getRange("A22").format.rowHeight = 34;

const summaryWidths = {
  A: 18,
  B: 14,
  C: 16,
  D: 18,
  E: 12,
  F: 3,
  G: 12,
  H: 12,
  I: 12,
  J: 12,
  K: 12,
  L: 12,
  M: 12,
  N: 12,
  O: 12,
};
for (const [column, width] of Object.entries(summaryWidths)) {
  summary.getRange(`${column}:${column}`).format.columnWidth = width;
}

notes.showGridLines = false;
notes.tabColor = "#B9C8CC";
notes.getRange("A1:H30").format.font = { name: font, size: 10, color: bodyText };
notes.getRange("A1").values = [["翻译方式分类说明"]];
notes.getRange("A1").format.font = {
  name: font,
  size: 16,
  bold: true,
  color: navy,
};
notes.getRange("A1:D1").format.rowHeight = 32;
notes.getRange("A2:F6").values = [
  ["类别", "判定规则", "典型形式", "示例"],
  ["直译", "核心食材、做法、口味或形态分别对应，名称结构基本保留。", "Braised Pork in Brown Sauce", "红烧猪肉"],
  ["意译", "用功能、食材或做法解释原名称；文化意象被替换或省略。", "Sliced Beef and Ox Tongue in Chili Sauce", "夫妻肺片"],
  ["音译", "译文仅保留拼音或通行罗马化名称，未展开英文语义。", "Jiaozi、Guotie", "饺子"],
  ["多种方式结合", "音译与语义翻译并存，或主要译名后附英文解释。", "Mapo Tofu；Jiaozi Stuffed with Pork", "麻婆豆腐；猪肉水饺"],
];
notes.getRange("A2:D2").format = {
  fill: navy,
  font: { name: font, size: 10, bold: true, color: "#FFFFFF" },
};
notes.getRange("A2:D6").format.borders = {
  insideHorizontal: { style: "thin", color: rule },
  insideVertical: { style: "thin", color: rule },
  top: { style: "thin", color: rule },
  bottom: { style: "thin", color: rule },
  left: { style: "thin", color: rule },
  right: { style: "thin", color: rule },
};
notes.getRange("A2:D6").format.wrapText = true;
notes.getRange("A2:D6").format.verticalAlignment = "top";
notes.getRange("A2:A6").format.font = { name: font, size: 10, bold: true };
notes.getRange("A2:D6").format.rowHeight = 42;

notes.getRange("A8:F8").values = [["字段", "含义"]];
notes.getRange("A9:F16").values = [
  ["编号", "候选记录唯一编号"],
  ["中文菜名", "source_text"],
  ["英文译名", "target_text"],
  ["翻译方式", "直译、意译、音译、多种方式结合"],
  ["细分方式", "本次标注命中的具体形式"],
  ["判定依据", "规则命中的核心概念或解释"],
  ["菜系 / 人工核查", "菜系待填写；核查列显示 yes 或 no"],
  ["来源记录 / 来源网址 / 检索日期", "回溯原始数据和采集时间"],
];
notes.getRange("A8:B8").format = {
  fill: navy,
  font: { name: font, size: 10, bold: true, color: "#FFFFFF" },
};
notes.getRange("A8:B16").format.borders = {
  insideHorizontal: { style: "thin", color: rule },
  top: { style: "thin", color: rule },
  bottom: { style: "thin", color: rule },
  left: { style: "thin", color: rule },
  right: { style: "thin", color: rule },
};
notes.getRange("A8:B16").format.wrapText = true;
notes.getRange("A8:B16").format.verticalAlignment = "center";
notes.getRange("A8:B16").format.rowHeight = 28;

notes.getRange("A19:F24").values = [
  ["抽样与限制", "说明"],
  ["候选池", "2,922 条中英文菜名配对"],
  ["过滤", "排除明显的酒、茶、咖啡、果汁和饮品条目"],
  ["抽样", "由 AI 以随机种子 20261129 随机抽取 550 条"],
  ["翻译方式", "规则初标，需人工复核边界案例"],
  ["重要限制", "当前数据尚无可靠八大菜系归属；仓库未声明许可证"],
];
notes.getRange("A19:B19").format = {
  fill: navy,
  font: { name: font, size: 10, bold: true, color: "#FFFFFF" },
};
notes.getRange("A19:B24").format.borders = {
  insideHorizontal: { style: "thin", color: rule },
  top: { style: "thin", color: rule },
  bottom: { style: "thin", color: rule },
  left: { style: "thin", color: rule },
  right: { style: "thin", color: rule },
};
notes.getRange("A19:B24").format.wrapText = true;
notes.getRange("A19:B24").format.verticalAlignment = "center";
notes.getRange("A19:B24").format.rowHeight = 32;

notes.getRange("A27:F27").merge();
notes.getRange("A27").values = [
  ["来源：https://github.com/pythonik/Menu-Translation-Automation | 检索日期：2026-11-29"],
];
notes.getRange("A27").format.font = {
  name: font,
  size: 9,
  italic: true,
  color: "#5D6B74",
};
const notesWidths = { A: 24, B: 24, C: 36, D: 44, E: 3, F: 20 };
for (const [column, width] of Object.entries(notesWidths)) {
  notes.getRange(`${column}:${column}`).format.columnWidth = width;
}

workbook.recalculate();
await fs.mkdir(outputDir, { recursive: true });
await fs.mkdir(previewDir, { recursive: true });

const summaryPreview = await workbook.render({
  sheetName: "语料总览",
  range: "A1:O28",
  scale: 1.5,
  format: "png",
});
await fs.writeFile(
  path.join(previewDir, "summary.png"),
  new Uint8Array(await summaryPreview.arrayBuffer()),
);

const detailPreview = await workbook.render({
  sheetName: "翻译标注",
  range: "A1:K18",
  scale: 1.2,
  format: "png",
});
await fs.writeFile(
  path.join(previewDir, "detail.png"),
  new Uint8Array(await detailPreview.arrayBuffer()),
);

const notesPreview = await workbook.render({
  sheetName: "分类说明",
  range: "A1:F27",
  scale: 1.5,
  format: "png",
});
await fs.writeFile(
  path.join(previewDir, "notes.png"),
  new Uint8Array(await notesPreview.arrayBuffer()),
);

const errors = await workbook.inspect({
  kind: "match",
  searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A|#NUM!|#NULL!|#SPILL!|#CALC!",
  options: { useRegex: true, maxResults: 300 },
  summary: "final formula error scan",
});
console.log(errors.ndjson);

const output = await SpreadsheetFile.exportXlsx(workbook);
await output.save(outputPath);

const reopenFile = await fs.readFile(outputPath);
const reopened = await SpreadsheetFile.importXlsx(reopenFile);
const sheets = await reopened.inspect({ kind: "sheet", include: "name" });
console.log(sheets.ndjson);
console.log(outputPath);
