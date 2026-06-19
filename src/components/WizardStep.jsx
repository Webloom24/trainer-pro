import { useState } from "react";

function WizardStep({
  title,
  step,
  total,
  children,
  onNext,
  onBack,
  nextDisabled,
}) {
  return (
    <div className="min-h-screen bg-dark-bg p-4 pb-32">
      <div className="max-w-md mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white">{title}</h2>
          <span className="text-sm text-gray-400">
            Paso {step}/{total}
          </span>
        </div>

        <div className="w-full bg-dark-input rounded-full h-2 mb-6">
          <div
            className="bg-brand-blue h-2 rounded-full transition-all"
            style={{ width: `${(step / total) * 100}%` }}
          />
        </div>

        <div className="space-y-4 mb-6">{children}</div>

        <div className="flex gap-2 fixed bottom-20 left-4 right-4 max-w-md mx-auto">
          {step > 1 && (
            <button
              onClick={onBack}
              className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-4 rounded"
            >
              ← Atrás
            </button>
          )}
          <button
            onClick={onNext}
            disabled={nextDisabled}
            className={`flex-1 font-bold py-3 px-4 rounded transition ${
              nextDisabled
                ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                : "bg-brand-blue hover:bg-blue-600 text-white"
            }`}
          >
            {step === total ? "✓ Guardar cliente" : "Siguiente →"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default WizardStep;
