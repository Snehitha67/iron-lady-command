# Iron Lady — Command Center

An internal business automation dashboard for [Iron Lady](https://www.iamironlady.com), a women's leadership empowerment organization based in Bangalore.

## What It Does

- **Program Management** — Full CRUD (Create, Read, Update, Delete) for all Iron Lady programs (LEP, 1 Crore Club, 100 Board Members, Executive Masterclass).
- **Cohort Tracking** — Manage batches under each program. Track participants, attendance, and status with filter tabs.
- **Trainer & Mentor Management** — Add/edit trainers, assign them to multiple programs, view bios and expertise.
- **AI-Powered Insights** — Uses Claude AI to generate operational health reports, flag at-risk cohorts, and provide actionable recommendations in real time.

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| Vite 5 | Build tool & dev server |
| Claude API | AI-powered analytics |
| Inline CSS (no Tailwind/Bootstrap) | Full styling control |

## Project Structure

```
iron-lady-command-center/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── main.jsx                  ← App entry point
│   ├── App.jsx                   ← Root component (state + routing)
│   ├── data/
│   │   └── seedData.js           ← Seed data (programs, cohorts, trainers)
│   ├── components/
│   │   ├── Sidebar.jsx           ← Navigation sidebar
│   │   ├── Modal.jsx             ← Reusable modal
│   │   ├── StatusBadge.jsx       ← Status indicator
│   │   ├── ProgressBar.jsx       ← Progress bar
│   │   └── Icons.jsx             ← SVG icons
│   ├── pages/
│   │   ├── Dashboard.jsx         ← Home dashboard
│   │   ├── Programs.jsx          ← Programs CRUD
│   │   ├── Cohorts.jsx           ← Cohorts CRUD
│   │   ├── Trainers.jsx          ← Trainers CRUD
│   │   └── AIInsights.jsx        ← AI insights page
│   └── styles/
│       └── global.css            ← Global styles
├── index.html                    ← Vite entry HTML
├── vite.config.js                ← Vite configuration
├── package.json                  ← Dependencies
└── README.md                     ← This file
```

## How to Run

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

## How AI Works

The AI Insights page calls the Anthropic Claude API directly from the browser:

1. **Full Report** — Sends all program, cohort, and trainer data to Claude. Claude analyzes it and returns a structured JSON report with a summary, at-risk cohorts, highlights, recommendations, and trainer utilization assessment.

2. **Per-Cohort Report** — Click any cohort to get an individual health score (0–100), a label (Critical / At Risk / On Track / Excellent), a performance analysis, and specific action items.

No backend or database is required. All data is managed in React state.
