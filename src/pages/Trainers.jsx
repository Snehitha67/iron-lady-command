import React, { useState } from 'react';
import Icons from '../components/Icons';
import Modal from '../components/Modal';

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

const avatarColors = ["#e8a838", "#3a7ca5", "#7a5c2e", "#6c3483", "#2e86c1", "#d35400", "#27ae60", "#c0392b"];

const Trainers = ({ programs, trainers, setTrainers }) => {

  // ── Modal state ──
  const [showModal, setShowModal] = useState(false);
  const [editId,    setEditId]    = useState(null);

  // ── Form state ──
  const emptyForm = { name: "", expertise: "", bio: "", avatar: "", assignedPrograms: [] };
  const [form, setForm] = useState(emptyForm);

  // ── Handlers ──
  const openCreate = () => {
    setEditId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (trainer) => {
    setEditId(trainer.id);
    setForm({ ...trainer });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name.trim()) return;

    // Auto-generate avatar initials from name
    const avatar = form.name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

    if (editId) {
      // UPDATE
      setTrainers((prev) => prev.map((t) => (t.id === editId ? { ...form, id: editId, avatar } : t)));
    } else {
      // CREATE
      const newId = trainers.length ? Math.max(...trainers.map((t) => t.id)) + 1 : 1;
      setTrainers((prev) => [...prev, { ...form, id: newId, avatar }]);
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    setTrainers((prev) => prev.filter((t) => t.id !== id));
  };

  // Toggle a program in/out of the trainer's assigned list
  const toggleProgram = (programId) => {
    setForm((prev) => ({
      ...prev,
      assignedPrograms: prev.assignedPrograms.includes(programId)
        ? prev.assignedPrograms.filter((id) => id !== programId)
        : [...prev.assignedPrograms, programId],
    }));
  };

  // ──────────────────────────────────────────
  return (
    <div className="fade-in">

      {/* ── Page Header ── */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 22, fontFamily: "'Playfair Display', serif", color: "#1a1a1a" }}>Trainers & Mentors</h2>
          <p style={{ margin: "4px 0 0", color: "#888", fontSize: 13 }}>Manage your expert trainers and their program assignments.</p>
        </div>
        <button onClick={openCreate} style={{
          display: "flex", alignItems: "center", gap: 7,
          background: "#1a1a1a", color: "#fff", border: "none",
          borderRadius: 10, padding: "10px 18px", fontSize: 13,
          fontWeight: 600, cursor: "pointer",
        }}>
          <Icons.Plus /> Add Trainer
        </button>
      </div>

      {/* ── Trainer Cards ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
        {trainers.map((t, i) => {
          const color = avatarColors[i % avatarColors.length];

          return (
            <div key={t.id} style={{
              background: "#fff",
              borderRadius: 14,
              border: "1px solid #f0f0f0",
              padding: 22,
              boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
            }}>
              {/* Top row: avatar + name + actions */}
              <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                {/* Avatar */}
                <div style={{
                  width: 52, height: 52, borderRadius: 14,
                  background: color + "20", color: color,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 16, fontWeight: 800, flexShrink: 0,
                }}>
                  {t.avatar}
                </div>

                {/* Name + expertise */}
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: "0 0 3px", fontSize: 15, fontWeight: 700, color: "#1a1a1a" }}>{t.name}</h4>
                  <p style={{ margin: 0, fontSize: 12, color: color, fontWeight: 600 }}>{t.expertise}</p>
                </div>

                {/* Edit / Delete buttons */}
                <div style={{ display: "flex", gap: 5 }}>
                  <button onClick={() => openEdit(t)} style={{
                    background: "#f5f5f5", border: "none", borderRadius: 8,
                    padding: "6px 9px", cursor: "pointer", color: "#555",
                  }}>
                    <Icons.Edit />
                  </button>
                  <button onClick={() => handleDelete(t.id)} style={{
                    background: "#fff0f0", border: "none", borderRadius: 8,
                    padding: "6px 9px", cursor: "pointer", color: "#dc3545",
                  }}>
                    <Icons.Delete />
                  </button>
                </div>
              </div>

              {/* Bio */}
              <p style={{ margin: "12px 0", fontSize: 12, color: "#777", lineHeight: 1.5 }}>{t.bio}</p>

              {/* Assigned program badges */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {t.assignedPrograms.map((pid) => {
                  const prog = programs.find((p) => p.id === pid);
                  return prog ? (
                    <span key={pid} style={{
                      background: prog.color + "12", color: prog.color,
                      padding: "3px 9px", borderRadius: 6, fontSize: 11, fontWeight: 600,
                    }}>
                      {prog.abbr}
                    </span>
                  ) : null;
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* ── CREATE / EDIT MODAL ── */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title={editId ? "Edit Trainer" : "Add New Trainer"} width={500}>
        <div style={{ display: "grid", gap: 14 }}>

          {/* Row 1: Name + Expertise */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div>
              <label style={labelStyle}>Full Name</label>
              <input style={inputStyle} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Priya Mehta" />
            </div>
            <div>
              <label style={labelStyle}>Expertise</label>
              <input style={inputStyle} value={form.expertise} onChange={(e) => setForm({ ...form, expertise: e.target.value })} placeholder="e.g. Executive Leadership" />
            </div>
          </div>

          {/* Row 2: Bio */}
          <div>
            <label style={labelStyle}>Bio</label>
            <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 65 }} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} placeholder="Short professional bio..." />
          </div>

          {/* Row 3: Program assignment toggles */}
          <div>
            <label style={labelStyle}>Assign to Programs</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 6 }}>
              {programs.map((p) => {
                const isSelected = form.assignedPrograms.includes(p.id);
                return (
                  <div
                    key={p.id}
                    onClick={() => toggleProgram(p.id)}
                    style={{
                      display: "flex", alignItems: "center", gap: 6,
                      padding: "6px 12px", borderRadius: 8,
                      border: isSelected ? `2px solid ${p.color}` : "2px solid #e8e8e8",
                      background: isSelected ? p.color + "10" : "#fff",
                      cursor: "pointer", transition: "all 0.2s",
                    }}
                  >
                    <span style={{
                      width: 10, height: 10, borderRadius: "50%",
                      background: isSelected ? p.color : "#ddd",
                    }} />
                    <span style={{
                      fontSize: 12, fontWeight: 600,
                      color: isSelected ? p.color : "#666",
                    }}>
                      {p.abbr} — {p.name}
                    </span>
                  </div>
                );
              })}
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
                <Icons.Check /> {editId ? "Save Changes" : "Add Trainer"}
              </span>
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Trainers;
