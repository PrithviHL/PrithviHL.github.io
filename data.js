// All site content lives here. Edit this file to update the portfolio.

export const PROFILE = {
  name: "Prithvi",
  short: "Prithvi",
  headline:
    "Prev ML Engineer @ Aventusoft // taught AI to catch missing heartbeats | MS AI @ UF | Prev SWE @ Huron // kept Salesforce from breaking | Next up: building products people can trust",
  roles: [
    "Software Engineer",
    "AI/ML Engineer",
    "LLM systems builder",
    "Medical AI engineer",
    "RAG & evaluation nerd",
  ],
  status: "Open to full-time Software Engineer and AI/ML Engineer roles · open to relocation",
  about: [
    "I build production-minded AI systems: retrieval and LLM applications, evaluation and observability tooling, and deep learning for medical signals and images.",
    "Most recently I was a Machine Learning Engineer Intern at Aventusoft, shipping ECG deep learning models for arrhythmia classification and PQRST fiducial detection, exported to TensorFlow Lite and deployed on AWS SageMaker.",
    "Before that I automated 120+ Salesforce test workflows as a software engineer in test. Turns out debugging humans is harder than debugging code.",
    "Right now I'm launching LeaveNow, a real-time bus planner for Gainesville RTS with live bus tracking, one-transfer routing, and missed-bus alerts.",
  ],
  stats: [
    { value: 94, suffix: "%", label: "accuracy detecting heart conditions" },
    { value: 120, suffix: "+", label: "Salesforce test workflows automated" },
    { value: 6, suffix: "", label: "projects you can try today" },
  ],
  links: {
    linkedin: "https://www.linkedin.com/in/prithvihl/",
    github: "https://github.com/PrithviHL",
    email: "mailto:prithviusanew@gmail.com",
    instagram: "https://instagram.com/prithvi_gowda_001",
  },
};

export const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "llm", label: "LLM & RAG" },
  { id: "medical", label: "Medical AI" },
  { id: "systems", label: "Systems & Edge" },
];

export const PROJECTS = [
  {
    id: "leavenow",
    title: "LeaveNow",
    category: "systems",
    accent: "#ff9f43",
    art: "assets/art/leavenow-gainesville.svg",
    tagline: "The right bus. The simpler trip.",
    summary:
      "Live Gainesville RTS trip planner: 972 stops, direct and one-transfer trips, live bus tracking, missed-bus alerts and a one-tap live example.",
    details:
      "Plan direct or one-transfer Gainesville trips from the official GTFS timetable, then follow the exact bus live every five seconds. Walking routes use local A* over a bundled OpenStreetMap network. When the bus leaves your stop, the app asks whether you got on: Yes tracks the bus to your get-off stop, No switches you to the next best option. Buses still parked at the start of their route keep timetable times instead of early live guesses. A stop-by-stop list shows every walk, stop, transfer and arrival time. New to Gainesville? Try a live example picks a bus that is about 10 minutes from a stop right now and fills in the whole trip. Sign in with Google or an email account (Amazon Cognito, with password reset), save Home/Work and recent places, get a leave-now reminder, and add it to your home screen from a built-in tip; a dark loading screen shows while it starts. Usage is recorded in Amazon DynamoDB (people, visits, searches and daily totals, never trips or locations) on fixed capacity inside the always-free tier. Before launch, a hands-on end-to-end test of every feature on the live site found six issues (among them the tracked bus vanishing before \"Did you get on?\", an email sign-out error page and next-day times without a day), all fixed the same evening with regression tests. On phones the planner is compact, with the account behind a ⋮ menu and saved and recent places shown when a box is tapped; a final launch check tapped every button at iPhone size (and on the smallest phones and tablets) and fixed the 12 issues it found, among them 12-hour AM/PM times, ticket times that no longer wrap on phones and clear messages when live bus data is unavailable. The December 20 launch build passes 226 automated tests with 93.7% server line coverage; the December 19 check's 120 real-timetable searches checked 2,436 candidate journeys and 4,905 walking routes with zero timing-rule failures, routing in 16 ms median and 69 ms p95, and live searches answered in 1.4–2.6 s. These validate calculation correctness; observed arrival-error and walking-accuracy metrics remain unmeasured.",
    highlights: [
      "27 routes, 972 stops, 3,321 GTFS trips and 89,517 stop-times",
      "One-transfer routing: 3.1× more trips found than direct-only (47/60 vs 15/60)",
      "Try a live example: a real bus about 10 minutes from a stop, filled in for you",
      "Exact-trip live tracking every 5 seconds, with a road-following bus line",
      "Missed-bus check (\"Did you get on?\") with riding mode to your get-off stop",
      "Timetable times for buses parked at their first stop",
      "Stop-by-stop trip list with expandable stops, walks and transfers",
      "OSM walking A*: 171,202 vertices and 190,432 segments",
      "Google or email (Amazon Cognito) sign-in with password reset, saved places, reminders, one-tap home-screen tip",
      "Usage log in Amazon DynamoDB within the always-free tier; never stores trips or locations",
      "End-to-end test on the live site: 6 issues found, all fixed with regression tests before launch",
      "Phone launch check: every button tapped at iPhone size; 12 issues fixed",
      "226 tests, 93.7% server line coverage; 0 timing-rule failures across 2,436 real-timetable trips",
      "Routing 16 ms median / 69 ms p95; Docker on Render, Kubernetes CI",
    ],
    metrics: [
      { value: "226", label: "automated tests passed · Dec 20 launch" },
      { value: "3.1×", label: "more trips found with one-transfer routing" },
      { value: "93.7%", label: "server line coverage" },
    ],
    stack: ["Python", "Streamlit", "Node.js", "GTFS", "BusTime v3", "OpenStreetMap", "A*", "Amazon Cognito", "Amazon DynamoDB", "Docker", "GitHub Actions", "Render"],
    flow: ["Gainesville GTFS + BusTime", "Private Node API", "Local OSM walking A*", "Rank direct / transfer trips", "Track exact bus · missed-bus check", "Stop-by-stop list + live map"],
    links: {
      evaluation: "https://github.com/PrithviHL/LeaveNow-Real-Time-Bus-Location-Tracking-and-Smart-Departure-Prediction/blob/feature/streamlit-containers/docs/project-metrics.md",
      demo: "https://leavenow-prithvihl.onrender.com",
      code: "https://github.com/PrithviHL/LeaveNow-Real-Time-Bus-Location-Tracking-and-Smart-Departure-Prediction/tree/feature/streamlit-containers",
    },
  },
  {
    id: "ride-along",
    title: "Ride Along",
    category: "systems",
    accent: "#30c099",
    art: "assets/art/ride-along.svg",
    tagline: "Find a ride from your town, or one passing through",
    summary:
      "A carpool board on AWS that matches riders to rides from nearby towns and along the route, with driver-approved seats, a private chat that deletes itself, and an AI agent that hunts for bugs.",
    details:
      "Drivers post trips with open seats and a cost per seat. Riders pick towns from 17,112 US places and see rides ranked by how well they fit: the same route, rides from nearby towns, rides that pass through on the way with a short detour for the driver, and rides a day either side. Matching uses haversine distance and a route-detour score, so a ride heading the other way never matches. Typed names resolve on their own when they are clear, so “gainesville” means Gainesville, FL. Riders request a seat with a message; drivers review their photo and accept, decline, or later remove them. A DynamoDB transaction updates the request and the seat count together, so concurrent requests can’t overbook a ride. Once accepted, the two chat privately in the app, so nobody shares a phone number or email, and a one-time recovery code resets a forgotten password without one. Every pull request runs unit tests and a Playwright bug bot on three screen sizes, and an on-demand Claude Code agent explores the app in a real browser and files what it finds.",
    note:
      "Match rates come from a benchmark in the repo: 272 rides between 17 Florida cities, searched from real Florida towns (2,124 cases per query style); the riders are simulated. The 3.1 ms figure is ranked search over 5,000 rides on the in-memory store, excluding DynamoDB time.",
    highlights: [
      "Geospatial matching: your route, nearby towns (25 mi), on the way (detour up to 25 mi), and up to 50 mi when few rides match",
      "Benchmark: 98–100% of usable nearby and on-the-way rides found (0% with the old text search), 0% wrong-direction matches",
      "Town names resolve by population and trip context, so a typed “Newberry” next to Orlando means Newberry, FL",
      "Every ranking feature is logged pseudonymously with each search, request and driver decision, ready to train a learned ranker",
      "Transactions reserve seats atomically, so simultaneous requests can’t overbook a ride",
      "Private driver–rider chat that opens only after the driver accepts and deletes itself when the ride ends; no phone numbers or emails collected",
      "Phone-first UI: four tabs (Find rides, My rides, Riders, My trips) that become a bottom bar on phones, an account menu under your photo, one-tap popular trips from campus, and From / To / Date stacked for one-handed use",
      "Tap-tested on iPhone, Android and 320 px screens before launch: no surprise keyboard on touch screens, a profile with name and photo required before posting or requesting, and a confirm before giving up an accepted seat",
      "Filters with counts, soonest trip first: My rides has Upcoming / Past / Cancelled, Riders has To reply / Accepted / Closed with a badge for requests waiting on a reply, and My trips has Pending / Accepted / Closed",
      "Installable web app (PWA): Add to Home Screen opens it full screen with its own icon, an Install button on Android and Chrome, an offline page, and a service worker that never caches private data",
      "In-app feedback from the photo menu: saved under the same pseudonymous hash as the events (never the username), limited to 5 an hour, and the app says so if it couldn’t be saved",
      "Password reset with one-time recovery codes stored as scrypt hashes; 10 failed sign-ins per account and 100 attempts per network every 15 minutes",
      "Scan-free DynamoDB design: each search reads 3–5 date partitions of one index, then ranks in memory",
      "83 unit tests + 66 Playwright checks on desktop, phone and 360 px screens for every pull request, with accessibility scans and seeded random “monkey” testing",
      "Claude Code QA agent’s first run found 6 bugs, including a privacy leak; all fixed with regression tests",
      "Interactive 3D hero drawn by a hand-written canvas renderer under a strict Content Security Policy",
    ],
    metrics: [
      { value: "0→98%", label: "nearby rides found vs the old text search · 0% wrong-direction matches" },
      { value: "149", label: "automated tests per pull request · 3 screen sizes" },
      { value: "3.1 ms", label: "p95 ranked search over 5,000 rides (in-memory store)" },
    ],
    stack: ["Node.js", "Express", "DynamoDB", "Amazon S3", "AWS IAM", "GeoNames", "Playwright", "GitHub Actions", "Claude Code", "Render"],
    flow: ["Pick towns from 17,112 US places", "Rank: route, nearby, on the way", "Request a seat", "Driver accepts; seat reserved in one transaction", "Private chat until 12 h after departure"],
    links: {
      demo: "https://ride-along-rabh.onrender.com/",
    },
  },
  {
    id: "portfolio-chatbot",
    title: "Ask about Prithvi",
    category: "llm",
    accent: "#8f7cff",
    art: "retrieval-orbit",
    tagline: "Grounded in my own notes",
    summary:
      "A retrieval-grounded chatbot that answers questions about my work, using BM25 over my portfolio and notes, served from AWS Lambda with Groq.",
    details:
      "Ask it anything about my projects, experience or skills. Each question goes to an AWS Lambda Function URL that ranks 52 knowledge sections with BM25 and sends only the best few to a Groq model, with rules to answer strictly from that knowledge and say so when it doesn’t know. The function picks the best currently available Groq model every hour and falls back to a smaller one when rate-limited. The portfolio section of the knowledge is generated from this site’s own data, so the bot and the page never disagree. Questions it can’t answer are logged to CloudWatch, showing what to add next.",
    note:
      "Answer time comes from 3 live requests to a warm function on December 14, 2026; it is a spot check, not a load test. The knowledge base is kept private because it holds resume and transcript details.",
    highlights: [
      "52 knowledge sections from 6 Markdown files, ranked with BM25 plus stemming and synonyms",
      "Each prompt is capped at 8 sections and 9,000 characters (about 2–3k tokens) to stay within Groq’s free tier",
      "Chooses the best currently available Groq model hourly and falls back to a smaller one if rate-limited or retired",
      "Grounding rules: answers only from its knowledge and never invents numbers, dates or employers",
      "Abuse protection: origin check, 20 questions per visitor per 10 minutes, 500-character questions, last 6 turns only",
      "Unanswered questions logged to CloudWatch (30-day retention) to guide what to add",
      "Knowledge regenerated from this site’s data.js and synced to a private S3 bucket with one command",
      "Deploy script creates the S3 bucket, IAM role, Lambda and public URL; 11 unit tests",
    ],
    metrics: [
      { value: "52", label: "knowledge sections · BM25 sends at most 8 per question" },
      { value: "1.0–1.5 s", label: "answer time · 3 live requests, warm" },
      { value: "20", label: "questions per visitor per 10 minutes · abuse limit" },
    ],
    stack: ["AWS Lambda", "Groq", "BM25", "Node.js", "Amazon S3", "CloudWatch", "AWS IAM"],
    flow: ["Visitor asks a question", "Origin and rate-limit checks", "BM25 picks relevant sections", "Groq answers from them only", "Unanswered questions logged"],
    links: {
      demo: "https://prithvihl.github.io/#chat",
    },
  },
  {
    id: "codeatlas",
    title: "CodeAtlas",
    category: "llm",
    accent: "#19c48a",
    art: "assets/art/codeatlas.svg",
    tagline: "Ask a codebase. Check the source.",
    summary:
      "AST-aware Q&A over public GitHub repositories, with complete function/class evidence and commit-pinned citations.",
    details:
      "Import a public repository, ask a question and inspect the full matching function or class. The hosted TypeScript app combines AST-aware chunks, BM25 and hashed vectors with Groq answers and an explicit evidence fallback. Google OAuth protects temporary browser workspaces. Real semantic embeddings and Qdrant remain in a separate local LangGraph engine.",
    note:
      "The 16.2% gain measures AST + BM25 lexical retrieval against fixed-line chunks. The full web evidence path scored 0.260 MRR@10, below the 0.393 baseline. Exact-source recovery is not AI answer accuracy; latency is local and excludes HTTP and LLM generation.",
    highlights: [
      "281/291 exact source-body and line-span recoveries, checked with separate Python and TypeScript parsers",
      "5,000 CodeSearchNet-derived test queries across five languages; 1,000 code candidates per language",
      "Lexical component ablation: MRR@10 0.393 → 0.457 (+16.2%)",
      "Complete named declarations, commit-pinned links and clear excerpt fallbacks",
      "53 web + 10 engine tests passed; reproducible protocol and per-query results published",
    ],
    metrics: [
      { value: "96.6%", label: "exact-source recovery · 291 lookups" },
      { value: "+16.2%", label: "lexical MRR@10 · 5,000 queries" },
      { value: "3.6 ms", label: "local retrieval p95 · no HTTP / LLM" },
    ],
    stack: ["TypeScript", "Tree-sitter", "BM25", "Groq", "LangGraph (local)", "Qdrant (local)", "Render"],
    flow: ["Public GitHub repo", "AST source snapshot", "Rank + resolve declaration", "Groq or evidence fallback", "Commit-pinned source"],
    links: {
      demo: "https://codeatlas-rag.onrender.com",
      code: "https://github.com/PrithviHL/rag-over-codebase/tree/feature/render-public-app",
      evaluation: "https://github.com/PrithviHL/rag-over-codebase/blob/feature/render-public-app/code/ts/benchmarks/web-evaluation/README.md",
    },
  },
  {
    id: "spanscope",
    title: "Spanscope",
    category: "llm",
    accent: "#4c8dff",
    art: "assets/art/spanscope.svg",
    tagline: "Live observability for LLM apps",
    summary:
      "Ingests OpenTelemetry GenAI traces and shows latency, errors and cost per model in real time, with a one-click incident simulator.",
    details:
      "A self-hosted dashboard for teams running LLM features. Any OpenTelemetry SDK can send traces to it; it validates and prices every call, then serves a live overview, a trace explorer and per-model comparisons. Storage is pluggable: an in-memory ring buffer for the free demo, or ClickHouse, where the analytics run as SQL. CI checks both backends return identical numbers.",
    highlights: [
      "OTLP/HTTP JSON ingest with validation and per-IP rate limiting",
      "Load-tested on one Node process: 52,700 spans/s into ClickHouse, 436,000 in memory, 0 dropped",
      "ClickHouse storage with day partitions, TTL, SQL percentiles and 3.8× compression",
      "Safety evaluators (toxicity, faithfulness, PII) benchmarked on 860 held-out human-labelled tweets: toxicity F1 0.02 → 0.52 at 88% precision",
      "58 TypeScript + 15 Python tests in CI, with parity tests against a real ClickHouse",
    ],
    metrics: [
      { value: "52.7k", label: "spans/s into ClickHouse" },
      { value: "436k", label: "spans/s in memory" },
      { value: "88%", label: "precision of toxicity flags, 860 unseen tweets" },
    ],
    stack: ["TypeScript", "Hono", "ClickHouse", "OpenTelemetry", "Python", "Docker", "GitHub Actions"],
    flow: ["LLM app + OTel SDK", "/v1/traces ingest", "Validate & price", "Memory or ClickHouse", "Live dashboard"],
    links: {
      demo: "https://spanscope-llm-observability-dashboard.onrender.com/",
      code: "https://github.com/PrithviHL/Spanscope-LLM-observability-dashboard",
      evaluation: "https://github.com/PrithviHL/Spanscope-LLM-observability-dashboard#performance-and-accuracy",
    },
  },
  {
    id: "tinyml",
    title: "SayWatt",
    category: "systems",
    accent: "#ff5c8a",
    art: "assets/art/tinyml.svg",
    tagline: "Say it. It switches. Offline voice control on a $5 chip",
    note: "I know this isn't a complex or a really cool project, but it is a simple solution for an offline command system that you can incorporate in your house to turn off lights, open and close blinds and similar actions without an internet connection.",
    summary:
      "Offline voice commands for the home: 26 spoken commands recognised on a $5 ESP32 to switch lights, open blinds and more, with no internet.",
    details:
      "A 28-class keyword model (26 commands plus noise and unknown) runs entirely on the ESP32, listening continuously through an INMP441 I²S microphone and showing results on an SH1106 OLED. It was trained in Edge Impulse on Google's Speech Commands dataset plus synthetic voices for “turn on”, “turn off”, “open” and “close”. The live demo runs the same C++ (MFCC, TensorFlow Lite Micro kernels, int8 model) compiled to WebAssembly, so your audio never leaves your device.",
    highlights: [
      "26 commands: lights (on/off, brightness 1–9), blinds, robot moves, yes/no",
      "11,200-clip dataset: Google Speech Commands + 2,368 synthetic clips from 30 voices, speaker-disjoint split",
      "0% false triggers on background noise; 92% precision when it acts (44% confidence threshold)",
      "Firmware 461 KB flash (35%) and 31 KB RAM; ~12 ms per inference (Edge Impulse estimate)",
      "Same model in the browser: 119 KB of WebAssembly, ~8 ms per word",
    ],
    metrics: [
      { value: "74%", label: "accuracy, 28 classes, unseen speakers" },
      { value: "92%", label: "precision when it acts" },
      { value: "0%", label: "false triggers on background noise" },
    ],
    stack: ["C++", "Edge Impulse", "TensorFlow Lite Micro", "ESP32", "Python", "WebAssembly", "Docker"],
    flow: ["INMP441 mic", "250 ms slices", "MFCC 13×66", "int8 CNN, 28 classes", "Light · blinds · OLED"],
    links: {
      demo: "voice/",
      video: "https://drive.google.com/drive/folders/1DJyjVCoRY8r977VBq4hr7fjYT17MtLwN?usp=sharing",
      code: "https://github.com/PrithviHL/SayWatt-Real-Time-Voice-Command-Recognition-on-ESP32",
      evaluation: "https://github.com/PrithviHL/SayWatt-Real-Time-Voice-Command-Recognition-on-ESP32#how-well-it-works",
    },
  },
  {
    id: "rolecraft",
    title: "RoleCraft",
    category: "systems",
    accent: "#32c9a4",
    art: "assets/art/rolecraft.svg",
    tagline: "Local Word resume tailoring and hiring outreach",
    summary:
      "Upload an editable DOCX, add a job description and hiring-team names, and get one ZIP with a tailored Word resume, outreach drafts, and review notes.",
    details:
      "An eight-node n8n workflow uses a local Python service to edit the original Word template, prioritizing matching skills and ranking existing experience bullets and projects while preserving headings, indentation, links, and verified claims. Two structured Ollama calls generate role metadata, review notes, and outreach drafts. The public Render demo includes a complete fictional sample ZIP.",
    highlights: [
      "Local Ollama inference for real applications",
      "DOCX-only upload with the original Word styles and source wording preserved",
      "One ZIP with the editable Word resume, outreach drafts, and review notes",
      "Human review before sending outreach",
    ],
    metrics: [
      { value: "8", label: "workflow nodes" },
      { value: "2", label: "task-specific model calls" },
      { value: "1", label: "form submission" },
    ],
    stack: ["n8n", "Ollama", "Qwen2.5", "Python", "JavaScript", "Docker", "Render"],
    flow: ["DOCX form", "Word template tailoring", "Local Ollama drafts", "Validation", "Application ZIP"],
    links: {
      demo: "https://rolecraft-atr5.onrender.com/",
      code: "https://github.com/PrithviHL/rolecraft",
    },
  },
  {
    id: "beatnet",
    title: "BeatNet ECG Pipeline",
    category: "medical",
    accent: "#ff5c8a",
    tagline: "AI that catches missing heartbeats",
    summary:
      "Fiducial detection and arrhythmia classification on single-lead 30-second ECG, built with Aventusoft through UF's IPPD program.",
    details:
      "An industry-sponsored pipeline that locates the P, Q, R, S and T points of every heartbeat and classifies arrhythmias from a single ECG lead. The work spanned a 1D U-Net for fiducials, CNN-LSTM classifiers and a transformer-based ECG foundation model, with models exported to TensorFlow Lite and deployed on AWS SageMaker.",
    highlights: [
      "PQRST fiducial detection with a 1D U-Net",
      "Arrhythmia classification with CNN-LSTM and an ECG foundation model",
      "Trained and evaluated on MIT-BIH",
      "Exported to TensorFlow Lite; deployed on AWS SageMaker",
    ],
    metrics: [
      { value: "94%", label: "detection accuracy" },
      { value: "30 s", label: "single-lead ECG" },
      { value: "PQRST", label: "fiducials located" },
    ],
    stack: ["PyTorch", "TensorFlow Lite", "1D U-Net", "ECG-FM", "MIT-BIH", "SageMaker"],
    flow: ["Single-lead ECG", "Filter & segment", "1D U-Net fiducials", "Arrhythmia classifier", "TFLite · SageMaker"],
    links: {},
  },
  {
    id: "mri",
    title: "MRI Super-Resolution",
    category: "medical",
    accent: "#b9a8ff",
    tagline: "Sharper scans from multiple images",
    summary:
      "A residual CNN with attention that reconstructs higher-resolution MRI from multiple low-resolution images, with a Gradio demo.",
    details:
      "Trains a residual convolutional network with attention on UF's HiPerGator supercomputer to fuse multiple low-resolution MRI slices into one sharper image, evaluated with PSNR and SSIM and wrapped in an interactive Gradio demo.",
    highlights: [
      "Residual CNN with attention for multi-image fusion",
      "Trained on UF HiPerGator GPUs",
      "Interactive Gradio demo for side-by-side comparison",
    ],
    metrics: [
      { value: "25.15 dB", label: "PSNR" },
      { value: "0.70", label: "SSIM" },
      { value: "GPU", label: "HiPerGator training" },
    ],
    stack: ["PyTorch", "Gradio", "HiPerGator"],
    flow: ["Low-res MRI set", "Residual blocks", "Attention fusion", "Upsampling", "High-res scan"],
    links: {},
  },
  {
    id: "vqa",
    title: "Multimodal Medical VQA",
    category: "medical",
    accent: "#2fe0a0",
    tagline: "Answering questions about radiology images",
    summary:
      "Three image–text fusion architectures for visual question answering on VQA-RAD, written up as an IEEE-format paper.",
    details:
      "Compares three novel ways to fuse radiology images with clinical questions. Adaptive Modality Weighting, which learns how much to trust each modality per question, gave the best accuracy.",
    highlights: [
      "Three novel image–text fusion architectures",
      "Adaptive Modality Weighting learns per-question modality trust",
      "IEEE-format paper",
    ],
    metrics: [
      { value: "62.41%", label: "accuracy (from 60.82%)" },
      { value: "3", label: "fusion architectures" },
      { value: "VQA-RAD", label: "benchmark" },
    ],
    stack: ["PyTorch", "Transformers"],
    flow: ["Radiology image", "Vision encoder", "Question encoder", "Adaptive fusion", "Answer"],
    links: {},
  },
  {
    id: "mesh",
    title: "Point in 3D Mesh",
    category: "systems",
    accent: "#ffcc4d",
    tagline: "Is this point inside the shape?",
    summary:
      "Robust point containment for triangle meshes, accelerated with a bounding volume hierarchy in C++17.",
    details:
      "Casts rays from the query point and counts triangle crossings with the Möller–Trumbore test, voting across three random directions to survive rays that graze edges. A generalized winding number fallback handles meshes with holes, and a median-split BVH makes queries fast.",
    highlights: [
      "Ray casting with Möller–Trumbore and 3-ray voting",
      "Generalized winding number for meshes with holes",
      "Median-split BVH acceleration",
    ],
    metrics: [
      { value: "95×", label: "faster with BVH" },
      { value: "40,000", label: "test points" },
      { value: "100%", label: "agreement with ground truth" },
    ],
    stack: ["C++17", "BVH", "Computational geometry"],
    flow: ["Query point", "BVH traversal", "Ray–triangle tests", "Parity vote", "Inside / outside"],
    links: { code: "https://github.com/PrithviHL/point-in-3D-mesh" },
  },
  {
    id: "reward",
    title: "Reward Signal Evaluation",
    category: "llm",
    accent: "#9085e9",
    tagline: "Can you trust your reward model?",
    summary:
      "A framework that benchmarks preference and reward models and surfaces label-quality issues in their training data.",
    details:
      "Evaluates reward and preference models side by side and flags suspicious labels in preference datasets, so problems in the training signal are visible before they shape a model.",
    highlights: [
      "Benchmarks multiple reward / preference models",
      "Flags label-quality issues in training data",
      "Built on Hugging Face models and datasets",
    ],
    metrics: [
      { value: "RLHF", label: "signal auditing" },
      { value: "multi", label: "model comparison" },
      { value: "label", label: "quality checks" },
    ],
    stack: ["Python", "PyTorch", "Hugging Face"],
    flow: ["Preference data", "Reward models", "Agreement analysis", "Label checks", "Report"],
    links: {},
  },
];

export const JOURNEY = [
  {
    when: "2025 – 2026",
    title: "AI/ML Engineer Intern",
    org: "Aventusoft",
    text: "Shipped ECG deep learning for arrhythmia classification and PQRST detection: 1D U-Net, CNN-LSTM and an ECG foundation model, deployed with TensorFlow Lite and AWS SageMaker.",
  },
  {
    when: "2024 – 2026",
    title: "M.S. Artificial Intelligence Systems",
    org: "University of Florida",
    text: "Medical imaging, multimodal learning, LLM systems and evaluation; IPPD industry project with Aventusoft.",
  },
  {
    when: "2023 – 2024",
    title: "Software Engineer in Test",
    org: "Huron Consulting Group",
    text: "Automated 120+ Salesforce test workflows and kept releases from breaking.",
  },
  {
    when: "Jan 2023 – Jun 2023",
    title: "Machine Learning Engineer Intern",
    org: "YBI Foundation",
    text: "Machine learning engineering internship.",
  },
  {
    when: "2019 – 2023",
    title: "B.E. Information Science and Engineering",
    org: "Visvesvaraya Technological University",
    text: "Undergraduate degree in information science and engineering.",
  },
];

export const SKILLS = [
  "Python", "PyTorch", "TensorFlow", "TypeScript", "RAG", "LangGraph", "LLM evals",
  "OpenTelemetry", "ClickHouse", "Hugging Face", "Transformers", "AWS", "SageMaker",
  "Bedrock", "Docker", "Kubernetes", "FastAPI", "React", "Next.js", "Neo4j", "Qdrant",
  "PostgreSQL", "Redis", "Kafka", "Spark", "MLflow", "Airflow", "CUDA", "TF Lite",
  "C++", "ESP32", "Gradio", "scikit-learn", "XGBoost", "Claude API", "GitHub Actions",
];

export const CERTIFICATIONS = [
  "AWS Certified Solutions Architect",
  "Google Cloud Generative AI Leader",
  "AWS Bedrock Agents",
  "NVIDIA DLI: Generative AI with Diffusion Models",
];
