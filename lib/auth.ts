import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

// Acceso al panel: una sola contraseña, guardada en la variable ADMIN_PASSWORD de Vercel.
// La sesión es una cookie firmada con esa contraseña; si la contraseña cambia, todas las sesiones caducan.
const COOKIE = "kelin_admin";
const DURACION_S = 60 * 60 * 24 * 14; // 14 días

const clave = () => process.env.ADMIN_PASSWORD ?? "";
export const panelConfigurado = () => clave().length >= 8;

function firmar(valor: string) {
  return createHmac("sha256", clave()).update(valor).digest("hex");
}

function iguales(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function contrasenaCorrecta(intento: string) {
  if (!panelConfigurado()) return false;
  return iguales(firmar(`pw:${intento}`), firmar(`pw:${clave()}`));
}

export async function abrirSesion() {
  const vence = Date.now() + DURACION_S * 1000;
  const valor = `${vence}.${firmar(`sesion:${vence}`)}`;
  (await cookies()).set(COOKIE, valor, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: DURACION_S,
  });
}

export async function cerrarSesion() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}

export async function esAdmin() {
  if (!panelConfigurado()) return false;
  const valor = (await cookies()).get(COOKIE)?.value ?? "";
  const [vence, firma] = valor.split(".");
  if (!vence || !firma || Number(vence) < Date.now()) return false;
  return iguales(firma, firmar(`sesion:${vence}`));
}
