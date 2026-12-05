import { auth } from "@/lib/firebaseConfig";
import { getIdToken } from "firebase/auth";

export const categoriasServicio = [
  "Mecánica general",
  "Grúa y remolque",
  "Llantera / Talachera",
  "Eléctrico y batería",
  "Frenos y suspensión",
  "Cerrajería automotriz",
  "Auxilio en carretera",
  "Otros",
];

export type DatosNuevoServicio = {
  nombre: string;
  categoria: string;
  ubicacion: string;
  telefono: string;
  tarifaBase: number;
};

export type Servicio = DatosNuevoServicio & {
  id: string;
};

async function obtenerAutorizacionHeaders(): Promise<HeadersInit> {
  const usuario = auth.currentUser;
  if (!usuario) throw new Error("Inicia sesión nuevamente.");

  const token = await getIdToken(usuario, true);
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

async function enviarServicio(
  url: string,
  metodo: "POST" | "PUT",
  datos: DatosNuevoServicio,
): Promise<void> {
  const headers = await obtenerAutorizacionHeaders();
  const response = await fetch(url, {
    method: metodo,
    headers,
    body: JSON.stringify(datos),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(
      typeof error?.mensaje === "string"
        ? error.mensaje
        : "No se pudo guardar el servicio.",
    );
  }
}

export async function crearServicio(datos: DatosNuevoServicio): Promise<void> {
  await enviarServicio("/api/servicios", "POST", datos);
}

export async function actualizarServicio(
  id: string,
  datos: DatosNuevoServicio,
): Promise<void> {
  await enviarServicio(`/api/servicios/${id}`, "PUT", datos);
}

export async function eliminarServicio(id: string): Promise<void> {
  const headers = await obtenerAutorizacionHeaders();
  const response = await fetch(`/api/servicios/${id}`, {
    method: "DELETE",
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(
      typeof error?.mensaje === "string"
        ? error.mensaje
        : "No se pudo eliminar el servicio.",
    );
  }
}