/* Work done as take-home assignments while applying for internships.
 * Kept apart from data/projects.ts on purpose: these are not part of the 13 chapters. */
export type Assignment = {
  id: string;
  name: string;
  brief: string; // what was asked for
  built: string; // what was made
  points: string[];
  stack: string[];
  accent: string;
  clip: string; // public/reel/<clip>.mp4, .webm, .jpg
  live: { url: string; label: string };
  video?: string;
  repo: string;
};

export const assignments: Assignment[] = [
  {
    id: "orbit-social",
    name: "Orbit Social",
    brief: "Build a social post app with sign-up, a shared feed, likes and comments.",
    built: "A full-stack social app where every post is a retro postcard, and a like lands as a red ink stamp.",
    points: ["One-click demo account, no sign-up needed", "Instant likes and comments, follows, search and hashtags", "A 3D planet with postcards in orbit"],
    stack: ["React", "Node.js", "Express", "MongoDB", "three.js"],
    accent: "#3D5AFE",
    clip: "orbit-social",
    live: { url: "https://orbit-social-virid.vercel.app", label: "Live app" },
    video: "https://orbit-social-virid.vercel.app/demo.mp4",
    repo: "https://github.com/Saket207/orbit-social",
  },
  {
    id: "company-search",
    name: "Company Search",
    brief: "Help people find a company in a list of 600, even when the name is typed wrong.",
    built: "A fast search page that understands misspelt names, old names and company numbers, and always says how it read you.",
    points: ["“blue peek infra” finds Bluepeak Infra", "A map of 600 dots that lights up as you type", "No framework and nothing to install"],
    stack: ["JavaScript", "HTML", "CSS", "GitHub Pages"],
    accent: "#8b5cf6",
    clip: "company-search",
    live: { url: "https://saket207.github.io/company-search/", label: "Live page" },
    repo: "https://github.com/Saket207/company-search",
  },
  {
    id: "sentix",
    name: "Sentix",
    brief: "Read what retail investors say about Hong Kong and Korean stocks, and forecast the next session.",
    built: "A pipeline that scored 11,626 posts in four languages, made a forecast, then tested itself honestly.",
    points: ["Scores Cantonese, Chinese, Korean and English posts", "Walk-forward test on 50 forecasts", "Says plainly that it did not beat a random walk"],
    stack: ["Python", "NLP", "Apify", "Exa"],
    accent: "#3FB950",
    clip: "sentix",
    live: { url: "https://saket207.github.io/sentix/", label: "Live report" },
    video: "https://saket207.github.io/sentix/sentix-demo.mp4",
    repo: "https://github.com/Saket207/sentix",
  },
];
