export const calcularTMB = (pesoKg, alturaCm, edad, sexo) => {
  if (sexo === "Masculino") {
    return 10 * pesoKg + 6.25 * alturaCm - 5 * edad + 5;
  } else {
    return 10 * pesoKg + 6.25 * alturaCm - 5 * edad - 161;
  }
};

export const calcularGET = (tmb, factor) => {
  return tmb * factor;
};

export const caloriasObjetivo = (get, meta) => {
  let target = get;
  let min = get;
  let max = get;

  if (meta === "ganancia muscular") {
    target = Math.round(get * 1.12);
    min = Math.round(get * 1.08);
    max = Math.round(get * 1.16);
  } else if (meta === "pérdida grasa") {
    target = Math.round(get * 0.82);
    min = Math.round(get * 0.8);
    max = Math.round(get * 0.85);
  } else if (meta === "recomposición") {
    target = get;
    min = Math.round(get * 0.97);
    max = Math.round(get * 1.03);
  }

  return { target, min, max };
};

export const calcularMacros = (pesoKg, caloriasObjetivo) => {
  const proteina = pesoKg * 2.2;
  const proteinaMin = Math.round(proteina * 0.9);
  const proteinaMax = Math.round(proteina * 1.1);

  const grasas = (caloriasObjetivo * 0.25) / 9;
  const grasasMin = Math.round(grasas * 0.8);
  const grasasMax = Math.round(grasas * 1.2);

  const carbohidratos = (caloriasObjetivo - proteina * 4 - grasas * 9) / 4;
  const carbosMin = Math.round(carbohidratos * 0.8);
  const carbosMax = Math.round(carbohidratos * 1.2);

  return {
    proteina: {
      valor: Math.round(proteina),
      min: proteinaMin,
      max: proteinaMax,
    },
    grasas: { valor: Math.round(grasas), min: grasasMin, max: grasasMax },
    carbohidratos: {
      valor: Math.round(carbohidratos),
      min: carbosMin,
      max: carbosMax,
    },
  };
};

export const chequeoAlertas = (pesoSeries, adherenciaSeries) => {
  const alertas = [];

  if (!pesoSeries || pesoSeries.length < 2) {
    return alertas;
  }

  const pesos = pesoSeries.map(Number).filter((p) => !isNaN(p));
  if (pesos.length < 2) return alertas;

  const cambio = pesos[pesos.length - 1] - pesos[0];
  const adherencias = adherenciaSeries.map(Number).filter((a) => !isNaN(a));
  const adherenciaPromedio =
    adherencias.length > 0
      ? adherencias.reduce((a, b) => a + b) / adherencias.length
      : 0;

  if (cambio > 2) {
    alertas.push({
      tipo: "danger",
      mensaje: "🔴 Aumento de peso: +" + cambio.toFixed(1) + " kg",
    });
  }

  if (adherenciaPromedio < 50) {
    alertas.push({
      tipo: "danger",
      mensaje: "🔴 Adherencia baja: " + adherenciaPromedio.toFixed(0) + "%",
    });
  } else if (adherenciaPromedio < 70) {
    alertas.push({
      tipo: "warning",
      mensaje: "🟡 Adherencia media: " + adherenciaPromedio.toFixed(0) + "%",
    });
  }

  return alertas;
};
