import csv
import json
import random
import re
from collections import Counter
from pathlib import Path


ROOT = Path(__file__).resolve().parent
INPUT = ROOT / "output" / "corpus" / "chinese-menu-candidates-full.csv"
OUTPUT_DIR = ROOT / "output" / "corpus"
OUTPUT_CSV = OUTPUT_DIR / "chinese-menu-corpus-annotated.csv"
OUTPUT_WORKBOOK_CSV = OUTPUT_DIR / "chinese-menu-workbook.csv"
OUTPUT_STATS = OUTPUT_DIR / "chinese-menu-corpus-annotation-stats.json"


BEVERAGE_TARGET = re.compile(
    r"\b(wine|beer|juice|coffee|tea|latte|cappuccino|cocktail|whisky|"
    r"vodka|champagne|soda|water|milk|iced?|beverage|drink|smoothie|milkshake|"
    r"yogurt|coke|cola|shiraz|cabernet|sauvignon|merlot|chianti|cuervo)\b",
    re.I,
)
BEVERAGE_SOURCE = re.compile(
    r"二锅头|矿泉水|冰沙|奶昔|咖啡|拿铁|卡布奇诺|茶|果汁|鲜榨|"
    r"啤酒|伏特加|威士忌|香槟|干红|干白|鸡尾酒|苏打水|汽水|可乐|"
    r"葡萄酒|白酒|米酒|清酒|汽酒|酒园"
)
STRONG_BEVERAGE_SOURCE = re.compile(
    r"咖啡|拿铁|卡布奇诺|奶茶|果汁|鲜榨|矿泉水|二锅头|啤酒|伏特加|"
    r"威士忌|香槟|干红|干白|鸡尾酒|葡萄酒|白酒|米酒|清酒|汽酒|"
    r"酒园|乌龙|龙井|普洱|红茶|绿茶|花茶|菊花茶|牛奶|奶汁|蛋奶|搅滑冰|"
    r"北京醇|燕京|扎啤"
)
STRONG_DISH_SOURCE = re.compile(
    r"蛋糕|布丁|酥|糕|饼|包|饺|馄饨|春卷|饭|面|粉|粥|鸡|鸭|鹅|鸽|"
    r"鱼|虾|蟹|带子|干贝|扇贝|鲍|海参|豆腐|菇|笋|莲藕|芋"
)
STRONG_DISH_TARGET = re.compile(
    r"cake|pudding|pastry|bun|dumpling|wonton|roll|rice|noodle|soup|"
    r"porridge|chicken|duck|goose|pigeon|fish|shrimp|prawn|crab|scallop|"
    r"abalone|sea cucumber|tofu|mushroom|bamboo|lotus|taro|skewer",
    re.I,
)
FOOD_SOURCE = re.compile(
    r"鸡|鸭|鹅|鸽|牛(?!奶)|猪|羊|鱼|虾|蟹|贝|翅|豆腐|豆干|饭|面|粉|"
    r"汤|肉|排骨|蛋|糕|饼|包|饺|馄饨|春卷|蔬菜|菜|菇|笋|藕|芋|薯|"
    r"粥|粽|锅(?!头)|煲|串|海参|燕窝|官燕"
)
FOOD_TARGET = re.compile(
    r"chicken|duck|goose|pigeon|beef|pork|lamb|mutton|fish|bass|"
    r"mackerel|bream|cod|salmon|trout|turbot|sole|balls?|shrimp|"
    r"prawn|crab|scallop|abalone|shark|fin|sea cucumber|bird.?s nest|"
    r"tofu|rice|noodle|soup|meat|rib|egg|cake|pastry|bun|dumpling|"
    r"wonton|roll|vegetable|mushroom|bamboo|lotus|taro|potato|"
    r"porridge|zongzi|pot|casserole|skewer",
    re.I,
)
METHOD_TARGET = re.compile(
    r"stir.?fried|sauteed|saute|deep.?fried|fried|roast|grilled|baked|"
    r"barbecued|steamed|stewed|braised|casserole|marinated|smoked|"
    r"pan.?fried|boiled|poached|simmered",
    re.I,
)

TRANSLITERATION_PATTERNS = [
    r"\bkung pao\b",
    r"\bgong bao\b",
    r"\bmapo\b",
    r"\bma po\b",
    r"\byuxiang\b",
    r"\byu xiang\b",
    r"\bjiaozi\b",
    r"\bbaozi\b",
    r"\bwonton\b",
    r"\bwon ton\b",
    r"\bchow mein\b",
    r"\blo mein\b",
    r"\bdan dan\b",
    r"\bdandan\b",
    r"\bxiaolongbao\b",
    r"\bxiao long bao\b",
    r"\bdim sum\b",
    r"\btofu\b",
    r"\bdoufu\b",
    r"\bmantou\b",
    r"\bguotie\b",
    r"\byou tiao\b",
    r"\bchar siu\b",
    r"\bsiu mai\b",
    r"\bshumai\b",
    r"\bhar gow\b",
    r"\bcheung fun\b",
    r"\bhong shao\b",
    r"\bdongpo\b",
    r"\btan tan\b",
    r"\bhoisin\b",
    r"\bsichuan\b",
    r"\bszechuan\b",
    r"\bhunan\b",
    r"\bpeking\b",
    r"\bbeijing\b",
    r"\bshanghai\b",
    r"\bcantonese\b",
    r"\byangzhou\b",
    r"\byangchow\b",
    r"\bhangzhou\b",
    r"\bchengdu\b",
    r"\bchongqing\b",
    r"\bnanjing\b",
    r"\bsuzhou\b",
    r"\bfujian\b",
    r"\banhui\b",
    r"\bshandong\b",
    r"\bzhejiang\b",
    r"\bjiangsu\b",
    r"\bchaozhou\b",
]
TRANSLITERATION = re.compile("|".join(TRANSLITERATION_PATTERNS), re.I)


# Each tuple is (concept label, Chinese pattern, English pattern).
CONCEPT_MAP = [
    ("chicken", r"鸡(?!蛋)", r"\bchickens?\b"),
    ("duck", r"鸭", r"\bducks?\b"),
    ("goose", r"鹅", r"\bgoose|geese\b"),
    ("pigeon", r"鸽", r"\bpigeons?|squabs?\b"),
    ("lobster", r"龙虾|龙虾仔", r"\blobsters?\b"),
    ("cuttlefish-squid", r"鱿|墨鱼|乌鱼", r"cuttlefish|squids?"),
    ("whelk-conch", r"响螺|螺片|海螺", r"\bwhelks?|conch(es)?\b"),
    ("oyster", r"蚝|牡蛎", r"\boysters?\b"),
    ("jellyfish", r"蜇", r"\bjellyfish\b"),
    ("turtle", r"甲鱼|龟", r"\bturtles?\b"),
    ("beef", r"牛(?!奶)", r"\bbeef|veal|ox|brisket\b"),
    (
        "pork",
        r"猪|排骨|里脊|(?<!牛)(?<!羊)腩|肘|肚|肠|(?<!羊)(?<!牛)(?<!鸡)(?<!鸭)(?<!鱼)(?<!兔)肉",
        r"\bpork|pigs?|ribs?|belly|tripe|intestines?\b",
    ),
    ("lamb", r"羊", r"\blambs?|mutton\b"),
    (
        "fish",
        r"鱼",
        r"\bfish(es)?|carp|bream|codfish|salmon|bass|trout|turbot|sole\b",
    ),
    ("shrimp", r"虾", r"\bshrimps?|prawns?\b"),
    ("crab", r"蟹", r"\bcrabs?\b"),
    ("scallop", r"带子|干贝|扇贝", r"\bscallops?\b"),
    ("abalone", r"鲍", r"\babalones?\b"),
    ("shark-fin", r"鱼翅|翅", r"shark.?s fins?|\bfins?\b"),
    ("fish-maw", r"鱼肚|鱼鳔", r"fish maw"),
    ("sea-cucumber", r"海参", r"sea cucumbers?"),
    ("bird-nest", r"燕窝|官燕|燕", r"bird.?s nest"),
    ("kidney", r"腰", r"\bkidneys?\b"),
    ("liver", r"肝", r"\blivers?\b"),
    ("ear", r"耳|顺风", r"\bears?\b"),
    ("eel", r"鳗|鳝", r"\beels?\b"),
    ("ham-sausage", r"火腿|香肠|腊肉|腊肠", r"\bham|sausages?|preserved meat\b"),
    ("tofu", r"豆腐|豆干|豆皮", r"\btofu|bean curd\b"),
    ("gluten", r"面筋", r"\bgluten\b"),
    ("dumpling", r"饺|馄饨|云吞|团子", r"dumplings?|wontons?"),
    ("rice", r"饭|米", r"\brice\b"),
    ("noodle", r"面|粉|米线", r"\bnoodles?|vermicelli|rice noodles?\b"),
    ("soup", r"汤|羹", r"\bsoups?\b"),
    ("egg", r"蛋", r"\beggs?\b"),
    ("dairy", r"奶|奶油|奶酪|乳酪", r"\bmilk|cream|cheese|butter\b"),
    (
        "vegetable",
        r"菜|芥兰|白菜|青菜|时蔬|西兰花|菠菜|雪菜|芦笋|芥菜|芹",
        r"vegetables?|greens|broccoli|cabbage|spinach|mustard|asparagus|celery",
    ),
    ("mushroom", r"菇|菌|蘑", r"\bmushrooms?|fungus\b"),
    ("wood-ear", r"木耳|云耳|银耳", r"wood ear|black fungus|white fungus|fungus"),
    ("bamboo", r"笋|竹笙", r"\bbamboo"),
    ("lotus", r"莲藕|藕", r"\blotus\b"),
    ("taro", r"芋", r"\btaro\b"),
    ("potato", r"土豆|马铃薯", r"\bpotato\b"),
    ("eggplant", r"茄子", r"\beggplant|aubergine\b"),
    ("pumpkin", r"南瓜", r"\bpumpkin|squash\b"),
    ("celery", r"芹", r"\bcelery\b"),
    ("leek", r"韭|蒜苗", r"\bleek|chive\b"),
    ("parsley", r"香菜|香芹|芫荽", r"\bparsley|coriander\b"),
    ("sprout", r"芽", r"\bsprout\b"),
    ("walnut", r"核桃|桃仁", r"\bwalnut\b"),
    ("sesame", r"芝麻", r"\bsesame\b"),
    ("pickled", r"泡菜|腌|酸菜", r"\bpickle|preserved|fermented\b"),
    ("pastry", r"饼|酥|糕|点心", r"\bpastry|pancake|cake|dim sum\b"),
    ("pepper", r"椒|辣椒|青椒|尖椒", r"\bpeppers?|chilies?|chillies?\b"),
    ("garlic", r"蒜", r"\bgarlic\b"),
    ("scallion", r"葱", r"\bscallion|spring onion|green onion\b"),
    ("ginger", r"姜", r"\bginger\b"),
    ("vinegar", r"醋", r"\bvinegar\b"),
    ("sauce", r"酱|汁", r"\bsauce|paste\b"),
    ("sugar", r"糖", r"\bsweet|sugar\b"),
    ("salt", r"盐", r"\bsalt(ed|y)?\b"),
    ("spicy", r"辣|麻辣", r"\bspicy|hot|peppers?|chilies?|chillies?\b"),
    ("sour", r"酸", r"\bsour|pickled\b"),
    ("stir-fry", r"炒|爆", r"\bstir.?fried|sauteed|saute|quick.?fried\b"),
    ("deep-fry", r"炸", r"\bdeep.?fried|fried\b"),
    ("roast", r"烤|焗|carbon", r"\broast|grilled|baked|barbecued|bbq\b"),
    ("steam", r"蒸", r"\bsteamed\b"),
    ("stew", r"炖|焖|烩|煲", r"\bstewed|braised|casseroles?\b"),
    ("braise", r"烧|扒", r"\bbraised|red.?cooked|roasted|grilled\b"),
    ("marinate", r"卤|糟", r"\bmarinated\b"),
    ("rice-wine", r"酒|糟|花雕", r"\brice wine|wine\b"),
    ("smoke", r"熏", r"\bsmoked\b"),
    ("pan-fry", r"煎", r"\bpan.?fried\b"),
]


# If the cultural image is not retained, the translation is treated as semantic.
CULTURAL_IMAGES = [
    (r"夫妻肺片", r"husband|wife"),
    (r"蚂蚁上树", r"\bants?\b|\btree\b"),
    (r"狮子头", r"\blion\b"),
    (r"四喜丸子", r"four joy|four happiness"),
    (r"叫化鸡", r"beggar"),
    (r"佛跳墙", r"buddha"),
    (r"过桥米线", r"cross(ing)? (the )?bridge"),
    (r"龙虎斗", r"dragon|tiger"),
    (r"霸王别姬", r"overlord|concubine|king"),
    (r"全家福", r"family"),
    (r"大丰收", r"harvest"),
    (r"顺风", r"wind"),
]


def is_beverage(row):
    source = row["source_text"]
    target = row["target_text"]
    has_food_marker = bool(FOOD_SOURCE.search(source) or FOOD_TARGET.search(target))
    has_strong_dish = bool(
        STRONG_DISH_SOURCE.search(source) or STRONG_DISH_TARGET.search(target)
    )
    if STRONG_BEVERAGE_SOURCE.search(source) and not has_strong_dish:
        return True
    return not has_food_marker and bool(
        BEVERAGE_TARGET.search(target) or BEVERAGE_SOURCE.search(source)
    )


def classify(source, target):
    target_lower = target.casefold()
    trans_match = TRANSLITERATION.search(target_lower)

    labels = set()
    hits = set()
    for label, source_pattern, target_pattern in CONCEPT_MAP:
        if re.search(source_pattern, source):
            labels.add(label)
            if re.search(target_pattern, target_lower, re.I):
                hits.add(label)

    coverage = len(hits) / len(labels) if labels else 0
    culture = None
    culture_literal = True
    for source_pattern, target_pattern in CULTURAL_IMAGES:
        if re.search(source_pattern, source):
            culture = re.search(source_pattern, source).group(0)
            culture_literal = bool(re.search(target_pattern, target_lower, re.I))
            break

    has_parenthetical = bool(re.search(r"[\(\（][^\)\）]{3,}[\)\）]", target))

    if trans_match:
        token = trans_match.group(0)
        residual_target = TRANSLITERATION.sub(" ", target_lower)
        has_semantic_residue = bool(
            FOOD_TARGET.search(residual_target)
            or METHOD_TARGET.search(residual_target)
        )
        if hits or has_parenthetical or has_semantic_residue:
            category = "多种方式结合"
            category_code = "mixed"
            secondary_code = (
                "translit_plus_semantic" if hits or has_semantic_residue
                else "literal_plus_explanation"
            )
            detail = f"音译“{token}” + 语义翻译"
            reason = "保留了中文音译形式，同时翻译了菜肴成分或加入了英文解释。"
        else:
            category = "音译"
            category_code = "transliteration"
            secondary_code = "transliteration_only"
            detail = "音译主导"
            reason = f"译文保留音译形式“{token}”，未依赖完整的英文语义改写。"
    elif culture and not culture_literal:
        category = "意译"
        category_code = "semantic"
        secondary_code = "cultural_adaptation"
        detail = "文化意象改写"
        reason = f"“{culture}”的文化意象未直译，译文改为解释食材、做法或功能。"
    elif has_parenthetical and hits:
        category = "多种方式结合"
        category_code = "mixed"
        secondary_code = "literal_plus_explanation"
        detail = "直译 + 解释"
        reason = "主体译名保留核心语义，并用括号补充说明。"
    elif coverage >= 0.67 and hits:
        category = "直译"
        category_code = "literal"
        secondary_code = "exact_literal"
        detail = "逐项语义对应"
        reason = f"核心成分基本对应：{', '.join(sorted(hits))}。"
    elif coverage >= 0.4 and len(hits) >= 2:
        category = "直译"
        category_code = "literal"
        secondary_code = "main_literal"
        detail = "主要成分直译"
        reason = f"主要成分和做法保留：{', '.join(sorted(hits))}。"
    else:
        category = "意译"
        category_code = "semantic"
        secondary_code = "descriptive_rewrite"
        detail = "描述性改写"
        reason = "译文综合解释菜品的做法、食材或功能，未逐项保留中文名称结构。"

    return category, category_code, detail, secondary_code, reason


def main():
    with INPUT.open(encoding="utf-8-sig", newline="") as stream:
        source_rows = list(csv.DictReader(stream))

    eligible_rows = [row for row in source_rows if not is_beverage(row)]
    rng = random.Random(20261129)
    rows = rng.sample(eligible_rows, min(550, len(eligible_rows)))
    rows.sort(key=lambda row: row["id"])
    for row in rows:
        category, category_code, detail, secondary_code, reason = classify(
            row["source_text"], row["target_text"]
        )
        row["translation_method"] = category
        row["category"] = category_code
        row["method_detail"] = detail
        row["secondary_category"] = secondary_code
        row["classification_reason"] = reason

    fields = [
        "id",
        "source_text",
        "target_text",
        "translation_method",
        "category",
        "method_detail",
        "secondary_category",
        "classification_reason",
        "cuisine",
        "human_checked",
        "source",
        "source_url",
        "retrieved_at",
    ]
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    with OUTPUT_CSV.open("w", encoding="utf-8-sig", newline="") as stream:
        writer = csv.DictWriter(stream, fieldnames=fields, extrasaction="ignore")
        writer.writeheader()
        writer.writerows(rows)

    workbook_fields = [
        "id",
        "source_text",
        "target_text",
        "translation_method",
        "method_detail",
        "classification_reason",
        "cuisine",
        "human_checked",
        "source",
        "source_url",
        "retrieved_at",
    ]
    with OUTPUT_WORKBOOK_CSV.open("w", encoding="utf-8-sig", newline="") as stream:
        writer = csv.DictWriter(
            stream, fieldnames=workbook_fields, extrasaction="ignore"
        )
        writer.writeheader()
        writer.writerows(rows)

    counts = Counter(row["translation_method"] for row in rows)
    stats = {
        "source_rows": len(source_rows),
        "eligible_food_rows": len(eligible_rows),
        "beverage_rows_excluded": len(source_rows) - len(eligible_rows),
        "final_rows": len(rows),
        "counts": dict(counts),
        "random_seed": 20261129,
        "retrieved_at": "2026-11-29",
    }
    OUTPUT_STATS.write_text(
        json.dumps(stats, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print(json.dumps(stats, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
