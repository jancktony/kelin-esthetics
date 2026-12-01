import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { list, put } from "@vercel/blob";
import { contenidoInicial } from "./contenido-inicial";
import type { Contenido } from "./tipos";

// Dónde vive el contenido:
// - En Vercel: Vercel Blob (la variable BLOB_READ_WRITE_TOKEN la pone Vercel al conectar el almacén).
// - En local, sin esa variable: un archivo en .data/ (solo para desarrollo).
const ARCHIVO = "contenido/contenido.json";
const LOCAL = path.join(process.cwd(), ".data", "contenido.json");
const usaBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

export async function leerContenido(): Promise<Contenido> {
  try {
    if (usaBlob()) {
      const { blobs } = await list({ prefix: ARCHIVO, limit: 1 });
      const b = blobs.find((x) => x.pathname === ARCHIVO);
      if (!b) return contenidoInicial;
      const r = await fetch(`${b.url}?v=${new Date(b.uploadedAt).getTime()}`, { cache: "no-store" });
      if (!r.ok) return contenidoInicial;
      return validar(await r.json());
    }
    return validar(JSON.parse(await fs.readFile(LOCAL, "utf8")));
  } catch {
    return contenidoInicial;
  }
}

export async function guardarContenido(c: Contenido) {
  const datos = JSON.stringify(validar(c), null, 2);
  if (usaBlob()) {
    await put(ARCHIVO, datos, {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
      cacheControlMaxAge: 60,
    });
    return;
  }
  await fs.mkdir(path.dirname(LOCAL), { recursive: true });
  await fs.writeFile(LOCAL, datos);
}

const TIPOS_IMAGEN = ["image/jpeg", "image/png", "image/webp"];
export const MAX_IMAGEN = 4 * 1024 * 1024;

export async function subirImagen(archivo: File): Promise<string> {
  if (!TIPOS_IMAGEN.includes(archivo.type)) throw new Error("La foto debe ser JPG, PNG o WebP.");
  if (archivo.size > MAX_IMAGEN) throw new Error("La foto pesa más de 4 MB. Usa una más liviana.");
  const ext = archivo.type.split("/")[1].replace("jpeg", "jpg");
  const nombre = `fotos/${Date.now()}.${ext}`;
  if (usaBlob()) {
    const r = await put(nombre, archivo, { access: "public", addRandomSuffix: true, contentType: archivo.type });
    return r.url;
  }
  const destino = path.join(process.cwd(), "public", "subidas");
  await fs.mkdir(destino, { recursive: true });
  const local = `${Date.now()}.${ext}`;
  await fs.writeFile(path.join(destino, local), Buffer.from(await archivo.arrayBuffer()));
  return `/subidas/${local}`;
}

// ---------- Validación: lo que llega del panel se limpia antes de guardarse ----------
const txt = (v: unknown, max: number, porDefecto = "") =>
  typeof v === "string" ? v.trim().slice(0, max) : porDefecto;
const opcional = (v: unknown, max: number) => {
  const t = txt(v, max);
  return t ? t : null;
};
const slug = (v: unknown, respaldo: string) =>
  (txt(v, 60) || respaldo)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || respaldo;
const fotoValida = (v: unknown) => {
  const t = txt(v, 500);
  return /^\/[\w./-]+$/.test(t) || /^https:\/\/[\w.-]+\.public\.blob\.vercel-storage\.com\//.test(t) ? t : contenidoInicial.kelin.foto;
};

export function validar(d: any): Contenido {
  const i = contenidoInicial;
  const n = d?.negocio ?? {};
  const k = d?.kelin ?? {};
  const c = d?.campana ?? {};
  const cats: any[] = Array.isArray(d?.categorias) ? d.categorias.slice(0, 8) : i.categorias;
  return {
    version: 1,
    negocio: {
      nombre: txt(n.nombre, 80) || i.negocio.nombre,
      lema: txt(n.lema, 120),
      ciudad: txt(n.ciudad, 80) || i.negocio.ciudad,
      whatsapp: txt(n.whatsapp, 20).replace(/\D/g, "") || i.negocio.whatsapp,
      instagram: txt(n.instagram, 40).replace(/^@/, "").replace(/[^\w.]/g, ""),
      direccion: opcional(n.direccion, 200),
      horario: opcional(n.horario, 200),
    },
    kelin: {
      titulo: txt(k.titulo, 80) || i.kelin.titulo,
      texto: txt(k.texto, 800),
      foto: fotoValida(k.foto),
    },
    campana: {
      activa: Boolean(c.activa),
      titulo: txt(c.titulo, 80),
      texto: txt(c.texto, 200),
      mensaje: txt(c.mensaje, 200) || "¡Hola Kelin! Quiero agendar una cita.",
      hasta: /^\d{4}-\d{2}-\d{2}$/.test(txt(c.hasta, 10)) ? txt(c.hasta, 10) : i.campana.hasta,
    },
    categorias: cats.map((cat, ci) => ({
      id: slug(cat?.id ?? cat?.titulo, `categoria-${ci + 1}`),
      titulo: txt(cat?.titulo, 60) || `Categoría ${ci + 1}`,
      intro: txt(cat?.intro, 300),
      oscuro: Boolean(cat?.oscuro),
      servicios: (Array.isArray(cat?.servicios) ? cat.servicios.slice(0, 30) : []).map((s: any, si: number) => ({
        id: slug(s?.id ?? s?.nombre, `servicio-${ci + 1}-${si + 1}`),
        nombre: txt(s?.nombre, 80) || "Servicio sin nombre",
        resumen: txt(s?.resumen, 600),
        paraQuien: txt(s?.paraQuien, 200),
        frecuencia: txt(s?.frecuencia, 200),
        nota: txt(s?.nota, 300),
        precio: opcional(s?.precio, 60),
        visible: s?.visible !== false,
      })),
    })),
    preguntas: (Array.isArray(d?.preguntas) ? d.preguntas.slice(0, 30) : i.preguntas)
      .map((q: any) => ({ p: txt(q?.p, 160), r: txt(q?.r, 800) }))
      .filter((q: { p: string; r: string }) => q.p && q.r),
  };
}
