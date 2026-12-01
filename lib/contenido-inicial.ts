// Valores iniciales del contenido de la web. El panel /admin los reemplaza al guardar.
// Regla de la casa: nunca inventar datos. Lo que no está confirmado queda en null ("por confirmar").
// Fuente de los servicios: flyer "Nuestros servicios" de Navidad 2026 (docs/campana-navidad-2026/).
import type { Contenido } from "./tipos";

export const contenidoInicial: Contenido = {
  version: 1,
  negocio: {
    nombre: "Kelin Esthetics",
    lema: "Estética facial, corporal y cejas",
    ciudad: "Riohacha, La Guajira",
    whatsapp: "573245321414",
    instagram: "kelin_esthetics",
    direccion: null,
    horario: null,
  },
  kelin: {
    titulo: "Hola, soy Kelin",
    texto:
      "Kelin Esthetics está de regreso, y me encantaría atenderte. Cada cita la hago yo, con calma: te escucho, miro tu piel o tu objetivo y te digo con sinceridad qué te va a servir.",
    foto: "/kelin.webp",
  },
  campana: {
    activa: true,
    titulo: "Agenda abierta de diciembre",
    texto: "Esta Navidad regálate bienestar, belleza y autocuidado.",
    mensaje: "¡Hola Kelin! Quiero agendar una cita en diciembre.",
    hasta: "2027-01-06",
  },
  categorias: [
    {
      id: "faciales",
      titulo: "Faciales",
      intro: "Para limpiar, hidratar y calmar. Elegimos productos y pasos según cómo esté tu piel ese día.",
      oscuro: false,
      servicios: [
        {
          id: "limpieza",
          nombre: "Limpieza facial profunda",
          resumen: "Limpieza, exfoliación, extracción cuidadosa de puntos negros y una mascarilla elegida para tu tipo de piel.",
          paraQuien: "Piel grasa o mixta, poros visibles, puntos negros.",
          frecuencia: "Cada 4 a 6 semanas.",
          nota: "",
          precio: null,
          visible: true,
        },
        {
          id: "hidrafacial",
          nombre: "Hidrafacial",
          resumen:
            "Limpia, exfolia, extrae impurezas por succión e infunde sérums hidratantes. El sol y la brisa de La Guajira resecan la piel; esto le devuelve el agua que pierde.",
          paraQuien: "Piel opaca, deshidratada o con mucho sol.",
          frecuencia: "Una vez al mes como mantenimiento.",
          nota: "",
          precio: null,
          visible: true,
        },
        {
          id: "paleta",
          nombre: "Paleta ultrasónica",
          resumen:
            "Una espátula que vibra con ultrasonido y retira células muertas y suciedad de los poros, sin extracción agresiva. Deja la piel suave y lista para absorber el tratamiento.",
          paraQuien: "Piel sensible o quien busca una limpieza suave de mantenimiento.",
          frecuencia: "Cada 2 a 4 semanas.",
          nota: "",
          precio: null,
          visible: true,
        },
        {
          id: "acne",
          nombre: "Control del acné",
          resumen:
            "Un protocolo por sesiones: limpieza, peeling suave, extracción aséptica y mascarilla calmante, más una rutina sencilla para hacer en casa.",
          paraQuien: "Acné leve a moderado, brotes y marcas recientes.",
          frecuencia: "Varias sesiones, según cómo responda tu piel.",
          nota: "Si tu acné es severo o deja cicatrices, trabajamos de la mano con tu dermatólogo.",
          precio: null,
          visible: true,
        },
      ],
    },
    {
      id: "corporales",
      titulo: "Corporales",
      intro: "Para descansar o para moldear. Tú decides el objetivo; nosotras te decimos qué esperar.",
      oscuro: true,
      servicios: [
        {
          id: "relajante",
          nombre: "Masaje relajante",
          resumen:
            "Movimientos lentos, presión suave a media y aceites para soltar la tensión acumulada. De cuerpo completo o solo espalda y cuello.",
          paraQuien: "Estrés, cansancio, espalda cargada.",
          frecuencia: "Cuando tu cuerpo lo pida.",
          nota: "",
          precio: null,
          visible: true,
        },
        {
          id: "reductor",
          nombre: "Masaje reductor",
          resumen: "Masaje de moldeo firme en abdomen, cintura, piernas y glúteos para afirmar y mejorar el aspecto de la piel.",
          paraQuien: "Quien quiere moldear su figura y acompaña con buenos hábitos.",
          frecuencia: "Por paquete de sesiones, dos o tres por semana.",
          nota: "No prometemos centímetros: el resultado depende también de tu alimentación y tu ejercicio, y te lo decimos claro.",
          precio: null,
          visible: true,
        },
        {
          id: "maderoterapia",
          nombre: "Maderoterapia",
          resumen:
            "Masaje con rodillos y piezas de madera que activa la circulación y ayuda a moldear la figura. Se puede combinar con el masaje reductor.",
          paraQuien: "Celulitis, flacidez leve, piernas cansadas.",
          frecuencia: "Por paquete de sesiones.",
          nota: "",
          precio: null,
          visible: true,
        },
        {
          id: "drenaje",
          nombre: "Drenaje linfático",
          resumen: "Movimientos suaves y rítmicos que ayudan a tu cuerpo a mover el líquido retenido. Sales con sensación de ligereza.",
          paraQuien: "Retención de líquidos, piernas pesadas, hinchazón.",
          frecuencia: "Según tu necesidad.",
          nota: "Si vienes de una cirugía, cuéntanos antes de agendar y trae la indicación de tu médico.",
          precio: null,
          visible: true,
        },
      ],
    },
    {
      id: "cejas-pestanas",
      titulo: "Cejas y pestañas",
      intro: "Detalles que enmarcan tu mirada. Diseño a la medida de tu rostro, sin copiar moldes.",
      oscuro: false,
      servicios: [
        {
          id: "cejas",
          nombre: "Diseño y pigmentación de cejas",
          resumen: "Diseñamos tus cejas según la forma de tu rostro y les damos color y definición con pigmento.",
          paraQuien: "Cejas finas, desparejas o sin forma definida.",
          frecuencia: "Cada 3 a 4 semanas para mantener el diseño.",
          nota: "",
          precio: null,
          visible: true,
        },
        {
          id: "pestanas",
          nombre: "Lifting y extensión de pestañas",
          resumen: "El lifting curva y eleva tus pestañas naturales. Las extensiones suman largo y volumen pelo a pelo.",
          paraQuien: "Quien quiere una mirada abierta sin usar pestañina todos los días.",
          frecuencia: "Lifting cada 6 a 8 semanas; extensiones con retoque cada 2 a 3 semanas.",
          nota: "",
          precio: null,
          visible: true,
        },
        {
          id: "cera",
          nombre: "Depilación con cera",
          resumen: "Retiramos el vello desde la raíz para que la piel quede lisa por más tiempo.",
          paraQuien: "Rostro y cuerpo. Pregúntanos por la zona que te interesa.",
          frecuencia: "Cada 3 a 5 semanas.",
          nota: "",
          precio: null,
          visible: true,
        },
      ],
    },
  ],
  preguntas: [
    { p: "¿Cómo agendo?", r: "Escríbenos por WhatsApp, cuéntanos qué te gustaría hacerte y te respondemos con disponibilidad." },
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
    { p: "¿Me puedo maquillar después de un facial?", r: "Lo ideal es esperar entre 12 y 24 horas y usar protector solar." },
    { p: "¿Atienden embarazadas?", r: "Algunos tratamientos sí, con aval de tu médico. Escríbenos antes y lo revisamos juntas." },
  ],
};
