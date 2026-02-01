import React from 'react';
import Icons from '../components/Icons';
import ProgressBar from '../components/ProgressBar';

const Dashboard = ({ programs, cohorts, trainers }) => {

  // ── Computed stats ──
  const totalEnrolled  = programs.reduce((sum, p) => sum + p.enrolled, 0);
  const totalCapacity  = programs.reduce((sum, p) => sum + p.capacity, 0);
  const activePrograms = programs.filter((p) => p.status === "In Progress").length;

  const activeCohorts  = cohorts.filter((c) => c.attendance > 0);
  const avgAttendance  = activeCohorts.length
    ? Math.round(activeCohorts.reduce((sum, c) => sum + c.attendance, 0) / activeCohorts.length)
    : 0;

  // ── Stat card data ──
  const statCards = [
    {
      label: "Total Enrolled",
      value: totalEnrolled.toLocaleString(),
      sub: `of ${totalCapacity} capacity`,
      icon: <Icons.Users />,
      color: "#e8a838",
      bg: "#fff8ec",
    },
    {
      label: "Active Programs",
      value: activePrograms,
      sub: `${programs.length} total programs`,
      icon: <Icons.Star />,
      color: "#3a7ca5",
      bg: "#eef5fb",
    },
    {
      label: "Avg Attendance",
      value: `${avgAttendance}%`,
      sub: "across all cohorts",
      icon: <Icons.TrendUp />,
      color: "#28a745",
      bg: "#eef9f1",
    },
    {
      label: "Expert Trainers",
      value: trainers.length,
      sub: "mentors & coaches",
      icon: <Icons.Award />,
      color: "#7a5c2e",
      bg: "#f5f0e8",
    },
  ];

  // ── Cohorts sorted by attendance (lowest first = risk first) ──
  const sortedCohorts = activeCohorts
    .sort((a, b) => a.attendance - b.attendance)
    .slice(0, 5);

  // ──────────────────────────────────────────
  return (
    <div className="fade-in">

      {/* Page Title */}
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ margin: 0, fontSize: 24, fontFamily: "'Playfair Display', serif", color: "#1a1a1a" }}>
          Welcome Back, <span style={{ color: "#e8a838" }}>Iron Lady HQ</span>
        </h2>
        <p style={{ margin: "6px 0 0", color: "#777", fontSize: 13.5 }}>
          Here's what's happening across your programs today.
        </p>
      </div>

      {/* ── Stat Cards ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18, marginBottom: 30 }}>
        {statCards.map((card, i) => (
          <div key={i} style={{
            background: "#fff",
            borderRadius: 14,
            padding: "20px 22px",
            border: "1px solid #f0f0f0",
            boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <p style={{ margin: 0, fontSize: 11.5, color: "#999", textTransform: "uppercase", letterSpacing: 0.8, fontWeight: 600 }}>
                  {card.label}
                </p>
                <p style={{ margin: "8px 0 4px", fontSize: 28, fontWeight: 700, color: "#1a1a1a", fontFamily: "'Playfair Display', serif" }}>
                  {card.value}
                </p>
                <p style={{ margin: 0, fontSize: 11.5, color: "#aaa" }}>{card.sub}</p>
              </div>
              <div style={{ background: card.bg, color: card.color, padding: 10, borderRadius: 12 }}>
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Bottom Row: Programs Overview + Cohort Health ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 18 }}>

        {/* Programs Overview */}
        <div style={{
          background: "#fff",
          borderRadius: 14,
          border: "1px solid #f0f0f0",
          boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
          padding: 24,
        }}>
          <h4 style={{ margin: "0 0 18px", fontSize: 14, fontWeight: 700, color: "#1a1a1a" }}>
            Programs Overview
          </h4>

          {programs.map((p) => (
            <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
              {/* Abbr badge */}
              <div style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                background: p.color + "18",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: p.color,
                fontWeight: 800,
                fontSize: 11,
                flexShrink: 0,
              }}>
                {p.abbr}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#333" }}>{p.name}</span>
                  <span style={{ fontSize: 11.5, color: "#999" }}>{p.enrolled}/{p.capacity}</span>
                </div>
                <ProgressBar value={(p.enrolled / p.capacity) * 100} color={p.color} height={5} />
              </div>
            </div>
          ))}
        </div>

        {/* Cohort Health */}
        <div style={{
          background: "#fff",
          borderRadius: 14,
          border: "1px solid #f0f0f0",
          boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
          padding: 24,
        }}>
          <h4 style={{ margin: "0 0 18px", fontSize: 14, fontWeight: 700, color: "#1a1a1a" }}>
            Cohort Health
          </h4>

          {sortedCohorts.map((c) => {
            const prog  = programs.find((p) => p.id === c.programId);
            const color = c.attendance >= 85 ? "#28a745" : c.attendance >= 70 ? "#e8a838" : "#dc3545";

            return (
              <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                {/* Attendance circle */}
                <div style={{
                  width: 34,
                  height: 34,
                  borderRadius: "50%",
                  background: color + "15",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: color,
                  fontWeight: 700,
                  fontSize: 11,
                  flexShrink: 0,
                }}>
                  {c.attendance}%
                </div>

                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontSize: 12.5, fontWeight: 600, color: "#333" }}>{c.batchName}</p>
                  <p style={{ margin: 0, fontSize: 11, color: "#999" }}>{prog?.name}</p>
                </div>

                <ProgressBar value={c.attendance} color={color} height={5} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
