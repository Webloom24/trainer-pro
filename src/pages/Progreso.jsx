import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useGoogleSheets } from "../hooks/useGoogleSheets";
import { chequeoAlertas } from "../utils/calculos";
import MetricCard from "../components/MetricCard";

function Progreso() {
  const { id } = useParams();
  const [checkins, setCheckins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alertas, setAlertas] = useState([]);
  const { getSheet } = useGoogleSheets();

  useEffect(() => {
    const loadCheckins = async () => {
      try {
        const allCheckins = await getSheet("Checkins_Semanales");
        const filtrados = (allCheckins || [])
          .filter((c) => c.Cliente_ID === id)
          .sort((a, b) => new Date(a.Fecha) - new Date(b.Fecha));
        setCheckins(filtrados);

        if (filtrados.length > 0) {
          const pesos = filtrados.map((c) => c.Peso_Ayunas);
          const adherencias = filtrados.map((c) => c.Adherencia_Nutricional);
          const nuevasAlertas = chequeoAlertas(pesos, adherencias);
          setAlertas(nuevasAlertas);
        }
      } catch (error) {
        console.error("Error loading checkins:", error);
      } finally {
        setLoading(false);
      }
    };
    loadCheckins();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <p className="text-gray-400">Cargando progreso...</p>
      </div>
    );
  }

  if (checkins.length === 0) {
    return (
      <div className="min-h-screen bg-dark-bg p-4 pb-24">
        <div className="max-w-md mx-auto">
          <h1 className="text-2xl font-bold text-white mb-4">📊 Progreso</h1>
          <p className="text-gray-400 text-center">
            No hay check-ins registrados aún
          </p>
        </div>
      </div>
    );
  }

  const pesos = checkins
    .map((c) => parseFloat(c.Peso_Ayunas) || 0)
    .filter((p) => p > 0);
  const pesoInicial = pesos[0];
  const pesoActual = pesos[pesos.length - 1];
  const cambio = pesoActual - pesoInicial;
  const cambioPorc = ((cambio / pesoInicial) * 100).toFixed(1);

  const adherencias = checkins.map(
    (c) => parseFloat(c.Adherencia_Nutricional) || 0,
  );
  const adherenciaPromedio = (
    adherencias.reduce((a, b) => a + b) / adherencias.length
  ).toFixed(0);

  const energias = checkins.map((c) => parseFloat(c.Nivel_Energia) || 0);
  const energiaPromedio = (
    energias.reduce((a, b) => a + b) / energias.length
  ).toFixed(1);

  return (
    <div className="min-h-screen bg-dark-bg p-4 pb-24">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-white mb-4">📊 Progreso</h1>

        {/* ALERTAS */}
        {alertas.length > 0 && (
          <div className="mb-4 space-y-2">
            {alertas.map((alerta, i) => (
              <div
                key={i}
                className={`p-3 rounded border ${
                  alerta.tipo === "danger"
                    ? "bg-red-900 border-red-700 text-red-200"
                    : "bg-yellow-900 border-yellow-700 text-yellow-200"
                }`}
              >
                {alerta.mensaje}
              </div>
            ))}
          </div>
        )}

        {/* MÉTRICAS */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <MetricCard
            title="Peso Inicial"
            value={pesoInicial.toFixed(1)}
            subtitle="kg"
          />
          <MetricCard
            title="Peso Actual"
            value={pesoActual.toFixed(1)}
            subtitle="kg"
          />
          <MetricCard
            title="Cambio"
            value={(cambio > 0 ? "+" : "") + cambio.toFixed(1)}
            subtitle={`(${cambioPorc}%)`}
          />
          <MetricCard
            title="Adherencia Promedio"
            value={adherenciaPromedio}
            subtitle="%"
          />
        </div>

        {/* TABLA DE HISTÓRICO */}
        <div className="bg-dark-card p-4 rounded-lg border border-dark-input">
          <h3 className="text-lg font-semibold text-white mb-4">
            📈 Histórico
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-dark-input">
                  <th className="text-left py-2 px-2 text-gray-400">Fecha</th>
                  <th className="text-center py-2 px-2 text-gray-400">Peso</th>
                  <th className="text-center py-2 px-2 text-gray-400">
                    Adher.
                  </th>
                  <th className="text-center py-2 px-2 text-gray-400">
                    Energía
                  </th>
                </tr>
              </thead>
              <tbody>
                {checkins.map((c, i) => (
                  <tr
                    key={i}
                    className="border-b border-dark-input hover:bg-dark-input"
                  >
                    <td className="py-2 px-2 text-gray-300">
                      {new Date(c.Fecha).toLocaleDateString()}
                    </td>
                    <td className="text-center py-2 px-2 text-white font-semibold">
                      {c.Peso_Ayunas}kg
                    </td>
                    <td className="text-center py-2 px-2 text-brand-blue">
                      {c.Adherencia_Nutricional}%
                    </td>
                    <td className="text-center py-2 px-2 text-brand-green">
                      {c.Nivel_Energia}/10
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 pt-4 border-t border-dark-input">
            <p className="text-gray-400 text-sm">
              <span className="text-white font-semibold">
                ⚡ Energía promedio:
              </span>{" "}
              {energiaPromedio}/10
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Progreso;
