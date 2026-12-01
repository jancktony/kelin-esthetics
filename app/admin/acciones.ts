"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { abrirSesion, cerrarSesion, contrasenaCorrecta, esAdmin, panelConfigurado } from "@/lib/auth";
import { guardarContenido, subirImagen } from "@/lib/contenido";
import type { Contenido } from "@/lib/tipos";

export type Resultado = { ok: true; mensaje: string; url?: string } | { ok: false; mensaje: string };

export async function entrar(_: Resultado | null, form: FormData): Promise<Resultado> {
  if (!panelConfigurado()) return { ok: false, mensaje: "El panel aún no tiene contraseña configurada en Vercel." };
  const intento = String(form.get("contrasena") ?? "");
  if (!contrasenaCorrecta(intento)) {
    await new Promise((r) => setTimeout(r, 800)); // frena los intentos a ciegas
    return { ok: false, mensaje: "Contraseña incorrecta." };
  }
  await abrirSesion();
  redirect("/admin");
}

export async function salir() {
  await cerrarSesion();
  redirect("/admin/entrar");
}

export async function guardar(contenido: Contenido): Promise<Resultado> {
  if (!(await esAdmin())) return { ok: false, mensaje: "Tu sesión venció. Vuelve a entrar." };
  try {
    await guardarContenido(contenido);
    revalidatePath("/");
    return { ok: true, mensaje: "Cambios publicados. La web ya los muestra." };
  } catch (e) {
    console.error(e);
    return { ok: false, mensaje: "No se pudo guardar. Intenta de nuevo en un momento." };
  }
}

export async function subirFoto(form: FormData): Promise<Resultado> {
  if (!(await esAdmin())) return { ok: false, mensaje: "Tu sesión venció. Vuelve a entrar." };
  const archivo = form.get("foto");
  if (!(archivo instanceof File) || archivo.size === 0) return { ok: false, mensaje: "Elige una foto." };
  try {
    const url = await subirImagen(archivo);
    return { ok: true, mensaje: "Foto subida. Recuerda guardar los cambios.", url };
  } catch (e) {
    return { ok: false, mensaje: e instanceof Error ? e.message : "No se pudo subir la foto." };
  }
}
