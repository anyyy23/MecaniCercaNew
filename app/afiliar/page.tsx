import Image from "next/image";
import Link from "next/link";

const requisitosPrestador = [
  "Nombre del taller o prestador de servicio",
  "Categoría del servicio (Mecánica general, Grúa y remolque, Llantera / Talachera, Eléctrico y batería, Frenos y suspensión, Cerrajería automotriz, Auxilio en carretera u Otros)",
  "Ubicación o zona de cobertura (colonia, avenida o referencia)",
  "Teléfono de contacto (para llamadas y WhatsApp)",
  "Tarifa base aproximada en MXN",
];

export default function AfiliarPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 text-gray-900 sm:px-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white px-5 py-4 shadow-sm">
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

          <Link
            href="/"
            className="rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-gray-800 transition hover:bg-gray-100"
          >
            Volver al inicio
          </Link>
        </header>

        <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-md sm:p-8 space-y-6">
          <div>
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-900">
              Afiliación de prestadores
            </span>
            <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-gray-900">
              Registra tu negocio en MecaniCerca
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Envía los datos de tu taller o servicio por correo electrónico a{" "}
              <strong className="font-semibold text-blue-900">
                usuario-admin@admin.com
              </strong>{" "}
              para que nuestro equipo de administración valide y publique tu perfil en el catálogo.
            </p>
          </div>

          <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-blue-950">
              Datos que debes incluir en tu correo
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-gray-800">
              {requisitosPrestador.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="mailto:usuario-admin@admin.com?subject=Solicitud%20de%20afiliacion%20-%20MecaniCerca"
              className="inline-flex items-center justify-center rounded-xl bg-blue-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              Enviar correo a usuario-admin@admin.com
            </a>

            
          </div>
        </section>
      </div>
    </main>
  );
}