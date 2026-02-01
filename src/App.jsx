import React, { useState } from 'react';

// ── Data ──
import { SEED_PROGRAMS, SEED_COHORTS, SEED_TRAINERS } from './data/seedData';

// ── Layout ──
import Sidebar from './components/Sidebar';

// ── Pages ──
import Dashboard  from './pages/Dashboard';
import Programs   from './pages/Programs';
import Cohorts    from './pages/Cohorts';
import Trainers   from './pages/Trainers';
import AIInsights from './pages/AIInsights';

const App = () => {

  // ── Global state (single source of truth) ──
  const [programs, setPrograms] = useState(SEED_PROGRAMS);
  const [cohorts,  setCohorts]  = useState(SEED_COHORTS);
  const [trainers, setTrainers] = useState(SEED_TRAINERS);

  // ── Navigation state ──
  const [currentPage, setCurrentPage] = useState("dashboard");

  // ── Page router ──
  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard programs={programs} cohorts={cohorts} trainers={trainers} />;
      case "programs":
        return <Programs programs={programs} setPrograms={setPrograms} />;
      case "cohorts":
        return <Cohorts programs={programs} cohorts={cohorts} setCohorts={setCohorts} />;
      case "trainers":
        return <Trainers programs={programs} trainers={trainers} setTrainers={setTrainers} />;
      case "ai":
        return <AIInsights programs={programs} cohorts={cohorts} trainers={trainers} />;
      default:
        return <Dashboard programs={programs} cohorts={cohorts} trainers={trainers} />;
    }
  };

  // ──────────────────────────────────────────
  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "'Inter', sans-serif" }}>

      {/* Sidebar */}
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />

      {/* Main content area */}
      <div style={{ flex: 1, overflowY: "auto", padding: 30 }}>
        {renderPage()}
      </div>
    </div>
  );
};

export default App;
