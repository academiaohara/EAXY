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

/** Física 2.º Bachillerato · 2 Campo eléctrico · 4. Trabajo y energía de cargas en un campo. */

/** Reto (e = 1,6 · 10⁻¹⁹ C, mₑ = 9 · 10⁻³¹ kg): un electrón parte del reposo y se acelera con una diferencia de potencial ΔV.
 *  e·ΔV = ½·m·v² → para v = 4 · 10⁶ m/s, ΔV = 9 · 10⁻³¹ · 1,6 · 10¹³ / (2 · 1,6 · 10⁻¹⁹) = 45 V. */
export const V_MIN = 0;
export const V_MAX = 100;
export const V_STEP = 5;
export const TARGET = 4;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: V_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger(s.v / V_STEP) && s.v >= V_MIN && s.v <= V_MAX;
  return { v: ok ? (s.v as number) : V_MIN, checked: s.checked === true };
};

/** Velocidad final del electrón acelerado con ΔV voltios, en 10⁶ m/s. */
export const finalSpeed = (dv: number) => round6(Math.sqrt((2 * E_CHARGE * dv) / E_MASS) / 1e6);

export function checkSpeed(dv: number) {
  const v = finalSpeed(dv);
  if (v === TARGET)
    return { ok: true, message: "Conseguido: con 45 V el campo hace W = e·ΔV = 7,2 · 10⁻¹⁸ J, que es su energía cinética: 45 eV. Despejando, v = √(2·e·ΔV / m) = 4 · 10⁶ m/s." };
  return { ok: false, message: `Con ${dv} V el electrón llega a ${v === 0 ? "0" : `unos ${num(v)} · 10⁶`} m/s: ${v < TARGET ? "sube la tensión" : "te has pasado"}.` };
}

export default function L10Acelerar() {
  const [state, setState] = useNotebookState("fis2b-10", INITIAL, validate);
  const result = state.checked ? checkSpeed(state.v) : null;
  const solved = result?.ok === true;
  const v = finalSpeed(state.v);

  const pages: NotebookPage[] = [
    {
      title: "El campo cambia la energía cinética",
      beats: 3,
      tutor: {
        say: ["Si solo actúa la fuerza eléctrica, lo que pierde la carga de energía potencial lo gana de energía cinética."],
        doubts: [{ id: "electron", label: "¿Por qué el electrón va hacia potenciales mayores?", message: "Porque su carga es negativa: su energía potencial q·V baja cuando V sube. Una carga positiva haría lo contrario." }],
      },
    },
    {
      title: "El electronvoltio",
      beats: 2,
      tutor: {
        say: ["Para partículas, el julio es enorme. Se usa el electronvoltio: la energía que gana un electrón al cruzar 1 V."],
        doubts: [{ id: "uso", label: "¿Dónde se usa?", message: "En física atómica, nuclear y de partículas: un fotón visible tiene unos 2 eV; una desintegración nuclear, millones de eV (MeV)." }],
      },
    },
    {
      title: "Acelera el electrón",
      done: solved,
      tutor: {
        say: ["Elige la tensión entre las placas para que el electrón salga a 4 · 10⁶ m/s."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "e·ΔV = ½·m·v². Despeja ΔV con m = 9 · 10⁻³¹ kg y e = 1,6 · 10⁻¹⁹ C." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-10" title="Trabajo y energía de cargas" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; q·ΔV = −ΔEc">El campo cambia la energía cinética</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El trabajo del campo sobre una carga que va de A a B es q·(V(A) − V(B)). Si es la única fuerza, ese trabajo es la variación de energía cinética.</p>
                    <Formula tex="q\,(V_A - V_B) = \Delta E_c" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Una carga positiva se acelera hacia potenciales menores, siguiendo las líneas de campo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Un electrón se acelera hacia potenciales mayores: va del polo negativo al positivo.</p>
                    <Formula tex="e\,\Delta V = \tfrac12\,m\,v^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Protón y electrón acelerados entre dos placas">
                    <rect x={100} y={60} width={10} height={200} fill={C.derivative} />
                    <rect x={370} y={60} width={10} height={200} fill={C.curve} />
                    <text x={105} y={50} textAnchor="middle" fontSize={14} fill={C.derivative}>+</text>
                    <text x={375} y={50} textAnchor="middle" fontSize={14} fill={C.curve}>−</text>
                    {[100, 160, 220].map((y) => <Arrow key={y} x1={120} y1={y} x2={360} y2={y} color={C.muted} width={1} />)}
                    {beat >= 1 && <circle cx={180} cy={130} r={7} fill={C.derivative} />}
                    {beat >= 1 && <Arrow x1={190} y1={130} x2={260} y2={130} color={C.derivative} label="protón" labelSide="above" width={2.5} />}
                    {beat >= 2 && <circle cx={300} cy={190} r={6} fill={C.curve} />}
                    {beat >= 2 && <Arrow x1={290} y1={190} x2={220} y2={190} color={C.curve} label="electrón" labelSide="below" width={2.5} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; 1 eV = 1,6 · 10⁻¹⁹ J">El electronvoltio</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un electrón que cruza una diferencia de potencial de 1 V gana una energía de 1 electronvoltio.</p>
                    <Formula tex="1\ \mathrm{eV} = 1{,}6\cdot 10^{-19}\ \mathrm{J}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Así, con ΔV voltios gana ΔV electronvoltios, sea cual sea la masa de la partícula. La velocidad sí depende de la masa.</p>
                    <Note tone="blue">Un protón con 45 eV va unas 43 veces más despacio que un electrón con 45 eV.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escalera de energías en electronvoltios">
                    {[
                      { y: 250, t: "1 eV: un electrón cruza una pila de 1 V" },
                      { y: 190, t: "2 eV: un fotón de luz visible" },
                      { y: 130, t: "13,6 eV: arrancar el electrón del hidrógeno" },
                      { y: 70, t: "1 MeV: una desintegración nuclear" },
                    ].map((s, i) => (beat >= 1 || i < 2 ? (
                      <g key={s.y}>
                        <line x1={60} x2={100} y1={s.y} y2={s.y} stroke={C.point} strokeWidth={3} />
                        <text x={112} y={s.y + 4} fontSize={12} fill={C.ink}>{s.t}</text>
                      </g>
                    ) : null))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Acelera el electrón</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un electrón sale del reposo junto a la placa negativa. Elige la tensión entre las placas para que llegue a la positiva a 4 · 10⁶ m/s (e = 1,6 · 10⁻¹⁹ C; mₑ = 9 · 10⁻³¹ kg).</p>
                <p className="nb-caption">Arrastra el punto de la escala de tensión. La flecha es la velocidad con la que sale.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: tensión que acelera un electrón hasta la velocidad pedida">
                  <rect x={80} y={70} width={10} height={160} fill={C.curve} />
                  <rect x={300} y={70} width={10} height={70} fill={C.derivative} />
                  <rect x={300} y={160} width={10} height={70} fill={C.derivative} />
                  <text x={85} y={60} textAnchor="middle" fontSize={14} fill={C.curve}>−</text>
                  <text x={305} y={60} textAnchor="middle" fontSize={14} fill={C.derivative}>+</text>
                  <line x1={100} y1={150} x2={300} y2={150} stroke={C.muted} strokeDasharray="4 4" />
                  <circle cx={100} cy={150} r={6} fill={C.curve} />
                  <circle cx={330} cy={150} r={6} fill={solved ? C.tangent : C.curve} />
                  <Arrow x1={338} y1={150} x2={338 + v * 20} y2={150} color={solved ? C.tangent : C.point} width={2.5} />
                  <text x={195} y={262} textAnchor="middle" fontSize={12} fill={C.ink}>{`ΔV = ${state.v} V`}</text>
                  <text x={460} y={24} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>
                    {v === 0 ? "v = 0" : `v ${plainRelation(v)} · 10⁶ m/s`}
                  </text>
                  <text x={460} y={44} textAnchor="end" fontSize={12} fill={C.muted}>{`Ec = ${state.v} eV`}</text>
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
