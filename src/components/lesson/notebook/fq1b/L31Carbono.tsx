"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { SkeletalChain } from "./cadena";
import { hsub } from "../svg-sub";
import { AtomoCarbonoSketch, BencenoAnilloSketch } from "./tema8-sketches";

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

const r2 = (n: number) => Number(n.toFixed(2));

/** Eteno con los H abiertos un ángulo θ y arcos de ángulo en tiempo real. */
function Ethene({ theta, color, solved }: { theta: number; color: string; solved: boolean }) {
  const half = ((theta / 2) * Math.PI) / 180;
  const c1 = { x: 196, y: 112 };
  const c2 = { x: 284, y: 112 };
  const L = 62;
  const R = 30;
  const hxTop = c1.x - L * Math.cos(half);
  const hyTop = c1.y - L * Math.sin(half);
  const hxBot = c1.x - L * Math.cos(half);
  const hyBot = c1.y + L * Math.sin(half);
  const ax = c1.x - R * Math.cos(half);
  const ayTop = c1.y - R * Math.sin(half);
  const ayBot = c1.y + R * Math.sin(half);

  const hs = [
    { x: hxTop, y: hyTop, from: c1 },
    { x: hxBot, y: hyBot, from: c1 },
    { x: c2.x + L * Math.cos(half), y: c2.y - L * Math.sin(half), from: c2 },
    { x: c2.x + L * Math.cos(half), y: c2.y + L * Math.sin(half), from: c2 },
  ];

  const arcHch = `M ${r2(ax)} ${r2(ayTop)} A ${R} ${R} 0 0 0 ${r2(ax)} ${r2(ayBot)}`;
  const arcHcc = `M ${r2(c1.x + R)} ${r2(c1.y)} A ${R} ${R} 0 0 0 ${r2(ax)} ${r2(ayTop)}`;
  const hchWedge = `M ${c1.x} ${c1.y} L ${r2(ax)} ${r2(ayTop)} A ${R} ${R} 0 0 0 ${r2(ax)} ${r2(ayBot)} Z`;

  return (
    <g>
      <ellipse cx={240} cy={112} rx={152} ry={66} fill="#fffef7" stroke={`${C.muted}55`} strokeDasharray="4 4" strokeWidth={1.2} />
      <path d={hchWedge} fill={solved ? `${C.tangent}22` : `${C.curve}1e`} />
      <path d={arcHch} fill="none" stroke={solved ? C.tangent : C.curve} strokeWidth={2.2} strokeLinecap="round" />
      <path d={arcHcc} fill="none" stroke={C.derivative} strokeWidth={2} strokeDasharray="3 2" strokeLinecap="round" />
      <text x={c1.x - 42} y={c1.y + 4} textAnchor="end" fontSize={11.5} fontWeight={700} fill={solved ? C.tangent : C.curve}>
        {`${theta}°`}
      </text>
      <text x={c1.x + 12} y={c1.y - 34} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.derivative}>
        {`${num(otherAngle(theta), 1)}°`}
      </text>
      <line x1={c1.x} y1={c1.y - 5} x2={c2.x} y2={c2.y - 5} stroke={color} strokeWidth={2.8} strokeLinecap="round" />
      <line x1={c1.x} y1={c1.y + 5} x2={c2.x} y2={c2.y + 5} stroke={color} strokeWidth={2.8} strokeLinecap="round" />
      {hs.map((h, i) => (
        <g key={i}>
          <line x1={h.from.x} y1={h.from.y} x2={h.x} y2={h.y} stroke={color} strokeWidth={2.2} strokeLinecap="round" />
          <circle cx={h.x} cy={h.y} r={13} fill="#fffef7" stroke={C.muted} strokeWidth={1.6} />
          <text x={h.x} y={h.y + 4.5} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
            H
          </text>
        </g>
      ))}
      {[c1, c2].map((c) => (
        <g key={c.x}>
          <circle cx={c.x} cy={c.y} r={16} fill={solved ? `${C.tangent}2e` : `${color}28`} stroke={color} strokeWidth={2} />
          <text x={c.x} y={c.y + 5} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={C.ink}>
            C
          </text>
        </g>
      ))}
    </g>
  );
}

export function checkEthene(theta: number) {
  if (theta === TARGET_ANGLE) return { ok: true, message: "Conseguido: H–C–H = H–C=C = 120°. Las tres zonas de enlace del carbono sp² se reparten por igual en un plano." };
  return { ok: false, message: `Con H–C–H = ${theta}°, cada H–C=C mide ${num(otherAngle(theta), 1)}°. Los tres enlaces de cada carbono se repelen igual: los tres ángulos deberían coincidir.` };
}

function HybridMini({ kind }: { kind: "sp3" | "sp2" | "sp" }) {
  const cx = 382;
  const cy = 22;
  if (kind === "sp3") {
    return (
      <g>
        <line x1={cx} y1={cy} x2={cx} y2={cy - 18} stroke={C.derivative} strokeWidth={2} />
        <line x1={cx} y1={cy} x2={cx - 18} y2={cy + 12} stroke={C.derivative} strokeWidth={2} />
        <line x1={cx} y1={cy} x2={cx + 16} y2={cy + 14} stroke={C.derivative} strokeWidth={2} />
        <line x1={cx} y1={cy} x2={cx + 18} y2={cy - 6} stroke={C.muted} strokeWidth={1.6} strokeDasharray="2 2" />
        <circle cx={cx} cy={cy} r={6} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
        <text x={cx + 26} y={cy + 4} fontSize={10.5} fill={C.muted}>
          109,5°
        </text>
      </g>
    );
  }
  if (kind === "sp2") {
    return (
      <g>
        <ellipse cx={cx} cy={cy} rx={26} ry={14} fill="none" stroke={`${C.muted}66`} strokeDasharray="3 2" />
        <line x1={cx} y1={cy} x2={cx + 20} y2={cy} stroke={C.curve} strokeWidth={2.4} />
        <line x1={cx} y1={cy} x2={cx - 14} y2={cy - 12} stroke={C.curve} strokeWidth={2} />
        <line x1={cx} y1={cy} x2={cx - 14} y2={cy + 12} stroke={C.curve} strokeWidth={2} />
        <circle cx={cx} cy={cy} r={6} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
        <text x={cx + 28} y={cy + 4} fontSize={10.5} fill={C.muted}>
          120°
        </text>
      </g>
    );
  }
  return (
    <g>
      <line x1={cx - 24} y1={cy} x2={cx + 24} y2={cy} stroke={C.tangent} strokeWidth={2.4} />
      <path d={`M ${cx - 10} ${cy - 8} A 11 11 0 0 1 ${cx + 10} ${cy - 8}`} fill="none" stroke={C.tangent} strokeWidth={1.5} />
      <circle cx={cx} cy={cy} r={6} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
      <text x={cx + 28} y={cy + 4} fontSize={10.5} fill={C.muted}>
        180°
      </text>
    </g>
  );
}

const HYBRIDS = [
  { kind: "sp3" as const, name: "sp³ · tetraédrico", angle: "109,5°", ex: "metano, CH₄", bonds: "4 sencillos", tone: C.derivative },
  { kind: "sp2" as const, name: "sp² · plano trigonal", angle: "120°", ex: "eteno, C₂H₄", bonds: "1 doble", tone: C.curve },
  { kind: "sp" as const, name: "sp · lineal", angle: "180°", ex: "etino, C₂H₂", bonds: "1 triple", tone: C.tangent },
];

export default function L31Carbono() {
  const [state, setState] = useNotebookState("fq1b-31", INITIAL, validate);
  const result = state.checked ? checkEthene(state.a) : null;
  const solved = result?.ok === true;
  const hcc = otherAngle(state.a);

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

  const hexPts = (cx: number, cy: number, rad: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i + Math.PI / 6;
      return `${r2(cx + rad * Math.cos(a))},${r2(cy + rad * Math.sin(a))}`;
    }).join(" ");

  return (
    <Notebook lessonId="fq1b-31" title="El átomo de carbono y las cadenas carbonadas" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuatro enlaces">Tetravalencia e hibridación</PageHeading>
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
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={222} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={38} y={40} fontSize={12} fontWeight={600} fill={C.ink}>
                      Geometrías del carbono (4 enlaces)
                    </text>
                    <AtomoCarbonoSketch x={432} y={42} w={44} />
                    {HYBRIDS.slice(0, beat + 1).map((h, i) => {
                      const y0 = 64 + i * 78;
                      return (
                        <g key={h.name} transform={`translate(0, ${y0})`}>
                          <rect x={26} y={0} width={428} height={66} rx={11} fill="#fffef7" stroke={`${h.tone}66`} strokeWidth={1.4} />
                          <rect x={36} y={12} width={8} height={42} rx={4} fill={h.tone} />
                          <text x={54} y={27} fontSize={14.5} fontWeight={700} fill={h.tone}>
                            {hsub(h.name)}
                          </text>
                          <text x={54} y={48} fontSize={12.5} fill={C.ink}>
                            {hsub(`${h.bonds} · ${h.angle} · ${h.ex}`)}
                          </text>
                          <HybridMini kind={h.kind} />
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; abiertas y cerradas">Tipos de cadenas</PageHeading>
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
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={220} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={38} y={40} fontSize={12} fontWeight={600} fill={C.ink}>
                      {beat === 0 ? "Cadena abierta lineal" : beat === 1 ? "Cadena abierta ramificada" : "Cadenas cerradas (cíclicas)"}
                    </text>
                    {beat === 0 && (
                      <g>
                        <rect x={34} y={64} width={412} height={192} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                        <SkeletalChain n={5} numbered cy={146} />
                        <rect x={152} y={216} width={176} height={26} rx={9} fill={`${C.curve}1a`} stroke={`${C.curve}66`} />
                        <text x={240} y={233} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                          {hsub("pentano · C₅H₁₂")}
                        </text>
                      </g>
                    )}
                    {beat === 1 && (
                      <g>
                        <rect x={34} y={64} width={412} height={192} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                        <SkeletalChain n={5} numbered cy={136} groups={[{ at: 2, label: "CH₃", color: C.derivative }]} />
                        <circle cx={178} cy={118} r={11} fill="none" stroke={C.derivative} strokeWidth={1.8} strokeDasharray="3 2" />
                        <rect x={122} y={218} width={236} height={26} rx={9} fill={`${C.derivative}18`} stroke={`${C.derivative}66`} />
                        <text x={240} y={235} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.derivative}>
                          {hsub("2-metilpentano · C₆H₁₄")}
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <rect x={28} y={64} width={202} height={222} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                        <polygon points={hexPts(129, 152, 52)} fill={`${C.curve}12`} stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
                        <text x={129} y={244} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                          {hsub("ciclohexano, C₆H₁₂")}
                        </text>
                        <text x={129} y={264} textAnchor="middle" fontSize={11} fill={C.muted}>
                          enlaces sencillos C–C
                        </text>
                        <rect x={246} y={64} width={206} height={222} rx={12} fill="#fffef7" stroke={`${C.derivative}66`} />
                        <BencenoAnilloSketch x={422} y={90} w={42} />
                        <polygon points={hexPts(349, 152, 52)} fill={`${C.derivative}14`} stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
                        <circle cx={349} cy={152} r={30} fill="none" stroke={C.derivative} strokeWidth={2.2} strokeDasharray="5 3" />
                        <text x={349} y={244} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                          {hsub("benceno, C₆H₆")}
                        </text>
                        <text x={349} y={264} textAnchor="middle" fontSize={11} fill={C.muted}>
                          anillo aromático (6 e⁻ π)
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Abre los ángulos del eteno</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En el eteno, H₂C=CH₂, cada carbono tiene un doble enlace. Ajusta el ángulo H–C–H a la geometría de su hibridación.</p>
                <p className="nb-caption">Arrastra el punto de la escala de ángulo: los hidrógenos se abren o se cierran en el plano.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ángulo hidrógeno-carbono-hidrógeno del eteno">
                  <rect x={14} y={10} width={452} height={234} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                  <rect x={26} y={20} width={154} height={22} rx={8} fill="#efe6d2" stroke="#c8b896" />
                  <text x={103} y={35} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                    {hsub("Eteno · carbono sp²")}
                  </text>
                  <rect
                    x={280}
                    y={20}
                    width={172}
                    height={22}
                    rx={8}
                    fill={solved ? `${C.tangent}22` : "#fffef7"}
                    stroke={solved ? C.tangent : "#c8b896"}
                  />
                  <text x={366} y={35} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={solved ? C.tangent : C.muted}>
                    {solved ? "Reparto simétrico (sp²)" : "Asimetría angular"}
                  </text>
                  <Ethene theta={state.a} color={solved ? C.tangent : C.curve} solved={solved} />
                  <rect x={42} y={194} width={396} height={38} rx={10} fill="#fffef7" stroke={solved ? C.tangent : "#d8ccb4"} />
                  <text x={240} y={217} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={solved ? C.tangent : C.ink}>
                    {`H–C–H = ${state.a}° · H–C=C = ${num(hcc, 1)}°`}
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
