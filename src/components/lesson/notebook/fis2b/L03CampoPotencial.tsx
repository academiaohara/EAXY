"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { GM_EARTH, miles, round6 } from "./gravedad";

/** Física 2.º Bachillerato · 1 Campo gravitatorio · 3. Relación entre campo y potencial. */

/** Reto (G·M = 4 · 10¹⁴ m³/s²): en la curva V(r) de la Tierra, la pendiente es g = G·M / r².
 *  g = 1 m/s² → r² = 4 · 10¹⁴ → r = 2 · 10⁷ m = 20 000 km. */
export const R_MIN = 8000;
export const R_MAX = 40000;
export const R_STEP = 2000;
export const TARGET_G = 1;

type State = { r: number; checked: boolean };
const INITIAL: State = { r: R_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.r === "number" && Number.isInteger(s.r / R_STEP) && s.r >= R_MIN && s.r <= R_MAX;
  return { r: ok ? (s.r as number) : R_MIN, checked: s.checked === true };
};

/** Potencial a r km del centro, en MJ/kg. */
export const potential = (rKm: number) => round6(-GM_EARTH / (rKm * 1000) / 1e6);
/** Intensidad del campo a r km del centro, en m/s² (la pendiente de V(r)). */
export const fieldAt = (rKm: number) => round6(GM_EARTH / (rKm * 1000) ** 2);

export function checkSlope(r: number) {
  const g = fieldAt(r);
  if (g === TARGET_G)
    return { ok: true, message: "Conseguido: a 20 000 km la curva sube 1 J/kg por cada metro, g = G·M / r² = 4 · 10¹⁴ / (2 · 10⁷)² = 1 m/s². Allí el potencial vale −20 MJ/kg." };
  return { ok: false, message: `A ${miles(r)} km la pendiente es g ${plainRelation(g)} m/s²: ${g > TARGET_G ? "demasiado empinada, aléjate" : "demasiado suave, acércate"}.` };
}

/** Ejes de la gráfica V(r): r de 0 a 40 000 km, V de 0 a −70 MJ/kg. */
const X0 = 60;
const Y0 = 50;
const XS = 390 / 40000;
const YS = 210 / 70;
const px = (rKm: number) => X0 + rKm * XS;
const py = (v: number) => Y0 - v * YS;
const curve = Array.from({ length: 68 }, (_, i) => {
  const r = 6400 + i * 500;
  return `${i ? "L" : "M"}${px(r).toFixed(1)},${py(potential(r)).toFixed(1)}`;
}).join(" ");

/** Tramo de la recta tangente en r0 (±6000 km). */
const tangent = (r0: number) => {
  const slope = GM_EARTH / 1e6 / 1000 / (r0 * r0); // MJ/kg por km
  const v0 = potential(r0);
  const a = r0 - 6000;
  const b = r0 + 6000;
  return { x1: px(a), y1: py(v0 + slope * (a - r0)), x2: px(b), y2: py(v0 + slope * (b - r0)) };
};

export default function L03CampoPotencial() {
  const [state, setState] = useNotebookState("fis2b-03", INITIAL, validate);
  const result = state.checked ? checkSlope(state.r) : null;
  const solved = result?.ok === true;
  const t = tangent(state.r);
  const g = fieldAt(state.r);

  const pages: NotebookPage[] = [
    {
      title: "El campo es la pendiente del potencial",
      beats: 3,
      tutor: {
        say: ["Campo y potencial describen lo mismo. El campo dice cuánto cambia el potencial al moverse: es su pendiente cambiada de signo."],
        doubts: [{ id: "signo", label: "¿Por qué el signo menos?", message: "El potencial crece al alejarse, pero el campo apunta hacia dentro: hacia donde el potencial baja." }],
      },
    },
    {
      title: "Cerca de la superficie",
      beats: 3,
      tutor: {
        say: ["En unos pocos kilómetros la curva casi es una recta. Ahí vuelve a aparecer la fórmula de siempre, Ep = m·g·h."],
        doubts: [{ id: "limite", label: "¿Hasta qué altura vale m·g·h?", message: "Mientras h sea pequeña frente al radio terrestre. A 640 km, el 10 % del radio, g ya ha bajado casi un 20 %." }],
      },
    },
    {
      title: "Busca la pendiente",
      done: solved,
      tutor: {
        say: ["Mueve el punto por la curva del potencial hasta el sitio donde la pendiente da un campo de 1 m/s²."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "g = G·M / r². Con G·M = 4 · 10¹⁴, busca el r que da r² = 4 · 10¹⁴ m²." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-03" title="Relación entre campo y potencial" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; g = −dV / dr">El campo es la pendiente del potencial</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Al alejarse una distancia dr, el potencial cambia dV = −g·dr. Despejando:</p>
                    <Formula tex="g = -\dfrac{dV}{dr}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cerca del astro la curva V(r) es empinada: campo intenso. Lejos se aplana: campo débil.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En tres dimensiones el campo es el gradiente del potencial con el signo cambiado: apunta hacia donde V baja más deprisa.</p>
                    <Formula tex="\vec g = -\nabla V" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curva del potencial gravitatorio con dos tangentes">
                    <line x1={X0} y1={Y0} x2={460} y2={Y0} stroke={C.muted} />
                    <line x1={X0} y1={30} x2={X0} y2={280} stroke={C.muted} />
                    <text x={456} y={42} textAnchor="end" fontSize={12} fill={C.muted}>r</text>
                    <text x={X0 + 6} y={40} fontSize={12} fill={C.muted}>V</text>
                    <path d={curve} fill="none" stroke={C.curve} strokeWidth={3} />
                    {beat >= 1 && (() => {
                      const a = tangent(9000);
                      const b = tangent(30000);
                      return (
                        <>
                          <line {...a} stroke={C.derivative} strokeWidth={2.5} />
                          <line {...b} stroke={C.tangent} strokeWidth={2.5} />
                          <text x={a.x1 + 16} y={a.y1 - 4} fontSize={12} fill={C.derivative}>empinada: g grande</text>
                          <text x={b.x2} y={b.y2 + 30} textAnchor="end" fontSize={12} fill={C.tangent}>suave: g pequeño</text>
                        </>
                      );
                    })()}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; ΔV ≈ g·h">Cerca de la superficie</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si subes una altura h pequeña frente al radio R, la curva V(r) es casi una recta de pendiente g₀.</p>
                    <Formula tex="\Delta V \approx g_0\,h" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Multiplicando por la masa sale la energía potencial de los cursos anteriores.</p>
                    <Formula tex="\Delta E_p \approx m\,g_0\,h" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Para un satélite o una sonda, h ya no es pequeña: hay que usar la expresión exacta.</p>
                    <Note tone="blue">ΔEp = G·M·m · (1 / R − 1 / r).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La curva del potencial y su recta tangente en la superficie">
                    <line x1={X0} y1={Y0} x2={460} y2={Y0} stroke={C.muted} />
                    <line x1={X0} y1={30} x2={X0} y2={280} stroke={C.muted} />
                    <path d={curve} fill="none" stroke={C.curve} strokeWidth={3} />
                    <circle cx={px(6400)} cy={py(potential(6400))} r={5} fill={C.ink} />
                    <text x={px(6400) + 8} y={py(potential(6400)) + 16} fontSize={12} fill={C.ink}>superficie</text>
                    {(() => {
                      const a = tangent(6400);
                      return <line x1={px(6400)} y1={py(potential(6400))} x2={a.x2} y2={a.y2} stroke={C.derivative} strokeWidth={2.5} strokeDasharray={beat >= 2 ? "5 5" : undefined} />;
                    })()}
                    {beat >= 2 && <text x={px(14000)} y={py(potential(6400)) - 40} fontSize={12} fill={C.derivative}>la recta se separa de la curva</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Busca la pendiente</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La curva es el potencial de la Tierra (G·M = 4 · 10¹⁴ m³/s²). Lleva el punto al lugar donde la pendiente de la curva da un campo de 1 m/s².</p>
                <p className="nb-caption">Arrastra el punto de la escala. La recta es la tangente a la curva en ese punto.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: punto de la curva del potencial con pendiente de un metro por segundo al cuadrado">
                  <line x1={X0} y1={Y0} x2={460} y2={Y0} stroke={C.muted} />
                  <line x1={X0} y1={30} x2={X0} y2={262} stroke={C.muted} />
                  <text x={456} y={42} textAnchor="end" fontSize={12} fill={C.muted}>r</text>
                  <text x={X0 - 6} y={py(-60) + 4} textAnchor="end" fontSize={11} fill={C.muted}>−60</text>
                  <text x={X0 - 6} y={py(-30) + 4} textAnchor="end" fontSize={11} fill={C.muted}>−30</text>
                  <text x={X0 + 6} y={40} fontSize={12} fill={C.muted}>V (MJ/kg)</text>
                  <path d={curve} fill="none" stroke={C.curve} strokeWidth={3} />
                  <defs>
                    <clipPath id="fis2b03-clip">
                      <rect x={X0} y={0} width={420} height={266} />
                    </clipPath>
                  </defs>
                  <line {...t} stroke={solved ? C.tangent : C.derivative} strokeWidth={2.5} clipPath="url(#fis2b03-clip)" />
                  <circle cx={px(state.r)} cy={py(potential(state.r))} r={6} fill={solved ? C.tangent : C.point} />
                  <text x={460} y={24} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>
                    {`V ${plainRelation(potential(state.r))} MJ/kg; pendiente g ${plainRelation(g)} m/s²`}
                  </text>
                  <Scale x0={180} y={300} width={180} min={R_MIN} max={R_MAX} step={R_STEP} value={state.r} label="distancia al centro" unit="km" color={C.point} onChange={(v) => setState((s) => (s.r === v ? s : { r: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
