# Translating the Chinese Table

This repository contains the final static website and its supporting project
materials. The website starts at `index.html` and can be published directly with
GitHub Pages.

## Repository structure

```text
index.html                    Website entry point
assets/
  css/styles.css              Website styles
  js/app.js                   Website interactions
  images/                     Dish images
  vendor/opencc.js            Chinese conversion library
data/
  corpus.json                 Corpus loaded by the website
  source-images.json          Image metadata
docs/                         Design and project documentation
project-materials/
  01-raw-corpus/              CSV and JSON working data
  02-workbook/                Annotated Excel workbook
source/tools/                 Corpus preparation and build scripts
tests/                        Browser and screenshot tests
```

## GitHub Pages

1. Upload all files in this repository to the root of a public GitHub repository.
2. Open **Settings > Pages**.
3. Select **Deploy from a branch**.
4. Select the `main` branch and the `/ (root)` folder.
5. Save the setting and wait for GitHub to publish the site.

The resulting address uses this pattern:

```text
https://USERNAME.github.io/REPOSITORY/
```

## Local preview

Run this command from the repository root:

```bash
python3 -m http.server 8765
```

Then open `http://localhost:8765/`.

## Site features

- Bilingual Chinese and English dish-name search
- Translation strategy filters and linked visualizations
- Bilingual keyword-in-context concordance
- Ingredient-based dish lookup
- Browser-local accounts, saved dishes and custom images
- Bilingual English, Simplified Chinese and Traditional Chinese interface

## Tests

Start the local server in one terminal and run:

```bash
node --test tests/site.test.mjs
```

## Source and rights

The corpus derives from `pythonik/Menu-Translation-Automation`. The upstream
repository does not declare a licence, so confirm permission before redistributing
the full dataset.
