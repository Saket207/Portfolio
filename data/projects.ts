/* Every project is a chapter of Issue #207.
 * Each chapter has a story told in 3D "beats" (problem → why it hurts → the build → the result).
 * A beat is a small set of props on a toon-shaded stage; see components/story/Props.tsx. */

export type Vec3 = [number, number, number];

export type PropType =
  | "person" | "house" | "building" | "desk" | "laptop" | "phone" | "screen" | "cabinet" | "door"
  | "ladder" | "clock" | "field" | "crops" | "sun" | "cloud" | "satellite" | "tower" | "chain"
  | "coins" | "vault" | "sack" | "box" | "qr" | "tube" | "conveyor" | "radar" | "dial" | "orbs"
  | "qubits" | "wave" | "tree" | "book" | "gate" | "led" | "chest" | "rocket" | "form" | "puzzle"
  | "stones" | "modules" | "bars" | "shield" | "stamp" | "paper" | "map" | "pin" | "envelope"
  | "chat" | "scanner" | "lock" | "truck" | "strip" | "stars" | "label" | "machine" | "wallet"
  | "loop" | "hospital" | "portal";

export type Anim =
  | "idle" | "talk" | "celebrate" | "sad" | "walk" | "sleep" | "spin" | "bob" | "pulse" | "shake"
  | "float" | "fall" | "grow" | "wilt" | "orbit" | "slide" | "flash" | "pop";

export type Prop = {
  t: PropType;
  p?: Vec3;
  r?: number; // rotation around Y, radians
  s?: number; // uniform scale
  c?: string; // main colour
  a?: Anim;
  n?: number; // count (orbs, coins, crops...)
  v?: number; // a value, e.g. dial fill 0..1, ladder missing rungs
  label?: string;
  img?: string; // texture for "screen"
  hair?: string;
  skin?: string;
};

export type Env = "day" | "night" | "dusk" | "lab" | "space" | "office";

export type Beat = {
  tag: "THE PROBLEM" | "WHY IT HURTS" | "THE BUILD" | "THE RESULT" | "THE TWIST";
  title: string;
  caption: string;
  bubble?: { who: string; text: string };
  sfx?: string;
  env: Env;
  cam?: Vec3;
  props: Prop[];
};

export type Project = {
  id: string;
  num: number;
  name: string;
  chapter: string;
  oneLiner: string;
  category: string;
  featured: boolean;
  repo: string;
  /** A site people can open right now. kind "tour" = click-through tour, not the full app. */
  live?: { url: string; kind: "app" | "demo" | "tour" };
  /** Full demo video with voice. */
  video?: string;
  accent: string;
  stack: string[];
  metrics: { k: string; v: string }[];
  highlights: string[];
  image: { src: string; real: boolean; alt: string };
  gallery?: { src: string; alt: string }[];
  reel?: string;
  badge?: string;
  beats: Beat[];
};

const TEAL = "#00C2A8";
const AMBER = "#FFB020";
const CORAL = "#FF4D6D";
const BLUE = "#3D5AFE";
const INK = "#1b1e27";
const PAPER = "#F2EFE6";
const GREEN = "#3FB950";
const PURPLE = "#8b5cf6";

export const projects: Project[] = [
  /* ───────────────────────────── 1. NeuroSense ───────────────────────────── */
  {
    id: "neurosense",
    num: 1,
    name: "NeuroSense",
    chapter: "The Silent Signals",
    oneLiner: "AI early screening for Alzheimer's and dementia from a person's voice, in 8 Indian languages.",
    category: "AI · Healthcare",
    featured: true,
    repo: "https://github.com/Saket207/NeuroSense",
    video: "https://cdn.jsdelivr.net/gh/Saket207/NeuroSense@a56f963488fab4553b263157abf0a4bac6a5ef6a/docs/demo.mp4",
    accent: TEAL,
    stack: ["React", "TypeScript", "FastAPI", "PyTorch", "PennyLane", "Faster-Whisper", "Supabase", "Flutter"],
    metrics: [
      { k: "Speech biomarkers", v: "22" },
      { k: "Indian languages", v: "8" },
      { k: "Qubits in the model", v: "8" },
    ],
    highlights: [
      "Extracts 22 acoustic speech biomarkers (jitter, shimmer, pitch, pauses) using multilingual Whisper speech recognition in 8 Indian languages.",
      "Scores Alzheimer's and dementia risk with a PyTorch + 8-qubit quantum-classical hybrid model; Monte Carlo Dropout flags uncertain cases instead of guessing.",
      "Offline-first web and Flutter apps with async FastAPI jobs, Supabase Realtime and a clinician dashboard that exports PDF reports.",
    ],
    image: { src: "/img/projects/neurosense-illustration.webp", real: false, alt: "Illustration of the NeuroSense risk dial and clinician dashboard" },
    beats: [
      {
        tag: "THE PROBLEM",
        title: "Grandma Lakshmi loses the thread",
        caption: "A cosy village home. Lakshmi is telling her grandson a story, and the words just… stop.",
        bubble: { who: "Lakshmi", text: "Wait… what was I saying? Did I ask you this already?" },
        sfx: "…?",
        env: "dusk",
        props: [
          { t: "house", p: [-3.2, 0, -2.5], s: 1.3, c: AMBER },
          { t: "person", p: [-0.9, 0, 0], r: 0.5, c: PURPLE, hair: "#d9d9d9", a: "talk", s: 0.95 },
          { t: "person", p: [1.1, 0, 0.3], r: -0.6, c: TEAL, a: "idle", s: 0.7 },
          { t: "orbs", p: [-0.9, 2.6, 0], n: 3, c: "#ffffff", a: "float", s: 0.5 },
          { t: "tree", p: [3.4, 0, -2], s: 1.1, c: GREEN },
        ],
      },
      {
        tag: "WHY IT HURTS",
        title: "Help is far away, and expensive",
        caption: "Alzheimer's hides in small changes in speech and memory, years before anyone notices. Brain scans live in big city hospitals.",
        bubble: { who: "Grandson", text: "The hospital is 80 km away… and the scan costs how much?!" },
        sfx: "₹₹₹",
        env: "day",
        cam: [0, 4, 11],
        props: [
          { t: "hospital", p: [1.6, 0, -2.4], s: 1.2, c: "#ffffff" },
          { t: "machine", p: [-2.4, 0, 0], s: 1.1, c: "#dfe6ee", a: "pulse" },
          { t: "label", p: [-2.4, 3.1, 0], label: "MRI", c: CORAL },
          { t: "person", p: [3.6, 0, 1.4], r: -0.9, c: TEAL, a: "sad", s: 0.7 },
        ],
      },
      {
        tag: "THE BUILD",
        title: "Her voice becomes data",
        caption: "She speaks into a phone. The voice turns into a waveform, splits into 22 biomarkers, and passes through an 8-qubit quantum-classical model.",
        bubble: { who: "NeuroSense", text: "Listening in Kannada… 22 signals found." },
        sfx: "WHIRR!",
        env: "lab",
        props: [
          { t: "phone", p: [-3.6, 1.3, 0], s: 1.3, c: INK, a: "bob" },
          { t: "wave", p: [-1.6, 1.4, 0], s: 1, c: TEAL },
          { t: "orbs", p: [0.6, 1.4, 0], n: 22, c: AMBER, a: "orbit", s: 1 },
          { t: "qubits", p: [0.6, 1.4, 0], n: 8, c: BLUE, a: "spin", s: 1.2 },
          { t: "dial", p: [3.6, 1.4, 0], v: 0.62, c: CORAL, s: 1.1 },
        ],
      },
      {
        tag: "THE RESULT",
        title: "Early screening, in her own language",
        caption: "The doctor sees a radar of memory and speech over time, a PDF report, and data that syncs when the internet comes back.",
        bubble: { who: "Doctor", text: "We caught it early. Let's start care now." },
        sfx: "WHOOSH!",
        env: "day",
        props: [
          { t: "screen", p: [0, 1.9, -1], s: 1.25, img: "/img/projects/neurosense-illustration.webp" },
          { t: "radar", p: [-3.6, 1.4, 0.6], s: 0.9, c: TEAL, a: "spin" },
          { t: "cloud", p: [3.6, 3.2, 0], s: 0.9, c: "#ffffff", a: "float" },
          { t: "person", p: [3.2, 0, 1.3], r: -0.4, c: "#ffffff", a: "celebrate", s: 0.85 },
        ],
      },
    ],
  },

  /* ───────────────────────────── 2. Nirnaya.ai ───────────────────────────── */
  {
    id: "nirnaya",
    num: 2,
    name: "Nirnaya.ai",
    chapter: "The Quiet Exit",
    oneLiner: "Predicts which employees might quit, explains why, and suggests a fix that follows company policy.",
    category: "AI · HR Tech",
    featured: true,
    repo: "https://github.com/Saket207/nirnaya-ai",
    live: { url: "https://nirnaya-hr.vercel.app", kind: "app" },
    video: "https://cdn.jsdelivr.net/gh/Saket207/nirnaya-ai@main/docs/demo.mp4",
    accent: AMBER,
    stack: ["React", "FastAPI", "XGBoost", "SHAP", "ChromaDB", "Groq", "PostgreSQL"],
    metrics: [
      { k: "Prediction accuracy", v: "~84%" },
      { k: "Explainability", v: "SHAP / person" },
      { k: "Policy Q&A", v: "RAG + citations" },
    ],
    highlights: [
      "Predicts employee attrition with XGBoost at about 84% accuracy, with per-employee SHAP explanations of what pushes risk up or down.",
      "RAG-based HR policy Q&A over ChromaDB and Groq that cites the exact policy section it used.",
      "Recommends policy-compliant actions and generates a 30-60-90 day onboarding path for new hires.",
    ],
    image: { src: "/img/projects/nirnaya-illustration.webp", real: false, alt: "Illustration of the Nirnaya.ai risk badge and SHAP bars" },
    beats: [
      {
        tag: "THE PROBLEM",
        title: "The last light in the office",
        caption: "Priya is the team's star engineer. Her lamp is the only one on. The clock spins through overtime, and the promotion ladder is missing rungs.",
        bubble: { who: "Priya", text: "Another late night. Another 'maybe next cycle'." },
        sfx: "TICK TOCK",
        env: "night",
        props: [
          { t: "desk", p: [-0.6, 0, 0], s: 1 },
          { t: "laptop", p: [-0.6, 1.05, 0.1], s: 0.8 },
          { t: "person", p: [-0.6, 0, 1.1], r: Math.PI, c: CORAL, a: "sad", s: 0.85 },
          { t: "clock", p: [-0.6, 3.2, -1.4], a: "spin", s: 0.9 },
          { t: "ladder", p: [2.8, 0, -0.6], v: 3, c: AMBER, s: 1.1 },
        ],
      },
      {
        tag: "WHY IT HURTS",
        title: "Nobody sees it coming",
        caption: "She walks toward the glowing EXIT. HR only finds out at the exit interview. Attendance, reviews and pay sit in three locked cabinets.",
        bubble: { who: "Arjun (HR)", text: "Wait… why?! Nobody told us!" },
        sfx: "SLAM!",
        env: "office",
        props: [
          { t: "door", p: [2.6, 0, -1.2], s: 1.2, c: GREEN, a: "pulse" },
          { t: "person", p: [1.2, 0, 0], r: 1.2, c: CORAL, a: "walk", s: 0.85 },
          { t: "person", p: [-1.2, 0, 1], r: 0.5, c: BLUE, a: "shake", s: 0.85 },
          { t: "cabinet", p: [-3.8, 0, -1.4], c: "#9aa4b2" },
          { t: "cabinet", p: [-2.8, 0, -1.4], c: "#9aa4b2" },
          { t: "cabinet", p: [-1.8, 0, -1.4], c: "#9aa4b2" },
        ],
      },
      {
        tag: "THE BUILD",
        title: "Rewind, merge, explain",
        caption: "The cabinets open and their data merges. XGBoost trees grow from it, and SHAP bars show exactly why the risk is 78%.",
        bubble: { who: "Nirnaya.ai", text: "Risk 78%. Overtime ↑ and promotion lag ↑. Fair pay ↓." },
        sfx: "ZWOOP!",
        env: "lab",
        props: [
          { t: "orbs", p: [-3.4, 1.6, 0], n: 3, c: AMBER, a: "orbit", s: 0.8 },
          { t: "tree", p: [-1.2, 0, -0.5], s: 1.1, c: TEAL, a: "grow" },
          { t: "tree", p: [0.2, 0, -1.4], s: 0.9, c: TEAL, a: "grow" },
          { t: "bars", p: [2.6, 0.3, 0], n: 5, s: 1 },
          { t: "label", p: [2.6, 3.4, 0], label: "RISK 78%", c: CORAL },
        ],
      },
      {
        tag: "THE RESULT",
        title: "Priya turns around",
        caption: "The AI suggests an action, the handbook opens to the exact policy section, and Priya stays. New hires get a 30-60-90 day path.",
        bubble: { who: "Priya", text: "A real growth plan? Okay… I'm staying." },
        sfx: "YES!",
        env: "office",
        props: [
          { t: "screen", p: [0, 1.9, -1], s: 1.25, img: "/img/projects/nirnaya-illustration.webp" },
          { t: "book", p: [-3.6, 1, 0.4], s: 1, c: BLUE, a: "float" },
          { t: "person", p: [3.4, 0, 1], r: -0.5, c: CORAL, a: "celebrate", s: 0.85 },
          { t: "stones", p: [0, 0, 2.4], n: 3, c: AMBER },
        ],
      },
    ],
  },

  /* ───────────────────────────── 3. InsureChain ───────────────────────────── */
  {
    id: "insurechain",
    num: 3,
    name: "InsureChain",
    chapter: "The Farmer and the Drought",
    oneLiner: "Parametric crop insurance that pays farmers automatically when satellites confirm a drought.",
    category: "AI · Blockchain",
    featured: true,
    repo: "https://github.com/Saket207/InsureChain",
    live: { url: "https://insurechain-app.vercel.app", kind: "tour" },
    video: "https://cdn.jsdelivr.net/gh/Saket207/InsureChain@main/docs/demo.mp4",
    accent: CORAL,
    stack: ["React", "Flask", "XGBoost", "Solidity", "Hardhat", "Chainlink", "Firebase"],
    metrics: [
      { k: "Claim time", v: "months → minutes" },
      { k: "Trigger", v: "NASA / NDVI data" },
      { k: "Risk pricing", v: "XGBoost by district" },
    ],
    highlights: [
      "Parametric crop insurance on Ethereum: Chainlink oracles feed NASA weather and NDVI satellite data, and payouts trigger automatically.",
      "XGBoost district-level risk scoring prices each farmer's premium from a risk heatmap.",
      "MetaMask-based policy deployment, so every policy is a transparent on-chain contract.",
    ],
    image: { src: "/img/projects/insurechain-illustration.webp", real: false, alt: "Illustration of an InsureChain policy card and payout" },
    badge: "Sequel to GrainLoop",
    beats: [
      {
        tag: "THE PROBLEM",
        title: "The sky turns orange",
        caption: "Ramu's field was green last week. Then the sun scorched it. Crops wilt and the soil splits.",
        bubble: { who: "Ramu", text: "My whole season… gone." },
        sfx: "CRACK!",
        env: "dusk",
        props: [
          { t: "field", p: [0, 0, -0.5], s: 1.2, c: "#b8864b" },
          { t: "crops", p: [0, 0, -0.5], n: 18, a: "wilt", c: "#a3a34a" },
          { t: "sun", p: [3.4, 4.2, -3], s: 1.3, c: "#ff7a1a", a: "pulse" },
          { t: "person", p: [-2.8, 0, 1.6], r: 0.5, c: AMBER, a: "sad", s: 0.85, hair: "#222" },
        ],
      },
      {
        tag: "WHY IT HURTS",
        title: "Claim pending… forever",
        caption: "The insurance office is a maze of paper piles and stamps. The calendar flips, month after month.",
        bubble: { who: "Clerk", text: "Claim pending. Come back next month." },
        sfx: "STAMP STAMP",
        env: "office",
        props: [
          { t: "desk", p: [0.4, 0, -0.4], s: 1.1 },
          { t: "paper", p: [0, 1.1, -0.4], n: 8, s: 1 },
          { t: "paper", p: [1, 1.1, -0.3], n: 5, s: 1 },
          { t: "stamp", p: [-0.9, 1.3, -0.2], c: CORAL, a: "bob" },
          { t: "clock", p: [0.4, 3.4, -1.6], a: "spin" },
          { t: "person", p: [-2.8, 0, 1.2], r: 0.7, c: AMBER, a: "sad", s: 0.85, hair: "#222" },
        ],
      },
      {
        tag: "THE BUILD",
        title: "A policy that pays itself",
        caption: "Ramu connects a wallet, the AI prices his premium, and his policy locks into the chain. A satellite and an oracle watch the weather.",
        bubble: { who: "Oracle", text: "NDVI dropped. Drought confirmed." },
        sfx: "BEEP-BOOP",
        env: "space",
        props: [
          { t: "chain", p: [-1.4, 1.2, 0], n: 4, c: BLUE },
          { t: "satellite", p: [2.4, 3.4, -1], s: 0.9, a: "orbit" },
          { t: "tower", p: [3.4, 0, 0.6], s: 1, c: TEAL, a: "pulse" },
          { t: "map", p: [-1.4, 0.02, 1.6], s: 1, c: GREEN },
          { t: "phone", p: [-4, 1.3, 0.8], s: 1, c: INK },
        ],
      },
      {
        tag: "THE RESULT",
        title: "KA-CHING, in minutes",
        caption: "The vault opens and coins slide down the chain straight into Ramu's wallet. Next season, the field grows back.",
        bubble: { who: "Ramu", text: "Paid already? No forms, no waiting!" },
        sfx: "KA-CHING!",
        env: "day",
        props: [
          { t: "screen", p: [0.4, 1.9, -1.2], s: 1.2, img: "/img/projects/insurechain-illustration.webp" },
          { t: "vault", p: [-3.6, 0, 0], s: 0.9, c: "#9aa4b2" },
          { t: "coins", p: [-1.8, 0.4, 1.2], n: 9, c: AMBER, a: "fall" },
          { t: "person", p: [3.4, 0, 1.2], r: -0.4, c: AMBER, a: "celebrate", s: 0.85, hair: "#222" },
          { t: "crops", p: [0, 0, 2.6], n: 8, a: "grow", c: GREEN, s: 0.7 },
        ],
      },
    ],
  },

  /* ───────────────────────────── 4. AURA ───────────────────────────── */
  {
    id: "aura",
    num: 4,
    name: "AURA",
    chapter: "Training Day, Again",
    oneLiner: "AI onboarding that compares a resume with the job, finds real skill gaps, and builds a personal roadmap.",
    category: "AI · EdTech",
    featured: true,
    repo: "https://github.com/Saket207/Aura",
    accent: BLUE,
    stack: ["React", "Flask", "spaCy", "Sentence-Transformers", "Firebase"],
    metrics: [
      { k: "Gap analysis", v: "resume ↔ job" },
      { k: "Reports", v: "radar · Gantt · heatmap" },
      { k: "Progress", v: "Firebase tracked" },
    ],
    highlights: [
      "Compares a new hire's resume with the job description using spaCy and Sentence-Transformers to find real skill gaps.",
      "Turns each gap into a learning roadmap with curated resources and live progress tracking in Firebase.",
      "Downloadable multi-page PDF reports with radar, Gantt and heatmap visualisations.",
    ],
    image: { src: "/img/projects/aura-still-5.webp", real: true, alt: "AURA role analysis dashboard (from the project README)" },
    gallery: [
      { src: "/img/projects/aura-still-5.webp", alt: "AURA role analysis dashboard" },
      { src: "/img/projects/aura-still-6.webp", alt: "AURA learning pathway" },
    ],
    reel: "aura",
    beats: [
      {
        tag: "THE PROBLEM",
        title: "Module 1 of 40: React Basics",
        caption: "Kabir already knows React. He's still stuck under a tower of 40 training modules, asleep in the first one.",
        bubble: { who: "Kabir", text: "Zzz… I've shipped three React apps…" },
        sfx: "ZZZ",
        env: "office",
        props: [
          { t: "modules", p: [1.6, 0, -0.8], n: 9, c: BLUE },
          { t: "person", p: [-1.4, 0, 0.8], r: 0.4, c: TEAL, a: "sleep", s: 0.85 },
          { t: "desk", p: [-1.4, 0, -0.2], s: 0.9 },
        ],
      },
      {
        tag: "WHY IT HURTS",
        title: "Everyone does all 40",
        caption: "One-size-fits-all onboarding. Weeks pass before new hires do real work.",
        bubble: { who: "Manager", text: "Rules are rules. Everyone does all 40." },
        sfx: "SIGH",
        env: "office",
        props: [
          { t: "person", p: [-1.6, 0, 0.6], r: 0.6, c: INK, a: "talk", s: 0.9 },
          { t: "clock", p: [1.4, 2.8, -1], a: "spin", s: 1.1 },
          { t: "label", p: [1.4, 4.6, -1], label: "WEEKS LOST", c: CORAL },
          { t: "modules", p: [3.6, 0, -1.6], n: 6, c: BLUE, s: 0.7 },
        ],
      },
      {
        tag: "THE BUILD",
        title: "Find the real gaps",
        caption: "The resume and job description fly into AURA. Skills become puzzle pieces: matches snap together, missing ones glow red.",
        bubble: { who: "AURA", text: "React ✓. GraphQL, Tailwind: gaps found." },
        sfx: "SNAP!",
        env: "lab",
        props: [
          { t: "paper", p: [-3.6, 1.6, 0], n: 1, s: 1.4, a: "float" },
          { t: "laptop", p: [-1.2, 0.8, 0], s: 1.4, a: "pulse" },
          { t: "puzzle", p: [2.2, 1.4, 0], n: 6, s: 1 },
        ],
      },
      {
        tag: "THE RESULT",
        title: "Skip the tower",
        caption: "The red gaps become stepping stones on a roadmap, a PDF report prints with a Gantt chart, and Kabir starts real work.",
        bubble: { who: "Kabir", text: "Two weeks to productive. ZOOM!" },
        sfx: "ZOOM!",
        env: "day",
        props: [
          { t: "screen", p: [0.6, 1.9, -1.2], s: 1.25, img: "/img/projects/aura-still-5.webp" },
          { t: "stones", p: [-1, 0, 2], n: 5, c: AMBER },
          { t: "person", p: [-3.6, 0, 1], r: 0.5, c: TEAL, a: "celebrate", s: 0.85 },
        ],
      },
    ],
  },

  /* ───────────────────────────── 5. URONEXA ───────────────────────────── */
  {
    id: "uronexa",
    num: 5,
    name: "URONEXA",
    chapter: "The Strip Doesn't Lie",
    oneLiner: "Computer-vision urinalysis: reads 10 biomarkers from a test-strip photo and anchors results on-chain.",
    category: "Vision · Blockchain · Health",
    featured: true,
    repo: "https://github.com/Saket207/UronexaFinal",
    live: { url: "https://uronexa.vercel.app", kind: "app" },
    video: "https://cdn.jsdelivr.net/gh/Saket207/UronexaFinal@main/docs/uronexa-demo.mp4",
    accent: PURPLE,
    stack: ["Python", "Flask", "OpenCV", "Solidity", "Hardhat", "Ethers.js", "IPFS"],
    metrics: [
      { k: "Biomarkers read", v: "10" },
      { k: "Risk score", v: "0–100" },
      { k: "Verification", v: "QR + Ethereum" },
    ],
    highlights: [
      "OpenCV pipeline reads 10 biomarker pads from a photo of a urine test strip and converts colours into values.",
      "Clinical risk scoring on top of the readings, with a voice assistant that reads results aloud.",
      "Results anchored on Ethereum and IPFS with QR-based verification and a tamper-proof audit trail.",
    ],
    image: { src: "/img/projects/uronexa-illustration.webp", real: false, alt: "Illustration of the URONEXA strip scan and risk dial" },
    beats: [
      {
        tag: "THE PROBLEM",
        title: "Squinting at colours",
        caption: "A lab technician holds a test strip against a colour chart. Two people read the same pad differently.",
        bubble: { who: "Technician", text: "Is that light green… or medium green?" },
        sfx: "HMMM",
        env: "lab",
        props: [
          { t: "strip", p: [0, 1.8, 0], s: 1.6, a: "bob" },
          { t: "person", p: [-2.6, 0, 0.6], r: 0.7, c: "#ffffff", a: "talk", s: 0.9 },
          { t: "person", p: [2.6, 0, 0.6], r: -0.7, c: "#ffffff", a: "shake", s: 0.9 },
        ],
      },
      {
        tag: "WHY IT HURTS",
        title: "Guesswork, on paper",
        caption: "Results guessed by eye, written on paper that can be lost or changed. The report slides under a coffee cup.",
        bubble: { who: "Meera", text: "Wait, which report is mine?" },
        sfx: "SPLASH",
        env: "office",
        props: [
          { t: "desk", p: [0, 0, -0.4], s: 1.1 },
          { t: "paper", p: [0, 1.1, -0.4], n: 6 },
          { t: "tube", p: [0.9, 1.4, -0.2], c: "#6b4423", s: 0.9 },
          { t: "person", p: [3, 0, 0.8], r: -0.7, c: PURPLE, a: "sad", s: 0.85 },
        ],
      },
      {
        tag: "THE BUILD",
        title: "Ten pads, ten numbers",
        caption: "A phone camera scans the strip, pad by pad. Ten readings lift off as badges and a 0–100 risk dial spins up.",
        bubble: { who: "URONEXA", text: "Glucose, protein, pH… all 10 read." },
        sfx: "SCAN!",
        env: "lab",
        props: [
          { t: "scanner", p: [-3, 1.2, 0], s: 1.1, a: "pulse" },
          { t: "strip", p: [-0.6, 1.4, 0], s: 1.4 },
          { t: "orbs", p: [1.4, 1.6, 0], n: 10, c: PURPLE, a: "orbit", s: 0.9 },
          { t: "dial", p: [3.6, 1.4, 0], v: 0.35, c: TEAL },
        ],
      },
      {
        tag: "THE RESULT",
        title: "Locked, verifiable, spoken",
        caption: "The result is minted on-chain, a QR receipt prints, and a doctor decodes it from the transaction ID. The assistant reads it aloud.",
        bubble: { who: "Doctor", text: "Verified on-chain. Nobody changed this report." },
        sfx: "LOCKED!",
        env: "day",
        props: [
          { t: "screen", p: [0.4, 1.9, -1.2], s: 1.2, img: "/img/projects/uronexa-illustration.webp" },
          { t: "chain", p: [-3.4, 1.1, 0.6], n: 3, c: BLUE, s: 0.8 },
          { t: "qr", p: [3.4, 1.5, 0.6], s: 1, a: "spin" },
          { t: "wave", p: [0.4, 0.4, 1.8], s: 0.7, c: PURPLE },
        ],
      },
    ],
  },

  /* ───────────────────────────── 6. Quest for TeamID ───────────────────────────── */
  {
    id: "quest-for-teamid",
    num: 6,
    name: "Quest for TeamID",
    chapter: "The Boring Form",
    oneLiner: "A gamified team-registration platform for DSCE's PhestoMatrix maths fest.",
    category: "Full-Stack · Events",
    featured: true,
    repo: "https://github.com/Saket207/quest-for-teamid",
    accent: TEAL,
    stack: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Firebase", "EmailJS", "reCAPTCHA"],
    metrics: [
      { k: "Built for", v: "Numerano · PhestoMatrix" },
      { k: "Anti-bot", v: "reCAPTCHA v2" },
      { k: "Realtime", v: "Firebase chat" },
    ],
    highlights: [
      "Turns a plain sign-up form into an animated quest: teams board one by one and unlock a unique Team ID.",
      "Real reCAPTCHA v2 verification, Firebase-backed registration and EmailJS confirmation emails.",
      "Live chat between teams and organisers from an admin deck.",
    ],
    image: { src: "/img/projects/quest-for-teamid-screenshot.webp", real: true, alt: "Quest for TeamID home screen (from the project README)" },
    beats: [
      {
        tag: "THE PROBLEM",
        title: "Yet another grey form",
        caption: "Four students sign up for the PhestoMatrix maths fest. The registration form is grey and plain. Everybody yawns.",
        bubble: { who: "Team", text: "Name… email… name… email… *yawn*" },
        sfx: "YAWN",
        env: "office",
        props: [
          { t: "form", p: [0, 1.8, -0.6], s: 1.3 },
          { t: "person", p: [-3, 0, 1], r: 0.6, c: TEAL, a: "sleep", s: 0.75 },
          { t: "person", p: [-1.6, 0, 1.6], r: 0.3, c: AMBER, a: "sad", s: 0.75 },
          { t: "person", p: [1.6, 0, 1.6], r: -0.3, c: CORAL, a: "sad", s: 0.75 },
          { t: "person", p: [3, 0, 1], r: -0.6, c: BLUE, a: "sleep", s: 0.75 },
        ],
      },
      {
        tag: "THE TWIST",
        title: "The form shatters",
        caption: "SMASH! The form breaks into a neon galaxy and a spaceship docks at the Galactic Guild.",
        sfx: "SMASH!",
        env: "space",
        props: [
          { t: "stars", p: [0, 2, -3], n: 80 },
          { t: "rocket", p: [-1.2, 1.8, 0], s: 1.2, a: "float", c: CORAL },
          { t: "portal", p: [2.6, 2, -1], s: 1.2, c: PURPLE, a: "spin" },
        ],
      },
      {
        tag: "THE BUILD",
        title: "Board the ship",
        caption: "The team passes the bot-shield gate (reCAPTCHA), boards one by one as members are added, and drops in their ID cards.",
        bubble: { who: "Gatekeeper", text: "Humans only. Prove it!" },
        sfx: "BEEP!",
        env: "space",
        props: [
          { t: "stars", p: [0, 2, -3], n: 60 },
          { t: "shield", p: [-1.4, 1.6, 0], s: 1.3, c: TEAL, a: "pulse" },
          { t: "person", p: [0.6, 0, 0.6], c: TEAL, a: "walk", s: 0.7 },
          { t: "person", p: [1.6, 0, 0.6], c: AMBER, a: "walk", s: 0.7 },
          { t: "person", p: [2.6, 0, 0.6], c: CORAL, a: "walk", s: 0.7 },
          { t: "person", p: [3.6, 0, 0.6], c: BLUE, a: "walk", s: 0.7 },
        ],
      },
      {
        tag: "THE RESULT",
        title: "Team ID unlocked",
        caption: "A treasure chest opens with beams of light: their Team ID and a 'Math Spirit Animal' crest. A confirmation email flies off.",
        bubble: { who: "Team", text: "Legendary rarity?! Let's GO!" },
        sfx: "TA-DAA!",
        env: "space",
        props: [
          { t: "screen", p: [0.6, 1.9, -1.2], s: 1.25, img: "/img/projects/quest-for-teamid-screenshot.webp" },
          { t: "chest", p: [-3.4, 0, 0.6], s: 1, a: "pulse" },
          { t: "envelope", p: [3.6, 2.6, 0.4], s: 0.9, a: "float" },
          { t: "stars", p: [0, 2, -4], n: 40 },
        ],
      },
    ],
  },

  /* ───────────────────────────── 7. Prapti-AI ───────────────────────────── */
  {
    id: "prapti-ai",
    num: 7,
    name: "Prapti-AI",
    chapter: "Lost on Campus",
    oneLiner: "AI campus lost-and-found that matches lost and found items with CLIP, with privacy blur and safe handovers.",
    category: "AI · Campus",
    featured: false,
    repo: "https://github.com/Saket207/prapti-ai",
    live: { url: "https://prapti-campus.vercel.app", kind: "tour" },
    video: "https://cdn.jsdelivr.net/gh/Saket207/prapti-ai@redesign/docs/demo.mp4",
    accent: GREEN,
    stack: ["Next.js", "FastAPI", "CLIP", "OpenCV", "Supabase pgvector", "Brevo"],
    metrics: [
      { k: "Matching", v: "CLIP + vectors" },
      { k: "Privacy", v: "auto face / ID blur" },
      { k: "Handover", v: "one-time QR" },
    ],
    highlights: [
      "Matches lost and found reports automatically using CLIP image and text embeddings with pgvector search.",
      "Blurs faces and ID numbers automatically, and auto-tags items.",
      "Claims are protected by a secret question and a one-time QR code at handover, with email updates.",
    ],
    image: { src: "/img/projects/prapti-illustration.webp", real: false, alt: "Illustration of a Prapti-AI match and QR handover card" },
    beats: [
      {
        tag: "THE PROBLEM",
        title: "A wallet in the food court",
        caption: "Ananya drops her wallet. Her WhatsApp post gets buried, and someone's ID card photo is shown to everyone.",
        bubble: { who: "Ananya", text: "Has anyone seen a blue wallet?? Anyone??" },
        sfx: "PING PING PING",
        env: "day",
        props: [
          { t: "building", p: [-3, 0, -3], s: 1, c: "#d9cbb0" },
          { t: "building", p: [3, 0, -3], s: 0.8, c: "#c9d6df" },
          { t: "wallet", p: [0.6, 0.1, 1], s: 1, c: BLUE },
          { t: "chat", p: [-1.6, 2.6, 0], n: 6, a: "float" },
          { t: "person", p: [-2.4, 0, 1], r: 0.6, c: GREEN, a: "sad", s: 0.85 },
        ],
      },
      {
        tag: "THE BUILD",
        title: "Blur, embed, match",
        caption: "Rohan photographs the wallet. Faces and ID numbers blur live. The photo and Ananya's description become two constellations that slide together.",
        bubble: { who: "Prapti-AI", text: "MATCH! 94% similar." },
        sfx: "MATCH!",
        env: "space",
        props: [
          { t: "phone", p: [-3.4, 1.3, 0.4], s: 1.2, c: INK },
          { t: "stars", p: [-0.8, 1.8, 0], n: 14, s: 0.6, a: "float" },
          { t: "stars", p: [1.8, 1.8, 0], n: 14, s: 0.6, a: "float" },
          { t: "label", p: [0.5, 3.6, 0], label: "MATCH!", c: GREEN },
        ],
      },
      {
        tag: "THE RESULT",
        title: "A safe handover",
        caption: "A secret question guards the claim (3 tries). Ananya answers, a one-time QR is scanned at handover, and a confirmation email lands.",
        bubble: { who: "Rohan", text: "Keychain tag says 'Mumbai'? Yep, it's yours!" },
        sfx: "CLICK!",
        env: "day",
        props: [
          { t: "screen", p: [0, 1.9, -1.2], s: 1.2, img: "/img/projects/prapti-illustration.webp" },
          { t: "lock", p: [-3.4, 1.4, 0.4], s: 1, c: AMBER, a: "bob" },
          { t: "qr", p: [3.4, 1.5, 0.6], s: 1, a: "spin" },
          { t: "person", p: [-1.6, 0, 1.8], r: 0.5, c: GREEN, a: "celebrate", s: 0.8 },
          { t: "person", p: [1.6, 0, 1.8], r: -0.5, c: BLUE, a: "idle", s: 0.8 },
        ],
      },
    ],
  },

  /* ───────────────────────────── 8. LogicLab Pro ───────────────────────────── */
  {
    id: "logiclab-pro",
    num: 8,
    name: "LogicLab Pro",
    chapter: "Lost in the Truth Table",
    oneLiner: "A patented interactive logic-gate simulator with a teacher dashboard and auto-graded challenges.",
    category: "EdTech · Patent published",
    featured: false,
    repo: "https://github.com/Saket207/LogicLab-Pro-",
    accent: AMBER,
    stack: ["React", "Firebase"],
    metrics: [
      { k: "Patent", v: "App. No. 202641035966" },
      { k: "Published", v: "April 2026" },
      { k: "Grading", v: "automatic" },
    ],
    highlights: [
      "Drag-and-drop logic gate simulator with live signal flow, truth tables and Boolean expressions written in real time.",
      "Teacher dashboard to create challenges, track students and see auto-graded results on a leaderboard.",
      "Patent published by the Indian Patent Office: Application No. 202641035966 (April 2026), 'System and Method for Interactive Digital Logic Simulation with Real-Time Boolean Synthesis and Automated Behavioral Assessment'.",
    ],
    image: { src: "/img/projects/logiclab-pro-screenshot.webp", real: true, alt: "LogicLab Pro simulator (from the project README)" },
    gallery: [
      { src: "/img/projects/logiclab-pro-screenshot.webp", alt: "LogicLab Pro simulator" },
      { src: "/img/projects/logiclab-pro-still-4.webp", alt: "LogicLab Pro teacher dashboard" },
    ],
    reel: "logiclab-pro",
    badge: "Patent published",
    beats: [
      {
        tag: "THE PROBLEM",
        title: "Flat diagrams, spinning heads",
        caption: "A first-year student stares at a flat textbook diagram of logic gates. Question marks orbit their head.",
        bubble: { who: "Student", text: "Why is the output 1?? What's a NAND??" },
        sfx: "???",
        env: "office",
        props: [
          { t: "book", p: [0.4, 1, 0], s: 1.3, c: BLUE },
          { t: "person", p: [-2, 0, 0.8], r: 0.6, c: AMBER, a: "shake", s: 0.85 },
          { t: "label", p: [-2, 3.2, 0.8], label: "? ? ?", c: CORAL },
        ],
      },
      {
        tag: "THE BUILD",
        title: "Gates jump off the page",
        caption: "AND, OR and NOT pop out as 3D blocks. Wires snap between them, signals run through as light, and the LED lights up.",
        bubble: { who: "Student", text: "Ohhh. Both inputs on → AND fires!" },
        sfx: "BZZT!",
        env: "lab",
        props: [
          { t: "gate", p: [-3, 1.2, 0], label: "AND", c: TEAL },
          { t: "gate", p: [-0.6, 1.2, 0], label: "OR", c: AMBER },
          { t: "gate", p: [1.8, 1.2, 0], label: "NOT", c: CORAL },
          { t: "led", p: [3.8, 1.2, 0], c: "#ff3b3b", a: "flash" },
          { t: "wave", p: [0.4, 0.35, 0.6], s: 0.9, c: AMBER },
        ],
      },
      {
        tag: "THE RESULT",
        title: "PATENT PUBLISHED",
        caption: "The teacher sends a challenge, it's solved and auto-graded. Then a gold seal slams down: Indian Patent Office, Application No. 202641035966.",
        bubble: { who: "Teacher", text: "Challenge solved. 100 points!" },
        sfx: "STAMP!",
        env: "day",
        props: [
          { t: "screen", p: [0.4, 1.9, -1.2], s: 1.25, img: "/img/projects/logiclab-pro-screenshot.webp" },
          { t: "stamp", p: [-3.4, 1.4, 0.6], s: 1.5, c: AMBER, a: "pop", label: "PATENT" },
          { t: "person", p: [3.6, 0, 1], r: -0.5, c: AMBER, a: "celebrate", s: 0.85 },
        ],
      },
    ],
  },

  /* ───────────────────────────── 9. TrustLedger ───────────────────────────── */
  {
    id: "trustledger",
    num: 9,
    name: "TrustLedger",
    chapter: "The Fake Degree",
    oneLiner: "A dApp on Sepolia that verifies certificates by their SHA-256 fingerprint, so forgeries fail instantly.",
    category: "Blockchain",
    featured: false,
    repo: "https://github.com/Saket207/TrustLedger",
    accent: GREEN,
    stack: ["Solidity", "Hardhat", "React", "Ethers.js", "MetaMask", "Sepolia"],
    metrics: [
      { k: "Fingerprint", v: "SHA-256" },
      { k: "Network", v: "Ethereum Sepolia" },
      { k: "Issuer", v: "wallet-gated" },
    ],
    highlights: [
      "Universities issue certificates as SHA-256 hashes stored on Ethereum; only the issuer's wallet can record them.",
      "Anyone can verify a certificate in seconds: a match glows VERIFIED, a mismatch fails.",
      "Designed for a future ML anomaly-detection layer that flags unusual issuing behaviour.",
    ],
    image: { src: "/img/projects/trustledger-still-3.webp", real: true, alt: "TrustLedger issuer panel (from the project README)" },
    gallery: [
      { src: "/img/projects/trustledger-still-3.webp", alt: "TrustLedger issuer panel" },
      { src: "/img/projects/trustledger-still-5.webp", alt: "TrustLedger verification panel" },
    ],
    reel: "trustledger",
    beats: [
      {
        tag: "THE PROBLEM",
        title: "Two identical degrees",
        caption: "Two certificates land on a recruiter's desk. They look identical. One of them is forged.",
        bubble: { who: "Recruiter", text: "They look the same… which one is real?" },
        sfx: "HMM?",
        env: "office",
        props: [
          { t: "desk", p: [0, 0, -0.3], s: 1.1 },
          { t: "paper", p: [-0.6, 1.1, -0.2], n: 1, s: 1.3 },
          { t: "paper", p: [0.7, 1.1, -0.2], n: 1, s: 1.3 },
          { t: "person", p: [-3, 0, 0.8], r: 0.6, c: BLUE, a: "talk", s: 0.9 },
        ],
      },
      {
        tag: "THE BUILD",
        title: "A fingerprint on the chain",
        caption: "The university issues the real certificate. It becomes a unique SHA-256 fingerprint stored on Ethereum. Only the university's wallet can issue.",
        bubble: { who: "University", text: "Issued. Hash recorded on-chain." },
        sfx: "MINTED!",
        env: "space",
        props: [
          { t: "building", p: [-3.6, 0, -1.4], s: 0.9, c: "#d9cbb0" },
          { t: "paper", p: [-1.4, 1.6, 0], n: 1, s: 1.3, a: "float" },
          { t: "chain", p: [1.6, 1.4, 0], n: 4, c: GREEN },
          { t: "wallet", p: [-3.6, 2.8, 0.6], s: 1, c: AMBER, a: "bob" },
        ],
      },
      {
        tag: "THE RESULT",
        title: "VERIFIED vs FORGED",
        caption: "The recruiter scans both. The real one glows green. The fake one gets a big red FORGED stamp.",
        bubble: { who: "Recruiter", text: "Caught it in five seconds." },
        sfx: "FORGED!",
        env: "office",
        props: [
          { t: "screen", p: [0, 1.9, -1.2], s: 1.2, img: "/img/projects/trustledger-still-5.webp" },
          { t: "shield", p: [-3.4, 1.4, 0.6], s: 1, c: GREEN, a: "pulse" },
          { t: "stamp", p: [3.4, 1.4, 0.6], s: 1.2, c: CORAL, a: "pop", label: "FORGED" },
        ],
      },
    ],
  },

  /* ───────────────────────────── 10. Chain of Custody ───────────────────────────── */
  {
    id: "chain-of-custody",
    num: 10,
    name: "Chain of Custody",
    chapter: "Who Swapped the Box?",
    oneLiner: "An immutable audit log where every handler signs each scan, so tampering is caught instantly.",
    category: "Blockchain · Supply chain",
    featured: false,
    repo: "https://github.com/Saket207/chain-of-custody",
    accent: BLUE,
    stack: ["React", "Node.js", "Solidity", "Hardhat", "EIP-712", "MetaMask"],
    metrics: [
      { k: "Signatures", v: "EIP-712" },
      { k: "Per scan", v: "time · place · role" },
      { k: "Proof", v: "Hardhat audit log" },
    ],
    highlights: [
      "Each handler scans an item's QR code and signs it with MetaMask using EIP-712 typed signatures.",
      "The backend verifies every signature and logs time, place and role as immutable on-chain proof.",
      "A full transfer history and audit timeline for every item, so any swap is visible.",
    ],
    image: { src: "/img/projects/chain-of-custody-still-1.webp", real: true, alt: "Chain of Custody admin panel (from the project README)" },
    gallery: [
      { src: "/img/projects/chain-of-custody-still-1.webp", alt: "Chain of Custody QR registration" },
      { src: "/img/projects/chain-of-custody-still-3.webp", alt: "Chain of Custody admin panel" },
    ],
    reel: "chain-of-custody",
    beats: [
      {
        tag: "THE PROBLEM",
        title: "A shadow on the road",
        caption: "A parcel travels from seller to distributor to customer. Halfway, a shadowy hand swaps the box.",
        bubble: { who: "???", text: "Nobody will notice…" },
        sfx: "SWAP!",
        env: "night",
        props: [
          { t: "truck", p: [-2.6, 0, 0.4], s: 1, c: BLUE, a: "slide" },
          { t: "box", p: [0.8, 0.3, 0.8], s: 1, c: "#c08a4b" },
          { t: "person", p: [2.2, 0, 0.4], r: -1, c: "#111111", a: "talk", s: 0.9, skin: "#333" },
          { t: "building", p: [4, 0, -2.6], s: 0.7, c: "#5a6270" },
        ],
      },
      {
        tag: "THE BUILD",
        title: "Every stop, signed",
        caption: "Rewind. At every stop the parcel's QR is scanned and signed with a wallet. Each scan stacks a block with time, place and role.",
        bubble: { who: "Handler", text: "Scanned and signed. Block added." },
        sfx: "BEEP · SIGN",
        env: "lab",
        props: [
          { t: "box", p: [-3.4, 0.4, 0.4], s: 1, c: "#c08a4b" },
          { t: "qr", p: [-3.4, 1.6, 0.4], s: 0.7, a: "spin" },
          { t: "chain", p: [0.6, 1.2, 0], n: 5, c: BLUE },
          { t: "wallet", p: [3.6, 1.2, 0.6], s: 1, c: AMBER, a: "bob" },
        ],
      },
      {
        tag: "THE RESULT",
        title: "TAMPERED!",
        caption: "The customer scans the swapped box: the hash doesn't match, and the full journey shows exactly where it broke.",
        bubble: { who: "Customer", text: "The audit log says it changed at stop 2!" },
        sfx: "TAMPERED!",
        env: "day",
        props: [
          { t: "screen", p: [0, 1.9, -1.2], s: 1.2, img: "/img/projects/chain-of-custody-still-3.webp" },
          { t: "stamp", p: [-3.4, 1.4, 0.6], s: 1.2, c: CORAL, a: "pop", label: "TAMPERED" },
          { t: "person", p: [3.4, 0, 1], r: -0.5, c: GREEN, a: "talk", s: 0.85 },
        ],
      },
    ],
  },

  /* ───────────────────────────── 11. HemaTrust ───────────────────────────── */
  {
    id: "hematrust",
    num: 11,
    name: "HemaTrust",
    chapter: "Wrong Blood in Tube",
    oneLiner: "Notices when the blood in a tube doesn't belong to the patient on the label, by checking each report against that patient's own history.",
    category: "AI · Healthcare safety",
    featured: false,
    repo: "https://github.com/Saket207/HemaTrust",
    live: { url: "https://hematrust.vercel.app", kind: "demo" },
    video: "https://cdn.jsdelivr.net/gh/Saket207/HemaTrust@main/docs/demo.mp4",
    accent: CORAL,
    stack: ["React", "TypeScript", "Python", "FastAPI", "PostgreSQL", "Solidity"],
    metrics: [
      { k: "Mix-ups found", v: "89.7%" },
      { k: "Usual delta check", v: "79.1%" },
      { k: "Tested on", v: "simulated patients" },
    ],
    highlights: [
      "Compares a normal blood count with the same patient's earlier results and asks which fits better: the same person, or someone else.",
      "Wrongly stops 1.07% of correct samples, against 12.15% for the usual delta check. A pathologist always has the last word.",
      "Reads old lab reports from a PDF or photo in the browser, and keeps a fingerprint of every decision on a blockchain audit trail.",
    ],
    image: { src: "/img/projects/hematrust-case.webp", real: true, alt: "HemaTrust stopping a tube: Locked, this does not look like this patient's blood" },
    gallery: [
      { src: "/img/projects/hematrust-home.webp", alt: "HemaTrust home page: Whose blood is in this tube?" },
      { src: "/img/projects/hematrust-case.webp", alt: "A stopped tube with the reasons and what to do now" },
      { src: "/img/projects/hematrust-report.webp", alt: "An old lab report read automatically from a file" },
    ],
    reel: "hematrust",
    badge: "New version",
    beats: [
      {
        tag: "THE PROBLEM",
        title: "The labels swap",
        caption: "Two blood tubes slide down a lab conveyor and their labels swap. A nurse prepares a transfusion with the wrong one.",
        bubble: { who: "Nurse", text: "Bed 4, here we go…" },
        sfx: "SWISH",
        env: "lab",
        props: [
          { t: "conveyor", p: [0, 0.6, 0], s: 1.1, a: "slide" },
          { t: "tube", p: [-1, 1.3, 0], c: "#c1121f", a: "slide" },
          { t: "tube", p: [1, 1.3, 0], c: "#9d0208", a: "slide" },
          { t: "person", p: [3.4, 0, 1], r: -0.6, c: "#ffffff", a: "idle", s: 0.9 },
        ],
      },
      {
        tag: "THE BUILD",
        title: "A biological fingerprint",
        caption: "HemaTrust pulls up the patient's history as a 3D radar. The new report is laid over it, and impossible jumps spike red.",
        bubble: { who: "HemaTrust", text: "Haemoglobin jumped 40% overnight? Not possible." },
        sfx: "SPIKE!",
        env: "lab",
        props: [
          { t: "radar", p: [-1.6, 1.8, 0], s: 1.3, c: TEAL, a: "spin" },
          { t: "radar", p: [-1.6, 1.8, 0.05], s: 1.3, c: CORAL, v: 1 },
          { t: "dial", p: [2.6, 1.6, 0], v: 0.18, c: CORAL },
        ],
      },
      {
        tag: "THE RESULT",
        title: "HALT!",
        caption: "Confidence drops, a RED alert slams down and the transfusion stops, with the exact values that don't fit.",
        bubble: { who: "Nurse", text: "Stopping. Re-drawing the sample now." },
        sfx: "HALT!",
        env: "lab",
        props: [
          { t: "screen", p: [0, 1.9, -1.2], s: 1.2, img: "/img/projects/hematrust-case.webp" },
          { t: "stamp", p: [-3.4, 1.4, 0.6], s: 1.3, c: CORAL, a: "pop", label: "HALT" },
          { t: "person", p: [3.4, 0, 1], r: -0.6, c: "#ffffff", a: "talk", s: 0.9 },
        ],
      },
    ],
  },

  /* ───────────────────────────── 12. GrainLoop ───────────────────────────── */
  {
    id: "grainloop",
    num: 12,
    name: "GrainLoop",
    chapter: "Before the Chain",
    oneLiner: "A direct farmer-to-customer marketplace, so middlemen don't take the farmer's profit. The prequel to InsureChain.",
    category: "Full-Stack · AgriTech",
    featured: false,
    repo: "https://github.com/Saket207/GrainLoop",
    video: "https://cdn.jsdelivr.net/gh/Saket207/GrainLoop@main/docs/grainloop-demo.mp4",
    accent: GREEN,
    stack: ["React", "Material UI", "Firebase", "data.gov.in API", "OpenWeatherMap", "Twilio"],
    metrics: [
      { k: "Middlemen", v: "0" },
      { k: "Sells", v: "farm → home" },
      { k: "Story", v: "prequel to InsureChain" },
    ],
    highlights: [
      "A simple marketplace where farmers list their produce and customers buy directly from them.",
      "Cuts out the middlemen, so the farmer earns more and the family pays less.",
      "The first phase of the idea that later became InsureChain.",
    ],
    image: { src: "/img/projects/grainloop-illustration.webp", real: false, alt: "Illustration of the GrainLoop farm-to-home marketplace" },
    badge: "Prequel",
    beats: [
      {
        tag: "THE PROBLEM",
        title: "I grow it, they earn from it",
        caption: "Ramu sells a sack of grain to a middleman for very little. The sack hops through more middlemen, and the price tag grows each time.",
        bubble: { who: "Ramu", text: "I grow it, but they earn from it." },
        sfx: "₹ → ₹₹ → ₹₹₹",
        env: "day",
        props: [
          { t: "person", p: [-4, 0, 0.6], r: 0.6, c: AMBER, a: "sad", s: 0.85, hair: "#222" },
          { t: "sack", p: [-2.6, 0, 0.8], s: 0.9, a: "slide" },
          { t: "person", p: [-1, 0, 0], c: "#5a6270", a: "talk", s: 0.8 },
          { t: "person", p: [0.8, 0, 0], c: "#5a6270", a: "talk", s: 0.8 },
          { t: "person", p: [2.6, 0, 0], c: "#5a6270", a: "talk", s: 0.8 },
          { t: "house", p: [4.4, 0, -1], s: 0.8, c: BLUE },
        ],
      },
      {
        tag: "THE BUILD",
        title: "Draw a direct loop",
        caption: "GrainLoop draws a direct loop on the map between Ramu's farm and a city family's home. He lists his grain; they buy straight from him.",
        bubble: { who: "Family", text: "Fresh from the farm, and cheaper?" },
        sfx: "LOOP!",
        env: "day",
        props: [
          { t: "map", p: [0, 0.02, 0], s: 2, c: GREEN },
          { t: "field", p: [-3.2, 0.05, 0], s: 0.6, c: "#7cb342" },
          { t: "house", p: [3.2, 0, 0], s: 0.7, c: BLUE },
          { t: "loop", p: [0, 0.4, 0], s: 1, c: AMBER, a: "spin" },
          { t: "sack", p: [0, 0.6, 1.4], s: 0.6, a: "float" },
        ],
      },
      {
        tag: "THE RESULT",
        title: "To be continued…",
        caption: "Ramu's coins pile up and the family's bill shrinks. Then the drought came… (continue in Chapter 3: InsureChain).",
        bubble: { who: "Ramu", text: "Finally, a fair price!" },
        sfx: "CHA-CHING!",
        env: "dusk",
        props: [
          { t: "screen", p: [0, 1.9, -1.2], s: 1.2, img: "/img/projects/grainloop-illustration.webp" },
          { t: "coins", p: [-3.2, 0.2, 0.8], n: 10, c: AMBER, a: "fall" },
          { t: "person", p: [3.4, 0, 1], r: -0.5, c: AMBER, a: "celebrate", s: 0.85, hair: "#222" },
        ],
      },
    ],
  },
  /* ───────────────────────────── 13. Arthsetu ───────────────────────────── */
  {
    id: "arthsetu",
    num: 13,
    name: "Arthsetu",
    chapter: "The Bridge to a Smaller Bill",
    oneLiner: "A free tool that shows teams how to cut their AI API bill, by comparing 19 models from 6 companies. Arth means money, setu means bridge.",
    category: "Full-Stack · AI · FinOps",
    featured: true,
    repo: "https://github.com/Saket207/arthsetu",
    live: { url: "https://arthsetu-seven.vercel.app", kind: "app" },
    video: "https://cdn.jsdelivr.net/gh/Saket207/arthsetu@main/docs/arthsetu-demo.mp4",
    accent: BLUE,
    stack: ["Next.js", "TypeScript", "Supabase", "Gemini", "Resend", "Vitest", "Vercel"],
    metrics: [
      { k: "AI models compared", v: "19" },
      { k: "Companies", v: "6" },
      { k: "Automated tests", v: "49" },
    ],
    highlights: [
      "Describe your AI use in plain English: an LLM only fills in the form, and checked code does all the maths, so the numbers never change between runs.",
      "Applies four ways to save (a cheaper model, prompt caching, batch pricing and routing easy requests) in a fixed order, so savings are never counted twice.",
      "Every report gets its own link with a live preview image, a waiting clock that counts the money lost each day, and a short film of your bill.",
    ],
    image: { src: "/img/projects/arthsetu-screenshot.webp", real: true, alt: "Arthsetu home page: Stop paying too much for AI, with a retro calculator" },
    reel: "arthsetu",
    badge: "New",
    beats: [
      {
        tag: "THE PROBLEM",
        title: "The bill that keeps growing",
        caption: "Neha runs a small startup. Their AI support bot works great, but this month's bill is higher again.",
        bubble: { who: "Neha", text: "Why is our AI bill so big… again?" },
        sfx: "₹₹₹!",
        env: "office",
        props: [
          { t: "desk", p: [-0.8, 0, -0.2], s: 1 },
          { t: "laptop", p: [-0.8, 1.05, -0.1], s: 0.8 },
          { t: "person", p: [1.2, 0, 0.4], r: -0.5, c: BLUE, a: "sad", s: 0.85, hair: "#222" },
          { t: "paper", p: [-3.4, 1.6, 0], n: 1, s: 1.4, a: "float" },
          { t: "coins", p: [3.4, 0.2, -0.6], n: 8, c: AMBER, a: "fall" },
        ],
      },
      {
        tag: "WHY IT HURTS",
        title: "The most expensive model, for everything",
        caption: "Every request, even a simple one, goes to the biggest model. Nobody on the team has time to check if a cheaper one would do.",
        bubble: { who: "Team", text: "We picked a model at launch and never looked again." },
        sfx: "TICK TOCK",
        env: "office",
        props: [
          { t: "building", p: [-2.6, 0, -2], s: 1.1, c: CORAL },
          { t: "label", p: [-2.6, 3.4, -2], label: "BIG MODEL", c: CORAL },
          { t: "clock", p: [1.2, 2.2, -1.5], s: 1, a: "spin" },
          { t: "person", p: [2.8, 0, 0.8], r: -0.7, c: TEAL, a: "idle", s: 0.75 },
        ],
      },
      {
        tag: "THE BUILD",
        title: "Say it in plain English",
        caption: "Neha types what her app does. An AI fills in the form, and plain code compares 19 models from 6 companies and four ways to save.",
        bubble: { who: "Arthsetu", text: "40k chats a month, long prompt… found 4 ways to save." },
        sfx: "CLICK!",
        env: "lab",
        props: [
          { t: "chat", p: [-3.4, 1.6, 0], s: 1.1, c: TEAL, a: "bob" },
          { t: "form", p: [-1, 1.4, 0], s: 1, c: PAPER },
          { t: "modules", p: [1.6, 1.3, 0], n: 4, s: 1, c: AMBER },
          { t: "dial", p: [3.8, 1.4, 0], v: 0.88, c: GREEN, s: 1.1 },
        ],
      },
      {
        tag: "THE RESULT",
        title: "From $4,554 to $562 a month",
        caption: "The report shows each saving step by step, with a source for every price. Neha shares the link with her boss, and the waiting clock starts.",
        bubble: { who: "Neha", text: "88% less, and I can show where every number comes from!" },
        sfx: "CHA-CHING!",
        env: "dusk",
        props: [
          { t: "screen", p: [0, 1.9, -1.2], s: 1.2, img: "/img/projects/arthsetu-screenshot.webp" },
          { t: "coins", p: [-3.2, 0.2, 0.8], n: 10, c: AMBER, a: "fall" },
          { t: "person", p: [3.4, 0, 1], r: -0.5, c: BLUE, a: "celebrate", s: 0.85, hair: "#222" },
        ],
      },
    ],
  },
];

/** Button text for a live link. Tours are called tours, never live apps. */
export const liveLabel = { app: "Live app", demo: "Live demo", tour: "Take the tour" } as const;

export const featured = projects.filter((p) => p.featured);

export const reel: { id: string; title: string; tag: string; text: string; src: string; poster: string; repo: string; full?: string }[] = [
  {
    id: "arthsetu",
    title: "Arthsetu: finding the savings",
    tag: "Full-Stack · AI · New",
    text: "Describe your AI use, then watch the bill drop as each way to save is applied, with a source for every price.",
    src: "/reel/arthsetu.mp4",
    poster: "/reel/arthsetu.jpg",
    repo: "https://github.com/Saket207/arthsetu",
    full: "https://cdn.jsdelivr.net/gh/Saket207/arthsetu@main/docs/arthsetu-demo.mp4",
  },
  {
    id: "hematrust",
    title: "HemaTrust: a tube gets stopped",
    tag: "AI · Healthcare safety · New",
    text: "A new blood report is checked against the patient's own past. It doesn't fit, so the tube is locked before it can hurt anyone.",
    src: "/reel/hematrust.mp4",
    poster: "/reel/hematrust.jpg",
    repo: "https://github.com/Saket207/HemaTrust",
    full: "https://cdn.jsdelivr.net/gh/Saket207/HemaTrust@main/docs/demo.mp4",
  },
  {
    id: "uronexa",
    title: "Uronexa: reading a test strip",
    tag: "AI · Healthcare · Journal paper",
    text: "One photo of a urine test strip, all ten pads read, a 3D body showing what each result means.",
    src: "/reel/uronexa.mp4",
    poster: "/reel/uronexa.jpg",
    repo: "https://github.com/Saket207/UronexaFinal",
    full: "https://cdn.jsdelivr.net/gh/Saket207/UronexaFinal@main/docs/uronexa-demo.mp4",
  },
  {
    id: "neurosense",
    title: "NeuroSense: a voice check",
    tag: "AI · Healthcare",
    text: "Sign-up, the memory and speech checks, and the doctor's report, on the phone app.",
    src: "/reel/neurosense.mp4",
    poster: "/reel/neurosense.jpg",
    repo: "https://github.com/Saket207/NeuroSense",
    full: "https://cdn.jsdelivr.net/gh/Saket207/NeuroSense@a56f963488fab4553b263157abf0a4bac6a5ef6a/docs/demo.mp4",
  },
  {
    id: "nirnaya",
    title: "Nirnaya.ai: who might leave",
    tag: "AI · HR",
    text: "The attrition dashboard, an employee's risk score and the reasons behind it.",
    src: "/reel/nirnaya.mp4",
    poster: "/reel/nirnaya.jpg",
    repo: "https://github.com/Saket207/nirnaya-ai",
    full: "https://cdn.jsdelivr.net/gh/Saket207/nirnaya-ai@main/docs/demo.mp4",
  },
  {
    id: "insurechain",
    title: "InsureChain: a farmer's policy",
    tag: "Blockchain · AgriTech",
    text: "The farmer dashboard, district risk and buying a crop insurance policy.",
    src: "/reel/insurechain.mp4",
    poster: "/reel/insurechain.jpg",
    repo: "https://github.com/Saket207/InsureChain",
    full: "https://cdn.jsdelivr.net/gh/Saket207/InsureChain@main/docs/demo.mp4",
  },
  {
    id: "prapti-ai",
    title: "Prapti: campus lost and found",
    tag: "AI · Computer vision",
    text: "A lost bag is matched with found items by photo, and goes back home.",
    src: "/reel/prapti-ai.mp4",
    poster: "/reel/prapti-ai.jpg",
    repo: "https://github.com/Saket207/prapti-ai",
    full: "https://cdn.jsdelivr.net/gh/Saket207/prapti-ai@redesign/docs/demo.mp4",
  },
  {
    id: "grainloop",
    title: "GrainLoop: farm to home",
    tag: "Full-Stack · AgriTech · First project",
    text: "Mandi prices from across India, and products listed straight by farmers.",
    src: "/reel/grainloop.mp4",
    poster: "/reel/grainloop.jpg",
    repo: "https://github.com/Saket207/GrainLoop",
    full: "https://cdn.jsdelivr.net/gh/Saket207/GrainLoop@main/docs/grainloop-demo.mp4",
  },
  {
    id: "aura",
    title: "AURA: role analysis dashboard",
    tag: "AI · EdTech",
    text: "Resume vs job description, skill proficiency bars, skill radar and a prioritised gap list.",
    src: "/reel/aura.mp4",
    poster: "/reel/aura.jpg",
    repo: "https://github.com/Saket207/Aura",
  },
  {
    id: "logiclab-pro",
    title: "LogicLab Pro: building a circuit",
    tag: "EdTech · Patent published",
    text: "Wiring switches into an AND gate and lighting the LED, while the challenge panel grades it live.",
    src: "/reel/logiclab-pro.mp4",
    poster: "/reel/logiclab-pro.jpg",
    repo: "https://github.com/Saket207/LogicLab-Pro-",
  },
  {
    id: "trustledger",
    title: "TrustLedger: recording a credential",
    tag: "Blockchain",
    text: "Hashing a certificate and recording its fingerprint on Sepolia through MetaMask.",
    src: "/reel/trustledger.mp4",
    poster: "/reel/trustledger.jpg",
    repo: "https://github.com/Saket207/TrustLedger",
  },
  {
    id: "chain-of-custody",
    title: "Chain of Custody: registering an item",
    tag: "Blockchain · Supply chain",
    text: "Registering an item, generating its QR code and authorising a handler.",
    src: "/reel/chain-of-custody.mp4",
    poster: "/reel/chain-of-custody.jpg",
    repo: "https://github.com/Saket207/chain-of-custody",
  },
];
