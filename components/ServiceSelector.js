"use client";
import { useEffect, useState } from "react";
import { categoriasServicio } from "@/app/dashboard/servicios";

export default function ServiceSelector() {
  const [vehicleType, setVehicleType] = useState("auto");
  const [serviceType, setServiceType] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);

  const [services, setServices] = useState([]);
  const [loadingServices, setLoadingServices] = useState(true);
  const [servicesError, setServicesError] = useState("");
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function cargarServicios() {
      try {
        const response = await fetch("/api/servicios", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("No se pudieron cargar los servicios.");
        const data = await response.json();
        if (!controller.signal.aborted) {
          setServices(Array.isArray(data) ? data : []);
        }
      } catch {
        if (!controller.signal.aborted) {
          setServicesError("No se pudieron cargar los talleres disponibles.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoadingServices(false);
        }
      }
    }

    void cargarServicios();
    return () => controller.abort();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const requestData = {
      vehicleType,
      serviceType,
      location,
      timestamp: new Date().toISOString(),
    };

    console.log("Datos listos para enviar al backend:", requestData);

    try {
      setShowResults(true);
    } catch (error) {
      console.error("Error al procesar la búsqueda:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-4xl mx-auto my-8 bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-100">
        <div>
          <span className="text-xs uppercase tracking-wider font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
            Asistencia Vial y Talleres Hub
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mt-2">
            Solicitar Auxilio Inmediato
          </h2>
          <p className="text-sm text-gray-500">
            Respuesta inmediata en tu ubicación con tarifas transparentes.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full self-start sm:self-auto">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          Red activa 24/7
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <button
          type="button"
          onClick={() => setVehicleType("auto")}
          className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium text-sm transition-all border ${vehicleType === "auto"
              ? "bg-blue-50/50 border-blue-600 text-blue-900 shadow-sm"
              : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
            }`}
        >
          Auto / Camioneta
        </button>
        <button
          type="button"
          onClick={() => setVehicleType("moto")}
          className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium text-sm transition-all border ${vehicleType === "moto"
              ? "bg-blue-50/50 border-blue-600 text-blue-900 shadow-sm"
              : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
            }`}
        >
          Motocicleta
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-gray-600">
            Servicio Requerido
          </label>
          <div className="relative">
            <select
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            >
              <option value="">Todas las categorías</option>
              {categoriasServicio.map((categoria) => (
                <option key={categoria} value={categoria}>
                  {categoria}
                </option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
              ▼
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-gray-600">
            Tu Ubicación
          </label>
          <div className="relative">
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Ingresa tu ubicación aquí"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
              📍
            </span>
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#29428f] hover:bg-[#203473] text-white font-semibold py-3.5 px-6 rounded-xl transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2 text-base disabled:opacity-50"
      >
        {loading ? "Buscando auxilio..." : "Buscar auxilio cercano"}
      </button>

      <div className="mt-4 text-center">
        <p className="text-xs text-gray-400">
          Tarifas reguladas y supervisadas sin sobreprecios • Mecánicos verificados
        </p>
      </div>
      {showResults && (
        <div className="mt-6 border-t border-gray-100 pt-6 space-y-3">
          <h3 className="text-base font-bold text-gray-900">
            Talleres y servicios disponibles
          </h3>

          {loadingServices ? (
            <p className="text-sm text-gray-500">Cargando servicios…</p>
          ) : servicesError ? (
            <p className="text-sm text-red-600">{servicesError}</p>
          ) : (
            (() => {
              const filtered = services.filter((item) => {
                const matchesLocation =
                  !location.trim() ||
                  String(item.ubicacion ?? "")
                    .toLowerCase()
                    .includes(location.trim().toLowerCase());
                const matchesService =
                  !serviceType || item.categoria === serviceType;
                return matchesLocation && matchesService;
              });

              const listToShow = filtered.length > 0 ? filtered : services;

              if (listToShow.length === 0) {
                return (
                  <p className="text-sm text-gray-500">
                    Aún no hay servicios registrados. Agrega uno desde el dashboard.
                  </p>
                );
              }

              return (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {listToShow.map((service) => {
                    const cleanPhone = String(service.telefono ?? "").replace(
                      /\D/g,
                      "",
                    );
                    return (
                      <div
                        key={service.id}
                        className="rounded-xl border border-gray-200 bg-gray-50 p-4 flex flex-col justify-between gap-3"
                      >
                        <div>
                          <p className="font-bold text-gray-900">
                            {service.nombre}
                          </p>
                          <p className="text-xs font-medium text-blue-900">
                            {service.categoria} · ${service.tarifaBase} MXN
                          </p>
                          <p className="text-xs text-gray-600 mt-1">
                            {service.ubicacion}
                          </p>
                        </div>

                        {cleanPhone && (
                          <div className="flex gap-2">
                            <a
                              href={`tel:${cleanPhone}`}
                              className="rounded-lg bg-blue-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800"
                            >
                              Llamar
                            </a>
                            <a
                              href={`https://wa.me/52${cleanPhone}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded-lg border border-emerald-600 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                            >
                              WhatsApp
                            </a>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })()
          )}
        </div>
      )}
    </form>
  );
}