"use client";

import { auth } from "@/lib/firebaseConfig";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  async function handleLogout() {
    try {
      await signOut(auth);
      router.replace("/login");
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6">
      <h1 className="text-3xl font-bold text-black">
        ¡Bienvenid@ a MecaniCerca!
      </h1>

      <button
        type="button"
        onClick={() => void handleLogout()}
        className="flex items-center gap-2 rounded-lg bg-blue-900 px-4 py-2.5 font-semibold text-white transition hover:bg-blue-800 cursor-pointer"
      >
        <span className="material-symbols-outlined">logout</span>
        Cerrar sesión
      </button>
    </main>
  );
}
