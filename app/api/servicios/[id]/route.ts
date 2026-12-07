import { adminDb } from "@/lib/firebase-admin";
import { autorizar, errorApi, leerDatos } from "@/lib/servicios-api";

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const rechazo = await autorizar(request);
  if (rechazo) return rechazo;

  const datos = await leerDatos(request);
  if (!datos) return errorApi("Datos inválidos.", 400);

  const { id } = await context.params;

  try {
    const ref = adminDb.collection("servicios").doc(id);
    const doc = await ref.get();
    if (!doc.exists) {
      return errorApi("Servicio no encontrado.", 404);
    }

    await ref.update(datos);
    return Response.json({ ...datos, id }, { status: 200 });
  } catch (error) {
    console.error("Error al actualizar servicio: ", error);
    return errorApi("No se pudo actualizar el servicio.", 500);
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const rechazo = await autorizar(request);
  if (rechazo) return rechazo;

  const { id } = await context.params;

  try {
    const ref = adminDb.collection("servicios").doc(id);
    const doc = await ref.get();
    if (!doc.exists) {
      return errorApi("Servicio no encontrado.", 404);
    }

    await ref.delete();
    return Response.json(
      { mensaje: "Servicio eliminado correctamente.", id },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error al eliminar servicio: ", error);
    return errorApi("No se pudo eliminar el servicio.", 500);
  }
}