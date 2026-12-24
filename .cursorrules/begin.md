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
- Hero Shop: items and prices are in `SHOP` of `math/penjaga.inti.js`; never rename an item id (saves use it). Cyclone Slash (`angin`) is free for everyone and one Ultimate is always equipped (it can be swapped, not removed), so the cinematic always plays on 2 first-try answers in a row. On the Bridge a fog blocks the path: the bridge is swapped for a fight arena during the cinematic (`blast()` in `crossing`), then the plank is placed. A new skill also needs an entry with the same id in `M` of `math/penjaga.jurus.js` and a sound recipe in `math/penjaga.suara.js`. Figures, hats, weapons and auras: `math/penjaga-waktu.figur.js`. Shop names are in English.
- Cave, tower and dragon code lives in `math/penjaga-angka.js` (`SP`, `places`, `finishPlace`); selection in `PASoal.mix/each/papers`.
- Hero, coins, shop and powers are shared by both games (`math/penjaga.inti.js`, saved under `math/penjaga-waktu`).
- After changing any game or question file, raise `?v=` in `math/penjaga-angka.html`, `math/penjaga-waktu.html` and `math/periksa-soal.html` so old cached files are not used.
- Rules of both games: no time limit, a wrong answer never loses the game (explain + illustration, then a similar question), powers never skip questions, original blocky characters only.

## 9. Game: Dream Builders (Math + Science + English)
- `dream/dream-builders.html`: choose a hero, choose a goal, earn Build Points (BP) in Jobs of 5 questions, buy a part (3 rarities), do one hands-on activity, watch the cinematic, repeat for 6 stages. Finished goals stay in Dream Town and can be decorated. Hero and skins are shared with the Penjaga games (`math/penjaga-waktu`); BP is separate (`dream/dream-builders`).
- Files: `mesin.js` (WebGL2 block engine), `suara.js` (effects and layered music), `alat.js` (shared blocks: people, pets, letters, walls, opening ceremony), `panggung.js` (camera, films, town), `soal.js` (questions), `tangan.js` (engine of 12 hands-on activity types) + `tangan.isi.js` (their content), `kota.js` (townspeople, Oops, Discovery Book, My Creation, postcard) + `kota.isi.js` (their content), `game.js` (screens), `goal-*.js` (ONE file per goal).
- New goal: copy `dream/goal-clinic.js`, then add one `<script>` line between `soal.js` and `game.js` (script order = town order). Everything else (shop, jobs, town, decorations, report) appears by itself. A goal needs: 6 stages with 3 items each (about 100–130 / 160–230 / 250–410 BP), `show()` for the shop pedestal, `task()` and at least 2 math + 2 science + 2 English questions per stage, 8 decorations, 5 films + `A.openFilm`, and `draw()`. In `draw()` a stage time `T[k]` above 900 means finished, 0 means not built yet.
- A new goal also needs: 6 activities in `T.LIST[goalId]` (`tangan.isi.js`; without them random ones are used), a chapter of 8 discoveries in `BUKU[goalId]` (`kota.isi.js`, required), and 3 name ideas in `creation()` (`kota.js`).
- Hands-on activity: a function in `tangan.isi.js` that returns new numbers every time; `vox` turns an emoji into a 3D block object. A wrong try shows a funny result and a tip; after 2 wrong tries the child can watch how it is done. Job also uses one activity in every 5 questions.
- Town: 1–3 visitors a day, nothing is lost when a day is missed. Oops cases: MATH (steps), TRUE/FALSE (science), ENGLISH (sentences) and questions the child got wrong before. Discovery riddles open one by one as stages are finished, never by chance.
- Not wanted: time limits, rankings between children, loot boxes, punishment for absence.
- A goal with two worlds (rocket → orbit) uses `envKey` + `buildEnv` + `space`; see `goal-space.js`. Block letters available for signs: A–Z, 0–9 and `!`.
- Questions: jobs mix the question banks of all topics in `shared/menu-data.js` (the goal's `topics` come first) with the goal's themed questions. New topic banks join by themselves. Themed makers: `m(sub, q, qId, [right, wrong…], hint, explain)` and `n(sub, q, qId, number, hint, explain)`. Options must differ; questions in English, `qId`, hint and explanation easy to read.
- Rules: no time limit, a wrong answer never costs points (hint, second try, explanation, and it comes back later), one English sentence per cinematic, original blocky characters only, respect reduced motion.
- After any change raise `?v=` in `dream/dream-builders.html`. The browser limits are 9000 static and 5200 moving blocks (`DBPanggung.count()` shows them, `over` must stay 0).

## 10. Basic Grammar (English)
- Why it exists: the child learns best when a rule is explained as logic with one keyword. The story in all pages: every ordinary verb hides a helper DO. NOT or a question calls DO out, and the S moves with it (`has` → `does not have`). There is only ONE S.
- Files: `shared/grammar-widgets.js` (rules in `window.TamanGrammar` + widgets `g-move`, `g-slot`, `g-hidden`, `g-count`) + `shared/grammar.css`; `english/basic-be.html`, `basic-s.html`, `basic-does.html` (lessons); `english/basic.data.js` (activities in the lessons); `english/basic.gen.js` (fixed questions, random makers, `BASIC_KINDS` = the 12 locks); `english/basic-drill.html` + `.js` (drill).
- Colours always mean the same: subject blue, verb green, DO orange, NOT black, am/is/are purple, S red.
- New question kind: add a maker to `M` in `basic.gen.js` (prefix `bb`/`bs`/`bd` picks the lesson) that returns `mcq(...)` or `short(...)` with a `help` made from its own sentence (`move()` or `slot()`). Add it to `BASIC_KINDS` only if it needs its own lock. New subjects go in `SUB` of `grammar-widgets.js` (pronoun + Indonesian).
- Drill: 5 right answers open a lock, a wrong answer takes nothing away (demonstration, then a twin question). Dream Builders uses the same questions (`BANK` in `dream/soal.js`).
- Same logic, not built yet: past simple (`played` = did + play → `did not play`).

## 11. Sneaky S (English grammar in 3D)
- Why it exists: the text pages of Basic Grammar taught well but bored the child. Here the grammar move itself changes the world, so every animation has a reason. Do not add decoration that has nothing to do with the sentence.
- Files: `english/sneaky.html`, `sneaky.css`; `sneaky.dunia.js` = stage, camera, particles, actors (`ACT`), knows no grammar; `sneaky.js` = words, the S character, the 6 scenes (`SCENES`). It reuses `dream/mesin.js`, `suara.js`, `alat.js` (3D engine, sound, characters) and `shared/grammar-widgets.js` for all language rules. Never write a conjugated sentence by hand: use `TamanGrammar.pos/neg/ask`.
- New sentence: add `{s, v, r, id, no, act}` to `NEG`, `HAVE`, `ASK`, `BUGS` or `STORM`. A new subject also goes in `TamanGrammar.SUB` (default is "it"). New actor: `ACT.name = {init, step, draw}` with modes `on` (does it), `off` (does not), `bug` (broken sentence).
- Words are HTML buttons placed over the 3D blocks, so text stays sharp. S can be dragged, or tapped and then DO tapped. Keep both ways.
- Raise `?v=` in `sneaky.html` when its files change; keep the number of the `../dream/` files equal to the one in `dream-builders.html`.
- Test without waiting: `SSUji.D.step(seconds)` moves time, `SSUji.go(0..5)` opens a scene.
- Saved as `english/sneaky-s` (`done` per scene; stars at 2, 4 and 6 scenes).

## 12. Story Machine (Math word problems in 3D)
- Why it exists: the child gets stuck turning a story into a calculation. The child does NOT pick the operation from keywords ("more", "left", "each"): keywords fail on many problems. Two questions decide it: are the parts equal, and is the total known? different + unknown total = add, different + known = subtract, equal + unknown = multiply, equal + known = divide. Never teach a keyword list here.
- Files in `math/`: `story-machine.html`, `.css` (on top of `english/sneaky.css`), `.dunia.js` = actors, `.js` = stories, bars, number pad, Speed Machine, parent notes. The stage, camera and particles come from `english/sneaky.dunia.js` and the engine from `dream/`. After changing one of those, test this page too, and keep the `?v=` numbers equal to the other pages.
- The number of objects on screen must equal the number in the story (456 eggs = 456 blocks). A wrong operation shows its absurd result in the world (`aneh`), so the child sees why it cannot be right.
- New story: add an entry to `CERITA` (its comment explains the fields) and an actor `act('name', {init, step, draw})` with modes `b0 b1 b2 siap bug win`. New quick question: add a function to `CEPAT`, with `h` = the answer; keep some with trap words.
- Adding: the parent found "545 + 80, then + 5" too hard. Split BOTH numbers instead: `papanNilai(a, b, done)` = board with hundreds, tens and ones, join the same kind, trade 10 for 1 bigger. Use it with `pecahDua: true` in a `+` story. It assumes no zero digits and no trade that causes a second trade in the same place. Subtracting: `papanKurang(a, b, done)`, used by `pecahDua: true` in a `−` story. Only the first number gets blocks. It starts at the ones and asks "enough?" before each step; if not, 1 bigger block is traded for 10. Never let the child do 50 − 70 without the trade: children flip the digits. The place to the left of a trade must not be zero. `latihan('+')` and `latihan('−')` = practice in three levels (no trade, one, two), data in `LATIH`.
- Bars in the calculation (`pecah`, `langkah[].b`) must not show an answer before the child has typed it.
- Saved as `math/story-machine`: `done`, `salah` (mistakes per step: cerita, bentuk, angka, rumus, pecah, tukar, hitung), `arti` (times the Indonesian meaning was opened), `cepatAkhir`. Stars at 2, 4 and 5 scenes.
- Test without waiting: `SMUji.go(0..4)`, `SMUji.D.step(seconds)`, `SMUji.tekan('5')`.
