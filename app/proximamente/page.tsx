"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/lib/firebaseConfig";

const proximasFunciones = [
  {
    titulo: "Ubicación GPS en tiempo real",
    descripcion:
      "Podrás compartir tu ubicación exacta en el mapa para calcular la distancia real hacia los talleres más cercanos.",
  },
  {
    titulo: "Mensajería directa dentro de la plataforma",
    descripcion:
      "Envía fotos de la falla y chatea directamente con el mecánico o grúa antes de solicitar el traslado.",
  },
  {
    titulo: "Seguimiento del auxilio e historial",
    descripcion:
      "Consulta el estado de tu solicitud en curso y guarda tus talleres de confianza para futuras emergencias.",
  },
];

export default function ProximamentePage() {
  const router = useRouter();
  const [userName, setUserName] = useState("Usuario registrado");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.replace("/login");
        return;
      }
      setUserName(user.displayName || user.email || "Usuario registrado");
    });

    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.replace("/");
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-6 text-gray-900 sm:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white px-5 py-3.5 shadow-sm">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/img/mecani logo.png"
              alt="MecaniCerca"
              width={36}
              height={36}
              className="h-9 w-9 object-contain"
            />
            <span className="text-lg font-extrabold tracking-tight">
              <span className="text-black">Mecani</span>
              <span className="text-blue-900">Cerca</span>
            </span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-medium text-gray-600">
              {userName}
            </span>

            <button
              type="button"
              onClick={() => void handleLogout()}
              className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-800 transition hover:bg-gray-100 cursor-pointer"
            >
              Cerrar sesión
            </button>
          </div>
        </header>

        <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-md sm:p-8 space-y-6">
          <div>
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-900">
              Cuenta de usuario · Próximamente
            </span>
            <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-gray-900">
              Nuevas herramientas en camino para tu cuenta
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Gracias por registrarte en <strong>MecaniCerca</strong>. Actualmente puedes buscar talleres y contactar prestadores directamente desde la página principal; estas funciones estarán disponibles en próximas actualizaciones:
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {proximasFunciones.map((funcion) => (
              <article
                key={funcion.titulo}
                className="rounded-xl border border-blue-100 bg-blue-50/50 p-4 space-y-2"
              >
                <span className="inline-block rounded-full bg-orange-100 px-2.5 py-0.5 text-[11px] font-semibold text-orange-800">
                  En desarrollo
                </span>
                <h2 className="text-base font-bold text-gray-900">
                  {funcion.titulo}
                </h2>
                <p className="text-xs leading-relaxed text-gray-700">
                  {funcion.descripcion}
                </p>
              </article>
            ))}
          </div>

          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-xl bg-blue-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              Volver a la página principal
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}