"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { round6 } from "./gravedad";
import { E_CHARGE, E_MASS } from "./electrico";

/** Física 2.º Bachillerato · 2 Campo eléctrico · 5. Cargas en campos uniformes. */

/** Reto: un electrón entra a v₀ = 2 · 10⁷ m/s por el centro de dos placas de L = 10 cm separadas d = 2 cm.
 *  a = e·V / (m·d); t = L / v₀ = 5 · 10⁻⁹ s; y = ½·a·t². Sale rozando el borde (y = 1 cm) con V = 90 V. */
export const V0 = 2e7;
export const L = 0.1;
export const GAP = 0.02;
export const V_MIN = 0;
export const V_MAX = 150;
export const V_STEP = 10;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: V_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger(s.v / V_STEP) && s.v >= V_MIN && s.v <= V_MAX;
  return { v: ok ? (s.v as number) : V_MIN, checked: s.checked === true };
};

/** Aceleración del electrón entre las placas con tensión V, en m/s². */
const accel = (v: number) => (E_CHARGE * v) / (E_MASS * GAP);
/** Desviación (cm) al final de las placas, sin contar el choque. */
export const deflection = (v: number) => round6(0.5 * accel(v) * (L / V0) ** 2 * 100);
/** Distancia (cm) recorrida entre las placas antes de chocar; L·100 si sale. */
export const hitAt = (v: number) => {
  const y = deflection(v);
  return y <= 1 ? L * 100 : round6(L * 100 * Math.sqrt(1 / y));
};

export function checkGraze(v: number) {
  const y = deflection(v);
  if (y === 1)
    return { ok: true, message: "Conseguido: con 90 V, a = e·V / (m·d) = 8 · 10¹⁴ m/s² y el electrón tarda t = L / v₀ = 5 · 10⁻⁹ s en cruzar. Se desvía ½·a·t² = 1 cm: sale rozando el borde de la placa." };
  if (y > 1) return { ok: false, message: `Con ${v} V el electrón choca con la placa positiva a ${num(hitAt(v), 1)} cm de la entrada: baja la tensión.` };
  return { ok: false, message: `Con ${v} V sale desviado ${y === 0 ? "0" : `unos ${num(y)}`} cm, lejos del borde: sube la tensión.` };
}

/** Dibujo del reto: placas de x = 100 a 340 (1 cm = 24 px en horizontal); en vertical, 1 cm = 50 px (ampliado). */
const XA = 100;
const HX = 24;
const YC = 150;
const VY = 50;

export default function L11Desviacion() {
  const [state, setState] = useNotebookState("fis2b-11", INITIAL, validate);
  const result = state.checked ? checkGraze(state.v) : null;
  const solved = result?.ok === true;
  const y = deflection(state.v);
  const xEnd = hitAt(state.v);
  const exits = y <= 1;
  const path = Array.from({ length: 41 }, (_, i) => {
    const x = (xEnd * i) / 40;
    const dy = y * (x / 10) ** 2;
    return `${i ? "L" : "M"}${(XA + x * HX).toFixed(1)},${(YC - dy * VY).toFixed(1)}`;
  }).join(" ");
  // Tras las placas, sigue en línea recta con la pendiente de salida (dy/dx = 2·y / 10 cm).
  const slope = (2 * y) / 10;
  const outX = 440;
  const outY = YC - (y + slope * ((outX - (XA + 10 * HX)) / HX)) * VY;

  const pages: NotebookPage[] = [
    {
      title: "Carga en un campo uniforme",
      beats: 3,
      tutor: {
        say: ["Entre dos placas el campo es uniforme: la fuerza sobre la carga es constante, como el peso cerca del suelo."],
        doubts: [{ id: "peso", label: "¿No se tiene en cuenta el peso del electrón?", message: "Es despreciable: su peso es unos 10⁻²⁹ N, y la fuerza eléctrica con pocos voltios es de 10⁻¹⁶ N o más." }],
      },
    },
    {
      title: "Aplicaciones",
      beats: 3,
      tutor: {
        say: ["Desviar cargas con campos eléctricos ha servido para dibujar imágenes, imprimir y medir la carga del electrón."],
        doubts: [{ id: "millikan", label: "¿Cómo se midió la carga del electrón?", message: "Millikan equilibró gotitas de aceite cargadas entre dos placas: q·E = m·g. Todas las cargas resultaron múltiplos de 1,6 · 10⁻¹⁹ C." }],
      },
    },
    {
      title: "Que salga rozando",
      done: solved,
      tutor: {
        say: ["Ajusta la tensión de las placas para que el electrón salga justo rozando el borde de la placa positiva."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Como un tiro horizontal: x = v₀·t e y = ½·a·t², con a = e·V / (m·d). Debe ser y = 1 cm cuando x = 10 cm." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-11" title="Cargas en campos uniformes" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; a = q·E / m">Carga en un campo uniforme</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La fuerza q·E es constante, así que la aceleración también.</p>
                    <Formula tex="\vec a = \dfrac{q\,\vec E}{m} \qquad E = \dfrac{V}{d}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si la carga entra paralela al campo, hace un movimiento rectilíneo uniformemente acelerado.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si entra perpendicular, la trayectoria es una parábola, como un tiro horizontal.</p>
                    <Formula tex="x = v_0\,t \qquad y = \tfrac12\,a\,t^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Electrón que entra entre dos placas y describe una parábola">
                    <rect x={120} y={70} width={240} height={8} fill={C.derivative} />
                    <rect x={120} y={232} width={240} height={8} fill={C.curve} />
                    <text x={110} y={80} textAnchor="end" fontSize={14} fill={C.derivative}>+</text>
                    <text x={110} y={242} textAnchor="end" fontSize={14} fill={C.curve}>−</text>
                    {[160, 240, 320].map((x) => <Arrow key={x} x1={x} y1={90} x2={x} y2={222} color={C.muted} width={1} />)}
                    <text x={330} y={160} fontSize={12} fill={C.muted}>E</text>
                    {beat >= 2 && <path d="M60,155 L120,155 Q240,155 360,95" fill="none" stroke={C.point} strokeWidth={2.5} />}
                    {beat >= 2 && <circle cx={60} cy={155} r={6} fill={C.curve} />}
                    {beat >= 2 && <text x={60} y={180} textAnchor="middle" fontSize={11} fill={C.curve}>electrón</text>}
                    {beat >= 1 && beat < 2 && <Arrow x1={240} y1={200} x2={240} y2={110} color={C.point} label="se acelera" labelSide="right" width={2.5} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; desviar cargas">Aplicaciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Tubo de rayos catódicos y osciloscopio:</strong> dos pares de placas desvían el haz de electrones en horizontal y en vertical para dibujar en la pantalla.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Impresora de chorro de tinta:</strong> las gotas se cargan y unas placas las dirigen al papel o al recogedor.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Experimento de Millikan:</strong> el campo equilibra el peso de gotitas cargadas, y de ahí sale su carga.</p>
                    <Note tone="blue">q·E = m·g → q = m·g·d / V.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tubo de rayos catódicos con cañón, placas y pantalla">
                    <rect x={40} y={140} width={60} height={30} rx={4} fill={`${C.muted}33`} stroke={C.muted} />
                    <text x={70} y={190} textAnchor="middle" fontSize={11} fill={C.muted}>cañón</text>
                    <rect x={160} y={118} width={90} height={6} fill={C.derivative} />
                    <rect x={160} y={186} width={90} height={6} fill={C.curve} />
                    <text x={205} y={210} textAnchor="middle" fontSize={11} fill={C.ink}>placas</text>
                    <line x1={420} y1={50} x2={420} y2={270} stroke={C.ink} strokeWidth={4} />
                    <text x={420} y={290} textAnchor="middle" fontSize={11} fill={C.ink}>pantalla</text>
                    <path d="M100,155 L160,155 Q205,155 250,140 L420,88" fill="none" stroke={C.point} strokeWidth={2} />
                    <circle cx={420} cy={88} r={5} fill={C.point} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Que salga rozando</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un electrón entra a 2 · 10⁷ m/s por el centro de dos placas de 10 cm separadas 2 cm. Elige la tensión entre las placas para que salga justo rozando el borde de la placa positiva (e = 1,6 · 10⁻¹⁹ C; mₑ = 9 · 10⁻³¹ kg).</p>
                <p className="nb-caption">Arrastra el punto de la escala de tensión. La escala vertical del dibujo está ampliada.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: tensión para que el electrón salga rozando la placa">
                  <rect x={XA} y={YC - VY - 6} width={10 * HX} height={6} fill={C.derivative} />
                  <rect x={XA} y={YC + VY} width={10 * HX} height={6} fill={C.curve} />
                  <text x={XA - 8} y={YC - VY + 2} textAnchor="end" fontSize={14} fill={C.derivative}>+</text>
                  <text x={XA - 8} y={YC + VY + 8} textAnchor="end" fontSize={14} fill={C.curve}>−</text>
                  <line x1={40} x2={XA} y1={YC} y2={YC} stroke={C.point} strokeWidth={2.5} />
                  <path d={path} fill="none" stroke={solved ? C.tangent : C.point} strokeWidth={2.5} />
                  {exits && <line x1={XA + 10 * HX} y1={YC - y * VY} x2={outX} y2={Math.max(20, outY)} stroke={solved ? C.tangent : C.point} strokeWidth={2} strokeDasharray="5 4" />}
                  {!exits && <circle cx={XA + xEnd * HX} cy={YC - VY} r={6} fill={C.derivative} />}
                  <circle cx={40} cy={YC} r={6} fill={C.curve} />
                  <text x={40} y={YC + 24} textAnchor="middle" fontSize={11} fill={C.curve}>e⁻</text>
                  <text x={XA + 5 * HX} y={YC + VY + 28} textAnchor="middle" fontSize={11} fill={C.muted}>10 cm</text>
                  <text x={460} y={24} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>
                    {exits ? `desviación al salir ${plainRelation(y)} cm` : "choca con la placa"}
                  </text>
                  <Scale x0={180} y={300} width={180} min={V_MIN} max={V_MAX} step={V_STEP} value={state.v} label="tensión" unit="V" color={C.point} onChange={(n) => setState((s) => (s.v === n ? s : { v: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
