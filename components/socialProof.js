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
    <article className="flex w-full min-w-0 flex-col justify-between rounded-xl bg-[#fafaff] p-4 sm:p-5 text-black border border-gray-300 shadow-md">
      <div>
        <div className="flex items-center gap-3">
          <Image
            className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-lg object-cover"
            src={imagen}
            alt={service.nombre}
            width={120}
            height={100}
          />
          <h3 className="min-w-0 break-words text-lg sm:text-xl font-bold leading-snug">
            {service.nombre}
          </h3>
        </div>

        <p className="text-sm font-light text-gray-700 mb-3 mt-4">
          {service.categoria}
        </p>

        <div className="text-sm justify-center items-center">
          <span className="flex bg-gray-50 text-blue-900 p-1.5 rounded-lg border border-e-blue-600">
            Ubicación: {service.ubicacion}
          </span>
        </div>

        <p className="mt-3 mb-2 font-light text-gray-600 p-1">
          Tarifa base: ${service.tarifaBase} MXN
        </p>
      </div>

      <div className="flex gap-1 p-2 md:items-center justify-center mb-2">
        <a
          href={telefonoLimpio ? `tel:${telefonoLimpio}` : undefined}
          title={service.telefono}
          className="group flex bg-gray-50 text-blue-950 border border-blue-900 rounded-lg p-1.5 mr-1 px-2 items-center text-xs sm:text-sm"
        >
          <svg
            className="flex w-7 h-7 text-blue-950 mr-1 ml-1 items-center shrink-0"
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
          <span className="hidden group-hover:inline group-focus-visible:inline font-semibold">
            {service.telefono}
          </span>
        </a>

        <a
          href={
            telefonoLimpio ? `https://wa.me/52${telefonoLimpio}` : undefined
          }
          target="_blank"
          rel="noopener noreferrer"
          className="flex bg-green-100 text-green-900 border border-green-900 rounded-lg items-center p-1.5 mr-1 px-2 text-xs sm:text-sm"
        >
          <svg
            className="flex w-7 h-7 text-green-900 mr-1 ml-1 items-center shrink-0"
            viewBox="0 0 24 24"
          >
            <path
              fill="currentColor"
              d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2c-5.46 0-9.91 4.45-9.91 9.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91c0-2.65-1.03-5.14-2.9-7.01m-7.01 15.24c-1.48 0-2.93-.4-4.2-1.15l-.3-.18l-3.12.82l.83-3.04l-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24c2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23m4.52-6.16c-.25-.12-1.47-.72-1.69-.81c-.23-.08-.39-.12-.56.12c-.17.25-.64.81-.78.97c-.14.17-.29.19-.54.06c-.25-.12-1.05-.39-1.99-1.23c-.74-.66-1.23-1.47-1.38-1.72c-.14-.25-.02-.38.11-.51c.11-.11.25-.29.37-.43s.17-.25.25-.41c.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31c-.22.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74c.59.26 1.05.41 1.41.52c.59.19 1.13.16 1.56.1c.48-.07 1.47-.6 1.67-1.18c.21-.58.21-1.07.14-1.18s-.22-.16-.47-.28"
            />
          </svg>
          WhatsApp
        </a>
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
        <div className="mt-4 mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <SocialProof key={service.id} service={service} />
          ))}
        </div>
      )}
    </section>
  );
}
