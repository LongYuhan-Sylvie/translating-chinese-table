const DATA_URL = "data/corpus.json";
const PAGE_SIZE = 20;
const INGREDIENT_PAGE_SIZE = 6;
const ROUTES = new Set([
  "home",
  "explorer",
  "ingredient-lab",
  "report",
  "codebook",
  "ai-use"
]);
const CATEGORY_ORDER = ["literal", "semantic", "transliteration", "mixed"];
const SECONDARY_ORDER = [
  "exact_literal",
  "main_literal",
  "descriptive_rewrite",
  "cultural_adaptation",
  "transliteration_only",
  "translit_plus_semantic",
  "literal_plus_explanation",
];

const I18N = {
  en: {
    "skip": "Skip to content",
    "brand.title": "Translating the Chinese Table",
    "brand.subtitle": "Translation strategy corpus",
    "nav.menu": "Menu",
    "nav.home": "Home",
    "nav.explorer": "Explorer",
    "nav.ingredients": "Ingredient lab",
    "nav.report": "Learning report",
    "nav.codebook": "Codebook",
    "nav.ai": "AI use",
    "language.toggle": "繁中",
    "home.eyebrow": "Corpus explorer · 2026R1",
    "home.title": "What happens when a dish crosses languages?",
    "home.lead": "A bilingual explorer of how Chinese dish names are translated, explained, borrowed and transformed for English-speaking diners.",
    "home.explore": "Explore the corpus",
    "home.report": "Read the learning report",
    "home.photoCaption": "Photo: Sichuanfoodlover, CC BY-SA 4.0",
    "home.photoCaption2": "Photo: N509FZ, CC BY-SA 4.0",
    "home.photoNote": "sampled bilingual menu entries",
    "home.atGlance": "At a glance",
    "home.scaleTitle": "A small corpus with a wide semantic range",
    "home.statEntries": "current corpus entries",
    "home.statPool": "candidate pairs in the source pool",
    "home.statPrimary": "primary strategy labels",
    "home.statSecondary": "secondary strategy labels",
    "home.topicEyebrow": "The topic",
    "home.topicTitle": "A menu is also a translation decision",
    "home.topicBody": "Chinese dish names can preserve ingredients and cooking methods, retain a cultural image through transliteration, or replace an opaque name with a practical English description. This project studies that choice at the level of the dish name.",
    "home.questionsEyebrow": "Research questions",
    "home.questionsTitle": "Three questions guide the explorer",
    "home.question1Title": "Meaning",
    "home.question1": "When does a translation preserve the semantic structure of the Chinese dish name, and when does it become an explanation?",
    "home.question2Title": "Identity",
    "home.question2": "Which names keep a Chinese identity through borrowing or transliteration, and which are fully domesticated for English readers?",
    "home.question3Title": "Usability",
    "home.question3": "How do translations balance recognisability, ingredients, cooking method and cultural information?",
    "home.next": "Next",
    "home.nextTitle": "Search, filter and follow the evidence",
    "home.nextLink": "Open the interactive explorer",
    "explorer.eyebrow": "Interactive corpus",
    "explorer.title": "Explore the translation choices",
    "explorer.lead": "Search both languages, filter the corpus and use any chart to focus the remaining views.",
    "controls.search": "Search Chinese or English",
    "controls.searchPlaceholder": "Search a dish or translation",
    "controls.category": "Category",
    "controls.secondary": "Sub-strategy",
    "controls.all": "All entries",
    "controls.yes": "Verified",
    "controls.no": "Pending",
    "controls.reset": "Reset filters",
    "controls.clearSelection": "Clear selection",
    "controls.allCategories": "All primary strategies",
    "controls.allSecondary": "All sub-strategies",
    "ingredient.eyebrow": "Ingredient workbench",
    "ingredient.title": "What can I make with these ingredients?",
    "ingredient.lead": "Choose ingredients to find related dishes in the corpus, then combine the same selections into your own bilingual dish idea.",
    "ingredient.pickerEyebrow": "Build a basket",
    "ingredient.pickerTitle": "Select ingredients",
    "ingredient.clear": "Clear",
    "ingredient.pickerNote": "Ingredient tags are extracted from the Chinese and English names in the corpus. They describe the name, not a complete recipe.",
    "ingredient.matchLabel": "Match rule",
    "ingredient.matchAny": "Uses at least one selected ingredient",
    "ingredient.matchAll": "Uses every selected ingredient",
    "ingredient.addLabel": "Add another keyword",
    "ingredient.addPlaceholder": "e.g. fresh chilli",
    "ingredient.add": "Add",
    "ingredient.added": "Keyword added and selected.",
    "ingredient.addInvalid": "Enter a keyword first.",
    "ingredient.groupProteins": "Meat, seafood & eggs",
    "ingredient.groupProduce": "Vegetables & aromatics",
    "ingredient.groupStaples": "Rice, noodles & tofu",
    "ingredient.groupSeasonings": "Seasonings",
    "ingredient.groupOther": "Other keywords",
    "ingredient.filterLabel": "Find an ingredient",
    "ingredient.filterPlaceholder": "Search ingredients",
    "ingredient.resultsEyebrow": "Corpus suggestions",
    "ingredient.resultsTitle": "Related dishes",
    "ingredient.resultsQuestion": "Which corpus dishes contain the ingredients selected in this basket?",
    "ingredient.selectedCount": "{count} ingredients selected",
    "ingredient.noneSelected": "Choose one or more ingredients to begin.",
    "ingredient.resultCount": "{count} related dishes",
    "ingredient.noResults": "No dish in the current corpus matches every selected ingredient. Try “at least one” or remove an ingredient.",
    "ingredient.uses": "Uses {matched} of {selected} selected ingredients",
    "ingredient.openExplorer": "Open in Explorer",
    "dishLookup.eyebrow": "Reverse lookup",
    "dishLookup.title": "Find ingredients from a dish name",
    "dishLookup.lead": "Search a Chinese or English dish name to see which ingredient tags are recorded for it in the corpus.",
    "dishLookup.search": "Dish name",
    "dishLookup.searchPlaceholder": "Search Chinese or English",
    "dishLookup.prompt": "Enter a dish name to view its recorded ingredients.",
    "dishLookup.noResults": "No dish names match this search.",
    "dishLookup.count": "{shown} of {count} matching dishes",
    "dishLookup.noTags": "No ingredient tags recorded.",
    "creator.eyebrow": "Your own dish",
    "creator.title": "Create a bilingual dish name",
    "creator.lead": "This is your own creative entry. After you choose its primary and secondary strategies, it will be added to Corpus Records as a personal addition.",
    "creator.cookingStyle": "Cooking style",
    "creator.selectStyle": "Choose cooking style",
    "creator.selectPrimary": "Choose primary strategy",
    "creator.selectSecondary": "Choose secondary strategy",
    "creator.stirFry": "Stir-fried",
    "creator.steam": "Steamed",
    "creator.braise": "Braised",
    "creator.soup": "Soup",
    "creator.cold": "Cold dressed",
    "creator.chineseName": "Chinese name",
    "creator.englishName": "English name",
    "creator.chinesePlaceholder": "雞肉花生小炒",
    "creator.englishPlaceholder": "Stir-fried Chicken with Peanuts",
    "creator.generate": "Generate a name idea",
    "creator.save": "Save dish idea",
    "creator.savedSelection": "Selected ingredients: {items}",
    "creator.noSelection": "Select ingredients above to make them part of your dish idea.",
    "creator.generated": "A naming idea has been generated. You can edit both names before saving.",
    "creator.saved": "Your custom dish idea was saved in this browser.",
    "creator.needsIngredients": "Select at least one ingredient first.",
    "creator.needsStyle": "Choose a cooking style first.",
    "creator.needsStrategies": "Choose both a primary and a secondary translation strategy.",
    "creator.needsNames": "Add both a Chinese and an English name.",
    "creator.storageError": "The dish idea could not be saved in this browser.",
    "creator.loginRequired": "Log in or create a local account before saving a dish idea.",
    "creator.classifyEyebrow": "Finish annotation",
    "creator.classifyTitle": "Choose translation strategies",
    "creator.addToExplorer": "Add to Explorer",
    "creator.inExplorerEyebrow": "Personal additions",
    "creator.inExplorerTitle": "Your created dishes",
    "creator.empty": "No custom dish ideas yet.",
    "creator.customBadge": "Personal addition",
    "creator.ingredients": "Ingredients",
    "creator.ingredientsPlaceholder": "Select ingredients",
    "creator.ingredientsSelected": "{count} ingredients selected",
    "creator.clearIngredients": "Clear ingredients",
    "creator.removeIngredient": "Remove {ingredient}",
    "creator.ingredientSearch": "Search ingredients",
    "creator.ingredientSearchPlaceholder": "Search ingredients",
    "creator.ingredientSearchEmpty": "No matching ingredients.",
    "gallery.open": "Browse dish gallery",
    "gallery.eyebrow": "Visual corpus atlas",
    "gallery.title": "Dish gallery",
    "gallery.search": "Find a dish",
    "gallery.searchPlaceholder": "Search Chinese or English",
    "gallery.summary": "Showing {shown} of {count} available dish images",
    "gallery.more": "Load more",
    "gallery.previous": "Previous",
    "gallery.next": "Next",
    "gallery.page": "Page {page} of {pages}",
    "gallery.noImage": "Matching dish photo not yet available",
    "gallery.noResults": "No dishes match this gallery search.",
    "gallery.photoCredit": "Photo credit",
    "gallery.viewRecord": "View corpus record",
    "gallery.addImage": "Add image",
    "gallery.uploadTitle": "Add a dish image",
    "gallery.guidance": "This album contains selected images only. Add your own image and credit for any dish in the corpus.",
    "gallery.dish": "Dish",
    "gallery.imageFile": "Image file",
    "gallery.credit": "Credit / rights holder",
    "gallery.sourceUrl": "Source URL (optional)",
    "gallery.saveImage": "Save image",
    "gallery.imageSaved": "Image added to your gallery.",
    "gallery.imageInvalid": "Choose a JPEG, PNG or WebP image.",
    "gallery.imageTooLarge": "Choose an image smaller than 8 MB.",
    "gallery.loginRequired": "Log in before adding an image.",
    "auth.login": "Log in",
    "auth.register": "Create account",
    "auth.logout": "Log out",
    "auth.accountButton": "Account",
    "auth.eyebrow": "Your dishes",
    "auth.title": "Local account",
    "auth.localNote": "Attention: this static site stores accounts and saved dishes only in this browser. It is a course-project demo, not cloud authentication.",
    "auth.account": "Account",
    "auth.email": "Email",
    "auth.password": "Password (8+ characters)",
    "auth.confirmPassword": "Enter password again",
    "auth.accepted": "Signed in as {email}.",
    "auth.registered": "Local account created for {email}.",
    "auth.loggedOut": "Logged out. Your saved dishes remain in this browser.",
    "auth.invalidEmail": "Enter a valid email address.",
    "auth.invalidAccount": "Account must be 3-40 characters without spaces.",
    "auth.weakPassword": "Use a password with at least 8 characters.",
    "auth.passwordMismatch": "The two passwords do not match.",
    "auth.userExists": "This account already exists.",
    "auth.invalidCredentials": "Account or password is incorrect.",
    "auth.loginRequired": "Log in before saving a dish.",
    "pagination.first": "First",
    "pagination.last": "Last",
    "charts.networkEyebrow": "Relational view",
    "charts.networkTitle": "Translation network",
    "charts.visibleLinks": "Visible links",
    "charts.showLabels": "Show labels",
    "charts.networkQuestion": "Which Chinese dish names are linked to which English renderings in the current selection?",
    "charts.sourceNode": "Chinese source",
    "charts.targetNode": "English target",
    "charts.clickNode": "Select a node to search and focus.",
    "charts.treemapEyebrow": "Distribution",
    "charts.treemapTitle": "Strategy treemap",
    "charts.treemapQuestion": "How are primary and secondary translation strategies distributed in the current selection?",
    "charts.backToAll": "← Back to all results",
    "charts.kwicEyebrow": "Lexical context",
    "charts.kwicTitle": "Bilingual KWIC",
    "charts.kwicQuestion": "How does the current search term occur across the Chinese dish names and their English translations?",
    "charts.addKeywordPlaceholder": "Add any Chinese or English keyword",
    "charts.useKeyword": "Use",
    "table.eyebrow": "Evidence table",
    "table.title": "Corpus records",
    "table.export": "Export current view",
    "table.id": "ID",
    "table.chinese": "Chinese",
    "table.english": "English",
    "table.primary": "Primary strategy",
    "table.secondary": "Sub-strategy",
    "table.checked": "Human checked",
    "table.cuisine": "Cuisine",
    "table.source": "Source",
    "table.allRecords": "All records",
    "table.currentView": "Current view",
    "table.favorite": "Favorite",
    "table.favorites": "Favorites",
    "table.sourceType": "Source type",
    "table.corpusSource": "Corpus",
    "table.personalSource": "Personal addition",
    "table.checkedRecords": "Human checked",
    "table.sortBy": "Sort by",
    "table.sortCorpus": "Corpus order",
    "table.sortChinese": "Chinese pinyin",
    "table.sortEnglish": "English A–Z",
    "table.sortStrategy": "Translation strategy",
    "table.search": "Search table",
    "table.searchPlaceholder": "Search Chinese or English",
    "table.previous": "Previous",
    "table.next": "Next",
    "report.eyebrow": "Learning report",
    "report.title": "From menu names to translation choices",
    "report.lead": "This report explains how the bilingual corpus, ingredient-based reverse lookup and manual corrections reveal the main translation strategies and the balance between menu usability and cultural identity.",
    "report.choiceEyebrow": "Research focus",
    "report.choiceTitle": "Research focus",
    "report.choiceMeaning": "Meaning and explanation",
    "report.choiceMeaningNote": "How semantic information is preserved or rewritten",
    "report.choiceIdentity": "Dish-name retrieval and identity translation",
    "report.choiceIdentityNote": "Ingredient lookup, translation strategies and cultural identity",
    "report.choiceUsability": "Menu usability",
    "report.choiceUsabilityNote": "How translation supports ordering decisions",
    "report.paperLabel": "Dish-name retrieval and translation choices",
    "codebook.eyebrow": "Annotation system",
    "codebook.title": "Codebook: primary and secondary strategies",
    "codebook.lead": "One primary strategy records the overall translation choice. A secondary strategy records the more specific pattern observed in the name.",
    "codebook.primaryEyebrow": "Level 1",
    "codebook.primaryTitle": "Primary strategies",
    "codebook.secondaryEyebrow": "Level 2",
    "codebook.secondaryTitle": "Secondary strategies",
    "codebook.rulesTitle": "Decision rules",
    "codebook.rule1": "Determine the primary strategy from the dominant way the whole name is rendered, not from one isolated word.",
    "codebook.rule2": "Use literal when the main components correspond directly. Use semantic when the translator explains, reorganises or adapts the meaning for the English reader.",
    "codebook.rule3": "Use transliteration only when sound is retained without a substantial semantic gloss. Use mixed only when at least two identifiable procedures appear together.",
    "codebook.rule4": "Assign the secondary strategy within the chosen primary category. Record ambiguous cases explicitly and revise the definition before expanding the corpus.",
    "codebook.criteriaEyebrow": "Classification basis",
    "codebook.criteriaTitle": "How primary and secondary strategies are separated",
    "codebook.criteriaBody": "The primary strategy describes the dominant solution at the level of the whole dish name: preserve the literal semantic structure, explain or adapt the meaning, retain sound, or combine procedures. The secondary strategy describes the more specific textual pattern, such as item-by-item correspondence, main-component compression, cultural adaptation, a transliterated token plus a semantic gloss, or a literal name followed by an explanation.",
    "ai.eyebrow": "Transparency",
    "ai.title": "AI use declaration",
    "ai.lead": "AI accelerated corpus processing, annotation and implementation. It did not replace source checking or human judgement.",
    "ai.toolsTitle": "Tools used",
    "ai.toolsBody": "DeepSeek V4.1 Flash assisted with corpus sampling, data processing, web implementation and drafting.",
    "ai.processTitle": "What AI did",
    "ai.processBody": "Randomly sampled the menu corpus, generated the JSON structure, drafted interface text, wrote and revised the HTML/CSS/JavaScript, and supported repeated testing and feature refinement.",
    "ai.manualTitle": "Human work",
    "ai.manualBody": "More than 50 entries were checked against the source; the validation sample contains 70 records, and 12 translations were corrected after review. Examples include changing “Mushrooms with Duck Feet” to “Braised Duck Feet with White Abalone Mushrooms” and “Jellied Tofu” to “Silky Tofu”. Human work also included refining website functions and designing the page structure.",
    "ai.errorTitle": "A detected AI error",
    "ai.errorBody": "Some early dish images were unrelated to the dishes, so they were replaced after review. Several generated features also conflicted with one another; the interaction flow, data synchronisation and labels were checked and revised. English dish names were also not consistently capitalised, so the form was normalised.",
    "ai.promptsTitle": "Useful prompts",
    "ai.prompt1": "Classify each Chinese dish name into literal, semantic, transliteration or mixed translation. Show the evidence for each decision and flag boundary cases.",
    "ai.prompt2": "Build three linked interactive visualizations from the JSON. Keep the filtered table consistent with every chart and store the complete state in the URL.",
    "ai.creditsTitle": "Data and image credits",
    "ai.dataCredit": "Corpus source: pythonik/Menu-Translation-Automation on GitHub.",
    "ai.imageSourcesNote": "The gallery contains the credited Mapo Tofu and Kung Pao Chicken cover photographs. Visitors may add their own credited images; each uploader is responsible for the final licence and attribution.",
    "footer.source": "Source data",
    "common.loading": "Loading the corpus…",
    "common.results": "{count} entries shown",
    "common.selectedTerm": "Focused on “{term}”",
    "common.noResults": "No entries match the current filters.",
    "common.clear": "Clear selection",
    "common.unassigned": "Unassigned",
    "common.checkedYes": "Yes",
    "common.checkedNo": "No",
    "common.page": "Page {page} of {pages}",
    "common.rowCount": "{count} rows",
    "table.recordCount": "{count} rows · Page {page} of {pages}",
    "charts.selected": "Selected",
    "charts.noNetwork": "No network data match the current view.",
    "charts.noTreemap": "No strategy data match the current view.",
    "charts.noKwic": "No matching contexts for the current term.",
    "charts.allKeywords": "All terms",
    "charts.viewAllMatching": "View all matches",
    "charts.allMatchingTitle": "All matching records",
    "charts.allMatchingSummary": "{count} records match the current filters",
    "chart.total": "Total",
    "chart.entries": "entries",
    "report.countLiteral": "Literal",
    "report.countSemantic": "Semantic",
    "report.countTransliteration": "Transliteration",
    "report.countMixed": "Mixed",
    "codebook.count": "{count} entries",
    "codebook.definition": "Definition",
    "codebook.theory": "Theory",
    "codebook.rule": "Decision rule",
    "codebook.example": "Corpus example",
    "codebook.examplesTitle": "All corpus examples",
    "codebook.examplesSubtitle": "{strategy} · {count} examples",
    "codebook.viewAll": "View all {count} examples",
    "codebook.underPrimary": "Under {strategy}",
    "codebook.secondaryUnder": "Under {strategy}",
    "codebook.parent": "Primary category",
    "loadError": "The corpus could not be loaded. Run the site through a local web server."
  },
  zh: {
    "skip": "跳至主要內容",
    "brand.title": "餐桌上的譯名",
    "brand.subtitle": "翻譯策略語料庫",
    "nav.menu": "選單",
    "nav.home": "首頁",
    "nav.explorer": "探索器",
    "nav.ingredients": "食材實驗室",
    "nav.report": "學習報告",
    "nav.codebook": "標註規範",
    "nav.ai": "AI 使用",
    "language.toggle": "EN",
    "home.eyebrow": "語料庫探索 · 2026R1",
    "home.title": "一道菜跨越語言時，會發生什麼？",
    "home.lead": "從中文菜名到英文譯名，觀察翻譯如何保留意義、解釋文化、借用聲音，並重新組織一頓飯的語言。",
    "home.explore": "探索語料庫",
    "home.report": "閱讀學習報告",
    "home.photoCaption": "攝影：Sichuanfoodlover，CC BY-SA 4.0",
    "home.photoCaption2": "攝影：N509FZ，CC BY-SA 4.0",
    "home.photoNote": "抽樣雙語菜名條目",
    "home.atGlance": "一眼概覽",
    "home.scaleTitle": "語料規模不大，語義跨度卻很寬",
    "home.statEntries": "目前語料條目",
    "home.statPool": "來源候選配對",
    "home.statPrimary": "主要翻譯策略",
    "home.statSecondary": "次要翻譯策略",
    "home.topicEyebrow": "研究主題",
    "home.topicTitle": "菜單也是一連串翻譯決策",
    "home.topicBody": "中文菜名可以逐項保留食材與做法，可以透過音譯維持文化意象，也可以把費解的名稱改寫成實用的英文描述。本項目在菜名層級研究這些選擇。",
    "home.questionsEyebrow": "研究問題",
    "home.questionsTitle": "三個問題引導整個探索器",
    "home.question1Title": "意義",
    "home.question1": "譯名何時保留中文菜名的語義結構，何時又變成對食材與做法的解釋？",
    "home.question2Title": "身份",
    "home.question2": "哪些名稱透過借用或音譯保留中國身份，哪些則完全本地化為英文表達？",
    "home.question3Title": "可用性",
    "home.question3": "譯名如何平衡可辨識度、食材資訊、烹調方式與文化訊息？",
    "home.next": "下一步",
    "home.nextTitle": "搜尋、篩選並追蹤證據",
    "home.nextLink": "開啟互動探索器",
    "explorer.eyebrow": "互動語料",
    "explorer.title": "探索菜名中的翻譯選擇",
    "explorer.lead": "同時搜尋中英文、篩選語料，並用任何圖表聚焦其他視圖。",
    "controls.search": "搜尋中文或英文",
    "controls.searchPlaceholder": "搜尋菜名或英文譯名",
    "controls.category": "主要類別",
    "controls.secondary": "次要策略",
    "controls.all": "全部條目",
    "controls.yes": "已核查",
    "controls.no": "待核查",
    "controls.reset": "重設篩選",
    "controls.clearSelection": "清除選取",
    "controls.allCategories": "全部主要策略",
    "controls.allSecondary": "全部次要策略",
    "ingredient.eyebrow": "食材工作台",
    "ingredient.title": "這些食材可以做什麼菜？",
    "ingredient.lead": "選擇食材以查找語料中的相關菜名，再把同一組食材組合為你自己的雙語菜品構想。",
    "ingredient.pickerEyebrow": "建立食材籃",
    "ingredient.pickerTitle": "選擇食材",
    "ingredient.clear": "清除",
    "ingredient.pickerNote": "食材標籤由語料的中英文菜名抽取，只描述名稱中的食材，不代表完整食譜。",
    "ingredient.matchLabel": "匹配規則",
    "ingredient.matchAny": "至少使用一種所選食材",
    "ingredient.matchAll": "必須使用全部所選食材",
    "ingredient.addLabel": "新增其他關鍵詞",
    "ingredient.addPlaceholder": "例如：新鮮辣椒",
    "ingredient.add": "新增",
    "ingredient.added": "關鍵詞已新增並選取。",
    "ingredient.addInvalid": "請先輸入關鍵詞。",
    "ingredient.groupProteins": "肉類、海鮮與蛋",
    "ingredient.groupProduce": "蔬菜與辛香料",
    "ingredient.groupStaples": "米麵與豆製品",
    "ingredient.groupSeasonings": "調味料",
    "ingredient.groupOther": "其他關鍵詞",
    "ingredient.filterLabel": "尋找食材",
    "ingredient.filterPlaceholder": "搜尋食材",
    "ingredient.resultsEyebrow": "語料建議",
    "ingredient.resultsTitle": "相關菜色",
    "ingredient.resultsQuestion": "目前食材籃中的食材出現在哪些語料菜名裡？",
    "ingredient.selectedCount": "已選 {count} 種食材",
    "ingredient.noneSelected": "請先選擇一種或多種食材。",
    "ingredient.resultCount": "找到 {count} 道相關菜色",
    "ingredient.noResults": "目前語料沒有同時包含全部所選食材的菜名。可改用「至少一種」或移除食材。",
    "ingredient.uses": "使用 {selected} 種所選食材中的 {matched} 種",
    "ingredient.openExplorer": "在探索器中查看",
    "dishLookup.eyebrow": "菜名反查",
    "dishLookup.title": "從菜名查看所用食材",
    "dishLookup.lead": "輸入中文或英文菜名，查看語料庫為這道菜記錄的食材標籤。",
    "dishLookup.search": "菜名",
    "dishLookup.searchPlaceholder": "搜尋中文或英文",
    "dishLookup.prompt": "輸入菜名後即可查看已記錄的食材。",
    "dishLookup.noResults": "沒有符合這個搜尋的菜名。",
    "dishLookup.count": "共 {count} 道符合菜色，顯示 {shown} 道",
    "dishLookup.noTags": "未記錄食材標籤。",
    "creator.eyebrow": "你的創作菜品",
    "creator.title": "建立雙語菜名",
    "creator.lead": "這是你的原創構想。選擇主要與次要翻譯策略後，會以個人新增項目加入 Corpus Records。",
    "creator.cookingStyle": "烹調方式",
    "creator.selectStyle": "選擇烹調方式",
    "creator.selectPrimary": "選擇主要策略",
    "creator.selectSecondary": "選擇次要策略",
    "creator.stirFry": "小炒",
    "creator.steam": "清蒸",
    "creator.braise": "紅燒",
    "creator.soup": "湯羹",
    "creator.cold": "涼拌",
    "creator.chineseName": "中文名稱",
    "creator.englishName": "英文名稱",
    "creator.chinesePlaceholder": "雞肉花生小炒",
    "creator.englishPlaceholder": "Stir-fried Chicken with Peanuts",
    "creator.generate": "產生名稱建議",
    "creator.save": "儲存菜品構想",
    "creator.savedSelection": "所選食材：{items}",
    "creator.noSelection": "請在上方選擇食材，讓它們成為你的菜品構想。",
    "creator.generated": "已產生名稱建議；儲存前可自行修改中英文名稱。",
    "creator.saved": "你的自訂菜品已儲存在目前瀏覽器中。",
    "creator.needsIngredients": "請先選擇至少一種食材。",
    "creator.needsStyle": "請先選擇烹調方式。",
    "creator.needsStrategies": "請選擇主要策略與次要策略。",
    "creator.needsNames": "請填寫中文與英文名稱。",
    "creator.storageError": "目前瀏覽器無法儲存這個菜品構想。",
    "creator.loginRequired": "請先登入或建立本機帳戶，才能儲存菜品構想。",
    "creator.classifyEyebrow": "完成標註",
    "creator.classifyTitle": "選擇翻譯策略",
    "creator.addToExplorer": "加入探索器",
    "creator.inExplorerEyebrow": "個人新增",
    "creator.inExplorerTitle": "你建立的菜品",
    "creator.empty": "尚未建立自訂菜品。",
    "creator.customBadge": "個人新增",
    "creator.ingredients": "食材",
    "creator.ingredientsPlaceholder": "選擇食材",
    "creator.ingredientsSelected": "已選 {count} 種食材",
    "creator.clearIngredients": "清空食材",
    "creator.removeIngredient": "移除 {ingredient}",
    "creator.ingredientSearch": "搜尋食材",
    "creator.ingredientSearchPlaceholder": "搜尋食材",
    "creator.ingredientSearchEmpty": "沒有符合的食材。",
    "gallery.open": "瀏覽菜品相冊",
    "gallery.eyebrow": "視覺語料圖集",
    "gallery.title": "菜品相冊",
    "gallery.search": "尋找菜色",
    "gallery.searchPlaceholder": "搜尋中文或英文",
    "gallery.summary": "顯示 {shown} / {count} 張現有菜品圖片",
    "gallery.more": "載入更多",
    "gallery.previous": "上一頁",
    "gallery.next": "下一頁",
    "gallery.page": "第 {page} 頁，共 {pages} 頁",
    "gallery.noImage": "尚未找到相符的菜品照片",
    "gallery.noResults": "相冊搜尋沒有符合的菜色。",
    "gallery.photoCredit": "圖片來源",
    "gallery.viewRecord": "查看語料記錄",
    "gallery.addImage": "新增圖片",
    "gallery.uploadTitle": "新增菜品圖片",
    "gallery.guidance": "相簿只展示已選圖片。你可以為語料中的任何菜色新增圖片與署名。",
    "gallery.dish": "菜色",
    "gallery.imageFile": "圖片檔案",
    "gallery.credit": "署名／權利人",
    "gallery.sourceUrl": "來源網址（可選）",
    "gallery.saveImage": "儲存圖片",
    "gallery.imageSaved": "圖片已加入你的相簿。",
    "gallery.imageInvalid": "請選擇 JPEG、PNG 或 WebP 圖片。",
    "gallery.imageTooLarge": "請選擇小於 8 MB 的圖片。",
    "gallery.loginRequired": "請先登入再新增圖片。",
    "auth.login": "登入",
    "auth.register": "建立帳戶",
    "auth.logout": "登出",
    "auth.accountButton": "帳戶",
    "auth.eyebrow": "你的菜品",
    "auth.title": "本機帳戶",
    "auth.localNote": "注意：這個靜態網站只在目前瀏覽器中儲存帳戶與菜品。它是課程展示用途，不是雲端驗證。",
    "auth.account": "帳號",
    "auth.email": "電子郵件",
    "auth.password": "密碼（至少 8 個字元）",
    "auth.confirmPassword": "再次輸入密碼",
    "auth.accepted": "已登入：{email}。",
    "auth.registered": "已建立 {email} 的本機帳戶。",
    "auth.loggedOut": "已登出；儲存的菜品仍留在目前瀏覽器中。",
    "auth.invalidEmail": "請輸入有效的電子郵件。",
    "auth.invalidAccount": "帳號需為 3 至 40 個字元，且不能包含空白。",
    "auth.weakPassword": "密碼至少需要 8 個字元。",
    "auth.passwordMismatch": "兩次輸入的密碼不一致。",
    "auth.userExists": "這個帳號已經存在。",
    "auth.invalidCredentials": "帳號或密碼不正確。",
    "auth.loginRequired": "請先登入再儲存菜品。",
    "pagination.first": "第一頁",
    "pagination.last": "最後一頁",
    "charts.networkEyebrow": "關係視圖",
    "charts.networkTitle": "翻譯關係網絡",
    "charts.visibleLinks": "顯示連結",
    "charts.showLabels": "顯示標籤",
    "charts.networkQuestion": "目前選取範圍中，哪些中文菜名連向哪些英文譯名？",
    "charts.sourceNode": "中文原文",
    "charts.targetNode": "英文譯名",
    "charts.clickNode": "選取節點即可搜尋並聚焦。",
    "charts.treemapEyebrow": "分佈視圖",
    "charts.treemapTitle": "翻譯策略矩形樹圖",
    "charts.treemapQuestion": "目前選取範圍中，主要與次要翻譯策略如何分佈？",
    "charts.backToAll": "← 返回全部結果",
    "charts.kwicEyebrow": "詞彙語境",
    "charts.kwicTitle": "雙語 KWIC",
    "charts.kwicQuestion": "目前搜尋詞如何出現在中文菜名與英文譯名中？",
    "charts.addKeywordPlaceholder": "輸入任何中文或英文關鍵詞",
    "charts.useKeyword": "使用",
    "table.eyebrow": "證據表格",
    "table.title": "語料記錄",
    "table.export": "匯出目前視圖",
    "table.id": "編號",
    "table.chinese": "中文菜名",
    "table.english": "英文譯名",
    "table.primary": "主要策略",
    "table.secondary": "次要策略",
    "table.checked": "人工核查",
    "table.cuisine": "菜系",
    "table.source": "來源",
    "table.allRecords": "全部語料",
    "table.currentView": "目前視圖",
    "table.favorite": "收藏",
    "table.favorites": "收藏",
    "table.sourceType": "來源類型",
    "table.corpusSource": "語料庫",
    "table.personalSource": "個人新增",
    "table.checkedRecords": "人工核查",
    "table.sortBy": "排序",
    "table.sortCorpus": "語料原始順序",
    "table.sortChinese": "中文拼音",
    "table.sortEnglish": "英文 A–Z",
    "table.sortStrategy": "翻譯方式",
    "table.search": "搜尋表格",
    "table.searchPlaceholder": "搜尋中文或英文",
    "table.previous": "上一頁",
    "table.next": "下一頁",
    "report.eyebrow": "學習報告",
    "report.title": "從菜名到翻譯選擇",
    "report.lead": "本報告透過雙語語料、食材反查與人工修訂，說明中英菜名的主要翻譯策略，以及菜單可用性與文化身份之間的平衡。",
    "report.choiceEyebrow": "研究重點",
    "report.choiceTitle": "研究方向",
    "report.choiceMeaning": "意義與解釋",
    "report.choiceMeaningNote": "語義資訊如何被保留或改寫",
    "report.choiceIdentity": "菜名檢索與翻譯身份",
    "report.choiceIdentityNote": "從食材反查到翻譯策略與文化身份",
    "report.choiceUsability": "菜單可用性",
    "report.choiceUsabilityNote": "翻譯如何協助點菜判斷",
    "report.paperLabel": "菜名檢索與翻譯選擇",
    "codebook.eyebrow": "標註系統",
    "codebook.title": "標註規範：主要與次要翻譯策略",
    "codebook.lead": "主要策略記錄整體翻譯選擇，次要策略記錄菜名中更細緻的處理模式。",
    "codebook.primaryEyebrow": "第一層",
    "codebook.primaryTitle": "主要策略",
    "codebook.secondaryEyebrow": "第二層",
    "codebook.secondaryTitle": "次要策略",
    "codebook.rulesTitle": "判定規則",
    "codebook.rule1": "從整個名稱最主要的處理方式判定主要策略，不以單一詞語代替整體判斷。",
    "codebook.rule2": "主要成分能直接對應時歸為直譯；譯者向英文讀者解釋、重組或改寫意義時歸為意譯。",
    "codebook.rule3": "只有保留語音而沒有明顯語義說明時才歸為音譯；至少兩種可辨識程序同時出現時才歸為多種方式結合。",
    "codebook.rule4": "在已確定的主要策略下再判次要策略。邊界案例必須明確記錄，先修訂定義，再擴充語料。",
    "codebook.criteriaEyebrow": "分類依據",
    "codebook.criteriaTitle": "主要策略與次要策略如何區分",
    "codebook.criteriaBody": "主要策略描述整個菜名層面的主導處理方式：保留字面語義結構、解釋或改寫意義、保留語音形式，或結合多種程序。次要策略描述更細緻的文本模式，例如逐項對應、主要成分壓縮、文化意象改寫、音譯詞加語義說明，或直譯名稱後加解釋。",
    "ai.eyebrow": "使用透明度",
    "ai.title": "AI 使用聲明",
    "ai.lead": "AI 協助加快語料處理、初標與網站實作，但不取代原始來源核查與人的判斷。",
    "ai.toolsTitle": "使用的工具",
    "ai.toolsBody": "DeepSeek V4.1 Flash 協助語料抽樣、資料處理、網站實作與草稿撰寫。",
    "ai.processTitle": "AI 完成的工作",
    "ai.processBody": "隨機抽取語料、建立 JSON 結構、起草介面文字、撰寫並修訂 HTML/CSS/JavaScript，並協助反覆測試與功能改進。",
    "ai.manualTitle": "人工完成的工作",
    "ai.manualBody": "人工核查超過 50 條，驗證樣本共 70 條，審查後更正 12 條翻譯。例如把「Mushrooms with Duck Feet」改為「Braised Duck Feet with White Abalone Mushrooms」，並把「Jellied Tofu」改為「Silky Tofu」。此外也人工調整網站功能與頁面構想。",
    "ai.errorTitle": "發現的 AI 錯誤",
    "ai.errorBody": "早期部分菜品圖片與菜名無關，審查後已替換；部分生成功能亦曾互相衝突，之後重新檢查並修正互動流程、資料同步與標籤。此外，部分英文菜名未統一使用首字母大寫，之後已統一格式。",
    "ai.promptsTitle": "有效提示詞",
    "ai.prompt1": "把每個中文菜名分成直譯、意譯、音譯或多種方式結合，顯示每個判斷的證據，並標記邊界案例。",
    "ai.prompt2": "依據 JSON 建立三個互相連動的互動圖表，確保篩選後的表格與每個圖表一致，並把完整狀態保存在網址中。",
    "ai.creditsTitle": "資料與圖片來源",
    "ai.dataCredit": "語料來源：GitHub 上的 pythonik/Menu-Translation-Automation。",
    "ai.imageSourcesNote": "相簿只展示已署名的麻婆豆腐與宮保雞丁封面照片。訪客可自行新增已署名圖片；上傳者需負責最終授權與署名。",
    "footer.source": "來源資料",
    "common.loading": "正在載入語料庫…",
    "common.results": "顯示 {count} 條",
    "common.selectedTerm": "聚焦於「{term}」",
    "common.noResults": "目前篩選沒有符合的條目。",
    "common.clear": "清除選取",
    "common.unassigned": "未標註",
    "common.checkedYes": "是",
    "common.checkedNo": "否",
    "common.page": "第 {page} 頁，共 {pages} 頁",
    "common.rowCount": "{count} 列",
    "table.recordCount": "{count} 列 · 第 {page} 頁，共 {pages} 頁",
    "charts.selected": "已選取",
    "charts.noNetwork": "目前視圖沒有符合的網絡資料。",
    "charts.noTreemap": "目前視圖沒有符合的策略資料。",
    "charts.noKwic": "目前詞語沒有符合的雙語語境。",
    "charts.allKeywords": "全部詞語",
    "charts.viewAllMatching": "查看全部符合語料",
    "charts.allMatchingTitle": "全部符合條件的語料",
    "charts.allMatchingSummary": "目前篩選共有 {count} 條語料",
    "chart.total": "合計",
    "chart.entries": "條",
    "report.countLiteral": "直譯",
    "report.countSemantic": "意譯",
    "report.countTransliteration": "音譯",
    "report.countMixed": "多種方式結合",
    "codebook.count": "{count} 條",
    "codebook.definition": "定義",
    "codebook.theory": "理論",
    "codebook.rule": "判定規則",
    "codebook.example": "語料案例",
    "codebook.examplesTitle": "全部語料案例",
    "codebook.examplesSubtitle": "{strategy} · 共 {count} 個案例",
    "codebook.viewAll": "查看全部 {count} 個案例",
    "codebook.underPrimary": "屬於 {strategy}",
    "codebook.secondaryUnder": "屬於 {strategy}",
    "codebook.parent": "主要類別",
    "loadError": "無法載入語料庫。請透過本機網站伺服器開啟此網站。"
  }
};

const REPORT_CONTENT = {
  meaning: {
    en: {
      title: "Meaning and explanation",
      sections: [
        ["Origin", "This project began with a simple menu-listening experience: the same dish can sound transparent in one English name and almost invisible in another. A name such as “Steamed Spring Chicken” preserves the cooking method and ingredient, while “Pig Ear in Chili Sauce” replaces the opaque euphemism “順風” with an explicit description. The project turns that observation into a searchable corpus."],
        ["Background", "Dish names are compressed texts. They often contain an ingredient, a cooking method, a flavour, a place, a person, a metaphor or a claim about status. Translation can keep those components, explain them, borrow their sound, or combine several options. Vinay and Darbelnet provide a useful starting vocabulary through borrowing, literal translation, modulation and adaptation."],
        ["Gap", "Existing menus and short glossary pages provide isolated translations but rarely expose the source record, the primary strategy, the more specific translation pattern and the underlying corpus together. This project does not claim a complete history of Chinese menu translation. It offers a transparent, filterable sample that can be expanded and checked."],
        ["Questions", "• When does a translation preserve the semantic structure of the Chinese dish name?<br>• Which cultural meanings disappear when a name is rewritten as an ingredient description?<br>• Does adding an English explanation make a name easier to understand without replacing its cultural identity?"],
        ["Method", "The source file contained 2,922 unique Chinese-English pairs before filtering. Obvious drinks were removed, and 550 food-related pairs were sampled with fixed seed 20261129. Each row received a primary strategy and a secondary pattern. These are preliminary automated labels; the course-required hand verification of at least 50 entries is still pending. Cuisine is left unassigned because the source does not supply trustworthy regional labels."],
        ["Analysis", "The current sample contains %LITERAL% literal translations, %SEMANTIC% semantic translations and %MIXED% mixed strategies. Literal and semantic descriptions dominate, which means that the sampled English names generally prioritise understandable ingredients and cooking methods. The Translation network makes those source-target choices visible; the Strategy treemap shows where the finer patterns sit; the Bilingual KWIC view lets a user inspect how the current term travels between languages. These observations describe this sample only, not all Chinese food translation."],
        ["Conclusion", "Meaning is rarely reproduced in one mechanical way. The menu data suggests two strong tendencies: direct semantic description for familiar dishes and explanatory rewriting where a Chinese name is culturally opaque. Mixed strategies are less frequent but reveal where translators try to keep a recognisable Chinese term while adding enough English information to make it useful."],
        ["Reflection", "The largest risk is treating an automated category as a final truth. Boundary cases such as “tofu” and place-name style labels show that the decision depends on what the translator wants the reader to notice. The next step is to inspect the 50-entry validation sample, revise the codebook, and then compare the revised annotation with this first pass."]
      ]
    },
    zh: {
      title: "意義與解釋",
      sections: [
        ["研究起源", "本項目始於一個很直接的菜單經驗：同一道菜，在一種英文名稱裡似乎一目了然，在另一種名稱裡卻幾乎消失。例如「Steamed Spring Chicken」保留做法與食材，而「Pig Ear in Chili Sauce」則把費解的委婉語「順風」改寫成明確描述。本項目把這種觀察整理成可搜尋的語料庫。"],
        ["研究背景", "菜名是高度壓縮的文本，可能包含食材、烹調方式、口味、地名、人物、隱喻或身份宣稱。翻譯可以保留、解釋、借用聲音，或同時使用多種方式。Vinay 與 Darbelnet 所提出的借用、直譯、調節與改寫，提供了有用的起點。"],
        ["研究空白", "現有菜單與短篇詞表通常只提供零散譯名，很少同時呈現原始記錄、主要策略、次要模式與語料整體。本項目不宣稱完整整理中國菜名翻譯史，而是提供一份透明、可篩選、可擴充且可核查的樣本。"],
        ["研究問題", "• 譯名何時保留中文菜名的語義結構？<br>• 當名稱改寫成食材描述時，哪些文化意義消失？<br>• 加入英文解釋是否提升可理解度，卻同時取代了文化身份？"],
        ["研究方法", "來源檔在篩選前共有 2,922 個唯一中英配對。排除明顯飲品後，以固定種子 20261129 抽出 550 個與菜餚相關的配對。每條記錄設定一個主要策略與一個次要模式。這些是規則式初標；課程要求的至少 50 條人工核查仍待完成。來源沒有可靠的菜系標籤，因此菜系欄保持空白。"],
        ["分析", "目前樣本包含 %LITERAL% 條直譯、%SEMANTIC% 條意譯與 %MIXED% 條多種方式結合。直譯與語義描述佔多數，顯示英文譯名通常優先呈現可理解的食材與做法。翻譯關係網絡呈現原文到譯名的選擇；策略矩形樹圖顯示更細的模式；雙語 KWIC 讓使用者觀察搜尋詞如何跨越中英文。這些結論只描述本樣本，不代表全部中國菜翻譯。"],
        ["結論", "意義很少以單一機械方式重現。資料顯示兩個明顯傾向：熟悉菜餚常採直接的語義描述；文化意象不透明時則改用解釋性改寫。多種方式結合雖較少，卻顯示譯者試圖保留可辨識的中文詞語，同時補足英文讀者所需的資訊。"],
        ["反思", "最大的風險是把自動類別當成最終答案。「tofu」與地名式譯名等邊界案例說明，分類取決於譯者希望讀者注意到什麼。下一步應核查 50 條驗證樣本、修訂標註規範，再比較修訂後的標註與這次初標。"]
      ]
    }
  },
  identity: {
    en: {
      title: "Identity and foreignization",
      sections: [
        ["Origin and background", "The project began with a practical goal for people working in translation and catering: they should be able to search a Chinese dish name and find its English equivalent, or start with the ingredients and cooking method they know and find candidate dish names. This need became especially clear when a diner has eaten a dish and knows its components but cannot identify its standard name. The website therefore combines a bilingual explorer, a searchable corpus and an ingredient-based reverse lookup. Venuti's foreignization and domestication, Aixelá's culture-specific items, and the translation procedures described by Vinay and Darbelnet provide the framework for examining how identity is retained or replaced."],
        ["Gap", "In everyday experience, people may know that a dish contains pork, mushrooms, chicken or a particular cooking method, yet still be unable to find its established Chinese or English name. Existing menus normally list finished translations without an ingredient index or a record of translation strategy. The Ingredient Lab addresses this gap by turning ingredients into a retrieval route, while the Explorer makes the corresponding bilingual evidence and translation method searchable."],
        ["Questions", "• What are the main strategies used when Chinese dish names are translated into English?<br>• Where does a culturally specific name become a fully domesticated ingredient description?<br>• Can a mixed strategy preserve cultural identity while still remaining useful to an English-speaking diner?"],
        ["Method", "From 2,922 unique candidate pairs, 550 food-related names were randomly sampled with seed 20261129. AI assisted with the random selection and preliminary strategy annotation. A manual validation sample of 70 entries was then checked against the source, and 12 translations were corrected. Corrected rows are marked as human checked, while unrevised rows retain their pending status."],
        ["Analysis", "The corpus contains %LITERAL% literal, %SEMANTIC% semantic and %MIXED% mixed primary strategies, with no entry classified as pure transliteration. At the secondary level, there are %EXACT_LITERAL% item-by-item literal names, %MAIN_LITERAL% main-component literal names, %DESCRIPTIVE% descriptive rewrites, %CULTURAL% cultural adaptations, %TRANSLIT_MIXED% transliteration-plus-semantic names and %LITERAL_EXPLANATION% literal-plus-explanation names."],
        ["Conclusion", "Most names in this sample use literal or semantic description because they need to identify ingredients and cooking methods clearly. Identity is most visible in names such as Kung Pao, Dongpo, Sichuan and Beijing, or in mixed names where a Chinese form remains beside an English explanation. A mixed translation can therefore offer a practical balance, but it is not automatically better; the choice still depends on the dish, the reader and the purpose of the menu."],
        ["Reflection", "This corpus is relatively small and cannot represent all Chinese menu translation. Some dishes have several possible translations, but this project does not list every version or yet explain which translation should be used in which context. The 70-entry manual check and 12 corrections are useful, but future work should enlarge the corpus, record multiple translations for the same dish and compare the contextual factors that guide translators."]
      ]
    },
    zh: {
      title: "身份與異化",
      sections: [
        ["研究起源與背景", "本項目最初有一個面向翻譯與餐飲實務的目標：使用者應該能輸入中文菜名查到英文譯名，也能從自己知道的食材與做法出發，找到可能的菜名。生活中常見的情況是，人們吃過一道菜、知道裡面有豬肉、蘑菇、雞肉或某種做法，卻無法快速說出它的標準名稱。因此網站同時建立雙語探索器、可搜尋語料庫與食材反查實驗室。分析再以 Venuti 的異化與歸化、Aixelá 的文化專有項，以及 Vinay 與 Darbelnet 的翻譯程序，說明文化身份如何被保留或改寫。"],
        ["研究空白", "人們在日常生活中可能只知道一道菜包含豬肉、蘑菇、雞肉或使用某種做法，卻無法快速找到它的既定中文或英文名稱。現有菜單通常只列出完成後的譯名，沒有食材索引，也沒有記錄翻譯策略。食材實驗室把食材變成檢索入口；探索器則讓中英對應與翻譯方式可被搜尋和比較。"],
        ["研究問題", "• 中文菜名翻譯成英文主要有哪些翻譯策略？<br>• 哪些文化特有名稱被完全本地化為英文食材描述？<br>• 多種方式結合能否同時保留文化身份與英文讀者的實用需求？"],
        ["研究方法", "從 2,922 個唯一候選配對中，以種子 20261129 隨機抽取 550 個菜餚名稱。AI 協助隨機抽樣與初步策略標註；之後人工核查 70 條樣本，並更正 12 條翻譯。已修訂條目標記為人工核查，未修訂部分維持待核查狀態。"],
        ["分析", "目前語料包含 %LITERAL% 條直譯、%SEMANTIC% 條意譯與 %MIXED% 條多種方式結合，沒有純音譯的主要類別。次要策略方面，共有 %EXACT_LITERAL% 條逐項直譯、%MAIN_LITERAL% 條主要成分直譯、%DESCRIPTIVE% 條描述性改寫、%CULTURAL% 條文化意象改寫、%TRANSLIT_MIXED% 條音譯加語義翻譯，以及 %LITERAL_EXPLANATION% 條直譯加解釋。"],
        ["結論", "本樣本中的名稱多採用直譯或意譯，因為菜單需要清楚交代食材與做法。身份最明顯地保存在 Kung Pao、Dongpo、Sichuan、Beijing 等詞語中，或保存在中文形式與英文說明並存的混合譯名裡。文化身份因此較常保存在混合譯名中，混合翻譯可以提供一種實用平衡，但不代表一定更好；最後仍要依菜餚、讀者與菜單用途決定。"],
        ["反思", "本研究的語料庫規模較小，不能代表全部中文菜單翻譯。有些菜可能同時存在多種譯名，本項目未能全部列出，也尚未說明在哪些情境下應採用哪一種譯名。70 條人工核查與 12 條更正具有參考價值，但未來仍需擴充語料，收錄同一菜色的多種譯法，並比較影響譯者選擇的餐廳情境、讀者與翻譯目的。"]
      ]
    }
  },
  usability: {
    en: {
      title: "Menu usability",
      sections: [
        ["Origin", "The project began with the question of what a diner needs from a name. A literal ingredient description may be easier to understand than a poetic metaphor, but it can remove the knowledge and pleasure embedded in the Chinese name."],
        ["Background", "Menu translation is not only a word-for-word exercise. It is a short, goal-oriented text shaped by space, price, allergies, unfamiliarity and restaurant positioning. Skopos theory is therefore a useful complement to procedure-based categories."],
        ["Gap", "Most menu examples explain what a dish is, but do not make the translation strategy inspectable. The project links usability decisions to concrete source-target pairs and lets a visitor filter or follow a selected term."],
        ["Questions", "• Which strategies help a diner identify ingredients and cooking methods?<br>• When does explanatory detail improve usability, and when does it remove cultural information?<br>• Which visual patterns in the corpus suggest a practical translation preference?"],
        ["Method", "From 2,922 unique pairs, obvious beverages were removed and 550 food-related pairs were sampled with seed 20261129. The primary labels are literal, semantic, transliteration and mixed. The secondary labels distinguish exact description, main-component description, descriptive rewriting, cultural adaptation and three mixed patterns. A 50-entry hand check remains pending."],
        ["Analysis", "Literal and semantic strategies account for most of the sample, with %LITERAL% and %SEMANTIC% entries respectively. Mixed strategies account for %MIXED% entries. For a menu reader, this suggests a strong preference for ingredient and method information. The Translation network shows which specific names provide that information; the Strategy treemap shows the subtypes behind the totals; the Bilingual KWIC view reveals the brief bilingual context available for each term."],
        ["Conclusion", "The corpus supports a practical orientation: English names frequently explain the dish rather than reproduce its Chinese form. This is useful for ordering, but it also means that cultural knowledge is unevenly retained. Mixed translation offers one way to keep both functions visible."],
        ["Reflection", "A usability claim should ideally include diner comprehension, restaurant context and price information; this corpus has none of those. The present analysis is therefore an analysis of textual choices, not direct evidence of real diner behaviour."]
      ]
    },
    zh: {
      title: "菜單可用性",
      sections: [
        ["研究起源", "本項目從「讀者需要從菜名得到什麼」開始。逐項食材描述可能比詩性隱喻更容易理解，但也可能抹去中文名稱中的知識與趣味。"],
        ["研究背景", "菜單翻譯不只是逐字轉換，而是受空間、價格、過敏資訊、陌生程度與餐廳定位影響的短篇目的性文本。因此，目的論可以補充以翻譯程序為基礎的分類。"],
        ["研究空白", "多數菜單示例只解釋菜是什麼，很少讓使用者檢查翻譯策略。本項目把可用性選擇連到具體中英配對，並允許訪客篩選或追蹤選定詞語。"],
        ["研究問題", "• 哪些策略有助於讀者辨識食材與做法？<br>• 解釋性細節何時提升可用性，何時又抹去文化資訊？<br>• 語料中的哪些視覺模式顯示出實用取向？"],
        ["研究方法", "從 2,922 個唯一配對中排除明顯飲品，再以種子 20261129 抽出 550 個菜餚配對。主要類別為直譯、意譯、音譯與多種方式結合；次要類別區分逐項描述、主要成分描述、描述性改寫、文化改寫與三種混合模式。50 條人工核查仍待完成。"],
        ["分析", "直譯與意譯合計構成樣本的大多數，分別為 %LITERAL% 與 %SEMANTIC% 條；多種方式結合為 %MIXED% 條。對菜單讀者而言，這顯示譯名強烈偏向提供食材與做法資訊。翻譯關係網絡呈現哪些名稱提供這些資訊；策略矩形樹圖呈現總數背後的次要模式；雙語 KWIC 則顯示每個詞語可用的簡短雙語語境。"],
        ["結論", "語料支持一種實用取向：英文名稱經常解釋菜餚，而不重現中文形式。這有助於點菜，但也意味文化知識的保留並不平均。多種方式結合提供了一種同時保留兩種功能的可能。"],
        ["反思", "真正的可用性研究還需要讀者理解測試、餐廳情境與價格資訊，本語料都沒有。因此目前分析的是文本選擇，而不是顧客實際行為的直接證據。"]
      ]
    }
  }
};

const PRIMARY_CODEBOOK = {
  literal: {
    definition: {
      en: "The source meaning is translated with explicit or near-explicit semantic correspondence.",
      zh: "原文意義以明確或近似明確的語義對應方式翻譯。"
    },
    theory: {
      en: "Newmark's literal translation and the direct procedures described by Vinay and Darbelnet: borrowing, calque and literal translation.",
      zh: "Newmark 的直譯概念，以及 Vinay 與 Darbelnet 所稱的借用、仿譯與直譯等直接程序。"
    },
    rule: {
      en: "The main ingredient, method, flavour or form is translated in a recognisable one-to-one or near one-to-one relation.",
      zh: "主要食材、做法、口味或形態能以可辨識的一對一或近似一對一方式對應。"
    },
    example: "清蒸童子鸡 → Steamed Spring Chicken"
  },
  semantic: {
    definition: {
      en: "The source name is explained, reorganised or adapted for target-language readers.",
      zh: "原文名稱被解釋、重新組織，或改寫成目標語讀者較易理解的形式。"
    },
    theory: {
      en: "Newmark's semantic and communicative translation, Vinay and Darbelnet's modulation and adaptation, and Blum-Kulka's explicitation.",
      zh: "Newmark 的語義翻譯與交際翻譯、Vinay 與 Darbelnet 的調節與改寫，以及 Blum-Kulka 的明示理論。"
    },
    rule: {
      en: "The translator explains ingredients or function, or replaces an opaque metaphor with a target-friendly description.",
      zh: "譯者解釋食材或功能，或以目標語讀者較易理解的方式改寫費解意象。"
    },
    example: "蟹汤红焖狮子头 → Steamed Pork Ball with Crab Soup"
  },
  transliteration: {
    definition: {
      en: "A Chinese phonetic form is retained without substantial semantic explanation.",
      zh: "保留中文語音形式，沒有明顯的英文語義解釋。"
    },
    theory: {
      en: "Borrowing and transliteration in Vinay and Darbelnet, supported by Aixelá's discussion of retaining culture-specific items.",
      zh: "Vinay 與 Darbelnet 的借用與音譯，並參照 Aixelá 對文化專有項保留方式的討論。"
    },
    rule: {
      en: "The primary strategy is a Chinese romanisation or established loan form with no substantial English semantic gloss.",
      zh: "主要策略是中文羅馬化或通行借詞，沒有明顯的英文語義補充。"
    },
    example: {
      en: "No pure example in the current 550-item sample. Boundary case: 鲅鱼水饺 → Jiaozi Stuffed with Mackerel is mixed because the translation adds a semantic ingredient phrase.",
      zh: "目前 550 條樣本沒有純音譯案例。邊界案例：鲅鱼水饺 → Jiaozi Stuffed with Mackerel 因加入食材語義而歸入多種方式結合。"
    }
  },
  mixed: {
    definition: {
      en: "At least two identifiable translation procedures are combined in one name.",
      zh: "同一個名稱中結合至少兩種可辨識的翻譯程序。"
    },
    theory: {
      en: "A hybrid strategy combining borrowing, explication and target-language description, informed by Baker's discussion of equivalence and explicitation.",
      zh: "結合借用、明示與目標語描述的混合策略，參考 Baker 對等值與明示的討論。"
    },
    rule: {
      en: "One part of the name is transliterated or literally rendered while another is semantically translated or explained.",
      zh: "名稱一部分保留音譯或直譯，另一部分進行語義翻譯或解釋。"
    },
    example: "宫保鲜带子 → Kung Pao Scallops"
  }
};

const SECONDARY_CODEBOOK = {
  exact_literal: {
    theory: {
      en: "Newmark: literal translation with direct semantic correspondence",
      zh: "Newmark：具有直接語義對應的直譯"
    },
    definition: {
      en: "Core meaning components map closely and in a transparent structure.",
      zh: "核心語義成分緊密對應，結構清楚。"
    },
    rule: {
      en: "Most detected concepts have direct English correspondents.",
      zh: "大部分偵測到的概念都有直接英文對應。"
    },
    example: "白灵菇扣鸭掌 → Mushrooms with Duck Feet"
  },
  main_literal: {
    theory: {
      en: "Vinay & Darbelnet: literal translation with transposition and compression",
      zh: "Vinay 與 Darbelnet：直譯配合詞類轉換與壓縮"
    },
    definition: {
      en: "Main ingredients and method remain explicit, although minor wording is reorganised.",
      zh: "主要食材與做法保持明確，但部分措辭重新安排。"
    },
    rule: {
      en: "At least two major components correspond, with some compression or grammatical shift.",
      zh: "至少兩個主要成分對應，但出現壓縮或語法轉換。"
    },
    example: "米醋海蜇 → Jellyfish in Vinegar"
  },
  descriptive_rewrite: {
    theory: {
      en: "Newmark's communicative translation with Baker's explicitation of culture-specific meaning",
      zh: "Newmark 的交際翻譯，配合 Baker 對文化特定意義的明示處理"
    },
    definition: {
      en: "The name is rewritten as a practical explanation of ingredients, cooking or function.",
      zh: "名稱改寫成食材、做法或功能的實用說明。"
    },
    rule: {
      en: "A literal mapping is weak and the English version relies on a target-language description.",
      zh: "逐項對應較弱，英文版本主要依賴目標語描述。"
    },
    example: "冰梅凉瓜 → Bitter Melon in Plum Sauce"
  },
  cultural_adaptation: {
    theory: {
      en: "Aixelá's culture-specific items and Venuti's domestication",
      zh: "Aixelá 的文化專有項理論與 Venuti 的歸化"
    },
    definition: {
      en: "A cultural metaphor or allusion is replaced by a concrete food description.",
      zh: "文化隱喻或典故被具體食物描述取代。"
    },
    rule: {
      en: "The expected image is not retained, and the translation explains the referent.",
      zh: "原有意象沒有保留，譯文改為解釋實際所指。"
    },
    example: "干拌顺风 → Pig Ear in Chili Sauce"
  },
  transliteration_only: {
    theory: {
      en: "Borrowing",
      zh: "借用"
    },
    definition: {
      en: "A romanised name remains without a full English semantic equivalent.",
      zh: "保留羅馬化名稱，沒有完整英文語義對應。"
    },
    rule: {
      en: "The literal text is only a transliteration or accepted loan name.",
      zh: "譯文主體只有音譯或通行借詞。"
    },
    example: {
      en: "No counted example in the current sample.",
      zh: "目前樣本沒有計入此類的案例。"
    }
  },
  translit_plus_semantic: {
    theory: {
      en: "Baker's loan-based equivalence combined with semantic translation",
      zh: "Baker 的借詞式等值與語義翻譯結合"
    },
    definition: {
      en: "A Chinese name or place is retained while ingredients or food type are translated.",
      zh: "保留中文名稱或地名，同時翻譯食材或食物類型。"
    },
    rule: {
      en: "A romanised token and at least one semantically translated component co-occur.",
      zh: "羅馬化詞語與至少一個語義翻譯成分同時出現。"
    },
    example: "拌豆腐丝 → Shredded Tofu with Sauce"
  },
  literal_plus_explanation: {
    theory: {
      en: "Newmark's literal translation combined with Blum-Kulka's explicitation",
      zh: "Newmark 的直譯與 Blum-Kulka 的明示策略結合"
    },
    definition: {
      en: "The main name is followed by a parenthetical or expanded explanation.",
      zh: "主要名稱後加上括號或擴展解釋。"
    },
    rule: {
      en: "A transparent main translation is combined with extra explanatory text.",
      zh: "清楚的主要譯名與額外解釋文字結合。"
    },
    example: "鱼香牛肉 → Yu-Shiang Beef (Sautéed with Spicy Garlic Sauce)"
  }
};

const state = {
  route: "home",
  lang: "en",
  q: "",
  category: "all",
  secondary: "all",
  checked: "all",
  selected: "",
  ingredients: [],
  creatorIngredients: [],
  ingredientMode: "any",
  ingredientQuery: "",
  ingredientPage: 1,
  dishLookupQuery: "",
  top: 10,
  showLabels: true,
  report: "identity",
  tableMode: "all",
  tableQuery: "",
  sort: "corpus",
  tablePage: 1
};

let corpusData = null;
let searchTimer = null;
let currentKeywordOptions = { zh: [], en: [] };
let kwicKeywordLanguage = "zh";
let networkRenderNonce = 0;
const toSimplified = window.OpenCC?.Converter({ from: "tw", to: "cn" });

function simplifyChinese(value) {
  if (typeof value !== "string" || !value) return value;
  return toSimplified ? toSimplified(value) : value;
}

function t(key, vars = {}) {
  const source = state.lang === "en" ? I18N.en : I18N.zh;
  let value = source?.[key] ?? I18N.en[key] ?? key;
  if (state.lang === "zh-Hans") value = simplifyChinese(value);
  for (const [name, replacement] of Object.entries(vars)) {
    value = value.replaceAll(`{${name}}`, String(replacement));
  }
  return value;
}

function localize(obj) {
  if (obj == null) return "";
  if (typeof obj === "string") return obj;
  if (state.lang === "en") return obj.en ?? "";
  const chinese = obj.zh ?? obj["zh-Hant"] ?? obj.en ?? "";
  return state.lang === "zh-Hans" ? simplifyChinese(chinese) : chinese;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function parseLocation() {
  const raw = location.hash.replace(/^#/, "") || "home";
  const [routePart, queryPart = ""] = raw.split("?");
  state.route = ROUTES.has(routePart) ? routePart : "home";
  const params = new URLSearchParams(queryPart);
  const requestedLanguage = params.get("lang");
  state.lang =
    requestedLanguage === "zh" || requestedLanguage === "zh-Hant"
      ? "zh-Hant"
      : requestedLanguage === "zh-Hans"
        ? "zh-Hans"
        : "en";
  state.q = params.get("q") ?? "";
  state.category = params.get("category") ?? "all";
  state.secondary = params.get("secondary") ?? "all";
  state.checked = ["all", "yes", "no"].includes(params.get("checked"))
    ? params.get("checked")
    : "all";
  state.selected = params.get("selected") ?? "";
  state.ingredients = (params.get("ingredients") ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  state.creatorIngredients = (params.get("creatorIngredients") ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  state.ingredientMode = params.get("match") === "all" ? "all" : "any";
  state.ingredientQuery = params.get("igq") ?? "";
  state.ingredientPage = Math.max(1, Number(params.get("ingpage")) || 1);
  state.dishLookupQuery = params.get("dishq") ?? "";
  state.top = [10, 20, 30, 40].includes(Number(params.get("top")))
    ? Number(params.get("top"))
    : 10;
  state.showLabels = params.get("labels") !== "0";
  state.report = "identity";
  state.tableMode = ["favorites", "checked"].includes(params.get("table"))
    ? params.get("table")
    : "all";
  state.tableQuery = params.get("tableq") ?? "";
  state.sort = ["corpus", "zh", "en", "strategy"].includes(params.get("sort"))
    ? params.get("sort")
    : "corpus";
  state.tablePage = Math.max(1, Number(params.get("page")) || 1);
}

function writeUrl() {
  const params = new URLSearchParams();
  if (state.lang !== "en") params.set("lang", state.lang);
  if (state.q) params.set("q", state.q);
  if (state.category !== "all") params.set("category", state.category);
  if (state.secondary !== "all") params.set("secondary", state.secondary);
  if (state.checked !== "all") params.set("checked", state.checked);
  if (state.selected) params.set("selected", state.selected);
  if (state.ingredients.length) {
    params.set("ingredients", state.ingredients.join(","));
  }
  if (state.creatorIngredients.length) {
    params.set("creatorIngredients", state.creatorIngredients.join(","));
  }
  if (state.ingredientMode !== "any") params.set("match", state.ingredientMode);
  if (state.ingredientQuery) params.set("igq", state.ingredientQuery);
  if (state.ingredientPage > 1) params.set("ingpage", String(state.ingredientPage));
  if (state.dishLookupQuery) params.set("dishq", state.dishLookupQuery);
  if (state.top !== 10) params.set("top", String(state.top));
  if (!state.showLabels) params.set("labels", "0");
  if (state.tableMode !== "all") params.set("table", state.tableMode);
  if (state.tableQuery) params.set("tableq", state.tableQuery);
  if (state.sort !== "corpus") params.set("sort", state.sort);
  if (state.tablePage > 1) params.set("page", String(state.tablePage));
  const query = params.toString();
  const nextHash = `#${state.route}${query ? `?${query}` : ""}`;
  history.replaceState(null, "", nextHash);
}

function setRoute(route) {
  if (!ROUTES.has(route)) return;
  state.route = route;
  state.tablePage = 1;
  document.body.classList.remove("menu-open");
  document.getElementById("siteNav").classList.remove("is-open");
  document.getElementById("mobileMenuButton").setAttribute("aria-expanded", "false");
  writeUrl();
  render();
  window.scrollTo({ top: 0, behavior: "auto" });
}

function applyTranslations() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-route-link]").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.routeLink === state.route);
  });
  document.getElementById("languageCurrent").textContent =
    state.lang === "en" ? "EN" : state.lang === "zh-Hans" ? "简中" : "繁中";
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-checked", String(button.dataset.language === state.lang));
  });
  document.querySelectorAll(".chart-question, .figure-legend, .panel-heading").forEach((node) => {
    node.setAttribute("lang", state.lang);
  });
  if (corpusData) {
    populateFilters();
    updateHomeStats();
  }
  updateAuthUi();
}

function render() {
  for (const page of document.querySelectorAll(".route-page")) {
    page.hidden = page.dataset.route !== state.route;
  }
  applyTranslations();
  if (!corpusData) return;
  if (state.route === "explorer") renderExplorer();
  if (state.route === "ingredient-lab") renderIngredientLab();
  if (state.route === "report") renderReport();
  if (state.route === "codebook") renderCodebook();
}

function updateHomeStats() {
  const activeCategoryCount = CATEGORY_ORDER.filter(
    (code) => (corpusData.meta.category_counts[code] ?? 0) > 0
  ).length;
  const activeSecondaryCount = SECONDARY_ORDER.filter(
    (code) => (corpusData.meta.secondary_counts[code] ?? 0) > 0
  ).length;
  const values = {
    sample: corpusData.meta.sample_rows,
    pool: corpusData.meta.candidate_rows,
    primaryCount: activeCategoryCount,
    secondaryCount: activeSecondaryCount
  };
  document.querySelectorAll("[data-stat]").forEach((element) => {
    const value = values[element.dataset.stat];
    if (value != null) element.textContent = value.toLocaleString(state.lang === "zh" ? "zh-Hant" : "en");
  });
}

function populateFilters() {
  const categorySelect = document.getElementById("categoryFilter");
  const secondarySelect = document.getElementById("secondaryFilter");
  const checkedSelect = document.getElementById("checkedFilter");
  if (!categorySelect || !corpusData) return;

  categorySelect.innerHTML = [
    `<option value="all">${escapeHtml(t("controls.allCategories"))}</option>`,
    ...CATEGORY_ORDER.filter(
      (code) => (corpusData.meta.category_counts[code] ?? 0) > 0
    ).map((code) => {
      const strategy = corpusData.strategies[code];
      return `<option value="${code}">${escapeHtml(localize(strategy))}</option>`;
    })
  ].join("");
  categorySelect.value = state.category;

  secondarySelect.innerHTML = [
    `<option value="all">${escapeHtml(t("controls.allSecondary"))}</option>`,
    ...SECONDARY_ORDER.filter(
      (code) => (corpusData.meta.secondary_counts[code] ?? 0) > 0
    ).map((code) => {
      const strategy = corpusData.secondary_strategies[code];
      return `<option value="${code}">${escapeHtml(localize(strategy))}</option>`;
    })
  ].join("");
  secondarySelect.value = state.secondary;

  checkedSelect.innerHTML = [
    `<option value="all">${escapeHtml(t("controls.all"))}</option>`,
    `<option value="yes">${escapeHtml(t("controls.yes"))}</option>`,
    `<option value="no">${escapeHtml(t("controls.no"))}</option>`
  ].join("");
  checkedSelect.value = state.checked;
  document.getElementById("globalSearch").value = state.q;
  document.getElementById("topLinksSelect").value = String(state.top);
  document.getElementById("showLabelsCheckbox").checked = state.showLabels;
  document.getElementById("tableSortSelect").value = state.sort;
  document.getElementById("tableSearch").value = state.tableQuery;
}

function baseRows() {
  const q = state.q.trim().toLocaleLowerCase();
  return corpusData.entries.filter((row) => {
    if (state.category !== "all" && row.category !== state.category) return false;
    if (state.secondary !== "all" && row.secondary_category !== state.secondary) {
      return false;
    }
    if (state.checked === "yes" && !row.human_checked) return false;
    if (state.checked === "no" && row.human_checked) return false;
    if (!q) return true;
    return `${row.source_text} ${row.target_text}`.toLocaleLowerCase().includes(q);
  });
}

function selectedRow() {
  if (!state.selected.startsWith("id:")) return null;
  const id = state.selected.slice(3);
  return baseRows().find((row) => row.id === id) ?? null;
}

function focusedRows() {
  const rows = baseRows();
  if (!state.selected) return rows;
  const exact = selectedRow();
  if (exact) return [exact];
  const term = state.selected.toLocaleLowerCase();
  return rows.filter((row) =>
    `${row.source_text} ${row.target_text}`.toLocaleLowerCase().includes(term)
  );
}

function categoryLabel(code) {
  return localize(corpusData.strategies[code]);
}

function secondaryLabel(code) {
  return localize(corpusData.secondary_strategies[code]);
}

function renderExplorer() {
  networkRenderNonce += 1;
  populateFilters();
  const rows = focusedRows();
  document.getElementById("resultsSummary").textContent = state.selected
    ? t("common.selectedTerm", {
        term: state.selected.startsWith("id:") ? selectedRow()?.source_text ?? state.selected : state.selected
      }) + ` · ${t("common.results", { count: rows.length })}`
    : t("common.results", { count: rows.length });
  document.getElementById("clearSelection").hidden = !state.selected;
  document.getElementById("treemapBack").hidden = !(
    state.q ||
    state.selected ||
    state.category !== "all" ||
    state.secondary !== "all" ||
    state.checked !== "all"
  );

  renderNetwork(rows);
  renderTreemap(rows);
  renderKwic(rows);
  renderTable();
}

function truncate(value, length) {
  if (value.length <= length) return value;
  return `${value.slice(0, Math.max(1, length - 1))}…`;
}

function renderNetwork(rows) {
  const svg = document.getElementById("networkSvg");
  const description = document.getElementById("networkDesc");
  const width = Math.max(300, Math.floor(svg.parentElement.clientWidth || 760));
  const shuffledRows = [...rows];
  let randomValue =
    (networkRenderNonce * 2654435761 + rows.length * 97 + state.top * 31) >>> 0;
  for (let index = shuffledRows.length - 1; index > 0; index -= 1) {
    randomValue = (randomValue * 1664525 + 1013904223) >>> 0;
    const swapIndex = randomValue % (index + 1);
    [shuffledRows[index], shuffledRows[swapIndex]] = [
      shuffledRows[swapIndex],
      shuffledRows[index]
    ];
  }
  const topRows = shuffledRows.slice(0, state.top);
  if (!topRows.length) {
    svg.setAttribute("viewBox", `0 0 ${width} 500`);
    svg.innerHTML = `<text x="${width / 2}" y="250" text-anchor="middle" class="network-label">${escapeHtml(t("charts.noNetwork"))}</text>`;
    description.textContent = t("charts.noNetwork");
    return;
  }

  const sources = [...new Set(topRows.map((row) => row.source_text))].sort((a, b) =>
    a.localeCompare(b, state.lang === "zh" ? "zh-Hant" : "en")
  );
  const targets = [...new Set(topRows.map((row) => row.target_text))].sort((a, b) =>
    a.localeCompare(b, state.lang === "zh" ? "zh-Hant" : "en")
  );
  const topPad = 44;
  const bottomPad = 30;
  const height = Math.max(
    560,
    Math.min(760, topPad + bottomPad + Math.max(sources.length, targets.length) * 25)
  );
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  const usableHeight = height - topPad - bottomPad;
  const yFor = (index, count) =>
    count === 1 ? topPad + usableHeight / 2 : topPad + (usableHeight * index) / (count - 1);
  const deterministicOrder = (count, seed) => {
    const order = Array.from({ length: count }, (_, index) => index);
    let value = seed >>> 0 || 1;
    for (let index = count - 1; index > 0; index -= 1) {
      value = (value * 1664525 + 1013904223) >>> 0;
      const swapIndex = value % (index + 1);
      [order[index], order[swapIndex]] = [order[swapIndex], order[index]];
    }
    return order;
  };
  const targetOrder = deterministicOrder(
    targets.length,
    topRows.length * 97 + sources.length * 31 + 11
  );
  const sourceY = new Map(sources.map((text, index) => [text, yFor(index, sources.length)]));
  const targetY = new Map(
    targets.map((text, index) => [
      text,
      yFor(targetOrder[index], targets.length)
    ])
  );
  const selected = state.selected
    ? state.selected.startsWith("id:")
      ? selectedRow()
      : topRows.find((row) =>
          `${row.source_text} ${row.target_text}`.toLocaleLowerCase().includes(state.selected.toLocaleLowerCase())
        )
    : null;

  const links = topRows
    .map((row) => {
      const y1 = sourceY.get(row.source_text);
      const y2 = targetY.get(row.target_text);
      const active =
        selected &&
        (selected.id === row.id ||
          selected.source_text === row.source_text ||
          selected.target_text === row.target_text);
      const leftX = width * 0.27;
      const rightX = width * 0.73;
      const bend = (rightX - leftX) * 0.34;
      return `<path class="network-link${active ? " is-active" : ""}" d="M ${leftX} ${y1} C ${leftX + bend} ${y1}, ${rightX - bend} ${y2}, ${rightX} ${y2}"></path>`;
    })
    .join("");

  const nodeMarkup = (text, x, y, type, row) => {
    const active =
      state.selected === text ||
      (selected && (selected.source_text === text || selected.target_text === text));
    const labelRoom = Math.max(9, Math.floor((width * 0.23) / 7));
    const label = state.showLabels
      ? `<text class="network-label" x="${type === "source" ? x - 12 : x + 12}" y="${y + 3.5}" text-anchor="${type === "source" ? "end" : "start"}">${escapeHtml(truncate(text, labelRoom))}</text>`
      : "";
    return `
      <g class="network-node ${type}-node${active ? " is-selected" : ""}"
        tabindex="0" role="button"
        aria-label="${escapeHtml(`${text}. ${t("charts.selected")}`)}"
        data-term="${escapeHtml(text)}">
        <title>${escapeHtml(text)}</title>
        <circle cx="${x}" cy="${y}" r="6"></circle>
        ${label}
      </g>
    `;
  };

  svg.innerHTML = `
    <title id="networkTitle">${escapeHtml(t("charts.networkTitle"))}</title>
    ${links}
    ${sources
      .map((text, index) =>
        nodeMarkup(text, width * 0.27, sourceY.get(text), "source")
      )
      .join("")}
    ${targets
      .map((text, index) =>
        nodeMarkup(text, width * 0.73, targetY.get(text), "target")
      )
      .join("")}
  `;
  description.textContent = `${sources.length} Chinese source names linked to ${targets.length} English translations across ${topRows.length} visible records.`;
}

function openNetworkRecords() {
  const rows = focusedRows();
  document.getElementById("networkRecordsSummary").textContent = t(
    "charts.allMatchingSummary",
    { count: rows.length }
  );
  document.getElementById("networkRecordsList").innerHTML = rows
    .map(
      (row) => `
        <article class="network-record-row">
          <div>
            <strong lang="zh-Hant">${escapeHtml(row.source_text)}</strong>
            <span lang="en">${escapeHtml(row.target_text)}</span>
          </div>
          <div class="network-record-meta">
            <span class="method-badge method-${row.category}">${escapeHtml(categoryLabel(row.category))}</span>
            <span>${escapeHtml(secondaryLabel(row.secondary_category))}</span>
          </div>
        </article>
      `
    )
    .join("");
  document.getElementById("networkRecordsModal").hidden = false;
  document.body.classList.add("modal-open");
  document.getElementById("networkRecordsClose").focus();
}

function closeNetworkRecords() {
  document.getElementById("networkRecordsModal").hidden = true;
  document.body.classList.remove("modal-open");
}

function renderTreemap(rows) {
  const svg = document.getElementById("treemapSvg");
  const description = document.getElementById("treemapDesc");
  const legend = document.getElementById("treemapLegend");
  const width = Math.max(320, Math.floor(svg.parentElement.clientWidth || 500));
  const height = Math.max(330, Math.floor(svg.parentElement.clientHeight || 330));
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  if (!rows.length) {
    svg.innerHTML = `<text x="250" y="165" text-anchor="middle" class="treemap-label">${escapeHtml(t("charts.noTreemap"))}</text>`;
    description.textContent = t("charts.noTreemap");
    legend.innerHTML = "";
    return;
  }
  const counts = new Map();
  for (const row of rows) {
    counts.set(row.secondary_category, (counts.get(row.secondary_category) ?? 0) + 1);
  }
  const items = [...counts.entries()]
    .map(([code, value]) => ({
      code,
      value,
      primary: corpusData.entries.find((row) => row.secondary_category === code)?.category
    }))
    .sort((a, b) => b.value - a.value);
  const rects = splitTreemap(items, 4, 4, width - 8, height - 8);
  const colors = {
    literal: "#e3eef0",
    semantic: "#f5e7dc",
    transliteration: "#e5f0e8",
    mixed: "#eee9f2"
  };
  svg.innerHTML = rects
    .map((rect) => {
      const item = rect.item;
      const label = secondaryLabel(item.code);
      const short = truncate(label, Math.max(6, Math.floor(rect.w / 7)));
      const showLabel = rect.w > 52 && rect.h > 36;
      return `
        <g class="treemap-cell" role="button" tabindex="0"
          data-secondary="${item.code}" data-primary="${item.primary}"
          data-count="${item.value}"
          aria-label="${escapeHtml(`${label}: ${item.value} ${t("chart.entries")}`)}">
          <title>${escapeHtml(`${label}: ${item.value}`)}</title>
          <rect x="${rect.x}" y="${rect.y}" width="${Math.max(0, rect.w - 2)}" height="${Math.max(0, rect.h - 2)}"
            rx="5" fill="${colors[item.primary] ?? "#eef2f2"}"></rect>
          ${showLabel ? `<text class="treemap-label" x="${rect.x + 9}" y="${rect.y + 22}">${escapeHtml(short)}</text><text class="treemap-count" x="${rect.x + 9}" y="${rect.y + 39}">${item.value}</text>` : ""}
        </g>
      `;
    })
    .join("");
  const categoryCounts = new Map();
  for (const row of rows) {
    categoryCounts.set(row.category, (categoryCounts.get(row.category) ?? 0) + 1);
  }
  legend.innerHTML = CATEGORY_ORDER.filter(
    (code) => (corpusData.meta.category_counts[code] ?? 0) > 0
  )
    .map(
      (code) => `
        <span>
          <i class="legend-dot" style="background:${colors[code]}"></i>
          ${escapeHtml(categoryLabel(code))} · ${categoryCounts.get(code) ?? 0}
        </span>
      `
    )
    .join("");
  description.textContent = `Treemap of ${rows.length} records across ${items.length} secondary strategy categories.`;
}

function splitTreemap(items, x, y, w, h) {
  if (!items.length) return [];
  if (items.length === 1) return [{ item: items[0], x, y, w, h }];
  const total = items.reduce((sum, item) => sum + item.value, 0);
  let running = 0;
  let splitIndex = 1;
  let bestDistance = Infinity;
  for (let index = 0; index < items.length - 1; index += 1) {
    running += items[index].value;
    const distance = Math.abs(total / 2 - running);
    if (distance < bestDistance) {
      bestDistance = distance;
      splitIndex = index + 1;
    }
  }
  const first = items.slice(0, splitIndex);
  const second = items.slice(splitIndex);
  const firstTotal = first.reduce((sum, item) => sum + item.value, 0);
  const ratio = firstTotal / total;
  if (w >= h) {
    const firstWidth = w * ratio;
    return [
      ...splitTreemap(first, x, y, firstWidth, h),
      ...splitTreemap(second, x + firstWidth, y, w - firstWidth, h)
    ];
  }
  const firstHeight = h * ratio;
  return [
    ...splitTreemap(first, x, y, w, firstHeight),
    ...splitTreemap(second, x, y + firstHeight, w, h - firstHeight)
  ];
}

function bestKwicTerm(rows) {
  if (selectedRow()) return selectedRow().source_text;
  if (state.selected) return state.selected.replace(/^id:/, "");
  if (state.q.trim()) return state.q.trim();
  return "";
}

function buildKeywordOptions(rows) {
  const chineseCounts = new Map();
  const englishCounts = new Map();
  const englishStopwords = new Set([
    "the", "and", "with", "with", "in", "on", "of", "a", "an", "to", "style",
    "sliced", "fried", "steamed", "braised", "boiled", "dried", "hot", "cold",
    "fresh", "mixed"
  ]);
  const add = (counts, term) => {
    const normalized = term.trim();
    if (!normalized) return;
    counts.set(normalized, (counts.get(normalized) ?? 0) + 1);
  };
  const commonChinese = ["炒", "蒸", "烤", "烧", "炖", "焖", "汤", "鸡", "鸭", "鱼", "牛", "猪", "虾", "蟹", "面", "饭", "豆腐", "蒜", "葱", "姜", "辣"];
  for (const row of rows) {
    const source = row.source_text;
    for (const term of commonChinese) {
      if (source.includes(term)) add(chineseCounts, term);
    }
    for (const sequence of source.match(/[\u3400-\u9fff]+/g) ?? []) {
      for (let size = 2; size <= Math.min(3, sequence.length); size += 1) {
        const seen = new Set();
        for (let index = 0; index <= sequence.length - size; index += 1) {
          const term = sequence.slice(index, index + size);
          if (!seen.has(term)) {
            seen.add(term);
            add(chineseCounts, term);
          }
        }
      }
    }
    for (const token of row.target_text.toLowerCase().match(/[a-z][a-z'-]+/g) ?? []) {
      if (token.length >= 3 && !englishStopwords.has(token)) add(englishCounts, token);
    }
  }
  const sorted = (counts) =>
    [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 16);
  return { zh: sorted(chineseCounts), en: sorted(englishCounts) };
}

function renderKeywordMenu() {
  const options = document.getElementById("keywordOptions");
  options.innerHTML = currentKeywordOptions[kwicKeywordLanguage]
    .map(
      ([term, count]) => `
        <button class="keyword-option" type="button" role="option" data-keyword="${escapeHtml(term)}">
          <span>${escapeHtml(term)}</span>
          <span>${count}</span>
        </button>
      `
    )
    .join("");
  document.querySelectorAll("[data-keyword-language]").forEach((button) => {
    const active = button.dataset.keywordLanguage === kwicKeywordLanguage;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function setKeywordMenuOpen(open) {
  const menu = document.getElementById("kwicKeywordMenu");
  const button = document.getElementById("kwicTerm");
  menu.hidden = !open;
  button.setAttribute("aria-expanded", String(open));
  if (open) {
    const currentTerm = bestKwicTerm(focusedRows());
    if (currentTerm) {
      kwicKeywordLanguage = /^[\x00-\x7F]/.test(currentTerm) ? "en" : "zh";
    }
    renderKeywordMenu();
  }
}

function contextParts(text, term) {
  const index = text.toLocaleLowerCase().indexOf(term.toLocaleLowerCase());
  if (index < 0) return { html: escapeHtml(truncate(text, 60)), hit: false };
  const radius = 18;
  const start = Math.max(0, index - radius);
  const end = Math.min(text.length, index + term.length + radius);
  const left = `${start > 0 ? "…" : ""}${text.slice(start, index)}`;
  const hit = text.slice(index, index + term.length);
  const right = `${text.slice(index + term.length, end)}${end < text.length ? "…" : ""}`;
  return {
    html: `${escapeHtml(left)}<mark>${escapeHtml(hit)}</mark>${escapeHtml(right)}`,
    hit: true
  };
}

function renderKwic(rows) {
  const term = bestKwicTerm(rows);
  const target = document.getElementById("kwicTerm");
  target.textContent = term || t("charts.allKeywords");
  target.title = t("charts.selected");
  currentKeywordOptions = buildKeywordOptions(rows);
  setKeywordMenuOpen(false);
  const matches = (
    term
      ? rows.filter((row) =>
          `${row.source_text} ${row.target_text}`
            .toLocaleLowerCase()
            .includes(term.toLocaleLowerCase())
        )
      : rows
  ).slice(0, 14);
  const list = document.getElementById("kwicList");
  if (!matches.length) {
    list.innerHTML = `<p class="kwic-empty">${escapeHtml(t("charts.noKwic"))}</p>`;
    return;
  }
  const favorites = loadFavorites();
  list.innerHTML = matches
    .map((row) => {
      const source = term
        ? contextParts(row.source_text, term)
        : { html: escapeHtml(row.source_text) };
      const targetText = term
        ? contextParts(row.target_text, term)
        : { html: escapeHtml(row.target_text) };
      const favorited = favorites.has(row.id);
      return `
        <div class="kwic-row">
          <button class="kwic-link" type="button" data-entry-id="${row.id}">
            <span class="kwic-context">${source.html}</span>
            <span class="kwic-context target">${targetText.html}</span>
          </button>
          <button
            class="favorite-button kwic-favorite"
            type="button"
            data-favorite-id="${row.id}"
            aria-label="${escapeHtml(t("table.favorite"))}"
            aria-pressed="${favorited}"
          >${favorited ? "★" : "☆"}</button>
        </div>
      `;
    })
    .join("");
}

function sortTableRows(rows) {
  if (state.sort === "corpus") return rows;
  const result = [...rows];
  const chineseCollator = new Intl.Collator("zh-Hans-u-co-pinyin", {
    numeric: true,
    sensitivity: "base"
  });
  const englishCollator = new Intl.Collator("en", {
    numeric: true,
    sensitivity: "base"
  });
  const byChinese = (a, b) =>
    chineseCollator.compare(a.source_text, b.source_text) ||
    englishCollator.compare(a.target_text, b.target_text);
  if (state.sort === "zh") return result.sort(byChinese);
  if (state.sort === "en") {
    return result.sort(
      (a, b) =>
        englishCollator.compare(a.target_text, b.target_text) ||
        chineseCollator.compare(a.source_text, b.source_text)
    );
  }
  return result.sort((a, b) => {
    const primaryDifference =
      CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category);
    const secondaryDifference =
      SECONDARY_ORDER.indexOf(a.secondary_category) -
      SECONDARY_ORDER.indexOf(b.secondary_category);
    return primaryDifference || secondaryDifference || byChinese(a, b);
  });
}

function currentTableRows() {
  const customRows = getCurrentUser() ? loadCustomDishes().map((dish) => ({
    id: `CUSTOM-${dish.id}`,
    source_text: dish.zh,
    target_text: dish.en,
    category: dish.category || "mixed",
    secondary_category: dish.secondary_category || "descriptive_rewrite",
    human_checked: Boolean(dish.human_checked),
    source_record: "Personal addition",
    source_url: "",
    retrieved_at: dish.createdAt?.slice(0, 10) || "",
    cuisine: null,
    ingredient_tags: dish.ingredients ?? [],
    custom: true,
    customId: dish.id
  })) : [];
  let rows;
  if (state.tableMode === "favorites") {
    const favorites = loadFavorites();
    rows = [...customRows, ...baseRows()].filter((row) => favorites.has(row.id));
  } else if (state.tableMode === "checked") {
    rows = [...customRows, ...corpusData.entries].filter((row) => row.human_checked);
  } else {
    rows = [...customRows, ...corpusData.entries];
  }
  const query = state.tableQuery.trim().toLocaleLowerCase();
  if (query) {
    rows = rows.filter((row) =>
      `${row.source_text} ${row.target_text}`.toLocaleLowerCase().includes(query)
    );
  }
  return sortTableRows(rows);
}

function renderTable() {
  const rows = currentTableRows();
  const paginationRows = rows;
  const pages = Math.max(1, Math.ceil(paginationRows.length / PAGE_SIZE));
  state.tablePage = Math.min(Math.max(1, state.tablePage), pages);
  const start = (state.tablePage - 1) * PAGE_SIZE;
  const pageRows = paginationRows.slice(start, start + PAGE_SIZE);
  const favorites = loadFavorites();
  const body = document.getElementById("corpusTableBody");
  body.innerHTML = pageRows.length
    ? pageRows
        .map(
          (row) => `
          <tr data-entry-id="${row.id}"${state.selected === `id:${row.id}` ? ' class="is-selected"' : ""}>
            <td class="favorite-column">
              <button class="favorite-button" type="button" data-favorite-id="${row.id}"
                aria-label="${escapeHtml(t("table.favorite"))}" aria-pressed="${favorites.has(row.id)}">${favorites.has(row.id) ? "★" : "☆"}</button>
            </td>
            <td>${escapeHtml(row.source_text)}</td>
            <td>${escapeHtml(row.target_text)}</td>
            <td>${escapeHtml(row.custom ? t("table.personalSource") : t("table.corpusSource"))}</td>
            <td><span class="method-badge method-${row.category}">${escapeHtml(categoryLabel(row.category))}</span></td>
            <td>${escapeHtml(secondaryLabel(row.secondary_category))}</td>
            <td>
              <span class="human-check-value${row.human_checked ? " is-checked" : ""}">${escapeHtml(row.human_checked ? t("common.checkedYes") : t("common.checkedNo"))}</span>
            </td>
          </tr>
        `
        )
        .join("")
    : `<tr><td colspan="7">${escapeHtml(t("common.noResults"))}</td></tr>`;
  document.getElementById("tableSummary").textContent = t("table.recordCount", {
    count: rows.length,
    page: state.tablePage,
    pages
  });
  document.getElementById("pageInfo").textContent = t("common.page", {
    page: state.tablePage,
    pages
  });
  document.getElementById("prevPage").disabled = state.tablePage <= 1;
  document.getElementById("nextPage").disabled = state.tablePage >= pages;
  document.getElementById("firstPage").disabled = state.tablePage <= 1;
  document.getElementById("lastPage").disabled = state.tablePage >= pages;
  document.querySelectorAll("[data-table-mode]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.tableMode === state.tableMode);
  });
  document.getElementById("favoriteCount").textContent = `(${favorites.size})`;
  document.getElementById("checkedCount").textContent = `(${corpusData.entries.filter((row) => row.human_checked).length})`;
}

const FEATURED_GALLERY_ITEMS = [
  {
    id: "FEATURE-MAPO",
    sourceText: "麻婆豆腐",
    targetText: "Mapo Tofu",
    category: "mixed",
    image: {
      path: "assets/images/mapo-tofu.jpg",
      credit: "Sichuanfoodlover · CC BY-SA 4.0",
      source: "https://commons.wikimedia.org/wiki/File:Authentic_Mapo_Tofu.jpg",
      alt: { en: "Mapo Tofu", zh: "麻婆豆腐" }
    }
  },
  {
    id: "FEATURE-KUNG-PAO",
    sourceText: "宫保鸡丁",
    targetText: "Kung Pao Chicken",
    category: "mixed",
    image: {
      path: "assets/images/kung-pao-chicken-web.jpg",
      credit: "N509FZ · CC BY-SA 4.0",
      source:
        "https://commons.wikimedia.org/wiki/File:Kung_Pao_Chicken_at_Liqiaoshun_Restaurant_(20220310175424).jpg",
      alt: { en: "Kung Pao Chicken", zh: "宮保雞丁" }
    }
  }
];

const GALLERY_IMAGES = [
  {
    source: /^菜肉饺子$/,
    path: "assets/images/jiaozi.jpg",
    credit: "Lệ Xuân · CC BY-SA 4.0",
    alt: { en: "Pork and vegetable jiaozi", zh: "菜肉餃子" }
  },
  {
    source: /^鲅鱼水饺$/,
    path: "assets/images/jiaozi-2.jpg",
    credit: "Lệ Xuân · CC BY-SA 4.0",
    alt: { en: "Mackerel dumplings", zh: "鯖魚水餃" }
  },
  {
    source: /^四喜鸭茸饺$/,
    path: "assets/images/jiaozi-3.jpg",
    credit: "David Pursehouse · CC BY 2.0",
    alt: { en: "Duck-filled dumplings", zh: "鴨茸餃子" }
  },
  {
    source: /饺/,
    path: "assets/images/jiaozi.jpg",
    credit: "Lệ Xuân · CC BY-SA 4.0",
    alt: { en: "Jiaozi dumplings", zh: "餃子" }
  },
  {
    source: /烤鸭/,
    path: "assets/images/peking-duck-web.jpg",
    credit: "Peachyeung316 · CC BY-SA 4.0",
    alt: { en: "Peking duck", zh: "北京烤鴨" }
  },
  {
    source: /麻婆/,
    path: "assets/images/mapo-tofu.jpg",
    credit: "Sichuanfoodlover · CC BY-SA 4.0",
    alt: { en: "Mapo tofu", zh: "麻婆豆腐" }
  },
  {
    source: /宫保鸡/,
    path: "assets/images/kung-pao-chicken-web.jpg",
    credit: "N509FZ · CC BY-SA 4.0",
    alt: { en: "Kung Pao chicken", zh: "宮保雞丁" }
  }
];

const galleryState = {
  query: "",
  page: 1,
  pageSize: 12,
  remoteImages: new Map(),
  searchAttempts: new Set(),
  userImages: new Map()
};
let pendingGalleryUpload = false;

function openGalleryDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("translating-chinese-table-images", 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("images")) {
        db.createObjectStore("images", { keyPath: "key" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function loadUserImages() {
  galleryState.userImages.clear();
  const user = getCurrentUser();
  if (!user || !("indexedDB" in window)) return;
  try {
    const db = await openGalleryDb();
    const records = await new Promise((resolve, reject) => {
      const request = db
        .transaction("images", "readonly")
        .objectStore("images")
        .getAll();
      request.onsuccess = () => resolve(request.result ?? []);
      request.onerror = () => reject(request.error);
    });
    for (const record of records) {
      if (record.userId !== user) continue;
      galleryState.userImages.set(record.rowId, {
        path: record.dataUrl,
        credit: record.credit,
        source: record.source || "",
        alt: { en: record.targetText, zh: record.sourceText },
        userAdded: true,
        rowId: record.rowId,
        sourceText: record.sourceText,
        targetText: record.targetText,
        category:
          corpusData.entries.find((entry) => entry.id === record.rowId)?.category ??
          "mixed",
        createdAt: record.createdAt
      });
    }
  } catch {
    galleryState.userImages.clear();
  }
}

async function saveUserImage(record) {
  const db = await openGalleryDb();
  await new Promise((resolve, reject) => {
    const request = db
      .transaction("images", "readwrite")
      .objectStore("images")
      .put(record);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

function ingredientInfo(code) {
  return allIngredientInfo().find((ingredient) => ingredient.code === code);
}

function allIngredientInfo() {
  if (!corpusData) return [];
  const custom = loadCustomIngredients().map((term) => {
    const count = corpusData.entries.filter((row) =>
      `${row.source_text} ${row.target_text}`
        .toLocaleLowerCase()
        .includes(term.toLocaleLowerCase())
    ).length;
    return {
      code: `custom:${encodeURIComponent(term)}`,
      en: term,
      zh: term,
      term,
      count,
      custom: true
    };
  });
  return [...corpusData.ingredients, ...custom];
}

function customIngredientStorageKey() {
  const user = getCurrentUser();
  return `translating-chinese-table-custom-ingredients:${user ?? "guest"}`;
}

function loadCustomIngredients() {
  try {
    const terms = JSON.parse(localStorage.getItem(customIngredientStorageKey()) ?? "[]");
    return Array.isArray(terms) ? terms.filter((term) => typeof term === "string") : [];
  } catch {
    return [];
  }
}

function addCustomIngredient(term) {
  const normalized = term.trim();
  if (!normalized) return false;
  const terms = loadCustomIngredients();
  if (!terms.some((item) => item.toLocaleLowerCase() === normalized.toLocaleLowerCase())) {
    terms.push(normalized);
    localStorage.setItem(customIngredientStorageKey(), JSON.stringify(terms));
  }
  const code = `custom:${encodeURIComponent(normalized)}`;
  if (!state.ingredients.includes(code)) state.ingredients.push(code);
  state.ingredientPage = 1;
  return true;
}

function rowMatchesIngredient(row, ingredient) {
  if (!ingredient) return false;
  if (!ingredient.custom) return row.ingredient_tags.includes(ingredient.code);
  const term = ingredient.term.toLocaleLowerCase();
  return `${row.source_text} ${row.target_text}`.toLocaleLowerCase().includes(term);
}

function selectedIngredientInfo(codes = state.ingredients) {
  return codes
    .map(ingredientInfo)
    .filter(Boolean);
}

function toggleIngredient(code) {
  if (state.ingredients.includes(code)) {
    state.ingredients = state.ingredients.filter((item) => item !== code);
  } else {
    state.ingredients = [...state.ingredients, code];
  }
  state.ingredientPage = 1;
  writeUrl();
  renderIngredientLab();
}

function matchedIngredients(row) {
  return state.ingredients.filter((code) => rowMatchesIngredient(row, ingredientInfo(code)));
}

function ingredientSuggestions() {
  if (!state.ingredients.length) return [];
  return corpusData.entries
    .map((row) => {
      const matched = matchedIngredients(row);
      return {
        row,
        matched
      };
    })
    .filter(({ matched }) =>
      state.ingredientMode === "all"
        ? matched.length === state.ingredients.length
        : matched.length > 0
    )
    .sort((a, b) => {
      if (b.matched.length !== a.matched.length) {
        return b.matched.length - a.matched.length;
      }
      if (a.row.ingredient_tags.length !== b.row.ingredient_tags.length) {
        return a.row.ingredient_tags.length - b.row.ingredient_tags.length;
      }
      return a.row.source_text.localeCompare(
        b.row.source_text,
        state.lang === "zh" ? "zh-Hant" : "en"
      );
    });
}

function renderIngredientChips(selectedSet) {
  const grid = document.getElementById("ingredientGrid");
  const query = state.ingredientQuery.trim().toLocaleLowerCase();
  const ingredients = [...allIngredientInfo()]
    .filter(
      (ingredient) =>
        !query ||
        `${localize(ingredient)} ${ingredient.term ?? ""}`
          .toLocaleLowerCase()
          .includes(query)
    )
    .sort((a, b) => b.count - a.count);
  const groups = [
    {
      title: "ingredient.groupProteins",
      codes: [
        "chicken", "duck", "beef", "pork", "lamb", "fish", "shrimp",
        "crab", "scallop", "abalone", "sea_cucumber", "egg"
      ]
    },
    {
      title: "ingredient.groupProduce",
      codes: [
        "vegetables", "mushroom", "bamboo", "pepper", "garlic", "scallion",
        "ginger", "eggplant", "potato", "tomato", "lotus_root", "taro",
        "peanut", "sesame"
      ]
    },
    {
      title: "ingredient.groupStaples",
      codes: ["rice", "noodles", "tofu"]
    },
    {
      title: "ingredient.groupSeasonings",
      codes: ["vinegar", "soy_sauce"]
    }
  ];
  const groupedCodes = new Set(groups.flatMap((group) => group.codes));
  const customCodes = ingredients
    .filter((ingredient) => !groupedCodes.has(ingredient.code))
    .map((ingredient) => ingredient.code);
  if (customCodes.length) {
    groups.push({ title: "ingredient.groupOther", codes: customCodes });
  }
  grid.innerHTML = groups
    .map((group) => {
      const groupIngredients = group.codes
        .map((code) => ingredients.find((ingredient) => ingredient.code === code))
        .filter(Boolean);
      if (!groupIngredients.length) return "";
      return `
        <section class="ingredient-group">
          <h3>${escapeHtml(t(group.title))}</h3>
          <div class="ingredient-group-chips">
            ${groupIngredients
              .map((ingredient) => {
                const selected = selectedSet.has(ingredient.code);
                return `
                  <button
                    class="ingredient-chip${selected ? " is-selected" : ""}"
                    type="button"
                    data-ingredient="${ingredient.code}"
                    aria-pressed="${selected}"
                  >
                    <span>${escapeHtml(localize(ingredient))}</span>
                    <span class="ingredient-count">${ingredient.count}</span>
                  </button>
                `;
              })
              .join("")}
          </div>
        </section>
      `;
    })
    .join("");
}

function renderSelectedIngredientTags(selected, target) {
  target.innerHTML = selected.length
    ? selected
        .map(
          (ingredient) =>
            `<button
              class="ingredient-tag creator-ingredient-chip"
              type="button"
              data-remove-creator-ingredient="${ingredient.code}"
              aria-label="${escapeHtml(t("creator.removeIngredient", { ingredient: localize(ingredient) }))}"
            >
              <span>${escapeHtml(localize(ingredient))}</span>
              <span class="creator-ingredient-remove" aria-hidden="true">×</span>
            </button>`
        )
        .join("")
    : `<span class="ingredient-tag is-empty">${escapeHtml(t("creator.noSelection"))}</span>`;
}

function applyCustomIngredientFilter() {
  const input = document.getElementById("customIngredientDropdownSearch");
  const query = input.value.trim().toLocaleLowerCase();
  const options = [
    ...document.querySelectorAll("#customDishIngredients [data-custom-ingredient]")
  ];
  let visibleCount = 0;
  for (const option of options) {
    const label = option.closest(".ingredient-checklist-option");
    const matches = !query || label.textContent.toLocaleLowerCase().includes(query);
    label.hidden = !matches;
    if (matches) visibleCount += 1;
  }
  document.getElementById("customIngredientsNoResults").hidden = visibleCount > 0;
}

function renderIngredientLab() {
  if (!corpusData) return;
  const validCodes = new Set(allIngredientInfo().map((item) => item.code));
  state.ingredients = state.ingredients.filter((code) => validCodes.has(code));
  state.creatorIngredients = state.creatorIngredients.filter((code) => validCodes.has(code));
  const selected = selectedIngredientInfo();
  const creatorSelected = selectedIngredientInfo(state.creatorIngredients);
  const selectedSet = new Set(state.ingredients);
  const creatorSelectedSet = new Set(state.creatorIngredients);
  document.getElementById("ingredientMatchMode").value = state.ingredientMode;
  document.getElementById("ingredientSearch").value = state.ingredientQuery;
  renderIngredientChips(selectedSet);

  const summary = document.getElementById("ingredientSummary");
  summary.innerHTML = selected.length
    ? `<strong>${escapeHtml(t("ingredient.selectedCount", { count: selected.length }))}</strong><br>${selected
        .map((item) => escapeHtml(localize(item)))
        .join(" · ")}`
    : escapeHtml(t("ingredient.noneSelected"));
  renderSelectedIngredientTags(creatorSelected, document.getElementById("creatorSelection"));
  document.getElementById("clearCreatorIngredients").hidden = !creatorSelected.length;

  const suggestions = ingredientSuggestions();
  const resultSummary = document.getElementById("ingredientResultSummary");
  const results = document.getElementById("ingredientResults");
  const pages = Math.max(1, Math.ceil(suggestions.length / INGREDIENT_PAGE_SIZE));
  state.ingredientPage = Math.min(Math.max(1, state.ingredientPage), pages);
  const pageStart = (state.ingredientPage - 1) * INGREDIENT_PAGE_SIZE;
  const visibleSuggestions = suggestions.slice(
    pageStart,
    pageStart + INGREDIENT_PAGE_SIZE
  );
  results.classList.toggle("is-empty", !suggestions.length);
  resultSummary.textContent = selected.length
    ? t("ingredient.resultCount", { count: suggestions.length })
    : "";
  if (!selected.length) {
    results.innerHTML = `<div class="empty-state">${escapeHtml(t("ingredient.noneSelected"))}</div>`;
  } else if (!suggestions.length) {
    results.innerHTML = `<div class="empty-state">${escapeHtml(t("ingredient.noResults"))}</div>`;
  } else {
    results.innerHTML = visibleSuggestions
      .map(({ row, matched }) => {
        const rowIngredients = row.ingredient_tags
          .map(ingredientInfo)
          .filter(Boolean);
        return `
          <article class="dish-result">
            <h3 lang="zh-Hant">${escapeHtml(row.source_text)}</h3>
            <p class="english-name" lang="en">${escapeHtml(row.target_text)}</p>
            <span class="method-badge method-${row.category}">${escapeHtml(categoryLabel(row.category))}</span>
            <div class="ingredient-tags">
              ${rowIngredients
                .map(
                  (ingredient) =>
                    `<span class="ingredient-tag">${escapeHtml(localize(ingredient))}</span>`
                )
                .join("")}
            </div>
            <div class="dish-result-footer">
              <span class="table-summary">${escapeHtml(
                t("ingredient.uses", {
                  matched: matched.length,
                  selected: state.ingredients.length
                })
              )}</span>
              <button class="result-link" type="button" data-open-entry="${row.id}">${escapeHtml(
                t("ingredient.openExplorer")
              )}</button>
            </div>
          </article>
        `;
      })
      .join("");
  }
  document.getElementById("ingredientPageInfo").textContent = t("common.page", {
    page: state.ingredientPage,
    pages
  });
  document.getElementById("ingredientFirst").disabled = state.ingredientPage <= 1;
  document.getElementById("ingredientPrevious").disabled = state.ingredientPage <= 1;
  document.getElementById("ingredientNext").disabled = state.ingredientPage >= pages;
  document.getElementById("ingredientLast").disabled = state.ingredientPage >= pages;

  const ingredientOptions = document.getElementById("customDishIngredients");
  ingredientOptions.innerHTML = allIngredientInfo()
    .slice()
    .sort((a, b) => localize(a).localeCompare(localize(b)))
    .map(
      (ingredient) =>
        `<label class="ingredient-checklist-option">
          <input
            type="checkbox"
            value="${ingredient.code}"
            data-custom-ingredient="${ingredient.code}"
            ${creatorSelectedSet.has(ingredient.code) ? "checked" : ""}
          >
          <span>${escapeHtml(localize(ingredient))}</span>
        </label>`
    )
    .join("");
  document.getElementById("customIngredientsSummary").textContent = creatorSelected.length
    ? t("creator.ingredientsSelected", { count: creatorSelected.length })
    : t("creator.ingredientsPlaceholder");
  applyCustomIngredientFilter();
  populateCustomClassificationSelects();
  renderCustomDishes();
  renderDishLookup();
}

function renderDishLookup() {
  const input = document.getElementById("dishLookupSearch");
  const results = document.getElementById("dishLookupResults");
  const summary = document.getElementById("dishLookupSummary");
  if (!input || !results || !summary) return;
  input.value = state.dishLookupQuery;
  const query = state.dishLookupQuery.trim().toLocaleLowerCase();
  summary.textContent = "";
  if (!query) {
    results.innerHTML = `<div class="empty-state">${escapeHtml(t("dishLookup.prompt"))}</div>`;
    return;
  }
  const matches = corpusData.entries.filter((row) =>
    `${row.source_text} ${row.target_text}`.toLocaleLowerCase().includes(query)
  );
  if (!matches.length) {
    results.innerHTML = `<div class="empty-state">${escapeHtml(t("dishLookup.noResults"))}</div>`;
    return;
  }
  const visible = matches.slice(0, 12);
  summary.textContent = t("dishLookup.count", {
    shown: visible.length,
    count: matches.length
  });
  results.innerHTML = visible
    .map((row) => {
      const tags = row.ingredient_tags
        .map(ingredientInfo)
        .filter(Boolean)
        .map(
          (ingredient) =>
            `<span class="ingredient-tag">${escapeHtml(localize(ingredient))}</span>`
        )
        .join("");
      return `
        <article class="dish-lookup-card">
          <div>
            <h3 lang="zh-Hant">${escapeHtml(row.source_text)}</h3>
            <p lang="en">${escapeHtml(row.target_text)}</p>
          </div>
          <div class="ingredient-tags">
            ${tags || `<span class="ingredient-tag is-empty">${escapeHtml(t("dishLookup.noTags"))}</span>`}
          </div>
          <button class="result-link" type="button" data-dish-open="${row.id}">${escapeHtml(t("ingredient.openExplorer"))}</button>
        </article>
      `;
    })
    .join("");
}

function populateCustomClassificationSelects() {
  const primarySelect = document.getElementById("customPrimaryCategory");
  const secondarySelect = document.getElementById("customSecondaryCategory");
  const previousPrimary = primarySelect.value;
  const previousSecondary = secondarySelect.value;
  const primaryCodes = CATEGORY_ORDER.filter(
    (code) => (corpusData.meta.category_counts[code] ?? 0) > 0
  );
  primarySelect.innerHTML = [
    `<option value="">${escapeHtml(t("creator.selectPrimary"))}</option>`,
    ...primaryCodes.map(
      (code) =>
        `<option value="${code}">${escapeHtml(categoryLabel(code))}</option>`
    )
  ].join("");
  if (primaryCodes.includes(previousPrimary)) {
    primarySelect.value = previousPrimary;
  }
  const updateSecondary = (preferredValue = previousSecondary) => {
    const primary = primarySelect.value;
    const secondaryCodes = SECONDARY_ORDER.filter(
      (code) =>
        (corpusData.meta.secondary_counts[code] ?? 0) > 0 &&
        findParentForSecondary(code) === primary
    );
    secondarySelect.innerHTML = [
      `<option value="">${escapeHtml(t("creator.selectSecondary"))}</option>`,
      ...secondaryCodes.map(
        (code) =>
          `<option value="${code}">${escapeHtml(secondaryLabel(code))}</option>`
      )
    ].join("");
    if (secondaryCodes.includes(preferredValue)) {
      secondarySelect.value = preferredValue;
    }
  };
  primarySelect.onchange = () => updateSecondary("");
  updateSecondary();
}

function renderExplorerCustomDishes() {
  const section = document.getElementById("explorerUserDishes");
  const list = document.getElementById("explorerUserDishList");
  if (!section || !list) return;
  const dishes = getCurrentUser() ? loadCustomDishes() : [];
  section.hidden = dishes.length === 0;
  list.className = "explorer-user-dish-list";
  list.innerHTML = dishes
    .slice()
    .reverse()
    .map(
      (dish) => `
        <article class="explorer-user-dish-card">
          <h3 lang="zh-Hant">${escapeHtml(dish.zh)}</h3>
          <p lang="en">${escapeHtml(dish.en)}</p>
          <div class="explorer-user-dish-meta">
            <span class="method-badge method-${escapeHtml(dish.category || "mixed")}">${escapeHtml(categoryLabel(dish.category || "mixed"))}</span>
            <span class="ingredient-tag">${escapeHtml(secondaryLabel(dish.secondary_category || "descriptive_rewrite"))}</span>
          </div>
          <p>${escapeHtml(t("creator.customBadge"))}</p>
        </article>
      `
    )
    .join("");
}

const LOCAL_USERS_KEY = "translating-chinese-table-users";
const LOCAL_SESSION_KEY = "translating-chinese-table-session";
const GUEST_DISHES_KEY = "translating-chinese-table-dishes:guest";
const HUMAN_CHECK_KEY = "translating-chinese-table-human-checks";
const FAVORITES_KEY = "translating-chinese-table-favorites";

function favoritesStorageKey() {
  return `${FAVORITES_KEY}:${getCurrentUser() ?? "guest"}`;
}

function loadFavorites() {
  try {
    const ids = JSON.parse(localStorage.getItem(favoritesStorageKey()) ?? "[]");
    return new Set(Array.isArray(ids) ? ids : []);
  } catch {
    return new Set();
  }
}

function saveFavorites(ids) {
  localStorage.setItem(favoritesStorageKey(), JSON.stringify([...ids]));
}

function toggleFavorite(id) {
  if (!getCurrentUser()) {
    openAuthDialog();
    return false;
  }
  const favorites = loadFavorites();
  if (favorites.has(id)) favorites.delete(id);
  else favorites.add(id);
  saveFavorites(favorites);
  renderTable();
  renderKwic(focusedRows());
  return true;
}

function humanCheckedOverrides() {
  try {
    const overrides = JSON.parse(localStorage.getItem(HUMAN_CHECK_KEY) ?? "{}");
    return overrides && typeof overrides === "object" ? overrides : {};
  } catch {
    return {};
  }
}

function setHumanChecked(id, checked) {
  const overrides = humanCheckedOverrides();
  overrides[id] = checked;
  localStorage.setItem(HUMAN_CHECK_KEY, JSON.stringify(overrides));
}

function getCurrentUser() {
  try {
    return localStorage.getItem(LOCAL_SESSION_KEY);
  } catch {
    return null;
  }
}

function localUsers() {
  try {
    const users = JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) ?? "{}");
    return users && typeof users === "object" ? users : {};
  } catch {
    return {};
  }
}

function saveLocalUsers(users) {
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
}

function dishesStorageKey(email = getCurrentUser()) {
  return `translating-chinese-table-dishes:${email ?? "guest"}`;
}

function migrateGuestDishes(email) {
  try {
    const guest = JSON.parse(localStorage.getItem(GUEST_DISHES_KEY) ?? "[]");
    if (!Array.isArray(guest) || !guest.length) return;
    const key = dishesStorageKey(email);
    const existing = JSON.parse(localStorage.getItem(key) ?? "[]");
    const merged = [...(Array.isArray(existing) ? existing : []), ...guest];
    localStorage.setItem(key, JSON.stringify(merged));
    localStorage.removeItem(GUEST_DISHES_KEY);
  } catch {
    // Guest migration is best-effort; the account can still be used.
  }
}

function bytesToBase64(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function base64ToBytes(value) {
  const binary = atob(value);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

async function derivePasswordHash(password, saltBase64) {
  const material = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: base64ToBytes(saltBase64),
      iterations: 120000,
      hash: "SHA-256"
    },
    material,
    256
  );
  return bytesToBase64(new Uint8Array(bits));
}

function validAccount(account) {
  return /^[^\s]{3,40}$/.test(account);
}

async function registerLocalAccount(email, password) {
  email = email.trim().toLowerCase();
  if (!validAccount(email)) return { error: "auth.invalidAccount" };
  if (password.length < 8) return { error: "auth.weakPassword" };
  const users = localUsers();
  if (users[email]) return { error: "auth.userExists" };
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const saltBase64 = bytesToBase64(salt);
  users[email] = {
    salt: saltBase64,
    hash: await derivePasswordHash(password, saltBase64),
    createdAt: new Date().toISOString()
  };
  saveLocalUsers(users);
  localStorage.setItem(LOCAL_SESSION_KEY, email);
  migrateGuestDishes(email);
  return { email };
}

async function loginLocalAccount(email, password) {
  email = email.trim().toLowerCase();
  if (!validAccount(email)) return { error: "auth.invalidCredentials" };
  const users = localUsers();
  const account = users[email];
  if (!account) return { error: "auth.invalidCredentials" };
  const hash = await derivePasswordHash(password, account.salt);
  if (hash !== account.hash) return { error: "auth.invalidCredentials" };
  localStorage.setItem(LOCAL_SESSION_KEY, email);
  migrateGuestDishes(email);
  return { email };
}

function logoutLocalAccount() {
  localStorage.removeItem(LOCAL_SESSION_KEY);
}

function updateAuthUi() {
  const user = getCurrentUser();
  const label = document.querySelector("#authOpen [data-i18n='auth.login']");
  if (label) label.textContent = user ? t("auth.accountButton") : t("auth.login");
  const form = document.getElementById("authForm");
  const account = document.getElementById("authAccount");
  if (!form || !account) return;
  form.hidden = Boolean(user);
  account.hidden = !user;
  if (user) {
    document.getElementById("authAccountText").textContent = t("auth.accepted", { email: user });
  }
}

function openAuthDialog() {
  document.getElementById("authModal").hidden = false;
  document.body.classList.add("modal-open");
  document.getElementById("authStatus").textContent = "";
  updateAuthUi();
  document.getElementById(
    getCurrentUser() ? "authLogoutButton" : "authEmail"
  ).focus();
}

function closeAuthDialog() {
  document.getElementById("authModal").hidden = true;
  document.body.classList.remove("modal-open");
}

function loadCustomDishes() {
  try {
    const saved = JSON.parse(localStorage.getItem(dishesStorageKey()) ?? "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function renderCustomDishes() {
  const list = document.getElementById("customDishList");
  if (!list) return;
  const dishes = loadCustomDishes();
  if (!dishes.length) {
    list.innerHTML = `<div class="custom-empty">${escapeHtml(t("creator.empty"))}</div>`;
    return;
  }
  list.innerHTML = dishes
    .slice()
    .reverse()
    .map((dish) => {
      const tags = dish.ingredients
        .map(ingredientInfo)
        .filter(Boolean)
        .map(
          (ingredient) =>
            `<span class="ingredient-tag">${escapeHtml(localize(ingredient))}</span>`
        )
        .join("");
      return `
        <article class="custom-dish-card">
          <h3 lang="zh-Hant">${escapeHtml(dish.zh)}</h3>
          <p lang="en">${escapeHtml(dish.en)}</p>
          <p>${escapeHtml(t("creator.customBadge"))}</p>
          <div class="ingredient-tags">${tags}</div>
        </article>
      `;
    })
    .join("");
}

function galleryImageFor(row) {
  if (galleryState.userImages.has(row.id)) {
    return galleryState.userImages.get(row.id);
  }
  if (galleryState.remoteImages.has(row.id)) {
    return galleryState.remoteImages.get(row.id);
  }
  if (row.image?.url?.startsWith("assets/")) {
    return {
      path: row.image.url,
      credit: row.image.credit,
      source: row.image.source,
      alt: {
        en: row.target_text,
        zh: row.source_text
      }
    };
  }
  return GALLERY_IMAGES.find((image) => image.source.test(row.source_text)) ?? null;
}

function galleryImageRank(row) {
  const image = galleryImageFor(row);
  if (!image) return 0;
  return /^https?:/.test(image.path) ? 1 : 2;
}

function stripHtml(value) {
  const container = document.createElement("div");
  container.innerHTML = value ?? "";
  return container.textContent?.trim() ?? "";
}

async function searchCommonsImage(row) {
  if (galleryState.remoteImages.has(row.id) || galleryState.searchAttempts.has(row.id)) {
    return galleryState.remoteImages.get(row.id) ?? null;
  }
  galleryState.searchAttempts.add(row.id);
  try {
    const params = new URLSearchParams({
      action: "query",
      generator: "search",
      gsrsearch: `${row.target_text} food`.slice(0, 280),
      gsrnamespace: "6",
      gsrlimit: "5",
      prop: "imageinfo",
      iiprop: "url|mime|extmetadata",
      iiurlwidth: "640",
      format: "json",
      origin: "*"
    });
    const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const payload = await response.json();
    const pages = Object.values(payload.query?.pages ?? {});
    const page = pages.find((item) => {
      const info = item.imageinfo?.[0];
      return info?.thumburl && String(info.mime ?? "").startsWith("image/");
    });
    if (!page) {
      galleryState.remoteImages.set(row.id, null);
      return null;
    }
    const info = page.imageinfo[0];
    const metadata = info.extmetadata ?? {};
    const artist = stripHtml(metadata.Artist?.value);
    const license = stripHtml(metadata.LicenseShortName?.value);
    const image = {
      path: info.thumburl,
      credit: [artist, license].filter(Boolean).join(" · ") || "Wikimedia Commons",
      source: info.descriptionurl,
      alt: { en: row.target_text, zh: row.source_text }
    };
    galleryState.remoteImages.set(row.id, image);
    updateGalleryCardImage(row, image);
    return image;
  } catch {
    galleryState.remoteImages.set(row.id, null);
    return null;
  }
}

function updateGalleryCardImage(row, image) {
  const card = document.querySelector(`[data-gallery-entry="${row.id}"]`);
  if (!card) return;
  const visual = card.querySelector(".gallery-visual");
  visual.innerHTML = `<img src="${image.path}" alt="${escapeHtml(localize(image.alt))}" loading="eager">`;
  const credit = card.querySelector(".gallery-card-meta > span:last-child");
  if (credit) credit.textContent = image.credit;
}

function searchVisibleGalleryImages() {
  const rows = galleryRows()
    .slice(
      (galleryState.page - 1) * galleryState.pageSize,
      galleryState.page * galleryState.pageSize
    )
    .filter(
      (row) =>
        !galleryImageFor(row) &&
        !galleryState.searchAttempts.has(row.id)
    );
  for (const row of rows) void searchCommonsImage(row);
}

function galleryRows() {
  const query = galleryState.query.trim().toLocaleLowerCase();
  const featured = FEATURED_GALLERY_ITEMS.map((item) => ({
    ...item,
    image: item.image
  }));
  const userItems = [...galleryState.userImages.values()]
    .map((image) => ({
      id: `USER-${image.rowId}`,
      rowId: image.rowId,
      sourceText: image.sourceText,
      targetText: image.targetText,
      category: image.category,
      image,
      userAdded: true
    }))
    .sort((a, b) => String(b.image.createdAt).localeCompare(String(a.image.createdAt)));
  return [...featured, ...userItems].filter(
    (item) =>
      !query ||
      `${item.sourceText} ${item.targetText}`.toLocaleLowerCase().includes(query)
  );
}

function renderGallery() {
  const rows = galleryRows();
  const pages = Math.max(1, Math.ceil(rows.length / galleryState.pageSize));
  galleryState.page = Math.min(Math.max(1, galleryState.page), pages);
  const start = (galleryState.page - 1) * galleryState.pageSize;
  const visible = rows.slice(start, start + galleryState.pageSize);
  document.getElementById("gallerySummary").textContent = t("gallery.summary", {
    shown: visible.length,
    count: rows.length
  });
  const grid = document.getElementById("galleryGrid");
  grid.innerHTML = visible.length
    ? visible
        .map((item, index) => {
          const image = item.image;
          const visual = `<div class="gallery-placeholder method-${item.category}" aria-hidden="true"><span>${escapeHtml(item.sourceText.slice(0, 1))}</span><small>${escapeHtml(t("gallery.noImage"))}</small></div><img src="${image.path}" alt="${escapeHtml(localize(image.alt))}" loading="${index < 12 ? "eager" : "lazy"}">`;
          return `
            <button class="gallery-card" type="button" data-gallery-entry="${item.rowId ?? ""}"
              data-gallery-method="${item.category}" data-gallery-initial="${escapeHtml(item.sourceText.slice(0, 1))}">
              <div class="gallery-visual">${visual}</div>
              <div class="gallery-card-copy">
                <h3 lang="zh-Hant">${escapeHtml(item.sourceText)}</h3>
                <p lang="en">${escapeHtml(item.targetText)}</p>
                <div class="gallery-card-meta">
                  <span class="method-badge method-${item.category}">${escapeHtml(categoryLabel(item.category))}</span>
                  <span>${escapeHtml(image.credit)}</span>
                </div>
              </div>
            </button>
          `;
        })
        .join("")
    : `<div class="empty-state">${escapeHtml(t("gallery.noResults"))}</div>`;
  document.getElementById("galleryPageInfo").textContent = t("gallery.page", {
    page: galleryState.page,
    pages
  });
  document.getElementById("galleryPrevious").disabled = galleryState.page <= 1;
  document.getElementById("galleryNext").disabled = galleryState.page >= pages;
}

function populateGalleryDishSelect() {
  const select = document.getElementById("galleryDishSelect");
  if (!select || select.options.length) return;
  select.innerHTML = corpusData.entries
    .slice()
    .sort((a, b) =>
      a.source_text.localeCompare(
        b.source_text,
        state.lang === "zh-Hans" ? "zh-Hans" : state.lang === "zh-Hant" ? "zh-Hant" : "en"
      )
    )
    .map(
      (row) =>
        `<option value="${row.id}">${escapeHtml(row.source_text)} · ${escapeHtml(row.target_text)}</option>`
    )
    .join("");
}

function setGalleryUploadOpen(open) {
  const panel = document.getElementById("galleryUploadPanel");
  panel.hidden = !open;
  if (open) {
    populateGalleryDishSelect();
    document.getElementById("galleryUploadStatus").textContent = "";
    document.getElementById("galleryDishSelect").focus();
  }
}

function openGalleryUpload() {
  if (!getCurrentUser()) {
    pendingGalleryUpload = true;
    openAuthDialog();
    return;
  }
  setGalleryUploadOpen(true);
}

function openGallery() {
  if (!corpusData) return;
  galleryState.query = "";
  galleryState.page = 1;
  document.getElementById("gallerySearch").value = "";
  galleryState.remoteImages.clear();
  galleryState.searchAttempts.clear();
  document.getElementById("galleryModal").hidden = false;
  document.body.classList.add("modal-open");
  renderGallery();
  document.getElementById("galleryClose").focus();
}

function closeGallery() {
  document.getElementById("galleryModal").hidden = true;
  document.body.classList.remove("modal-open");
}

function openEntryInExplorer(id) {
  const row = corpusData.entries.find((entry) => entry.id === id);
  if (!row) return;
  state.route = "explorer";
  state.q = row.source_text;
  state.category = "all";
  state.secondary = "all";
  state.checked = "all";
  state.selected = `id:${id}`;
  state.tablePage = 1;
  closeGallery();
  writeUrl();
  render();
  window.scrollTo({ top: 0, behavior: "auto" });
}

function selectTerm(term) {
  state.q = term;
  state.selected = term;
  syncFiltersToQuery(term);
  state.tablePage = 1;
  writeUrl();
  renderExplorer();
}

function selectEntry(id) {
  state.selected = `id:${id}`;
  state.tablePage = 1;
  writeUrl();
  renderExplorer();
}

function filteredCsv(rows) {
  const header = ["id", "source_text", "target_text", "category", "category_label", "secondary_category", "secondary_label", "human_checked", "cuisine", "source_record", "source_url", "retrieved_at"];
  const lines = rows.map((row) =>
    [
      row.id,
      row.source_text,
      row.target_text,
      row.category,
      localize(row.category_label),
      row.secondary_category,
      localize(row.secondary_label),
      row.human_checked ? "yes" : "no",
      row.cuisine ?? "",
      row.source_record,
      row.source_url,
      row.retrieved_at
    ]
      .map((value) => `"${String(value ?? "").replaceAll('"', '""')}"`)
      .join(",")
  );
  return `\uFEFF${header.join(",")}\n${lines.join("\n")}`;
}

function renderReport() {
  const baseContent =
    REPORT_CONTENT[state.report][state.lang === "en" ? "en" : "zh"];
  const content =
    state.lang === "zh-Hans"
      ? {
          ...baseContent,
          title: simplifyChinese(baseContent.title),
          sections: baseContent.sections.map(([heading, body]) => [
            simplifyChinese(heading),
            simplifyChinese(body)
          ])
        }
      : baseContent;
  const total = corpusData.meta.sample_rows;
  const counts = corpusData.meta.category_counts;
  const replacements = {
    "%LITERAL%": counts.literal ?? 0,
    "%SEMANTIC%": counts.semantic ?? 0,
    "%TRANSLITERATION%": counts.transliteration ?? 0,
    "%MIXED%": counts.mixed ?? 0,
    "%TOTAL%": total,
    "%EXACT_LITERAL%": corpusData.meta.secondary_counts.exact_literal ?? 0,
    "%MAIN_LITERAL%": corpusData.meta.secondary_counts.main_literal ?? 0,
    "%DESCRIPTIVE%": corpusData.meta.secondary_counts.descriptive_rewrite ?? 0,
    "%CULTURAL%": corpusData.meta.secondary_counts.cultural_adaptation ?? 0,
    "%TRANSLIT_MIXED%": corpusData.meta.secondary_counts.translit_plus_semantic ?? 0,
    "%LITERAL_EXPLANATION%": corpusData.meta.secondary_counts.literal_plus_explanation ?? 0
  };
  const sections = content.sections
    .map(([heading, body], index) => {
      let contentHtml = body;
      for (const [key, value] of Object.entries(replacements)) {
        contentHtml = contentHtml.replaceAll(key, value);
      }
      const stats =
        ["Analysis", "分析"].includes(heading)
          ? `<div class="report-stats">
              <div><strong>${counts.literal ?? 0}</strong><span>${escapeHtml(t("report.countLiteral"))}</span></div>
              <div><strong>${counts.semantic ?? 0}</strong><span>${escapeHtml(t("report.countSemantic"))}</span></div>
              <div><strong>${counts.mixed ?? 0}</strong><span>${escapeHtml(t("report.countMixed"))}</span></div>
            </div>`
          : "";
      return `<section><h2>${escapeHtml(heading)}</h2>${stats}<p>${contentHtml}</p></section>`;
    })
    .join("");
  document.getElementById("reportPaper").innerHTML = `
    <p class="report-kicker">${escapeHtml(t("report.choiceEyebrow"))} · ${escapeHtml(t("report.paperLabel"))}</p>
    ${sections}
  `;
  document.querySelectorAll("[data-report-choice]").forEach((button) => {
    const active = button.dataset.reportChoice === state.report;
    button.classList.toggle("is-selected", active);
    button.setAttribute("aria-checked", String(active));
  });
}

function codebookExampleRows(level, code) {
  return corpusData.entries.filter((row) =>
    level === "primary"
      ? row.category === code
      : row.secondary_category === code
  );
}

function codebookExamplePreview(level, code) {
  const rows = codebookExampleRows(level, code);
  if (!rows.length) return `<span>${escapeHtml(t("common.noResults"))}</span>`;
  const example = rows[0];
  return `
    <button
      class="example-preview"
      type="button"
      data-example-level="${level}"
      data-example-code="${code}"
    >
      <span class="example-preview-name">
        <span>${escapeHtml(example.source_text)} → ${escapeHtml(example.target_text)}</span>
      </span>
      <span class="example-preview-action">
        ${escapeHtml(t("codebook.viewAll", { count: rows.length }))}
      </span>
  `;
}

function openCodebookExamples(level, code) {
  const rows = codebookExampleRows(level, code);
  const label =
    level === "primary" ? categoryLabel(code) : secondaryLabel(code);
  document.getElementById("codebookExamplesSubtitle").textContent = t(
    "codebook.examplesSubtitle",
    { strategy: label, count: rows.length }
  );
  document.getElementById("codebookExampleList").innerHTML = rows
    .map(
      (row, index) => `
        <article class="codebook-example-row">
          <span class="codebook-example-index">${String(index + 1).padStart(2, "0")}</span>
          <span class="codebook-example-pair">
            <strong lang="zh-Hant">${escapeHtml(row.source_text)}</strong>
            <span lang="en">${escapeHtml(row.target_text)}</span>
          </span>
          <span class="example-secondary">${escapeHtml(secondaryLabel(row.secondary_category))}</span>
        </article>
      `
    )
    .join("");
  document.getElementById("codebookExampleModal").hidden = false;
  document.body.classList.add("modal-open");
  document.getElementById("codebookExamplesClose").focus();
}

function closeCodebookExamples() {
  document.getElementById("codebookExampleModal").hidden = true;
  document.body.classList.remove("modal-open");
}

function renderCodebook() {
  const primary = document.getElementById("primaryCodebook");
  const secondary = document.getElementById("secondaryCodebook");
  primary.innerHTML = CATEGORY_ORDER.filter(
    (code) => (corpusData.meta.category_counts[code] ?? 0) > 0
  ).map((code) => {
    const strategy = corpusData.strategies[code];
    const entry = PRIMARY_CODEBOOK[code];
    const count = corpusData.meta.category_counts[code] ?? 0;
    return `
      <article class="codebook-card">
        <div class="codebook-card-head">
          <h3>${escapeHtml(localize(strategy))}</h3>
          <span class="codebook-count">${escapeHtml(t("codebook.count", { count }))}</span>
        </div>
        <dl>
          <dt>${escapeHtml(t("codebook.definition"))}</dt>
          <dd>${escapeHtml(localize(entry.definition))}</dd>
          <dt>${escapeHtml(t("codebook.theory"))}</dt>
          <dd>${escapeHtml(localize(entry.theory))}</dd>
          <dt>${escapeHtml(t("codebook.rule"))}</dt>
          <dd>${escapeHtml(localize(entry.rule))}</dd>
          <dt>${escapeHtml(t("codebook.example"))}</dt>
          <dd>${codebookExamplePreview("primary", code)}</dd>
        </dl>
      </article>
    `;
  }).join("");
  secondary.innerHTML = CATEGORY_ORDER.map((parent) => {
    const codes = SECONDARY_ORDER.filter(
      (code) =>
        (corpusData.meta.secondary_counts[code] ?? 0) > 0 &&
        findParentForSecondary(code) === parent
    );
    if (!codes.length) return "";
    const total = codes.reduce(
      (sum, code) => sum + (corpusData.meta.secondary_counts[code] ?? 0),
      0
    );
    return `
      <section class="secondary-group">
        <header class="secondary-group-heading">
          <span class="method-badge method-${parent}">${escapeHtml(categoryLabel(parent))}</span>
          <h3>${escapeHtml(t("codebook.secondaryUnder", { strategy: categoryLabel(parent) }))}</h3>
          <span>${escapeHtml(t("codebook.count", { count: total }))}</span>
        </header>
        <div class="secondary-group-list">
          ${codes
            .map((code) => {
              const strategy = corpusData.secondary_strategies[code];
              const entry = SECONDARY_CODEBOOK[code];
              const count = corpusData.meta.secondary_counts[code] ?? 0;
              return `
                <article class="secondary-item">
                  <div>
                    <h3>${escapeHtml(localize(strategy))}</h3>
                    <span class="parent-label">${escapeHtml(t("codebook.underPrimary", { strategy: categoryLabel(parent) }))} · ${escapeHtml(t("codebook.count", { count }))}</span>
                  </div>
                  <dl>
                    <dt>${escapeHtml(t("codebook.definition"))}</dt>
                    <dd>${escapeHtml(localize(entry.definition))}</dd>
                    <dt>${escapeHtml(t("codebook.theory"))}</dt>
                    <dd>${escapeHtml(localize(entry.theory))}</dd>
                    <dt>${escapeHtml(t("codebook.rule"))}</dt>
                    <dd>${escapeHtml(localize(entry.rule))}</dd>
                    <dt>${escapeHtml(t("codebook.example"))}</dt>
                    <dd>${codebookExamplePreview("secondary", code)}</dd>
                  </dl>
                </article>
              `;
            })
            .join("")}
        </div>
      </section>
    `;
  }).join("");
}

function findParentForSecondary(code) {
  if (["exact_literal", "main_literal"].includes(code)) return "literal";
  if (["descriptive_rewrite", "cultural_adaptation"].includes(code)) return "semantic";
  if (code === "transliteration_only") return "transliteration";
  return "mixed";
}

function syncFiltersToQuery(query) {
  const term = query.trim().toLocaleLowerCase();
  if (!term) {
    state.category = "all";
    state.secondary = "all";
    state.checked = "all";
    return;
  }
  const matches = corpusData.entries.filter((row) =>
    `${row.source_text} ${row.target_text}`.toLocaleLowerCase().includes(term)
  );
  const categories = [...new Set(matches.map((row) => row.category))];
  const secondary = [...new Set(matches.map((row) => row.secondary_category))];
  const checked = [...new Set(matches.map((row) => Boolean(row.human_checked)))];
  state.category = categories.length === 1 ? categories[0] : "all";
  state.secondary = secondary.length === 1 ? secondary[0] : "all";
  state.checked =
    checked.length === 1 ? (checked[0] ? "yes" : "no") : "all";
}

function initializeEvents() {
  document.querySelectorAll("[data-route-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      setRoute(link.dataset.routeLink);
    });
  });

  document.getElementById("mobileMenuButton").addEventListener("click", () => {
    const nav = document.getElementById("siteNav");
    const open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    document.getElementById("mobileMenuButton").setAttribute("aria-expanded", String(open));
  });

  document.getElementById("languageToggle").addEventListener("click", () => {
    const menu = document.getElementById("languageMenu");
    menu.hidden = !menu.hidden;
    document
      .getElementById("languageToggle")
      .setAttribute("aria-expanded", String(!menu.hidden));
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => {
      state.lang = button.dataset.language;
      document.getElementById("languageMenu").hidden = true;
      document.getElementById("languageToggle").setAttribute("aria-expanded", "false");
      writeUrl();
      render();
    });
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".language-picker")) {
      document.getElementById("languageMenu").hidden = true;
      document.getElementById("languageToggle").setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      document.getElementById("languageMenu").hidden = true;
      document.getElementById("languageToggle").setAttribute("aria-expanded", "false");
    }
  });

  document.getElementById("authOpen").addEventListener("click", openAuthDialog);
  document.getElementById("authClose").addEventListener("click", closeAuthDialog);
  document.getElementById("authModal").addEventListener("click", (event) => {
    if (event.target === event.currentTarget) closeAuthDialog();
  });
  document.getElementById("authForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    document.getElementById("authLoginButton").click();
  });
  document.getElementById("authLoginButton").addEventListener("click", async () => {
    const email = document.getElementById("authEmail").value;
    const password = document.getElementById("authPassword").value;
    const confirmation = document.getElementById("authPasswordConfirm").value;
    const status = document.getElementById("authStatus");
    if (password !== confirmation) {
      status.textContent = t("auth.passwordMismatch");
      return;
    }
    const result = await loginLocalAccount(email, password);
    if (result.error) {
      status.textContent = t(result.error);
      return;
    }
    document.getElementById("authPassword").value = "";
    document.getElementById("authPasswordConfirm").value = "";
    document.getElementById("authStatus").textContent = "";
    await loadUserImages();
    updateAuthUi();
    if (state.route === "ingredient-lab") renderIngredientLab();
    if (state.route === "explorer") renderExplorer();
    if (pendingGalleryUpload) {
      pendingGalleryUpload = false;
      closeAuthDialog();
      setGalleryUploadOpen(true);
    }
  });
  document.getElementById("authRegisterButton").addEventListener("click", async () => {
    const email = document.getElementById("authEmail").value;
    const password = document.getElementById("authPassword").value;
    const confirmation = document.getElementById("authPasswordConfirm").value;
    const status = document.getElementById("authStatus");
    if (password !== confirmation) {
      status.textContent = t("auth.passwordMismatch");
      return;
    }
    const result = await registerLocalAccount(email, password);
    if (result.error) {
      status.textContent = t(result.error);
      return;
    }
    document.getElementById("authPassword").value = "";
    document.getElementById("authPasswordConfirm").value = "";
    await loadUserImages();
    updateAuthUi();
    document.getElementById("authStatus").textContent = t("auth.registered", {
      email: result.email
    });
    if (state.route === "ingredient-lab") renderIngredientLab();
    if (state.route === "explorer") renderExplorer();
    if (pendingGalleryUpload) {
      pendingGalleryUpload = false;
      closeAuthDialog();
      setGalleryUploadOpen(true);
    }
  });
  document.getElementById("authLogoutButton").addEventListener("click", () => {
    logoutLocalAccount();
    galleryState.userImages.clear();
    updateAuthUi();
    document.getElementById("authStatus").textContent = t("auth.loggedOut");
    if (state.route === "ingredient-lab") renderIngredientLab();
    if (state.route === "explorer") renderExplorer();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !document.getElementById("authModal").hidden) {
      closeAuthDialog();
    }
  });

  document.getElementById("globalSearch").addEventListener("input", (event) => {
    clearTimeout(searchTimer);
    const value = event.target.value;
    searchTimer = setTimeout(() => {
      state.q = value.trim();
      state.selected = "";
      syncFiltersToQuery(state.q);
      state.tablePage = 1;
      writeUrl();
      renderExplorer();
    }, 160);
  });

  document.getElementById("categoryFilter").addEventListener("change", (event) => {
    state.category = event.target.value;
    if (state.category !== "all") state.secondary = "all";
    state.selected = "";
    state.tablePage = 1;
    writeUrl();
    renderExplorer();
  });

  document.getElementById("secondaryFilter").addEventListener("change", (event) => {
    state.secondary = event.target.value;
    state.selected = "";
    state.tablePage = 1;
    writeUrl();
    renderExplorer();
  });

  document.getElementById("checkedFilter").addEventListener("change", (event) => {
    state.checked = event.target.value;
    state.selected = "";
    state.tablePage = 1;
    writeUrl();
    renderExplorer();
  });

  document.getElementById("resetFilters").addEventListener("click", () => {
    state.q = "";
    state.category = "all";
    state.secondary = "all";
    state.checked = "all";
    state.selected = "";
    state.tablePage = 1;
    writeUrl();
    renderExplorer();
  });

  document.getElementById("treemapBack").addEventListener("click", () => {
    state.q = "";
    state.category = "all";
    state.secondary = "all";
    state.checked = "all";
    state.selected = "";
    state.tablePage = 1;
    writeUrl();
    renderExplorer();
  });

  document.getElementById("clearSelection").addEventListener("click", () => {
    if (!state.selected.startsWith("id:") && state.q === state.selected) {
      state.q = "";
    }
    state.selected = "";
    state.tablePage = 1;
    writeUrl();
    renderExplorer();
  });
  document.getElementById("networkViewAll").addEventListener("click", openNetworkRecords);
  document.getElementById("networkRecordsClose").addEventListener("click", closeNetworkRecords);
  document.getElementById("networkRecordsModal").addEventListener("click", (event) => {
    if (event.target === event.currentTarget) closeNetworkRecords();
  });
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      !document.getElementById("networkRecordsModal").hidden
    ) {
      closeNetworkRecords();
    }
  });

  document.getElementById("topLinksSelect").addEventListener("change", (event) => {
    state.top = Number(event.target.value);
    writeUrl();
    renderExplorer();
  });

  document.getElementById("showLabelsCheckbox").addEventListener("change", (event) => {
    state.showLabels = event.target.checked;
    writeUrl();
    renderExplorer();
  });

  document.getElementById("networkSvg").addEventListener("click", (event) => {
    const node = event.target.closest("[data-term]");
    if (node) selectTerm(node.dataset.term);
  });
  document.getElementById("networkSvg").addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const node = event.target.closest("[data-term]");
    if (node) {
      event.preventDefault();
      selectTerm(node.dataset.term);
    }
  });

  document.getElementById("treemapSvg").addEventListener("click", (event) => {
    const cell = event.target.closest("[data-secondary]");
    if (cell) {
      state.category = cell.dataset.primary;
      state.secondary = cell.dataset.secondary;
      state.selected = "";
      state.tablePage = 1;
      writeUrl();
      renderExplorer();
    }
  });
  document.getElementById("treemapSvg").addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const cell = event.target.closest("[data-secondary]");
    if (cell) {
      event.preventDefault();
      state.category = cell.dataset.primary;
      state.secondary = cell.dataset.secondary;
      state.selected = "";
      state.tablePage = 1;
      writeUrl();
      renderExplorer();
    }
  });

  document.getElementById("kwicList").addEventListener("click", (event) => {
    const favorite = event.target.closest("[data-favorite-id]");
    if (favorite) {
      toggleFavorite(favorite.dataset.favoriteId);
      return;
    }
    const row = event.target.closest("[data-entry-id]");
    if (row) selectEntry(row.dataset.entryId);
  });

  document.getElementById("kwicTerm").addEventListener("click", () => {
    const menu = document.getElementById("kwicKeywordMenu");
    setKeywordMenuOpen(menu.hidden);
  });
  document.getElementById("kwicKeywordMenu").addEventListener("click", (event) => {
    const languageButton = event.target.closest("[data-keyword-language]");
    if (languageButton) {
      kwicKeywordLanguage = languageButton.dataset.keywordLanguage;
      renderKeywordMenu();
      return;
    }
    const option = event.target.closest("[data-keyword]");
    if (!option) return;
    setKeywordMenuOpen(false);
    selectTerm(option.dataset.keyword);
  });
  document.getElementById("keywordReset").addEventListener("click", () => {
    setKeywordMenuOpen(false);
    state.q = "";
    state.selected = "";
    state.tablePage = 1;
    writeUrl();
    renderExplorer();
  });
  document.getElementById("keywordCustomForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const value = document.getElementById("keywordCustomInput").value.trim();
    if (!value) return;
    document.getElementById("keywordCustomInput").value = "";
    setKeywordMenuOpen(false);
    selectTerm(value);
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".kwic-term-wrap")) setKeywordMenuOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setKeywordMenuOpen(false);
  });

  document.getElementById("corpusTableBody").addEventListener("click", (event) => {
    if (event.target.closest("select, input, button, label")) return;
    const row = event.target.closest("[data-entry-id]");
    if (row) selectEntry(row.dataset.entryId);
  });
  document.getElementById("corpusTableBody").addEventListener("click", (event) => {
    const favorite = event.target.closest("[data-favorite-id]");
    if (!favorite) return;
    toggleFavorite(favorite.dataset.favoriteId);
  });
  document.getElementById("firstPage").addEventListener("click", () => {
    state.tablePage = 1;
    writeUrl();
    renderTable();
  });
  document.getElementById("prevPage").addEventListener("click", () => {
    state.tablePage = Math.max(1, state.tablePage - 1);
    writeUrl();
    renderTable();
  });
  document.getElementById("nextPage").addEventListener("click", () => {
    state.tablePage += 1;
    writeUrl();
    renderTable();
  });
  document.getElementById("lastPage").addEventListener("click", () => {
    const pages = Math.max(1, Math.ceil(currentTableRows().length / PAGE_SIZE));
    state.tablePage = pages;
    writeUrl();
    renderTable();
  });

  document.getElementById("tableSearch").addEventListener("input", (event) => {
    state.tableQuery = event.target.value;
    state.tablePage = 1;
    writeUrl();
    renderTable();
  });

  document.querySelectorAll("[data-table-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      state.tableMode = button.dataset.tableMode;
      state.tablePage = 1;
      writeUrl();
      renderTable();
    });
  });
  document.getElementById("tableSortSelect").addEventListener("change", (event) => {
    state.sort = event.target.value;
    state.tablePage = 1;
    writeUrl();
    renderTable();
  });

  document.getElementById("ingredientGrid").addEventListener("click", (event) => {
    const chip = event.target.closest("[data-ingredient]");
    if (chip) toggleIngredient(chip.dataset.ingredient);
  });

  document.getElementById("customIngredientForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const input = document.getElementById("customIngredientInput");
    if (addCustomIngredient(input.value)) {
      input.value = "";
      writeUrl();
      renderIngredientLab();
    }
  });

  document.getElementById("ingredientSearch").addEventListener("input", (event) => {
    state.ingredientQuery = event.target.value;
    state.ingredientPage = 1;
    writeUrl();
    renderIngredientLab();
  });

  document.getElementById("ingredientMatchMode").addEventListener("change", (event) => {
    state.ingredientMode = event.target.value;
    state.ingredientPage = 1;
    writeUrl();
    renderIngredientLab();
  });

  document.getElementById("ingredientResults").addEventListener("click", (event) => {
    const button = event.target.closest("[data-open-entry]");
    if (button) openEntryInExplorer(button.dataset.openEntry);
  });
  document.getElementById("dishLookupSearch").addEventListener("input", (event) => {
    state.dishLookupQuery = event.target.value;
    writeUrl();
    renderDishLookup();
  });
  document.getElementById("dishLookupResults").addEventListener("click", (event) => {
    const button = event.target.closest("[data-dish-open]");
    if (button) openEntryInExplorer(button.dataset.dishOpen);
  });

  document.getElementById("ingredientFirst").addEventListener("click", () => {
    state.ingredientPage = 1;
    writeUrl();
    renderIngredientLab();
  });
  document.getElementById("ingredientPrevious").addEventListener("click", () => {
    state.ingredientPage = Math.max(1, state.ingredientPage - 1);
    writeUrl();
    renderIngredientLab();
  });
  document.getElementById("ingredientNext").addEventListener("click", () => {
    state.ingredientPage += 1;
    writeUrl();
    renderIngredientLab();
  });
  document.getElementById("ingredientLast").addEventListener("click", () => {
    const pages = Math.max(
      1,
      Math.ceil(ingredientSuggestions().length / INGREDIENT_PAGE_SIZE)
    );
    state.ingredientPage = pages;
    writeUrl();
    renderIngredientLab();
  });
  const customIngredientsTrigger = document.getElementById("customIngredientsTrigger");
  const customIngredientsMenu = document.getElementById("customIngredientsMenu");
  const setCustomIngredientsMenuOpen = (open) => {
    customIngredientsMenu.hidden = !open;
    customIngredientsTrigger.setAttribute("aria-expanded", String(open));
    if (open) {
      requestAnimationFrame(() => {
        document.getElementById("customIngredientDropdownSearch").focus();
      });
    }
  };
  customIngredientsTrigger.addEventListener("click", () => {
    setCustomIngredientsMenuOpen(customIngredientsMenu.hidden);
  });
  document.getElementById("customDishIngredients").addEventListener("change", (event) => {
    const checkbox = event.target.closest("[data-custom-ingredient]");
    if (!checkbox) return;
    const code = checkbox.dataset.customIngredient;
    state.creatorIngredients = checkbox.checked
      ? [...new Set([...state.creatorIngredients, code])]
      : state.creatorIngredients.filter((ingredient) => ingredient !== code);
    writeUrl();
    renderIngredientLab();
  });
  document.getElementById("creatorSelection").addEventListener("click", (event) => {
    const chip = event.target.closest("[data-remove-creator-ingredient]");
    if (!chip) return;
    state.creatorIngredients = state.creatorIngredients.filter(
      (code) => code !== chip.dataset.removeCreatorIngredient
    );
    writeUrl();
    renderIngredientLab();
  });
  document.getElementById("clearCreatorIngredients").addEventListener("click", () => {
    state.creatorIngredients = [];
    writeUrl();
    renderIngredientLab();
  });
  document
    .getElementById("customIngredientDropdownSearch")
    .addEventListener("input", applyCustomIngredientFilter);
  document.addEventListener("click", (event) => {
    if (!event.target.closest("#customIngredientPicker")) {
      setCustomIngredientsMenuOpen(false);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setCustomIngredientsMenuOpen(false);
  });

  document.getElementById("customDishForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const status = document.getElementById("customStatus");
    if (!getCurrentUser()) {
      status.textContent = t("creator.loginRequired");
      openAuthDialog();
      return;
    }
    if (!state.creatorIngredients.length) {
      status.textContent = t("creator.needsIngredients");
      return;
    }
    const zh = document.getElementById("customChineseName").value.trim();
    const en = document.getElementById("customEnglishName").value.trim();
    if (!zh || !en) {
      status.textContent = t("creator.needsNames");
      return;
    }
    const category = document.getElementById("customPrimaryCategory").value;
    const secondary = document.getElementById("customSecondaryCategory").value;
    if (!category || !secondary) {
      status.textContent = t("creator.needsStrategies");
      return;
    }
    const dish = {
      id: globalThis.crypto?.randomUUID?.() ?? `custom-${Date.now()}`,
      zh,
      en,
      ingredients: [...state.creatorIngredients],
      category,
      secondary_category: secondary,
      human_checked: false,
      custom: true,
      createdAt: new Date().toISOString()
    };
    try {
      const dishes = loadCustomDishes();
      dishes.push(dish);
      localStorage.setItem(dishesStorageKey(), JSON.stringify(dishes));
      status.textContent = t("creator.saved");
      renderCustomDishes();
      state.route = "explorer";
      writeUrl();
      render();
      document.querySelector(".data-section").scrollIntoView({ behavior: "smooth" });
    } catch {
      status.textContent = t("creator.storageError");
    }
  });

  document.querySelectorAll("[data-gallery-open]").forEach((element) => {
    element.addEventListener("click", openGallery);
    element.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openGallery();
      }
    });
  });
  document.getElementById("galleryClose").addEventListener("click", closeGallery);
  document.getElementById("galleryModal").addEventListener("click", (event) => {
    if (event.target === event.currentTarget) closeGallery();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !document.getElementById("galleryModal").hidden) {
      closeGallery();
    }
  });
  document.getElementById("gallerySearch").addEventListener("input", (event) => {
    galleryState.query = event.target.value;
    galleryState.page = 1;
    renderGallery();
  });
  document.getElementById("galleryAddImage").addEventListener("click", openGalleryUpload);
  document.getElementById("galleryUploadClose").addEventListener("click", () => {
    setGalleryUploadOpen(false);
  });
  document.getElementById("galleryUploadForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = document.getElementById("galleryUploadStatus");
    const user = getCurrentUser();
    if (!user) {
      status.textContent = t("gallery.loginRequired");
      return;
    }
    const file = document.getElementById("galleryImageFile").files[0];
    if (!file) {
      status.textContent = t("gallery.imageInvalid");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      status.textContent = t("gallery.imageTooLarge");
      return;
    }
    const rowId = document.getElementById("galleryDishSelect").value;
    const row = corpusData.entries.find((entry) => entry.id === rowId);
    if (!row) return;
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
    const image = {
      path: dataUrl,
      credit: document.getElementById("galleryCreditInput").value.trim(),
      source: document.getElementById("gallerySourceInput").value.trim(),
      alt: { en: row.target_text, zh: row.source_text },
      userAdded: true,
      rowId: row.id,
      sourceText: row.source_text,
      targetText: row.target_text,
      category: row.category,
      createdAt: new Date().toISOString()
    };
    try {
      await saveUserImage({
        key: `${user}:${row.id}`,
        userId: user,
        rowId: row.id,
        sourceText: row.source_text,
        targetText: row.target_text,
        credit: image.credit,
        source: image.source,
        dataUrl: image.path,
        createdAt: new Date().toISOString()
      });
      galleryState.userImages.set(row.id, image);
      document.getElementById("galleryImageFile").value = "";
      document.getElementById("galleryUploadStatus").textContent = t("gallery.imageSaved");
      galleryState.page = 1;
      renderGallery();
    } catch {
      status.textContent = t("gallery.imageInvalid");
    }
  });
  document.getElementById("galleryPrevious").addEventListener("click", () => {
    galleryState.page -= 1;
    renderGallery();
  });
  document.getElementById("galleryNext").addEventListener("click", () => {
    galleryState.page += 1;
    renderGallery();
  });
  document.getElementById("galleryGrid").addEventListener("click", (event) => {
    const card = event.target.closest("[data-gallery-entry]");
    if (card?.dataset.galleryEntry) openEntryInExplorer(card.dataset.galleryEntry);
  });
  document.getElementById("galleryGrid").addEventListener(
    "error",
    (event) => {
      if (!(event.target instanceof HTMLImageElement)) return;
      const card = event.target.closest(".gallery-card");
      const visual = event.target.closest(".gallery-visual");
      if (!card || !visual) return;
      visual.innerHTML = `
        <div class="gallery-placeholder method-${card.dataset.galleryMethod}" aria-hidden="true">
          <span>${escapeHtml(card.dataset.galleryInitial)}</span>
          <small>${escapeHtml(t("gallery.noImage"))}</small>
        </div>
      `;
    },
    true
  );

  document.querySelectorAll("[data-report-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      state.report = button.dataset.reportChoice;
      writeUrl();
      renderReport();
    });
  });

  document.querySelector(".codebook-page").addEventListener("click", (event) => {
    const preview = event.target.closest("[data-example-level][data-example-code]");
    if (!preview) return;
    openCodebookExamples(preview.dataset.exampleLevel, preview.dataset.exampleCode);
  });
  document.getElementById("codebookExamplesClose").addEventListener("click", closeCodebookExamples);
  document.getElementById("codebookExampleModal").addEventListener("click", (event) => {
    if (event.target === event.currentTarget) closeCodebookExamples();
  });
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      !document.getElementById("codebookExampleModal").hidden
    ) {
      closeCodebookExamples();
    }
  });

  window.addEventListener("hashchange", () => {
    parseLocation();
    render();
  });

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    if (state.route !== "explorer" || !corpusData) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const rows = focusedRows();
      renderNetwork(rows);
      renderTreemap(rows);
    }, 140);
  });
}

async function loadCorpus() {
  const response = await fetch(DATA_URL);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  corpusData = await response.json();
  const overrides = humanCheckedOverrides();
  for (const row of corpusData.entries) {
    if (Object.hasOwn(overrides, row.id)) row.human_checked = Boolean(overrides[row.id]);
  }
  corpusData.meta.human_checked_rows = corpusData.entries.filter(
    (row) => row.human_checked
  ).length;
  await loadUserImages();
  updateHomeStats();
  populateFilters();
  render();
}

async function init() {
  initializeEvents();
  parseLocation();
  applyTranslations();
  render();
  try {
    await loadCorpus();
  } catch (error) {
    document.getElementById("mainContent").innerHTML = `<section class="section"><h1>${escapeHtml(t("loadError"))}</h1><p>${escapeHtml(error.message)}</p></section>`;
  }
}

init();
