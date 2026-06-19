function doGet(e) {
  const sheetName = e.parameter.sheet || "Clientes";
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(sheetName);

  if (!sheet) {
    return ContentService.createTextOutput(
      JSON.stringify({ error: "Sheet not found" }),
    ).setMimeType(ContentService.MimeType.JSON);
  }

  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const rows = data.slice(1);

  const result = rows
    .filter((row) => row.some((cell) => cell))
    .map((row) => {
      const obj = {};
      headers.forEach((header, i) => {
        obj[header] = row[i] || "";
      });
      return obj;
    });

  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

function doPost(e) {
  const payload = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const configSheet = ss.getSheetByName("Config");
  const storedToken = configSheet.getRange("B1").getValue();

  if (payload.token !== storedToken) {
    return ContentService.createTextOutput(
      JSON.stringify({ error: "Invalid token" }),
    ).setMimeType(ContentService.MimeType.JSON);
  }

  const action = payload.action;

  try {
    if (action === "saveCliente") {
      const clienteSheet = ss.getSheetByName("Clientes");
      const id = "C" + Utilities.getUuid().slice(0, 8).toUpperCase();
      appendToSheet(clienteSheet, {
        ID: id,
        Nombre: payload.Nombre,
        Fecha_Nacimiento: payload.Fecha_Nacimiento,
        Sexo: payload.Sexo,
        Telefono: payload.Telefono,
        Email: payload.Email,
        Objetivo: payload.Objetivo,
        Evento_Fecha: payload.Evento_Fecha,
        Compromiso: payload.Compromiso,
        Diagnostico: payload.Diagnostico,
        Medicamentos: payload.Medicamentos,
        Cirugias: payload.Cirugias,
        Antecedentes: Array.isArray(payload.Antecedentes)
          ? payload.Antecedentes.join(", ")
          : payload.Antecedentes,
        Fuma: payload.Fuma,
        Alcohol: payload.Alcohol,
        Ciclo_Menstrual: payload.Ciclo_Menstrual,
        Lesion_Activa: payload.Lesion_Activa,
        Lesion_Desc: payload.Lesion_Desc,
        Lesiones_Previas: payload.Lesiones_Previas,
        Dolor_Reposo: payload.Dolor_Reposo,
        Autorizacion_Medica: payload.Autorizacion_Medica,
        Entreno_Pesas: payload.Entreno_Pesas,
        Experiencia: payload.Experiencia,
        Razon_Pausa: payload.Razon_Pausa,
        Deportes: payload.Deportes,
        Confort_Tecnica: payload.Confort_Tecnica,
        Ejercicios_Gustan: payload.Ejercicios_Gustan,
        Ejercicios_Rechazo: payload.Ejercicios_Rechazo,
        Tipo_Trabajo: payload.Tipo_Trabajo,
        Horas_Sueno: payload.Horas_Sueno,
        Calidad_Sueno: payload.Calidad_Sueno,
        Nivel_Estres: payload.Nivel_Estres,
        Hijos: payload.Hijos,
        Compromisos: payload.Compromisos,
        Dias_Disponibles: Array.isArray(payload.Dias_Disponibles)
          ? payload.Dias_Disponibles.join(", ")
          : payload.Dias_Disponibles,
        Horario: payload.Horario,
        Espacio_Entrenamiento: payload.Espacio_Entrenamiento,
        Comunicacion: payload.Comunicacion,
        Viajes: payload.Viajes,
        Comidas_Dia: payload.Comidas_Dia,
        Desayuno: payload.Desayuno,
        Come_Fuera: payload.Come_Fuera,
        Agua_Dia: payload.Agua_Dia,
        Bebidas_Azucaradas: payload.Bebidas_Azucaradas,
        Intolerancias: payload.Intolerancias,
        Suplementos: payload.Suplementos,
        Cocina: payload.Cocina,
        Antojos: payload.Antojos,
        Estado: payload.Estado || "Activo",
        Fecha_Registro: new Date().toISOString(),
      });
      return ContentService.createTextOutput(
        JSON.stringify({ id: id, success: true }),
      ).setMimeType(ContentService.MimeType.JSON);
    }

    if (action === "saveNutricion") {
      const sheet = ss.getSheetByName("Valoraciones_Nutricionales");
      appendToSheet(sheet, {
        Cliente_ID: payload.Cliente_ID,
        Peso: payload.Peso,
        Altura: payload.Altura,
        Edad: payload.Edad,
        Sexo: payload.Sexo,
        Factor_Actividad: payload.Factor_Actividad,
        Meta: payload.Meta,
        TMB: payload.TMB,
        GET: payload.GET,
        Calorias_Objetivo: payload.Calorias_Objetivo,
        Proteina_g: payload.Proteina_g,
        Grasas_g: payload.Grasas_g,
        Carbos_g: payload.Carbos_g,
        Fecha: new Date().toISOString(),
      });
      return ContentService.createTextOutput(
        JSON.stringify({ success: true }),
      ).setMimeType(ContentService.MimeType.JSON);
    }

    if (action === "saveFisica") {
      const sheet = ss.getSheetByName("Valoraciones_Fisicas");
      appendToSheet(sheet, {
        Cliente_ID: payload.Cliente_ID,
        Peso: payload.Peso,
        Porcentaje_Grasa: payload.Porcentaje_Grasa,
        Fecha: new Date().toISOString(),
      });
      return ContentService.createTextOutput(
        JSON.stringify({ success: true }),
      ).setMimeType(ContentService.MimeType.JSON);
    }

    if (action === "saveCheckin") {
      const sheet = ss.getSheetByName("Checkins_Semanales");
      appendToSheet(sheet, {
        Cliente_ID: payload.Cliente_ID,
        Fecha: payload.Fecha,
        Peso_Ayunas: payload.Peso_Ayunas,
        Adherencia_Nutricional: payload.Adherencia_Nutricional,
        Sesiones_Completadas: payload.Sesiones_Completadas,
        Sesiones_Planeadas: payload.Sesiones_Planeadas,
        Nivel_Energia: payload.Nivel_Energia,
        Calidad_Sueno: payload.Calidad_Sueno,
        Horas_Sueno: payload.Horas_Sueno,
        Nivel_Estres: payload.Nivel_Estres,
        Apetito_Hambre: payload.Apetito_Hambre,
        Motivacion: payload.Motivacion,
        Dolores_Molestias: payload.Dolores_Molestias,
        Observaciones: payload.Observaciones,
        Timestamp: new Date().toISOString(),
      });
      return ContentService.createTextOutput(
        JSON.stringify({ success: true }),
      ).setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService.createTextOutput(
      JSON.stringify({ error: "Unknown action" }),
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ error: error.message }),
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function appendToSheet(sheet, data) {
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];

  if (headers.length === 0 || headers.every((h) => h === "")) {
    const dataKeys = Object.keys(data);
    sheet.getRange(1, 1, 1, dataKeys.length).setValues([dataKeys]);
    const dataValues = dataKeys.map((key) => data[key]);
    sheet.getRange(2, 1, 1, dataKeys.length).setValues([dataValues]);
  } else {
    const row = headers.map((header) => data[header] || "");
    sheet.appendRow(row);
  }
}
