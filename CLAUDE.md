# CLAUDE.md — Green Card Strategy Tracker
### Project Brief for Claude Code

---

## 1. Who I Am & What This Project Is

My name is **Daniel Kwaku Bempah Quansah**. I am a Ghanaian national currently in the US on an **F-1 student visa**, based in Brooklyn, NY. I am pursuing two parallel pathways to a US green card:

- **Stream 1 — EB2 National Interest Waiver (NIW):** Self-petitioned. Based on my research in AI equity, MSME resilience, and immigrant community development.
- **Stream 2 — EB3 Employer-Sponsored:** Via Welcome to Chinatown Inc., a small non-profit in NYC where I currently work as an AI Training Coach & Curriculum Development Intern.

This website is my **personal green card preparation dashboard** — a living tracker I will use throughout the 8-week filing process and beyond. It is hosted on my GitHub and deployed via GitHub Pages.

---

## 2. Core Goals of the Website

1. **Track my progress** through the 8-week preparation and filing plan across both streams
2. **Visualize the timeline** as a live, interactive Gantt chart with task completion toggling
3. **Integrate with my Google Calendar** to show upcoming deadlines, USCIS appointments, and filing milestones
4. **Serve as a reference dashboard** for the strategy content (pros/cons, F-1 status guide, attorney touchpoints)
5. **Be publicly shareable** — I may share this with advisors or a mentor reviewing my case

---

## 3. Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | **Astro** (static site) | Fast, GitHub Pages-friendly, zero JS by default with islands for interactivity |
| Styling | **Tailwind CSS** | Utility-first, easy dark mode, pairs well with Astro |
| Gantt Chart | **Frappe Gantt** (MIT) | Lightweight, interactive, no backend needed |
| Calendar | **FullCalendar.js** with Google Calendar API or ICS | Client-side, works on static hosting |
| Deployment | **GitHub Pages** via GitHub Actions | Free, automatic on push to `main` |
| State/Persistence | **localStorage** | Saves task completion state between sessions — no backend needed |

> **If Astro adds complexity:** Fall back to a single-file vanilla HTML/CSS/JS site. The priority is a working, deployable product — not a perfect stack.

---

## 4. Repository Structure

```
green-card-tracker/
├── CLAUDE.md                   ← This file (Claude Code reads it every session)
├── README.md                   ← Public-facing project description
├── package.json
├── astro.config.mjs
├── tailwind.config.mjs
├── .github/
│   └── workflows/
│       └── deploy.yml          ← GitHub Actions — deploy to GitHub Pages on push to main
├── public/
│   └── favicon.svg
└── src/
    ├── layouts/
    │   └── Base.astro          ← Base HTML shell with nav, fonts, meta
    ├── pages/
    │   └── index.astro         ← Homepage (dashboard)
    ├── components/
    │   ├── Hero.astro           ← Name, status summary, route badges
    │   ├── Nav.astro            ← Sticky nav with section links
    │   ├── GanttChart.astro     ← Interactive Gantt (Frappe Gantt, client:load)
    │   ├── Calendar.astro       ← Google Calendar / FullCalendar integration
    │   ├── RouteComparison.astro ← EB2 vs EB3 pros/cons side-by-side
    │   ├── NIWSection.astro     ← EB2 NIW deep dive + Dhanasar prongs
    │   ├── EB3Section.astro     ← EB3 employer-sponsored deep dive
    │   ├── EmployerStrategy.astro ← WTC sponsorship outreach script
    │   ├── F1StatusGuide.astro  ← F-1 vs J-1 comparison + decision tree
    │   ├── WeeklyPlan.astro     ← Expandable week-by-week task lists
    │   └── AttorneyGuide.astro  ← When to consult attorney + NYC resources
    └── data/
        ├── tasks.js             ← 8-week task list with metadata (stream, form, week)
        ├── gantt-tasks.js       ← Gantt chart task definitions (start/end/dependencies)
        └── content.js           ← Strategy content (pros/cons, challenges, advantages)
```

---

## 5. Design System

### Color Palette (Dark Theme — Non-Negotiable)
```css
--bg:         #06080f      /* deep dark base */
--bg2:        #0c1120      /* card backgrounds */
--bg3:        #111827      /* inner elements */
--cyan:       #22d3ee      /* EB2 NIW accent / primary */
--amber:      #fbbf24      /* EB3 / warnings */
--green:      #4ade80      /* advantages / success */
--red:        #f87171      /* challenges / alerts */
--violet:     #a78bfa      /* attorney / legal sections */
--orange:     #fb923c      /* form numbers / verify tags */
--text:       #e2e8f0
--text-muted: #94a3b8
```

### Typography
- **Display/Headers:** `Syne` (Google Fonts) — weights 700, 800
- **Monospace/Labels:** `IBM Plex Mono` — weights 400, 600
- **Body:** `DM Sans` — weights 300, 400, 500

### Design Principles
- Dark background throughout — no light mode needed
- Cards with subtle colored borders (cyan for NIW, amber for EB3, violet for attorney)
- Sticky top navigation with backdrop blur
- All section transitions are smooth scroll
- Mobile-responsive — I use this on my phone

---

## 6. Feature Specifications

### 6a. Interactive Gantt Chart

**Library:** [Frappe Gantt](https://frappe.io/gantt) — include via CDN

**Behavior:**
- Renders all 8 weeks of the preparation plan across both streams
- Tasks are color-coded by stream: Cyan = NIW, Amber = EB3, Violet = Status/F-1 actions, Orange = Forms
- Clicking a task opens a detail popover with: task description, relevant USCIS form numbers, and a "Mark Complete" toggle
- Completed tasks turn green and are visually struck through
- Completion state is saved to `localStorage` so it persists between sessions
- View toggle: switch between Week view and Month view

**Task Data Shape (in `src/data/gantt-tasks.js`):**
```javascript
export const ganttTasks = [
  {
    id: "status-bridge",
    name: "Status & Bridge Plan",
    stream: "status",
    start: "2026-06-01",
    end: "2026-06-14",
    progress: 0,
    description: "Contact Bard DSO, confirm grace period end date, identify bridge program (language school or research lab). Do NOT let status lapse.",
    forms: [],
    week: "1-2",
    priority: "critical"
  },
  {
    id: "doc-gathering",
    name: "Document Gathering",
    stream: "both",
    start: "2026-06-01",
    end: "2026-06-21",
    progress: 0,
    description: "Collect: both MA diplomas + transcripts, BSc diploma, all employment letters, certificates (Melton, OSUN, Google AI), capstone PDF.",
    forms: [],
    week: "1-3",
    priority: "high"
  },
  {
    id: "rec-letters",
    name: "Recommendation Letters",
    stream: "niw",
    start: "2026-06-01",
    end: "2026-06-28",
    progress: 0,
    description: "Contact 5 writers: Prof. Gayatri Spivak (Columbia), Bard thesis supervisor, WTC Executive Director, Melton Foundation program officer, OSUN faculty. Send each a 1-page narrative summary.",
    forms: [],
    week: "1-4",
    priority: "critical"
  },
  {
    id: "niw-petition-letter",
    name: "NIW Petition Letter",
    stream: "niw",
    start: "2026-06-15",
    end: "2026-07-05",
    progress: 0,
    description: "Draft 8-12 page petition letter structured around 3 Dhanasar prongs. Lead with AI equity + MSME national importance. Second draft incorporates peer feedback.",
    forms: [],
    week: "3-5",
    priority: "critical"
  },
  {
    id: "immigration-cv",
    name: "Immigration CV",
    stream: "niw",
    start: "2026-06-15",
    end: "2026-06-28",
    progress: 0,
    description: "Write comprehensive immigration-format CV (no page limit). Include all education, employment, awards, certifications, presentations, publications.",
    forms: [],
    week: "3-4",
    priority: "high"
  },
  {
    id: "employer-outreach",
    name: "EB3 Employer Outreach",
    stream: "eb3",
    start: "2026-06-22",
    end: "2026-07-05",
    progress: 0,
    description: "Request private meeting with WTC Executive Director. Frame as retention + mission alignment conversation. Bring 1-page cost/process summary.",
    forms: ["ETA-9089"],
    week: "4-5",
    priority: "medium"
  },
  {
    id: "i140-form",
    name: "I-140 Form Preparation",
    stream: "niw",
    start: "2026-06-29",
    end: "2026-07-12",
    progress: 0,
    description: "Complete Form I-140 (check EB2 + National Interest Waiver boxes). No blanks — write N/A where not applicable. Verify filing address on USCIS.gov.",
    forms: ["I-140", "I-907"],
    week: "5-6",
    priority: "critical"
  },
  {
    id: "i485-form",
    name: "I-485 + I-131 + I-765",
    stream: "both",
    start: "2026-06-29",
    end: "2026-07-19",
    progress: 0,
    description: "Complete I-485 (AOS), I-131 (Advance Parole — DO NOT TRAVEL WITHOUT THIS), I-765 (EAD). File concurrently with I-140 if Ghana priority date is current.",
    forms: ["I-485", "I-131", "I-765", "I-693"],
    week: "5-7",
    priority: "critical"
  },
  {
    id: "peer-review",
    name: "Peer Review & Self-Check",
    stream: "niw",
    start: "2026-07-06",
    end: "2026-07-19",
    progress: 0,
    description: "Share petition letter with 2-3 trusted reviewers. Attorney review of final draft (NYLAG or CUNY Citizenship Now). Cross-check all forms against USCIS instructions.",
    forms: [],
    week: "6-7",
    priority: "high"
  },
  {
    id: "medical-exam",
    name: "Medical Exam (I-693)",
    stream: "both",
    start: "2026-07-06",
    end: "2026-07-19",
    progress: 0,
    description: "Schedule with USCIS-designated civil surgeon (find at uscis.gov). Bring vaccination records. Cost $200-500. Results valid 2 years. Required for I-485.",
    forms: ["I-693"],
    week: "6-7",
    priority: "critical"
  },
  {
    id: "file-and-track",
    name: "File Petitions + Setup Tracking",
    stream: "both",
    start: "2026-07-20",
    end: "2026-07-27",
    progress: 0,
    description: "Mail complete package via USPS Certified Mail. Create myUSCIS account. Set up case status alerts. Log receipt notice (I-797) when it arrives (2-3 weeks).",
    forms: ["I-140", "I-485", "I-907"],
    week: "8",
    priority: "critical"
  }
];
```

> **Note to Claude Code:** Adjust start/end dates to be relative from the user's actual start date. Add a "Set Start Date" input on the dashboard that recalculates all task dates dynamically.

---

### 6b. Google Calendar Integration

**Chosen approach: FullCalendar.js with Google Calendar API + auto-generated ICS file.**

The site generates a downloadable `visa-calendar.ics` file from the task data in `src/data/gantt-tasks.js`. The user imports it into Google Calendar once (all events in one click), and FullCalendar then displays that calendar live on the dashboard — styled to match the dark theme. No manual event entry required.

**Install:**
```bash
npm install @fullcalendar/core @fullcalendar/google-calendar @fullcalendar/daygrid @fullcalendar/list
```

**Environment variables** — stored in `.env.local` (gitignored) and GitHub Actions secrets (see Section 10):
```
PUBLIC_GCAL_API_KEY=your_google_calendar_api_key
PUBLIC_GCAL_ID=your_calendar_id@gmail.com
```

**FullCalendar component** (`src/components/Calendar.astro`, `client:load`):
```javascript
import { Calendar } from '@fullcalendar/core';
import googleCalendarPlugin from '@fullcalendar/google-calendar';
import dayGridPlugin from '@fullcalendar/daygrid';
import listPlugin from '@fullcalendar/list';

const calendar = new Calendar(calendarEl, {
  plugins: [googleCalendarPlugin, dayGridPlugin, listPlugin],
  initialView: 'dayGridMonth',
  googleCalendarApiKey: import.meta.env.PUBLIC_GCAL_API_KEY,
  events: {
    googleCalendarId: import.meta.env.PUBLIC_GCAL_ID,
  },
  headerToolbar: {
    left: 'prev,next today',
    center: 'title',
    right: 'dayGridMonth,listMonth'
  },
  // Override FullCalendar default styles to match dark theme
  eventColor: '#22d3ee',         // cyan for most events
  eventTextColor: '#06080f',
  // Individual event colors set via className in ICS data
  height: 'auto',
  eventClick: function(info) {
    // Open a styled popover showing event details
    info.jsEvent.preventDefault();
  }
});
```

**ICS file generator** (`src/utils/generateICS.js`) — called at build time to write `public/visa-calendar.ics`:

```javascript
// Generates a .ics file from ganttTasks so the user can import all deadlines
// into Google Calendar (or Apple/Outlook) in one click.
// Claude Code: auto-run this during `astro build` via an Astro integration hook.

import { ganttTasks } from '../data/gantt-tasks.js';

function toICSDate(dateStr) {
  return dateStr.replace(/-/g, '') + 'T090000Z';
}

function generateICS(tasks) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Green Card Tracker//Daniel Quansah//EN',
    'CALNAME:Green Card Filing Plan',
    'COLOR:CYAN',
  ];

  tasks.forEach(task => {
    const color = {
      niw: '#4ade80',
      eb3: '#fbbf24',
      status: '#a78bfa',
      both: '#22d3ee',
    }[task.stream] || '#22d3ee';

    lines.push(
      'BEGIN:VEVENT',
      `UID:${task.id}@greencard-tracker`,
      `DTSTART:${toICSDate(task.start)}`,
      `DTEND:${toICSDate(task.end)}`,
      `SUMMARY:${task.stream === 'niw' ? '🟢' : task.stream === 'eb3' ? '🟡' : task.stream === 'status' ? '🟣' : '🔵'} ${task.name}`,
      `DESCRIPTION:${task.description.replace(/,/g, '\\,')}${task.forms.length ? '\\n\\nForms: ' + task.forms.join(', ') : ''}`,
      `CATEGORIES:${task.stream.toUpperCase()},WEEK-${task.week}`,
      `PRIORITY:${task.priority === 'critical' ? 1 : task.priority === 'high' ? 3 : 5}`,
      'END:VEVENT'
    );
  });

  // Add the critical standalone warning events
  const warnings = [
    {
      id: 'grace-period-alert',
      summary: '🚨 F-1 Grace Period Expires — Must Be in Valid Status',
      description: 'You must be enrolled in a bridge program (language school or university research lab) before this date. Do not let F-1 status lapse.',
      start: 'PLACEHOLDER_GRACE_DATE',
    },
    {
      id: 'visa-bulletin-check',
      summary: '📊 Monthly: Check USCIS Visa Bulletin — Ghana Priority Dates',
      description: 'Verify Ghana EB2 and EB3 priority dates at uscis.gov/green-card/green-card-processes-and-procedures/visa-availability-priority-dates',
      start: 'PLACEHOLDER_MONTHLY',
      recurrence: 'RRULE:FREQ=MONTHLY',
    }
  ];

  // Claude Code: replace PLACEHOLDER dates with actual computed dates
  // based on the user's start date (set via dashboard "Set Start Date" input)

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

export { generateICS };
```

**Download button in UI:**
```html
<a href="/visa-calendar.ics" download class="btn-download">
  📅 Import All Deadlines to Google Calendar
</a>
```

> **Note to Claude Code:** The ICS file must be regenerated whenever task dates change (i.e., when the user updates their start date via the dashboard). Wire the "Set Start Date" input to trigger an in-browser ICS regeneration and re-download prompt.

**Pre-populated calendar events to create for the user (output as ICS or Google Calendar import file):**
```
Week 1 Start       → "🟦 Green Card Tracker: Begin document gathering"
Week 2 End         → "⚠️ Decision Gate: NIW viability check"
Week 4 End         → "🟡 Employer outreach deadline — WTC sponsorship conversation"
Week 5             → "📋 Begin USCIS form preparation (I-140, I-485)"
Week 6 End         → "⚠️ Decision Gate: EB3 track open/close decision"
Week 7             → "🏥 Medical exam window (I-693) — book civil surgeon"
Week 7             → "⚖️ Attorney review of NIW petition letter"
Week 8             → "📬 FILE: I-140 + I-485 + I-131 + I-765"
Grace Period End   → "🚨 F-1 Grace Period Expires — must be in valid status"
Monthly Recurring  → "📊 Check USCIS Visa Bulletin — Ghana priority dates"
```

> **Note to Claude Code:** Generate a downloadable `.ics` file at `/public/visa-calendar.ics` so the user can import all events to any calendar app (Google, Apple, Outlook) in one click.

---

### 6c. Task Completion Tracking (localStorage)

```javascript
// Persist task progress across sessions
const STORAGE_KEY = 'gc-tracker-progress';

function saveProgress(taskId, completed) {
  const progress = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  progress[taskId] = { completed, timestamp: new Date().toISOString() };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function loadProgress() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
}

// On page load, restore checkmarks, Gantt progress bars, and completion states
```

---

## 7. GitHub Actions Deployment (`.github/workflows/deploy.yml`)

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build with Astro
        run: npm run build
        env:
          PUBLIC_GCAL_API_KEY: ${{ secrets.GCAL_API_KEY }}
          PUBLIC_GCAL_ID: ${{ secrets.GCAL_ID }}

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: './dist'

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

---

## 8. Content Reference — Do Not Lose This

### My Background (for NIW narrative, meta tags, About section)
- Dual MA in Global Studies & International Relations — Bard College / Central European University (exp. May 2026)
- Capstone: *"Cyborg Enterprises and the Urban Future: AI Adoption, MSME Resilience, and the Making of Resilient Cities"*
- BSc Business Administration — Ashesi University, Ghana (2017)
- Current role: AI Training Coach & Curriculum Development Intern, Welcome to Chinatown Inc., NYC
- 8 years experience: higher education, social entrepreneurship, food entrepreneurship, rural development, urban AI policy
- Key impact: 400+ MSMEs trained across 25 NYS Entrepreneurship Assistance Centers
- Research RA to Prof. Gayatri Spivak, Columbia University (2021)
- Certifications: Google AI Professional Certificate, Melton Foundation Global Solvers, OSUN (Bard + CEU)
- Current status: F-1, Brooklyn NY. Does NOT qualify for OPT.
- Grace period: 60 days post-graduation. Bridge options: language school or university research lab/fellowship (F-1 only).

### The Dhanasar 3-Prong Test (EB2 NIW)
1. **Substantial merit & national importance** → AI equity, immigrant MSME resilience, US economic competitiveness — **STRONG**
2. **Well-positioned to advance the endeavor** → Dual MA, 400+ MSME reach, capstone research, Spivak RA — **MODERATE (build evidence)**
3. **Beneficial to waive job offer & labor cert** → Work spans 25 NYS Centers (statewide, not single employer) — **MODERATE (frame carefully)**

### Key USCIS Forms
| Form | Purpose | Who Files |
|------|---------|-----------|
| I-140 | Immigrant Petition (NIW or employer) | Me (NIW) or Employer (EB3) |
| I-485 | Adjustment of Status | Me |
| I-131 | Advance Parole (travel doc) | Me — CRITICAL before any travel |
| I-765 | Employment Authorization (EAD) | Me |
| I-693 | Medical Examination | Me (civil surgeon) |
| I-907 | Premium Processing for I-140 | Me (~$2,805 — verify at uscis.gov) |
| ETA-9089 | PERM Labor Certification | Employer (WTC) — EB3 only |

### Critical Warnings (render prominently in UI)
- 🚨 **Do NOT travel internationally after filing I-485 without Advance Parole (I-131 approved)**
- 🚨 **Do NOT let F-1 grace period expire without enrolling in a bridge program**
- ⚠️ **If considering J-1: consult attorney first — 212(e) home residency rule can block green card for years**
- ⚠️ **Verify ALL USCIS fees at uscis.gov before filing — they change frequently**
- ⚠️ **Check Ghana priority dates monthly on the USCIS Visa Bulletin**

### Recommendation Letter Targets (NIW)
1. Prof. Gayatri Spivak — Columbia University (archival research supervisor)
2. Bard College thesis supervisor
3. Welcome to Chinatown Executive Director
4. Melton Foundation program officer
5. OSUN/Bard faculty member

### NYC Free/Low-Cost Legal Resources
- **NYLAG** (New York Legal Assistance Group) — nylag.org
- **CUNY Citizenship Now!** — cuny.edu/citizenship-now
- **Catholic Charities Archdiocese of NY**
- **Immigrant Justice Corps**
- **Self-research:** ilw.com forums, murthy.com

---

## 9. Claude Code Session Instructions

When working on this project, always:

1. **Run `npm run dev` first** to start the local preview server before making changes
2. **Check `src/data/` before building components** — content data lives there, not hardcoded in components
3. **Test localStorage persistence** — open in a new tab and verify task states survive page reloads
4. **Mobile-first** — test at 390px width. This site will be used on my phone
5. **Never commit secrets** — `PUBLIC_GCAL_API_KEY` and `PUBLIC_GCAL_ID` go in `.env.local` (gitignored). GitHub Actions reads them from repository secrets
6. **Keep the dark theme consistent** — all new components must use the CSS variables defined in the design system above
7. **All USCIS form numbers** should render as styled pill badges (orange background), not plain text
8. **All external links** (uscis.gov, nylag.org, etc.) open in a new tab with `rel="noopener noreferrer"`

### Useful commands
```bash
npm run dev        # Start dev server at localhost:4321
npm run build      # Build for production (outputs to /dist)
npm run preview    # Preview production build locally
npm run astro      # Run Astro CLI commands
```

### Initial setup (first session only)
```bash
npm create astro@latest green-card-tracker -- --template minimal
cd green-card-tracker
npx astro add tailwind
npm install frappe-gantt @fullcalendar/core @fullcalendar/google-calendar @fullcalendar/daygrid
git init
git remote add origin https://github.com/YOUR_USERNAME/green-card-tracker.git
```

---

## 10. GitHub Repository Setup Checklist

Before first deploy, complete these steps in your GitHub repository settings:

- [ ] Go to **Settings → Pages** → Source: **GitHub Actions**
- [ ] Go to **Settings → Secrets and Variables → Actions** → Add:
  - `GCAL_API_KEY` — your Google Calendar API key
  - `GCAL_ID` — your Google Calendar ID (e.g., `youremail@gmail.com`)
- [ ] Add `.env.local` to `.gitignore` (it should be there by default in Astro)
- [ ] Enable **Dependabot alerts** under Security settings
- [ ] (Optional) Set up a custom domain under Pages settings — e.g., `visa.danielquansah.com`

---

## 11. Getting Your Google Calendar API Key

1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create a new project (or use an existing one)
3. Enable the **Google Calendar API** under "APIs & Services → Library"
4. Go to "APIs & Services → Credentials" → Create Credentials → **API Key**
5. Copy the key → restrict it to your GitHub Pages domain for security
6. In Google Calendar: open the calendar you want to embed → Settings → **Make available to public** → copy the **Calendar ID**
7. Add both to GitHub repository secrets (see Section 10 above)

---

*This file is the single source of truth for the project. Update it as the project evolves. Claude Code reads it at the start of every session.*
