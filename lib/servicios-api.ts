import "server-only";
import { adminApp } from "@/lib/firebase-admin";

export function errorApi(mensaje: string, status: number) {
  return Response.json({ mensaje }, { status });
}

export async function autorizar(request: Request) {
  const token = request.headers
    .get("Authorization")
    ?.match(/^Bearer ([^\s]+)$/i)?.[1];
  if (!token) return errorApi("Falta el token.", 401);
  try {
    const { getAuth } = await import("firebase-admin/auth");
    const usuario = await getAuth(adminApp).verifyIdToken(token);
    if (usuario.admin !== true) {
      return errorApi("Permiso insuficiente.", 403);
    }
    return null;
  } catch {
    return errorApi("Token invalido o vencido.", 401);
  }
}