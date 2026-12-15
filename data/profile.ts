export const profile = {
  name: "Saket Kumar",
  first: "SAKET",
  last: "KUMAR",
  alias: "Fitratt",
  issue: "#207",
  degree: "B.E. CSE (Internet & Cyber Security)",
  degreeShort: "B.E. CSE (Internet & Cyber Sec.)",
  college: "Dayananda Sagar College of Engineering",
  collegeShort: "DSCE",
  years: "2024 – Present",
  cgpa: "9.45",
  location: "Bengaluru, India",
  email: "saketk207@gmail.com",
  links: {
    github: "https://github.com/Saket207",
    linkedin: "https://www.linkedin.com/in/saketkumar207/",
    leetcode: "https://leetcode.com/u/72lKa8ABIZ/",
  },
  resume: "/resume/Saket_Kumar_Resume.pdf",
  summary:
    "3rd-year CSE student at DSCE (CGPA 9.45) building across full-stack, AI/ML and blockchain. First-prize hackathon winner and patent-published inventor; I've built AI healthcare and HR platforms, dApps, an EdTech tool, and I help run campus tech clubs.",
};

export const roles = [
  {
    title: "AI / ML Engineer",
    icon: "brain",
    blurb: "Speech biomarkers, quantum-classical models, explainable ML and RAG pipelines.",
    stack: ["PyTorch", "PennyLane", "XGBoost", "SHAP", "LangGraph", "RAG", "Whisper", "OpenCV"],
  },
  {
    title: "Full-Stack Developer",
    icon: "stack",
    blurb: "Fast React front-ends on async Python and Node back-ends, shipped to real users.",
    stack: ["React", "Next.js", "TypeScript", "FastAPI", "Flask", "Node.js", "Supabase", "Flutter"],
  },
  {
    title: "Web3 Builder",
    icon: "chain",
    blurb: "Smart contracts, oracles and signed audit trails that nobody can quietly edit.",
    stack: ["Solidity", "Hardhat", "Chainlink", "Ethers.js", "EIP-712", "IPFS", "Sepolia"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["C", "C++", "Python", "Java", "JavaScript", "TypeScript", "Solidity", "SQL"] },
  {
    group: "AI / ML & GenAI",
    items: ["PyTorch", "LangChain", "LangGraph", "RAG", "XGBoost", "SHAP", "spaCy", "OpenCV", "Whisper", "PennyLane"],
  },
  { group: "Frontend & Mobile", items: ["React.js", "Next.js", "Tailwind CSS", "Framer Motion", "Flutter"] },
  {
    group: "Backend",
    items: ["Node.js", "Express.js", "FastAPI", "Flask", "REST APIs", "GraphQL", "WebSockets", "JWT", "OAuth 2.0"],
  },
  {
    group: "Blockchain & Web3",
    items: ["Ethereum", "Sepolia", "Aptos", "Move", "Web3.js", "Ethers.js", "EIP-712", "Smart Contracts", "Hardhat", "Chainlink", "IPFS"],
  },
  { group: "Databases", items: ["PostgreSQL", "MongoDB", "Redis", "Firebase", "Supabase", "ChromaDB", "Prisma"] },
  {
    group: "DevOps & Tools",
    items: ["Docker", "Kubernetes", "GitHub Actions", "Vercel", "Render", "Git", "Jest", "Postman", "MetaMask"],
  },
  { group: "Core CS", items: ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks", "Cloud Computing"] },
];

export const experience = [
  {
    org: "Zelosify",
    role: "SEO Growth Optimizer Intern",
    when: "Sep 2026 – Oct 2026",
    where: "Remote",
    points: [
      "Optimised 10+ high-intent blogs with metadata, semantic headings and keyword targeting for SaaS procurement niches.",
      "Ran directory-submission campaigns and automailer drip workflows for scalable outbound lead generation.",
      "Grew organic brand presence on LinkedIn, X and Reddit with platform-native content and community engagement.",
    ],
  },
];

export const leadership = [
  {
    org: "Amazon Web Services Cloud Club, DSCE",
    role: "Sponsorship Lead",
    point: "Lead sponsorship outreach for AWS workshops, hackathons and campus events.",
    badge: "AWS",
  },
  {
    org: "Numerano, Mathematics Department Club, DSCE",
    role: "Organising Member",
    point: "Organise technical events; built Quest for TeamID for the PhestoMatrix maths festival.",
    badge: "Σ",
  },
  {
    org: "Biobridge, Biotechnology Club, DSCE",
    role: "Technical Member",
    point: "Bridge technology and biotechnology through interdisciplinary projects and web tools.",
    badge: "BIO",
  },
];

export const education = [
  {
    school: "Dayananda Sagar College of Engineering, Bengaluru",
    what: "B.E. Computer Science & Engineering (Internet & Cyber Security)",
    when: "2024 – Present",
    score: "CGPA 9.45",
  },
  { school: "SKP Vidya Vihar", what: "Class XII, CBSE", when: "2023", score: "" },
  { school: "St. Teresa School", what: "Class X, ICSE", when: "2021", score: "" },
];

export const patent = {
  status: "Published",
  office: "Indian Patent Office",
  number: "202641035966",
  published: "April 2026",
  title:
    "System and Method for Interactive Digital Logic Simulation with Real-Time Boolean Synthesis and Automated Behavioral Assessment",
  project: "LogicLab Pro",
};

/** BIOFORGE lives only in the Hall of Fame and on the Achievements page. */
export const hallOfFame = [
  {
    id: "bioforge",
    kicker: "1st Prize",
    title: "BIOFORGE Hackathon 2026",
    body: "Dept. of Biotechnology × AssistHealth. Won first prize for NeuroSense, an AI early-screening tool for Alzheimer's and dementia.",
    sfx: "KA-BOOM!",
  },
  {
    id: "patent",
    kicker: "Patent Published",
    title: `Application No. ${"202641035966"}`,
    body: "Indian Patent Office, April 2026. Interactive digital-logic simulation with real-time Boolean synthesis and automated behavioural assessment (LogicLab Pro).",
    sfx: "STAMP!",
  },
  {
    id: "leetcode",
    kicker: "Problem Solver",
    title: "150+ LeetCode problems",
    body: "Steady practice in data structures and algorithms.",
    sfx: "ZAP!",
  },
];
