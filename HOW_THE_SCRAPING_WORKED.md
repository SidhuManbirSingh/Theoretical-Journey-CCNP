# How the Website Was Scraped (Simple Guide)

This document explains in plain language how all **29 CCNP ENCOR v8 Module Quizzes** (660 questions and 25 exhibit images) were collected from `itexamanswers.net` and saved into [CCNP_ENCOR_v8_Modules_1_29_Quizzes.md](CCNP_ENCOR_v8_Modules_1_29_Quizzes.md).

---

## Tools Used
- **Python** (the programming language used to automate everything)
- **`requests`** (a Python library that downloads web pages and images, similar to what your browser does when you open a link)
- **`BeautifulSoup` + `lxml`** (Python libraries that read HTML and let a script pick out specific parts like headings, questions, choices, and images)

> **Note on Cloudflare / Blocking:** The site did **not** block these requests with a CAPTCHA or Cloudflare challenge. Sending normal browser-like request headers (such as a standard `User-Agent`) was enough to download all pages cleanly.

---

## Step-by-Step Process

### 1. Grabbed the Main Page and Found the 29 Quiz Links
1. The script downloaded the main index page:
   `https://itexamanswers.net/ccnp-enterprise-encor-v8-exam-answers-core-networking.html`
2. It searched the page's tables for the one titled **`CCNP ENCOR v8 Modules QUIZ`**.
3. From that table, it collected all **29 links** (`Module 1` through `Module 29`) in order.

### 2. Downloaded All 29 Quiz Pages
- Instead of opening each page one by one manually, the script downloaded up to **5 pages at a time** in parallel.
- It saved each page's raw HTML locally into a temporary scratch folder so all later cleanup and formatting could run offline without repeatedly hitting the website.

### 3. Found and Downloaded All Exhibit Images
- Inside each quiz's main content area (`div.thecontent`), the script looked for every `<img>` tag (network topologies, CLI outputs, etc.).
- Because WordPress sites often use "lazy loading" (where the real image URL is stored in `data-lazy-src`, `data-src`, or `srcset` instead of `src`), the script checked those attributes first so it wouldn't accidentally grab blank placeholder images.
- It downloaded all **25 unique images** into [ccnp_encor_v8_quiz_images/](ccnp_encor_v8_quiz_images/) using clear, collision-free filenames like `mod02_01_...jpg`.

### 4. Checked the HTML Layout for Quirks
Before converting the HTML into Markdown, a quick check across all 29 pages caught a few formatting traps:
- **Two quizzes per page:** Every module page has a main **Module Quiz** followed by a **"Do I Know This Already?" Quiz Answers** section, and the question numbering restarts at `1.` in the second section.
- **"Copy" buttons inside code blocks:** Code snippets had a `Copy` button element inside them, which was removed so the word `Copy` wouldn't get pasted into code examples.
- **Different ways of marking correct answers:** Most questions used `class="correct_answer"` on list items (`<li>`), while code-block questions (in Modules 28 and 29) used **red text** (`#ff0000`) instead.
- **In-content ads:** An ad wrapper in Module 12 was stripped out so only quiz content remained.

### 5. Converted Everything into One Clean Markdown File
The parser walked through each module's HTML and wrote [CCNP_ENCOR_v8_Modules_1_29_Quizzes.md](CCNP_ENCOR_v8_Modules_1_29_Quizzes.md):
- Added a **Table of Contents** at the top with question counts for every module.
- Kept both sections per module (**Module Quiz** + **"Do I Know This Already?" Quiz**).
- Formatted answer choices as checklists:
  - `- [x] **Correct answer** *(Correct)*`
  - `- [ ] Incorrect answer`
- Preserved multi-line CLI commands, code blocks, and `Explanation:` callouts.
- Replaced remote image URLs with local relative links pointing to `ccnp_encor_v8_quiz_images/`.

### 6. Verified the Final Output
Finally, a verification check confirmed:
- All **29 / 29** modules are present in order.
- All **660** questions in the HTML (370 Module Quiz + 290 DIKTA) made it into the Markdown file (`660 == 660`).
- All **28** inline image references point to real, non-empty files in `ccnp_encor_v8_quiz_images/`, with `0` remote image links left behind.
- `0` leftover HTML tags or `"Copy"` button artifacts appeared in the Markdown.
