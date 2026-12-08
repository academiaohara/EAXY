"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";

/** Física y Química 4.º ESO · 05 Reacciones químicas · 5. Ácidos, bases y neutralización. */

/** Reto: 10 mL de HCl 0,2 M se valoran con NaOH 0,1 M (HCl + NaOH → NaCl + H₂O). Punto de equivalencia: 20 mL. */
export const ACID_ML = 10;
export const ACID_M = 0.2;
export const BASE_M = 0.1;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: 5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger(s.v / 5) && s.v >= 0 && s.v <= 40;
  return { v: ok ? (s.v as number) : 5, checked: s.checked === true };
};

/** Milimoles de ácido y de base (mmol = mL · M), redondeados para evitar restos de coma flotante. */
const mmol = (mL: number, M: number) => Math.round(mL * M * 1000) / 1000;
/** Estado de la disolución tras añadir v mL de base: "acida", "neutra" o "basica". */
export function medium(v: number) {
  const a = mmol(ACID_ML, ACID_M);
  const b = mmol(v, BASE_M);
  return a > b ? "acida" : a < b ? "basica" : "neutra";
}
/** Color del azul de bromotimol: amarillo en ácido, verde neutro, azul en básico. */
export const indicatorColor = (m: ReturnType<typeof medium>) => (m === "acida" ? "#e8c437" : m === "neutra" ? "#4fae5c" : "#3f6fd1");

export function checkTitration(v: number) {
  const m = medium(v);
  if (m === "neutra") return { ok: true, message: "Conseguido: hay 10 · 0,2 = 2 mmol de HCl, y 2 mmol de NaOH caben en 2 / 0,1 = 20 mL. El indicador se queda verde." };
  if (m === "acida") return { ok: false, message: `Con ${v} mL solo añades ${num(mmol(v, BASE_M))} mmol de NaOH: queda ácido sin neutralizar y el indicador sigue amarillo.` };
  return { ok: false, message: `Con ${v} mL añades ${num(mmol(v, BASE_M))} mmol de NaOH y solo había 2 mmol de ácido: sobra base y el indicador vira a azul.` };
}

/** Bureta graduada con su nivel y matraz con la disolución coloreada. */
function Titration({ v, color }: { v: number; color: string }) {
  const top = 40;
  const h = 160;
  const used = (v / 40) * h;
  return (
    <g>
      <rect x={232} y={top} width={16} height={h} fill="#fffef7" stroke={C.ink} />
      <rect x={233} y={top + used} width={14} height={h - used} fill={`${C.curve}44`} />
      {[0, 10, 20, 30, 40].map((t) => (
        <g key={t}>
          <line x1={248} x2={256} y1={top + (t / 40) * h} y2={top + (t / 40) * h} stroke={C.muted} />
          <text x={260} y={top + (t / 40) * h + 4} fontSize={10} fill={C.muted}>
            {t}
          </text>
        </g>
      ))}
      <path d={`M236,${top + h} L240,${top + h + 14} L244,${top + h}`} fill="none" stroke={C.ink} />
      <text x={200} y={top + 10} textAnchor="end" fontSize={12} fill={C.curve}>
        NaOH 0,1 M
      </text>
      <path d="M220,225 L220,240 L190,285 Q186,292 196,292 L284,292 Q294,292 290,285 L260,240 L260,225" fill="none" stroke={C.ink} strokeWidth={1.6} />
      <path d="M200,272 L280,272 L290,285 Q294,292 284,292 L196,292 Q186,292 190,285 Z" fill={color} opacity={0.75} />
      <text x={330} y={280} fontSize={12} fill={C.muted}>
        10 mL HCl 0,2 M
      </text>
    </g>
  );
}

export default function L21Neutralizacion() {
  const [state, setState] = useNotebookState("fq4-21", INITIAL, validate);
  const result = state.checked ? checkTitration(state.v) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Ácidos y bases",
      beats: 2,
      tutor: {
        say: ["Un ácido libera iones H⁺ en agua; una base libera iones OH⁻."],
        doubts: [{ id: "ph", label: "¿Qué mide el pH?", message: "La acidez: por debajo de 7 es ácida, 7 es neutra y por encima de 7 es básica." }],
      },
    },
    {
      title: "Neutralización",
      beats: 2,
      tutor: {
        say: ["Un ácido y una base reaccionan entre sí y dan una sal y agua."],
        doubts: [{ id: "indicador", label: "¿Para qué sirve el indicador?", message: "Cambia de color según el pH: avisa del momento en que el ácido se ha neutralizado." }],
      },
    },
    {
      title: "Valora el ácido",
      done: solved,
      tutor: {
        say: ["Deja caer NaOH desde la bureta hasta neutralizar justo el ácido del matraz."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Moles de ácido = V · M. La reacción es 1 : 1, así que hacen falta los mismos moles de base." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-21" title="Ácidos, bases y neutralización" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · H⁺ y OH⁻">Ácidos y bases</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Ácidos: HCl, H₂SO₄, el vinagre. Bases: NaOH, el amoníaco, la lejía.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La escala de pH va de 0 a 14: el zumo de limón ronda 2 y la lejía, 13.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escala de pH">
                    {Array.from({ length: 15 }, (_, i) => (
                      <g key={i}>
                        <rect x={30 + i * 28} y={140} width={28} height={36} fill={i < 7 ? indicatorColor("acida") : i === 7 ? indicatorColor("neutra") : indicatorColor("basica")} opacity={0.25 + Math.abs(i - 7) / 10} />
                        <text x={44 + i * 28} y={196} textAnchor="middle" fontSize={11} fill={C.ink}>
                          {i}
                        </text>
                      </g>
                    ))}
                    {beat >= 1 && (
                      <>
                        <text x={100} y={125} textAnchor="middle" fontSize={13} fill={C.ink}>
                          limón
                        </text>
                        <text x={408} y={125} textAnchor="middle" fontSize={13} fill={C.ink}>
                          lejía
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · ácido + base → sal + agua">Neutralización</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\text{HCl} + \text{NaOH} \rightarrow \text{NaCl} + \text{H}_2\text{O}" />
                    <p>En el fondo, H⁺ + OH⁻ → H₂O.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En una <strong>valoración</strong> se añade base gota a gota hasta que los moles de OH⁻ igualan a los de H⁺: el punto de equivalencia.</p>
                    <Note tone="blue">Moles = volumen (L) · molaridad. Con mL y M salen milimoles.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Bureta sobre un matraz">
                    <Titration v={beat >= 1 ? 20 : 0} color={indicatorColor(beat >= 1 ? "neutra" : "acida")} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Valora el ácido</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En el matraz hay 10 mL de HCl 0,2 M con azul de bromotimol. ¿Cuánto NaOH 0,1 M hay que añadir para neutralizarlo justo?</p>
                <p className="nb-caption">Arrastra el punto de la escala de la bureta. El indicador está amarillo en ácido, verde en neutro y azul en básico.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: volumen de base para neutralizar el ácido">
                  <Titration v={state.v} color={indicatorColor(medium(state.v))} />
                  <Scale x0={90} y={20} width={200} min={0} max={40} step={5} value={state.v} label="NaOH" unit="mL" color={C.curve} onChange={(v) => setState((s) => (s.v === v ? s : { v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
