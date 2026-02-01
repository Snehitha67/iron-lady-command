// ─────────────────────────────────────────────
// PROGRAMS
// ─────────────────────────────────────────────
export const SEED_PROGRAMS = [
  {
    id: 1,
    name: "Leadership Essentials Program",
    abbr: "LEP",
    description:
      "A comprehensive 8-week program designed to fast-track professional women into leadership roles through live classroom and app-based sessions.",
    status: "In Progress",
    capacity: 120,
    enrolled: 87,
    price: 45000,
    startDate: "2026-01-15",
    endDate: "2026-03-10",
    color: "#e8a838",
  },
  {
    id: 2,
    name: "1 Crore Club",
    abbr: "1CC",
    description:
      "An elite program helping high-potential women professionals build the skills and network to break the ₹1 Crore income barrier.",
    status: "Upcoming",
    capacity: 60,
    enrolled: 34,
    price: 85000,
    startDate: "2026-02-20",
    endDate: "2026-05-15",
    color: "#c9a227",
  },
  {
    id: 3,
    name: "100 Board Members",
    abbr: "100B",
    description:
      "Iron Lady's flagship initiative to place 100 women on corporate boards. Includes board readiness coaching and industry connections.",
    status: "Completed",
    capacity: 100,
    enrolled: 100,
    price: 120000,
    startDate: "2025-06-01",
    endDate: "2025-12-30",
    color: "#7a5c2e",
  },
  {
    id: 4,
    name: "Executive Masterclass",
    abbr: "EMC",
    description:
      "A 2-session intensive live masterclass led by Ex-CEOs and industry founders. High-impact, focused skill building.",
    status: "In Progress",
    capacity: 200,
    enrolled: 156,
    price: 15000,
    startDate: "2026-01-28",
    endDate: "2026-02-10",
    color: "#3a7ca5",
  },
];

// ─────────────────────────────────────────────
// COHORTS
// ─────────────────────────────────────────────
export const SEED_COHORTS = [
  {
    id: 1,
    programId: 1,
    batchName: "LEP Batch Alpha",
    status: "In Progress",
    participants: 42,
    startDate: "2026-01-15",
    endDate: "2026-02-28",
    attendance: 91,
  },
  {
    id: 2,
    programId: 1,
    batchName: "LEP Batch Beta",
    status: "In Progress",
    participants: 45,
    startDate: "2026-01-20",
    endDate: "2026-03-05",
    attendance: 78,
  },
  {
    id: 3,
    programId: 2,
    batchName: "1CC Wave 1",
    status: "Upcoming",
    participants: 34,
    startDate: "2026-02-20",
    endDate: "2026-04-10",
    attendance: 0,
  },
  {
    id: 4,
    programId: 3,
    batchName: "100B Final Cohort",
    status: "Completed",
    participants: 100,
    startDate: "2025-09-01",
    endDate: "2025-12-30",
    attendance: 88,
  },
  {
    id: 5,
    programId: 4,
    batchName: "EMC Session 1",
    status: "Completed",
    participants: 80,
    startDate: "2026-01-28",
    endDate: "2026-01-29",
    attendance: 94,
  },
  {
    id: 6,
    programId: 4,
    batchName: "EMC Session 2",
    status: "In Progress",
    participants: 76,
    startDate: "2026-02-05",
    endDate: "2026-02-06",
    attendance: 82,
  },
];

// ─────────────────────────────────────────────
// TRAINERS
// ─────────────────────────────────────────────
export const SEED_TRAINERS = [
  {
    id: 1,
    name: "Priya Mehta",
    expertise: "Executive Leadership",
    assignedPrograms: [1, 2],
    bio: "Former VP at TCS with 18 years in corporate leadership. Specializes in C-suite transition coaching.",
    avatar: "PM",
  },
  {
    id: 2,
    name: "Sunita Agarwal",
    expertise: "Board Readiness",
    assignedPrograms: [3],
    bio: "Served on 3 corporate boards. Expert in governance, strategy, and investor relations.",
    avatar: "SA",
  },
  {
    id: 3,
    name: "Kavita Shah",
    expertise: "Entrepreneurship & Finance",
    assignedPrograms: [2, 4],
    bio: "Serial entrepreneur who built two startups to ₹100Cr+ revenue. Mentor at NASSCOM.",
    avatar: "KS",
  },
  {
    id: 4,
    name: "Anjali Rao",
    expertise: "Personal Branding",
    assignedPrograms: [1, 4],
    bio: "Former Chief Marketing Officer. Helps leaders build authentic personal brands that drive impact.",
    avatar: "AR",
  },
];
