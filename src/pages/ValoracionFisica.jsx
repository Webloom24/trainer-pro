import { useState } from "react";
import { useParams } from "react-router-dom";
import { useGoogleSheets } from "../hooks/useGoogleSheets";

function ValoracionFisica() {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    Cliente_ID: id,
    Peso: "",
    Porcentaje_Grasa: "",
  });
  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const { saveFisica } = useGoogleSheets();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    if (!formData.Peso) {
      setMensaje("Por favor ingresa el peso");
      return;
    }

    setLoading(true);
    try {
      await saveFisica(formData);
      setMensaje("✅ Valoración física guardada correctamente");
      setFormData({ Cliente_ID: id, Peso: "", Porcentaje_Grasa: "" });
      setTimeout(() => setMensaje(""), 2000);
    } catch (error) {
      setMensaje("❌ Error al guardar: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg p-4 pb-24">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-white mb-4">
          📏 Valoración Física
        </h1>

        <div className="bg-dark-card p-4 rounded-lg border border-dark-input space-y-4">
          <div>
            <label className="block text-white text-sm font-medium mb-2">
              Peso (kg) *
            </label>
            <input
              type="number"
              step="0.1"
              name="Peso"
              value={formData.Peso}
              onChange={handleInputChange}
              placeholder="70.5"
              className="w-full px-3 py-2 bg-dark-input border border-dark-input rounded text-white"
            />
          </div>

          <div>
            <label className="block text-white text-sm font-medium mb-2">
              % de Grasa (opcional)
            </label>
            <input
              type="number"
              step="0.1"
              name="Porcentaje_Grasa"
              value={formData.Porcentaje_Grasa}
              onChange={handleInputChange}
              placeholder="20"
              className="w-full px-3 py-2 bg-dark-input border border-dark-input rounded text-white"
            />
            <p className="text-gray-400 text-xs mt-2">
              Puedes medirlo con caliper o bioimpedancia
            </p>
          </div>

          <button
            onClick={handleSave}
            disabled={loading}
            className="w-full bg-brand-green hover:bg-green-600 disabled:bg-gray-600 text-white font-bold py-3 px-4 rounded"
          >
            ✓ Guardar Medidas
          </button>
        </div>

        {mensaje && (
          <div className="mt-4 p-3 bg-dark-card rounded border border-dark-input text-white text-sm text-center">
            {mensaje}
          </div>
        )}

        <p className="text-gray-400 text-xs mt-4 text-center">
          💡 Puedes agregar más medidas (perímetros, postura, etc.) en futuras
          actualizaciones
        </p>
      </div>
    </div>
  );
}

export default ValoracionFisica;
