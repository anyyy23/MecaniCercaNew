"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

const IMAGENES_POR_CATEGORIA = {
  "Mecánica general": "/img/mecanica1.webp",
  "Grúa y remolque": "/img/mecanica2.jpg",
  "Llantera / Talachera": "/img/mecanica3.jpg",
  "Eléctrico y batería": "/img/mecanico1.jpg",
  "Frenos y suspensión": "/img/mecanico2.jpg",
  "Cerrajería automotriz": "/img/mecanico3.jpg",
  "Auxilio en carretera": "/img/tools.png",
  Otros: "/img/tools.png",
};

function obtenerImagenPorCategoria(categoria) {
  return IMAGENES_POR_CATEGORIA[categoria] ?? "/img/tools.png";
}

function SocialProof({ service }) {
  const imagen = obtenerImagenPorCategoria(service.categoria);
  const telefonoLimpio = String(service.telefono ?? "").replace(/\D/g, "");

  return (
    <article className="flex w-full min-w-0 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 text-slate-900 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl">
      {/* Parte superior: Imagen, categoría en badge y título */}
      <div>
        <div className="flex items-start gap-4">
          <Image
            className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 rounded-xl object-cover ring-2 ring-slate-100"
            src={imagen}
            alt={service.nombre}
            width={120}
            height={100}
          />
          <div className="min-w-0 flex-1">
            <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
              {service.categoria}
            </span>
            <h3 className="mt-1.5 min-w-0 break-words text-lg sm:text-xl font-bold leading-snug text-slate-900">
              {service.nombre}
            </h3>
          </div>
        </div>

        {/* Ubicación limpia con ícono */}
        <div className="mt-5 flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-sm text-slate-600">
          <svg
            className="h-4 w-4 shrink-0 text-blue-600 mt-0.5"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7m0 9.5a2.5 2.5 0 0 1 0-5a2.5 2.5 0 0 1 0 5" />
          </svg>
          <span className="leading-tight">{service.ubicacion}</span>
        </div>
      </div>

      {/* Parte inferior: Tarifa destacada y botones 50/50 */}
      <div className="mt-5 border-t border-slate-100 pt-4">
        <div className="mb-4 flex items-baseline justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Tarifa base
          </span>
          <div className="text-right">
            <span className="text-2xl font-extrabold text-slate-900">
              ${service.tarifaBase}
            </span>
            <span className="ml-1 text-xs font-semibold text-slate-500">
              MXN
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={telefonoLimpio ? `tel:${telefonoLimpio}` : undefined}
            title={service.telefono}
            className="group flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs sm:text-sm font-semibold text-blue-950 transition hover:border-blue-600 hover:bg-blue-50 hover:text-blue-700"
          >
            <svg
              className="h-5 w-5 shrink-0 text-blue-900 group-hover:text-blue-700"
              viewBox="0 0 24 24"
            >
              <path
                fill="currentColor"
                d="M19.95 21q-3.125 0-6.175-1.362t-5.55-3.863t-3.862-5.55T3 4.05q0-.45.3-.75t.75-.3H8.1q.35 0 .625.238t.325.562l.65 3.5q.05.4-.025.675T9.4 8.45L6.975 10.9q.5.925 1.187 1.787t1.513 1.663q.775.775 1.625 1.438T13.1 17l2.35-2.35q.225-.225.588-.337t.712-.063l3.45.7q.35.1.575.363T21 15.9v4.05q0 .45-.3.75t-.75.3"
              />
            </svg>
            <span className="group-hover:hidden group-focus-visible:hidden">
              Llamar
            </span>
            <span className="hidden group-hover:inline group-focus-visible:inline truncate">
              {service.telefono}
            </span>
          </a>

          <a
            href={
              telefonoLimpio ? `https://wa.me/52${telefonoLimpio}` : undefined
            }
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
          >
            <svg className="h-5 w-5 shrink-0 text-white" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2c-5.46 0-9.91 4.45-9.91 9.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91c0-2.65-1.03-5.14-2.9-7.01m-7.01 15.24c-1.48 0-2.93-.4-4.2-1.15l-.3-.18l-3.12.82l.83-3.04l-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24c2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23m4.52-6.16c-.25-.12-1.47-.72-1.69-.81c-.23-.08-.39-.12-.56.12c-.17.25-.64.81-.78.97c-.14.17-.29.19-.54.06c-.25-.12-1.05-.39-1.99-1.23c-.74-.66-1.23-1.47-1.38-1.72c-.14-.25-.02-.38.11-.51c.11-.11.25-.29.37-.43s.17-.25.25-.41c.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31c-.22.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74c.59.26 1.05.41 1.41.52c.59.19 1.13.16 1.56.1c.48-.07 1.47-.6 1.67-1.18c.21-.58.21-1.07.14-1.18s-.22-.16-.47-.28"
              />
            </svg>
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}

export default function SocialProofList() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function cargarServicios() {
      try {
        const response = await fetch("/api/servicios", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok)
          throw new Error("No se pudieron cargar los servicios.");
        const data = await response.json();
        if (!controller.signal.aborted) {
          setServices(Array.isArray(data) ? data : []);
        }
      } catch {
        if (!controller.signal.aborted) {
          setErrorMsg("No se pudieron cargar los servicios registrados.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void cargarServicios();
    return () => controller.abort();
  }, []);

  return (
    <section id="features" className="px-4 sm:px-8 py-4">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
        Servicios
      </h2>

      {loading ? (
        <p className="mt-4 mb-10 text-sm text-gray-500">Cargando servicios…</p>
      ) : errorMsg ? (
        <p className="mt-4 mb-10 text-sm text-red-600">{errorMsg}</p>
      ) : services.length === 0 ? (
        <p className="mt-4 mb-10 text-sm text-gray-500">
          Aún no hay servicios registrados en la base de datos.
        </p>
      ) : (
        <div className="mt-6 mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <SocialProof key={service.id} service={service} />
          ))}
        </div>
      )}
    </section>
  );
}
