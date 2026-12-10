from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    BaseDocTemplate,
    Frame,
    KeepTogether,
    PageBreak,
    PageTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)


ROOT = Path(__file__).resolve().parent
OUTPUT = ROOT / "output" / "pdf" / "2026R1-翻译技术期末项目说明-中文.pdf"


def register_fonts():
    pdfmetrics.registerFont(
        TTFont(
            "HeiLight",
            "/System/Library/Fonts/STHeiti Light.ttc",
            subfontIndex=0,
        )
    )
    pdfmetrics.registerFont(
        TTFont(
            "HeiMedium",
            "/System/Library/Fonts/STHeiti Medium.ttc",
            subfontIndex=0,
        )
    )
    pdfmetrics.registerFontFamily(
        "Hei",
        normal="HeiLight",
        bold="HeiMedium",
        italic="HeiLight",
        boldItalic="HeiMedium",
    )


def build_styles():
    base = getSampleStyleSheet()
    return {
        "eyebrow": ParagraphStyle(
            "Eyebrow",
            parent=base["Normal"],
            fontName="HeiMedium",
            fontSize=9,
            leading=13,
            textColor=colors.HexColor("#5C7785"),
            spaceAfter=4,
        ),
        "title": ParagraphStyle(
            "Title",
            parent=base["Title"],
            fontName="HeiMedium",
            fontSize=23,
            leading=33,
            alignment=TA_CENTER,
            textColor=colors.HexColor("#315968"),
            spaceAfter=8,
            wordWrap="CJK",
        ),
        "subtitle": ParagraphStyle(
            "Subtitle",
            parent=base["Normal"],
            fontName="HeiMedium",
            fontSize=13,
            leading=21,
            alignment=TA_CENTER,
            textColor=colors.HexColor("#4F6573"),
            spaceAfter=12,
            wordWrap="CJK",
        ),
        "cover_meta": ParagraphStyle(
            "CoverMeta",
            parent=base["Normal"],
            fontName="HeiLight",
            fontSize=10,
            leading=17,
            alignment=TA_CENTER,
            textColor=colors.HexColor("#455460"),
            spaceAfter=7,
            wordWrap="CJK",
        ),
        "cover_note": ParagraphStyle(
            "CoverNote",
            parent=base["Normal"],
            fontName="HeiLight",
            fontSize=9.2,
            leading=15,
            alignment=TA_CENTER,
            textColor=colors.HexColor("#5B6872"),
            wordWrap="CJK",
        ),
        "h1": ParagraphStyle(
            "H1",
            parent=base["Heading1"],
            fontName="HeiMedium",
            fontSize=15,
            leading=21,
            textColor=colors.HexColor("#345F6C"),
            spaceBefore=13,
            spaceAfter=7,
            keepWithNext=True,
            wordWrap="CJK",
        ),
        "h2": ParagraphStyle(
            "H2",
            parent=base["Heading2"],
            fontName="HeiMedium",
            fontSize=12,
            leading=18,
            textColor=colors.HexColor("#3F6E7D"),
            spaceBefore=9,
            spaceAfter=4,
            keepWithNext=True,
            wordWrap="CJK",
        ),
        "h3": ParagraphStyle(
            "H3",
            parent=base["Heading3"],
            fontName="HeiMedium",
            fontSize=10.4,
            leading=16,
            textColor=colors.HexColor("#416673"),
            spaceBefore=7,
            spaceAfter=3,
            keepWithNext=True,
            wordWrap="CJK",
        ),
        "body": ParagraphStyle(
            "Body",
            parent=base["BodyText"],
            fontName="HeiLight",
            fontSize=9.3,
            leading=14.3,
            textColor=colors.HexColor("#27323A"),
            spaceAfter=5,
            wordWrap="CJK",
            splitLongWords=1,
        ),
        "body_tight": ParagraphStyle(
            "BodyTight",
            parent=base["BodyText"],
            fontName="HeiLight",
            fontSize=9.1,
            leading=13.7,
            textColor=colors.HexColor("#27323A"),
            spaceAfter=3,
            wordWrap="CJK",
            splitLongWords=1,
        ),
        "bullet": ParagraphStyle(
            "Bullet",
            parent=base["BodyText"],
            fontName="HeiLight",
            fontSize=9.15,
            leading=14.1,
            leftIndent=14,
            firstLineIndent=-9,
            bulletIndent=4,
            textColor=colors.HexColor("#27323A"),
            spaceAfter=3,
            wordWrap="CJK",
            splitLongWords=1,
        ),
        "bullet2": ParagraphStyle(
            "Bullet2",
            parent=base["BodyText"],
            fontName="HeiLight",
            fontSize=8.95,
            leading=13.7,
            leftIndent=27,
            firstLineIndent=-8,
            bulletIndent=17,
            textColor=colors.HexColor("#27323A"),
            spaceAfter=2.5,
            wordWrap="CJK",
            splitLongWords=1,
        ),
        "number": ParagraphStyle(
            "Number",
            parent=base["BodyText"],
            fontName="HeiLight",
            fontSize=9.2,
            leading=14.2,
            leftIndent=25,
            firstLineIndent=-17,
            textColor=colors.HexColor("#27323A"),
            spaceAfter=2.5,
            wordWrap="CJK",
            splitLongWords=1,
        ),
        "callout": ParagraphStyle(
            "Callout",
            parent=base["BodyText"],
            fontName="HeiLight",
            fontSize=9.2,
            leading=14.2,
            textColor=colors.HexColor("#253943"),
            wordWrap="CJK",
        ),
        "table_head": ParagraphStyle(
            "TableHead",
            parent=base["BodyText"],
            fontName="HeiMedium",
            fontSize=8.8,
            leading=12.4,
            textColor=colors.HexColor("#FFFFFF"),
            wordWrap="CJK",
        ),
        "table_cell": ParagraphStyle(
            "TableCell",
            parent=base["BodyText"],
            fontName="HeiLight",
            fontSize=8.5,
            leading=12.4,
            textColor=colors.HexColor("#28343B"),
            wordWrap="CJK",
            splitLongWords=1,
        ),
        "table_field": ParagraphStyle(
            "TableField",
            parent=base["BodyText"],
            fontName="HeiMedium",
            fontSize=8.2,
            leading=12.3,
            textColor=colors.HexColor("#355B68"),
            wordWrap="CJK",
        ),
        "small": ParagraphStyle(
            "Small",
            parent=base["BodyText"],
            fontName="HeiLight",
            fontSize=8.3,
            leading=12.2,
            textColor=colors.HexColor("#5F6B73"),
            wordWrap="CJK",
        ),
        "footer": ParagraphStyle(
            "Footer",
            parent=base["Normal"],
            fontName="HeiLight",
            fontSize=8,
            leading=10,
            alignment=TA_CENTER,
            textColor=colors.HexColor("#6F7B83"),
        ),
    }


BLUE = colors.HexColor("#315968")
TEAL = colors.HexColor("#3E7481")
LIGHT_BLUE = colors.HexColor("#EDF3F5")
LIGHT_TEAL = colors.HexColor("#E7F0F1")
RULE = colors.HexColor("#C8D7DB")
INK = colors.HexColor("#27323A")


def p(text, style):
    return Paragraph(text, style)


def bullet(text, styles, level=1):
    style = styles["bullet"] if level == 1 else styles["bullet2"]
    return Paragraph(text, style, bulletText="•")


def numbered(number, text, styles):
    return Paragraph(text, styles["number"], bulletText=f"{number}.")


def callout(lines, styles, background=LIGHT_BLUE, accent=TEAL):
    content = []
    for i, line in enumerate(lines):
        style = styles["callout"] if i == 0 else styles["body_tight"]
        content.append(p(line, style))
    table = Table([[content]], colWidths=[171 * mm])
    table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), background),
                ("BOX", (0, 0), (-1, -1), 0.5, colors.HexColor("#D8E3E6")),
                ("LINEBEFORE", (0, 0), (0, -1), 3.5, accent),
                ("LEFTPADDING", (0, 0), (-1, -1), 11),
                ("RIGHTPADDING", (0, 0), (-1, -1), 11),
                ("TOPPADDING", (0, 0), (-1, -1), 8),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 8),
            ]
        )
    )
    return table


def make_table(header, rows, widths, styles, field_column=False):
    data = [
        [p(header[0], styles["table_head"]), p(header[1], styles["table_head"])]
    ]
    for left, right in rows:
        left_style = styles["table_field"] if field_column else styles["table_cell"]
        data.append([p(left, left_style), p(right, styles["table_cell"])])
    table = Table(data, colWidths=widths, repeatRows=1, hAlign="LEFT")
    table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), TEAL),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, LIGHT_BLUE]),
                ("GRID", (0, 0), (-1, -1), 0.35, RULE),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 7),
                ("RIGHTPADDING", (0, 0), (-1, -1), 7),
                ("TOPPADDING", (0, 0), (-1, -1), 5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
            ]
        )
    )
    return table


def section_rule():
    table = Table([[""]], colWidths=[171 * mm], rowHeights=[1])
    table.setStyle(
        TableStyle(
            [
                ("LINEABOVE", (0, 0), (-1, -1), 0.7, RULE),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
            ]
        )
    )
    return table


class ProjectDocTemplate(BaseDocTemplate):
    def __init__(self, filename, **kwargs):
        super().__init__(filename, **kwargs)
        frame = Frame(
            self.leftMargin,
            self.bottomMargin,
            self.width,
            self.height,
            id="content",
            leftPadding=0,
            rightPadding=0,
            topPadding=0,
            bottomPadding=0,
        )
        self.addPageTemplates(PageTemplate(id="main", frames=[frame], onPage=self.draw_page))

    def draw_page(self, canvas, doc):
        canvas.saveState()
        width, height = A4
        if doc.page > 1:
            canvas.setStrokeColor(RULE)
            canvas.setLineWidth(0.55)
            canvas.line(doc.leftMargin, height - 28 * mm, width - doc.rightMargin, height - 28 * mm)
            canvas.setFillColor(colors.HexColor("#5A6C77"))
            canvas.setFont("HeiLight", 7.6)
            canvas.drawString(doc.leftMargin, height - 23 * mm, "2026R1 人工智能时代的翻译技术")
            canvas.drawRightString(width - doc.rightMargin, height - 23 * mm, "期末项目说明")
        else:
            canvas.setFillColor(TEAL)
            canvas.rect(0, height - 5 * mm, width, 5 * mm, fill=1, stroke=0)
            canvas.setFillColor(colors.HexColor("#EAF1F3"))
            canvas.rect(0, 0, width, 4 * mm, fill=1, stroke=0)

        canvas.setFillColor(colors.HexColor("#6B7880"))
        canvas.setFont("HeiLight", 7.6)
        page_label = f"第 {doc.page} 页" if doc.page > 1 else "中文译文"
        canvas.drawCentredString(width / 2, 14 * mm, page_label)
        canvas.restoreState()


def build_story(styles):
    story = []
    h1 = lambda text: p(text, styles["h1"])
    h2 = lambda text: p(text, styles["h2"])
    h3 = lambda text: p(text, styles["h3"])
    body = lambda text: p(text, styles["body"])
    tight = lambda text: p(text, styles["body_tight"])
    small = lambda text: p(text, styles["small"])

    # Page 1 - Cover and introduction
    story += [
        Spacer(1, 13 * mm),
        p("2026R1 · 期末项目说明 · 中文译文", styles["eyebrow"]),
        Spacer(1, 7 * mm),
        p("人工智能时代的翻译技术", styles["title"]),
        p("期末项目：构建翻译与语言学研究语料库浏览器", styles["subtitle"]),
        Spacer(1, 3 * mm),
        p("课程：人工智能时代的翻译技术（2026R1）", styles["cover_meta"]),
        p("香港中文大学翻译系", styles["cover_meta"]),
        p("截止日期：2026 年 12 月 5 日", styles["cover_meta"]),
        Spacer(1, 7 * mm),
        callout(
            [
                "<b>个人作业。</b>你的成果是一个发布在 GitHub Pages 上的<b>网站</b>，其中包含一个交互式语料库浏览器和一份学习报告。",
                "<b>提交截止：</b>2026 年 12 月 5 日",
                "<b>提交内容：</b>你的 GitHub Pages 网站网址，以及 GitHub 仓库网址。",
            ],
            styles,
        ),
        Spacer(1, 6 * mm),
        h1("你将完成的内容"),
        body(
            "选择一个你感兴趣的翻译或语言学主题，构建一个包含 <b>500 条条目</b>的小型语料库，然后使用 AI 智能体协助你搭建网站。访客应能搜索和筛选该语料库，并通过<b>至少三种交互式可视化</b>查看数据。"
        ),
        body(
            "在同一网站上撰写一份<b>学习报告</b>，讲述你的项目过程。你不需要手写代码。本项目的重点在于学习如何<b>指导 AI 智能体、核查其工作，并对翻译数据进行批判性思考</b>。"
        ),
        h1("选题"),
        body("你可以自行选择主题和标题。开始前，请先问自己："),
        numbered("1", "我能否从现有且可追溯的来源获得 500 条条目？", styles),
        numbered("2", "是否存在可以分类的、清晰可见的翻译模式、策略或分歧？", styles),
        numbered("3", "我能否用翻译研究中的概念解释我的发现？", styles),
        numbered("4", "搜索、筛选和图表是否确实有助于我的分析？", styles),
        numbered("5", "我的主题是否涉及粗俗语、政治敏感内容或个人数据？若涉及，我将如何处理？", styles),
        Spacer(1, 2 * mm),
        body(
            "附录 A 列出了选题建议，附录 B 提供了选题检查清单。短条目（标牌、菜单项、站名、术语、标题、简短字幕行）更容易收集和核查。条目不必只有一个词：只要在 <b>unit</b> 字段中记录单位，句子对，或从句子对中提取的关键术语，也可以构成一个条目。"
        ),
        PageBreak(),
    ]

    # Page 2 - Corpus
    story += [
        h1("语料库"),
        bullet("<b>规模：</b>至少 500 条条目。", styles),
        body(
            "请使用现有语料库。请从现成来源开始，不要手动录入数据。以下列出可探索的来源示例。请始终核查每个来源的使用条款。"
        ),
        bullet(
            "<b>OPUS</b>（<link href='https://opus.nlpl.eu/' color='#2B6675'>opus.nlpl.eu</link>）：大型平行语料库集合，包括 OpenSubtitles。",
            styles,
            2,
        ),
        bullet(
            "<b>OpenSubtitles 2024 平行字幕</b>（英语至简体中文，en-zh_CN）。这是课程示例网站使用的语料库，因此你可以将自己的作品与它比较。该语料库约有 2,200 万个句子对，规模很大，必须从中抽样（见下文）。",
            styles,
            2,
        ),
        bullet(
            "<b>台湾国家教育研究院（NAER，國家教育研究院）</b>的术语数据库“樂詞網”（<link href='https://terms.naer.edu.tw/' color='#2B6675'>terms.naer.edu.tw</link>）。它主要收录词级术语，适合作为术语级条目。",
            styles,
            2,
        ),
        bullet(
            "<b>香港开放数据平台</b>（<link href='https://data.gov.hk/' color='#2B6675'>data.gov.hk</link>）：香港政府各部门的开放数据集，包括地名、公共设施和公共公告等双语列表。请核查每个数据集的许可；平台条款允许在清晰注明来源及 DATA.GOV.HK 的前提下免费使用。",
            styles,
            2,
        ),
        bullet(
            "<b>香港政府双语资料</b>，例如法律、新闻稿、地名和街道名称。",
            styles,
            2,
        ),
        bullet(
            "<b>香港电子版法例</b>（<link href='https://www.elegislation.gov.hk/' color='#2B6675'>elegislation.gov.hk</link>）：以英文和中文提供的香港条例电子版。其内容受版权保护，使用前请查阅版权政策与使用条款。只使用标明章节的短引文，并在 <b>source</b> 中记录网址和检索日期。",
            styles,
            2,
        ),
        bullet(
            "<b>你自行收集的公共标牌、菜单或应用界面</b>，可附带照片或截图。",
            styles,
            2,
        ),
        bullet(
            "<b>Tatoeba</b>（<link href='https://tatoeba.org/' color='#2B6675'>tatoeba.org</link>）：可下载多种语言的句子对，适用其自身许可。",
            styles,
            2,
        ),
        bullet(
            "<b>使用爬虫收集的双语数据。</b>你可以编写小型爬虫采集双语网页，例如香港政府的双语新闻稿或电子版法例中的双语文本。请先检查 robots.txt 和网站条款，限制请求频率，为每条条目在 <b>source</b> 中记录页面网址和检索日期，并只保留所需的句子对，而非整份文档。",
            styles,
            2,
        ),
        Spacer(1, 2 * mm),
        body(
            "<b>抽样，而不是挑拣。</b>只取前 500 行、连续 500 行，或选择你最喜欢的条目，都不能公平反映语料库。请使用有记录、可复现的方法，例如："
        ),
        numbered("1", "用固定随机种子抽取句子 ID，并记录该种子。", styles),
        numbered(
            "2",
            "仅保留通过预先声明筛选条件的句子对，例如：双方均非空、英文包含字母、长度在指定范围内。",
            styles,
        ),
        numbered(
            "3",
            "在报告的方法部分记录抽样方法、随机种子、筛选条件，以及被剔除的候选条目数量。",
            styles,
        ),
        Spacer(1, 2 * mm),
        body(
            "使用 AI 智能体收集和清理数据（提取、去重、格式化和规范化）。<b>绝不要虚构数据。</b>不要让 AI 生成不存在的句子、译文或来源。伪造数据将被扣分，并且必须重做。"
        ),
        PageBreak(),
    ]

    # Page 3 - Required fields and quality
    story += [
        h1("0.3.1 必填字段"),
        make_table(
            ["字段", "说明"],
            [
                ("source_text", "原文"),
                ("target_text", "译文"),
                (
                    "source",
                    "条目来源：语料库名称及版本、句子 ID 或网址，以及收集日期。例如：OpenSubtitles 2024 en-zh_CN，句子 ID 7180，抽样日期 2026-11-02，随机种子 2026。",
                ),
                ("category", "你的分类，例如翻译策略、领域或文本类型。"),
                ("human_checked", "yes 或 no：你是否亲自核查了该条目。"),
            ],
            [31 * mm, 140 * mm],
            styles,
            field_column=True,
        ),
        Spacer(1, 3 * mm),
        tight(
            "<b>可选字段（元数据）：</b>unit（术语、短语或句子对）、key_term（为分析提取的词或短语，如适用）、year、genre、translator、region、notes 等。如果你在分析中使用 <b>unit</b> 或 <b>key_term</b>，请在数据文件中包含这些字段。"
        ),
        h1("0.3.2 质量检查"),
        body(
            "请对照原始来源手动核查至少 50 条条目，并确保你核查的每一条条目都正确。将其标记为 <b>human_checked = yes</b>。请随机抽样，在报告中说明抽样方式，并报告你发现和改正的错误数量。例如：“我核查了 50 条条目，发现并改正了 4 个错误。”"
        ),
        body(
            "并不要求数据完美无缺。真正重要的是：系统能够正常运行，并且如实说明其局限。"
        ),
        h1("0.3.3 标注规范（Codebook，必做）"),
        body(
            "在标注 500 条条目之前，请先编写一份标注规范。这是一份简短文件，用于定义每个类别、说明应用规则，并提供示例。"
        ),
        h2("每个类别必须包括："),
        numbered("1", "<b>名称</b>", styles),
        numbered("2", "<b>定义</b>（一到两句话）", styles),
        numbered(
            "3",
            "<b>理论来源</b>，例如 Venuti（1995）关于归化的论述，或 Vinay &amp; Darbelnet 的翻译程序。",
            styles,
        ),
        numbered("4", "<b>判断规则</b>：你如何决定某条目属于该类别。", styles),
        numbered("5", "<b>正例和反例</b>", styles),
        numbered(
            "6",
            "<b>边界案例</b>：可能同时符合两个类别的条目，以及你最终如何判断。",
            styles,
        ),
        Spacer(1, 1.5 * mm),
        body(
            "使用 3 至 6 个类别。先在 20 至 30 条条目上测试，再修订规范。请简短记录每次修改标注规范的内容及原因。将这份记录放在报告的方法部分，紧邻 50 条条目的手动核查结果，因为二者共同展示了数据的可靠性。"
        ),
        callout(
            [
                "AI 可以起草标注规范，并将其应用到你的数据上。但是，你<b>必须用自己的话重写定义</b>，并且必须能够在口头汇报中解释每个类别。",
                "示例标注规范位于示例网站的 <b>codebook.html</b>；它只是说明，不是标准答案。",
            ],
            styles,
            background=colors.HexColor("#F5F2EA"),
            accent=colors.HexColor("#AA8450"),
        ),
        PageBreak(),
    ]

    # Page 4 - Website requirements, part 1
    story += [
        h1("网站要求"),
        body(
            "网站必须是<b>静态</b>的（HTML、CSS、JavaScript，以及 JSON 等数据文件），不需要服务器或数据库。"
        ),
        numbered("1", "<b>搜索：</b>访客可以按关键词搜索语料库。", styles),
        numbered(
            "2",
            "<b>筛选：</b>访客至少可以按 <b>category</b> 和 <b>human_checked</b> 筛选。",
            styles,
        ),
        numbered(
            "3",
            "<b>可视化：</b>至少提供三种交互式可视化。仅有简单的柱状图和饼图不符合要求。请从以下类别中至少选择三种<b>不同类型</b>的可视化，并使其服务于你的研究问题：",
            styles,
        ),
        bullet(
            "<b>关系型：</b>交互式网络图（词语及其译文）、弦图（英文术语与中文术语之间的流向），或桑基图（从源类别到目标类别的数量流向）。",
            styles,
            2,
        ),
        bullet(
            "<b>层级型：</b>矩形树图或旭日图（将类别细分为子类别）。",
            styles,
            2,
        ),
        bullet(
            "<b>词汇型：</b>词云，或双语 KWIC（关键词上下文）查看器。",
            styles,
            2,
        ),
        bullet(
            "<b>分布型：</b>热力图（例如按来源展示类别）、散点图，或时间线。",
            styles,
            2,
        ),
        bullet(
            "<b>表格型：</b>可排序、可筛选并支持导出 CSV 的交互式数据表格。",
            styles,
            2,
        ),
        bullet(
            "<b>可视化必须响应筛选条件：</b>当访客更改筛选条件（category、human_checked 及你使用的任何其他字段）时，每个可视化和数据表格都必须更新。",
            styles,
            2,
        ),
        bullet(
            "<b>可视化之间以及可视化与搜索之间必须联动。</b>点击某个可视化中的元素（节点、词语、扇形或桑基图中的带状区域）时，其他可视化和表格必须更新。任何可视化中显示的词或术语都必须可点击，并能打开已预先填入该词搜索结果的搜索页。搜索状态（筛选条件、选定术语）必须写入 URL，以便访客分享精确视图。",
            styles,
            2,
        ),
        bullet(
            "<b>至少一个可视化必须提供真正的控件，而不仅是点击。</b>例如网络图可提供：排名前若干术语的数量、最小链接权重、关键词筛选、缩放和平移、拖动并固定节点。访客应能在不编辑代码的情况下改变视图。",
            styles,
            2,
        ),
        bullet(
            "<b>每个可视化都需要一句说明其回答何问题的图注。</b>报告的分析部分必须按名称提及每个可视化。",
            styles,
            2,
        ),
        bullet(
            "<b>核对数字。</b>在相同筛选条件下，每个图表都必须与底层表格一致。",
            styles,
            2,
        ),
        h1("4. 学习报告"),
        body("在同一网站上创建一个页面，包含文字和图片或图表。报告中必须包含以下部分："),
        numbered("1", "<b>起源：</b>你为什么选择该主题。", styles),
        numbered("2", "<b>背景：</b>是什么引导你研究这一主题。", styles),
        numbered("3", "<b>研究空白：</b>现有材料中缺少或不清晰的内容。", styles),
        numbered("4", "<b>研究问题：</b>你试图解决哪些问题。", styles),
        numbered("5", "<b>方法：</b>你如何构建语料库和系统。", styles),
        numbered("6", "<b>分析：</b>数据揭示了什么（使用你的图表）。", styles),
        numbered("7", "<b>结论：</b>你取得了什么成果。", styles),
        numbered(
            "8",
            "<b>反思：</b>你学到了什么、过程中有哪些困难、你会如何改进，以及 AI 能为你做什么、不能做什么。",
            styles,
        ),
        PageBreak(),
    ]

    # Page 5 - Remaining website and publishing
    story += [
        numbered(
            "5",
            "<b>AI 使用声明</b>（简短页面或章节）：见第 6 节。",
            styles,
        ),
        numbered(
            "6",
            "<b>标注规范页面：</b>你编写的标注规范（见第 3 节）必须发布在网站上。",
            styles,
        ),
        numbered(
            "7",
            "<b>双语界面：</b>网站必须能在英文和繁体中文之间切换。默认语言为英文。你可以保留数据的原始语言；只有界面文本（标题、标签、按钮、报告文本、标注规范文本）需要双语。使用简单的语言切换开关即可，类似示例网站中的开关。",
            styles,
        ),
        Spacer(1, 2 * mm),
        callout(
            [
                "除非你愿意，否则<b>不必翻译语料库数据</b>。课程要求的中文报告文本应使用<b>繁体中文</b>。",
            ],
            styles,
        ),
        h1("参考项目"),
        body(
            "可运行的示例网站：<link href='https://nova-abbott.github.io/tt-example-site/' color='#2B6675'>nova-abbott.github.io/tt-example-site/</link>，源代码仓库为 <b>tt-example-site</b>。示例使用 500 个 OpenSubtitles 2024 句子对，并包含六个可视化：分别针对三个字段的柱状图、共现网络、桑基图和矩形树图。请参考各组成部分如何衔接，而不是照搬：你的主题、类别和可视化必须由你自己设计。"
        ),
        body(
            "本系的 <b>NV Atlas</b>（<link href='https://nvatlas.tra.cuhk.edu.hk/' color='#2B6675'>nvatlas.tra.cuhk.edu.hk</link>）是一个规模更大的完整项目，可供参考。它有三种搜索模式、六种可视化界面（网络图、矩形树图、词云、桑基图、旭日图和弦图），以及“关于”“统计”和“反馈”页面。"
        ),
        body(
            "本系的另一个网站 <b>WTF-Trans</b>（<link href='https://wtf-trans.tra.cuhk.edu.hk/' color='#2B6675'>wtf-trans.tra.cuhk.edu.hk</link>）将相同理念应用于不同主题：粗俗语的翻译。该网站仍在开发中。其网络图具有更细致的控件，例如显示排名前多少术语、每个术语显示多少译文、最小链接权重、关键词筛选和固定节点；可从中获取灵感。请注意，该网站包含粗俗语。"
        ),
        body(
            "请观察这两个网站中的可视化如何相互联动，以及如何与搜索联动。你的网站不必达到如此规模，但至少要有三种可视化达到同等交互程度。"
        ),
        h1("使用 GitHub Pages 发布"),
        numbered("1", "在你的 GitHub 账户中创建一个公开仓库。", styles),
        numbered("2", "将网站文件放入仓库，并确保入口文件为 <b>index.html</b>。", styles),
        numbered(
            "3",
            "在仓库中进入 <b>Settings &gt; Pages</b>，选择 <b>main</b> 分支和根目录，然后保存。",
            styles,
        ),
        numbered(
            "4",
            "几分钟后，网站将可通过 <b>https://&lt;your-username&gt;.github.io/&lt;repository-name&gt;/</b> 访问。",
            styles,
        ),
        Spacer(1, 2 * mm),
        callout(
            [
                "注意：GitHub Pages 网站会在互联网上<b>公开</b>。请将它视为可向未来雇主或项目展示的作品集。",
            ],
            styles,
            background=colors.HexColor("#F5F2EA"),
            accent=colors.HexColor("#AA8450"),
        ),
        PageBreak(),
    ]

    # Page 6 - AI declaration and privacy
    story += [
        h1("AI 使用声明（一页）"),
        body("请如实、简洁地说明："),
        bullet(
            "你使用了哪些 AI 工具，以及其底层 LLM（如知道，请提供模型名称和版本）。",
            styles,
        ),
        bullet(
            "你要求 AI 完成了哪些工作，例如收集数据、清理数据、编写代码或起草文本。",
            styles,
        ),
        bullet("你自己完成了什么，以及你手动核查了什么。", styles),
        bullet("一两个效果良好的提示词示例。", styles),
        bullet("AI 做错的一件事，以及你如何发现该错误。", styles),
        Spacer(1, 2 * mm),
        body("不需要提交完整的聊天记录。"),
        h1("版权与隐私（请务必阅读）"),
        bullet(
            "只使用你可以合法用于课程作业和公开展示的材料。如有疑问，请检查来源的使用条款；如果仍无法确定，请选择其他材料。",
            styles,
        ),
        bullet(
            "不要在网站上放置完整的受版权保护文本，例如整本小说、完整一集字幕或完整歌词。附有清晰来源的短引文可以使用。",
            styles,
        ),
        bullet(
            "不要发布个人信息，例如电话号码、家庭住址或他人的私人数据。你的学号可以发布。",
            styles,
        ),
        bullet(
            "请明确标注粗俗语或敏感内容，并考虑增加警告提示后再显示。",
            styles,
        ),
        bullet("你的网站是公开的，你需要对自己发布的内容负责。", styles),
        Spacer(1, 6 * mm),
        section_rule(),
        Spacer(1, 5 * mm),
        h2("提交前自查"),
        bullet("网站是否可从公开链接访问，且入口文件为 index.html。", styles),
        bullet("搜索、筛选和至少三种不同类型的可视化是否都能正常运行。", styles),
        bullet("筛选条件变化时，图表和数据表格是否同步更新。", styles),
        bullet("界面是否可在英文与繁体中文之间切换，并默认显示英文。", styles),
        bullet("学习报告、标注规范、AI 使用声明是否都已发布。", styles),
        bullet("数字与图表是否经过核对，所有来源和检索日期是否完整。", styles),
        PageBreak(),
    ]

    # Page 7 - Grading and oral presentation
    story += [
        h1("评分"),
        make_table(
            ["评分项目", "权重"],
            [
                ("学习报告：起源、研究空白、结论、反思", "25%"),
                ("语料库质量：来源可追溯、抽查、类别一致", "20%"),
                ("网站：搜索、筛选、交互式可视化、标注规范、双语界面", "25%"),
                ("分析与结论（包括标注规范的设计理由）", "20%"),
                ("AI 使用声明与反思", "10%"),
                ("<b>总分</b>", "<b>100%</b>"),
            ],
            [145 * mm, 26 * mm],
            styles,
        ),
        Spacer(1, 2 * mm),
        body("网站上的报告是主要的书面提交成果。"),
        h1("0.8.1 口头汇报（单独评分）"),
        bullet("<b>形式：</b>课堂现场汇报。", styles),
        bullet("<b>时长：</b>每人五分钟，随后进行简短问答。", styles),
        bullet(
            "<b>内容：</b>说明你的研究，包括起源、研究空白、主要发现，并举例说明你如何使用标注规范判断一个条目的类别。",
            styles,
        ),
        bullet(
            "<b>评估：</b>口头汇报单独评分，不计入上述 100% 的总分。",
            styles,
        ),
        h1("提示"),
        bullet(
            "从小处开始：先在 20 至 30 条条目上测试类别，再扩展到 500 条或更多。",
            styles,
        ),
        bullet(
            "在收集全部数据前确定类别，并逐条写清每个类别的含义。",
            styles,
        ),
        bullet("经常保存工作，并提交到 GitHub。", styles),
        bullet(
            "如果出现问题，请准确告诉 AI 你看到了什么，例如复制错误信息或描述屏幕内容。",
            styles,
        ),
        bullet(
            "核对图表中的数字是否与表格一致。AI 可能生成看似正确、实际错误的图表。",
            styles,
        ),
        Spacer(1, 3 * mm),
        callout(
            ["祝你好运，也希望你享受这个过程。"],
            styles,
        ),
        PageBreak(),
    ]

    # Page 8 - Appendix A, items 1-16
    story += [
        h1("附录 A：选题建议"),
        body(
            "以下只是起点，不是强制要求。你可以改编其中一项，也可以自行选题。在确定主题前，请检查语料库来源是否符合第 3 节的要求。"
        ),
        h2("本地语言景观"),
        numbered(
            "1",
            "香港、台湾和中国内地商铺名称及品牌名称的中英翻译。",
            styles,
        ),
        numbered(
            "2",
            "医院和诊所标牌的英文名称，例如“急症室”“門診”，以及不同机构之间的一致性。",
            styles,
        ),
        numbered(
            "3",
            "公共交通中的双语公告和标牌：巴士与小巴上不同译法的差异。",
            styles,
        ),
        h2("法律与官方文件"),
        numbered(
            "4",
            "香港和新加坡法律术语的中文译法，例如 tort、estoppel。",
            styles,
        ),
        numbered(
            "5",
            "不同年代判决书中 reasonable person 中文译法的变化。",
            styles,
        ),
        numbered(
            "6",
            "公司注册术语：有限公司、股份有限公司及对应英文形式 Ltd.、Inc.。",
            styles,
        ),
        numbered(
            "7",
            "香港法例中的双语一致性：须、可分别与 shall、may 如何对应。电子版法例是一个可能来源，但请留意第 3 节所述版权要求。",
            styles,
        ),
        h2("文学与文化"),
        numbered(
            "8",
            "金庸小说英译本中的武侠词汇，例如不同译者对“輕功”“內力”的处理。",
            styles,
        ),
        numbered(
            "9",
            "村上春树作品在香港和台湾的中文译本：书名与人名。",
            styles,
        ),
        numbered(
            "10",
            "粤语歌词的英译策略，例如 Beyond、林夕的作品。",
            styles,
        ),
        numbered(
            "11",
            "双语儿童绘本中节日、饮食等文化元素的本地化。",
            styles,
        ),
        h2("媒体与字幕"),
        numbered(
            "12",
            "韩剧和日剧的繁体中文字幕：同一台词在香港风格与台湾风格中的差异。",
            styles,
        ),
        numbered(
            "13",
            "港剧字幕中粤语俚语和粗俗语的翻译：弱化、替换或保留。涉及粗俗语时，请遵守第 7 节规则。",
            styles,
        ),
        numbered(
            "14",
            "中文新闻标题的英文译文：标题中常见的夸张和省略。",
            styles,
        ),
        numbered(
            "15",
            "YouTube 双语字幕：用户生成字幕与专业字幕的差异。",
            styles,
        ),
        h2("商业与产品"),
        numbered(
            "16",
            "食品包装上营养成分和配料术语的英文标注，例如“反式脂肪”“鈉”。",
            styles,
        ),
        PageBreak(),
    ]

    # Page 9 - Appendix A, items 17-31
    story += [
        numbered(
            "17",
            "应用界面的本地化：同一功能在 iOS、Android、微信和 WhatsApp 中的命名。",
            styles,
        ),
        numbered(
            "18",
            "电商商品描述中的机器翻译痕迹：人类文本与机器文本的词汇特征。",
            styles,
        ),
        h2("语言政策与社会语言学"),
        numbered(
            "19",
            "香港政府网站中中英文术语的一致性，例如“市民”与“公民”。",
            styles,
        ),
        numbered(
            "20",
            "不同大学对学院和学校的英文命名，例如 Faculty of Arts 的不同中文对应形式。",
            styles,
        ),
        numbered(
            "21",
            "香港、台湾和中国内地外来词采取音译还是意译，例如咖啡、沙律、忌廉。",
            styles,
        ),
        numbered(
            "22",
            "三个地区之间的词汇差异，例如軟件、軟體，地鐵、捷運，視頻、影片。",
            styles,
        ),
        numbered(
            "23",
            "香港和台湾的影视片名：哪些倾向意译，哪些倾向商业性改写。",
            styles,
        ),
        numbered(
            "24",
            "政策术语英文译法随时间的变化，例如“一國兩制”。",
            styles,
        ),
        numbered(
            "25",
            "港铁站名和公共标牌中的一致性与例外。",
            styles,
        ),
        h2("地名、菜单和专有名词"),
        numbered(
            "26",
            "香港街道名称的翻译：殖民时期音译、现行罗马化，以及意译形式，例如花园道 Garden Road。",
            styles,
        ),
        numbered(
            "27",
            "菜单中粤菜菜名的翻译：直译、音译、意译和文化补偿策略的分布。",
            styles,
        ),
        numbered(
            "28",
            "同一术语在不同领域中的多种译法，例如 charge、consideration、bank 在法律、金融、医学和信息技术中的译法。",
            styles,
        ),
        numbered(
            "29",
            "不同大学对学位和课程名称的英文命名，例如 Bachelor of Arts、Master of Translation。",
            styles,
        ),
        h2("AI 与机器翻译（适合本项目）"),
        numbered(
            "30",
            "机器翻译如何处理香港地名和人名，并与官方译名比较。",
            styles,
        ),
        numbered(
            "31",
            "两种或三种 LLM 对同一文本译法的差异。",
            styles,
        ),
        PageBreak(),
    ]

    # Page 10 - Appendix B and C
    story += [
        h1("附录 B：选题检查清单"),
        numbered(
            "1",
            "我能否在一个学期内，从公开、可追溯且版权状态可接受的来源获得 500 条或更多条目？",
            styles,
        ),
        numbered(
            "2",
            "是否存在可以分类的、清晰可见的翻译模式、策略或分歧？",
            styles,
        ),
        numbered(
            "3",
            "我能否用理论框架解释它，例如文化翻译、目的论或规范理论？",
            styles,
        ),
        numbered("4", "搜索、筛选和可视化是否能直接支持我的分析？", styles),
        numbered(
            "5",
            "如果主题涉及粗俗语、政治敏感性或个人数据，我是否有明确的处理方案？",
            styles,
        ),
        h1("附录 C：实操建议"),
        bullet(
            "先在 20 至 30 条条目上测试标注规则，再扩展到 500 条或更多。",
            styles,
        ),
        bullet(
            "如有可能，记录标注者间一致性：间隔一段时间后重新标注一个样本，并计算一致率。",
            styles,
        ),
        bullet(
            "提前确定哪些工作由 AI 完成、哪些判断由你本人作出，并在 AI 使用声明中记录。",
            styles,
        ),
        Spacer(1, 7 * mm),
        section_rule(),
        Spacer(1, 6 * mm),
        h2("快速执行路径"),
        body(
            "先用少量条目验证选题和研究问题，再冻结抽样方案与标注规则；随后扩展语料库、核查数据、制作联动可视化，最后完成学习报告和 AI 使用声明。这样能减少后期返工，并确保图表、表格和研究结论始终对应同一批数据。"
        ),
    ]

    return story


def main():
    register_fonts()
    styles = build_styles()
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    doc = ProjectDocTemplate(
        str(OUTPUT),
        pagesize=A4,
        leftMargin=19.5 * mm,
        rightMargin=19.5 * mm,
        topMargin=36 * mm,
        bottomMargin=24 * mm,
        title="2026R1 翻译技术期末项目说明（中文）",
        author="香港中文大学翻译系",
        subject="2026R1 Translation Technology in the Age of AI Final Project Brief - Chinese Translation",
    )
    doc.build(build_story(styles))
    print(OUTPUT)


if __name__ == "__main__":
    main()
