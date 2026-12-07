"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getIdTokenResult, onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/lib/firebaseConfig";

export default function NavbarAuthButton() {
  const [authState, setAuthState] = useState("loading");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setAuthState("guest");
        return;
      }

      try {
        const tokenResult = await getIdTokenResult(user);
        setAuthState(tokenResult.claims.admin ? "admin" : "user");
      } catch {
        setAuthState("user");
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
  };

  if (authState === "loading") {
    return (
      <span className="flex items-center gap-2 text-blue-950 bg-gray-200 rounded-full p-2.5 px-3.5 text-sm opacity-70">
        Verificando...
      </span>
    );
  }

  if (authState === "admin") {
    return (
      <div className="flex items-center gap-2">
        <Link
          href="/dashboard"
          className="flex items-center gap-1.5 text-white bg-blue-900 hover:bg-blue-800 rounded-full px-3.5 py-2 text-sm font-semibold transition"
        >
          Dashboard
        </Link>
        <button
          type="button"
          onClick={() => void handleLogout()}
          className="text-xs sm:text-sm font-semibold text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-full px-3 py-2 transition cursor-pointer"
        >
          Salir
        </button>
      </div>
    );
  }

  if (authState === "user") {
    return (
      <div className="flex items-center gap-2">
        <Link
          href="/proximamente"
          className="flex items-center gap-1.5 text-white bg-orange-600 hover:bg-orange-500 rounded-full px-3.5 py-2 text-sm font-semibold transition"
        >
          Próximamente
        </Link>
        <button
          type="button"
          onClick={() => void handleLogout()}
          className="text-xs sm:text-sm font-semibold text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-full px-3 py-2 transition cursor-pointer"
        >
          Salir
        </button>
      </div>
    );
  }

  return (
    <Link
      href="/login"
      className="flex items-center gap-2 text-blue-950 bg-gray-200 hover:bg-gray-300 rounded-full p-2.5 px-3.5 transition"
    >
      <svg
        className="w-6 h-6 text-blue-950"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2" />
        <path d="M20 12h-13l3 -3m0 6l-3 -3" />
      </svg>
      <span>Login</span>
    </Link>
  );
}