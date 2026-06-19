import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useGoogleSheets } from "../hooks/useGoogleSheets";

function PerfilCliente() {
  const { id } = useParams();
  const [cliente, setCliente] = useState(null);
  const [loading, setLoading] = useState(true);
  const { getClienteById } = useGoogleSheets();
  const navigate = useNavigate();

  useEffect(() => {
    const loadCliente = async () => {
      try {
        const data = await getClienteById(id);
        setCliente(data);
      } catch (error) {
        console.error("Error loading cliente:", error);
      } finally {
        setLoading(false);
      }
    };
    loadCliente();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <p className="text-gray-400">Cargando...</p>
      </div>
    );
  }

  if (!cliente) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <p className="text-gray-400">Cliente no encontrado</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg p-4 pb-24">
      <div className="max-w-md mx-auto">
        <button
          onClick={() => navigate("/clientes")}
          className="mb-4 text-brand-blue hover:text-blue-400 flex items-center gap-2"
        >
          ← Volver
        </button>

        <div className="bg-dark-card p-4 rounded-lg mb-6 border border-dark-input">
          <h1 className="text-2xl font-bold text-white mb-2">
            {cliente.Nombre}
          </h1>
          <p className="text-gray-400 text-sm mb-2">
            Objetivo: {cliente.Objetivo}
          </p>
          <p className="text-gray-500 text-xs">Estado: {cliente.Estado}</p>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => navigate(`/nutricion/${id}`)}
            className="w-full bg-brand-blue hover:bg-blue-600 text-white font-bold py-3 px-4 rounded"
          >
            🥗 Valoración Nutricional
          </button>
          <button
            onClick={() => navigate(`/fisica/${id}`)}
            className="w-full bg-brand-green hover:bg-green-600 text-white font-bold py-3 px-4 rounded"
          >
            📏 Valoración Física
          </button>
          <button
            onClick={() => navigate(`/progreso/${id}`)}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded"
          >
            📊 Ver Progreso
          </button>
          <button
            onClick={() => navigate(`/checkin?id=${id}`)}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-4 rounded"
          >
            📋 Check-in
          </button>
        </div>
      </div>
    </div>
  );
}

export default PerfilCliente;
