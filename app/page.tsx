import Image from "next/image";
import { corporales, enlaceWhatsApp, faciales, negocio, preguntas, type Servicio } from "@/lib/negocio";
import BarraMovil from "./barra-movil";
import { IconoChat, IconoFlecha, IconoInstagram, IconoUbicacion } from "./iconos";

function BotonWhatsApp({ mensaje, children, variante = "oscuro" }: { mensaje?: string; children: React.ReactNode; variante?: "oscuro" | "claro" }) {
  return (
    <a className={`boton boton-${variante}`} href={enlaceWhatsApp(mensaje)} target="_blank" rel="noopener noreferrer">
      <IconoChat className="icono" />
      <span>{children}</span>
    </a>
  );
}

function ListaServicios({ servicios }: { servicios: Servicio[] }) {
  return (
    <ul className="servicios" role="list">
      {servicios.map((s) => (
        <li key={s.id} className="servicio" id={s.id}>
          <h3 className="servicio-nombre">{s.nombre}</h3>
          <div className="servicio-cuerpo">
            <p className="servicio-resumen">{s.resumen}</p>
            <dl className="servicio-datos">
              <div>
                <dt>Ideal para</dt>
                <dd>{s.paraQuien}</dd>
              </div>
              <div>
                <dt>Frecuencia</dt>
                <dd>{s.frecuencia}</dd>
              </div>
              <div>
                <dt>Valor</dt>
                <dd>{s.precio ?? "Pregúntalo por WhatsApp"}</dd>
              </div>
            </dl>
            {s.nota && <p className="servicio-nota">{s.nota}</p>}
            <a
              className="enlace-agendar"
              href={enlaceWhatsApp(`¡Hola Kelin! Quiero agendar: ${s.nombre}.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Agendar {s.nombre.toLowerCase()}
              <IconoFlecha className="icono" />
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Inicio() {
  return (
    <>
      <a className="saltar" href="#contenido">Saltar al contenido</a>

      <header className="cabecera">
        <a className="marca" href="#inicio" aria-label="Kelin Esthetics, inicio">
          <Image src="/marca/monograma-kelin-transparente.png" alt="" width={1021} height={815} className="marca-k" priority />
          <span className="marca-nombre">Kelin Esthetics</span>
        </a>
        <nav aria-label="Principal" className="nav">
          <a href="#faciales">Faciales</a>
          <a href="#corporales">Corporales</a>
          <a href="#visitanos">Visítanos</a>
        </nav>
        <a className="boton boton-oscuro boton-chico" href={enlaceWhatsApp()} target="_blank" rel="noopener noreferrer">
          Agendar
        </a>
      </header>

      <main id="contenido">
        <section className="hero" id="inicio">
          <div className="hero-texto">
            <h1>
              Tu piel, <em>en buenas manos.</em>
            </h1>
            <p className="hero-sub">
              Faciales y masajes en {negocio.ciudad}, con la atención personal de Kelin. Te explicamos qué hace cada
              tratamiento y qué no, antes de empezar.
            </p>
            <div className="hero-acciones">
              <BotonWhatsApp>Agenda por WhatsApp</BotonWhatsApp>
              <a className="enlace-suave" href="#faciales">
                Ver tratamientos
              </a>
            </div>
          </div>
          <div className="hero-logo">
            <Image
              src="/marca/logo-kelin-esthetics-transparente.png"
              alt="Logo de Kelin Esthetics"
              width={1022}
              height={941}
              priority
              sizes="(max-width: 760px) 70vw, 40vw"
            />
          </div>
        </section>

        <section className="bloque" id="faciales" aria-labelledby="t-faciales">
          <div className="bloque-intro">
            <h2 id="t-faciales">Faciales</h2>
            <p>Para limpiar, hidratar y calmar. Elegimos productos y pasos según cómo esté tu piel ese día.</p>
          </div>
          <ListaServicios servicios={faciales} />
        </section>

        <section className="bloque bloque-oscuro" id="corporales" aria-labelledby="t-corporales">
          <div className="bloque-intro">
            <h2 id="t-corporales">Corporales</h2>
            <p>Para descansar o para moldear. Tú decides el objetivo; nosotras te decimos qué esperar.</p>
          </div>
          <ListaServicios servicios={corporales} />
        </section>

        <section className="bloque honestidad" aria-labelledby="t-honestidad">
          <h2 id="t-honestidad">Lo que te prometemos, y lo que no</h2>
          <div className="honestidad-columnas">
            <div>
              <h3>Sí</h3>
              <ul role="list">
                <li>Una valoración antes de cualquier tratamiento.</li>
                <li>Productos y pasos elegidos para tu piel, no un protocolo igual para todas.</li>
                <li>Higiene y bioseguridad en cada sesión.</li>
                <li>Decirte cuándo algo es mejor verlo con tu dermatólogo.</li>
              </ul>
            </div>
            <div>
              <h3>No</h3>
              <ul role="list">
                <li>Bajar tallas en una sesión.</li>
                <li>Acabar con la celulitis para siempre.</li>
                <li>Venderte un paquete que no necesitas.</li>
                <li>Hacer procedimientos médicos: eso le toca a un médico.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="bloque" aria-labelledby="t-visita">
          <h2 id="t-visita">Tu primera cita</h2>
          <ol className="pasos">
            <li>
              <h3>Nos escribes</h3>
              <p>Por WhatsApp nos cuentas qué te gustaría mejorar y buscamos un horario.</p>
            </li>
            <li>
              <h3>Te valoramos</h3>
              <p>Miramos tu piel o tu objetivo y te explicamos qué tratamiento te sirve.</p>
            </li>
            <li>
              <h3>Seguimos contigo</h3>
              <p>Te dejamos cuidados para casa y revisamos cómo vas en cada sesión.</p>
            </li>
          </ol>
        </section>

        <section className="bloque preguntas" aria-labelledby="t-preguntas">
          <h2 id="t-preguntas">Preguntas frecuentes</h2>
          <div className="acordeon">
            {preguntas.map((q) => (
              <details key={q.p}>
                <summary>{q.p}</summary>
                <p>{q.r}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="bloque visitanos" id="visitanos" aria-labelledby="t-visitanos">
          <h2 id="t-visitanos">Visítanos</h2>
          <div className="visitanos-grid">
            <dl className="contacto">
              <div>
                <dt><IconoUbicacion className="icono" /> Dirección</dt>
                <dd>{negocio.direccion ?? <span className="pendiente">Por confirmar · {negocio.ciudad}</span>}</dd>
              </div>
              <div>
                <dt>Horario</dt>
                <dd>{negocio.horario ?? <span className="pendiente">Por confirmar</span>}</dd>
              </div>
              <div>
                <dt><IconoChat className="icono" /> WhatsApp</dt>
                <dd>
                  <a href={enlaceWhatsApp()} target="_blank" rel="noopener noreferrer">{negocio.whatsappVisible}</a>
                </dd>
              </div>
              <div>
                <dt><IconoInstagram className="icono" /> Instagram</dt>
                <dd>
                  <a href={`https://www.instagram.com/${negocio.instagram}`} target="_blank" rel="noopener noreferrer">@{negocio.instagram}</a>
                </dd>
              </div>
            </dl>
            <div className="cierre">
              <p className="cierre-frase">¿Lista para consentirte?</p>
              <BotonWhatsApp>Escríbele a Kelin</BotonWhatsApp>
            </div>
          </div>
        </section>
      </main>

      <footer className="pie">
        <Image src="/marca/logo-kelin-esthetics-claro-transparente.png" alt="Kelin Esthetics" width={1022} height={941} className="pie-logo" />
        <p>
          Centro de estética en {negocio.ciudad}. Tratamientos cosméticos no médicos.
        </p>
        <p className="pie-legal">
          Tus datos se usan solo para responder tu solicitud, según la Ley 1581 de 2012. © {new Date().getFullYear()} Kelin Esthetics.
        </p>
      </footer>

      <BarraMovil />
    </>
  );
}
