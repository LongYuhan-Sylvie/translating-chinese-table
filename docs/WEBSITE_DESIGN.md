# Translating the Chinese Table

## Product structure

This is a six-route static single-page application. Hash routes keep the site
compatible with GitHub Pages without server rewrite rules.

| Route | Page | Main purpose |
|---|---|---|
| `#home` | Home | Introduce the topic, dataset, images, scale and research questions |
| `#explorer` | Explorer | Search, filters, three linked visualizations and the data table |
| `#ingredient-lab` | Ingredient lab | Reverse-search dishes by ingredient and create a bilingual dish idea |
| `#report` | Learning report | Eight required sections with three selectable research angles |
| `#codebook` | Codebook | Primary and secondary translation-strategy definitions, theory and cases |
| `#ai-use` | AI use | Tools, process, hand checks, errors and image/data credits |

## Visual direction

- White canvas, off-white section bands and near-black text.
- Deep teal for navigation and selected states.
- Warm copper for mixed strategies and data highlights.
- Editorial serif display type for titles; restrained sans-serif for interface copy.
- Food photography appears only as clearly credited editorial imagery, never as a
  substitute for the actual corpus charts.

## Explorer state

The URL stores the following state:

- `lang`: `en`, `zh-Hans` or `zh-Hant`, default `en`.
- `q`: global search over Chinese and English.
- `category`: primary strategy code.
- `secondary`: secondary strategy code.
- `checked`: `all`, `yes` or `no`.
- `selected`: selected corpus row ID or term.
- `top`: size of the network view.
- `report`: selected learning-report angle.
- `page`: optional table page.

Every interaction writes these parameters with `history.replaceState`, so copying
the current URL reproduces the same filtered and selected view.

## Explorer interaction flow

1. Global search and category/check filters create the base filtered rows.
2. The network shows the top source dishes and their English target names.
3. Clicking a node sets the search term, updates all charts and narrows the table.
4. Clicking a treemap tile sets category and secondary filters.
5. Clicking a KWIC row selects that row and updates the network, treemap and table.
6. Clearing the current selection restores the base filters.
7. Network controls change the number of visible links and whether target labels
   are shown.

## Ingredient lab

1. Ingredient tags are extracted from the Chinese and English dish names.
2. The visitor can select several ingredients and choose "at least one" or "all".
3. Matching dishes are ranked by how many selected ingredients they contain.
4. The same basket feeds a bilingual dish creator with a cooking style,
   ingredient selection, and editable Chinese and English names.
5. Visitors can add their own ingredient keywords.
6. After the visitor chooses primary and secondary strategies, the custom dish
   is added to the Explorer table and labelled as a personal addition.

## Home gallery

- The two feature photographs and the gallery button open an image-only album.
- The initial album contains only the Mapo Tofu and Kung Pao Chicken cover images.
- Signed-in visitors can attach a new image, credit and optional source URL to a
  corpus dish. User uploads are stored in this browser with IndexedDB.
- The album shows twelve records per page.

## Local accounts

- Account and password registration/login is implemented with PBKDF2 hashing
  and browser storage only.
- Saved dishes are scoped to the local account.
- The interface labels this as a static-site demo rather than cloud
  authentication.

## Report choices

The report page offers three research angles:

1. **Meaning and explanation** - when does a menu name transfer meaning directly,
   and when does it become an explanation?
2. **Cultural identity and foreignization** - which names retain Chinese identity
   through borrowing, and which become fully target-language descriptions?
3. **Menu usability and communicative purpose** - how do translations balance
   recognition, ingredients, cooking method and cultural information?

The selected choice changes the origin, gap, questions, analysis, conclusion and
reflection text. The default is the first option.

## Data and integrity

- The JSON file is generated from the checked corpus CSV.
- The website calculates every count, chart and table directly from that JSON.
- No chart uses hardcoded counts.
- The reported validation sample contains 70 hand-checked entries and 12 corrected
  translations. Corrected source records default to `human_checked = yes`; all
  other records remain pending until they are checked.
- Cuisine remains unassigned because the source did not provide reliable regional
  labels. The interface exposes this limitation rather than inventing data.

## Testing

- Unit tests cover search, filters, URL encoding and treemap total preservation.
- Browser tests cover all six routes, trilingual switching, search, filters,
  network selection, treemap selection, KWIC selection, shared URL state and table
  reconciliation.
- Responsive checks cover desktop and mobile layouts.
