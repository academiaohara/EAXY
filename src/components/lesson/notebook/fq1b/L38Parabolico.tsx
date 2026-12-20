"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { hsub } from "../svg-sub";
import { PelotaTiroSketch } from "./tema9-sketches";

/** Física y Química 1.º Bachillerato · 09 Cinemática · 3. Caída libre y movimiento parabólico. */

/** Reto (g = 10 m/s²): lanzar a 20 m/s para caer en un blanco a 20√3 ≈ 34,6 m saltando un muro de 8 m a 20 m.
 *  Alcance 40·sen 2θ: 30° y 60° llegan, pero solo 60° pasa el muro. */
export const V0 = 20;
export const G = 10;
export const TARGET = 20 * Math.sqrt(3);
export const WALL_X = 20;
export const WALL_H = 8;

type State = { th: number; checked: boolean };
const INITIAL: State = { th: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.th === "number" && Number.isInteger(s.th) && s.th % 5 === 0 && s.th >= 0 && s.th <= 90;
  return { th: ok ? (s.th as number) : 0, checked: s.checked === true };
};

const rad = (deg: number) => (deg * Math.PI) / 180;
/** Altura en el dibujo de la hoja 1, a intervalos de tiempo iguales. */
const BY = (k: number) => 256 - (60 * k - 7.5 * k * k) * 1.45;
export const range = (th: number) => Math.round(((V0 * V0 * Math.sin(2 * rad(th))) / G) * 1e9) / 1e9;
export const flightTime = (th: number) => (2 * V0 * Math.sin(rad(th))) / G;
/** Altura al pasar por el muro, o null si no llega a él. */
export function heightAtWall(th: number) {
  const vx = V0 * Math.cos(rad(th));
  if (vx < 1e-9) return null;
  const t = WALL_X / vx;
  if (t > flightTime(th)) return null;
  return V0 * Math.sin(rad(th)) * t - 0.5 * G * t * t;
}

export function checkShot(th: number) {
  const hw = heightAtWall(th);
  if (hw === null) return { ok: false, message: `A ${th}°, la pelota cae antes del muro, a ${num(range(th), 1)} m.` };
  if (hw < WALL_H) return { ok: false, message: `A ${th}°, pasa por el muro a ${num(hw, 1)} m de altura y choca: el muro tiene 8 m.` };
  if (Math.abs(range(th) - TARGET) > 0.5) return { ok: false, message: `A ${th}°, salta el muro pero cae a ${num(range(th), 1)} m, no en el blanco (34,6 m).` };
  return { ok: true, message: `Conseguido: a ${th}° salta el muro a ${num(hw, 1)} m y cae a 34,6 m. A 30° llegaría igual de lejos (ángulo complementario), pero choca con el muro.` };
}

/** Ejes del reto: 8 px por metro. */
const X = (x: number) => 56 + x * 8;
const Y = (y: number) => 242 - y * 8;
const r2 = (n: number) => Number(n.toFixed(2));

function trajectory(th: number) {
  const vx = V0 * Math.cos(rad(th));
  const vy = V0 * Math.sin(rad(th));
  const hw = heightAtWall(th);
  const tEnd = hw !== null && hw < WALL_H ? WALL_X / vx : flightTime(th);
  return Array.from({ length: 41 }, (_, i) => (tEnd * i) / 40)
    .map((t, i) => `${i === 0 ? "M" : "L"}${r2(X(vx * t))},${r2(Y(vy * t - 0.5 * G * t * t))}`)
    .join(" ");
}

export default function L38Parabolico() {
  const [state, setState] = useNotebookState("fq1b-38", INITIAL, validate);
  const result = state.checked ? checkShot(state.th) : null;
  const solved = result?.ok === true;
  const hw = heightAtWall(state.th);
  const blocked = hw !== null && hw < WALL_H;

  const pages: NotebookPage[] = [
    {
      title: "Caída libre y tiro vertical",
      beats: 3,
      tutor: {
        say: ["Sin rozamiento, todo cae con la misma aceleración g, pese lo que pese."],
        doubts: [{ id: "masa", label: "¿Una piedra no cae antes que una pluma?", message: "En el aire sí, por el rozamiento. En el vacío caen a la vez: lo comprobó un astronauta en la Luna con un martillo y una pluma." }],
      },
    },
    {
      title: "Composición de movimientos",
      beats: 3,
      tutor: {
        say: ["Un tiro oblicuo son dos movimientos a la vez: uno horizontal uniforme y uno vertical acelerado."],
        doubts: [{ id: "45", label: "¿Por qué el alcance máximo es a 45°?", message: "Alcance = v₀²·sen 2θ/g, y sen 2θ vale como mucho 1, cuando 2θ = 90°." }],
      },
    },
    {
      title: "Salta el muro",
      done: solved,
      tutor: {
        say: ["Elige el ángulo de lanzamiento para que la pelota salte el muro y caiga en el blanco."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Hay dos ángulos complementarios con el mismo alcance. Solo uno sube lo bastante para pasar el muro." }],
      },
    },
  ];

  const wallStatus =
    hw === null
      ? "no llega al muro"
      : blocked
        ? `choca a ${num(hw, 1)} m`
        : `pasa a ${num(hw, 1)} m`;

  return (
    <Notebook lessonId="fq1b-38" title="Caída libre y movimiento parabólico" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; un MRUA con a = −g">Caída libre y tiro vertical</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con el eje y hacia arriba, la aceleración es −g = −9,8 m/s². Al subir, la velocidad pierde 9,8 m/s cada segundo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el punto más alto v = 0. De ahí, la altura máxima.</p>
                    <Formula tex="h_{\max} = \dfrac{v_0^2}{2g}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La bajada es simétrica: tarda lo mismo y llega con la misma rapidez con la que salió.</p>
                    <Note tone="blue">Desde el reposo y una altura h: t = √(2h/g).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pelota lanzada hacia arriba con su velocidad en cada tramo">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Tiro vertical (a = −g)
                    </text>
                    <PelotaTiroSketch x={432} y={42} w={40} />
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    {[0, 1, 2, 3, 4].map((k) => (
                      <line key={k} x1={96} x2={384} y1={BY(k)} y2={BY(k)} stroke="#efe8d8" strokeDasharray="3 3" />
                    ))}
                    <rect x={96} y={258} width={288} height={16} rx={4} fill="#efe6d2" stroke="#c8b896" />
                    {[0, 1, 2, 3].map((k) => (
                      <g key={k}>
                        <circle cx={166} cy={BY(k)} r={8.5} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={1.8} />
                        <Arrow x1={184} y1={BY(k)} x2={184} y2={BY(k) - (4 - k) * 9} color={C.curve} width={2} />
                      </g>
                    ))}
                    <text x={150} y={BY(0) + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={C.curve}>
                      sube
                    </text>
                    {beat >= 1 && (
                      <g>
                        <circle cx={240} cy={BY(4)} r={9} fill={`${C.derivative}44`} stroke={C.derivative} strokeWidth={2} />
                        <rect x={256} y={BY(4) - 12} width={144} height={22} rx={7} fill={`${C.derivative}1e`} stroke={`${C.derivative}66`} />
                        <text x={328} y={BY(4) + 3} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.derivative}>
                          v = 0 · altura máx
                        </text>
                      </g>
                    )}
                    {beat >= 2 &&
                      [3, 2, 1, 0].map((k) => (
                        <g key={`b${k}`}>
                          <circle cx={314} cy={BY(k)} r={8.5} fill={`${C.tangent}33`} stroke={C.tangent} strokeWidth={1.8} />
                          <Arrow x1={332} y1={BY(k)} x2={332} y2={BY(k) + (4 - k) * 9} color={C.tangent} width={2} />
                        </g>
                      ))}
                    {beat >= 2 && (
                      <text x={346} y={BY(0) + 4} fontSize={12} fontWeight={700} fill={C.tangent}>
                        baja
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; horizontal y vertical por separado">Composición de movimientos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En horizontal no hay aceleración: vₓ = v₀·cos θ se mantiene y la sombra avanza a saltos iguales.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En vertical es un tiro hacia arriba con v₀·sen θ y aceleración −g.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Juntos dibujan una parábola. El alcance sale del tiempo de vuelo.</p>
                    <Formula tex="x_{\max} = \dfrac{v_0^2 \sin 2\theta}{g}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tiro oblicuo descompuesto en movimiento horizontal y vertical">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={250} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={153} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Independencia de ejes en tiro oblicuo
                    </text>
                    <PelotaTiroSketch x={432} y={42} w={40} />
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <line x1={74} x2={428} y1={250} y2={250} stroke={C.ink} strokeWidth={1.6} />
                    <line x1={74} x2={74} y1={250} y2={76} stroke={C.ink} strokeWidth={1.6} />
                    {[0, 1, 2, 3, 4, 5, 6].map((k) => {
                      const x = 74 + k * 54;
                      const y = 250 - (k * 54 - 9 * k * k) * 1.8;
                      return (
                        <g key={k}>
                          {beat >= 2 && (
                            <>
                              <line x1={x} x2={x} y1={y} y2={250} stroke="#e2d7c1" strokeDasharray="2 3" />
                              <line x1={74} x2={x} y1={y} y2={y} stroke="#e2d7c1" strokeDasharray="2 3" />
                            </>
                          )}
                          <circle cx={x} cy={258} r={4.5} fill={C.curve} />
                          {beat >= 1 && <circle cx={66} cy={y} r={4.5} fill={C.derivative} />}
                          {beat >= 2 && <circle cx={x} cy={y} r={6.5} fill={`${C.tangent}55`} stroke={C.tangent} strokeWidth={1.8} />}
                        </g>
                      );
                    })}
                    {beat >= 2 && <path d="M74,250 Q236,-41 398,250" fill="none" stroke={C.tangent} strokeWidth={2.2} strokeDasharray="5 5" />}
                    <text x={428} y={278} textAnchor="end" fontSize={11.5} fontWeight={700} fill={C.curve}>
                      {hsub("MRU en x (vₓ cte)")}
                    </text>
                    {beat >= 1 && (
                      <text x={86} y={92} fontSize={11.5} fontWeight={700} fill={C.derivative}>
                        {hsub("MRUA en y (−g)")}
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Salta el muro</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Lanzas una pelota a 20 m/s desde el suelo. El blanco está a 34,6 m y a 20 m hay un muro de 8 m. Elige el ángulo para que caiga en el blanco (g = 10 m/s²).</p>
                <p className="nb-caption">Arrastra el punto de la escala de ángulo. La línea es la trayectoria de la pelota.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ángulo de lanzamiento para saltar un muro y caer en el blanco">
                  <rect x={14} y={8} width={452} height={258} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                  <rect x={24} y={15} width={226} height={22} rx={8} fill="#efe6d2" stroke="#c8b896" />
                  <text x={137} y={30} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                    {`alcance sin muro ${plainRelation(range(state.th), 1)} m`}
                  </text>
                  <rect
                    x={260}
                    y={15}
                    width={196}
                    height={22}
                    rx={8}
                    fill={blocked ? `${C.curve}22` : solved ? `${C.tangent}22` : "#fffef7"}
                    stroke={blocked ? C.curve : solved ? C.tangent : "#d8ccb4"}
                  />
                  <text x={358} y={30} textAnchor="middle" fontSize={11} fontWeight={700} fill={blocked ? C.curve : solved ? C.tangent : C.muted}>
                    {`Muro (8 m): ${wallStatus}`}
                  </text>
                  <rect x={24} y={44} width={432} height={212} rx={11} fill="#fffef7" stroke="#ddd0b8" />
                  <rect x={36} y={242} width={408} height={10} rx={3} fill="#efe6d2" />
                  <line x1={36} x2={444} y1={242} y2={242} stroke={C.ink} strokeWidth={1.5} />
                  <rect x={X(WALL_X) - 6} y={Y(WALL_H)} width={12} height={WALL_H * 8} rx={2} fill="#d8cdb6" stroke={C.ink} strokeWidth={1.4} />
                  <text x={X(WALL_X)} y={Y(WALL_H) - 6} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.ink}>
                    8 m
                  </text>
                  <rect x={X(TARGET) - 14} y={238} width={28} height={8} rx={3} fill={solved ? C.tangent : C.derivative} />
                  <text x={X(TARGET)} y={232} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={solved ? C.tangent : C.derivative}>
                    blanco
                  </text>
                  {state.th > 0 && (
                    <path
                      d={`M${X(0) + 28},${Y(0)} A28,28 0 0 0 ${r2(X(0) + 28 * Math.cos(rad(state.th)))},${r2(Y(0) - 28 * Math.sin(rad(state.th)))}`}
                      fill="none"
                      stroke={C.point}
                      strokeWidth={1.6}
                    />
                  )}
                  {state.th > 0 && <path d={trajectory(state.th)} fill="none" stroke={solved ? C.tangent : blocked ? C.curve : C.point} strokeWidth={2.6} strokeLinecap="round" />}
                  {blocked && hw !== null && (
                    <g transform={`translate(${X(WALL_X)}, ${Y(hw)})`}>
                      <line x1={-5} y1={-5} x2={5} y2={5} stroke={C.curve} strokeWidth={2.4} />
                      <line x1={-5} y1={5} x2={5} y2={-5} stroke={C.curve} strokeWidth={2.4} />
                    </g>
                  )}
                  <line x1={X(0)} y1={Y(0)} x2={X(0) + 38 * Math.cos(rad(state.th))} y2={Y(0) - 38 * Math.sin(rad(state.th))} stroke={C.ink} strokeWidth={3.2} strokeLinecap="round" />
                  <circle cx={X(0)} cy={Y(0)} r={5} fill={C.ink} />
                  <Scale x0={150} y={296} width={216} min={0} max={90} step={5} value={state.th} label="ángulo" unit="°" color={C.point} onChange={(v) => setState((s) => (s.th === v ? s : { th: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
