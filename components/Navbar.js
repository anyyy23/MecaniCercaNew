import Image from "next/image";
import Link from "next/link";
import EmergencyModal from "@/components/EmergencyModal";
export default function Navbar() {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8 sm:py-4 bg-gray-50">
      <div className="flex items-center">
        <Image
          className="w-12 h-12 ml-5"
          src="/img/mecani logo.png"
          alt="MecaniCerca"
          width={40}
          height={40}
        />

        <div className="flex flex-col">
          <h2 className="text-3xl font-extrabold px-4">
            <span className="text-black">Mecani</span>
            <span className="text-blue-900">Cerca</span>
          </h2>

          <h3 className="flex text-orange-500 font-bold">
            ¿Problema vial? Solución ideal.
          </h3>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-blue-900">
        <span className="flex items-center text-blue-950 bg-gray-200 rounded-full p-3">
          <a href="#features">Servicios</a>

          <svg className="w-6 h-6 text-red-500 mr-2 ml-2" viewBox="0 0 24 24">
            <path
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 6h11M9 12h11M9 18h11M5 6v.01M5 12v.01M5 18v.01"
            />
          </svg>
        </span>

        {/*   <a
          href="#about"
          className="flex items-center text-blue-950 bg-gray-200 rounded-full p-3"
        >
          <span className="material-symbols-rounded">info</span>
          Nosotros
        </a>
        */}
        <EmergencyModal/>

        <Link
          href="/login"
          className="flex items-center text-blue-950 bg-gray-200 rounded-full p-3"
        >
          <span className="material-symbols-rounded">login</span>
          Login
        </Link>
      </div>
    </nav>
  );
}
