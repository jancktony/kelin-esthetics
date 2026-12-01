import Image from "next/image";
import { leerContenido } from "@/lib/contenido";
import type { Servicio } from "@/lib/tipos";
import { campanaVisible, enlaceWhatsApp, telefonoVisible } from "@/lib/util";
import BarraMovil from "./barra-movil";
import { IconoChat, IconoFlecha, IconoInstagram, IconoUbicacion } from "./iconos";

// La página se regenera al guardar en el panel y, además, cada hora (para que la campaña se apague sola).
export const revalidate = 3600;

function BotonWhatsApp({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="boton boton-oscuro" href={href} target="_blank" rel="noopener noreferrer">
      <IconoChat className="icono" />
      <span>{children}</span>
    </a>
  );
}

function ListaServicios({ servicios, whatsapp }: { servicios: Servicio[]; whatsapp: string }) {
  return (
    <ul className="servicios" role="list">
      {servicios.map((s) => (
        <li key={s.id} className="servicio" id={s.id}>
          <h3 className="servicio-nombre">{s.nombre}</h3>
          <div className="servicio-cuerpo">
            <p className="servicio-resumen">{s.resumen}</p>
            <dl className="servicio-datos">
              {s.paraQuien && (
                <div>
                  <dt>Ideal para</dt>
                  <dd>{s.paraQuien}</dd>
                </div>
              )}
              {s.frecuencia && (
                <div>
                  <dt>Frecuencia</dt>
                  <dd>{s.frecuencia}</dd>
                </div>
              )}
              <div>
                <dt>Valor</dt>
                <dd>{s.precio ?? "Pregúntalo por WhatsApp"}</dd>
              </div>
            </dl>
            {s.nota && <p className="servicio-nota">{s.nota}</p>}
            <a
              className="enlace-agendar"
              href={enlaceWhatsApp(whatsapp, `¡Hola Kelin! Quiero agendar: ${s.nombre}.`)}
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

export default async function Inicio() {
  const { negocio, kelin, campana, categorias, preguntas } = await leerContenido();
  const wa = negocio.whatsapp;
  const cats = categorias
    .map((c) => ({ ...c, servicios: c.servicios.filter((s) => s.visible) }))
    .filter((c) => c.servicios.length > 0);

  return (
    <>
      <a className="saltar" href="#contenido">Saltar al contenido</a>

      {campanaVisible(campana) && (
        <a className="campana" href={enlaceWhatsApp(wa, campana.mensaje)} target="_blank" rel="noopener noreferrer">
          <strong>{campana.titulo}.</strong> {campana.texto && <span>{campana.texto}</span>}{" "}
          <span className="campana-accion">Agenda tu cita</span>
        </a>
      )}

      <header className="cabecera">
        <a className="marca" href="#inicio" aria-label={`${negocio.nombre}, inicio`}>
          <Image src="/marca/monograma.webp" alt="" width={240} height={192} className="marca-k" priority />
          <span className="marca-nombre">{negocio.nombre}</span>
        </a>
        <nav aria-label="Principal" className="nav">
          {cats.map((c) => (
            <a key={c.id} href={`#${c.id}`}>{c.titulo}</a>
          ))}
          <a href="#visitanos">Visítanos</a>
        </nav>
        <a className="boton boton-oscuro boton-chico" href={enlaceWhatsApp(wa)} target="_blank" rel="noopener noreferrer">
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
              Cuidado facial, corporal, de cejas y pestañas en {negocio.ciudad}, con la atención personal de Kelin. Te
              explicamos qué hace cada tratamiento y qué no, antes de empezar.
            </p>
            <div className="hero-acciones">
              <BotonWhatsApp href={enlaceWhatsApp(wa)}>Agenda por WhatsApp</BotonWhatsApp>
              <a className="enlace-suave" href={cats[0] ? `#${cats[0].id}` : "#visitanos"}>
                Ver tratamientos
              </a>
            </div>
          </div>
          <div className="hero-logo">
            <Image src="/marca/monograma.webp" alt="" width={240} height={192} priority className="hero-k" />
            <p className="hero-nombre">{negocio.nombre}</p>
            {negocio.lema && <p className="hero-lema">{negocio.lema}</p>}
          </div>
        </section>

        <section className="kelin" aria-labelledby="t-kelin">
          <div className="kelin-foto">
            <Image src={kelin.foto} alt="Kelin, de Kelin Esthetics" width={800} height={1000} sizes="(max-width: 860px) 90vw, 26rem" />
          </div>
          <div className="kelin-texto">
            <h2 id="t-kelin">{kelin.titulo}</h2>
            {kelin.texto && <p>{kelin.texto}</p>}
            <BotonWhatsApp href={enlaceWhatsApp(wa, "¡Hola Kelin! Quiero agendar una cita contigo.")}>Agenda con Kelin</BotonWhatsApp>
          </div>
        </section>

        {cats.map((c) => (
          <section key={c.id} className={`bloque${c.oscuro ? " bloque-oscuro" : ""}`} id={c.id} aria-labelledby={`t-${c.id}`}>
            <div className="bloque-intro">
              <h2 id={`t-${c.id}`}>{c.titulo}</h2>
              {c.intro && <p>{c.intro}</p>}
            </div>
            <ListaServicios servicios={c.servicios} whatsapp={wa} />
          </section>
        ))}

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

        {preguntas.length > 0 && (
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
        )}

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
                  <a href={enlaceWhatsApp(wa)} target="_blank" rel="noopener noreferrer">{telefonoVisible(wa)}</a>
                </dd>
              </div>
              {negocio.instagram && (
                <div>
                  <dt><IconoInstagram className="icono" /> Instagram</dt>
                  <dd>
                    <a href={`https://www.instagram.com/${negocio.instagram}`} target="_blank" rel="noopener noreferrer">
                      @{negocio.instagram}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
            <div className="cierre">
              <p className="cierre-frase">¿Lista para consentirte?</p>
              <BotonWhatsApp href={enlaceWhatsApp(wa)}>Escríbele a Kelin</BotonWhatsApp>
            </div>
          </div>
        </section>
      </main>

      <footer className="pie">
        <Image src="/marca/monograma.webp" alt="" width={240} height={192} className="pie-logo" />
        <p className="pie-nombre">{negocio.nombre}</p>
        <p>
          {negocio.lema || "Centro de estética"} en {negocio.ciudad}. Tratamientos cosméticos no médicos.
        </p>
        <p className="pie-legal">
          Tus datos se usan solo para responder tu solicitud, según la Ley 1581 de 2012. © {new Date().getFullYear()}{" "}
          {negocio.nombre}.
        </p>
      </footer>

      <BarraMovil href={enlaceWhatsApp(wa)} />
    </>
  );
}
