/* Plain-language narration for every story panel, plus labels pinned to the 3D objects.
 * lines: shown one after another, like subtitles.  tags: [prop index, label] from the beat's props in projects.ts. */
export type Narration = { lines: string[]; tags: [number, string][] };

export const narration: Record<string, Narration[]> = {
  neurosense: [
    { lines: ["Meet Lakshmi. She loves telling stories to her grandson.", "Lately she stops mid-sentence and asks the same question twice.", "Small changes like these in speech can be early signs of Alzheimer's."], tags: [[1, "Lakshmi, 71"], [2, "Her grandson"], [3, "Lost words"]] },
    { lines: ["Testing for Alzheimer's usually means a brain scan in a big city hospital.", "It is far away and expensive, so most families wait.", "The early years, when treatment helps most, are missed."], tags: [[0, "City hospital · 80 km away"], [1, "Brain scan: very costly"]] },
    { lines: ["With NeuroSense, Lakshmi simply talks into a phone, in Kannada or 7 other Indian languages.", "The app measures 22 tiny signals in her voice: pauses, pitch, jitter, shimmer and more.", "An AI model (quantum + classical) turns them into a risk score, and says when it is unsure."], tags: [[0, "She speaks into a phone"], [1, "Her voice"], [2, "22 voice signals"], [3, "8-qubit AI model"], [4, "Risk score"]] },
    { lines: ["The doctor gets a simple dashboard, trends over time and a PDF report.", "It works without internet and syncs when the signal comes back.", "Result: early screening from a phone, in her own language."], tags: [[0, "Doctor's dashboard"], [1, "Memory & speech over time"], [2, "Works offline, syncs later"], [3, "Doctor"]] },
  ],
  nirnaya: [
    { lines: ["Priya is the best engineer on her team.", "She works late every night, but her promotion keeps getting pushed back.", "Quietly, she starts thinking about leaving."], tags: [[2, "Priya, star engineer"], [3, "Endless overtime"], [4, "Promotion ladder: missing steps"]] },
    { lines: ["One day she resigns, and HR is shocked.", "The warning signs were there, but split across systems nobody connected.", "Replacing a star employee costs months and a lot of money."], tags: [[0, "EXIT"], [2, "HR finds out too late"], [4, "Attendance · reviews · pay: all separate"]] },
    { lines: ["Nirnaya.ai brings attendance, reviews and pay together.", "A machine-learning model (XGBoost) predicts who may leave, about 84% accurate.", "It also explains why: overtime and promotion delays push risk up, fair pay pulls it down."], tags: [[0, "All HR data, combined"], [1, "Prediction model"], [3, "The reasons (SHAP)"]] },
    { lines: ["It suggests a fix that follows company policy, and shows the exact rule it used.", "HR acts early. Priya gets a real growth plan, and she stays.", "New hires also get a 30-60-90 day onboarding plan."], tags: [[1, "HR policy, quoted"], [2, "Priya stays"], [3, "30-60-90 day plan"]] },
  ],
  insurechain: [
    { lines: ["Ramu is a farmer. This season, the rain never came.", "The sun scorched his field and his crops died.", "His whole year's income is gone."], tags: [[3, "Ramu, farmer"], [2, "Drought"], [1, "Crops dying"]] },
    { lines: ["He files an insurance claim, but it disappears into paperwork.", "Officers have to inspect, check and stamp every file by hand.", "The money takes months, often arriving after the next season starts."], tags: [[1, "Claim forms"], [3, "Manual approval"], [4, "Months of waiting"]] },
    { lines: ["With InsureChain, Ramu buys a policy on his phone. AI prices it from his district's risk.", "The policy is a smart contract on the blockchain, so its rules can't be changed later.", "Satellites and weather data watch his field. When drought is confirmed, it triggers."], tags: [[0, "Policy on the blockchain"], [1, "Satellite watches the crops"], [2, "Weather check (oracle)"], [3, "Ramu's farm"], [4, "Wallet on his phone"]] },
    { lines: ["The contract pays Ramu automatically. No forms, no inspections.", "The money arrives in minutes instead of months.", "Next season, he can afford to plant again."], tags: [[1, "Insurance pool"], [2, "Automatic payout"], [3, "Paid in minutes"]] },
  ],
  aura: [
    { lines: ["Kabir just joined a company, and he already knows React.", "But onboarding makes him sit through all 40 modules, starting with React Basics.", "He is bored and learning nothing new."], tags: [[0, "40 training modules"], [1, "Kabir, new hire"]] },
    { lines: ["Every new hire gets the same course, no matter what they already know.", "Weeks pass before they do any real work.", "The company pays for all that lost time."], tags: [[0, "Manager"], [1, "Weeks wasted"]] },
    { lines: ["AURA reads Kabir's resume and the job description.", "AI compares his skills with what the job actually needs.", "It finds the real gaps: here, GraphQL and Tailwind."], tags: [[0, "Resume + job description"], [1, "AI compares them"], [2, "Green: has it · Red: missing"]] },
    { lines: ["AURA builds a short roadmap only for those gaps, with resources and progress tracking.", "A PDF report shows his skills as radar, Gantt and heatmap charts.", "Kabir is productive in two weeks instead of two months."], tags: [[0, "Real AURA dashboard"], [1, "His personal roadmap"]] },
  ],
  uronexa: [
    { lines: ["A urine test strip changes colour to show health markers.", "Lab staff compare those colours by eye against a printed chart.", "Two people can read the same strip differently."], tags: [[0, "Urine test strip"], [1, "Technician 1"], [2, "Technician 2"]] },
    { lines: ["The results are written on paper.", "Paper gets lost, mixed up or changed.", "Meera can't be sure her report is correct, or even hers."], tags: [[1, "Paper reports"], [3, "Meera, patient"]] },
    { lines: ["URONEXA reads the strip from a phone photo using computer vision.", "Each of the 10 colour pads becomes an exact number: glucose, protein, pH and more.", "It then works out a health risk score from 0 to 100."], tags: [[0, "Phone camera scan"], [2, "10 test values"], [3, "Health risk score"]] },
    { lines: ["The result is locked on the blockchain, so nobody can change it.", "A QR code lets any doctor check it instantly.", "A voice assistant reads the results out loud for the patient."], tags: [[1, "Saved on the blockchain"], [2, "QR to verify"], [3, "Read aloud"]] },
  ],
  "quest-for-teamid": [
    { lines: ["Four students want to join PhestoMatrix, their college maths fest.", "Registration is a dull, plain form.", "Nobody is excited to sign up."], tags: [[0, "Plain sign-up form"], [1, "Team of four"]] },
    { lines: ["Quest for TeamID turns signing up into a space adventure.", "The form becomes a galaxy, and every team gets a ship.", "Registering now feels like starting a game."], tags: [[1, "The team's ship"], [2, "The Galactic Guild"]] },
    { lines: ["A bot-check gate (reCAPTCHA) keeps fake sign-ups out.", "Teammates board one by one as they are added, with their ID cards.", "Everything is saved live in the database (Firebase)."], tags: [[1, "Humans only (reCAPTCHA)"], [2, "Boarding one by one"]] },
    { lines: ["A treasure chest opens to reveal their unique Team ID and a fun maths crest.", "A confirmation email is sent automatically.", "Organisers can chat with teams live from an admin panel."], tags: [[0, "Real app screen"], [1, "Team ID revealed"], [2, "Confirmation email"]] },
  ],
  "prapti-ai": [
    { lines: ["Ananya loses her wallet on campus.", "Her post in the WhatsApp group gets buried under other messages.", "Worse, people share photos of found ID cards for everyone to see."], tags: [[2, "Lost wallet"], [3, "Group chat chaos"], [4, "Ananya"]] },
    { lines: ["Rohan finds it and uploads a photo. Faces and ID numbers are blurred automatically.", "AI turns the photo and Ananya's description into patterns it can compare.", "They match: 94% similar."], tags: [[0, "Finder's photo"], [1, "Photo, as AI pattern"], [2, "Description, as AI pattern"]] },
    { lines: ["To claim it, Ananya answers a secret question only the owner would know.", "A one-time QR code is scanned at handover, so nobody else can claim it.", "She gets her wallet back, plus a confirmation email."], tags: [[1, "Secret question"], [2, "One-time QR code"], [3, "Ananya"], [4, "Rohan"]] },
  ],
  "logiclab-pro": [
    { lines: ["Logic gates are the building blocks of every computer.", "Students usually learn them from flat textbook diagrams.", "It's hard to picture how the signals actually flow."], tags: [[0, "Flat textbook diagram"], [1, "Confused student"]] },
    { lines: ["LogicLab Pro lets students drag gates onto a screen and wire them up.", "Signals flow visibly, and the light turns on when the logic is right.", "The truth table and Boolean formula are written automatically."], tags: [[0, "AND gate"], [1, "OR gate"], [2, "NOT gate"], [3, "Output light"], [4, "Signal flowing"]] },
    { lines: ["Teachers set challenges, and answers are graded automatically.", "Progress shows on a teacher dashboard and leaderboard.", "The invention is a published Indian patent: Application No. 202641035966."], tags: [[0, "Real LogicLab screen"], [1, "Patent published"]] },
  ],
  trustledger: [
    { lines: ["A recruiter receives two degree certificates that look exactly the same.", "One of them is fake.", "Checking with the university by email can take weeks."], tags: [[1, "Real degree"], [2, "Fake degree"], [3, "Recruiter"]] },
    { lines: ["With TrustLedger, the university saves a unique fingerprint (a hash) of each real certificate.", "The fingerprint is stored on the Ethereum blockchain, where it can't be edited.", "Only the university's own wallet is allowed to add certificates."], tags: [[0, "University"], [1, "Certificate → fingerprint"], [2, "Stored on Ethereum"], [3, "Only the university can issue"]] },
    { lines: ["The recruiter uploads both certificates.", "The real one matches the stored fingerprint: VERIFIED.", "The fake one matches nothing: FORGED. Checked in seconds."], tags: [[1, "Match: verified"], [2, "No match: forged"]] },
  ],
  "chain-of-custody": [
    { lines: ["A parcel travels from the seller, to a warehouse, to the customer.", "Somewhere on the way, someone swaps the box.", "Nobody can prove where it happened."], tags: [[0, "Delivery truck"], [1, "The parcel"], [2, "Someone swaps it"]] },
    { lines: ["With Chain of Custody, every handler scans the parcel's QR code.", "They sign each scan with their crypto wallet, so it's tied to them.", "Every scan is saved on the blockchain with time, place and role."], tags: [[1, "Scan at every stop"], [2, "Each scan = a block"], [3, "Signed with a wallet"]] },
    { lines: ["The customer scans the box when it arrives.", "Its data doesn't match the record: TAMPERED.", "The audit log shows exactly which stop broke the chain."], tags: [[0, "Real audit log"], [1, "Tampering detected"], [2, "Customer"]] },
  ],
  hematrust: [
    { lines: ["In a busy lab, two blood samples get their labels swapped.", "Doctors call this 'wrong blood in tube'.", "A nurse is about to give a transfusion based on the wrong sample."], tags: [[1, "Patient A's blood"], [2, "Patient B's blood"], [3, "Nurse"]] },
    { lines: ["HemaTrust keeps each patient's 'biological fingerprint' from past blood tests.", "It lays the new report over it. Values that jump impossibly far stand out in red.", "Confidence that it's the same patient drops to 18%."], tags: [[0, "Patient's usual values"], [1, "New sample"], [2, "Same-patient confidence"]] },
    { lines: ["A red alert stops the transfusion before it happens.", "It lists exactly which values don't fit, so staff know why.", "A fresh sample is taken. A dangerous mistake is avoided."], tags: [[1, "Red alert"], [2, "Transfusion stopped"]] },
  ],
  grainloop: [
    { lines: ["Ramu sells his grain to a middleman at a low price.", "It passes through more middlemen, and each one adds a profit.", "The city family pays far more, while Ramu earns the least."], tags: [[0, "Ramu, farmer"], [2, "Middlemen"], [5, "City family"]] },
    { lines: ["GrainLoop connects farmers directly with customers.", "Ramu lists his grain online, and the family orders straight from him.", "No middlemen in between."], tags: [[1, "Ramu's farm"], [2, "Family's home"], [3, "Direct link"]] },
    { lines: ["Ramu earns more, and the family pays less.", "This was step one. Next, Ramu needed protection from bad weather…", "…which became Chapter 3: InsureChain."], tags: [[1, "Fair earnings"], [2, "Ramu"]] },
  ],
  arthsetu: [
    { lines: ["Meet Neha. She runs a small startup with an AI support bot.", "Customers love the bot, but the AI bill grows every month.", "This month it is higher again, and nobody knows why."], tags: [[2, "Neha, founder"], [3, "Monthly AI bill"], [4, "Money going out"]] },
    { lines: ["The team picked the biggest AI model at launch and never changed it.", "Even simple jobs, like tagging tickets, go to the most expensive model.", "Nobody has time to compare 19 models and their prices."], tags: [[0, "The most expensive model"], [2, "No time to check"], [3, "The team"]] },
    { lines: ["With Arthsetu, Neha just describes her app in plain English.", "An AI fills in the form. Plain code then does all the maths, the same every time.", "It tries four ways to save: a cheaper model, caching, batch pricing and routing."], tags: [[0, "Plain English"], [1, "The form, filled in"], [2, "Four ways to save"], [3, "Savings found"]] },
    { lines: ["Her report shows the bill going from $4,554 to $562 a month, 88% less.", "Every price links to its official source, so her boss can check it.", "She shares the link, and a waiting clock shows what each day of delay costs."], tags: [[0, "Real Arthsetu report"], [1, "Money saved"], [2, "Neha, relieved"]] },
  ],
};
