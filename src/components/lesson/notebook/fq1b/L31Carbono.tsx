"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { SkeletalChain } from "./cadena";

/** Física y Química 1.º Bachillerato · 08 Química orgánica · 1. El átomo de carbono y las cadenas carbonadas. */

/** Reto: ángulo H–C–H del eteno (carbono sp², plano trigonal) → 120°. */
export const TARGET_ANGLE = 120;
export const A_MIN = 90;
export const A_MAX = 180;
export const A_STEP = 5;

type State = { a: number; checked: boolean };
const INITIAL: State = { a: A_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.a === "number" && Number.isInteger(s.a) && s.a % A_STEP === 0 && s.a >= A_MIN && s.a <= A_MAX;
  return { a: ok ? (s.a as number) : A_MIN, checked: s.checked === true };
};

/** Con H–C–H = θ, cada ángulo H–C=C vale (360 − θ) / 2. */
export const otherAngle = (theta: number) => (360 - theta) / 2;

export function checkEthene(theta: number) {
  if (theta === TARGET_ANGLE) return { ok: true, message: "Conseguido: H–C–H = H–C=C = 120°. Las tres zonas de enlace del carbono sp² se reparten por igual en un plano." };
  return { ok: false, message: `Con H–C–H = ${theta}°, cada H–C=C mide ${num(otherAngle(theta), 1)}°. Los tres enlaces de cada carbono se repelen igual: los tres ángulos deberían coincidir.` };
}

/** Eteno con los H abiertos un ángulo θ. */
function Ethene({ theta, color }: { theta: number; color: string }) {
  const half = ((theta / 2) * Math.PI) / 180;
  const c1 = { x: 200, y: 130 };
  const c2 = { x: 280, y: 130 };
  const L = 62;
  const hs = [
    { x: c1.x - L * Math.cos(half), y: c1.y - L * Math.sin(half), from: c1 },
    { x: c1.x - L * Math.cos(half), y: c1.y + L * Math.sin(half), from: c1 },
    { x: c2.x + L * Math.cos(half), y: c2.y - L * Math.sin(half), from: c2 },
    { x: c2.x + L * Math.cos(half), y: c2.y + L * Math.sin(half), from: c2 },
  ];
  return (
    <g>
      <line x1={c1.x} y1={c1.y - 5} x2={c2.x} y2={c2.y - 5} stroke={color} strokeWidth={2.5} />
      <line x1={c1.x} y1={c1.y + 5} x2={c2.x} y2={c2.y + 5} stroke={color} strokeWidth={2.5} />
      {hs.map((h, i) => (
        <g key={i}>
          <line x1={h.from.x} y1={h.from.y} x2={h.x} y2={h.y} stroke={color} strokeWidth={2} />
          <circle cx={h.x} cy={h.y} r={13} fill="#fffef7" stroke={C.muted} />
          <text x={h.x} y={h.y + 5} textAnchor="middle" fontSize={13} fill={C.ink}>
            H
          </text>
        </g>
      ))}
      {[c1, c2].map((c) => (
        <g key={c.x}>
          <circle cx={c.x} cy={c.y} r={16} fill={`${color}33`} stroke={color} />
          <text x={c.x} y={c.y + 5} textAnchor="middle" fontSize={15} fill={C.ink}>
            C
          </text>
        </g>
      ))}
    </g>
  );
}

const HYBRIDS = [
  { name: "sp³ · tetraédrico", angle: "109,5°", ex: "metano, CH₄", bonds: "4 sencillos" },
  { name: "sp² · plano", angle: "120°", ex: "eteno, C₂H₄", bonds: "1 doble" },
  { name: "sp · lineal", angle: "180°", ex: "etino, C₂H₂", bonds: "1 triple" },
];

export default function L31Carbono() {
  const [state, setState] = useNotebookState("fq1b-31", INITIAL, validate);
  const result = state.checked ? checkEthene(state.a) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Tetravalencia e hibridación",
      beats: 3,
      tutor: {
        say: ["El carbono forma siempre cuatro enlaces. Cómo los reparte decide la forma de la molécula."],
        doubts: [{ id: "hibrido", label: "¿Qué es un orbital híbrido?", message: "Una mezcla de orbitales s y p del mismo átomo que apunta en las direcciones de los enlaces: sp³ hacia los vértices de un tetraedro." }],
      },
    },
    {
      title: "Tipos de cadenas",
      beats: 3,
      tutor: {
        say: ["Los carbonos se unen entre sí formando cadenas abiertas, ramificadas o cerradas."],
        doubts: [{ id: "benceno", label: "¿Qué tiene de especial el benceno?", message: "Sus seis electrones π están repartidos por todo el anillo; por eso los seis enlaces C–C miden lo mismo." }],
      },
    },
    {
      title: "Abre los ángulos del eteno",
      done: solved,
      tutor: {
        say: ["Ajusta el ángulo H–C–H del eteno para que tenga la geometría de un carbono sp²."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Un carbono sp² tiene tres zonas de enlace en un plano. ¿Qué ángulo las separa por igual?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-31" title="El átomo de carbono y las cadenas carbonadas" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · cuatro enlaces">Tetravalencia e hibridación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con cuatro enlaces sencillos el carbono es sp³: tetraedro de 109,5°.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con un doble enlace es sp²: tres direcciones en un plano, a 120°.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con un triple enlace (o dos dobles) es sp: lineal, 180°.</p>
                    <Note tone="blue">El doble y el triple enlace no giran: fijan la forma de la molécula.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tipos de carbono según sus enlaces">
                    {HYBRIDS.slice(0, beat + 1).map((h, i) => (
                      <g key={h.name}>
                        <text x={40} y={80 + i * 80} fontSize={16} fill={C.derivative}>
                          {h.name}
                        </text>
                        <text x={40} y={102 + i * 80} fontSize={13} fill={C.ink}>
                          {`${h.bonds} · ${h.angle} · ${h.ex}`}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · abiertas y cerradas">Tipos de cadenas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Lineal: cada carbono se une como mucho a otros dos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Ramificada: algún carbono se une a tres o cuatro carbonos.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Cerrada o cíclica, como el ciclohexano; si el anillo es aromático, como el benceno.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cadena lineal, ramificada y cíclica">
                    {beat === 0 && <SkeletalChain n={5} numbered={false} cy={150} />}
                    {beat === 1 && <SkeletalChain n={5} numbered={false} cy={150} groups={[{ at: 2, label: "CH₃" }]} />}
                    {beat >= 2 && (
                      <g>
                        <polygon points={Array.from({ length: 6 }, (_, i) => `${240 + 60 * Math.cos((Math.PI / 3) * i + Math.PI / 6)},${150 + 60 * Math.sin((Math.PI / 3) * i + Math.PI / 6)}`).join(" ")} fill="none" stroke={C.ink} strokeWidth={2.5} />
                        <circle cx={240} cy={150} r={34} fill="none" stroke={C.derivative} strokeWidth={2} />
                        <text x={240} y={250} textAnchor="middle" fontSize={14} fill={C.ink}>
                          benceno, C₆H₆
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Abre los ángulos del eteno</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En el eteno, H₂C=CH₂, cada carbono tiene un doble enlace. Ajusta el ángulo H–C–H a la geometría de su hibridación.</p>
                <p className="nb-caption">Arrastra el punto de la escala de ángulo: los hidrógenos se abren o se cierran en el plano.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ángulo hidrógeno-carbono-hidrógeno del eteno">
                  <Ethene theta={state.a} color={solved ? C.tangent : C.curve} />
                  <text x={240} y={232} textAnchor="middle" fontSize={14} fill={C.ink}>
                    {`H–C–H = ${state.a}° · H–C=C = ${num(otherAngle(state.a), 1)}°`}
                  </text>
                  <Scale x0={150} y={282} width={216} min={A_MIN} max={A_MAX} step={A_STEP} value={state.a} label="ángulo H–C–H" unit="°" color={C.point} onChange={(v) => setState((s) => (s.a === v ? s : { a: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
