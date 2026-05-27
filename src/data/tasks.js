export const weeklyTasks = [
  {
    week: 1,
    label: "Week 1 — Status Protection & Foundation",
    tasks: [
      { id: "w1-1", stream: "status", priority: "critical", text: "Contact Bard DSO — confirm exact grace period end date", forms: [] },
      { id: "w1-2", stream: "status", priority: "critical", text: "Research bridge program options: language school or university research lab/fellowship", forms: [] },
      { id: "w1-3", stream: "both",   priority: "high",     text: "Start collecting diplomas, transcripts (Bard MA, CEU MA, Ashesi BSc)", forms: [] },
      { id: "w1-4", stream: "niw",    priority: "high",     text: "Compile list of all awards, certifications, and publications", forms: [] },
      { id: "w1-5", stream: "niw",    priority: "critical", text: "Draft outreach emails to 5 recommendation letter writers", forms: [] },
      { id: "w1-6", stream: "niw",    priority: "high",     text: "Download and read USCIS I-140 instructions (NIW section)", forms: ["I-140"] },
    ],
  },
  {
    week: 2,
    label: "Week 2 — Outreach & Document Gathering",
    tasks: [
      { id: "w2-1", stream: "niw",    priority: "critical", text: "Send recommendation letter requests with 1-page narrative summary to all 5 writers", forms: [] },
      { id: "w2-2", stream: "both",   priority: "high",     text: "Gather all employment letters (WTC, past employers)", forms: [] },
      { id: "w2-3", stream: "both",   priority: "high",     text: "Collect all certificates: Google AI Professional, Melton Foundation, OSUN", forms: [] },
      { id: "w2-4", stream: "niw",    priority: "high",     text: "Download capstone PDF — finalize citation for petition", forms: [] },
      { id: "w2-5", stream: "status", priority: "critical", text: "Decision Gate: Confirm bridge program enrollment plan", forms: [] },
      { id: "w2-6", stream: "eb3",    priority: "medium",   text: "Research PERM / EB3 process — prepare 1-page summary for WTC", forms: ["ETA-9089"] },
    ],
  },
  {
    week: 3,
    label: "Week 3 — NIW Petition Drafting Begins",
    tasks: [
      { id: "w3-1", stream: "niw",    priority: "critical", text: "Draft Section 1 of petition letter: Prong 1 — Substantial merit & national importance (AI equity, MSME resilience)", forms: [] },
      { id: "w3-2", stream: "niw",    priority: "high",     text: "Begin immigration-format CV (no page limit — include everything)", forms: [] },
      { id: "w3-3", stream: "both",   priority: "high",     text: "Organize all documents into labeled folders (physical + digital)", forms: [] },
      { id: "w3-4", stream: "niw",    priority: "high",     text: "Research comparable NIW approval cases in AI/education/immigrant policy fields", forms: [] },
      { id: "w3-5", stream: "eb3",    priority: "medium",   text: "Schedule meeting with WTC Executive Director (set for Week 4)", forms: [] },
    ],
  },
  {
    week: 4,
    label: "Week 4 — Petition Letter Prongs 2 & 3",
    tasks: [
      { id: "w4-1", stream: "niw",    priority: "critical", text: "Draft Section 2: Prong 2 — Well-positioned to advance the endeavor (dual MA, 400+ MSME reach, Spivak RA)", forms: [] },
      { id: "w4-2", stream: "niw",    priority: "critical", text: "Draft Section 3: Prong 3 — Beneficial to waive job offer (multi-center statewide work, not single employer)", forms: [] },
      { id: "w4-3", stream: "niw",    priority: "high",     text: "Complete immigration CV draft", forms: [] },
      { id: "w4-4", stream: "eb3",    priority: "medium",   text: "Employer outreach meeting with WTC Executive Director — present sponsorship case", forms: ["ETA-9089"] },
      { id: "w4-5", stream: "niw",    priority: "critical", text: "Decision Gate: NIW viability check — assess petition strength", forms: [] },
    ],
  },
  {
    week: 5,
    label: "Week 5 — Form Preparation",
    tasks: [
      { id: "w5-1", stream: "niw",    priority: "critical", text: "Complete Form I-140 (EB2 + National Interest Waiver boxes). Verify current filing address at uscis.gov", forms: ["I-140"] },
      { id: "w5-2", stream: "niw",    priority: "high",     text: "Complete Form I-907 (Premium Processing, ~$2,805) — verify fee at uscis.gov", forms: ["I-907"] },
      { id: "w5-3", stream: "both",   priority: "critical", text: "Begin Form I-485 (Adjustment of Status)", forms: ["I-485"] },
      { id: "w5-4", stream: "both",   priority: "critical", text: "Begin Form I-131 (Advance Parole — DO NOT TRAVEL without this approved)", forms: ["I-131"] },
      { id: "w5-5", stream: "both",   priority: "critical", text: "Begin Form I-765 (Employment Authorization Document)", forms: ["I-765"] },
      { id: "w5-6", stream: "niw",    priority: "high",     text: "Revise petition letter incorporating all feedback so far", forms: [] },
    ],
  },
  {
    week: 6,
    label: "Week 6 — Review & Medical Exam",
    tasks: [
      { id: "w6-1", stream: "niw",    priority: "high",     text: "Share petition letter with 2–3 trusted reviewers for feedback", forms: [] },
      { id: "w6-2", stream: "both",   priority: "critical", text: "Schedule medical exam with USCIS-designated civil surgeon (find at uscis.gov/civil-surgeon)", forms: ["I-693"] },
      { id: "w6-3", stream: "both",   priority: "critical", text: "Attend medical exam — bring vaccination records. Cost: $200–500", forms: ["I-693"] },
      { id: "w6-4", stream: "eb3",    priority: "high",     text: "Decision Gate: EB3 track open/close decision based on WTC response", forms: [] },
      { id: "w6-5", stream: "both",   priority: "high",     text: "Check Ghana EB2/EB3 priority dates on USCIS Visa Bulletin", forms: [] },
    ],
  },
  {
    week: 7,
    label: "Week 7 — Attorney Review & Final Assembly",
    tasks: [
      { id: "w7-1", stream: "niw",    priority: "critical", text: "Attorney review of NIW petition letter — contact NYLAG or CUNY Citizenship Now!", forms: [] },
      { id: "w7-2", stream: "both",   priority: "critical", text: "Cross-check all forms against USCIS instructions — no blanks (write N/A)", forms: [] },
      { id: "w7-3", stream: "both",   priority: "high",     text: "Assemble complete filing package — check all required supporting documents", forms: [] },
      { id: "w7-4", stream: "both",   priority: "high",     text: "Prepare filing fees — verify current amounts at uscis.gov/fees", forms: [] },
      { id: "w7-5", stream: "niw",    priority: "critical", text: "Final petition letter revision incorporating attorney feedback", forms: [] },
    ],
  },
  {
    week: 8,
    label: "Week 8 — File & Track",
    tasks: [
      { id: "w8-1", stream: "both",   priority: "critical", text: "Mail complete package via USPS Certified Mail (return receipt) to correct USCIS lockbox", forms: ["I-140", "I-485", "I-907"] },
      { id: "w8-2", stream: "both",   priority: "critical", text: "Create myUSCIS account at my.uscis.gov — set up case status alerts", forms: [] },
      { id: "w8-3", stream: "both",   priority: "high",     text: "Log tracking number — confirm USCIS receives package", forms: [] },
      { id: "w8-4", stream: "both",   priority: "high",     text: "Await I-797 Receipt Notice (typically arrives 2–3 weeks after filing)", forms: [] },
      { id: "w8-5", stream: "status", priority: "critical", text: "Confirm bridge program enrollment is active — F-1 status maintained", forms: [] },
      { id: "w8-6", stream: "both",   priority: "high",     text: "Set monthly reminder to check USCIS Visa Bulletin for Ghana priority dates", forms: [] },
    ],
  },
];

export const streamColors = {
  niw:    { label: "EB2 NIW",  color: "#22d3ee", bg: "rgba(34,211,238,0.1)" },
  eb3:    { label: "EB3",      color: "#fbbf24", bg: "rgba(251,191,36,0.1)" },
  status: { label: "F-1/Status", color: "#a78bfa", bg: "rgba(167,139,250,0.1)" },
  both:   { label: "Both",     color: "#22d3ee", bg: "rgba(34,211,238,0.08)" },
};

export const priorityColors = {
  critical: "#f87171",
  high:     "#fbbf24",
  medium:   "#94a3b8",
};
