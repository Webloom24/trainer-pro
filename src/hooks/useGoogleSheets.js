const API_URL = import.meta.env.VITE_APPS_SCRIPT_URL;
const SECRET_TOKEN = import.meta.env.VITE_SECRET_TOKEN;

export const useGoogleSheets = () => {
  const getSheet = async (sheetName) => {
    try {
      const response = await fetch(`${API_URL}?sheet=${sheetName}`);
      const data = await response.json();
      return data || [];
    } catch (error) {
      console.error(`Error fetching ${sheetName}:`, error);
      return [];
    }
  };

  const getClientes = async () => {
    return await getSheet("Clientes");
  };

  const getClienteById = async (id) => {
    const clientes = await getClientes();
    return clientes.find((c) => c.ID === id);
  };

  const saveCliente = async (data) => {
    try {
      const payload = {
        ...data,
        action: "saveCliente",
        token: SECRET_TOKEN,
      };
      const response = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      return result;
    } catch (error) {
      console.error("Error saving cliente:", error);
      throw error;
    }
  };

  const saveNutricion = async (data) => {
    try {
      const payload = {
        ...data,
        action: "saveNutricion",
        token: SECRET_TOKEN,
      };
      const response = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      return await response.json();
    } catch (error) {
      console.error("Error saving nutrition:", error);
      throw error;
    }
  };

  const saveFisica = async (data) => {
    try {
      const payload = {
        ...data,
        action: "saveFisica",
        token: SECRET_TOKEN,
      };
      const response = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      return await response.json();
    } catch (error) {
      console.error("Error saving physical:", error);
      throw error;
    }
  };

  const saveCheckin = async (data) => {
    try {
      const payload = {
        ...data,
        action: "saveCheckin",
        token: SECRET_TOKEN,
      };
      const response = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      return await response.json();
    } catch (error) {
      console.error("Error saving checkin:", error);
      throw error;
    }
  };

  return {
    getSheet,
    getClientes,
    getClienteById,
    saveCliente,
    saveNutricion,
    saveFisica,
    saveCheckin,
  };
};
