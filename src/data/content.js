export const routeComparison = {
  niw: {
    label: "EB2 NIW",
    subtitle: "National Interest Waiver — Self-Petitioned",
    color: "cyan",
    advantages: [
      "No employer required — fully self-petitioned",
      "No labor certification (PERM) — saves 12–18 months",
      "Can file and stay employed anywhere",
      "Strong fit: AI equity + MSME research = national importance",
      "400+ MSME reach across 25 NYS Centers strengthens Prong 3",
    ],
    challenges: [
      "Petition letter quality is make-or-break — must be compelling",
      "5 strong recommendation letters required from experts",
      "Prong 2 (well-positioned) needs more evidence — build now",
      "RFE risk if national importance argument is thin",
      "Self-represented petitions face higher scrutiny",
    ],
    timeline: "8–12 months (with premium processing on I-140: ~45 days)",
    cost: "~$3,300–$4,000 (I-140 + I-907 + I-485 fees)",
    recommendation: "PRIMARY TRACK — pursue immediately",
  },
  eb3: {
    label: "EB3 Employer",
    subtitle: "Employer-Sponsored — Welcome to Chinatown",
    color: "amber",
    advantages: [
      "Employer bears most of the petition burden",
      "Clear path if WTC agrees to sponsor",
      "Strong cultural + mission alignment with WTC",
      "Can run parallel to NIW without conflict",
    ],
    challenges: [
      "Requires WTC to agree and fund sponsorship (~$5,000–$10,000+)",
      "PERM labor certification takes 12–18 months",
      "WTC is a small non-profit — may lack immigration experience",
      "Job must remain substantially the same through the process",
      "Ghana EB3 backlog could add years of wait time",
    ],
    timeline: "3–5 years (PERM + I-140 + priority date wait)",
    cost: "~$5,000–$10,000 for employer; ~$1,500–$3,000 for employee",
    recommendation: "PARALLEL TRACK — pursue if WTC agrees by Week 6",
  },
};

export const dhanasarProngs = [
  {
    number: 1,
    title: "Substantial Merit & National Importance",
    strength: "strong",
    summary:
      "The proposed endeavor has both substantial merit and national importance.",
    yourCase:
      "AI equity research directly addresses the national priority of closing the digital divide for immigrant-owned MSMEs — a sector employing millions and driving urban economic resilience. Your capstone research and 400+ MSME training reach demonstrates tangible impact on US economic competitiveness.",
    evidence: [
      "Capstone: 'Cyborg Enterprises and the Urban Future' — AI + MSME resilience",
      "400+ MSMEs trained across 25 NYS Entrepreneurship Assistance Centers",
      "Google AI Professional Certificate — establishes technical credibility",
      "WTC AI Training Coach role — applied AI equity in practice",
    ],
    color: "green",
  },
  {
    number: 2,
    title: "Well-Positioned to Advance the Endeavor",
    strength: "moderate",
    summary:
      "The foreign national is well-positioned to advance the proposed endeavor.",
    yourCase:
      "Dual MA (Global Studies + International Relations) from Bard/CEU with capstone focus. Research RA to Prof. Gayatri Spivak (Columbia). 8 years cross-sector experience. However, peer-reviewed publications and citations would strengthen this prong — focus evidence-building here.",
    evidence: [
      "Dual MA: Bard College + Central European University (May 2026)",
      "BSc Business Administration, Ashesi University (2017)",
      "Research RA to Prof. Gayatri Spivak, Columbia University (2021)",
      "Melton Foundation Global Solvers + OSUN fellowships",
      "8 years: higher ed, social entrepreneurship, rural dev, urban AI policy",
    ],
    color: "amber",
    buildNote:
      "Action: Request at least 2 letters from academics who can speak to your research contributions. Quantify impact wherever possible.",
  },
  {
    number: 3,
    title: "Beneficial to Waive Job Offer & Labor Cert",
    strength: "moderate",
    summary:
      "On balance, it would be beneficial to the United States to waive the job offer and labor certification requirements.",
    yourCase:
      "Your work spans 25 NYS Entrepreneurship Assistance Centers statewide — not a single employer. This multi-center reach is a key argument: you cannot be sponsored by one employer without losing the national scope of your impact. Frame this carefully.",
    evidence: [
      "Work spans 25 NYS Centers — statewide, not tied to single employer",
      "Research benefits entire MSME sector, not one organization",
      "Self-petition enables continued multi-stakeholder collaboration",
      "No labor market harm — creating AI curriculum for underserved communities",
    ],
    color: "amber",
    buildNote:
      "Action: In petition letter, explicitly argue that a single-employer requirement would artificially limit your national-scope contributions.",
  },
];

export const criticalWarnings = [
  {
    id: "travel-warning",
    level: "critical",
    icon: "🚨",
    title: "Do NOT Travel Internationally After Filing I-485",
    body: "You must have Advance Parole (Form I-131) approved before leaving the US after filing I-485. Departing without it abandons your Adjustment of Status application.",
  },
  {
    id: "f1-status-warning",
    level: "critical",
    icon: "🚨",
    title: "Do NOT Let F-1 Grace Period Expire",
    body: "You have a 60-day grace period after graduation (May 2026). You must be enrolled in a bridge program (language school or university research lab) before the grace period ends. Unlawful presence bars future immigration benefits.",
  },
  {
    id: "j1-warning",
    level: "warning",
    icon: "⚠️",
    title: "J-1 Visa: Consult Attorney First",
    body: "If you are considering J-1 status, the 212(e) home residency requirement (2 years in Ghana) may apply and can block your green card for years. Do not change to J-1 without consulting an immigration attorney.",
  },
  {
    id: "fees-warning",
    level: "warning",
    icon: "⚠️",
    title: "Verify All USCIS Fees Before Filing",
    body: "USCIS fees change frequently. Always verify current amounts at uscis.gov/fees before submitting payment. Filing with the wrong fee amount will result in rejection.",
  },
  {
    id: "visa-bulletin-warning",
    level: "warning",
    icon: "⚠️",
    title: "Check Ghana Priority Dates Monthly",
    body: "Check the USCIS Visa Bulletin every month for Ghana EB2 and EB3 priority dates. If your priority date is not current, you cannot file I-485 concurrently with I-140.",
  },
];

export const legalResources = [
  {
    name: "NYLAG — New York Legal Assistance Group",
    url: "https://nylag.org",
    description: "Free civil legal services for low-income New Yorkers. Immigration unit handles NIW and AOS cases.",
    type: "free",
  },
  {
    name: "CUNY Citizenship Now!",
    url: "https://www.cuny.edu/about/administration/offices/communications-marketing/citizenship-now/",
    description: "Free immigration legal services. Offices in multiple NYC boroughs.",
    type: "free",
  },
  {
    name: "Catholic Charities Archdiocese of NY",
    url: "https://www.catholiccharitiesny.org/our-programs/immigration-services",
    description: "Low-cost immigration legal services, Brooklyn and Manhattan locations.",
    type: "low-cost",
  },
  {
    name: "Immigrant Justice Corps",
    url: "https://www.immigrantjusticecorps.org",
    description: "Free legal representation for immigrants in the New York area.",
    type: "free",
  },
];

export const keyForms = [
  { form: "I-140", purpose: "Immigrant Petition for Alien Workers (NIW or employer)", who: "Me (NIW) or Employer (EB3)", stream: "both", critical: true },
  { form: "I-485", purpose: "Application to Register Permanent Residence (AOS)", who: "Me", stream: "both", critical: true },
  { form: "I-131", purpose: "Advance Parole — travel document while I-485 pending", who: "Me — CRITICAL before any travel", stream: "both", critical: true },
  { form: "I-765", purpose: "Employment Authorization Document (EAD)", who: "Me", stream: "both", critical: false },
  { form: "I-693", purpose: "Medical Examination by USCIS Civil Surgeon", who: "Me (civil surgeon completes)", stream: "both", critical: true },
  { form: "I-907", purpose: "Premium Processing for I-140 (~$2,805 — verify at uscis.gov)", who: "Me", stream: "niw", critical: false },
  { form: "ETA-9089", purpose: "PERM Labor Certification", who: "Employer (WTC) — EB3 only", stream: "eb3", critical: false },
];
