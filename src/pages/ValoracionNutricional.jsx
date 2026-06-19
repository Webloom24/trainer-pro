import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useGoogleSheets } from "../hooks/useGoogleSheets";
import {
  calcularTMB,
  calcularGET,
  caloriasObjetivo,
  calcularMacros,
} from "../utils/calculos";

function ValoracionNutricional() {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    Cliente_ID: id,
    Peso: "",
    Altura: "",
    Edad: "",
    Sexo: "",
    Factor_Actividad: 1.375,
    Meta: "recomposición",
    TMB: 0,
    GET: 0,
    Calorias_Objetivo: 0,
    Proteina_g: 0,
    Grasas_g: 0,
    Carbos_g: 0,
  });
  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const { getClienteById, saveNutricion } = useGoogleSheets();

  useEffect(() => {
    const loadCliente = async () => {
      try {
        const cliente = await getClienteById(id);
        if (cliente) {
          setFormData((prev) => ({
            ...prev,
            Sexo: cliente.Sexo || "",
            Edad: cliente.Fecha_Nacimiento
              ? new Date().getFullYear() -
                new Date(cliente.Fecha_Nacimiento).getFullYear()
              : "",
          }));
        }
      } catch (error) {
        console.error("Error loading cliente:", error);
      }
    };
    loadCliente();
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCalculate = () => {
    if (
      !formData.Peso ||
      !formData.Altura ||
      !formData.Edad ||
      !formData.Sexo
    ) {
      setMensaje("Por favor completa todos los campos requeridos");
      return;
    }

    const tmb = calcularTMB(
      parseFloat(formData.Peso),
      parseFloat(formData.Altura),
      parseInt(formData.Edad),
      formData.Sexo,
    );

    const get = calcularGET(tmb, parseFloat(formData.Factor_Actividad));

    const calorias = caloriasObjetivo(get, formData.Meta);

    const macros = calcularMacros(parseFloat(formData.Peso), calorias.target);

    setFormData((prev) => ({
      ...prev,
      TMB: Math.round(tmb),
      GET: Math.round(get),
      Calorias_Objetivo: calorias.target,
      Proteina_g: macros.proteina.valor,
      Grasas_g: macros.grasas.valor,
      Carbos_g: macros.carbohidratos.valor,
    }));

    setMensaje("");
  };

  const handleSave = async () => {
    if (!formData.Peso || !formData.Altura) {
      setMensaje("Primero calcula los valores");
      return;
    }

    setLoading(true);
    try {
      await saveNutricion(formData);
      setMensaje("✅ Valoración guardada correctamente");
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
          🥗 Valoración Nutricional
        </h1>

        <div className="bg-dark-card p-4 rounded-lg mb-4 border border-dark-input space-y-3">
          <div>
            <label className="block text-white text-sm font-medium mb-2">
              Peso (kg)
            </label>
            <input
              type="number"
              name="Peso"
              value={formData.Peso}
              onChange={handleInputChange}
              placeholder="70"
              className="w-full px-3 py-2 bg-dark-input border border-dark-input rounded text-white"
            />
          </div>

          <div>
            <label className="block text-white text-sm font-medium mb-2">
              Altura (cm)
            </label>
            <input
              type="number"
              name="Altura"
              value={formData.Altura}
              onChange={handleInputChange}
              placeholder="175"
              className="w-full px-3 py-2 bg-dark-input border border-dark-input rounded text-white"
            />
          </div>

          <div>
            <label className="block text-white text-sm font-medium mb-2">
              Edad
            </label>
            <input
              type="number"
              name="Edad"
              value={formData.Edad}
              onChange={handleInputChange}
              placeholder="30"
              className="w-full px-3 py-2 bg-dark-input border border-dark-input rounded text-white"
            />
          </div>

          <div>
            <label className="block text-white text-sm font-medium mb-2">
              Sexo
            </label>
            <select
              name="Sexo"
              value={formData.Sexo}
              onChange={handleInputChange}
              className="w-full px-3 py-2 bg-dark-input border border-dark-input rounded text-white"
            >
              <option value="">Selecciona</option>
              <option value="Masculino">Masculino</option>
              <option value="Femenino">Femenino</option>
            </select>
          </div>

          <div>
            <label className="block text-white text-sm font-medium mb-2">
              Factor de Actividad
            </label>
            <select
              name="Factor_Actividad"
              value={formData.Factor_Actividad}
              onChange={handleInputChange}
              className="w-full px-3 py-2 bg-dark-input border border-dark-input rounded text-white"
            >
              <option value={1.2}>Sedentario (1.2)</option>
              <option value={1.375}>Ligero (1.375)</option>
              <option value={1.55}>Moderado (1.55)</option>
              <option value={1.725}>Activo (1.725)</option>
              <option value={1.9}>Muy activo (1.9)</option>
            </select>
          </div>

          <div>
            <label className="block text-white text-sm font-medium mb-2">
              Meta
            </label>
            <select
              name="Meta"
              value={formData.Meta}
              onChange={handleInputChange}
              className="w-full px-3 py-2 bg-dark-input border border-dark-input rounded text-white"
            >
              <option value="ganancia muscular">Ganancia muscular</option>
              <option value="pérdida grasa">Pérdida de grasa</option>
              <option value="recomposición">Recomposición</option>
            </select>
          </div>

          <button
            onClick={handleCalculate}
            className="w-full bg-brand-blue hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
          >
            🧮 Calcular
          </button>
        </div>

        {formData.TMB > 0 && (
          <div className="bg-dark-card p-4 rounded-lg border border-dark-input space-y-3">
            <h3 className="text-lg font-semibold text-white">Resultados</h3>

            <div className="grid grid-cols-2 gap-2">
              <div className="bg-dark-input p-3 rounded">
                <p className="text-gray-400 text-xs">TMB</p>
                <p className="text-lg font-bold text-brand-blue">
                  {formData.TMB}
                </p>
                <p className="text-xs text-gray-500">kcal</p>
              </div>
              <div className="bg-dark-input p-3 rounded">
                <p className="text-gray-400 text-xs">GET</p>
                <p className="text-lg font-bold text-brand-green">
                  {formData.GET}
                </p>
                <p className="text-xs text-gray-500">kcal</p>
              </div>
              <div className="bg-dark-input p-3 rounded">
                <p className="text-gray-400 text-xs">Calorías Objetivo</p>
                <p className="text-lg font-bold text-purple-400">
                  {formData.Calorias_Objetivo}
                </p>
                <p className="text-xs text-gray-500">kcal</p>
              </div>
            </div>

            <h4 className="text-white font-semibold mt-4">Macronutrientes</h4>
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-dark-input p-3 rounded text-center">
                <p className="text-xs text-gray-400">Proteína</p>
                <p className="text-lg font-bold text-brand-blue">
                  {formData.Proteina_g}g
                </p>
              </div>
              <div className="bg-dark-input p-3 rounded text-center">
                <p className="text-xs text-gray-400">Grasas</p>
                <p className="text-lg font-bold text-brand-green">
                  {formData.Grasas_g}g
                </p>
              </div>
              <div className="bg-dark-input p-3 rounded text-center">
                <p className="text-xs text-gray-400">Carbos</p>
                <p className="text-lg font-bold text-orange-400">
                  {formData.Carbos_g}g
                </p>
              </div>
            </div>

            <button
              onClick={handleSave}
              disabled={loading}
              className="w-full bg-brand-green hover:bg-green-600 disabled:bg-gray-600 text-white font-bold py-2 px-4 rounded"
            >
              ✓ Guardar Valoración
            </button>
          </div>
        )}

        {mensaje && (
          <div className="mt-4 p-3 bg-dark-card rounded border border-dark-input text-white text-sm text-center">
            {mensaje}
          </div>
        )}
      </div>
    </div>
  );
}

export default ValoracionNutricional;
