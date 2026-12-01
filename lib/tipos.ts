export type Servicio = {
  id: string;
  nombre: string;
  resumen: string;
  paraQuien: string;
  frecuencia: string;
  nota: string;
  precio: string | null; // null = "Pregúntalo por WhatsApp"
  visible: boolean;
};

export type Categoria = {
  id: string;
  titulo: string;
  intro: string;
  oscuro: boolean;
  servicios: Servicio[];
};

export type Contenido = {
  version: 1;
  negocio: {
    nombre: string;
    lema: string;
    ciudad: string;
    whatsapp: string; // solo dígitos, con indicativo: 573245321414
    instagram: string; // sin @
    direccion: string | null;
    horario: string | null;
  };
  kelin: { titulo: string; texto: string; foto: string };
  campana: { activa: boolean; titulo: string; texto: string; mensaje: string; hasta: string };
  categorias: Categoria[];
  preguntas: { p: string; r: string }[];
};
