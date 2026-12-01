// Utilidades que se usan tanto en el servidor como en el navegador.

export function enlaceWhatsApp(numero: string, mensaje = "¡Hola Kelin! Quiero agendar una cita.") {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
}

// 573245321414 -> +57 324 532 1414
export function telefonoVisible(numero: string) {
  const m = numero.match(/^57(\d{3})(\d{3})(\d{4})$/);
  return m ? `+57 ${m[1]} ${m[2]} ${m[3]}` : `+${numero}`;
}

// La campaña se ve si está activa y no ha pasado su fecha final (hora de Colombia).
export function campanaVisible(c: { activa: boolean; hasta: string; titulo: string }, hoy = new Date()) {
  return c.activa && Boolean(c.titulo) && hoy <= new Date(`${c.hasta}T23:59:59-05:00`);
}
