"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow, Block } from "../fq2/fuerzas";
import { plainRelation } from "../format";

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

/** Rampa 3-4-5 a 64 px por metro. */
const R0 = { x: 60, y: 250 };
const U = { x: 0.8, y: -0.6 };
const NRM = { x: -0.6, y: -0.8 };
const BC = { x: 60 + 128 - 12, y: 250 - 96 - 16 };

function Ramp({ color = C.ink }: { color?: string }) {
  return (
    <g>
      <polygon points={`${R0.x},${R0.y} ${R0.x + 256},${R0.y} ${R0.x + 256},${R0.y - 192}`} fill={`${C.muted}22`} stroke={color} strokeWidth={1.5} />
      <g transform={`rotate(-36.87 ${BC.x} ${BC.y})`}>
        <rect x={BC.x - 25} y={BC.y - 20} width={50} height={40} rx={3} fill={`${C.secant}33`} stroke={C.ink} strokeWidth={1.5} />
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
    <Notebook lessonId="fq1b-42" title="Rozamiento y plano inclinado" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · estático y cinético">La fuerza de rozamiento</PageHeading>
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
                    <line x1={60} x2={440} y1={260} y2={260} stroke={C.muted} />
                    <line x1={60} x2={60} y1={260} y2={40} stroke={C.muted} />
                    <text x={440} y={280} textAnchor="end" fontSize={12} fill={C.muted}>
                      fuerza aplicada
                    </text>
                    <text x={66} y={40} fontSize={12} fill={C.muted}>
                      rozamiento
                    </text>
                    <line x1={60} y1={260} x2={beat === 0 ? 160 : 240} y2={beat === 0 ? 160 : 80} stroke={C.curve} strokeWidth={3} />
                    {beat >= 1 && <circle cx={240} cy={80} r={6} fill={C.derivative} />}
                    {beat >= 1 && (
                      <text x={248} y={72} fontSize={12} fill={C.derivative}>
                        μ<tspan fontSize={9} dy={3}>e</tspan>
                        <tspan dy={-3}>·N</tspan>
                      </text>
                    )}
                    {beat >= 2 && <line x1={240} x2={420} y1={110} y2={110} stroke={C.tangent} strokeWidth={3} />}
                    {beat >= 2 && (
                      <text x={420} y={102} textAnchor="end" fontSize={12} fill={C.tangent}>
                        μ<tspan fontSize={9} dy={3}>c</tspan>
                        <tspan dy={-3}>·N</tspan>
                      </text>
                    )}
                    {beat >= 2 && <line x1={240} x2={240} y1={80} y2={110} stroke={C.muted} strokeDasharray="3 3" />}
                    <text x={150} y={240} textAnchor="middle" fontSize={12} fill={C.curve}>
                      reposo
                    </text>
                    {beat >= 2 && (
                      <text x={330} y={240} textAnchor="middle" fontSize={12} fill={C.tangent}>
                        desliza
                      </text>
                    )}
                    {beat === 0 && <Block x={360} y={200} w={60} h={44} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · ejes paralelo y perpendicular">Descomponer el peso</PageHeading>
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
                    <Ramp />
                    <Arrow x1={BC.x} y1={BC.y} x2={BC.x} y2={BC.y + 100} color={C.curve} label="P" />
                    {beat >= 1 && <Arrow x1={BC.x} y1={BC.y} {...at(60, { x: -U.x, y: -U.y })} color={C.derivative} label="P·sen θ" width={2} />}
                    {beat >= 1 && <Arrow x1={BC.x} y1={BC.y} {...at(80, { x: -NRM.x, y: -NRM.y })} color={C.point} label="P·cos θ" width={2} />}
                    {beat >= 2 && <Arrow x1={BC.x} y1={BC.y} {...at(80, NRM)} color={C.tangent} label="N" />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Sube la caja por la rampa</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una caja de 50 kg ya sube por una rampa de 5 m de largo y 3 m de alto, con μ = 0,25. Elige la fuerza paralela a la rampa que la mantiene a velocidad constante (g = 10 m/s²).</p>
                <p className="nb-caption">Arrastra el punto de la escala de fuerza. Las flechas muestran las fuerzas a lo largo de la rampa.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: fuerza para subir una caja por una rampa a velocidad constante">
                  <Ramp color={solved ? C.tangent : C.ink} />
                  {state.f > 0 && <Arrow x1={BC.x} y1={BC.y} {...at(state.f / 4, U)} color={solved ? C.tangent : C.point} />}
                  <Arrow x1={BC.x - 14} y1={BC.y + 6} x2={BC.x - 14 - U.x * 75} y2={BC.y + 6 - U.y * 75} color={C.derivative} width={2} />
                  <Arrow x1={BC.x + 10} y1={BC.y + 34} x2={BC.x + 10 - U.x * 25} y2={BC.y + 34 - U.y * 25} color={C.curve} width={2} />
                  <text x={20} y={36} fontSize={12} fill={solved ? C.tangent : C.point}>
                    {`F = ${state.f} N rampa arriba`}
                  </text>
                  <text x={20} y={56} fontSize={12} fill={C.derivative}>
                    peso, rampa abajo: 300 N
                  </text>
                  <text x={20} y={76} fontSize={12} fill={C.curve}>
                    rozamiento: 100 N
                  </text>
                  <text x={440} y={36} textAnchor="end" fontSize={13} fill={C.ink}>
                    {`a ${plainRelation(a)} m/s²`}
                  </text>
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
