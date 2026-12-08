"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Card } from "./piezas";
import { SvgButton } from "./robot";

/** Tecnología 1.º ESO · 10 Comunicación y difusión de ideas · 4. Documentar y difundir un proyecto con herramientas digitales. */

/** Reto: diapositiva legible desde el fondo del aula (letra de 28 pt o más), con contraste alto y sin que se salga el texto. */
export const TEXTS = [
  { name: "párrafo completo", words: 150 },
  { name: "ideas clave", words: 30 },
] as const;
export const INKS = [
  { name: "gris claro", color: "#c9c9c9" },
  { name: "gris medio", color: "#8a8a8a" },
  { name: "negro", color: "#1f1f1f" },
] as const;
export const MIN_SIZE = 28;
/** Caja de texto de la diapositiva, en puntos. */
const BOX = { w: 300, h: 160 };
export const perLine = (size: number) => Math.floor(BOX.w / (size * 1.25));
export const lines = (size: number) => Math.floor(BOX.h / (size * 1.2));
export const capacity = (size: number) => perLine(size) * lines(size);

type State = { size: number; text: number; ink: number; checked: boolean };
const INITIAL: State = { size: 16, text: 0, ink: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const size = typeof s.size === "number" && s.size >= 12 && s.size <= 40 && s.size % 4 === 0 ? s.size : INITIAL.size;
  return { size, text: s.text === 0 || s.text === 1 ? s.text : INITIAL.text, ink: s.ink === 0 || s.ink === 1 || s.ink === 2 ? s.ink : INITIAL.ink, checked: s.checked === true };
};

export function checkSlide(size: number, text: number, ink: number) {
  const words = TEXTS[text].words;
  const cap = capacity(size);
  if (size < MIN_SIZE) return { ok: false, message: `Con letra de ${size} pt no se lee desde el fondo del aula: hacen falta al menos ${MIN_SIZE} pt.` };
  if (words > cap) return { ok: false, message: `Con ${size} pt caben ${cap} palabras y el texto tiene ${words}: se sale de la diapositiva.` };
  if (ink !== 2) return { ok: false, message: `Letra ${INKS[ink].name} sobre blanco: el contraste es bajo y con el proyector apenas se ve.` };
  return { ok: true, message: `Conseguido: ${words} palabras en negro a ${size} pt. Caben ${cap}, y se lee desde el fondo.` };
}

export default function L69Documentar() {
  const [state, setState] = useNotebookState("tec1-69", INITIAL, validate);
  const result = state.checked ? checkSlide(state.size, state.text, state.ink) : null;
  const solved = result?.ok === true;
  const words = TEXTS[state.text].words;
  const per = perLine(state.size);
  const fit = lines(state.size);
  const need = Math.ceil(words / per);
  const shownLines = Math.min(need, fit);
  const overflow = Math.max(0, words - per * fit);
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));
  /** La diapositiva se dibuja a escala 1 pt = 1 px, con la caja de texto en (90, 40). */
  const SX = 90;
  const SY = 40;

  const pages: NotebookPage[] = [
    {
      title: "La documentación de un proyecto",
      beats: 2,
      tutor: {
        say: ["Un proyecto que no se documenta no se puede repetir, mejorar ni enseñar."],
        doubts: [{ id: "memoria", label: "¿Qué lleva la memoria técnica?", message: "El problema, la solución elegida, planos, materiales, presupuesto, los pasos y las conclusiones." }],
      },
    },
    {
      title: "Herramientas digitales",
      beats: 2,
      tutor: {
        say: ["Cada herramienta resuelve un tipo de tarea."],
        doubts: [{ id: "permisos", label: "¿Edición o solo lectura?", message: "Edición para el grupo que trabaja; solo lectura para quien solo tiene que verlo." }],
      },
    },
    {
      title: "Documentos accesibles",
      beats: 2,
      tutor: {
        say: ["Un documento accesible lo puede usar cualquiera, también quien ve mal o no oye."],
        doubts: [{ id: "alt", label: "¿Qué es el texto alternativo?", message: "Una descripción breve de la imagen que lee en voz alta el lector de pantalla." }],
      },
    },
    {
      title: "Una diapositiva que se lea",
      done: solved,
      tutor: {
        say: ["Una diapositiva se lee desde lejos: pocas palabras, letra grande y buen contraste."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Con el párrafo completo no hay tamaño legible que quepa. Quédate con las ideas clave." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-69" title="Documentar y difundir un proyecto con herramientas digitales" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · memoria, presentación y publicación">La documentación de un proyecto</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La memoria técnica recoge el problema, la solución, los planos, los materiales, el presupuesto y los pasos. La presentación lo resume para explicarlo ante un público.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un vídeo o una galería de fotos muestra el proceso, y un blog o un sitio web permite publicarlo y compartirlo.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Partes de la documentación de un proyecto">
                    <Card x={130} y={90} w={190} h={56} label="memoria técnica" sub="planos, presupuesto" color={C.curve} />
                    <Card x={350} y={90} w={190} h={56} label="presentación" sub="para un público" color={C.secant} />
                    {beat >= 1 && <Card x={130} y={210} w={190} h={56} label="vídeo y fotos" sub="el proceso" color={C.point} />}
                    {beat >= 1 && <Card x={350} y={210} w={190} h={56} label="blog o web" sub="publicar" color={C.tangent} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · crear, publicar y colaborar">Herramientas digitales</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Para crear: procesador de textos para la memoria, hoja de cálculo para el presupuesto, presentaciones para exponer, editor de vídeo y CAD para los planos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para colaborar y publicar: documentos compartidos en la nube, la plataforma del centro y blogs, con permisos de edición o solo de lectura.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Herramientas para crear y para publicar">
                    {[
                      ["textos", "memoria"],
                      ["hoja de cálculo", "presupuesto"],
                      ["presentación", "exponer"],
                      ["editor de vídeo", "el proceso"],
                    ].map(([t, s], k) => (
                      <Card key={t} x={130} y={50 + k * 66} w={190} h={52} label={t} sub={s} color={C.curve} />
                    ))}
                    {beat >= 1 && <Card x={350} y={110} w={190} h={56} label="nube compartida" sub="edición o lectura" color={C.tangent} />}
                    {beat >= 1 && <Card x={350} y={200} w={190} h={56} label="blog del proyecto" sub="publicar" color={C.tangent} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · que lo pueda usar cualquiera">Documentos accesibles</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Contraste alto entre texto y fondo, letra grande y una tipografía sencilla.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Texto alternativo en las imágenes, subtítulos en los vídeos, y títulos y listas de verdad, no solo negrita, para que el lector de pantalla entienda la estructura.</p>
                    <Note tone="blue">Lo que es accesible para unos resulta más cómodo para todos.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Contraste bajo frente a contraste alto, y otras medidas de accesibilidad">
                    <rect x={30} y={30} width={190} height={90} rx={6} fill="#ffffff" stroke={C.muted} />
                    <text x={125} y={84} textAnchor="middle" fontSize={16} fill="#cfcfcf">
                      contraste bajo
                    </text>
                    <rect x={260} y={30} width={190} height={90} rx={6} fill="#ffffff" stroke={C.muted} />
                    <text x={355} y={84} textAnchor="middle" fontSize={20} fill="#1f1f1f">
                      contraste alto
                    </text>
                    {beat >= 1 && <Card x={130} y={200} w={190} h={56} label="texto alternativo" sub="en las imágenes" color={C.tangent} />}
                    {beat >= 1 && <Card x={350} y={200} w={190} h={56} label="subtítulos" sub="en los vídeos" color={C.tangent} />}
                    {beat >= 1 && <Card x={240} y={280} w={300} h={40} label="títulos y listas reales" color={C.tangent} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Una diapositiva que se lea</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La diapositiva se proyecta en el aula. Haz que se lea desde la última fila, con al menos 28 pt, y que el texto no se salga.</p>
                <p className="nb-caption">Mueve el tamaño de letra y pulsa los botones para cambiar el texto y su color. Cada barra es una palabra.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: tamaño, cantidad y color del texto de una diapositiva">
                  <rect x={SX - 14} y={SY - 26} width={BOX.w + 28} height={BOX.h + 40} rx={4} fill="#ffffff" stroke={solved ? C.tangent : C.ink} strokeWidth={solved ? 2 : 1} />
                  <text x={SX} y={SY - 8} fontSize={12} fill={C.ink} fontWeight={600}>
                    Nuestro proyecto: la grúa
                  </text>
                  {Array.from({ length: shownLines }, (_, line) => {
                    const count = line === shownLines - 1 && need <= fit ? words - per * line : per;
                    return Array.from({ length: count }, (_, k) => (
                      <rect
                        key={`${line}-${k}`}
                        x={SX + k * state.size * 1.25}
                        y={SY + 6 + line * state.size * 1.2}
                        width={state.size * 1.25 - state.size * 0.3}
                        height={state.size * 0.55}
                        rx={2}
                        fill={INKS[state.ink].color}
                      />
                    ));
                  })}
                  {overflow > 0 && (
                    <text x={SX + BOX.w} y={SY + BOX.h + 30} textAnchor="end" fontSize={12} fill={C.derivative}>
                      {`+${overflow} palabras no caben`}
                    </text>
                  )}
                  <SvgButton x={40} y={238} w={190} h={28} label={`texto: ${TEXTS[state.text].name}`} aria={`texto: ${TEXTS[state.text].name}`} onPress={() => set({ text: (state.text + 1) % 2 })} color={C.secant} />
                  <SvgButton x={250} y={238} w={190} h={28} label={`color: ${INKS[state.ink].name}`} aria={`color: ${INKS[state.ink].name}`} onPress={() => set({ ink: (state.ink + 1) % 3 })} color={C.point} />
                  <Scale x0={130} y={298} width={260} min={12} max={40} step={4} value={state.size} label="letra" unit="pt" color={C.curve} onChange={(size) => size !== state.size && set({ size })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
