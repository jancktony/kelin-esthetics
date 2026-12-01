import { redirect } from "next/navigation";
import { esAdmin } from "@/lib/auth";
import { leerContenido } from "@/lib/contenido";
import Editor from "./editor";

export const dynamic = "force-dynamic";

export default async function Panel() {
  if (!(await esAdmin())) redirect("/admin/entrar");
  const contenido = await leerContenido();
  return <Editor inicial={contenido} />;
}
