"use client";

import { useRef } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";

import { hsub } from "../svg-sub";
import { SateliteOrbitaSketch, TierraSketch } from "./tema9-sketches";
/** Física y Química 4.º ESO · 09 Fuerzas gravitatorias · 3. Órbitas y satélites. */

/** Reto: un satélite a r₀ tarda 2 h en dar la vuelta. ¿A qué radio tarda 16 h? T² ∝ r³ → r = 4 r₀. */
export const T0 = 2;
export const TARGET_T = 16;

type State = { r: number; checked: boolean };
const INITIAL: State = { r: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.r === "number" && Number.isInteger(s.r * 2) && s.r >= 1 && s.r <= 6;
  return { r: ok ? (s.r as number) : 2, checked: s.checked === true };
};

/** Periodo (h) a radio r (en múltiplos de r₀), con T² ∝ r³; redondeado a milésimas. */
export const periodAt = (r: number) => Math.round(T0 * Math.pow(r, 1.5) * 1000) / 1000;

export function checkOrbit(r: number) {
  const T = periodAt(r);
  if (T === TARGET_T)
    return { ok: true, message: "Conseguido: T se multiplica por 8, así que T² se multiplica por 64, y r³ también: r = ∛64 = 4 r₀." };
  return { ok: false, message: `A ${num(r)} r₀, T = 2 · ${num(r)}^1,5 ${plainRelation(T)} h. Tiene que tardar 16 h.` };
}

const PX = 20;

export default function L40Orbitas() {
  const [state, setState] = useNotebookState("fq4-40", INITIAL, validate);
  const result = state.checked ? checkOrbit(state.r) : null;
  const solved = result?.ok === true;

  const satellite = useRef<SVGGElement>(null);
  function orbit() {
    setState((s) => ({ ...s, checked: true }));
    satellite.current?.getAnimations?.().forEach((a) => a.cancel());
    if (!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      satellite.current?.animate?.([{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }], { duration: periodAt(state.r) * 250 });
    }
  }
  const pages: NotebookPage[] = [
    {
      title: "Caer sin llegar al suelo",
      beats: 2,
      tutor: {
        say: ["Un satélite está cayendo todo el tiempo hacia la Tierra, pero va tan rápido de lado que nunca llega al suelo."],
        doubts: [
          {
            id: "flotan",
            label: "¿Por qué flotan los astronautas?",
            message: "Porque caen a la vez que la nave, con la misma aceleración. No es que no haya gravedad: a 400 km, g sigue siendo casi 9 m/s².",
          },
        ],
      },
    },
    {
      title: "Velocidad y periodo",
      beats: 2,
      tutor: {
        say: ["Cuanto más lejos está el satélite, más despacio va y más tarda en dar la vuelta."],
        doubts: [
          {
            id: "geo",
            label: "¿Qué es un satélite geoestacionario?",
            message: "Uno que tarda 24 h, como la Tierra en girar: siempre está sobre el mismo punto. Orbita a unos 36 000 km de altura.",
          },
        ],
      },
    },
    {
      title: "Sube el satélite",
      done: solved,
      tutor: {
        say: ["Un satélite a la distancia r₀ del centro de la Tierra tarda 2 h en dar una vuelta. Llévalo a la órbita en la que tarda 16 h."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Tercera ley de Kepler: T² es proporcional a r³. Si T se multiplica por 8, ¿por cuánto se multiplica r³?",
          },
        ],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-40" title="Órbitas y satélites" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; la gravedad hace de fuerza centrípeta">Caer sin llegar al suelo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="G\,\dfrac{M m}{r^2} = m\,\dfrac{v^2}{r} \;\Rightarrow\; v = \sqrt{\dfrac{G M}{r}}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>r es la distancia al centro de la Tierra: radio terrestre más altura.</p>
                    <Note tone="blue">La velocidad de la órbita no depende de la masa del satélite.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Satélite en órbita con su velocidad y la fuerza hacia la Tierra"
                  >
                    <g pointerEvents="none">
                      <rect x={22} y={14} width={436} height={288} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      {[
                        [64, 52],
                        [418, 48],
                        [398, 252],
                        [74, 246],
                        [350, 96],
                      ].map(([sx, sy], i) => (
                        <circle key={i} cx={sx} cy={sy} r={1.8} fill="#d0c6b0" />
                      ))}
                      <SateliteOrbitaSketch x={76} y={76} w={54} opacity={0.85} />
                      <TierraSketch x={240} y={162} w={76} />
                      <circle cx={240} cy={162} r={104} fill="none" stroke={C.muted} strokeDasharray="5 5" strokeWidth={1.5} />
                      <line x1={240} y1={162} x2={240} y2={58} stroke={C.muted} strokeOpacity={0.45} strokeDasharray="3 3" />
                      <rect x={222} y={54} width={11} height={8} rx={1.5} fill={`${C.curve}55`} stroke={C.ink} strokeWidth={1.2} />
                      <rect x={247} y={54} width={11} height={8} rx={1.5} fill={`${C.curve}55`} stroke={C.ink} strokeWidth={1.2} />
                      <rect x={233} y={52} width={14} height={12} rx={2.5} fill={C.ink} />
                      <Arrow x1={240} y1={58} x2={326} y2={58} color={C.curve} label="v" />
                      {beat >= 1 && (
                        <>
                          <path d="M240,70 h12 v-12" fill="none" stroke={C.muted} strokeWidth={1.2} />
                          <Arrow x1={240} y1={58} x2={240} y2={114} color={C.derivative} label="F" />
                          <rect x={92} y={268} width={296} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                          <text x={240} y={284} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
                            F ⊥ v: cambia la dirección sin cambiar la rapidez
                          </text>
                        </>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; tercera ley de Kepler">Velocidad y periodo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="T = \dfrac{2\pi r}{v} \qquad T^2 \propto r^3" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La Estación Espacial, a 400 km de altura, da una vuelta cada 92 minutos; la Luna, cada 27 días.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Órbitas cercana y lejana">
                    <g pointerEvents="none">
                      <rect x={22} y={14} width={436} height={288} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <TierraSketch x={240} y={154} w={44} />
                      <circle cx={240} cy={154} r={52} fill="none" stroke={C.derivative} strokeWidth={2} />
                      <circle cx={292} cy={154} r={4.5} fill={C.derivative} />
                      <rect
                        x={298}
                        y={143}
                        width={50}
                        height={22}
                        rx={11}
                        fill="#fffef7"
                        stroke={C.derivative}
                        strokeOpacity={0.5}
                        strokeWidth={1.1}
                      />
                      <text x={323} y={158} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                        rápida
                      </text>
                      {beat >= 1 && (
                        <>
                          <circle cx={240} cy={154} r={116} fill="none" stroke={C.muted} strokeDasharray="5 5" strokeWidth={1.6} />
                          <circle cx={356} cy={154} r={4.5} fill={C.muted} />
                          <rect x={364} y={143} width={66} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                          <text x={397} y={158} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
                            lenta
                          </text>
                        </>
                      )}
                      <rect x={122} y={268} width={236} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                      <text x={240} y={284} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                        {hsub("T² ∝ r³ · órbita más alta = periodo mayor")}
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Sube el satélite</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Un satélite a una distancia r₀ del centro de la Tierra tarda 2 h en dar la vuelta. ¿A qué distancia tarda 16 h?
                </p>
                <p className="nb-caption">
                  Arrastra el satélite para cambiar el radio. Al comprobar, verás una vuelta completa a escala de tiempo acelerada. Cada segundo
                  representa 4 horas.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={orbit} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: radio de la órbita de 16 horas">
                  <g pointerEvents="none">
                    <rect x={22} y={8} width={436} height={268} rx={15} fill="#edf4fa" stroke="#d9d0be" strokeWidth={1.4} />
                    <rect x={34} y={20} width={96} height={24} rx={12} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.1} />
                    <text x={82} y={36} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={solved ? C.tangent : C.ink}>
                      {hsub(`r = ${num(state.r)} r₀`)}
                    </text>
                    <TierraSketch x={240} y={140} w={28} />
                    <circle cx={240} cy={140} r={PX} fill="none" stroke={C.muted} strokeDasharray="3 4" />
                    <circle cx={240} cy={140} r={state.r * PX} fill="none" stroke={solved ? C.tangent : C.derivative} strokeWidth={2.2} />
                    <path d={`M240 140h${state.r * PX}`} stroke={C.ink} strokeDasharray="4 4" />
                    <g ref={satellite} style={{ transformOrigin: "240px 140px" }}>
                      <g transform={`translate(${240 + state.r * PX} 140)`} stroke={C.ink} strokeWidth="1.5">
                        <path d="M0 -21V21" />
                        {[-21, 10].map((y) => (
                          <g key={y}>
                            <rect x="-7" y={y} width="14" height="11" rx="1" fill="#426994" />
                            <path d={`M0 ${y}v11M-7 ${y + 5.5}h14`} stroke="#9cd0ea" strokeWidth="1" />
                          </g>
                        ))}
                        <rect x="-8" y="-8" width="16" height="16" rx="3" fill="#ffcb68" />
                      </g>
                    </g>
                    <text x="240" y="303" textAnchor="middle" fill={solved ? C.tangent : C.ink} fontSize="16">
                      {hsub(`Órbita de referencia · 2 h     /     T ${plainRelation(periodAt(state.r))} h`)}
                    </text>
                  </g>
                  <g opacity={state.checked ? 0.35 : 1}>
                    <DraggablePoint
                      x={240 + state.r * PX}
                      y={140}
                      step={PX / 2}
                      label={`Radio orbital de ${num(state.r)} veces el inicial`}
                      color={C.derivative}
                      hitArea={{ x: 230 + state.r * PX, y: 117, width: 20, height: 46 }}
                      onMove={(x) => {
                        const r = Math.max(1, Math.min(6, Math.round(((x - 240) * 2) / PX) / 2));
                        if (r !== state.r) {
                          satellite.current?.getAnimations?.().forEach((a) => a.cancel());
                          setState({ r, checked: false });
                        }
                      }}
                    />
                  </g>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
