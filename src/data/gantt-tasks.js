// All dates are relative offsets (in days) from the user's chosen start date.
// The dashboard "Set Start Date" input computes actual dates at runtime.

export const ganttTaskTemplates = [
  {
    id: "status-bridge",
    name: "Status & Bridge Plan",
    stream: "status",
    offsetStart: 0,
    offsetEnd: 13,
    progress: 0,
    description:
      "Contact Bard DSO, confirm grace period end date, identify bridge program (language school or research lab). Do NOT let status lapse.",
    forms: [],
    week: "1-2",
    priority: "critical",
  },
  {
    id: "doc-gathering",
    name: "Document Gathering",
    stream: "both",
    offsetStart: 0,
    offsetEnd: 20,
    progress: 0,
    description:
      "Collect: both MA diplomas + transcripts, BSc diploma, all employment letters, certificates (Melton, OSUN, Google AI), capstone PDF.",
    forms: [],
    week: "1-3",
    priority: "high",
  },
  {
    id: "rec-letters",
    name: "Recommendation Letters",
    stream: "niw",
    offsetStart: 0,
    offsetEnd: 27,
    progress: 0,
    description:
      "Contact 5 writers: Prof. Gayatri Spivak (Columbia), Bard thesis supervisor, WTC Executive Director, Melton Foundation program officer, OSUN faculty. Send each a 1-page narrative summary.",
    forms: [],
    week: "1-4",
    priority: "critical",
  },
  {
    id: "niw-petition-letter",
    name: "NIW Petition Letter",
    stream: "niw",
    offsetStart: 14,
    offsetEnd: 34,
    progress: 0,
    description:
      "Draft 8–12 page petition letter structured around 3 Dhanasar prongs. Lead with AI equity + MSME national importance. Second draft incorporates peer feedback.",
    forms: [],
    week: "3-5",
    priority: "critical",
  },
  {
    id: "immigration-cv",
    name: "Immigration CV",
    stream: "niw",
    offsetStart: 14,
    offsetEnd: 27,
    progress: 0,
    description:
      "Write comprehensive immigration-format CV (no page limit). Include all education, employment, awards, certifications, presentations, publications.",
    forms: [],
    week: "3-4",
    priority: "high",
  },
  {
    id: "employer-outreach",
    name: "EB3 Employer Outreach",
    stream: "eb3",
    offsetStart: 21,
    offsetEnd: 34,
    progress: 0,
    description:
      "Request private meeting with WTC Executive Director. Frame as retention + mission alignment conversation. Bring 1-page cost/process summary.",
    forms: ["ETA-9089"],
    week: "4-5",
    priority: "medium",
  },
  {
    id: "i140-form",
    name: "I-140 Form Preparation",
    stream: "niw",
    offsetStart: 28,
    offsetEnd: 41,
    progress: 0,
    description:
      "Complete Form I-140 (check EB2 + National Interest Waiver boxes). No blanks — write N/A where not applicable. Verify filing address on USCIS.gov.",
    forms: ["I-140", "I-907"],
    week: "5-6",
    priority: "critical",
  },
  {
    id: "i485-form",
    name: "I-485 + I-131 + I-765",
    stream: "both",
    offsetStart: 28,
    offsetEnd: 48,
    progress: 0,
    description:
      "Complete I-485 (AOS), I-131 (Advance Parole — DO NOT TRAVEL WITHOUT THIS), I-765 (EAD). File concurrently with I-140 if Ghana priority date is current.",
    forms: ["I-485", "I-131", "I-765", "I-693"],
    week: "5-7",
    priority: "critical",
  },
  {
    id: "peer-review",
    name: "Peer Review & Self-Check",
    stream: "niw",
    offsetStart: 35,
    offsetEnd: 48,
    progress: 0,
    description:
      "Share petition letter with 2–3 trusted reviewers. Attorney review of final draft (NYLAG or CUNY Citizenship Now). Cross-check all forms against USCIS instructions.",
    forms: [],
    week: "6-7",
    priority: "high",
  },
  {
    id: "medical-exam",
    name: "Medical Exam (I-693)",
    stream: "both",
    offsetStart: 35,
    offsetEnd: 48,
    progress: 0,
    description:
      "Schedule with USCIS-designated civil surgeon (find at uscis.gov). Bring vaccination records. Cost $200–500. Results valid 2 years. Required for I-485.",
    forms: ["I-693"],
    week: "6-7",
    priority: "critical",
  },
  {
    id: "file-and-track",
    name: "File Petitions + Setup Tracking",
    stream: "both",
    offsetStart: 49,
    offsetEnd: 56,
    progress: 0,
    description:
      "Mail complete package via USPS Certified Mail. Create myUSCIS account. Set up case status alerts. Log receipt notice (I-797) when it arrives (2–3 weeks).",
    forms: ["I-140", "I-485", "I-907"],
    week: "8",
    priority: "critical",
  },
];

// Resolves template tasks into concrete tasks with actual dates
export function resolveTaskDates(startDate) {
  const base = new Date(startDate);
  return ganttTaskTemplates.map((t) => {
    const start = new Date(base);
    start.setDate(base.getDate() + t.offsetStart);
    const end = new Date(base);
    end.setDate(base.getDate() + t.offsetEnd);
    return {
      ...t,
      start: start.toISOString().split("T")[0],
      end: end.toISOString().split("T")[0],
    };
  });
}
