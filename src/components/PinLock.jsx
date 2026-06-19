import { useState } from "react";

function PinLock({ onUnlock }) {
  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [step, setStep] = useState("set"); // 'set' o 'enter'
  const [error, setError] = useState("");

  const handleSetPin = () => {
    if (pin.length !== 4 || !/^\d{4}$/.test(pin)) {
      setError("El PIN debe tener exactamente 4 dígitos");
      return;
    }
    setStep("confirm");
    setError("");
  };

  const handleConfirmPin = () => {
    if (confirmPin !== pin) {
      setError("Los PINs no coinciden");
      setConfirmPin("");
      return;
    }
    localStorage.setItem("trainer_pin", pin);
    localStorage.setItem("trainer_unlocked", "true");
    onUnlock();
  };

  const handleEnterPin = () => {
    const savedPin = localStorage.getItem("trainer_pin");
    if (pin === savedPin) {
      localStorage.setItem("trainer_unlocked", "true");
      onUnlock();
    } else {
      setError("PIN incorrecto");
      setPin("");
    }
  };

  const handleReset = () => {
    localStorage.clear();
    setPin("");
    setConfirmPin("");
    setStep("set");
    setError("");
  };

  const storedPin = localStorage.getItem("trainer_pin");
  const mode = storedPin ? "enter" : "set";

  return (
    <div className="fixed inset-0 bg-dark-bg flex items-center justify-center z-50">
      <div className="bg-dark-card p-8 rounded-lg max-w-sm w-full mx-4">
        <h1 className="text-2xl font-bold text-center text-brand-blue mb-2">
          🔐 Trainer Pro
        </h1>
        <p className="text-center text-gray-400 mb-6">
          {mode === "set" ? "Crea tu PIN de acceso" : "Ingresa tu PIN"}
        </p>

        {mode === "set" ? (
          <>
            {step === "set" ? (
              <>
                <input
                  type="password"
                  maxLength="4"
                  placeholder="••••"
                  value={pin}
                  onChange={(e) => {
                    setPin(e.target.value.replace(/\D/g, ""));
                    setError("");
                  }}
                  className="w-full px-4 py-2 mb-4 bg-dark-input border border-dark-input rounded text-center text-2xl tracking-widest text-white"
                />
                {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
                <button
                  onClick={handleSetPin}
                  className="w-full bg-brand-blue hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
                >
                  ✓ Siguiente
                </button>
              </>
            ) : (
              <>
                <p className="text-sm text-gray-400 mb-2">Confirma tu PIN:</p>
                <input
                  type="password"
                  maxLength="4"
                  placeholder="••••"
                  value={confirmPin}
                  onChange={(e) => {
                    setConfirmPin(e.target.value.replace(/\D/g, ""));
                    setError("");
                  }}
                  className="w-full px-4 py-2 mb-4 bg-dark-input border border-dark-input rounded text-center text-2xl tracking-widest text-white"
                />
                {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
                <button
                  onClick={handleConfirmPin}
                  className="w-full bg-brand-green hover:bg-green-600 text-white font-bold py-2 px-4 rounded"
                >
                  ✓ Guardar
                </button>
                <button
                  onClick={() => {
                    setStep("set");
                    setPin("");
                    setConfirmPin("");
                    setError("");
                  }}
                  className="w-full mt-2 bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
                >
                  ← Atrás
                </button>
              </>
            )}
          </>
        ) : (
          <>
            <input
              type="password"
              maxLength="4"
              placeholder="••••"
              value={pin}
              onChange={(e) => {
                setPin(e.target.value.replace(/\D/g, ""));
                setError("");
              }}
              className="w-full px-4 py-2 mb-4 bg-dark-input border border-dark-input rounded text-center text-2xl tracking-widest text-white"
            />
            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
            <button
              onClick={handleEnterPin}
              className="w-full bg-brand-blue hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
            >
              ✓ Desbloquear
            </button>
            <button
              onClick={handleReset}
              className="w-full mt-2 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded text-sm"
            >
              🔄 Restablecer
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default PinLock;
