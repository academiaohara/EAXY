"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { decimalNumber } from "../format";

/** Física y Química 3.º ESO · 01 El trabajo científico · 3. Factores de conversión. */

/** Reto: pasar 72 km/h a m/s girando los factores 1000 m / 1 km y 1 h / 3600 s. */
type State = { f1: boolean; f2: boolean; checked: boolean };
const INITIAL: State = { f1: false, f2: false, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { f1: s.f1 === true, f2: s.f2 === true, checked: s.checked === true };
};

/** Resultado numérico de 72 km/h por los dos factores, según su orientación. */
export const convert = (f1: boolean, f2: boolean) => (72 * (f1 ? 1000 : 1) * (f2 ? 1 : 3600)) / ((f1 ? 1 : 1000) * (f2 ? 3600 : 1));

/** Número con espacios cada tres cifras (enteros grandes) o coma decimal. */
export const fmt = (v: number) =>
  v >= 10000 && Number.isInteger(v) ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, " ") : decimalNumber(v, 5).plain;

export function checkFactors(f1: boolean, f2: boolean) {
  if (f1 && f2) return { ok: true, message: "Conseguido: 72 km/h · (1000 m / 1 km) · (1 h / 3600 s) = 20 m/s. Se cancelan los km y las horas." };
  const notes = [
    !f1 && "Los km no se cancelan: en el primer factor, «km» tiene que ir abajo.",
    !f2 && "Las horas no se cancelan: en el segundo factor, «h» tiene que ir arriba.",
  ].filter(Boolean);
  return { ok: false, message: notes.join(" ") };
}

type Term = { n: string; u: string; cut?: boolean };

/** Término con la unidad tachada si se cancela. */
function TermText({ x, y, t, color = C.ink }: { x: number; y: number; t: Term; color?: string }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontSize={18} fill={color}>
      {t.n && `${t.n} `}
      <tspan style={t.cut ? { textDecoration: "line-through" } : undefined} fill={t.cut ? C.muted : color}>
        {t.u}
      </tspan>
    </text>
  );
}

/** Fracción centrada en x, con la raya en y. */
function Frac({ x, y, top, bottom, color, w = 90 }: { x: number; y: number; top: Term; bottom: Term; color?: string; w?: number }) {
  return (
    <g>
      <TermText x={x} y={y - 10} t={top} color={color} />
      <line x1={x - w / 2} x2={x + w / 2} y1={y} y2={y} stroke={color ?? C.ink} strokeWidth={1.6} />
      <TermText x={x} y={y + 24} t={bottom} color={color} />
    </g>
  );
}

const UP = 100;
const DOWN = 180;

export default function L03Factores() {
  const [state, setState] = useNotebookState("fq3-03", INITIAL, validate);
  const result = state.checked ? checkFactors(state.f1, state.f2) : null;
  const solved = result?.ok === true;
  const { f1, f2 } = state;
  const v = convert(f1, f2);
  const left = ["km", f1 ? "m" : "km", f2 ? "h" : "s"];
  const right = ["h", f1 ? "km" : "m", f2 ? "s" : "h"];
  const unitsText = solved ? "m/s" : `${left.join(" · ")} / (${right.join(" · ")})`;

  const pages: NotebookPage[] = [
    {
      title: "Un factor que vale 1",
      beats: 2,
      tutor: {
        say: ["Un factor de conversión es una fracción con la misma cantidad arriba y abajo, en unidades distintas: vale 1."],
        doubts: [{ id: "orden", label: "¿Cómo sé qué va arriba?", message: "La unidad que quieres eliminar tiene que quedar en el lado contrario al que está, para que se cancele." }],
      },
    },
    {
      title: "Encadenar factores",
      beats: 2,
      tutor: {
        say: ["Se pueden poner varios factores seguidos hasta llegar a la unidad que buscas."],
        doubts: [{ id: "cuadrado", label: "¿Y con m² o m³?", message: "El factor se eleva también: 1 m² = (100 cm)² = 10 000 cm²." }],
      },
    },
    {
      title: "Gira los factores",
      done: solved,
      tutor: {
        say: ["Pasa 72 km/h a m/s. Gira cada factor para que se cancelen los km y las horas."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Los km están arriba en 72 km/h: en el factor tienen que ir abajo. Las horas están abajo: en el factor, arriba." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-03" title="Factores de conversión" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · multiplicar por 1">Un factor que vale 1</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>1000 m y 1 km son la misma longitud, así que su cociente vale 1. Multiplicar por él no cambia la cantidad, solo la unidad.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La unidad de partida queda arriba y abajo, y se cancela:</p>
                    <Formula tex="5\ \text{km} \cdot \dfrac{1000\ \text{m}}{1\ \text{km}} = 5000\ \text{m}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Factor de conversión de kilómetros a metros">
                    <Frac x={240} y={110} top={{ n: "1000", u: "m" }} bottom={{ n: "1", u: "km" }} w={110} />
                    <text x={320} y={118} fontSize={18} fill={C.tangent}>
                      = 1
                    </text>
                    {beat >= 1 && (
                      <g>
                        <TermText x={110} y={238} t={{ n: "5", u: "km", cut: true }} />
                        <text x={160} y={238} fontSize={18} fill={C.ink}>
                          ·
                        </text>
                        <Frac x={230} y={230} top={{ n: "1000", u: "m" }} bottom={{ n: "1", u: "km", cut: true }} w={110} />
                        <text x={300} y={238} fontSize={18} fill={C.tangent}>
                          = 5000 m
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · uno detrás de otro">Encadenar factores</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>¿Cuántos segundos hay en 2 días? De días a horas, y de horas a segundos:</p>
                    <Formula tex="2\ \text{d} \cdot \dfrac{24\ \text{h}}{1\ \text{d}} \cdot \dfrac{3600\ \text{s}}{1\ \text{h}} = 172\,800\ \text{s}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Comprueba siempre que las unidades que quedan son las que buscabas.</p>
                    <Note tone="blue">1 g/cm³ = 1000 kg/m³ · 1 kWh = 3 600 000 J</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cadena de dos factores de conversión">
                    <TermText x={60} y={168} t={{ n: "2", u: "d", cut: beat >= 1 }} />
                    <Frac x={160} y={160} top={{ n: "24", u: "h", cut: beat >= 1 }} bottom={{ n: "1", u: "d", cut: beat >= 1 }} />
                    <Frac x={290} y={160} top={{ n: "3600", u: "s" }} bottom={{ n: "1", u: "h", cut: beat >= 1 }} />
                    <text x={350} y={168} fontSize={18} fill={beat >= 1 ? C.tangent : C.muted}>
                      {beat >= 1 ? "= 172 800 s" : "= ?"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Gira los factores</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un coche va a 72 km/h. Para pasarlo a m/s tienes dos factores, pero están del revés. Gíralos para que se cancelen las unidades que sobran.</p>
                <p className="nb-caption">Arrastra arriba o abajo el punto de cada factor: arriba queda la unidad de su lado.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: orientar dos factores de conversión para pasar 72 km/h a m/s">
                  <Frac x={70} y={140} top={{ n: "72", u: "km", cut: f1 }} bottom={{ n: "", u: "h", cut: f2 }} w={70} />
                  <text x={118} y={148} fontSize={18} fill={C.ink}>
                    ·
                  </text>
                  <Frac x={190} y={140} top={f1 ? { n: "1000", u: "m" } : { n: "1", u: "km" }} bottom={f1 ? { n: "1", u: "km", cut: true } : { n: "1000", u: "m" }} color={C.curve} />
                  <text x={250} y={148} fontSize={18} fill={C.ink}>
                    ·
                  </text>
                  <Frac x={320} y={140} top={f2 ? { n: "1", u: "h", cut: true } : { n: "3600", u: "s" }} bottom={f2 ? { n: "3600", u: "s" } : { n: "1", u: "h" }} color={C.derivative} />
                  {[190, 320].map((x) => (
                    <line key={x} x1={x + 58} x2={x + 58} y1={UP} y2={DOWN} stroke={C.muted} strokeDasharray="3 4" />
                  ))}
                  <text x={240} y={250} textAnchor="middle" fontSize={17} fill={solved ? C.tangent : C.ink}>
                    {`= ${fmt(v)} ${unitsText}`}
                  </text>
                  <DraggablePoint
                    x={248}
                    y={f1 ? UP : DOWN}
                    label={`Factor de kilómetros: ${f1 ? "1000 m arriba" : "1 km arriba"}`}
                    color={C.curve}
                    step={DOWN - UP}
                    onMove={(_, my) => {
                      const up = my < (UP + DOWN) / 2;
                      setState((s) => (s.f1 === up ? s : { ...s, f1: up, checked: false }));
                    }}
                  />
                  <DraggablePoint
                    x={378}
                    y={f2 ? UP : DOWN}
                    label={`Factor de horas: ${f2 ? "1 h arriba" : "3600 s arriba"}`}
                    color={C.derivative}
                    step={DOWN - UP}
                    onMove={(_, my) => {
                      const up = my < (UP + DOWN) / 2;
                      setState((s) => (s.f2 === up ? s : { ...s, f2: up, checked: false }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
