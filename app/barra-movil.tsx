"use client";
import { useEffect, useState } from "react";
import { enlaceWhatsApp } from "@/lib/negocio";
import { IconoChat } from "./iconos";

// Aparece solo cuando la portada ya salió de la pantalla, para no duplicar el botón principal.
export default function BarraMovil() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero) return;
    const obs = new IntersectionObserver(([e]) => setVisible(!e.isIntersecting), { threshold: 0.05 });
    obs.observe(hero);
    return () => obs.disconnect();
  }, []);
  return (
    <a
      className="barra-movil"
      data-visible={visible}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      href={enlaceWhatsApp()}
      target="_blank"
      rel="noopener noreferrer"
    >
      <IconoChat className="icono" />
      Agenda tu cita por WhatsApp
    </a>
  );
}
