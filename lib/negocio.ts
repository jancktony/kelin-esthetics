// Datos del negocio. Lo que no está confirmado queda en null y la web lo muestra como "por confirmar".
// Regla de la casa: nunca inventar datos (precios, horarios, dirección, testimonios).

export const negocio = {
  nombre: "Kelin Esthetics",
  ciudad: "Riohacha, La Guajira",
  whatsapp: "573245321414",
  whatsappVisible: "+57 324 532 1414",
  instagram: "kelin_esthetics",
  direccion: null as string | null, // Por confirmar
  horario: null as string | null, // Por confirmar
};

export function enlaceWhatsApp(mensaje = "¡Hola Kelin! Quiero agendar una cita.") {
  return `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

export type Servicio = {
  id: string;
  nombre: string;
  resumen: string;
  paraQuien: string;
  frecuencia: string;
  nota?: string;
  precio: string | null; // null = por confirmar con Kelin
};

export const faciales: Servicio[] = [
  {
    id: "limpieza",
    nombre: "Limpieza facial profunda",
    resumen:
      "Limpieza, exfoliación, extracción cuidadosa de puntos negros y una mascarilla elegida para tu tipo de piel.",
    paraQuien: "Piel grasa o mixta, poros visibles, puntos negros.",
    frecuencia: "Cada 4 a 6 semanas.",
    precio: null,
  },
  {
    id: "hidratacion",
    nombre: "Hidratación facial",
    resumen:
      "Ácido hialurónico, masaje facial y mascarilla hidratante. El sol y la brisa de La Guajira resecan la piel; esto le devuelve el agua que pierde.",
    paraQuien: "Piel opaca, tirante o con mucho sol.",
    frecuencia: "Cada 2 a 4 semanas.",
    precio: null,
  },
  {
    id: "acne",
    nombre: "Control del acné",
    resumen:
      "Un protocolo por sesiones: peeling suave, extracción aséptica y mascarilla calmante, más una rutina sencilla para hacer en casa.",
    paraQuien: "Acné leve a moderado, brotes y marcas recientes.",
    frecuencia: "Varias sesiones, según cómo responda tu piel.",
    nota: "Si tu acné es severo o deja cicatrices, trabajamos de la mano con tu dermatólogo.",
    precio: null,
  },
];

export const corporales: Servicio[] = [
  {
    id: "relajante",
    nombre: "Masaje relajante",
    resumen:
      "Movimientos lentos, presión suave a media y aceites para soltar la tensión acumulada. De cuerpo completo o solo espalda y cuello.",
    paraQuien: "Estrés, cansancio, espalda cargada.",
    frecuencia: "Cuando tu cuerpo lo pida.",
    precio: null,
  },
  {
    id: "reductor",
    nombre: "Masaje reductor",
    resumen:
      "Masaje de moldeo, maderoterapia y aparatología para abdomen, cintura, piernas y glúteos. Afirma y mejora el aspecto de la piel.",
    paraQuien: "Quien quiere moldear su figura y acompaña con buenos hábitos.",
    frecuencia: "Por paquete de sesiones, dos o tres por semana.",
    nota: "No prometemos centímetros: el resultado depende también de tu alimentación y tu ejercicio, y te lo decimos claro.",
    precio: null,
  },
];

export const preguntas = [
  {
    p: "¿Cómo agendo?",
    r: "Escríbenos por WhatsApp, cuéntanos qué te gustaría hacerte y te respondemos con disponibilidad.",
  },
  {
    p: "¿Cuántas sesiones necesito?",
    r: "Depende de tu piel o de tu objetivo. En la primera cita te valoramos y te proponemos un plan; nunca un paquete por compromiso.",
  },
  {
    p: "¿El masaje reductor me hace bajar de peso?",
    r: "No baja el peso. Ayuda a moldear y a mejorar la piel como complemento de la alimentación y el ejercicio.",
  },
  {
    p: "¿Puedo hacerme una limpieza si tengo acné?",
    r: "Sí, con un protocolo pensado para piel con acné. Si es severo, lo trabajamos junto con tu dermatólogo.",
  },
  {
    p: "¿Me puedo maquillar después de un facial?",
    r: "Lo ideal es esperar entre 12 y 24 horas y usar protector solar.",
  },
  {
    p: "¿Atienden embarazadas?",
    r: "Algunos tratamientos sí, con aval de tu médico. Escríbenos antes y lo revisamos juntas.",
  },
];
