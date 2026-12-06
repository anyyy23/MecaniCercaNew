"use client";

import { useRef } from "react";

export default function EmergencyModal() {
  const emergencyDialog = useRef(null);

  return (
    <>
      <button
        type="button"
        onClick={() => emergencyDialog.current?.showModal()}
        className="flex items-center gap-1.5 text-red-800 bg-red-200 hover:bg-red-300 rounded-full px-3 py-1.5 sm:px-3.5 sm:py-2 font-semibold transition cursor-pointer"
      >
        <span>Emergencia 911</span>
        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-red-800 shrink-0" viewBox="0 0 256 256">
          <path
            fill="currentColor"
            d="m222.37 158.46l-47.11-21.11l-.13-.06a16 16 0 0 0-15.17 1.4a8.12 8.12 0 0 0-.75.56L134.87 160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16 16 0 0 0 1.32-15.06v-.12L97.54 33.64a16 16 0 0 0-16.62-9.52A56.26 56.26 0 0 0 32 80c0 79.4 64.6 144 144 144a56.26 56.26 0 0 0 55.88-48.92a16 16 0 0 0-9.51-16.62ZM176 208A128.14 128.14 0 0 1 48 80a40.2 40.2 0 0 1 34.87-40a.61.61 0 0 0 0 .12l21 47l-20.67 24.74a6.13 6.13 0 0 0-.57.77a16 16 0 0 0-1 15.7c9.06 18.53 27.73 37.06 46.46 46.11a16 16 0 0 0 15.75-1.14a8.44 8.44 0 0 0 .74-.56L168.89 152l47 21.05h.11A40.21 40.21 0 0 1 176 208Z"
          />
        </svg>
      </button>

      <dialog
        ref={emergencyDialog}
        className="m-auto w-full max-w-md rounded-2xl border border-red-200 bg-white p-0 text-gray-900 shadow-2xl backdrop:bg-black/50"
      >
        <div className="flex items-center justify-between border-b border-gray-200 bg-red-50 px-5 py-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-red-700">
              Atención de emergencia vial
            </p>
            <h2 className="text-lg font-bold text-gray-900">
              Línea de Emergencia 911
            </h2>
          </div>
          <button
            type="button"
            onClick={() => emergencyDialog.current?.close()}
            className="rounded-lg p-1.5 text-gray-600 hover:bg-red-100 cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="space-y-4 p-5 text-sm">
          <p className="text-gray-700">
            Si hay accidente, riesgo vial o personas lesionadas, comunícate de inmediato al <strong>911</strong>. Al llamar, ten listos estos datos:
          </p>

          <ul className="list-disc space-y-1.5 pl-5 text-gray-800">
            <li>Ubicación exacta, carretera o referencia cercana.</li>
            <li>Tipo de incidente y si obstruye el paso vehicular.</li>
            <li>Si hay personas heridas o situación de peligro.</li>
          </ul>

          <div className="flex flex-col gap-2 pt-2 sm:flex-row">
            <a
              href="tel:911"
              className="flex flex-1 items-center justify-center rounded-xl bg-red-600 px-4 py-2.5 font-semibold text-white transition hover:bg-red-700"
            >
              Llamar al 911
            </a>

            <a
              href="#features"
              onClick={() => emergencyDialog.current?.close()}
              className="flex flex-1 items-center justify-center rounded-xl border border-gray-300 bg-gray-50 px-4 py-2.5 font-semibold text-gray-800 transition hover:bg-gray-100"
            >
              Ver servicios viales
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}