# 📱 Trainer Pro — PWA para Entrenadores Personales

Una aplicación web progresiva (PWA) completa, mobile-first, para gestionar clientes, valoraciones nutricionales y físicas, check-ins semanales y seguimiento de progreso.

## ✨ Características

- ✅ **PWA Instalable** — Funciona como app nativa en Android/iOS
- ✅ **Entrevista de Anamnesis** — Wizard de 7 pasos con 50+ campos
- ✅ **Cálculos Automáticos** — TMB, GET, calorías, macros (Mifflin-St Jeor)
- ✅ **Check-in Semanal** — 10+ preguntas subjetivas/objetivas por cliente
- ✅ **Seguimiento de Progreso** — Tablas históricas, alertas automáticas
- ✅ **Almacenamiento Google Sheets** — Sin servidor, solo Google Apps Script
- ✅ **PIN de Seguridad** — 4 dígitos, almacenado localmente
- ✅ **Modo Oscuro** — Diseño professional, mobile-first (375-430px)

---

## 🚀 Instalación (5-10 minutos)

### 1. Instalar dependencias

```bash
cd "C:\Users\gladi\OneDrive\Desktop\app entrenador"
npm install
```

### 2. Configurar archivo `.env`

```bash
cp .env.example .env
```

Edita `.env`:

```
VITE_APPS_SCRIPT_URL=https://script.google.com/macros/s/AKfycbw_XXXXX/usercoderun
VITE_SECRET_TOKEN=abc123xyz789abcdefghijklmnopqrst
```

### 3. Crear Google Spreadsheet

1. Ve a [sheets.google.com](https://sheets.google.com)
2. Crea un Spreadsheet nuevo: "Trainer Pro"
3. Crea 5 hojas: `Clientes`, `Valoraciones_Nutricionales`, `Valoraciones_Fisicas`, `Checkins_Semanales`, `Config`
4. En la hoja `Config`:
   - A1: `SECRET_TOKEN`
   - B1: `abc123xyz789abcdefghijklmnopqrst` (tu token)

### 4. Desplegar Google Apps Script

1. En el Spreadsheet: **Extensiones → Apps Script**
2. Elimina el código por defecto
3. Copia TODO el contenido de `Code.gs` (en esta carpeta)
4. Guarda (Ctrl+S)
5. Click **Deploy → New deployment → Web app**
   - Ejecutar como: tu cuenta
   - Acceso: "Anyone"
6. Copia la URL y pégala en `.env` como `VITE_APPS_SCRIPT_URL`

### 5. Iniciar en desarrollo

```bash
npm run dev
```

Abre http://localhost:5173

---

## 📱 PWA - Instalar en Teléfono

### Android (Chrome)

1. Abre la app en http://192.168.1.100:5173 (reemplaza IP)
2. Menú ⋮ → "Instalar aplicación"

### iPhone (Safari)

1. Abre en Safari
2. Compartir → "Agregar a pantalla de inicio"

---

## 🏗️ Estructura del Proyecto

```
src/
├── pages/
│   ├── Dashboard.jsx           # Inicio con métricas
│   ├── Clientes.jsx            # Lista searchable
│   ├── NuevoCliente.jsx        # Wizard 7 pasos (anamnesis)
│   ├── PerfilCliente.jsx       # Detalle + accesos
│   ├── ValoracionNutricional.jsx  # Cálculos macros
│   ├── ValoracionFisica.jsx    # Peso y % grasa
│   ├── CheckinForm.jsx         # 10+ campos subjetivos/objetivos
│   └── Progreso.jsx            # Histórico + alertas
├── components/
│   ├── BottomNav.jsx           # Nav inferior
│   ├── PinLock.jsx             # 4-digit PIN
│   ├── WizardStep.jsx          # Contenedor para pasos
│   └── MetricCard.jsx          # Tarjeta de métrica
├── hooks/
│   └── useGoogleSheets.js      # API wrapper
├── utils/
│   └── calculos.js             # TMB, GET, macros, alertas
├── App.jsx                      # Router principal
└── main.jsx                     # Entrypoint

public/
├── manifest.json               # PWA manifest
└── service-worker.js           # Offline caching
```

---

## 🔑 Seguridad

- **PIN Local:** Almacenado en localStorage (no sincronizado)
- **Token API:** Enviado en cada POST a Google Apps Script
- **Config Sheet:** El token debe coincidir exactamente

---

## 🛠️ Troubleshooting

| Problema          | Solución                                                 |
| ----------------- | -------------------------------------------------------- |
| "Invalid token"   | Verifica que `VITE_SECRET_TOKEN` en `.env` = `Config!B1` |
| CORS error        | Redeploy Apps Script con "Access: Anyone"                |
| Página blanca     | Abre DevTools (F12) Console para ver errores             |
| PIN olvidado      | Console: `localStorage.clear()`                          |
| App no se instala | Asegúrate de usar HTTPS en producción                    |

---

## 📊 Cálculos Automáticos

### TMB (Tasa Metabólica Basal)

**Fórmula Mifflin-St Jeor**

- Hombre: (10 × peso) + (6.25 × altura) - (5 × edad) + 5
- Mujer: (10 × peso) + (6.25 × altura) - (5 × edad) - 161

### GET (Gasto Energético Total)

```
GET = TMB × Factor_Actividad
```

**Factores:**

- Sedentario: 1.2
- Ligero: 1.375
- Moderado: 1.55
- Activo: 1.725
- Muy activo: 1.9

### Calorías Objetivo

- **Ganancia muscular:** GET × 1.12 (±8-16%)
- **Pérdida grasa:** GET × 0.82 (±80-85%)
- **Recomposición:** GET ± 3%

### Macronutrientes

- **Proteína:** 2.2g × peso (kg)
- **Grasas:** 25% de calorías objetivo
- **Carbos:** Resto de calorías

---

## 🚀 Build para Producción

```bash
npm run build
```

Genera carpeta `dist/` lista para desplegar en:

- **Vercel:** `vercel deploy`
- **Netlify:** Arrastra `dist/` a netlify.com
- **Firebase:** `firebase deploy --only hosting`

⚠️ **Importante:** Debe ser HTTPS para que PWA funcione

---

## 📝 API Endpoints (Google Apps Script)

### GET - Leer datos

```
GET ?sheet=Clientes
GET ?sheet=Valoraciones_Nutricionales
GET ?sheet=Checkins_Semanales
```

Retorna JSON array con todas las filas.

### POST - Guardar datos

```json
{
  "action": "saveCliente",
  "token": "abc123xyz789...",
  "Nombre": "Juan Pérez",
  "Fecha_Nacimiento": "1990-01-15",
  ...
}
```

**Acciones:**

- `saveCliente` — Crear cliente (return: {id, success})
- `saveNutricion` — Guardar valoración nutricional
- `saveFisica` — Guardar valoración física
- `saveCheckin` — Guardar check-in semanal

---

## 📧 Contacto & Soporte

Este proyecto fue generado automáticamente.  
Para preguntas, revisa el código o la documentación en el repositorio.

---

**Made with ❤️ for Personal Trainers**
