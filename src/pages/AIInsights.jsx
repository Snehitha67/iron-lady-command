import React, { useState } from 'react';
import Icons from '../components/Icons';

const healthColors = {
  "Critical":  "#dc3545",
  "At Risk":   "#e8a838",
  "On Track":  "#3a7ca5",
  "Excellent": "#28a745",
};

const AIInsights = ({ programs, cohorts, trainers }) => {

  // ── Full report state ──
  const [insights,       setInsights]       = useState(null);
  const [loading,        setLoading]        = useState(false);

  // ── Per-cohort report state ──
  const [selectedCohort, setSelectedCohort] = useState(null);
  const [cohortReport,   setCohortReport]   = useState(null);
  const [cohortLoading,  setCohortLoading]  = useState(false);

  // ─────────────────────────────────────────
  // GENERATE FULL OPERATIONAL REPORT
  // ─────────────────────────────────────────
  const generateInsights = async () => {
    setLoading(true);
    setInsights(null);

    try {
      // Build the data payload to send to Claude
      const dataPayload = {
        programs: programs.map((p) => ({
          name: p.name,
          status: p.status,
          enrolled: p.enrolled,
          capacity: p.capacity,
          price: p.price,
        })),
        cohorts: cohorts.map((c) => {
          const prog = programs.find((p) => p.id === c.programId);
          return {
            batch: c.batchName,
            program: prog?.name,
            status: c.status,
            participants: c.participants,
            attendance: c.attendance,
          };
        }),
        trainers: trainers.map((t) => ({
          name: t.name,
          expertise: t.expertise,
          programs: t.assignedPrograms
            .map((pid) => programs.find((p) => p.id === pid)?.name)
            .filter(Boolean),
        })),
      };

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [
            {
              role: "user",
              content: `You are an internal analytics assistant for Iron Lady, a women's leadership empowerment organization based in Bangalore. Analyze the following operational data and return ONLY a valid JSON object (no markdown, no extra text) with this exact structure:

{
  "summary": "A 2-sentence executive summary of Iron Lady's current operational health.",
  "atRisk": ["List cohort names with attendance below 80% — these need attention."],
  "highlights": ["2-3 key positive highlights from the data."],
  "recommendations": ["3-4 actionable recommendations to improve efficiency, enrollment, or retention."],
  "trainerUtilization": "A short assessment of how well trainers are distributed across programs."
}

Data:
${JSON.stringify(dataPayload, null, 2)}`,
            },
          ],
        }),
      });

      const data     = await response.json();
      const text     = data.content.map((i) => i.text || "").join("");
      const clean    = text.replace(/```json|```/g, "").trim();
      const parsed   = JSON.parse(clean);
      setInsights(parsed);
    } catch (err) {
      setInsights({ error: "Failed to generate insights. Please try again." });
    }

    setLoading(false);
  };

  // ─────────────────────────────────────────
  // GENERATE PER-COHORT HEALTH REPORT
  // ─────────────────────────────────────────
  const generateCohortReport = async (cohort) => {
    setSelectedCohort(cohort);
    setCohortLoading(true);
    setCohortReport(null);

    try {
      const prog = programs.find((p) => p.id === cohort.programId);

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 800,
          messages: [
            {
              role: "user",
              content: `You are an internal analytics assistant for Iron Lady. Generate a cohort health report as ONLY a valid JSON object (no markdown, no extra text):

{
  "healthScore": <number 0-100>,
  "healthLabel": "<Critical | At Risk | On Track | Excellent>",
  "analysis": "2-3 sentence analysis of this cohort's performance.",
  "actions": ["2-3 specific actionable next steps for this cohort."]
}

Cohort: ${cohort.batchName}
Program: ${prog?.name}
Status: ${cohort.status}
Participants: ${cohort.participants}
Attendance: ${cohort.attendance}%
Dates: ${cohort.startDate} to ${cohort.endDate}`,
            },
          ],
        }),
      });

      const data   = await response.json();
      const text   = data.content.map((i) => i.text || "").join("");
      const clean  = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setCohortReport(parsed);
    } catch (err) {
      setCohortReport({ error: "Report generation failed. Please try again." });
    }

    setCohortLoading(false);
  };

  // ──────────────────────────────────────────
  return (
    <div className="fade-in">

      {/* ── Page Header ── */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 22, fontFamily: "'Playfair Display', serif", color: "#1a1a1a" }}>AI-Powered Insights</h2>
          <p style={{ margin: "4px 0 0", color: "#888", fontSize: 13 }}>Let AI analyze your programs and generate actionable intelligence.</p>
        </div>
        <button
          onClick={generateInsights}
          disabled={loading}
          style={{
            display: "flex", alignItems: "center", gap: 8,
            background: loading ? "#ccc" : "linear-gradient(135deg, #1a1a1a, #333)",
            color: "#fff", border: "none", borderRadius: 10,
            padding: "10px 20px", fontSize: 13, fontWeight: 600,
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? <><Icons.Spinner /> Analyzing...</> : <><Icons.AI /> Generate Full Report</>}
        </button>
      </div>

      {/* ── Two-column layout ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>

        {/* ────── LEFT: Full Insights ────── */}
        <div>
          {/* Empty state */}
          {!insights && !loading && (
            <div style={{
              background: "#fff", borderRadius: 14,
              border: "1px solid #f0f0f0", padding: 40,
              textAlign: "center",
              boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
            }}>
              <div style={{ color: "#ccc", marginBottom: 12 }}><Icons.AI /></div>
              <p style={{ margin: 0, fontSize: 13, color: "#999" }}>
                Click "Generate Full Report" to get AI-powered insights across all your programs.
              </p>
            </div>
          )}

          {/* Loading state */}
          {loading && (
            <div style={{
              background: "#fff", borderRadius: 14,
              border: "1px solid #f0f0f0", padding: 50,
              textAlign: "center",
              boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
            }}>
              <div style={{ display: "flex", justifyContent: "center", color: "#e8a838" }}><Icons.Spinner /></div>
              <p style={{ margin: "12px 0 0", fontSize: 13, color: "#999" }}>Analyzing all programs, cohorts & trainers...</p>
            </div>
          )}

          {/* Report cards */}
          {insights && !insights.error && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>

              {/* Summary */}
              <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #f0f0f0", padding: 20, boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}>
                <h4 style={{ margin: "0 0 8px", fontSize: 13, color: "#e8a838", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5 }}>Executive Summary</h4>
                <p style={{ margin: 0, fontSize: 13, color: "#555", lineHeight: 1.6 }}>{insights.summary}</p>
              </div>

              {/* At Risk */}
              {insights.atRisk?.length > 0 && (
                <div style={{ background: "#fff5f5", borderRadius: 14, border: "1px solid #f5c6cb", padding: 20 }}>
                  <h4 style={{ margin: "0 0 8px", fontSize: 13, color: "#dc3545", fontWeight: 700 }}>⚠ At-Risk Cohorts</h4>
                  {insights.atRisk.map((r, i) => (
                    <p key={i} style={{ margin: "4px 0", fontSize: 12.5, color: "#721c24" }}>• {r}</p>
                  ))}
                </div>
              )}

              {/* Highlights */}
              <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #f0f0f0", padding: 20, boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}>
                <h4 style={{ margin: "0 0 8px", fontSize: 13, color: "#28a745", fontWeight: 700 }}>✓ Highlights</h4>
                {insights.highlights?.map((h, i) => (
                  <p key={i} style={{ margin: "4px 0", fontSize: 12.5, color: "#555" }}>• {h}</p>
                ))}
              </div>

              {/* Recommendations */}
              <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #f0f0f0", padding: 20, boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}>
                <h4 style={{ margin: "0 0 8px", fontSize: 13, color: "#3a7ca5", fontWeight: 700 }}>💡 Recommendations</h4>
                {insights.recommendations?.map((r, i) => (
                  <p key={i} style={{ margin: "6px 0", fontSize: 12.5, color: "#555" }}>• {r}</p>
                ))}
              </div>

              {/* Trainer Utilization */}
              <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #f0f0f0", padding: 20, boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}>
                <h4 style={{ margin: "0 0 8px", fontSize: 13, color: "#7a5c2e", fontWeight: 700 }}>👥 Trainer Utilization</h4>
                <p style={{ margin: 0, fontSize: 12.5, color: "#555", lineHeight: 1.5 }}>{insights.trainerUtilization}</p>
              </div>
            </div>
          )}

          {/* Error state */}
          {insights?.error && (
            <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #f0f0f0", padding: 30, textAlign: "center" }}>
              <p style={{ color: "#dc3545", fontSize: 13 }}>{insights.error}</p>
            </div>
          )}
        </div>

        {/* ────── RIGHT: Per-Cohort Reports ────── */}
        <div>
          {/* Cohort selector list */}
          <div style={{
            background: "#fff", borderRadius: 14,
            border: "1px solid #f0f0f0", padding: 20,
            boxShadow: "0 2px 10px rgba(0,0,0,0.04)", marginBottom: 16,
          }}>
            <h4 style={{ margin: "0 0 14px", fontSize: 13, fontWeight: 700, color: "#1a1a1a" }}>Cohort Health Reports</h4>
            <p style={{ margin: "0 0 12px", fontSize: 12, color: "#999" }}>Click any cohort to generate an individual AI health report.</p>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {cohorts.map((c) => {
                const prog     = programs.find((p) => p.id === c.programId);
                const attColor = c.attendance >= 85 ? "#28a745" : c.attendance >= 70 ? "#e8a838" : c.attendance > 0 ? "#dc3545" : "#ccc";
                const isActive = selectedCohort?.id === c.id;

                return (
                  <button
                    key={c.id}
                    onClick={() => generateCohortReport(c)}
                    style={{
                      display: "flex", alignItems: "center", gap: 10,
                      background: isActive ? "#f8f8f8" : "#fff",
                      border: isActive ? "1.5px solid #e8a838" : "1px solid #eee",
                      borderRadius: 10, padding: "10px 14px",
                      cursor: "pointer", transition: "all 0.2s",
                    }}
                  >
                    {/* Attendance circle */}
                    <span style={{
                      width: 32, height: 32, borderRadius: "50%",
                      background: attColor + "15", color: attColor,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 11, fontWeight: 700, flexShrink: 0,
                    }}>
                      {c.attendance}%
                    </span>

                    {/* Info */}
                    <div style={{ textAlign: "left", flex: 1 }}>
                      <p style={{ margin: 0, fontSize: 12.5, fontWeight: 600, color: "#333" }}>{c.batchName}</p>
                      <p style={{ margin: 0, fontSize: 11, color: "#999" }}>{prog?.abbr} · {c.participants} participants</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cohort report output */}
          {(cohortLoading || cohortReport) && (
            <div style={{
              background: "#fff", borderRadius: 14,
              border: "1px solid #f0f0f0", padding: 20,
              boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
            }}>
              <h4 style={{ margin: "0 0 12px", fontSize: 13, fontWeight: 700, color: "#1a1a1a" }}>
                Report: {selectedCohort?.batchName}
              </h4>

              {/* Loading */}
              {cohortLoading && (
                <div style={{ textAlign: "center", padding: 20 }}>
                  <div style={{ display: "flex", justifyContent: "center", color: "#e8a838" }}><Icons.Spinner /></div>
                  <p style={{ margin: "8px 0 0", fontSize: 12, color: "#999" }}>Generating report...</p>
                </div>
              )}

              {/* Report content */}
              {cohortReport && !cohortReport.error && (
                <div>
                  {/* Health score + label */}
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                    <div style={{
                      width: 56, height: 56, borderRadius: 14,
                      background: (healthColors[cohortReport.healthLabel] || "#ccc") + "15",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <span style={{ fontSize: 20, fontWeight: 800, color: healthColors[cohortReport.healthLabel] }}>
                        {cohortReport.healthScore}
                      </span>
                    </div>
                    <div>
                      <p style={{ margin: 0, fontSize: 11, color: "#999", textTransform: "uppercase" }}>Health Score</p>
                      <span style={{
                        background: (healthColors[cohortReport.healthLabel] || "#ccc") + "18",
                        color: healthColors[cohortReport.healthLabel],
                        padding: "3px 10px", borderRadius: 6,
                        fontSize: 12, fontWeight: 700,
                      }}>
                        {cohortReport.healthLabel}
                      </span>
                    </div>
                  </div>

                  {/* Analysis */}
                  <p style={{ margin: "0 0 12px", fontSize: 12.5, color: "#555", lineHeight: 1.6 }}>
                    {cohortReport.analysis}
                  </p>

                  {/* Recommended actions */}
                  <h5 style={{ margin: "0 0 6px", fontSize: 12, color: "#333", fontWeight: 600 }}>Recommended Actions:</h5>
                  {cohortReport.actions?.map((a, i) => (
                    <p key={i} style={{ margin: "4px 0", fontSize: 12, color: "#666" }}>→ {a}</p>
                  ))}
                </div>
              )}

              {/* Error */}
              {cohortReport?.error && (
                <p style={{ color: "#dc3545", fontSize: 12 }}>{cohortReport.error}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIInsights;
