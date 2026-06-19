import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Clientes from "./pages/Clientes";
import NuevoCliente from "./pages/NuevoCliente";
import PerfilCliente from "./pages/PerfilCliente";
import ValoracionNutricional from "./pages/ValoracionNutricional";
import ValoracionFisica from "./pages/ValoracionFisica";
import CheckinForm from "./pages/CheckinForm";
import Progreso from "./pages/Progreso";
import BottomNav from "./components/BottomNav";
import PinLock from "./components/PinLock";

function App() {
  const [unlocked, setUnlocked] = useState(() => {
    return localStorage.getItem("trainer_unlocked") === "true";
  });

  return (
    <div className="min-h-screen bg-dark-bg">
      {!unlocked && <PinLock onUnlock={() => setUnlocked(true)} />}

      {unlocked && (
        <Router>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/clientes" element={<Clientes />} />
            <Route path="/clientes/nuevo" element={<NuevoCliente />} />
            <Route path="/clientes/:id" element={<PerfilCliente />} />
            <Route path="/nutricion/:id" element={<ValoracionNutricional />} />
            <Route path="/fisica/:id" element={<ValoracionFisica />} />
            <Route path="/checkin" element={<CheckinForm />} />
            <Route path="/progreso/:id" element={<Progreso />} />
          </Routes>
          <BottomNav />
        </Router>
      )}
    </div>
  );
}

export default App;
