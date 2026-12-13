// Every fact here comes from the projects' own source code and READMEs.
// Screenshots were captured from the apps running locally.

export type Shot = { src: string; alt: string; caption: string };

export type Project = {
  slug: string;
  index: string;
  name: string;
  kicker: string;
  tagline: string;
  year: string;
  role: string;
  stack: string[];
  cover: string;
  previews: Shot[];
  gallery: Shot[];
  story: { title: string; body: string[] }[];
  decisions: string[];
  link?: { label: string; href: string };
  theme: "derm" | "pixel" | "lab";
};

const d = (f: string) => `/projects/derm/${f}`;
const b = (f: string) => `/projects/bitlore/${f}`;
const l = (f: string) => `/projects/lastly/${f}`;

export const projects: Project[] = [
  {
    slug: "dermassistant",
    index: "01",
    name: "DermAssistant",
    kicker: "Skincare-tech · Machine learning · Graduation project",
    tagline: "Know your skin, find the right product.",
    year: "2026",
    role: "Product design, frontend, backend & ML",
    stack: ["React", "Vite", "Tailwind CSS", "Python", "FastAPI", "scikit-learn", "SQLite"],
    cover: d("home.jpg"),
    theme: "derm",
    previews: [
      { src: d("home.jpg"), alt: "DermAssistant landing page with the headline 'Cildini tanı, doğru ürünü seç'", caption: "Landing" },
      { src: d("quiz.jpg"), alt: "Skin type questionnaire, question 5 of 15", caption: "Questionnaire" },
      { src: d("result.jpg"), alt: "Skin analysis result: combination skin with probabilities per skin type", caption: "Analysis result" },
      { src: d("product.jpg"), alt: "Product page with a traffic-light suitability verdict", caption: "Recommendation" },
    ],
    gallery: [
      { src: d("home.jpg"), alt: "DermAssistant landing page", caption: "A calm, editorial landing page: search or start the skin test." },
      { src: d("catalog.jpg"), alt: "Product categories for each step of a routine", caption: "Categories mapped to each step of a skincare routine." },
      { src: d("quiz.jpg"), alt: "Skin type questionnaire", caption: "15 short questions, one at a time, with a progress bar." },
      { src: d("result.jpg"), alt: "Skin type result with explanation and probabilities", caption: "The result explains itself: the answers that mattered most, plus probabilities." },
      { src: d("product.jpg"), alt: "Product detail page with verdict", caption: "Every product gets a green / yellow / red verdict for your profile." },
      { src: d("product-detail.jpg"), alt: "Ingredient list with highlighted ingredients", caption: "Colour-tagged ingredient lists and what reviewers say." },
      { src: d("analyze.jpg"), alt: "Ingredient analysis tool", caption: "Paste any ingredient list and get an instant analysis." },
      { src: d("analyze-2.jpg"), alt: "Ingredient analysis results", caption: "Key actives explained in plain language." },
    ],
    story: [
      {
        title: "The problem",
        body: [
          "Skincare shelves are overwhelming. Ingredient lists are long and cryptic, marketing is loud, and most people are not sure what their skin type even is — so they buy by guesswork and budget.",
        ],
      },
      {
        title: "The idea",
        body: [
          "A personal assistant that starts with understanding your skin, then finds products that fit your skin type, concerns and budget, and explains every decision instead of hiding it behind a score.",
        ],
      },
      {
        title: "The user experience",
        body: [
          "Anyone can search and analyze without an account. A 15-question skin test, one question at a time, ends in a result page that says which answers influenced the outcome. Signed-in users keep a profile, favourites and personal morning / evening routines.",
          "Product pages lead with a traffic-light verdict and the reasons behind it, then the ingredient list, review insights and cheaper alternatives with similar formulas.",
        ],
      },
      {
        title: "Machine learning approach",
        body: [
          "The skin test is not image-based. A logistic regression model predicts the skin type (dry, normal, combination, oily) from questionnaire answers, and a second model estimates sensitivity. Logistic regression was chosen over tree models because its coefficients are readable, so every result can explain why.",
          "There was no real labelled data to start with, so the model is trained on synthetic participants generated from published definitions — and the app says so. With permission, answers are stored anonymously and users can confirm their result, slowly building real labels.",
          "Safety is deliberately not left to ML: a rule engine decides the green / yellow / red verdict, while ML only selects, ranks and explains. Review insights come from sentence-level sentiment analysis, and the dupe finder uses position-weighted TF-IDF over ingredients with cosine similarity.",
        ],
      },
      {
        title: "Frontend implementation",
        body: [
          "A React + Vite single-page app styled with Tailwind CSS, talking to a FastAPI backend. Pages cover search with rich filters, product detail, ingredient analysis, the skin test, profile, favourites and routines.",
        ],
      },
    ],
    decisions: [
      "A clinical-beauty palette — sage, ivory, linen and charcoal — with Cormorant Garamond headlines to feel trustworthy rather than salesy.",
      "Verdict colours pulled toward calm, earthy tones so 'risky' informs without alarming.",
      "Explanations everywhere: probabilities, influencing answers and sources sit right next to each result.",
      "Sign-up is optional; it only exists to remember a profile and favourites.",
    ],
  },
  {
    slug: "bitlore",
    index: "02",
    name: "BitLore",
    kicker: "AI-assisted learning · Pixel-art RPG",
    tagline: "Turn your notes into a game.",
    year: "2026",
    role: "Game design, pixel art, frontend & backend",
    stack: ["React 19", "TypeScript", "Tailwind CSS 4", "Motion", "Zustand", "FastAPI", "MongoDB", "LLM (OpenRouter)"],
    cover: b("home.jpg"),
    theme: "pixel",
    link: { label: "Play BitLore", href: "https://bitlore-78mn.onrender.com" },
    previews: [
      { src: b("world.jpg"), alt: "BitLore world map with regions and a winding road", caption: "World map" },
      { src: b("lesson.jpg"), alt: "Wise Rabbit teaching a lesson card", caption: "Lesson cards" },
      { src: b("fight.jpg"), alt: "Hero fighting a slime while answering a question", caption: "Fights" },
      { src: b("features.jpg"), alt: "Daily streak, review ghost, boss victory card and hero accessories", caption: "Progression" },
    ],
    gallery: [
      { src: b("home.jpg"), alt: "BitLore home page", caption: "Upload a PDF, explore your map, defeat the monsters." },
      { src: b("how.jpg"), alt: "How BitLore works: upload, learn, win", caption: "Headings become regions, sub-headings become levels." },
      { src: b("map.jpg"), alt: "Biology sample map", caption: "Each region has its own biome, wise teacher and monster." },
      { src: b("world.jpg"), alt: "Zoomed-out world map", caption: "Fog hides regions you haven't unlocked yet." },
      { src: b("lesson.jpg"), alt: "Lesson card from the Wise Rabbit", caption: "Short lesson cards, each quoting its source sentence from the PDF." },
      { src: b("fight.jpg"), alt: "Multiple-choice fight", caption: "Correct answers strike the monster; wrong ones cost a heart." },
      { src: b("fill-blank.jpg"), alt: "Fill-in-the-blank question", caption: "Three question types: multiple choice, fill in the blank, matching." },
      { src: b("feedback.jpg"), alt: "Feedback with the correct answer and PDF page", caption: "A miss shows the right answer and where it is in your PDF." },
      { src: b("features.jpg"), alt: "Streaks, review ghosts, boss victory and accessories", caption: "Daily streaks, spaced review, boss victory cards and a shop." },
    ],
    story: [
      {
        title: "The problem",
        body: ["Studying from slides and PDFs is passive. Re-reading feels productive but rarely sticks, and there's nothing pulling you back tomorrow."],
      },
      {
        title: "The idea",
        body: [
          "Turn any PDF into an RPG world. Its headings become the regions of a continent, sub-headings become levels; a wise animal teaches each topic and a monster tests you on it. Inspired by the streaks of Duolingo and the bite-sized lessons of Gizmo.",
        ],
      },
      {
        title: "The experience",
        body: [
          "Six biomes — meadow, forest, desert, snowy peak, swamp, volcano — each with its own teacher and monster, and a Book Monster boss at the end of every region. Hidden 'topic secrets' glow on the map.",
          "Four heroes with once-per-fight abilities, gold and a travelling merchant, a daily streak flame and a Ghost of Forgetting that brings missed questions back after 1, 3 and 7 days. Fully playable in Turkish and English.",
        ],
      },
      {
        title: "AI with guardrails",
        body: [
          "Lessons and questions are generated by an LLM with strict JSON-schema outputs, but every card must quote a sentence that really exists in the PDF — otherwise it is dropped. Levels are generated lazily on first visit and cached, so a level costs about a tenth of a cent.",
          "Answers are never sent to the browser; scores, hearts and gold are calculated on the server.",
        ],
      },
      {
        title: "Frontend implementation",
        body: [
          "React 19 + TypeScript with Tailwind CSS 4 and Motion. Every sprite is hand-drawn in code as text — each letter a colour — and rendered pixel-perfect. Types are generated from the backend schema, so a missing translation key is a compile error.",
        ],
      },
    ],
    decisions: [
      "A dark night-sea frame and warm parchment panels keep long reading sessions comfortable.",
      "Pixel fonts for flavour, but body text stays highly readable.",
      "Guests can play instantly with ready-made sample maps — no sign-up wall.",
      "Victory cards are designed to be shared, turning progress into a little social moment.",
    ],
  },
  {
    slug: "lastlylab",
    index: "03",
    name: "LastlyLab",
    kicker: "AI-powered flavor lab · Machine learning",
    tagline: "Don't just follow recipes. Discover flavors.",
    year: "2026",
    role: "Product design, ML pipeline, frontend & backend",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Framer Motion", "React Flow", "FastAPI", "scikit-learn", "SQLAlchemy", "LLM (OpenRouter)"],
    cover: l("home.jpg"),
    theme: "lab",
    previews: [
      { src: l("home.jpg"), alt: "LastlyLab home page: Flavor is an experiment", caption: "The journal" },
      { src: l("lab.jpg"), alt: "Flavor Lab with an ingredient library, lab table and live ML analysis", caption: "Flavor Lab" },
      { src: l("analysis.jpg"), alt: "Analysis report for strawberry, dark chocolate and banana", caption: "Analysis report" },
      { src: l("ingredient.jpg"), alt: "Basil ingredient page with taste profile and pairings", caption: "Encyclopedia" },
    ],
    gallery: [
      { src: l("home.jpg"), alt: "LastlyLab home page", caption: "An editorial home page styled like an experimental food journal." },
      { src: l("home-2.jpg"), alt: "Pick two or three ingredients and watch the model think", caption: "Pick two or three ingredients and watch the model think, live." },
      { src: l("lab.jpg"), alt: "Flavor Lab workspace", caption: "The Flavor Lab: drag ingredients onto the bench, scores update instantly." },
      { src: l("analysis.jpg"), alt: "Analysis report header", caption: "Every combination gets a score, a verdict and plain-language findings." },
      { src: l("analysis-2.jpg"), alt: "Taste dimensions and pair relationships", caption: "Eight taste dimensions and every pair's relationship, with recipe evidence." },
      { src: l("analysis-3.jpg"), alt: "Interactive flavor wheel", caption: "An interactive flavor wheel and relationship map." },
      { src: l("ingredients.jpg"), alt: "Ingredient catalogue", caption: "A catalogue of 72 ingredients, searchable and filterable." },
      { src: l("ingredient.jpg"), alt: "Basil detail page", caption: "Ingredient pages with classic and unexpected (ML) pairings." },
      { src: l("home-4.jpg"), alt: "Popular combinations with live scores", caption: "Curated combinations, each scored live by the model." },
      { src: l("recipes.jpg"), alt: "Recipe Studio", caption: "Recipe Studio: turn an experiment into a recipe with AI Chef." },
    ],
    story: [
      {
        title: "The problem",
        body: ["Recipes tell you what to do, not why it works. Curious cooks who want to try new combinations have no way to know whether strawberry and basil, or chocolate and chili, will actually work together."],
      },
      {
        title: "The idea",
        body: [
          "A flavor laboratory: put ingredients on a lab bench, let a machine-learning engine score how well they pair and why, explore their relationships on a flavor map, then turn the combination into a recipe with an AI chef.",
          "A clear division of labour: ML decides the scores, balance and suggestions; the language model only explains and cooks from that output — it never invents a score.",
        ],
      },
      {
        title: "Machine learning approach",
        body: [
          "The model learns from the Flavor Network dataset (Ahn et al., 2011): 57,691 real recipes. A pair counts as compatible when it appears together in real recipes much more often than chance (lift). Features are symmetric pair features — taste-profile differences, contrasts like sweet × bitter, aroma overlap and shared flavor compounds — while co-occurrence itself is kept out, so the model has to learn why things pair.",
          "Random Forest and Gradient Boosting are compared with 5-fold cross-validation; the Random Forest reaches a ROC-AUC of 0.78 against a 0.64 profile-similarity baseline. Scores shown in the app are out-of-fold, and umami values are calibrated with lab measurements. K-Means clustering and PCA draw the flavor map.",
        ],
      },
      {
        title: "The experience",
        body: [
          "Drag-and-drop lab bench with live analysis, a detailed report with a flavor wheel and relationship graph, an ingredient encyclopedia, a recipe studio with a streaming AI chef, and a personal notebook to save and compare experiments.",
          "Accounts with email verification and password reset, guest notebooks per browser, and daily AI usage limits with an offline fallback so the app keeps working without the language model.",
        ],
      },
      {
        title: "Frontend implementation",
        body: [
          "Next.js 16 and React 19 with TypeScript, Tailwind CSS 4, Framer Motion and React Flow, talking to a FastAPI + SQLAlchemy backend. Every number from the model carries an 'ML engine' badge, and every LLM text an 'AI generated' badge.",
        ],
      },
    ],
    decisions: [
      "An 'experimental food journal' art direction: warm paper, acid green and tomato red, condensed grotesque headlines and monospaced lab notes.",
      "Ingredients presented like specimens in a lab catalogue, turning cooking into a playful science.",
      "Honest labelling: ML scores, AI text and editorial picks are always visibly marked.",
      "Everything works for guests; an account only keeps your notebook.",
    ],
  },
];

export const otherWork = [
  {
    name: "Progressive Multiple Sequence Alignment",
    text: "A ClustalW-style aligner written from scratch in Python: FASTA parsing, BLOSUM62 and Needleman–Wunsch dynamic programming.",
    href: "https://github.com/unsalnisa/FASTAandBLOSUM_Parser",
    tag: "Algorithms",
  },
  {
    name: "AdvTech_AirPollution",
    text: "Erasmus+ research project at the University of Craiova on air-pollution data analysis and technology in education, with an international team.",
    tag: "Research · 2023",
  },
];
