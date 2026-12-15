// Generates the illustrated project cards, chapter covers (billboards), app icons and the share image.
// Run: node scripts/make-art.mjs   (needs Playwright + Chromium available locally)
import { chromium } from "playwright";
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const fs = (p) => pathToFileURL(path.join(root, p)).href;
const pub = (p) => path.join(root, "public", p);
const tmp = path.join(root, ".art-tmp");
mkdirSync(tmp, { recursive: true });
mkdirSync(pub("img/covers"), { recursive: true });
mkdirSync(pub("icons"), { recursive: true });

const fonts = `
@font-face{font-family:Bungee;src:url(${fs("node_modules/@fontsource/bungee/files/bungee-latin-400-normal.woff2")})}
@font-face{font-family:SG;font-weight:700;src:url(${fs("node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff2")})}
@font-face{font-family:Inter;font-weight:400;src:url(${fs("node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2")})}
@font-face{font-family:Inter;font-weight:700;src:url(${fs("node_modules/@fontsource/inter/files/inter-latin-700-normal.woff2")})}
@font-face{font-family:JBM;font-weight:700;src:url(${fs("node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff2")})}
`;
const C = { ink: "#0d0f14", paper: "#F2EFE6", teal: "#00C2A8", amber: "#FFB020", coral: "#FF4D6D", blue: "#3D5AFE", green: "#3FB950", purple: "#8b5cf6" };

const base = (w, h, body, extra = "") => `<!doctype html><html><head><style>${fonts}
*{box-sizing:border-box}body{margin:0;width:${w}px;height:${h}px;overflow:hidden;font-family:Inter;color:${C.ink}}
.app{position:absolute;inset:0;background:#141826;color:#e8eaf0;padding:34px 40px;background-image:radial-gradient(rgba(0,194,168,.12) 1.5px,transparent 1.6px);background-size:18px 18px}
.bar{display:flex;align-items:center;justify-content:space-between;margin-bottom:22px}
.brand{font-family:Bungee;font-size:30px;color:#fff;display:flex;gap:12px;align-items:center}
.dot{width:16px;height:16px;border-radius:50%;display:inline-block}
.tag{font-family:JBM;font-size:14px;font-weight:700;background:${C.amber};color:${C.ink};padding:6px 10px;border:3px solid ${C.ink}}
.card{background:#1e2333;border:3px solid #000;box-shadow:6px 6px 0 #000;padding:20px;border-radius:6px}
.lbl{font-family:JBM;font-size:13px;font-weight:700;letter-spacing:.12em;color:#8b93a7;text-transform:uppercase;margin-bottom:10px}
.big{font-family:Bungee;font-size:64px;line-height:1}
.grid{display:grid;gap:22px}
.chip{display:inline-block;font-family:JBM;font-size:13px;font-weight:700;padding:5px 9px;border:2px solid #000;border-radius:4px;margin:0 6px 6px 0;background:#2a3046;color:#e8eaf0}
.illus{position:absolute;right:16px;bottom:14px;font-family:JBM;font-weight:700;font-size:13px;letter-spacing:.15em;background:${C.ink};color:${C.amber};padding:5px 9px;border:2px solid ${C.amber}}
${extra}</style></head><body>${body}</body></html>`;

function radar(vals, color, size = 260, fill = 0.35, overlay) {
  const n = vals.length, cx = size / 2, cy = size / 2, R = size * 0.4;
  const pt = (v, i) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2; return [cx + Math.cos(a) * R * v, cy + Math.sin(a) * R * v]; };
  const poly = (vs) => vs.map((v, i) => pt(v, i).join(",")).join(" ");
  const rings = [0.33, 0.66, 1].map((r) => `<polygon points="${poly(Array(n).fill(r))}" fill="none" stroke="#3a4158" stroke-width="2"/>`).join("");
  const spokes = vals.map((_, i) => { const [x, y] = pt(1, i); return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#3a4158" stroke-width="2"/>`; }).join("");
  const ov = overlay ? `<polygon points="${poly(overlay.vals)}" fill="${overlay.color}" fill-opacity=".35" stroke="${overlay.color}" stroke-width="4"/>` : "";
  return `<svg width="${size}" height="${size}">${rings}${spokes}<polygon points="${poly(vals)}" fill="${color}" fill-opacity="${fill}" stroke="${color}" stroke-width="4"/>${ov}</svg>`;
}
function gauge(v, color, size = 240, label = "") {
  const r = size * 0.38, cx = size / 2, cy = size * 0.58, len = Math.PI * r;
  return `<svg width="${size}" height="${size * 0.72}"><path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="#2f3650" stroke-width="26" stroke-linecap="round"/>
  <path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="${color}" stroke-width="26" stroke-linecap="round" stroke-dasharray="${len * v} ${len}"/>
  <text x="${cx}" y="${cy - 8}" text-anchor="middle" font-family="Bungee" font-size="${size * 0.2}" fill="#fff">${Math.round(v * 100)}</text>
  <text x="${cx}" y="${cy + 26}" text-anchor="middle" font-family="JBM" font-weight="700" font-size="14" fill="#8b93a7">${label}</text></svg>`;
}

const illustrations = {
  neurosense: `<div class="app"><div class="bar"><div class="brand"><span class="dot" style="background:${C.teal}"></span>NeuroSense · Clinician</div><span class="tag">PATIENT: LAKSHMI · 71</span></div>
  <div class="grid" style="grid-template-columns:1fr 1.1fr 1fr">
   <div class="card"><div class="lbl">Risk score</div>${gauge(0.62, C.amber, 300, "MODERATE · ±0.08")}<div style="font-family:JBM;font-size:14px;color:#8b93a7;margin-top:8px">Monte Carlo Dropout: confident</div></div>
   <div class="card" style="text-align:center"><div class="lbl" style="text-align:left">Memory &amp; speech over time</div>${radar([0.8, 0.55, 0.7, 0.5, 0.75, 0.6], C.teal, 300, 0.3, { vals: [0.7, 0.45, 0.6, 0.42, 0.62, 0.5], color: C.coral })}</div>
   <div class="card"><div class="lbl">22 speech biomarkers</div>
    ${[["Pause rate", 0.78, C.coral], ["Jitter", 0.52, C.amber], ["Shimmer", 0.44, C.amber], ["Pitch range", 0.31, C.teal], ["Speech rate", 0.6, C.coral]].map(([n, v, c]) => `<div style="margin:10px 0"><div style="display:flex;justify-content:space-between;font-family:JBM;font-size:14px;font-weight:700"><span>${n}</span><span>${Math.round(v * 100)}</span></div><div style="height:12px;background:#2f3650;border:2px solid #000;margin-top:4px"><div style="height:100%;width:${v * 100}%;background:${c}"></div></div></div>`).join("")}
   </div>
  </div>
  <div class="grid" style="grid-template-columns:2fr 1fr;margin-top:22px">
   <div class="card"><div class="lbl">Languages</div>${["ಕನ್ನಡ Kannada", "हिन्दी Hindi", "தமிழ் Tamil", "తెలుగు Telugu", "മലയാളം Malayalam", "मराठी Marathi", "বাংলা Bengali", "English"].map((l, i) => `<span class="chip" style="${i === 0 ? `background:${C.teal};color:#000` : ""}">${l}</span>`).join("")}</div>
   <div class="card" style="display:flex;gap:14px;align-items:center"><div style="font-family:Bungee;font-size:40px;color:${C.teal}">PDF</div><div style="font-size:16px">Clinician report ready<br/><span style="font-family:JBM;color:${C.green}">● synced offline → online</span></div></div>
  </div><div class="illus">ILLUSTRATION</div></div>`,

  nirnaya: `<div class="app"><div class="bar"><div class="brand"><span class="dot" style="background:${C.amber}"></span>Nirnaya.ai · Attrition</div><span class="tag">XGBOOST · ~84% ACC</span></div>
  <div class="grid" style="grid-template-columns:1fr 1.5fr">
   <div class="card"><div class="lbl">Employee</div><div style="display:flex;gap:16px;align-items:center"><div style="width:86px;height:86px;border-radius:50%;background:${C.coral};border:3px solid #000;display:grid;place-items:center;font-family:Bungee;font-size:32px">PR</div><div><div style="font-family:Bungee;font-size:28px">Priya S.</div><div style="font-family:JBM;color:#8b93a7">Senior Engineer · 3.5 yrs</div></div></div>
    <div style="margin-top:22px;background:${C.coral};color:#000;border:3px solid #000;box-shadow:5px 5px 0 #000;padding:14px;text-align:center"><div style="font-family:JBM;font-weight:700">ATTRITION RISK</div><div class="big">78%</div><div style="font-family:JBM;font-weight:700">HIGH · act within 30 days</div></div></div>
   <div class="card"><div class="lbl">Why? (SHAP)</div>
    ${[["Overtime hours", 0.9], ["Promotion lag", 0.72], ["Manager changes", 0.38], ["Fair pay", -0.55], ["Team fit", -0.3]].map(([n, v]) => `<div style="display:grid;grid-template-columns:200px 1fr;align-items:center;margin:12px 0;font-family:JBM;font-weight:700;font-size:15px"><span>${n}</span><div style="position:relative;height:26px;border-left:3px solid #8b93a7"><div style="position:absolute;top:0;height:26px;${v > 0 ? `left:0;width:${v * 60}%;background:${C.coral}` : `left:0;width:${-v * 60}%;background:${C.teal}`};border:2px solid #000"></div><span style="position:absolute;left:${Math.abs(v) * 60 + 2}%;top:3px">${v > 0 ? "+" : "−"}${Math.abs(v).toFixed(2)}</span></div></div>`).join("")}
   </div>
  </div>
  <div class="card" style="margin-top:22px;display:flex;gap:18px;align-items:center"><div style="font-family:Bungee;font-size:22px;color:${C.amber};flex:none">SUGGESTED<br/>ACTION</div><div style="font-size:17px">Start the promotion review this cycle and cap overtime at 45 h/week.<br/><span style="font-family:JBM;color:${C.teal}">Source: HR Handbook §4.2 “Career progression” (RAG citation)</span></div></div>
  <div class="illus">ILLUSTRATION</div></div>`,

  insurechain: `<div class="app"><div class="bar"><div class="brand"><span class="dot" style="background:${C.coral}"></span>InsureChain · Policy #0427</div><span class="tag">SEPOLIA · CHAINLINK</span></div>
  <div class="grid" style="grid-template-columns:1.1fr 1fr">
   <div class="card"><div class="lbl">Parametric policy</div>
    <div style="font-family:Bungee;font-size:30px">Ramu · 2.5 acres · Paddy</div>
    <div style="font-family:JBM;color:#8b93a7;margin:6px 0 16px">District risk (XGBoost): 0.64 · Premium ₹1,850</div>
    <div style="display:grid;grid-template-columns:repeat(8,1fr);gap:5px">${Array.from({ length: 32 }, (_, i) => { const v = (Math.sin(i * 1.7) + 1) / 2; return `<div style="height:30px;border:2px solid #000;background:${v > 0.66 ? C.coral : v > 0.33 ? C.amber : C.green}"></div>`; }).join("")}</div>
    <div style="font-family:JBM;font-size:13px;color:#8b93a7;margin-top:8px">District drought-risk heatmap</div></div>
   <div class="grid">
    <div class="card"><div class="lbl">Trigger: NASA / NDVI</div><div style="display:flex;align-items:flex-end;gap:8px;height:110px">${[0.82, 0.78, 0.7, 0.55, 0.42, 0.31, 0.24].map((v, i) => `<div style="flex:1;height:${v * 100}%;background:${v < 0.35 ? C.coral : C.green};border:2px solid #000"></div>`).join("")}</div><div style="font-family:JBM;font-weight:700;color:${C.coral};margin-top:8px">NDVI 0.24 &lt; 0.35 → DROUGHT CONFIRMED</div></div>
    <div class="card" style="background:${C.green};color:#000"><div class="lbl" style="color:#063">Payout</div><div class="big" style="font-size:54px">₹42,000</div><div style="font-family:JBM;font-weight:700">Sent to 0x7a3…f91 · 3 min after trigger</div></div>
   </div>
  </div><div class="illus">ILLUSTRATION</div></div>`,

  uronexa: `<div class="app"><div class="bar"><div class="brand"><span class="dot" style="background:${C.purple}"></span>URONEXA · Strip analysis</div><span class="tag">OPENCV · 10 PADS</span></div>
  <div class="card" style="display:flex;gap:6px;padding:14px;margin-bottom:22px;align-items:center"><div style="font-family:JBM;font-weight:700;width:90px">STRIP</div>${["#f6e58d", "#badc58", "#ffbe76", "#7ed6df", "#e056fd", "#686de0", "#ff7979", "#f9ca24", "#6ab04c", "#30336b"].map((c) => `<div style="flex:1;height:46px;background:${c};border:3px solid #000"></div>`).join("")}</div>
  <div class="grid" style="grid-template-columns:1.4fr 1fr">
   <div class="card"><div class="lbl">Readings</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 24px;font-family:JBM;font-weight:700;font-size:16px">
    ${[["Glucose", "Normal", C.green], ["Protein", "Trace", C.amber], ["pH", "6.0", C.green], ["Blood", "Neg", C.green], ["Ketones", "Neg", C.green], ["Nitrite", "Neg", C.green], ["Leukocytes", "+1", C.amber], ["Bilirubin", "Neg", C.green], ["Urobilinogen", "0.2", C.green], ["Sp. gravity", "1.020", C.green]].map(([n, v, c]) => `<div style="display:flex;justify-content:space-between;border-bottom:2px dashed #2f3650;padding:5px 0"><span>${n}</span><span style="color:${c}">${v}</span></div>`).join("")}
   </div></div>
   <div class="grid">
    <div class="card" style="text-align:center"><div class="lbl" style="text-align:left">Clinical risk</div>${gauge(0.35, C.teal, 250, "LOW–MODERATE")}</div>
    <div class="card" style="display:flex;gap:14px;align-items:center"><div style="width:84px;height:84px;background:#fff;border:3px solid #000;background-image:linear-gradient(90deg,#000 50%,transparent 50%),linear-gradient(#000 50%,transparent 50%);background-size:14px 14px;flex:none"></div><div style="font-family:JBM;font-size:13px"><b style="color:${C.green}">ANCHORED ON-CHAIN</b><br/>tx 0x9c1e…44ab<br/>IPFS bafy…k3q</div></div>
   </div>
  </div><div class="illus">ILLUSTRATION</div></div>`,

  prapti: `<div class="app"><div class="bar"><div class="brand"><span class="dot" style="background:${C.green}"></span>Prapti-AI · Lost &amp; Found</div><span class="tag">CLIP · PGVECTOR</span></div>
  <div class="grid" style="grid-template-columns:1fr auto 1fr;align-items:center">
   <div class="card"><div class="lbl">Lost report</div><div style="height:150px;border:3px solid #000;background:#2a3046;display:grid;place-items:center;font-family:Bungee;font-size:22px;color:#8b93a7">“blue leather wallet,<br/>keychain tag”</div><div style="margin-top:10px">${["wallet", "blue", "leather", "food court"].map((t) => `<span class="chip">${t}</span>`).join("")}</div></div>
   <div style="text-align:center"><div style="font-family:Bungee;font-size:48px;color:${C.green};text-shadow:4px 4px 0 #000">MATCH!</div><div style="font-family:Bungee;font-size:36px">94%</div></div>
   <div class="card"><div class="lbl">Found item</div><div style="height:150px;border:3px solid #000;background:linear-gradient(135deg,#3D5AFE,#1e2a8a);position:relative"><div style="position:absolute;right:14px;top:14px;width:90px;height:56px;background:repeating-linear-gradient(45deg,#555 0 6px,#777 6px 12px);border:2px solid #000;font-family:JBM;font-size:11px;color:#fff;display:grid;place-items:center">ID BLURRED</div></div><div style="margin-top:10px">${["wallet", "blue", "auto-tagged"].map((t) => `<span class="chip">${t}</span>`).join("")}</div></div>
  </div>
  <div class="grid" style="grid-template-columns:1.3fr 1fr;margin-top:22px">
   <div class="card"><div class="lbl">Claim check</div><div style="font-size:18px">“What&apos;s written on the keychain tag?”</div><div style="font-family:JBM;font-weight:700;color:${C.green};margin-top:8px">✓ Correct · 1 of 3 tries used</div></div>
   <div class="card" style="display:flex;gap:14px;align-items:center"><div style="width:84px;height:84px;background:#fff;border:3px solid #000;background-image:linear-gradient(90deg,#000 50%,transparent 50%),linear-gradient(#000 50%,transparent 50%);background-size:12px 12px;flex:none"></div><div style="font-family:JBM;font-size:14px"><b>ONE-TIME QR</b><br/>handover at Security Desk<br/><span style="color:${C.green}">email sent ✓</span></div></div>
  </div><div class="illus">ILLUSTRATION</div></div>`,

  hematrust: `<div class="app"><div class="bar"><div class="brand"><span class="dot" style="background:${C.coral}"></span>HemaTrust · Sample check</div><span class="tag" style="background:${C.coral}">WRONG BLOOD IN TUBE?</span></div>
  <div class="grid" style="grid-template-columns:1fr 1.15fr">
   <div class="card" style="text-align:center"><div class="lbl" style="text-align:left">Biological fingerprint vs new report</div>${radar([0.62, 0.58, 0.66, 0.6, 0.64, 0.57], C.teal, 340, 0.3, { vals: [0.95, 0.3, 1, 0.28, 0.9, 0.35], color: C.coral })}<div style="font-family:JBM;font-size:14px"><span style="color:${C.teal}">■ history (6 reports)</span> &nbsp; <span style="color:${C.coral}">■ new sample</span></div></div>
   <div class="grid">
    <div class="card" style="background:${C.coral};color:#000"><div style="font-family:Bungee;font-size:58px;line-height:1">HALT!</div><div style="font-family:JBM;font-weight:700;font-size:16px">Confidence this is the same patient: 18%</div></div>
    <div class="card"><div class="lbl">Values that don't fit</div>
     ${[["Haemoglobin", "+41% overnight"], ["MCV", "92 → 71 fL"], ["Platelets", "−58%"], ["Blood group marker", "mismatch"]].map(([n, v]) => `<div style="display:flex;justify-content:space-between;font-family:JBM;font-weight:700;font-size:16px;border-bottom:2px dashed #2f3650;padding:8px 0"><span>${n}</span><span style="color:${C.coral}">${v}</span></div>`).join("")}
     <div style="margin-top:12px;font-size:16px">Recommended: re-draw sample before transfusion.</div></div>
   </div>
  </div><div class="illus">ILLUSTRATION</div></div>`,

  grainloop: `<div class="app"><div class="bar"><div class="brand"><span class="dot" style="background:${C.green}"></span>GrainLoop · Marketplace</div><span class="tag">FARM → HOME</span></div>
  <div class="grid" style="grid-template-columns:1.2fr 1fr">
   <div class="card"><div class="lbl">Listing</div><div style="display:flex;gap:18px;align-items:center"><div style="width:130px;height:130px;border:3px solid #000;background:#d9c08c;border-radius:40% 40% 20% 20%;display:grid;place-items:center;font-family:Bungee;font-size:26px;color:#000">25 kg</div><div><div style="font-family:Bungee;font-size:30px">Sona Masoori rice</div><div style="font-family:JBM;color:#8b93a7">Sold by Ramu · Mandya farm · harvested last week</div><div style="font-family:Bungee;font-size:40px;color:${C.green};margin-top:6px">₹48/kg</div></div></div>
   <div style="margin-top:16px;background:${C.green};color:#000;border:3px solid #000;box-shadow:5px 5px 0 #000;padding:12px 16px;font-family:Bungee;font-size:22px;display:inline-block">BUY DIRECT →</div></div>
   <div class="card"><div class="lbl">Where the money goes</div>
    <div style="font-family:JBM;font-weight:700;margin-bottom:6px">Through middlemen</div>
    <div style="display:flex;height:42px;border:3px solid #000">${[["Farmer", 30, C.green], ["Agent", 20, "#8b93a7"], ["Trader", 25, "#6b7285"], ["Retail", 25, "#4b5165"]].map(([n, w, c]) => `<div style="width:${w}%;background:${c};font-family:JBM;font-size:12px;font-weight:700;color:#000;display:grid;place-items:center">${n}</div>`).join("")}</div>
    <div style="font-family:JBM;font-weight:700;margin:16px 0 6px">With GrainLoop</div>
    <div style="display:flex;height:42px;border:3px solid #000">${[["Farmer", 82, C.green], ["Delivery", 18, C.amber]].map(([n, w, c]) => `<div style="width:${w}%;background:${c};font-family:JBM;font-size:12px;font-weight:700;color:#000;display:grid;place-items:center">${n}</div>`).join("")}</div>
    <div style="margin-top:16px;font-size:17px">Farmer earns more. Family pays less.</div></div>
  </div>
  <div class="card" style="margin-top:22px;font-family:JBM;font-size:15px;color:${C.amber}">TO BE CONTINUED… then the drought came → Chapter 3: InsureChain</div>
  <div class="illus">ILLUSTRATION</div></div>`,
};

const projects = [
  ["neurosense", 1, "NeuroSense", "The Silent Signals", C.teal, "neurosense-illustration"],
  ["nirnaya", 2, "Nirnaya.ai", "The Quiet Exit", C.amber, "nirnaya-illustration"],
  ["insurechain", 3, "InsureChain", "The Farmer and the Drought", C.coral, "insurechain-illustration"],
  ["aura", 4, "AURA", "Training Day, Again", C.blue, "aura-still-5"],
  ["uronexa", 5, "URONEXA", "The Strip Doesn't Lie", C.purple, "uronexa-illustration"],
  ["quest-for-teamid", 6, "Quest for TeamID", "The Boring Form", C.teal, "quest-for-teamid-screenshot"],
  ["prapti-ai", 7, "Prapti-AI", "Lost on Campus", C.green, "prapti-illustration"],
  ["logiclab-pro", 8, "LogicLab Pro", "Lost in the Truth Table", C.amber, "logiclab-pro-screenshot"],
  ["trustledger", 9, "TrustLedger", "The Fake Degree", C.green, "trustledger-still-3"],
  ["chain-of-custody", 10, "Chain of Custody", "Who Swapped the Box?", C.blue, "chain-of-custody-still-1"],
  ["hematrust", 11, "HemaTrust", "Wrong Blood in Tube", C.coral, "hematrust-illustration"],
  ["grainloop", 12, "GrainLoop", "Before the Chain", C.green, "grainloop-illustration"],
];

const cover = ([id, num, name, chapter, accent, img]) => base(1200, 675, `
<div style="position:absolute;inset:0;background:${accent};background-image:radial-gradient(rgba(13,15,20,.22) 2px,transparent 2.2px);background-size:16px 16px"></div>
<div style="position:absolute;left:-80px;top:-120px;width:640px;height:640px;background:repeating-conic-gradient(rgba(255,255,255,.18) 0 8deg,transparent 8deg 16deg);border-radius:50%"></div>
<div style="position:absolute;left:44px;top:40px;font-family:JBM;font-weight:700;font-size:22px;background:${C.ink};color:${C.amber};padding:8px 14px">ISSUE #207 · CHAPTER ${num}</div>
<div style="position:absolute;left:44px;top:120px;width:540px;z-index:2">
 <div style="font-family:Bungee;font-size:${Math.min(84, Math.floor(540 / (Math.max(...name.split(" ").map((w) => w.length)) * 0.8)))}px;line-height:.95;color:#fff;-webkit-text-stroke:4px ${C.ink};paint-order:stroke fill;text-shadow:7px 7px 0 ${C.ink}">${name}</div>
 <div style="margin-top:26px;display:inline-block;background:#fff;border:4px solid ${C.ink};box-shadow:7px 7px 0 ${C.ink};padding:12px 18px;font-family:SG;font-weight:700;font-size:30px;line-height:1.1;transform:rotate(-2deg)">“${chapter}”</div>
</div>
<div style="position:absolute;right:-30px;top:96px;width:640px;height:400px;border:6px solid ${C.ink};box-shadow:12px 12px 0 ${C.ink};transform:rotate(4deg);overflow:hidden;background:#000"><img src="${fs(`public/img/projects/${img}.webp`)}" style="width:100%;height:100%;object-fit:cover;object-position:top left"/></div>
<div style="position:absolute;left:44px;bottom:34px;font-family:Bungee;font-size:28px;color:${C.ink}">▶ TAP TO PLAY THE STORY</div>
`);

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
async function shot(html, w, h, out, q = 82, pg = page) {
  const page = pg;
  const f = path.join(tmp, "page.html");
  writeFileSync(f, html);
  await page.setViewportSize({ width: w, height: h });
  await page.goto(pathToFileURL(f).href);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
  const png = path.join(tmp, "shot.png");
  await page.screenshot({ path: png });
  if (out.endsWith(".webp")) execFileSync("convert", [png, "-quality", String(q), out]);
  else if (out.endsWith(".jpg")) execFileSync("convert", [png, "-quality", String(q), out]);
  else execFileSync("cp", [png, out]);
  console.log("wrote", path.relative(root, out));
}

const hd = await browser.newPage({ deviceScaleFactor: 1400 / 1120 });
for (const [id, html] of Object.entries(illustrations)) await shot(base(1120, 630, html), 1120, 630, pub(`img/projects/${id}-illustration.webp`), 82, hd);
for (const p of projects) await shot(cover(p), 1200, 675, pub(`img/covers/${p[0]}.webp`), 80);

const icon = (s) => base(s, s, `<div style="position:absolute;inset:0;background:${C.ink};display:grid;place-items:center"><div style="width:72%;height:72%;background:${C.teal};border:${s / 32}px solid ${C.paper};box-shadow:${s / 18}px ${s / 18}px 0 ${C.coral};display:grid;place-items:center;font-family:Bungee;font-size:${s * 0.3}px;color:${C.ink};transform:rotate(-4deg)">SK</div></div>`);
await shot(icon(512), 512, 512, pub("icons/icon-512.png"));
await shot(icon(192), 192, 192, pub("icons/icon-192.png"));
await shot(icon(180), 180, 180, pub("icons/apple-touch-icon.png"));

await browser.close();
rmSync(tmp, { recursive: true, force: true });
