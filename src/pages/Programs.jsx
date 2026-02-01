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

const colorOptions = ["#e8a838", "#3a7ca5", "#7a5c2e", "#c9a227", "#6c3483", "#2e86c1", "#d35400", "#27ae60"];

const Programs = ({ programs, setPrograms }) => {

  // ── Modal state ──
  const [showModal, setShowModal] = useState(false);
  const [editId,    setEditId]    = useState(null);
  const [deleteId,  setDeleteId]  = useState(null);

  // ── Form state ──
  const emptyForm = {
    name: "", abbr: "", description: "",
    status: "Upcoming", capacity: 100, enrolled: 0,
    price: 0, startDate: "", endDate: "", color: "#e8a838",
  };
  const [form, setForm] = useState(emptyForm);

  // ── Handlers ──
  const openCreate = () => {
    setEditId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (program) => {
    setEditId(program.id);
    setForm({ ...program });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name.trim() || !form.startDate) return;

    if (editId) {
      // UPDATE
      setPrograms((prev) => prev.map((p) => (p.id === editId ? { ...form, id: editId } : p)));
    } else {
      // CREATE
      const newId = programs.length ? Math.max(...programs.map((p) => p.id)) + 1 : 1;
      setPrograms((prev) => [...prev, { ...form, id: newId }]);
    }
    setShowModal(false);
  };

  const handleDelete = () => {
    setPrograms((prev) => prev.filter((p) => p.id !== deleteId));
    setDeleteId(null);
  };

  // ──────────────────────────────────────────
  return (
    <div className="fade-in">

      {/* ── Page Header ── */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 22, fontFamily: "'Playfair Display', serif", color: "#1a1a1a" }}>Programs</h2>
          <p style={{ margin: "4px 0 0", color: "#888", fontSize: 13 }}>Manage all Iron Lady programs — create, update, or remove.</p>
        </div>
        <button onClick={openCreate} style={{
          display: "flex", alignItems: "center", gap: 7,
          background: "#1a1a1a", color: "#fff", border: "none",
          borderRadius: 10, padding: "10px 18px", fontSize: 13,
          fontWeight: 600, cursor: "pointer",
        }}>
          <Icons.Plus /> New Program
        </button>
      </div>

      {/* ── Card Grid ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
        {programs.map((p) => (
          <div key={p.id} style={{
            background: "#fff",
            borderRadius: 14,
            border: "1px solid #f0f0f0",
            padding: 22,
            boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
            borderLeft: `4px solid ${p.color}`,
          }}>
            {/* Top row: badges */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{
                background: p.color + "18", color: p.color,
                padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 700,
              }}>
                {p.abbr}
              </span>
              <StatusBadge status={p.status} />
            </div>

            {/* Title + description */}
            <h4 style={{ margin: "10px 0 6px", fontSize: 15, fontWeight: 700, color: "#1a1a1a" }}>{p.name}</h4>
            <p style={{ margin: 0, fontSize: 12, color: "#888", lineHeight: 1.5 }}>{p.description}</p>

            {/* Stats row */}
            <div style={{ display: "flex", gap: 16, marginTop: 16, paddingTop: 14, borderTop: "1px solid #f5f5f5" }}>
              <div>
                <span style={{ fontSize: 11, color: "#aaa" }}>Enrolled</span>
                <p style={{ margin: "2px 0 0", fontSize: 15, fontWeight: 700, color: "#333" }}>
                  {p.enrolled}<span style={{ fontSize: 11, fontWeight: 400, color: "#aaa" }}>/{p.capacity}</span>
                </p>
              </div>
              <div>
                <span style={{ fontSize: 11, color: "#aaa" }}>Price</span>
                <p style={{ margin: "2px 0 0", fontSize: 15, fontWeight: 700, color: "#333" }}>
                  ₹{p.price.toLocaleString()}
                </p>
              </div>

              {/* Action buttons */}
              <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
                <button onClick={() => openEdit(p)} style={{
                  background: "#f5f5f5", border: "none", borderRadius: 8,
                  padding: "7px 10px", cursor: "pointer", color: "#555",
                  display: "flex", alignItems: "center",
                }}>
                  <Icons.Edit />
                </button>
                <button onClick={() => setDeleteId(p.id)} style={{
                  background: "#fff0f0", border: "none", borderRadius: 8,
                  padding: "7px 10px", cursor: "pointer", color: "#dc3545",
                  display: "flex", alignItems: "center",
                }}>
                  <Icons.Delete />
                </button>
              </div>
            </div>

            {/* Progress bar */}
            <div style={{ marginTop: 10 }}>
              <ProgressBar value={(p.enrolled / p.capacity) * 100} color={p.color} height={4} />
            </div>
          </div>
        ))}
      </div>

      {/* ── CREATE / EDIT MODAL ── */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title={editId ? "Edit Program" : "Create New Program"} width={540}>
        <div style={{ display: "grid", gap: 14 }}>

          {/* Row 1: Name + Abbr */}
          <div style={{ display: "grid", gridTemplateColumns: "1.8fr 1fr", gap: 14 }}>
            <div>
              <label style={labelStyle}>Program Name</label>
              <input style={inputStyle} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Leadership Essentials" />
            </div>
            <div>
              <label style={labelStyle}>Abbreviation</label>
              <input style={inputStyle} value={form.abbr} onChange={(e) => setForm({ ...form, abbr: e.target.value })} placeholder="e.g. LEP" />
            </div>
          </div>

          {/* Row 2: Description */}
          <div>
            <label style={labelStyle}>Description</label>
            <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 70 }} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Brief description of the program..." />
          </div>

          {/* Row 3: Status, Capacity, Enrolled */}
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
              <label style={labelStyle}>Capacity</label>
              <input type="number" style={inputStyle} value={form.capacity} onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })} />
            </div>
            <div>
              <label style={labelStyle}>Enrolled</label>
              <input type="number" style={inputStyle} value={form.enrolled} onChange={(e) => setForm({ ...form, enrolled: Number(e.target.value) })} />
            </div>
          </div>

          {/* Row 4: Price, Start, End */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
            <div>
              <label style={labelStyle}>Price (₹)</label>
              <input type="number" style={inputStyle} value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
            </div>
            <div>
              <label style={labelStyle}>Start Date</label>
              <input type="date" style={inputStyle} value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
            </div>
            <div>
              <label style={labelStyle}>End Date</label>
              <input type="date" style={inputStyle} value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
            </div>
          </div>

          {/* Row 5: Color Picker */}
          <div>
            <label style={labelStyle}>Accent Color</label>
            <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
              {colorOptions.map((c) => (
                <div
                  key={c}
                  onClick={() => setForm({ ...form, color: c })}
                  style={{
                    width: 28, height: 28, borderRadius: 8,
                    background: c, cursor: "pointer",
                    border: form.color === c ? "3px solid #1a1a1a" : "3px solid transparent",
                    transition: "border 0.2s",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 6 }}>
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
                <Icons.Check /> {editId ? "Save Changes" : "Create Program"}
              </span>
            </button>
          </div>
        </div>
      </Modal>

      {/* ── DELETE CONFIRMATION MODAL ── */}
      <Modal open={deleteId !== null} onClose={() => setDeleteId(null)} title="Delete Program" width={400}>
        <p style={{ fontSize: 13.5, color: "#555", marginBottom: 22 }}>
          Are you sure you want to delete <strong>"{programs.find((p) => p.id === deleteId)?.name}"</strong>? This action cannot be undone.
        </p>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
          <button onClick={() => setDeleteId(null)} style={{
            background: "#f0f0f0", border: "none", borderRadius: 10,
            padding: "9px 18px", fontSize: 13, cursor: "pointer", fontWeight: 600,
          }}>
            Cancel
          </button>
          <button onClick={handleDelete} style={{
            background: "#dc3545", color: "#fff", border: "none",
            borderRadius: 10, padding: "9px 18px", fontSize: 13,
            cursor: "pointer", fontWeight: 600,
          }}>
            Delete
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default Programs;
