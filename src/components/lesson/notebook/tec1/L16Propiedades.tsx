"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Card } from "./piezas";

/** Tecnología 1.º ESO · 03 Materiales de uso técnico · 2. Propiedades de los materiales. */

/** Reto: una tira de goma de 40 mm. Hasta 6 N se comporta como elástica (4 mm por newton) y al soltarla vuelve a 40 mm.
 *  Por encima de 6 N queda deformada 3 mm por cada newton de más. Hay que encontrar la mayor carga sin deformación. */
export const L0 = 40;
export const LIMIT = 6;
const ELASTIC = 4;
const PLASTIC = 3;

type State = { f: number; checked: boolean };
const INITIAL: State = { f: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { f: typeof s.f === "number" && Number.isInteger(s.f) && s.f >= 0 && s.f <= 10 ? s.f : 0, checked: s.checked === true };
};

/** Deformación que queda al soltar la goma, en mm. */
export const residual = (f: number) => Math.max(0, f - LIMIT) * PLASTIC;
/** Longitud de la goma con la carga colgada, en mm. */
export const loaded = (f: number) => L0 + ELASTIC * f + residual(f);

export function checkLimit(f: number) {
  if (f === LIMIT) return { ok: true, message: "Conseguido: con 6 N la goma se estira 24 mm y vuelve a 40 mm. Es su límite elástico: con un newton más ya queda deformada." };
  if (f === 0) return { ok: false, message: "Sin carga no hay nada que comprobar: cuelga algo de la goma." };
  if (f < LIMIT) return { ok: false, message: `Con ${f} N la goma vuelve a su longitud, pero todavía aguanta más carga sin deformarse.` };
  return { ok: false, message: `Con ${f} N la goma queda ${residual(f)} mm más larga al soltarla: ha pasado de elástica a plástica.` };
}

/** Dibujo del reto: 1,7 px por mm, colgada de y = 40. */
const K = 1.7;
const TOP = 40;

export default function L16Propiedades() {
  const [state, setState] = useNotebookState("tec1-16", INITIAL, validate);
  const result = state.checked ? checkLimit(state.f) : null;
  const solved = result?.ok === true;
  const len = loaded(state.f) * K;
  const back = (L0 + residual(state.f)) * K;
  const deformed = residual(state.f) > 0;

  const pages: NotebookPage[] = [
    {
      title: "Cómo se comporta un material",
      beats: 2,
      tutor: {
        say: ["Las propiedades dicen cómo responde un material a la electricidad, al calor, a los golpes o a las herramientas."],
        doubts: [{ id: "para", label: "¿Para qué sirve conocerlas?", message: "Para elegir el material de cada pieza: un cable necesita conducir, su funda necesita aislar." }],
      },
    },
    {
      title: "Elástico, plástico y frágil",
      beats: 3,
      tutor: {
        say: ["Ante una fuerza, un material puede recuperar su forma, quedarse deformado o romperse."],
        doubts: [{ id: "tenaz", label: "¿Qué es tenaz?", message: "Lo contrario de frágil: absorbe un golpe deformándose antes de romperse, como el acero." }],
      },
    },
    {
      title: "Encuentra el límite elástico",
      done: solved,
      tutor: {
        say: ["Cuelga pesos de la goma y fíjate en la línea discontinua: es la longitud que tendría al soltarla."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Sube la carga de una en una. En cuanto la línea discontinua baja de la marca de 40 mm, te has pasado." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-16" title="Propiedades de los materiales" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · cuatro grupos de propiedades">Cómo se comporta un material</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Físicas: densidad, conductividad eléctrica y térmica, magnetismo. Mecánicas: cómo aguanta fuerzas y golpes.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Tecnológicas: si se corta, se suelda o se moldea con facilidad. Ecológicas: si se recicla o se renueva.</p>
                    <Note tone="blue">Ningún material es el mejor en todo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Propiedades físicas, mecánicas, tecnológicas y ecológicas">
                    <Card x={130} y={100} w={190} h={56} label="físicas" sub="conduce, pesa, atrae al imán" color={C.curve} />
                    <Card x={350} y={100} w={190} h={56} label="mecánicas" sub="dureza, elasticidad" color={C.secant} />
                    <Card x={130} y={210} w={190} h={56} label="tecnológicas" sub="cortar, soldar, moldear" color={C.point} active={beat >= 1} />
                    <Card x={350} y={210} w={190} h={56} label="ecológicas" sub="reciclable, renovable" color={C.tangent} active={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · frente a una fuerza">Elástico, plástico y frágil</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Elástico: recupera su forma al quitar la fuerza, como un muelle.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Plástico: queda deformado, como la plastilina.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Frágil: se rompe sin apenas deformarse, como el vidrio.</p>
                    <Note tone="blue">Muchos materiales son elásticos con poca fuerza y plásticos con mucha.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un muelle que recupera su forma, plastilina aplastada y vidrio roto">
                    <path d="M80,90 l20,10 l-20,10 l20,10 l-20,10 l20,10 l-20,10 l20,10 l-20,10" fill="none" stroke={C.curve} strokeWidth={2.5} />
                    <text x={90} y={230} textAnchor="middle" fontSize={12} fill={C.curve}>
                      elástico
                    </text>
                    {beat >= 1 && <ellipse cx={240} cy={170} rx={48} ry={16} fill={`${C.secant}55`} stroke={C.secant} strokeWidth={2} />}
                    {beat >= 1 && (
                      <text x={240} y={230} textAnchor="middle" fontSize={12} fill={C.secant}>
                        plástico
                      </text>
                    )}
                    {beat >= 2 && <path d="M360,180 l20,-30 l15,20 l18,-40 l20,50 z" fill={`${C.muted}33`} stroke={C.ink} strokeWidth={1.5} />}
                    {beat >= 2 && <path d="M372,186 l12,6 M410,184 l10,8 M396,190 l-2,10" stroke={C.ink} strokeWidth={1.5} />}
                    {beat >= 2 && (
                      <text x={395} y={230} textAnchor="middle" fontSize={12} fill={C.ink}>
                        frágil
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Encuentra el límite elástico</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una tira de goma mide 40 mm. Cuelga de ella la mayor carga con la que, al soltarla, vuelve a medir 40 mm.</p>
                <p className="nb-caption">Arrastra el punto de la escala. La línea discontinua marca la longitud de la goma al soltarla.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: carga colgada de una tira de goma">
                  <line x1={150} x2={330} y1={TOP} y2={TOP} stroke={C.ink} strokeWidth={3} />
                  <rect x={204} y={TOP} width={12} height={len} fill={`${solved ? C.tangent : C.secant}88`} stroke={C.ink} />
                  {state.f > 0 && <rect x={196} y={TOP + len} width={28} height={10 + state.f * 2} rx={3} fill={C.muted} />}
                  <text x={190} y={TOP + len + 10} textAnchor="end" fontSize={12} fill={C.ink}>
                    {`${state.f} N`}
                  </text>
                  <rect x={264} y={TOP} width={12} height={back} fill="none" stroke={deformed ? C.derivative : C.tangent} strokeDasharray="4 3" strokeWidth={1.5} />
                  <text x={284} y={TOP + back - 2} fontSize={11} fill={deformed ? C.derivative : C.tangent}>
                    al soltar
                  </text>
                  <line x1={250} x2={350} y1={TOP + L0 * K} y2={TOP + L0 * K} stroke={C.muted} strokeDasharray="2 3" />
                  <text x={354} y={TOP + L0 * K + 4} fontSize={11} fill={C.muted}>
                    40 mm
                  </text>
                  <Scale x0={150} y={300} width={200} min={0} max={10} step={1} value={state.f} label="carga" unit="N" color={C.point} onChange={(v) => setState((s) => (s.f === v ? s : { f: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
