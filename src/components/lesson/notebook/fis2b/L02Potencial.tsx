"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { GM_EARTH, miles, round6 } from "./gravedad";

/** Física 2.º Bachillerato · 1 Campo gravitatorio · 2. Potencial y energía potencial. */

/** Reto (G·M = 4 · 10¹⁴ m³/s²): una sonda de 100 kg está en A, a 20 000 km del centro de la Tierra.
 *  Ep = −G·M·m / r → Ep(A) = −2 · 10⁹ J. El campo hace W = Ep(A) − Ep(B) = +2 · 10⁹ J si Ep(B) = −4 · 10⁹ J → r_B = 10 000 km. */
export const PROBE = 100;
export const R_A = 20000;
export const R_MIN = 8000;
export const R_MAX = 40000;
export const R_STEP = 2000;
export const TARGET = 2;

type State = { r: number; checked: boolean };
const INITIAL: State = { r: R_A, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.r === "number" && Number.isInteger(s.r / R_STEP) && s.r >= R_MIN && s.r <= R_MAX;
  return { r: ok ? (s.r as number) : R_A, checked: s.checked === true };
};

/** Energía potencial de la sonda a r km del centro, en 10⁹ J. */
export const potentialEnergy = (rKm: number) => round6(-(GM_EARTH * PROBE) / (rKm * 1000) / 1e9);
/** Trabajo del campo al llevar la sonda de A a B, en 10⁹ J. */
export const fieldWork = (rB: number) => round6(potentialEnergy(R_A) - potentialEnergy(rB));

export function checkWork(rB: number) {
  const w = fieldWork(rB);
  if (w === TARGET)
    return { ok: true, message: "Conseguido: a 10 000 km, Ep = −4 · 10⁹ J. El campo hace W = Ep(A) − Ep(B) = −2 − (−4) = +2 · 10⁹ J: la sonda cae hacia la Tierra y pierde energía potencial." };
  if (w <= 0)
    return { ok: false, message: `Llevando la sonda a ${miles(rB)} km el campo hace ${w === 0 ? "un trabajo nulo" : "un trabajo negativo"}: para que el campo haga trabajo positivo, la sonda tiene que acercarse a la Tierra.` };
  return { ok: false, message: `A ${miles(rB)} km el campo hace W ${plainRelation(w)} · 10⁹ J: ${w < TARGET ? "acércala más" : "te has acercado demasiado"}.` };
}

/** Dibujo del reto: Tierra en (130, 150), 1 px = 200 km. */
const E = { x: 130, y: 150 };
const S = 200;

export default function L02Potencial() {
  const [state, setState] = useNotebookState("fis2b-02", INITIAL, validate);
  const result = state.checked ? checkWork(state.r) : null;
  const solved = result?.ok === true;
  const w = fieldWork(state.r);
  const xA = E.x + R_A / S;
  const xB = E.x + state.r / S;

  const pages: NotebookPage[] = [
    {
      title: "Energía potencial gravitatoria",
      beats: 3,
      tutor: {
        say: ["Lejos de la Tierra, mgh ya no sirve: g cambia con la altura. Se usa la expresión general, que vale cero en el infinito."],
        doubts: [{ id: "signo", label: "¿Por qué es negativa?", message: "Porque el cero está en el infinito y la masa, al acercarse, pierde energía potencial. Cualquier punto a distancia finita tiene menos que cero." }],
      },
    },
    {
      title: "Potencial y equipotenciales",
      beats: 3,
      tutor: {
        say: ["El potencial es la energía potencial por kilogramo. Solo depende del punto, no de la masa que pongas."],
        doubts: [{ id: "eq", label: "¿Cuesta trabajo moverse por una equipotencial?", message: "No: si el potencial no cambia, el campo no hace trabajo. Por eso un satélite en órbita circular no gana ni pierde energía potencial." }],
      },
    },
    {
      title: "El trabajo del campo",
      done: solved,
      tutor: {
        say: ["Mueve el punto B hasta que el campo haga sobre la sonda un trabajo de +2 · 10⁹ J al ir de A a B."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "W = Ep(A) − Ep(B). En A, Ep = −2 · 10⁹ J; busca la B donde Ep valga −4 · 10⁹ J." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-02" title="Potencial y energía potencial" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; Ep = −G·M·m / r">Energía potencial gravitatoria</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La fuerza gravitatoria es conservativa: su trabajo entre dos puntos no depende del camino. Por eso se le asocia una energía potencial.</p>
                    <Formula tex="E_p = -\,G\,\dfrac{M\,m}{r}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Vale cero en el infinito y es más negativa cuanto más cerca del astro.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El trabajo del campo es lo que pierde la energía potencial. Si la masa cae, el campo hace trabajo positivo.</p>
                    <Formula tex="W_{A\to B} = E_p(A) - E_p(B) = -\Delta E_p" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curva de la energía potencial frente a la distancia">
                    <line x1={60} y1={60} x2={450} y2={60} stroke={C.muted} />
                    <line x1={60} y1={40} x2={60} y2={300} stroke={C.muted} />
                    <text x={448} y={52} textAnchor="end" fontSize={12} fill={C.muted}>r</text>
                    <text x={66} y={52} fontSize={12} fill={C.muted}>Ep</text>
                    <text x={440} y={78} textAnchor="end" fontSize={11} fill={C.muted}>0 en el infinito</text>
                    <path
                      d={Array.from({ length: 60 }, (_, i) => {
                        const r = 1 + i * 0.12;
                        return `${i ? "L" : "M"}${60 + r * 50},${60 + 220 / r}`;
                      }).join(" ")}
                      fill="none"
                      stroke={C.curve}
                      strokeWidth={3}
                    />
                    {beat >= 2 && <circle cx={60 + 4 * 50} cy={60 + 55} r={6} fill={C.point} />}
                    {beat >= 2 && <circle cx={60 + 2 * 50} cy={60 + 110} r={6} fill={C.tangent} />}
                    {beat >= 2 && <Arrow x1={256} y1={126} x2={168} y2={168} color={C.derivative} label="cae: W > 0" labelSide="below" width={2} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; V = Ep / m = −G·M / r">Potencial y equipotenciales</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El potencial gravitatorio es la energía potencial por unidad de masa. Se mide en J/kg y es un escalar: con varias masas, se suman sin vectores.</p>
                    <Formula tex="V = -\,G\,\dfrac{M}{r} \qquad V = V_1 + V_2 + \dots" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los puntos con el mismo potencial forman superficies equipotenciales: esferas alrededor de una masa puntual.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Las líneas de campo cortan las equipotenciales en ángulo recto y apuntan hacia potenciales menores.</p>
                    <Note tone="blue">W = m · (V(A) − V(B)): basta restar potenciales.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Superficies equipotenciales y líneas de campo alrededor de una masa">
                    <circle cx={240} cy={160} r={30} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />
                    <text x={240} y={165} textAnchor="middle" fontSize={13} fill={C.curve}>M</text>
                    {beat >= 1 && [60, 95, 140].map((r) => <circle key={r} cx={240} cy={160} r={r} fill="none" stroke={C.secant} strokeDasharray="5 5" />)}
                    {beat >= 1 && <text x={384} y={60} fontSize={11} fill={C.secant}>V constante</text>}
                    {beat >= 2 && [0, 60, 120, 180, 240, 300].map((deg) => {
                      const t = (deg * Math.PI) / 180;
                      return <Arrow key={deg} x1={240 + 150 * Math.cos(t)} y1={160 + 150 * Math.sin(t)} x2={240 + 40 * Math.cos(t)} y2={160 + 40 * Math.sin(t)} color={C.derivative} width={2} />;
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">El trabajo del campo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una sonda de 100 kg está en A, a 20 000 km del centro de la Tierra (G·M = 4 · 10¹⁴ m³/s²). Lleva el punto B a la distancia donde el campo hace sobre la sonda un trabajo de +2 · 10⁹ J al ir de A a B.</p>
                <p className="nb-caption">Arrastra el punto de la escala. Las líneas discontinuas son las equipotenciales de A y de B.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: distancia del punto B para que el campo haga el trabajo pedido">
                  <defs>
                    <clipPath id="fis2b02-clip">
                      <rect x={0} y={0} width={480} height={270} />
                    </clipPath>
                  </defs>
                  <g clipPath="url(#fis2b02-clip)">
                    <circle cx={E.x} cy={E.y} r={R_A / S} fill="none" stroke={C.muted} strokeDasharray="5 5" />
                    <circle cx={E.x} cy={E.y} r={state.r / S} fill="none" stroke={solved ? C.tangent : C.point} strokeDasharray="5 5" />
                  </g>
                  <circle cx={E.x} cy={E.y} r={6400 / S} fill={`${C.curve}55`} stroke={C.curve} strokeWidth={2} />
                  <circle cx={xA} cy={E.y} r={6} fill={C.ink} />
                  <text x={xA} y={E.y - 12} textAnchor="middle" fontSize={12} fill={C.ink}>A</text>
                  <circle cx={xB} cy={E.y + 30} r={6} fill={solved ? C.tangent : C.point} />
                  <text x={xB} y={E.y + 52} textAnchor="middle" fontSize={12} fill={solved ? C.tangent : C.point}>B</text>
                  <text x={460} y={24} textAnchor="end" fontSize={12} fill={C.ink}>
                    {`Ep(A) = −2 · 10⁹ J; Ep(B) ${plainRelation(potentialEnergy(state.r))} · 10⁹ J`}
                  </text>
                  <text x={460} y={44} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.derivative}>
                    {w === 0 ? "W del campo = 0" : `W del campo ${plainRelation(w)} · 10⁹ J`}
                  </text>
                  <text x={E.x} y={E.y + 4} textAnchor="middle" fontSize={10} fill={C.ink}>Tierra</text>
                  <Scale x0={180} y={300} width={180} min={R_MIN} max={R_MAX} step={R_STEP} value={state.r} label="distancia de B" unit="km" color={C.point} onChange={(v) => setState((s) => (s.r === v ? s : { r: v, checked: false }))} />                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
