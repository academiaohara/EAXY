"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow, Block } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { hsub } from "../svg-sub";
import { CajaTallerSketch } from "./tema10-sketches";

/** Física y Química 1.º Bachillerato · 10 Estática y dinámica · 2. Rozamiento y plano inclinado. */

/** Reto (g = 10 m/s²): caja de 50 kg que sube por una rampa de 5 m de largo y 3 m de alto (sen = 0,6; cos = 0,8), μ = 0,25.
 *  Fuerza paralela para que suba a velocidad constante: 500 · 0,6 + 0,25 · 500 · 0,8 = 300 + 100 = 400 N. */
export const MASS = 50;
export const G = 10;
export const SIN = 0.6;
export const COS = 0.8;
export const MU = 0.25;
export const F_MAX = 600;

type State = { f: number; checked: boolean };
const INITIAL: State = { f: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.f === "number" && Number.isInteger(s.f) && s.f % 20 === 0 && s.f >= 0 && s.f <= F_MAX;
  return { f: ok ? (s.f as number) : 0, checked: s.checked === true };
};

export const slopePull = Math.round(MASS * G * SIN);
export const normal = Math.round(MASS * G * COS);
export const friction = MU * normal;
/** Aceleración rampa arriba mientras la caja sube. */
export const upAcc = (f: number) => (f - slopePull - friction) / MASS;

export function checkRamp(f: number) {
  const a = upAcc(f);
  if (a === 0) return { ok: true, message: "Conseguido: 400 N = 300 N de la componente del peso + 100 N de rozamiento (0,25 · 400 N de normal). La resultante es nula y la caja sube a velocidad constante." };
  return { ok: false, message: `Con ${f} N la resultante rampa arriba es ${f} − 300 − 100 = ${num(f - 400)} N: la caja ${a > 0 ? "acelera" : "frena"} a ${num(Math.abs(a))} m/s².` };
}

/** Rampa 3-4-5 a 56 px por metro. */
const R0 = { x: 140, y: 242 };
const U = { x: 0.8, y: -0.6 };
const NRM = { x: -0.6, y: -0.8 };
const BC = { x: 140 + 112 - 12, y: 242 - 84 - 16 };

function Ramp({ color = C.ink, showDims = false }: { color?: string; showDims?: boolean }) {
  const topX = R0.x + 224;
  const topY = R0.y - 168;
  return (
    <g>
      <polygon points={`${R0.x},${R0.y} ${topX},${R0.y} ${topX},${topY}`} fill="#efe6d2" stroke={color} strokeWidth={1.6} strokeLinejoin="round" />
      <path d={`M${R0.x + 28},${R0.y} A28,28 0 0 0 ${R0.x + 22},${R0.y - 17}`} fill="none" stroke={C.muted} strokeWidth={1.4} />
      <text x={R0.x + 36} y={R0.y - 5} fontSize={10.5} fill={C.muted}>
        θ
      </text>
      {showDims && (
        <g>
          <text x={topX + 6} y={(R0.y + topY) / 2} fontSize={10.5} fontWeight={600} fill={C.muted}>
            3 m
          </text>
          <text x={(R0.x + topX) / 2 - 22} y={(R0.y + topY) / 2 - 10} fontSize={10.5} fontWeight={600} fill={C.muted}>
            5 m
          </text>
        </g>
      )}
      <g transform={`rotate(-36.87 ${BC.x} ${BC.y})`}>
        <rect x={BC.x - 24} y={BC.y - 19} width={48} height={38} rx={4} fill={`${C.secant}44`} stroke={C.ink} strokeWidth={1.6} />
      </g>
    </g>
  );
}

const at = (len: number, d: { x: number; y: number }) => ({ x2: BC.x + d.x * len, y2: BC.y + d.y * len });

export default function L42Plano() {
  const [state, setState] = useNotebookState("fq1b-42", INITIAL, validate);
  const result = state.checked ? checkRamp(state.f) : null;
  const solved = result?.ok === true;
  const a = upAcc(state.f);

  const pages: NotebookPage[] = [
    {
      title: "La fuerza de rozamiento",
      beats: 3,
      tutor: {
        say: ["El rozamiento se opone al deslizamiento. Mientras la caja no se mueve, iguala a la fuerza aplicada; cuando desliza, vale μ·N."],
        doubts: [{ id: "area", label: "¿Depende del área de contacto?", message: "En el modelo de Coulomb, no: solo de las superficies (μ) y de la normal." }],
      },
    },
    {
      title: "Descomponer el peso",
      beats: 3,
      tutor: {
        say: ["En una rampa conviene usar ejes paralelo y perpendicular a la superficie. El peso es la única fuerza que hay que descomponer."],
        doubts: [{ id: "angulo", label: "¿Por qué el ángulo del peso es el de la rampa?", message: "Porque el peso es perpendicular al suelo y la normal a la rampa: el ángulo entre las dos es el mismo que entre el suelo y la rampa." }],
      },
    },
    {
      title: "Sube la caja por la rampa",
      done: solved,
      tutor: {
        say: ["La caja ya sube por la rampa. Busca la fuerza paralela que la mantiene a velocidad constante."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "A velocidad constante, ΣF = 0: la fuerza iguala a la componente del peso más el rozamiento, que ahora apunta rampa abajo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-42" title="Rozamiento y plano inclinado" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; estático y cinético">La fuerza de rozamiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si se empuja poco, la caja no se mueve: el rozamiento estático iguala la fuerza.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Tiene un máximo, μₑ·N. Al superarlo, la caja empieza a deslizar.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Deslizando, el rozamiento cinético es constante y algo menor.</p>
                    <Formula tex="F_r = \mu_c N \qquad \mu_c < \mu_e" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fuerza de rozamiento frente a la fuerza aplicada">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Rozamiento estático vs. cinético
                    </text>
                    <CajaTallerSketch x={428} y={42} w={44} />
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    {beat >= 2 && <rect x={240} y={126} width={170} height={124} fill={`${C.tangent}14`} />}
                    <rect x={72} y={92} width={168} height={158} fill={`${C.curve}0e`} />
                    <line x1={72} x2={420} y1={250} y2={250} stroke={C.ink} strokeWidth={1.6} />
                    <line x1={72} x2={72} y1={250} y2={76} stroke={C.ink} strokeWidth={1.6} />
                    <text x={420} y={270} textAnchor="end" fontSize={11.5} fill={C.muted}>
                      fuerza aplicada
                    </text>
                    <text x={80} y={84} fontSize={11.5} fill={C.muted}>
                      rozamiento
                    </text>
                    <line x1={72} y1={250} x2={beat === 0 ? 166 : 240} y2={beat === 0 ? 156 : 96} stroke={C.curve} strokeWidth={3} strokeLinecap="round" />
                    {beat >= 1 && (
                      <g>
                        <circle cx={240} cy={96} r={6} fill={C.derivative} />
                        <text x={248} y={88} fontSize={12} fontWeight={700} fill={C.derivative}>
                          {hsub("μₑ·N")}
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <line x1={240} x2={240} y1={96} y2={126} stroke={C.muted} strokeDasharray="3 3" />
                        <line x1={240} x2={410} y1={126} y2={126} stroke={C.tangent} strokeWidth={3} strokeLinecap="round" />
                        <text x={410} y={118} textAnchor="end" fontSize={12} fontWeight={700} fill={C.tangent}>
                          {hsub("μc·N")}
                        </text>
                        <text x={325} y={236} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tangent}>
                          desliza
                        </text>
                      </g>
                    )}
                    <text x={156} y={236} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.curve}>
                      reposo
                    </text>
                    {beat === 0 && <Block x={356} y={208} w={60} h={42} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; ejes paralelo y perpendicular">Descomponer el peso</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Sobre la caja actúan el peso, vertical, y la normal, perpendicular a la rampa.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El peso se descompone: m·g·sen θ tira rampa abajo y m·g·cos θ aprieta contra la rampa.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La normal equilibra la parte perpendicular. Sin rozamiento, la caja baja con a = g·sen θ.</p>
                    <Formula tex="N = m g \cos\theta" />
                    <Note tone="blue">Esta rampa sube 3 m en 5 m: sen θ = 0,6 y cos θ = 0,8.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Peso descompuesto sobre una rampa">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Ejes paralelo y perpendicular
                    </text>
                    <rect x={28} y={56} width={424} height={204} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <Ramp showDims />
                    <Arrow x1={BC.x} y1={BC.y} x2={BC.x} y2={BC.y + 92} color={C.curve} label="P" />
                    {beat >= 1 && (
                      <g>
                        <line x1={BC.x - U.x * 55} y1={BC.y - U.y * 55} x2={BC.x} y2={BC.y + 92} stroke={C.muted} strokeDasharray="3 3" />
                        <line x1={BC.x - NRM.x * 74} y1={BC.y - NRM.y * 74} x2={BC.x} y2={BC.y + 92} stroke={C.muted} strokeDasharray="3 3" />
                        <Arrow x1={BC.x} y1={BC.y} {...at(55, { x: -U.x, y: -U.y })} color={C.derivative} label="P·sen θ" width={2.2} />
                        <Arrow x1={BC.x} y1={BC.y} {...at(74, { x: -NRM.x, y: -NRM.y })} color={C.point} label="P·cos θ" width={2.2} />
                      </g>
                    )}
                    {beat >= 2 && <Arrow x1={BC.x} y1={BC.y} {...at(74, NRM)} color={C.tangent} label="N" />}
                    <rect x={28} y={266} width={424} height={30} rx={8} fill="#fffef7" stroke="#ddd0b8" />
                    <text x={240} y={285} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      N = m·g·cos θ · componente paralela = m·g·sen θ
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Sube la caja por la rampa</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una caja de 50 kg ya sube por una rampa de 5 m de largo y 3 m de alto, con μ = 0,25. Elige la fuerza paralela a la rampa que la mantiene a velocidad constante (g = 10 m/s²).</p>
                <p className="nb-caption">Arrastra el punto de la escala de fuerza. Las flechas muestran las fuerzas a lo largo de la rampa.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: fuerza para subir una caja por una rampa a velocidad constante">
                  <rect x={14} y={8} width={452} height={250} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                  <rect x={24} y={14} width={220} height={22} rx={8} fill="#efe6d2" stroke="#c8b896" />
                  <text x={134} y={29} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                    Objetivo: v constante (ΣF = 0)
                  </text>
                  <rect x={294} y={14} width={162} height={22} rx={8} fill={solved ? `${C.tangent}22` : "#fffef7"} stroke={solved ? C.tangent : "#d8ccb4"} />
                  <text x={375} y={29} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {hsub(`a ${plainRelation(a)} m/s²`)}
                  </text>

                  <rect x={24} y={44} width={174} height={92} rx={10} fill="#fffef7" stroke="#ddd0b8" />
                  <text x={34} y={64} fontSize={11.5} fontWeight={700} fill={solved ? C.tangent : C.point}>
                    {`F = ${state.f} N rampa arriba`}
                  </text>
                  <text x={34} y={84} fontSize={11} fill={C.derivative}>
                    peso, rampa abajo: 300 N
                  </text>
                  <text x={34} y={102} fontSize={11} fill={C.curve}>
                    rozamiento: 100 N
                  </text>
                  <text x={34} y={122} fontSize={11} fontWeight={600} fill={C.ink}>
                    {`ΣF = ${num(state.f - 400)} N`}
                  </text>

                  <Ramp color={solved ? C.tangent : C.ink} showDims />
                  {state.f > 0 && <Arrow x1={BC.x} y1={BC.y} {...at(state.f / 4.5, U)} color={solved ? C.tangent : C.point} />}
                  <Arrow x1={BC.x - 14} y1={BC.y + 6} x2={BC.x - 14 - U.x * 68} y2={BC.y + 6 - U.y * 68} color={C.derivative} width={2.2} />
                  <Arrow x1={BC.x + 10} y1={BC.y + 30} x2={BC.x + 10 - U.x * 24} y2={BC.y + 30 - U.y * 24} color={C.curve} width={2.2} />
                  <Scale x0={150} y={292} width={210} min={0} max={F_MAX} step={20} value={state.f} label="fuerza" unit="N" color={C.point} onChange={(v) => setState((s) => (s.f === v ? s : { f: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
