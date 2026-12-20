"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { hsub } from "../svg-sub";
import { Salt } from "./laboratorio";
import { Bottle, Lemon, BuretteTap } from "./organica";

/** Física y Química 4.º ESO · 05 Reacciones químicas · 5. Ácidos, bases y neutralización. */

/** Reto: 10 mL de HCl 0,2 M se valoran con NaOH 0,1 M (HCl + NaOH → NaCl + H₂O). Punto de equivalencia: 20 mL. */
export const ACID_ML = 10;
export const ACID_M = 0.2;
export const BASE_M = 0.1;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger(s.v / 5) && s.v >= 0 && s.v <= 40;
  return { v: ok ? (s.v as number) : 0, checked: s.checked === true };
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

/** Bureta graduada con soporte, nivel y matraz con la disolución coloreada. */
function Titration({ v, color }: { v: number; color: string }) {
  const top = 56;
  const h = 138;
  const used = (v / 40) * h;
  const level = 282 - v;
  const edge = 190 + (285 - level) * 30/47;
  const med = medium(v);
  const medLabel = med === "acida" ? "disolución ácida" : med === "neutra" ? "punto neutro" : "disolución básica";
  return (
    <g pointerEvents="none">
      <line x1={196} x2={196} y1={top - 4} y2={296} stroke={C.muted} strokeWidth={2.4} strokeLinecap="round" />
      <line x1={174} x2={220} y1={296} y2={296} stroke={C.muted} strokeWidth={2.6} strokeLinecap="round" />
      <line x1={196} x2={232} y1={top + 42} y2={top + 42} stroke={C.muted} strokeWidth={2} />

      <rect x={232} y={top} width={16} height={h} fill="#fffef7" stroke={C.ink} strokeWidth={1.4} />
      <rect x={233} y={top + used} width={14} height={h - used} fill={`${C.curve}44`} />
      {[0, 10, 20, 30, 40].map((t) => (
        <g key={t}>
          <line x1={248} x2={256} y1={top + (t / 40) * h} y2={top + (t / 40) * h} stroke={C.muted} />
          <text x={260} y={top + (t / 40) * h + 3.5} fontSize={10} fill={C.muted}>
            {t}
          </text>
        </g>
      ))}
      <path d={`M236,${top + h} L240,${top + h + 14} L244,${top + h}`} fill="none" stroke={C.ink} strokeWidth={1.3} />
      <line x1={230} x2={250} y1={top + h + 4} y2={top + h + 4} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      {v > 0 && <circle cx={240} cy={top + h + 21} r={2.5} fill={C.curve} />}

      <rect x={24} y={84} width={144} height={64} rx={9} fill="#faf6ec" stroke="#d9d0be" />
      <text x={96} y={108} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.curve}>
        NaOH 0,1 M
      </text>
      <text x={96} y={132} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
        {`añadido: ${v} mL`}
      </text>

      <path d="M220,224 L220,238 L190,285 Q186,294 196,294 L284,294 Q294,294 290,285 L260,238 L260,224" fill="#fffef7" stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round" />
      <path d={`M${edge},${level} H${480-edge} L290,285 Q294,294 284,294 L196,294 Q186,294 190,285 Z`} fill={color} opacity={0.78} />

      <rect x={312} y={214} width={144} height={68} rx={9} fill="#faf6ec" stroke="#d9d0be" />
      <text x={384} y={238} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.ink}>
        10 mL HCl 0,2 M
      </text>
      <text x={384} y={264} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={med === "neutra" ? C.tangent : med === "acida" ? C.secant : C.curve}>
        {medLabel}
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
    <Notebook lessonId="fq4-21" title="Ácidos, bases y neutralización" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; H⁺ y OH⁻">Ácidos y bases</PageHeading>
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
                    <rect x={14} y={10} width={452} height={300} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={28} y={22} width={220} height={22} rx={11} fill={`${C.curve}1c`} stroke={`${C.curve}55`} />
                    <text x={138} y={37} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.curve}>
                      ESCALA DE pH · de 0 a 14
                    </text>

                    {Array.from({ length: 15 }, (_, i) => (
                      <g key={i}>
                        <rect
                          x={30 + i * 28}
                          y={144}
                          width={28}
                          height={38}
                          fill={i < 7 ? indicatorColor("acida") : i === 7 ? indicatorColor("neutra") : indicatorColor("basica")}
                          opacity={0.28 + Math.abs(i - 7) / 10}
                          stroke="#fffef7"
                          strokeWidth={0.8}
                        />
                        <text x={44 + i * 28} y={200} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                          {i}
                        </text>
                      </g>
                    ))}

                    <text x={128} y={228} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.secant}>
                      {hsub("ÁCIDO · libera H⁺")}
                    </text>
                    <text x={240} y={228} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.tangent}>
                      NEUTRO
                    </text>
                    <text x={356} y={228} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.curve}>
                      {hsub("BÁSICO · libera OH⁻")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <Lemon />
                        <text x={100} y={114} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
                          limón (pH 2)
                        </text>
                        <line x1={100} x2={100} y1={120} y2={140} stroke={C.secant} strokeWidth={1.5} />

                        <Bottle x={408} y={80} />
                        <text x={408} y={114} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
                          lejía (pH 13)
                        </text>
                        <line x1={408} x2={408} y1={120} y2={140} stroke={C.curve} strokeWidth={1.5} />

                        <rect x={70} y={252} width={340} height={36} rx={8} fill="#faf6ec" stroke="#d9d0be" />
                        <text x={240} y={275} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                          {hsub("pH < 7 ácido · pH = 7 neutro · pH > 7 básico")}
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
              <PageHeading eyebrow="Explicar; ácido + base → sal + agua">Neutralización</PageHeading>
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
                    <rect x={14} y={10} width={452} height={300} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={28} y={20} width={230} height={22} rx={11} fill={`${C.tangent}1c`} stroke={`${C.tangent}55`} />
                    <text x={143} y={35} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.tangent}>
                      {hsub("HCl + NaOH → NaCl + H₂O")}
                    </text>
                    <Salt x={426} y={48} w={36} h={36} />
                    <Titration v={beat >= 1 ? 20 : 0} color={indicatorColor(beat >= 1 ? "neutra" : "acida")} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Valora el ácido</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En el matraz hay 10 mL de HCl 0,2 M con azul de bromotimol. ¿Cuánto NaOH 0,1 M hay que añadir para neutralizarlo justo?</p>
                <p className="nb-caption">Pulsa la llave de la bureta para añadir 5 mL de base. Observa el color del indicador. Si te pasas, pulsa «Nueva muestra».</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" data-notebook-interactive aria-label="Reto: volumen de base para neutralizar el ácido">
                  <rect x={14} y={44} width={452} height={268} rx={12} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={solved ? 1.5 : 1.2} pointerEvents="none" />
                  <Titration v={state.v} color={indicatorColor(medium(state.v))} />
                  <BuretteTap volume={state.v} change={(v) => setState({v,checked:false})} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
