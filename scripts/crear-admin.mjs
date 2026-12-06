import { cert, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

initializeApp({
  credential: cert({
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
  }),
});

const auth = getAuth();

async function crearAdmin(email) {
  const usuario = await auth.getUserByEmail(email);

  await auth.setCustomUserClaims(usuario.uid, {
    ...usuario.customClaims,
    admin: true,
  });

  console.log("Administrador asignado correctamente.");
  console.log("Correo:", usuario.email);
  console.log("UID:", usuario.uid);
}

const email = process.argv[2];

if (!email) {
  console.error("Debes proporcionar un correo electrónico.");
  process.exit(1);
}

try {
  await crearAdmin(email);
} catch (error) {
  console.error("Error al asignar administrador:", error.message);
  process.exitCode = 1;
}