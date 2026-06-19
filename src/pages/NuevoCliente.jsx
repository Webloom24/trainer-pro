import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGoogleSheets } from "../hooks/useGoogleSheets";
import WizardStep from "../components/WizardStep";

function NuevoCliente() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    // Paso 1
    Nombre: "",
    Fecha_Nacimiento: "",
    Sexo: "",
    Telefono: "",
    Email: "",
    Objetivo: "",
    Evento_Fecha: "",
    Compromiso: 5,
    // Paso 2
    Diagnostico: "",
    Medicamentos: "",
    Cirugias: "",
    Antecedentes: [],
    Fuma: "No",
    Alcohol: "No",
    Ciclo_Menstrual: "N/A",
    // Paso 3
    Lesion_Activa: "No",
    Lesion_Desc: "",
    Lesiones_Previas: "",
    Dolor_Reposo: "No",
    Autorizacion_Medica: "Sí",
    // Paso 4
    Entreno_Pesas: "Sí",
    Experiencia: "",
    Razon_Pausa: "",
    Deportes: "",
    Confort_Tecnica: 5,
    Ejercicios_Gustan: "",
    Ejercicios_Rechazo: "",
    // Paso 5
    Tipo_Trabajo: "",
    Horas_Sueno: 8,
    Calidad_Sueno: 5,
    Nivel_Estres: 5,
    Hijos: "No",
    Compromisos: "",
    // Paso 6
    Dias_Disponibles: [],
    Horario: "",
    Espacio_Entrenamiento: "",
    Comunicacion: "",
    Viajes: "No",
    // Paso 7
    Comidas_Dia: 3,
    Desayuno: "Sí",
    Come_Fuera: "A veces",
    Agua_Dia: 2,
    Bebidas_Azucaradas: "No",
    Intolerancias: "",
    Suplementos: "No",
    Cocina: "Sí",
    Antojos: "",
    Estado: "Activo",
  });

  const { saveCliente } = useGoogleSheets();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        [name]: checked
          ? [...(prev[name] || []), value]
          : (prev[name] || []).filter((v) => v !== value),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSliderChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: parseInt(value),
    }));
  };

  const validateStep = () => {
    const newErrors = {};

    if (step === 1) {
      if (!formData.Nombre.trim()) newErrors.Nombre = "Nombre requerido";
      if (!formData.Fecha_Nacimiento)
        newErrors.Fecha_Nacimiento = "Fecha requerida";
      if (!formData.Sexo) newErrors.Sexo = "Sexo requerido";
      if (!formData.Email) newErrors.Email = "Email requerido";
      if (!formData.Objetivo) newErrors.Objetivo = "Objetivo requerido";
    } else if (step === 3) {
      if (formData.Lesion_Activa === "Sí" && !formData.Autorizacion_Medica) {
        newErrors.Autorizacion_Medica =
          "🔴 ¡ALERTA! Necesita autorización médica";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      if (step < 7) {
        setStep(step + 1);
      } else {
        handleSave();
      }
    }
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSave = async () => {
    if (!validateStep()) return;

    setLoading(true);
    try {
      const result = await saveCliente(formData);
      if (result && result.id) {
        navigate(`/clientes/${result.id}`);
      } else {
        alert("Error al guardar el cliente");
      }
    } catch (error) {
      console.error("Error saving cliente:", error);
      alert("Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const renderField = (label, name, type = "text", options = null) => {
    return (
      <div key={name} className="mb-4">
        <label className="block text-white text-sm font-medium mb-2">
          {label}
        </label>
        {type === "select" ? (
          <select
            name={name}
            value={formData[name]}
            onChange={handleInputChange}
            className="w-full px-3 py-2 bg-dark-input border border-dark-input rounded text-white"
          >
            <option value="">Selecciona...</option>
            {options?.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        ) : type === "textarea" ? (
          <textarea
            name={name}
            value={formData[name]}
            onChange={handleInputChange}
            className="w-full px-3 py-2 bg-dark-input border border-dark-input rounded text-white placeholder-gray-500"
            rows="3"
            placeholder={`Ingresa ${label.toLowerCase()}...`}
          />
        ) : type === "number" ? (
          <input
            type="number"
            name={name}
            value={formData[name]}
            onChange={handleInputChange}
            className="w-full px-3 py-2 bg-dark-input border border-dark-input rounded text-white"
          />
        ) : type === "date" ? (
          <input
            type="date"
            name={name}
            value={formData[name]}
            onChange={handleInputChange}
            className="w-full px-3 py-2 bg-dark-input border border-dark-input rounded text-white"
          />
        ) : (
          <input
            type={type}
            name={name}
            value={formData[name]}
            onChange={handleInputChange}
            placeholder={`Ingresa ${label.toLowerCase()}...`}
            className="w-full px-3 py-2 bg-dark-input border border-dark-input rounded text-white placeholder-gray-500"
          />
        )}
        {errors[name] && (
          <p className="text-red-500 text-sm mt-1">{errors[name]}</p>
        )}
      </div>
    );
  };

  const renderSlider = (label, name, min = 1, max = 10) => {
    return (
      <div key={name} className="mb-4">
        <label className="block text-white text-sm font-medium mb-2">
          {label}: {formData[name]}/10
        </label>
        <input
          type="range"
          min={min}
          max={max}
          value={formData[name]}
          onChange={(e) => handleSliderChange(name, e.target.value)}
          className="w-full h-2 bg-dark-input rounded-lg appearance-none cursor-pointer"
        />
      </div>
    );
  };

  const renderCheckboxGroup = (label, name, options) => {
    return (
      <div key={name} className="mb-4">
        <label className="block text-white text-sm font-medium mb-2">
          {label}
        </label>
        <div className="space-y-2">
          {options.map((option) => (
            <label
              key={option}
              className="flex items-center gap-2 cursor-pointer"
            >
              <input
                type="checkbox"
                name={name}
                value={option}
                checked={(formData[name] || []).includes(option)}
                onChange={handleInputChange}
                className="w-4 h-4 rounded"
              />
              <span className="text-gray-300 text-sm">{option}</span>
            </label>
          ))}
        </div>
      </div>
    );
  };

  return (
    <WizardStep
      title={
        step === 1
          ? "Datos Personales"
          : step === 2
            ? "Salud General"
            : step === 3
              ? "Lesiones"
              : step === 4
                ? "Historial Deportivo"
                : step === 5
                  ? "Estilo de Vida"
                  : step === 6
                    ? "Disponibilidad"
                    : "Nutrición"
      }
      step={step}
      total={7}
      onNext={handleNext}
      onBack={handleBack}
      nextDisabled={loading}
    >
      {step === 1 && (
        <>
          {renderField("Nombre", "Nombre")}
          {renderField("Fecha de Nacimiento", "Fecha_Nacimiento", "date")}
          {renderField("Sexo", "Sexo", "select", [
            "Masculino",
            "Femenino",
            "Otro",
          ])}
          {renderField("Teléfono", "Telefono", "tel")}
          {renderField("Email", "Email", "email")}
          {renderField("Objetivo", "Objetivo", "select", [
            "Perder grasa",
            "Ganancia muscular",
            "Recomposición",
            "Salud general",
          ])}
          {renderField("Fecha de Evento (si aplica)", "Evento_Fecha", "date")}
          {renderSlider("Nivel de Compromiso", "Compromiso")}
        </>
      )}

      {step === 2 && (
        <>
          {renderField("Diagnósticos", "Diagnostico", "textarea")}
          {renderField("Medicamentos", "Medicamentos", "textarea")}
          {renderField("Cirugías Previas", "Cirugias", "textarea")}
          {renderCheckboxGroup("Antecedentes Familiares", "Antecedentes", [
            "Diabetes",
            "Hipertensión",
            "Enfermedades cardíacas",
            "Cáncer",
            "Otros",
          ])}
          {renderField("¿Fuma?", "Fuma", "select", [
            "No",
            "Ocasionalmente",
            "Regularmente",
          ])}
          {renderField("¿Consume alcohol?", "Alcohol", "select", [
            "No",
            "Ocasionalmente",
            "Regularmente",
          ])}
          {renderField(
            "Ciclo Menstrual (si aplica)",
            "Ciclo_Menstrual",
            "select",
            ["N/A", "Regular", "Irregular"],
          )}
        </>
      )}

      {step === 3 && (
        <>
          {renderField("¿Tiene lesiones activas?", "Lesion_Activa", "select", [
            "Sí",
            "No",
          ])}
          {formData.Lesion_Activa === "Sí" &&
            renderField("Descripción de lesión", "Lesion_Desc", "textarea")}
          {renderField("Lesiones Previas", "Lesiones_Previas", "textarea")}
          {renderField("¿Dolor en reposo?", "Dolor_Reposo", "select", [
            "Sí",
            "No",
          ])}
          {formData.Lesion_Activa === "Sí" && (
            <>
              {renderField(
                "Autorización Médica",
                "Autorizacion_Medica",
                "select",
                ["Sí", "No"],
              )}
              {errors.Autorizacion_Medica && (
                <p className="text-red-500 text-sm">
                  {errors.Autorizacion_Medica}
                </p>
              )}
            </>
          )}
        </>
      )}

      {step === 4 && (
        <>
          {renderField("¿Entrena con pesas?", "Entreno_Pesas", "select", [
            "Sí",
            "No",
          ])}
          {renderField("Años de experiencia", "Experiencia", "number")}
          {renderField("¿Por qué hizo una pausa?", "Razon_Pausa", "textarea")}
          {renderField("Deportes que practica", "Deportes", "textarea")}
          {renderSlider("Confort Técnico", "Confort_Tecnica")}
          {renderField(
            "Ejercicios que le gustan",
            "Ejercicios_Gustan",
            "textarea",
          )}
          {renderField(
            "Ejercicios que NO le gustan",
            "Ejercicios_Rechazo",
            "textarea",
          )}
        </>
      )}

      {step === 5 && (
        <>
          {renderField("Tipo de trabajo", "Tipo_Trabajo", "select", [
            "Sedentario",
            "Moderado",
            "Activo",
            "Muy activo",
          ])}
          {renderField("Horas de sueño promedio", "Horas_Sueno", "number")}
          {renderSlider("Calidad del sueño", "Calidad_Sueno")}
          {renderSlider("Nivel de estrés", "Nivel_Estres")}
          {renderField("¿Tiene hijos?", "Hijos", "select", ["Sí", "No"])}
          {renderField("Otros compromisos", "Compromisos", "textarea")}
        </>
      )}

      {step === 6 && (
        <>
          {renderCheckboxGroup("Días disponibles", "Dias_Disponibles", [
            "Lunes",
            "Martes",
            "Miércoles",
            "Jueves",
            "Viernes",
            "Sábado",
            "Domingo",
          ])}
          {renderField("Horario preferido", "Horario", "select", [
            "Mañana (6-12h)",
            "Tarde (12-18h)",
            "Noche (18-22h)",
            "Flexible",
          ])}
          {renderField(
            "Espacio de entrenamiento",
            "Espacio_Entrenamiento",
            "select",
            ["Gimnasio", "Casa", "Parque", "A definir"],
          )}
          {renderField(
            "Método de comunicación preferido",
            "Comunicacion",
            "select",
            ["WhatsApp", "Email", "Llamada", "Presencial"],
          )}
          {renderField("¿Viaja frecuentemente?", "Viajes", "select", [
            "No",
            "Ocasionalmente",
            "Frecuentemente",
          ])}
        </>
      )}

      {step === 7 && (
        <>
          {renderField("Comidas por día", "Comidas_Dia", "number")}
          {renderField("¿Come desayuno?", "Desayuno", "select", [
            "Sí",
            "No",
            "A veces",
          ])}
          {renderField("¿Come fuera de casa?", "Come_Fuera", "select", [
            "No",
            "A veces",
            "Frecuentemente",
          ])}
          {renderField("Litros de agua diarios", "Agua_Dia", "number")}
          {renderField("Bebidas azucaradas", "Bebidas_Azucaradas", "select", [
            "No",
            "A veces",
            "Regularmente",
          ])}
          {renderField("Intolerancias/Alergias", "Intolerancias", "textarea")}
          {renderField("¿Toma suplementos?", "Suplementos", "select", [
            "No",
            "Sí",
            "Ocasionalmente",
          ])}
          {renderField("¿Sabe cocinar?", "Cocina", "select", [
            "Sí",
            "No",
            "Un poco",
          ])}
          {renderField("Antojos frecuentes", "Antojos", "textarea")}
        </>
      )}
    </WizardStep>
  );
}

export default NuevoCliente;
