import React from 'react';
import Icons from './Icons';

const navItems = [
  { id: "dashboard", label: "Dashboard",   icon: <Icons.Dashboard /> },
  { id: "programs",  label: "Programs",    icon: <Icons.Program />  },
  { id: "cohorts",   label: "Cohorts",     icon: <Icons.Cohort />   },
  { id: "trainers",  label: "Trainers",    icon: <Icons.Trainer />  },
  { id: "ai",        label: "AI Insights", icon: <Icons.AI />       },
];

const Sidebar = ({ currentPage, onNavigate }) => {
  return (
    <div style={{
      width: 230,
      background: "#111",
      color: "#fff",
      display: "flex",
      flexDirection: "column",
      flexShrink: 0,
      height: "100vh",
    }}>

      {/* ── Logo ── */}
      <div style={{ padding: "24px 20px", borderBottom: "1px solid #222" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: "linear-gradient(135deg, #e8a838, #c9a227)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 900,
            fontSize: 16,
            color: "#fff",
          }}>
            IL
          </div>
          <div>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 700, fontFamily: "'Playfair Display', serif", letterSpacing: 0.5 }}>
              Iron Lady
            </p>
            <p style={{ margin: 0, fontSize: 10, color: "#666", textTransform: "uppercase", letterSpacing: 1 }}>
              Command Center
            </p>
          </div>
        </div>
      </div>

      {/* ── Navigation ── */}
      <nav style={{ flex: 1, padding: "16px 12px" }}>
        {navItems.map((item) => {
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                width: "100%",
                padding: "10px 14px",
                borderRadius: 9,
                background: isActive ? "#e8a838" : "transparent",
                color: isActive ? "#fff" : "#999",
                border: "none",
                cursor: "pointer",
                fontSize: 13,
                fontWeight: isActive ? 600 : 500,
                marginBottom: 2,
                transition: "all 0.2s",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              {item.icon}
              {item.label}

              {/* AI badge */}
              {item.id === "ai" && (
                <span style={{
                  marginLeft: "auto",
                  background: isActive ? "rgba(255,255,255,0.25)" : "#e8a838",
                  color: "#fff",
                  fontSize: 9,
                  padding: "2px 6px",
                  borderRadius: 5,
                  fontWeight: 700,
                }}>
                  AI
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* ── Admin Footer ── */}
      <div style={{ padding: "16px 20px", borderTop: "1px solid #222" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: "#333",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 12,
            fontWeight: 700,
            color: "#e8a838",
          }}>
            AD
          </div>
          <div>
            <p style={{ margin: 0, fontSize: 12, fontWeight: 600 }}>Admin</p>
            <p style={{ margin: 0, fontSize: 10, color: "#666" }}>Operations</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
