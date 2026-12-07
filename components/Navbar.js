import Image from "next/image";
import Link from "next/link";
import EmergencyModal from "@/components/EmergencyModal";
import NavbarAuthButton from "@/components/NavbarAuthButton";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-40 flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-white/85 px-4 py-3 backdrop-blur sm:px-8">
      <Link href="/" className="flex items-center gap-3">
        <Image
          className="h-11 w-11 object-contain"
          src="/img/mecani logo.png"
          alt="MecaniCerca"
          width={44}
          height={44}
        />

        <div className="flex flex-col leading-tight">
          <span className="text-2xl font-extrabold tracking-tight">
            <span className="text-black">Mecani</span>
            <span className="text-blue-900">Cerca</span>
          </span>
          <span className="text-xs font-semibold text-orange-500 sm:text-sm">
            ¿Problema vial? Solución ideal.
          </span>
        </div>
      </Link>

      <div className="flex flex-wrap items-center gap-2 text-sm sm:gap-3">
        <a
          href="#features"
          className="flex items-center gap-1.5 rounded-full bg-blue-50 px-4 py-2 font-medium text-blue-900 transition hover:bg-blue-100"
        >
          <span className="material-symbols-rounded text-xl">
            format_list_bulleted
          </span>
          Servicios
        </a>

        <EmergencyModal />

        <NavbarAuthButton />
      </div>
    </nav>
  );
}
