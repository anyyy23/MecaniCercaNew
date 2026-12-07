import { adminDb } from "@/lib/firebase-admin";
import { autorizar, errorApi, leerDatos } from "@/lib/servicios-api";

export async function POST(request: Request) {
  const rechazo = await autorizar(request);
  if (rechazo) return rechazo;

  const datos = await leerDatos(request);
  if (!datos) return errorApi("Datos invalidos.", 400);

  try {
    const documento = await adminDb.collection("servicios").add(datos);
    return Response.json({ ...datos, id: documento.id }, { status: 201 });
  } catch (error) {
    console.error("Error al crear servicio: ", error);
    return errorApi("No se pudo crear el servicio.", 500);
  }
}

export async function GET() {
  try {
    const snapshot = await adminDb.collection("servicios").get();
    const servicios = snapshot.docs.map((documento) => ({
      ...documento.data(),
      id: documento.id,
    }));
    return Response.json(servicios, {
      status: 200,
    });
  } catch (error) {
    console.error("Error al consultar servicios: ", error);
    return Response.json(
      { mensaje: "No se pudieron obtener los servicios." },
      { status: 500 },
    );
  }
}