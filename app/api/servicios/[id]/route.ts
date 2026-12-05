export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  void request;
  void context;
  return Response.json(
    { mensaje: "La actualización de servicios se implementará próximamente." },
    { status: 501 },
  );
}