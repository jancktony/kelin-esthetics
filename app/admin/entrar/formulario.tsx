"use client";
import { useActionState } from "react";
import { entrar } from "../acciones";

export default function FormularioEntrar() {
  const [estado, accion, enviando] = useActionState(entrar, null);
  return (
    <form action={accion} className="entrar-form">
      <label htmlFor="contrasena">Contraseña</label>
      <input
        id="contrasena"
        name="contrasena"
        type="password"
        autoComplete="current-password"
        required
        autoFocus
        aria-describedby={estado && !estado.ok ? "error-entrar" : undefined}
      />
      {estado && !estado.ok && (
        <p id="error-entrar" className="aviso aviso-error" role="alert">
          {estado.mensaje}
        </p>
      )}
      <button className="btn btn-primario" disabled={enviando}>
        {enviando ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
