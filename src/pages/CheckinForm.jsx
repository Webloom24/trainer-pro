import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useGoogleSheets } from "../hooks/useGoogleSheets";

function CheckinForm() {
  const [searchParams] = useSearchParams();
  const clienteId = searchParams.get("id");
  const [clienteName, setClienteName] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [mensaje, setMensaje] = useState("");

  const [formData, setFormData] = useState({
    Cliente_ID: clienteId,
    Fecha: new Date().toISOString().split("T")[0],
    // Sección A: Objetivos
    Peso_Ayunas: "",
    Adherencia_Nutricional: 50,
    Sesiones_Completadas: "",
    Sesiones_Planeadas: "",
    // Sección B: Subjetivos
    Nivel_Energia: 5,
    Calidad_Sueno: 5,
    Horas_Sueno: 7,
    Nivel_Estres: 5,
    Apetito_Hambre: 5,
    Motivacion: 5,
    Dolores_Molestias: 5,
    // Sección C: Observaciones
    Observaciones: "",
  });

  const { getClienteById, saveCheckin } = useGoogleSheets();

  useEffect(() => {
    const loadCliente = async () => {
      try {
        if (clienteId) {
          const cliente = await getClienteById(clienteId);
          if (cliente) {
            setClienteName(cliente.Nombre);
          }
        }
      } catch (error) {
        console.error("Error loading cliente:", error);
      } finally {
        setLoading(false);
      }
    };
    loadCliente();
  }, [clienteId]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSliderChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: parseInt(value),
    }));
  };

  const handleSave = async () => {
    if (!clienteId || !formData.Peso_Ayunas) {
      setMensaje("❌ Por favor completa los campos requeridos");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        ...formData,
        Fecha_ISO: new Date().toISOString(),
      };
      await saveCheckin(payload);
      setMensaje("✅ Check-in guardado correctamente");
      setTimeout(() => {
        setFormData({
          ...formData,
          Peso_Ayunas: "",
          Adherencia_Nutricional: 50,
          Sesiones_Completadas: "",
          Sesiones_Planeadas: "",
          Nivel_Energia: 5,
          Calidad_Sueno: 5,
          Horas_Sueno: 7,
          Nivel_Estres: 5,
          Apetito_Hambre: 5,
          Motivacion: 5,
          Dolores_Molestias: 5,
          Observaciones: "",
        });
        setMensaje("");
      }, 2000);
    } catch (error) {
      setMensaje("❌ Error al guardar: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <p className="text-gray-400">Cargando...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg p-4 pb-24">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-white mb-2">
          📋 Check-in Semanal
        </h1>
        {clienteName && (
          <p className="text-gray-400 mb-4">Cliente: {clienteName}</p>
        )}

        {/* SECCIÓN A: DATOS OBJETIVOS */}
        <div className="bg-dark-card p-4 rounded-lg border border-dark-input mb-4">
          <h3 className="text-lg font-semibold text-white mb-4">
            Sección A: Datos Objetivos
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Peso en ayunas (kg) *
              </label>
              <input
                type="number"
                step="0.1"
                name="Peso_Ayunas"
                value={formData.Peso_Ayunas}
                onChange={handleInputChange}
                placeholder="70.5"
                className="w-full px-3 py-2 bg-dark-input border border-dark-input rounded text-white"
              />
            </div>

            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Adherencia al plan nutricional:{" "}
                {formData.Adherencia_Nutricional}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={formData.Adherencia_Nutricional}
                onChange={(e) =>
                  handleSliderChange("Adherencia_Nutricional", e.target.value)
                }
                className="w-full h-2 bg-dark-input rounded-lg"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  Sesiones completadas
                </label>
                <input
                  type="number"
                  name="Sesiones_Completadas"
                  value={formData.Sesiones_Completadas}
                  onChange={handleInputChange}
                  placeholder="4"
                  className="w-full px-3 py-2 bg-dark-input border border-dark-input rounded text-white"
                />
              </div>
              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  Sesiones planeadas
                </label>
                <input
                  type="number"
                  name="Sesiones_Planeadas"
                  value={formData.Sesiones_Planeadas}
                  onChange={handleInputChange}
                  placeholder="4"
                  className="w-full px-3 py-2 bg-dark-input border border-dark-input rounded text-white"
                />
              </div>
            </div>
          </div>
        </div>

        {/* SECCIÓN B: DATOS SUBJETIVOS */}
        <div className="bg-dark-card p-4 rounded-lg border border-dark-input mb-4">
          <h3 className="text-lg font-semibold text-white mb-4">
            Sección B: Datos Subjetivos
          </h3>

          <div className="space-y-4">
            {[
              { name: "Nivel_Energia", label: "Nivel de energía" },
              { name: "Calidad_Sueno", label: "Calidad del sueño" },
              { name: "Nivel_Estres", label: "Nivel de estrés" },
              {
                name: "Apetito_Hambre",
                label: "Apetito/Hambre (1=poco, 10=mucho)",
              },
              { name: "Motivacion", label: "Motivación" },
              {
                name: "Dolores_Molestias",
                label: "Dolores/Molestias (1=muchos, 10=ninguno)",
              },
            ].map((item) => (
              <div key={item.name}>
                <label className="block text-white text-sm font-medium mb-2">
                  {item.label}: {formData[item.name]}/10
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={formData[item.name]}
                  onChange={(e) =>
                    handleSliderChange(item.name, e.target.value)
                  }
                  className="w-full h-2 bg-dark-input rounded-lg"
                />
              </div>
            ))}

            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Horas promedio de sueño
              </label>
              <input
                type="number"
                step="0.5"
                name="Horas_Sueno"
                value={formData.Horas_Sueno}
                onChange={handleInputChange}
                placeholder="7"
                className="w-full px-3 py-2 bg-dark-input border border-dark-input rounded text-white"
              />
            </div>
          </div>
        </div>

        {/* SECCIÓN C: OBSERVACIONES */}
        <div className="bg-dark-card p-4 rounded-lg border border-dark-input mb-4">
          <h3 className="text-lg font-semibold text-white mb-4">
            Sección C: Observaciones
          </h3>

          <textarea
            name="Observaciones"
            value={formData.Observaciones}
            onChange={handleInputChange}
            placeholder="¿Algo más que debas comentar sobre esta semana?"
            rows="4"
            className="w-full px-3 py-2 bg-dark-input border border-dark-input rounded text-white placeholder-gray-500"
          />
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full bg-brand-green hover:bg-green-600 disabled:bg-gray-600 text-white font-bold py-3 px-4 rounded mb-4"
        >
          ✓ Guardar Check-in
        </button>

        {mensaje && (
          <div className="p-3 bg-dark-card rounded border border-dark-input text-white text-sm text-center">
            {mensaje}
          </div>
        )}
      </div>
    </div>
  );
}

export default CheckinForm;
