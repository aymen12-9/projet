import { useState } from "react";

import { Routes, Route, useNavigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import StatsPage from "./pages/StatsPage";
import SettingsPage from "./pages/SettingsPage";
import AddEmployeeModal from "./components/AddEmployeeModal";
import "./index.css";

export default function App() {
  const [showModal, setShowModal] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const navigate = useNavigate();

  const handleAdded = () => {
    setRefresh(!refresh);
  };

  return (
    <div className="layout">
      <Sidebar
        onAddClick={() => setShowModal(true)}
        onNavigate={(path) => navigate(path)}
      />
      <div className="content">
        <Header onAddClick={() => setShowModal(true)} />
        <Routes>
          <Route path="/" element={<Dashboard refresh={refresh} />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </div>

      {showModal && (
        <AddEmployeeModal
          onClose={() => setShowModal(false)}
          onAdded={handleAdded}
        />
      )}
    </div>
  );
}
