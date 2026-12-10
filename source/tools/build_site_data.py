import csv
import json
import re
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path


ROOT = Path(__file__).resolve().parent
INPUT = ROOT / "output" / "corpus" / "chinese-menu-corpus-annotated.csv"
OUTPUT = ROOT / "data" / "corpus.json"
IMAGE_SOURCES = ROOT / "data" / "source-images.json"

PRIMARY = {
    "literal": {"en": "Literal", "zh": "直譯"},
    "semantic": {"en": "Semantic", "zh": "意譯"},
    "transliteration": {"en": "Transliteration", "zh": "音譯"},
    "mixed": {"en": "Mixed", "zh": "多種方式結合"},
}

SECONDARY = {
    "exact_literal": {"en": "Item-by-item literal", "zh": "逐項語義對應"},
    "main_literal": {"en": "Main components literal", "zh": "主要成分直譯"},
    "descriptive_rewrite": {"en": "Descriptive rewrite", "zh": "描述性改寫"},
    "cultural_adaptation": {"en": "Cultural adaptation", "zh": "文化意象改寫"},
    "transliteration_only": {"en": "Transliteration only", "zh": "純音譯"},
    "translit_plus_semantic": {
        "en": "Transliteration + semantic translation",
        "zh": "音譯 + 語義翻譯",
    },
    "literal_plus_explanation": {
        "en": "Literal translation + explanation",
        "zh": "直譯 + 解釋",
    },
}

INGREDIENTS = [
    {
        "code": "chicken",
        "en": "Chicken",
        "zh": "雞肉",
        "source": r"鸡(?!蛋)",
        "target": r"\bchickens?\b",
    },
    {
        "code": "duck",
        "en": "Duck",
        "zh": "鴨肉",
        "source": r"鸭",
        "target": r"\bducks?\b",
    },
    {
        "code": "beef",
        "en": "Beef",
        "zh": "牛肉",
        "source": r"牛(?!奶)",
        "target": r"\bbeef|veal|oxen?|brisket\b",
    },
    {
        "code": "pork",
        "en": "Pork",
        "zh": "豬肉",
        "source": r"猪|排骨|里脊|(?<!牛)(?<!羊)腩|肘|肠|(?<!羊)(?<!牛)(?<!鸡)(?<!鸭)(?<!鱼)(?<!兔)肉",
        "target": r"\bpork|pigs?|ribs?|belly|ham|sausage|tripe|intestines?|trotters?\b",
    },
    {
        "code": "lamb",
        "en": "Lamb",
        "zh": "羊肉",
        "source": r"羊",
        "target": r"\blambs?|mutton\b",
    },
    {
        "code": "fish",
        "en": "Fish",
        "zh": "魚",
        "source": r"鱼|鱻",
        "target": r"\bfish(es)?|carp|bass|bream|cod|salmon|trout|turbot|sole|mandarin fish\b",
    },
    {
        "code": "shrimp",
        "en": "Shrimp",
        "zh": "蝦",
        "source": r"虾",
        "target": r"\bshrimps?|prawns?\b",
    },
    {
        "code": "crab",
        "en": "Crab",
        "zh": "蟹",
        "source": r"蟹",
        "target": r"\bcrabs?\b",
    },
    {
        "code": "scallop",
        "en": "Scallop",
        "zh": "帶子",
        "source": r"带子|干贝|扇贝|仙贝",
        "target": r"\bscallops?\b",
    },
    {
        "code": "abalone",
        "en": "Abalone",
        "zh": "鮑魚",
        "source": r"鲍",
        "target": r"\babalones?\b",
    },
    {
        "code": "sea_cucumber",
        "en": "Sea cucumber",
        "zh": "海參",
        "source": r"海参",
        "target": r"sea cucumbers?",
    },
    {
        "code": "tofu",
        "en": "Tofu",
        "zh": "豆腐",
        "source": r"豆腐|豆干|豆皮",
        "target": r"\btofu|bean curd\b",
    },
    {
        "code": "egg",
        "en": "Egg",
        "zh": "雞蛋",
        "source": r"蛋",
        "target": r"\beggs?\b",
    },
    {
        "code": "rice",
        "en": "Rice",
        "zh": "米飯",
        "source": r"饭|米",
        "target": r"\brice\b",
    },
    {
        "code": "noodles",
        "en": "Noodles",
        "zh": "麵",
        "source": r"面|粉|米线",
        "target": r"\bnoodles?|vermicelli|rice noodles?\b",
    },
    {
        "code": "mushroom",
        "en": "Mushroom",
        "zh": "菇菌",
        "source": r"菇|菌|蘑|木耳",
        "target": r"\bmushrooms?|fungus\b",
    },
    {
        "code": "bamboo",
        "en": "Bamboo shoot",
        "zh": "竹筍",
        "source": r"笋|竹笙",
        "target": r"\bbamboo",
    },
    {
        "code": "vegetables",
        "en": "Vegetables",
        "zh": "蔬菜",
        "source": r"菜|芥兰|芥菜|青菜|时蔬|西兰花|菠菜|芹菜|雪菜|韭菜|生菜|菜远",
        "target": r"vegetables?|greens|broccoli|cabbage|spinach|celery|kale|lettuce|leek|mustard|asparagus",
    },
    {
        "code": "pepper",
        "en": "Chilli pepper",
        "zh": "辣椒",
        "source": r"椒",
        "target": r"\bpeppers?|chilies?|chillies?\b",
    },
    {
        "code": "garlic",
        "en": "Garlic",
        "zh": "蒜",
        "source": r"蒜",
        "target": r"\bgarlic\b",
    },
    {
        "code": "scallion",
        "en": "Scallion",
        "zh": "蔥",
        "source": r"葱",
        "target": r"\bscallions?|spring onions?|green onions?\b",
    },
    {
        "code": "ginger",
        "en": "Ginger",
        "zh": "薑",
        "source": r"姜",
        "target": r"\bginger\b",
    },
    {
        "code": "eggplant",
        "en": "Eggplant",
        "zh": "茄子",
        "source": r"茄子",
        "target": r"\beggplants?|aubergines?\b",
    },
    {
        "code": "potato",
        "en": "Potato",
        "zh": "馬鈴薯",
        "source": r"土豆|马铃薯",
        "target": r"\bpotatoes?\b",
    },
    {
        "code": "tomato",
        "en": "Tomato",
        "zh": "番茄",
        "source": r"西红柿|番茄",
        "target": r"\btomatoes?\b",
    },
    {
        "code": "lotus_root",
        "en": "Lotus root",
        "zh": "蓮藕",
        "source": r"莲藕|藕",
        "target": r"\blotus roots?\b",
    },
    {
        "code": "taro",
        "en": "Taro",
        "zh": "芋頭",
        "source": r"芋",
        "target": r"\btaro\b",
    },
    {
        "code": "peanut",
        "en": "Peanut",
        "zh": "花生",
        "source": r"花生",
        "target": r"\bpeanuts?\b",
    },
    {
        "code": "sesame",
        "en": "Sesame",
        "zh": "芝麻",
        "source": r"芝麻",
        "target": r"\bsesame\b",
    },
    {
        "code": "vinegar",
        "en": "Vinegar",
        "zh": "醋",
        "source": r"醋",
        "target": r"\bvinegar\b",
    },
    {
        "code": "soy_sauce",
        "en": "Soy bean sauce",
        "zh": "醬油／豆醬",
        "source": r"酱|豉|豆豉",
        "target": r"\bsoy sauce|bean sauce|black bean|hoisin\b",
    },
]


def extract_ingredients(row):
    tags = []
    for ingredient in INGREDIENTS:
        if re.search(ingredient["source"], row["source_text"]) or re.search(
            ingredient["target"], row["target_text"], re.I
        ):
            tags.append(ingredient["code"])
    return tags


def main():
    with INPUT.open(encoding="utf-8-sig", newline="") as stream:
        source_rows = list(csv.DictReader(stream))
    image_sources = (
        json.loads(IMAGE_SOURCES.read_text(encoding="utf-8"))
        if IMAGE_SOURCES.exists()
        else {}
    )

    rows = []
    for row in source_rows:
        ingredient_tags = extract_ingredients(row)
        rows.append(
            {
                "id": row["id"],
                "source_text": row["source_text"],
                "target_text": row["target_text"],
                "category": row["category"],
                "category_label": PRIMARY[row["category"]],
                "secondary_category": row["secondary_category"],
                "secondary_label": SECONDARY[row["secondary_category"]],
                "classification_reason": row["classification_reason"],
                "cuisine": row["cuisine"] or None,
                "human_checked": row["human_checked"] == "yes",
                "ingredient_tags": ingredient_tags,
                "image": image_sources.get(row["source_text"]),
                "source_record": row["source"],
                "source_url": row["source_url"],
                "retrieved_at": row["retrieved_at"],
            }
        )

    category_counts = Counter(row["category"] for row in rows)
    secondary_counts = Counter(row["secondary_category"] for row in rows)
    ingredient_counts = Counter(
        ingredient for row in rows for ingredient in row["ingredient_tags"]
    )
    payload = {
        "meta": {
            "title": {
                "en": "Translating the Chinese Table",
                "zh": "餐桌上的譯名",
            },
            "generated_at": datetime.now(timezone.utc).isoformat(),
            "retrieved_at": "2026-11-29",
            "sample_seed": 20261129,
            "candidate_rows": 2922,
            "sample_rows": len(rows),
            "human_checked_rows": sum(row["human_checked"] for row in rows),
            "source": {
                "name": "pythonik/Menu-Translation-Automation",
                "url": "https://github.com/pythonik/Menu-Translation-Automation",
                "raw_url": (
                    "https://raw.githubusercontent.com/pythonik/"
                    "Menu-Translation-Automation/master/data.txt"
                ),
                "license_note": (
                    "The source repository does not declare a licence. "
                    "Confirm permission before publishing the full dataset."
                ),
            },
            "category_counts": dict(category_counts),
            "secondary_counts": dict(secondary_counts),
            "ingredient_counts": dict(ingredient_counts),
        },
        "strategies": PRIMARY,
        "secondary_strategies": SECONDARY,
        "ingredients": [
            {
                "code": ingredient["code"],
                "en": ingredient["en"],
                "zh": ingredient["zh"],
                "count": ingredient_counts.get(ingredient["code"], 0),
            }
            for ingredient in INGREDIENTS
            if ingredient_counts.get(ingredient["code"], 0) > 0
        ],
        "entries": rows,
    }

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(
        json.dumps(payload, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    print(f"rows={len(rows)}")
    print(f"category_counts={dict(category_counts)}")
    print(f"output={OUTPUT}")


if __name__ == "__main__":
    main()
