import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import TerminalPage from "./pages/TerminalPage";

export default function App() {
  const [activeTab, setActiveTab] = useState("terminal");

  return (
    <>
      <Navbar activeTab={activeTab} onSelectTab={setActiveTab} />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/trade"
          element={
            <ProtectedRoute>
              <TerminalPage activeTab={activeTab} onSelectTab={setActiveTab} />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}
