import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useGoogleSheets } from "../hooks/useGoogleSheets";

function Clientes() {
  const [clientes, setClientes] = useState([]);
  const [filtrados, setFiltrados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("Todos");
  const { getClientes } = useGoogleSheets();
  const navigate = useNavigate();

  useEffect(() => {
    const loadClientes = async () => {
      try {
        const data = await getClientes();
        setClientes(data || []);
        setFiltrados(data || []);
      } catch (error) {
        console.error("Error loading clientes:", error);
      } finally {
        setLoading(false);
      }
    };
    loadClientes();
  }, []);

  useEffect(() => {
    let resultado = clientes;

    if (filtroEstado !== "Todos") {
      resultado = resultado.filter((c) => c.Estado === filtroEstado);
    }

    if (search) {
      resultado = resultado.filter((c) =>
        c.Nombre?.toLowerCase().includes(search.toLowerCase()),
      );
    }

    setFiltrados(resultado);
  }, [search, filtroEstado, clientes]);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-brand-blue mx-auto mb-4"></div>
          <p className="text-gray-400">Cargando clientes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg p-4 pb-24">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-white mb-4">👤 Mis Clientes</h1>

        <button
          onClick={() => navigate("/clientes/nuevo")}
          className="w-full bg-brand-green hover:bg-green-600 text-white font-bold py-2 px-4 rounded mb-4"
        >
          ➕ Agregar nuevo cliente
        </button>

        <input
          type="text"
          placeholder="Buscar cliente..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-2 mb-4 bg-dark-input border border-dark-input rounded text-white placeholder-gray-500"
        />

        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {["Todos", "Activo", "En pausa", "Finalizado"].map((estado) => (
            <button
              key={estado}
              onClick={() => setFiltroEstado(estado)}
              className={`px-3 py-2 rounded whitespace-nowrap font-medium transition ${
                filtroEstado === estado
                  ? "bg-brand-blue text-white"
                  : "bg-dark-input text-gray-400 hover:text-white"
              }`}
            >
              {estado}
            </button>
          ))}
        </div>

        {filtrados.length === 0 ? (
          <p className="text-center text-gray-400">No hay clientes</p>
        ) : (
          <div className="space-y-2">
            {filtrados.map((cliente) => (
              <button
                key={cliente.ID}
                onClick={() => navigate(`/clientes/${cliente.ID}`)}
                className="w-full bg-dark-card hover:bg-dark-input p-4 rounded border border-dark-input transition text-left"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-white font-semibold">{cliente.Nombre}</p>
                    <p className="text-gray-400 text-sm">
                      {cliente.Objetivo || "Sin objetivo"}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      cliente.Estado === "Activo"
                        ? "bg-green-900 text-green-200"
                        : cliente.Estado === "En pausa"
                          ? "bg-yellow-900 text-yellow-200"
                          : "bg-gray-700 text-gray-300"
                    }`}
                  >
                    {cliente.Estado || "Activo"}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Clientes;
