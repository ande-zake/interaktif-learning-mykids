# Context & Architecture Rules for Interaktif Learning Web

## 1. Project Overview
A web-based interactive learning tool built for a 9-year-old elementary student (Grade 3-4). 
Target environment: Apple iPad (Safari browser) hosted statically on GitHub Pages.

## 2. Directory Structure Convention
- `index.html` -> Main portal / dashboard categories (Math, English, Science).
- `math/` -> Interactive math modules (e.g., `persamaan-simple.html`).
- `english/` -> Interactive language modules.
- `science/` -> Interactive science modules.

## 3. Technology Stack & Constraints
- Pure Web Tech: Vanilla HTML5, CSS3, and JavaScript only. No npm, webpack, Tailwind CLI, React, or external build processes.
- Single File Modularity: Every interactive page inside subdirectories must contain its own `<style>` and `<script>` self-contained in a single `.html` file.
- Deployment: Fully compatible with default static GitHub Pages without backend requirements.

## 4. Touchscreen & UX Guidelines (Crucial for iPad)
- Always implement both mouse events (`dragstart`, `drop`) and mobile touch events (`touchstart`, `touchend`, `touchmove`, `elementFromPoint`).
- Set `touch-action: none;` on draggable elements to prevent Safari's default swipe-to-navigate and pinch-to-zoom gestures.
- Large interactive hit areas (minimum 44x44px buttons and large card elements).
- Colorful, cartoonish, high-contrast, playful UI (comic rounded fonts, bouncy button transitions).
- Gamification & Validation: Always enforce a challenge/rule verification before displaying success rewards.

## 5. Menu & Progress Convention (since Dec 2026)
- Menu is 3 levels: `index.html` (dashboard: 3 subjects + exam prep) → `<subject>/index.html` (chapters) → module page.
- `shared/menu-data.js` is the ONLY place that lists subjects, chapters and modules. To add a module: create the file, add/flip its entry to `status: 'ready'` with `maxStars`.
- Menu pages use `shared/style.css` + `shared/menu.js`. Module pages stay single-file, but may include `../shared/progress.js`.
- Stars: every module calls `TamanProgress.setStars('<subject>/<module>', stars, maxStars)` so the dashboard can show totals. Module back button links to its subject menu (`index.html` in the same folder).
- Subjects target Kurikulum Merdeka Grade 4: Matematika, IPAS (science), English.

## 6. Topic Pages (Bahasan) — exam: Cambridge Primary Stage 4, EASE 1
- Kisi-kisi source: school pointers (Math CUP units 1,2,3,5,6,7,11,12,13,14 · Science Unit 1 Living things, 2 Energy, 3 Materials · English Global English 4 Units 1–5). Chapter list + exam question counts live in `shared/menu-data.js`.
- One topic = `<subject>/<topic>.html` (explanation markup) + `<topic>.data.js` (widgets + question bank) + `<topic>.css` (widget styles). Engine: `shared/topic.js` + `shared/topic.css`. Reference implementation: `science/materials.*`.
- Explanation: `.steps > .step` in Indonesian, key English terms in `<span class="en">`. Gate steps with `.check` mini-questions or widgets (`data-gate`, widget calls `api.done()`).
- Questions are in ENGLISH (like the real exam) with `qId` translation, `hint`, `help: {widget, params}` reusing explanation widgets, `explain`. Types: mcq, short, essay (model answer + self-check checklist).
- Scoring: 3 pts no help, 2 with hint, 1 with illustration; module stars 0–3 from best quiz; wrong question ids are stored and repeated.
- Shared widgets: `TamanWidgets.sort(host, {bins, items, doneText}, api)` (tap card → tap bin) lives in shared/topic.js; register topic presets on top of it. Done topics: science/materials, science/living-things.

## 7. Status (Dec 2026)
- All EASE 1 topics are built: math (numbers, time, add-subtract, multiplication, 2d-shapes, fractions, 3d-shapes, area-perimeter + legacy persamaan/pecahan), science (living-things, energy, materials), english (u1–u5 grammar, vocabulary, reading, listening, writing).
- Shared widget libraries: `shared/math-widgets.js` (+ math.css), `shared/english-widgets.js` (+ english.css); science widgets live in each `science/<topic>.data.js`.
- Quiz engine extras: `q.passage` (reading text), `q.listen` (text read aloud by speechSynthesis), `q.visual` (static HTML/SVG). Exam mode: `TamanTopic.Quiz(host, { exam: true, fixed: true, questions, onResult })`.
- `misi-ujian.html` builds mock exams from all question banks using the kisi-kisi composition; wrong answers are pushed into each topic's `wrong` list so they reappear in practice.
- Question ids must be unique across all banks (mock exam merges them).

## 8. Games: Penjaga Waktu & Penjaga Angka
- `math/penjaga-angka.html` is ONE adventure game for ALL Math topics (one topic = one island). **A new Math topic is not finished until it is an island in this game.**
- How a new Math topic joins: build the topic page as usual (section 6), then in `shared/menu-data.js` give its module `quiz: ['math/<topic>.data.js', 'math/<topic>.id.js']` (plus any own generator file). The island, questions, missions, stars, parent report and review mixing appear automatically, with a default teacher and scenery.
  - `island: 'math/<other>'` merges the questions into another island (e.g. am-pm → time).
  - Question files shared by many topics (generators, EASE papers) go in `quizExtras` of the math subject.
  - Give mcq AND short questions: the locked chest uses `short` with numeric answers (keypad). Essays are skipped.
  - Random questions: register makers in `window.TOPIC_MAKERS[topic][tpl]` (done by `add()` in `math/generators.js`), so the bridge can ask three of a kind and never runs out.
- Optional later: name, teacher, fog colours and scenery in `TEMA` of `math/penjaga-angka.dunia.js`.
- Special places need no work for a new topic: Gua Campuran (daily 10, old mistakes first), Menara EASE (every `EASE_PAPERS['math-…']`, 5 questions per floor, new papers appear by themselves), Naga Kabut (one question per island, opens when all islands are free).
- Check: open `math/periksa-soal.html` (all questions with answers, automatic checks, mass test of the random makers). Broken questions are skipped in the game and listed there and in the console (`PASoal.bad`).
- Hero Shop: items and prices are in `SHOP` of `math/penjaga.inti.js`; never rename an item id (saves use it). A new skill also needs an entry with the same id in `M` of `math/penjaga.jurus.js` and a sound recipe in `math/penjaga.suara.js`. Figures, hats, weapons and auras: `math/penjaga-waktu.figur.js`. Shop names are in English.
- Cave, tower and dragon code lives in `math/penjaga-angka.js` (`SP`, `places`, `finishPlace`); selection in `PASoal.mix/each/papers`.
- Hero, coins, shop and powers are shared by both games (`math/penjaga.inti.js`, saved under `math/penjaga-waktu`).
- After changing any game or question file, raise `?v=` in `math/penjaga-angka.html`, `math/penjaga-waktu.html` and `math/periksa-soal.html` so old cached files are not used.
- Rules of both games: no time limit, a wrong answer never loses the game (explain + illustration, then a similar question), powers never skip questions, original blocky characters only.
