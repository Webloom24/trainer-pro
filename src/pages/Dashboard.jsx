import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useGoogleSheets } from "../hooks/useGoogleSheets";
import MetricCard from "../components/MetricCard";

function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [clientes, setClientes] = useState([]);
  const [checkins, setCheckins] = useState([]);
  const { getClientes, getSheet } = useGoogleSheets();
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        const clientesData = await getClientes();
        const checkinsData = await getSheet("Checkins_Semanales");
        setClientes(clientesData || []);
        setCheckins(checkinsData || []);
      } catch (error) {
        console.error("Error loading dashboard:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-brand-blue mx-auto mb-4"></div>
          <p className="text-gray-400">Cargando...</p>
        </div>
      </div>
    );
  }

  const clientesActivos = clientes.filter((c) => c.Estado === "Activo").length;
  const checkinsEstaSemana = checkins.length;

  return (
    <div className="min-h-screen bg-dark-bg p-4 pb-24">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold text-white mb-2">💪 Trainer Pro</h1>
        <p className="text-gray-400 mb-6">Bienvenido, entrenador</p>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <MetricCard title="Clientes Activos" value={clientesActivos} />
          <MetricCard title="Check-ins" value={checkinsEstaSemana} />
        </div>

        <div className="space-y-3">
          <button
            onClick={() => navigate("/clientes")}
            className="w-full bg-brand-blue hover:bg-blue-600 text-white font-bold py-3 px-4 rounded"
          >
            👤 Ir a Clientes
          </button>
          <button
            onClick={() => navigate("/clientes/nuevo")}
            className="w-full bg-brand-green hover:bg-green-600 text-white font-bold py-3 px-4 rounded"
          >
            ➕ Nuevo Cliente
          </button>
          <button
            onClick={() => navigate("/checkin")}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded"
          >
            📋 Formulario Check-in
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
