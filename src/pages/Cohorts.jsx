import React, { useState } from 'react';
import Icons from '../components/Icons';
import Modal from '../components/Modal';
import StatusBadge from '../components/StatusBadge';
import ProgressBar from '../components/ProgressBar';

// ── Shared form styles ──
const inputStyle = {
  width: "100%",
  padding: "10px 14px",
  border: "1.5px solid #e0e0e0",
  borderRadius: 10,
  fontSize: 13.5,
  fontFamily: "'Inter', sans-serif",
  outline: "none",
  background: "#fafafa",
  boxSizing: "border-box",
  transition: "border-color 0.2s",
};

const labelStyle = {
  display: "block",
  fontSize: 12,
  fontWeight: 600,
  color: "#666",
  marginBottom: 5,
  textTransform: "uppercase",
  letterSpacing: 0.5,
};

const Cohorts = ({ programs, cohorts, setCohorts }) => {

  // ── Filter & modal state ──
  const [filter,    setFilter]    = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editId,    setEditId]    = useState(null);

  // ── Form state ──
  const emptyForm = {
    programId: programs[0]?.id || 1,
    batchName: "",
    status: "Upcoming",
    participants: 0,
    startDate: "",
    endDate: "",
    attendance: 0,
  };
  const [form, setForm] = useState(emptyForm);

  // ── Filtered list ──
  const filtered = filter === "All" ? cohorts : cohorts.filter((c) => c.status === filter);

  // ── Handlers ──
  const openCreate = () => {
    setEditId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (cohort) => {
    setEditId(cohort.id);
    setForm({ ...cohort });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.batchName.trim()) return;

    if (editId) {
      // UPDATE
      setCohorts((prev) => prev.map((c) => (c.id === editId ? { ...form, id: editId } : c)));
    } else {
      // CREATE
      const newId = cohorts.length ? Math.max(...cohorts.map((c) => c.id)) + 1 : 1;
      setCohorts((prev) => [...prev, { ...form, id: newId }]);
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    setCohorts((prev) => prev.filter((c) => c.id !== id));
  };

  // ──────────────────────────────────────────
  return (
    <div className="fade-in">

      {/* ── Page Header ── */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 22, fontFamily: "'Playfair Display', serif", color: "#1a1a1a" }}>Cohort Management</h2>
          <p style={{ margin: "4px 0 0", color: "#888", fontSize: 13 }}>Track and manage all program cohorts & batches.</p>
        </div>
        <button onClick={openCreate} style={{
          display: "flex", alignItems: "center", gap: 7,
          background: "#1a1a1a", color: "#fff", border: "none",
          borderRadius: 10, padding: "10px 18px", fontSize: 13,
          fontWeight: 600, cursor: "pointer",
        }}>
          <Icons.Plus /> New Cohort
        </button>
      </div>

      {/* ── Filter Tabs ── */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {["All", "In Progress", "Upcoming", "Completed"].map((f) => (
          <button key={f} onClick={() => setFilter(f)} style={{
            background: filter === f ? "#1a1a1a" : "#f3f3f3",
            color: filter === f ? "#fff" : "#555",
            border: "none", borderRadius: 8,
            padding: "6px 14px", fontSize: 12.5,
            fontWeight: 600, cursor: "pointer",
            transition: "all 0.2s",
          }}>
            {f}
          </button>
        ))}
      </div>

      {/* ── Table ── */}
      <div style={{
        background: "#fff",
        borderRadius: 14,
        border: "1px solid #f0f0f0",
        overflow: "hidden",
        boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
      }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#fafafa", borderBottom: "1px solid #eee" }}>
              {["Batch Name", "Program", "Status", "Participants", "Attendance", "Dates", "Actions"].map((h) => (
                <th key={h} style={{
                  padding: "12px 16px", textAlign: "left",
                  fontSize: 11, fontWeight: 700, color: "#999",
                  textTransform: "uppercase", letterSpacing: 0.5,
                }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {filtered.map((c) => {
              const prog     = programs.find((p) => p.id === c.programId);
              const attColor = c.attendance >= 85 ? "#28a745" : c.attendance >= 70 ? "#e8a838" : c.attendance > 0 ? "#dc3545" : "#ccc";

              return (
                <tr key={c.id} style={{ borderBottom: "1px solid #f5f5f5" }}>
                  {/* Batch Name */}
                  <td style={{ padding: "12px 16px", fontSize: 13, fontWeight: 600, color: "#333" }}>{c.batchName}</td>

                  {/* Program badge */}
                  <td style={{ padding: "12px 16px" }}>
                    <span style={{
                      background: prog?.color + "15", color: prog?.color,
                      padding: "3px 8px", borderRadius: 6, fontSize: 11.5, fontWeight: 600,
                    }}>
                      {prog?.abbr}
                    </span>
                  </td>

                  {/* Status */}
                  <td style={{ padding: "12px 16px" }}>
                    <StatusBadge status={c.status} />
                  </td>

                  {/* Participants */}
                  <td style={{ padding: "12px 16px", fontSize: 13, color: "#555" }}>{c.participants}</td>

                  {/* Attendance bar */}
                  <td style={{ padding: "12px 16px", minWidth: 100 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <ProgressBar value={c.attendance} color={attColor} height={5} />
                      <span style={{ fontSize: 12, fontWeight: 700, color: attColor, flexShrink: 0 }}>{c.attendance}%</span>
                    </div>
                  </td>

                  {/* Dates */}
                  <td style={{ padding: "12px 16px", fontSize: 11.5, color: "#888" }}>
                    {c.startDate} → {c.endDate}
                  </td>

                  {/* Actions */}
                  <td style={{ padding: "12px 16px" }}>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button onClick={() => openEdit(c)} style={{
                        background: "#f5f5f5", border: "none", borderRadius: 6,
                        padding: "5px 8px", cursor: "pointer", color: "#555",
                      }}>
                        <Icons.Edit />
                      </button>
                      <button onClick={() => handleDelete(c.id)} style={{
                        background: "#fff0f0", border: "none", borderRadius: 6,
                        padding: "5px 8px", cursor: "pointer", color: "#dc3545",
                      }}>
                        <Icons.Delete />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div style={{ padding: 40, textAlign: "center", color: "#aaa", fontSize: 13 }}>
            No cohorts found for this filter.
          </div>
        )}
      </div>

      {/* ── CREATE / EDIT MODAL ── */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title={editId ? "Edit Cohort" : "Create New Cohort"} width={500}>
        <div style={{ display: "grid", gap: 14 }}>

          {/* Row 1: Batch Name + Program */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div>
              <label style={labelStyle}>Batch Name</label>
              <input style={inputStyle} value={form.batchName} onChange={(e) => setForm({ ...form, batchName: e.target.value })} placeholder="e.g. LEP Batch Alpha" />
            </div>
            <div>
              <label style={labelStyle}>Program</label>
              <select style={{ ...inputStyle, appearance: "auto" }} value={form.programId} onChange={(e) => setForm({ ...form, programId: Number(e.target.value) })}>
                {programs.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Row 2: Status, Participants, Attendance */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
            <div>
              <label style={labelStyle}>Status</label>
              <select style={{ ...inputStyle, appearance: "auto" }} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                <option>Upcoming</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Participants</label>
              <input type="number" style={inputStyle} value={form.participants} onChange={(e) => setForm({ ...form, participants: Number(e.target.value) })} />
            </div>
            <div>
              <label style={labelStyle}>Attendance %</label>
              <input type="number" style={inputStyle} value={form.attendance} onChange={(e) => setForm({ ...form, attendance: Number(e.target.value) })} />
            </div>
          </div>

          {/* Row 3: Start + End dates */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div>
              <label style={labelStyle}>Start Date</label>
              <input type="date" style={inputStyle} value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
            </div>
            <div>
              <label style={labelStyle}>End Date</label>
              <input type="date" style={inputStyle} value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
            </div>
          </div>

          {/* Buttons */}
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 4 }}>
            <button onClick={() => setShowModal(false)} style={{
              background: "#f0f0f0", border: "none", borderRadius: 10,
              padding: "10px 20px", fontSize: 13, cursor: "pointer", fontWeight: 600,
            }}>
              Cancel
            </button>
            <button onClick={handleSave} style={{
              background: "#1a1a1a", color: "#fff", border: "none",
              borderRadius: 10, padding: "10px 24px", fontSize: 13,
              cursor: "pointer", fontWeight: 600,
            }}>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Icons.Check /> {editId ? "Save Changes" : "Create Cohort"}
              </span>
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Cohorts;
