import Image from "next/image";
import { redirect } from "next/navigation";
import { esAdmin, panelConfigurado } from "@/lib/auth";
import FormularioEntrar from "./formulario";

export const dynamic = "force-dynamic";

export default async function Entrar() {
  if (await esAdmin()) redirect("/admin");
  return (
    <main className="entrar">
      <Image src="/marca/monograma.webp" alt="" width={240} height={192} className="entrar-k" priority />
      <h1>Panel de Kelin Esthetics</h1>
      {panelConfigurado() ? (
        <FormularioEntrar />
      ) : (
        <p className="aviso aviso-error">
          Falta configurar la contraseña del panel. En Vercel, agrega la variable <code>ADMIN_PASSWORD</code> (mínimo 8
          caracteres) y vuelve a publicar.
        </p>
      )}
      <a className="volver" href="/">Volver a la web</a>
    </main>
  );
}
