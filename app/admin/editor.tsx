"use client";
import { useEffect, useRef, useState, useTransition } from "react";
import type { Categoria, Contenido, Servicio } from "@/lib/tipos";
import { campanaVisible } from "@/lib/util";
import { guardar, salir, subirFoto, type Resultado } from "./acciones";

const Flecha = ({ arriba }: { arriba?: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={arriba ? "M12 19V5M6 11l6-6 6 6" : "M12 5v14M6 13l6 6 6-6"} />
  </svg>
);

type Pestana = "servicios" | "negocio" | "campana" | "kelin" | "preguntas";
const PESTANAS: { id: Pestana; nombre: string }[] = [
  { id: "servicios", nombre: "Servicios y precios" },
  { id: "negocio", nombre: "Datos del negocio" },
  { id: "campana", nombre: "Campaña" },
  { id: "kelin", nombre: "Foto y presentación" },
  { id: "preguntas", nombre: "Preguntas frecuentes" },
];

const nuevoServicio = (): Servicio => ({
  id: `servicio-${Date.now()}`,
  nombre: "Nuevo servicio",
  resumen: "",
  paraQuien: "",
  frecuencia: "",
  nota: "",
  precio: null,
  visible: false,
});

function mover<T>(lista: T[], i: number, paso: number) {
  const j = i + paso;
  if (j < 0 || j >= lista.length) return lista;
  const copia = [...lista];
  [copia[i], copia[j]] = [copia[j], copia[i]];
  return copia;
}

function Campo({
  etiqueta,
  ayuda,
  valor,
  cambiar,
  largo,
  tipo = "text",
  max,
}: {
  etiqueta: string;
  ayuda?: string;
  valor: string;
  cambiar: (v: string) => void;
  largo?: boolean;
  tipo?: string;
  max?: number;
}) {
  const id = useRef(`c-${Math.random().toString(36).slice(2)}`).current;
  return (
    <div className="campo">
      <label htmlFor={id}>{etiqueta}</label>
      {largo ? (
        <textarea id={id} value={valor} onChange={(e) => cambiar(e.target.value)} rows={3} maxLength={max} />
      ) : (
        <input id={id} type={tipo} value={valor} onChange={(e) => cambiar(e.target.value)} maxLength={max} />
      )}
      {ayuda && <p className="ayuda">{ayuda}</p>}
    </div>
  );
}

export default function Editor({ inicial }: { inicial: Contenido }) {
  const [c, setC] = useState<Contenido>(inicial);
  const [guardado, setGuardado] = useState<string>(JSON.stringify(inicial));
  const [pestana, setPestana] = useState<Pestana>("servicios");
  const [aviso, setAviso] = useState<Resultado | null>(null);
  const [pendiente, iniciar] = useTransition();
  const [subiendo, setSubiendo] = useState(false);
  const sinGuardar = JSON.stringify(c) !== guardado;

  useEffect(() => {
    const alSalir = (e: BeforeUnloadEvent) => {
      if (sinGuardar) e.preventDefault();
    };
    window.addEventListener("beforeunload", alSalir);
    return () => window.removeEventListener("beforeunload", alSalir);
  }, [sinGuardar]);

  const set = <K extends keyof Contenido>(k: K, v: Contenido[K]) => setC((p) => ({ ...p, [k]: v }));
  const setCat = (ci: number, cambio: Partial<Categoria>) =>
    set("categorias", c.categorias.map((x, i) => (i === ci ? { ...x, ...cambio } : x)));
  const setServ = (ci: number, si: number, cambio: Partial<Servicio>) =>
    setCat(ci, { servicios: c.categorias[ci].servicios.map((s, i) => (i === si ? { ...s, ...cambio } : s)) });

  function publicar() {
    setAviso(null);
    iniciar(async () => {
      const r = await guardar(c);
      setAviso(r);
      if (r.ok) setGuardado(JSON.stringify(c));
    });
  }

  async function cambiarFoto(archivo: File | undefined) {
    if (!archivo) return;
    setSubiendo(true);
    setAviso(null);
    const datos = new FormData();
    datos.set("foto", archivo);
    const r = await subirFoto(datos);
    setSubiendo(false);
    setAviso(r);
    if (r.ok && r.url) set("kelin", { ...c.kelin, foto: r.url });
  }

  const totalServicios = c.categorias.reduce((n, x) => n + x.servicios.length, 0);
  const visibles = c.categorias.reduce((n, x) => n + x.servicios.filter((s) => s.visible).length, 0);
  const sinPrecio = c.categorias.reduce((n, x) => n + x.servicios.filter((s) => s.visible && !s.precio).length, 0);

  return (
    <div className="panel">
      <header className="panel-barra">
        <div className="panel-titulo">
          <strong>Panel de {c.negocio.nombre}</strong>
          <span className={`estado ${sinGuardar ? "estado-pendiente" : ""}`} aria-live="polite">
            {sinGuardar ? "Tienes cambios sin publicar" : "Todo publicado"}
          </span>
        </div>
        <div className="panel-acciones">
          <a className="btn" href="/" target="_blank" rel="noopener noreferrer">Ver web</a>
          <button className="btn btn-primario" onClick={publicar} disabled={!sinGuardar || pendiente}>
            {pendiente ? "Publicando…" : "Guardar y publicar"}
          </button>
          <form action={salir}>
            <button className="btn btn-texto">Salir</button>
          </form>
        </div>
      </header>

      {aviso && (
        <p className={`aviso ${aviso.ok ? "aviso-ok" : "aviso-error"}`} role={aviso.ok ? "status" : "alert"}>
          {aviso.mensaje}
        </p>
      )}

      <div className="panel-cuerpo">
        <nav className="pestanas" aria-label="Secciones del panel">
          {PESTANAS.map((p) => (
            <button
              key={p.id}
              className="pestana"
              aria-current={pestana === p.id ? "page" : undefined}
              onClick={() => setPestana(p.id)}
            >
              {p.nombre}
            </button>
          ))}
          <dl className="resumen">
            <div><dt>Servicios en la web</dt><dd>{visibles} de {totalServicios}</dd></div>
            <div><dt>Sin precio</dt><dd>{sinPrecio}</dd></div>
            <div><dt>Campaña</dt><dd>{campanaVisible(c.campana) ? "Visible" : "Apagada"}</dd></div>
          </dl>
        </nav>

        <section className="panel-seccion">
          {pestana === "servicios" && (
            <>
              <h2>Servicios y precios</h2>
              <p className="intro">
                Edita, ordena u oculta tratamientos. Si dejas el precio vacío, la web dice “Pregúntalo por WhatsApp”.
                Los servicios nuevos empiezan ocultos hasta que los actives.
              </p>
              {c.categorias.map((cat, ci) => (
                <fieldset key={ci} className="categoria">
                  <legend>{cat.titulo || "Categoría"}</legend>
                  <div className="fila">
                    <Campo etiqueta="Título de la sección" valor={cat.titulo} cambiar={(v) => setCat(ci, { titulo: v })} max={60} />
                    <label className="check">
                      <input type="checkbox" checked={cat.oscuro} onChange={(e) => setCat(ci, { oscuro: e.target.checked })} />
                      Fondo oscuro
                    </label>
                  </div>
                  <Campo etiqueta="Texto de introducción" valor={cat.intro} cambiar={(v) => setCat(ci, { intro: v })} largo max={300} />

                  <ul className="lista-servicios" role="list">
                    {cat.servicios.map((s, si) => (
                      <li key={s.id} className={`tarjeta ${s.visible ? "" : "tarjeta-oculta"}`}>
                        <details>
                          <summary>
                            <span className="tarjeta-nombre">{s.nombre}</span>
                            <span className="tarjeta-meta">
                              {s.visible ? (s.precio ? s.precio : "Sin precio") : "Oculto"}
                            </span>
                          </summary>
                          <div className="tarjeta-campos">
                            <div className="fila">
                              <Campo etiqueta="Nombre" valor={s.nombre} cambiar={(v) => setServ(ci, si, { nombre: v })} max={80} />
                              <Campo
                                etiqueta="Precio"
                                ayuda="Ej.: $120.000 o Desde $90.000"
                                valor={s.precio ?? ""}
                                cambiar={(v) => setServ(ci, si, { precio: v.trim() ? v : null })}
                                max={60}
                              />
                            </div>
                            <Campo etiqueta="Descripción" valor={s.resumen} cambiar={(v) => setServ(ci, si, { resumen: v })} largo max={600} />
                            <div className="fila">
                              <Campo etiqueta="Ideal para" valor={s.paraQuien} cambiar={(v) => setServ(ci, si, { paraQuien: v })} max={200} />
                              <Campo etiqueta="Frecuencia" valor={s.frecuencia} cambiar={(v) => setServ(ci, si, { frecuencia: v })} max={200} />
                            </div>
                            <Campo etiqueta="Nota destacada (opcional)" valor={s.nota} cambiar={(v) => setServ(ci, si, { nota: v })} largo max={300} />
                          </div>
                        </details>
                        <div className="tarjeta-acciones">
                          <label className="check">
                            <input type="checkbox" checked={s.visible} onChange={(e) => setServ(ci, si, { visible: e.target.checked })} />
                            Mostrar en la web
                          </label>
                          <button className="btn btn-icono" aria-label={`Subir ${s.nombre}`} disabled={si === 0}
                            onClick={() => setCat(ci, { servicios: mover(cat.servicios, si, -1) })}><Flecha arriba /></button>
                          <button className="btn btn-icono" aria-label={`Bajar ${s.nombre}`} disabled={si === cat.servicios.length - 1}
                            onClick={() => setCat(ci, { servicios: mover(cat.servicios, si, 1) })}><Flecha /></button>
                          <button
                            className="btn btn-peligro"
                            onClick={() => {
                              if (confirm(`¿Eliminar “${s.nombre}”? Si solo quieres esconderlo, desmarca “Mostrar en la web”.`))
                                setCat(ci, { servicios: cat.servicios.filter((_, i) => i !== si) });
                            }}
                          >
                            Eliminar
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="categoria-acciones">
                    <button className="btn" onClick={() => setCat(ci, { servicios: [...cat.servicios, nuevoServicio()] })}>
                      + Agregar servicio
                    </button>
                    <button className="btn btn-icono" aria-label={`Subir sección ${cat.titulo}`} disabled={ci === 0}
                      onClick={() => set("categorias", mover(c.categorias, ci, -1))}><Flecha arriba /></button>
                    <button className="btn btn-icono" aria-label={`Bajar sección ${cat.titulo}`} disabled={ci === c.categorias.length - 1}
                      onClick={() => set("categorias", mover(c.categorias, ci, 1))}><Flecha /></button>
                    <button
                      className="btn btn-peligro"
                      onClick={() => {
                        if (confirm(`¿Eliminar la sección “${cat.titulo}” con todos sus servicios?`))
                          set("categorias", c.categorias.filter((_, i) => i !== ci));
                      }}
                    >
                      Eliminar sección
                    </button>
                  </div>
                </fieldset>
              ))}
              <button
                className="btn"
                onClick={() =>
                  set("categorias", [
                    ...c.categorias,
                    { id: `seccion-${Date.now()}`, titulo: "Nueva sección", intro: "", oscuro: false, servicios: [] },
                  ])
                }
              >
                + Agregar sección
              </button>
            </>
          )}

          {pestana === "negocio" && (
            <>
              <h2>Datos del negocio</h2>
              <p className="intro">Lo que dejes vacío en dirección u horario aparece en la web como “Por confirmar”.</p>
              <div className="fila">
                <Campo etiqueta="Nombre" valor={c.negocio.nombre} cambiar={(v) => set("negocio", { ...c.negocio, nombre: v })} max={80} />
                <Campo etiqueta="Ciudad" valor={c.negocio.ciudad} cambiar={(v) => set("negocio", { ...c.negocio, ciudad: v })} max={80} />
              </div>
              <Campo etiqueta="Eslogan" valor={c.negocio.lema} cambiar={(v) => set("negocio", { ...c.negocio, lema: v })} max={120} />
              <Campo
                etiqueta="Dirección"
                valor={c.negocio.direccion ?? ""}
                cambiar={(v) => set("negocio", { ...c.negocio, direccion: v.trim() ? v : null })}
                max={200}
              />
              <Campo
                etiqueta="Horario"
                ayuda="Ej.: Lunes a sábado, 9:00 a. m. a 7:00 p. m."
                valor={c.negocio.horario ?? ""}
                cambiar={(v) => set("negocio", { ...c.negocio, horario: v.trim() ? v : null })}
                max={200}
              />
              <div className="fila">
                <Campo
                  etiqueta="WhatsApp"
                  ayuda="Con el 57 delante y sin espacios: 573245321414"
                  tipo="tel"
                  valor={c.negocio.whatsapp}
                  cambiar={(v) => set("negocio", { ...c.negocio, whatsapp: v.replace(/\D/g, "") })}
                  max={20}
                />
                <Campo
                  etiqueta="Instagram"
                  ayuda="Sin @"
                  valor={c.negocio.instagram}
                  cambiar={(v) => set("negocio", { ...c.negocio, instagram: v.replace(/^@/, "") })}
                  max={40}
                />
              </div>
            </>
          )}

          {pestana === "campana" && (
            <>
              <h2>Campaña de temporada</h2>
              <p className="intro">
                Es la franja de color en la parte de arriba de la web. Se apaga sola después de la fecha final.
              </p>
              <label className="check check-grande">
                <input type="checkbox" checked={c.campana.activa} onChange={(e) => set("campana", { ...c.campana, activa: e.target.checked })} />
                Mostrar la campaña
              </label>
              <Campo etiqueta="Título" valor={c.campana.titulo} cambiar={(v) => set("campana", { ...c.campana, titulo: v })} max={80} />
              <Campo etiqueta="Texto" valor={c.campana.texto} cambiar={(v) => set("campana", { ...c.campana, texto: v })} max={200} />
              <Campo
                etiqueta="Mensaje que llega a tu WhatsApp"
                valor={c.campana.mensaje}
                cambiar={(v) => set("campana", { ...c.campana, mensaje: v })}
                max={200}
              />
              <Campo etiqueta="Mostrar hasta" tipo="date" valor={c.campana.hasta} cambiar={(v) => set("campana", { ...c.campana, hasta: v })} />
              <p className="vista-campana" aria-label="Vista previa de la franja">
                <strong>{c.campana.titulo || "Título"}.</strong> {c.campana.texto} <u>Agenda tu cita</u>
              </p>
            </>
          )}

          {pestana === "kelin" && (
            <>
              <h2>Foto y presentación</h2>
              <div className="kelin-editor">
                <div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.kelin.foto} alt="Foto actual de Kelin" className="foto-actual" />
                  <label className="btn subir">
                    {subiendo ? "Subiendo…" : "Cambiar foto"}
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="oculto"
                      disabled={subiendo}
                      onChange={(e) => cambiarFoto(e.target.files?.[0])}
                    />
                  </label>
                  <p className="ayuda">JPG, PNG o WebP de hasta 4 MB. Mejor vertical.</p>
                </div>
                <div>
                  <Campo etiqueta="Título" valor={c.kelin.titulo} cambiar={(v) => set("kelin", { ...c.kelin, titulo: v })} max={80} />
                  <Campo etiqueta="Texto" valor={c.kelin.texto} cambiar={(v) => set("kelin", { ...c.kelin, texto: v })} largo max={800} />
                </div>
              </div>
            </>
          )}

          {pestana === "preguntas" && (
            <>
              <h2>Preguntas frecuentes</h2>
              <ul className="lista-servicios" role="list">
                {c.preguntas.map((q, qi) => (
                  <li key={qi} className="tarjeta">
                    <div className="tarjeta-campos">
                      <Campo etiqueta="Pregunta" valor={q.p}
                        cambiar={(v) => set("preguntas", c.preguntas.map((x, i) => (i === qi ? { ...x, p: v } : x)))} max={160} />
                      <Campo etiqueta="Respuesta" valor={q.r} largo
                        cambiar={(v) => set("preguntas", c.preguntas.map((x, i) => (i === qi ? { ...x, r: v } : x)))} max={800} />
                    </div>
                    <div className="tarjeta-acciones">
                      <button className="btn btn-icono" aria-label="Subir pregunta" disabled={qi === 0}
                        onClick={() => set("preguntas", mover(c.preguntas, qi, -1))}><Flecha arriba /></button>
                      <button className="btn btn-icono" aria-label="Bajar pregunta" disabled={qi === c.preguntas.length - 1}
                        onClick={() => set("preguntas", mover(c.preguntas, qi, 1))}><Flecha /></button>
                      <button className="btn btn-peligro"
                        onClick={() => confirm("¿Eliminar esta pregunta?") && set("preguntas", c.preguntas.filter((_, i) => i !== qi))}>
                        Eliminar
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <button className="btn" onClick={() => set("preguntas", [...c.preguntas, { p: "", r: "" }])}>+ Agregar pregunta</button>
              <p className="ayuda">Las preguntas sin respuesta no se publican.</p>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
