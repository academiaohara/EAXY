"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Card } from "./piezas";
import { SvgButton } from "./robot";

/** Tecnología 1.º ESO · 10 Comunicación y difusión de ideas · 3. Modelado 3D: de un croquis a un sólido. */

/** Reto: prisma de base cuadrada que pese 432 g y quepa en una caja de 5 × 5 × 12 cm. Solo sale en aluminio, con 4 cm de lado y 10 cm de alto. */
export const MATERIALS = [
  { name: "PLA", density: 1.24 },
  { name: "aluminio", density: 2.7 },
  { name: "acero", density: 7.85 },
] as const;
export const TARGET = 432;
export const volume = (side: number, height: number) => side * side * height;
export const mass = (side: number, height: number, material: number) => Math.round(volume(side, height) * MATERIALS[material].density * 100) / 100;

type State = { side: number; height: number; material: number; checked: boolean };
const INITIAL: State = { side: 3, height: 6, material: 0, checked: false };
const inRange = (v: unknown, lo: number, hi: number) => typeof v === "number" && Number.isInteger(v) && v >= lo && v <= hi;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    side: inRange(s.side, 1, 5) ? (s.side as number) : INITIAL.side,
    height: inRange(s.height, 1, 12) ? (s.height as number) : INITIAL.height,
    material: inRange(s.material, 0, 2) ? (s.material as number) : INITIAL.material,
    checked: s.checked === true,
  };
};

export function checkPiece(side: number, height: number, material: number) {
  const v = volume(side, height);
  const m = mass(side, height, material);
  const d = num(MATERIALS[material].density);
  if (m === TARGET) return { ok: true, message: `Conseguido: V = ${side} · ${side} · ${height} = ${v} cm³ y m = ${v} · ${d} = ${TARGET} g de aluminio.` };
  const side_ = m < TARGET ? "le faltan" : "le sobran";
  return { ok: false, message: `m = ${v} cm³ · ${d} g/cm³ = ${num(m)} g de ${MATERIALS[material].name}: ${side_} ${num(Math.abs(TARGET - m))} g.` };
}

/** Prisma de base cuadrada en perspectiva caballera: frente lado × alto y profundidad a 45° reducida a la mitad. */
function Prism({ x, y, side, height, k, color, dashed = false }: { x: number; y: number; side: number; height: number; k: number; color: string; dashed?: boolean }) {
  const w = side * k;
  const h = height * k;
  const d = (side * k) / 2 / Math.SQRT2;
  const dash = dashed ? "5 4" : undefined;
  const fill = dashed ? "none" : `${color}22`;
  return (
    <g>
      <path d={`M${x},${y - h} l${d},${-d} h${w} l${-d},${d} z`} fill={dashed ? "none" : `${color}44`} stroke={color} strokeDasharray={dash} strokeWidth={1.6} />
      <path d={`M${x + w},${y} v${-h} l${d},${-d} v${h} z`} fill={dashed ? "none" : `${color}33`} stroke={color} strokeDasharray={dash} strokeWidth={1.6} />
      <rect x={x} y={y - h} width={w} height={h} fill={fill} stroke={color} strokeDasharray={dash} strokeWidth={1.6} />
    </g>
  );
}

export default function L68Cad3d() {
  const [state, setState] = useNotebookState("tec1-68", INITIAL, validate);
  const result = state.checked ? checkPiece(state.side, state.height, state.material) : null;
  const solved = result?.ok === true;
  const v = volume(state.side, state.height);
  const m = mass(state.side, state.height, state.material);
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Del croquis al sólido",
      beats: 3,
      tutor: {
        say: ["Casi todo modelo 3D empieza por un dibujo plano acotado: el croquis."],
        doubts: [{ id: "vistas", label: "¿Y los planos de la pieza?", message: "Salen solos: el programa saca las vistas y los planos 2D a partir del modelo." }],
      },
    },
    {
      title: "Operaciones de modelado",
      beats: 2,
      tutor: {
        say: ["Unas operaciones añaden material y otras lo quitan."],
        doubts: [{ id: "revolucion", label: "¿Qué es una revolución?", message: "Girar un perfil alrededor de un eje. Así se modela un vaso o una rueda." }],
      },
    },
    {
      title: "Fabricación digital",
      beats: 2,
      tutor: {
        say: ["El mismo archivo del modelo sirve para que una máquina fabrique la pieza."],
        doubts: [{ id: "cual", label: "¿Qué máquina elijo?", message: "Impresora 3D para formas complejas, láser para piezas planas de lámina y fresadora para tallar un bloque." }],
      },
    },
    {
      title: "Una pieza de 432 g",
      done: solved,
      tutor: {
        say: ["Masa = volumen × densidad. El volumen de un prisma es el área del perfil por la altura."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Prueba primero qué material puede dar 432 g justos con medidas enteras. Luego ajusta lado y altura." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-68" title="Modelado 3D: de un croquis a un sólido" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · croquis, extrusión y sólido">Del croquis al sólido</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El modelado 3D crea un objeto virtual con largo, ancho y alto. Se empieza con un croquis 2D acotado, aquí un perfil en L.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La extrusión le da altura: el perfil se desplaza en línea recta y barre un volumen.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El resultado es un sólido que se puede ver desde cualquier lado, simular y fabricar.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un perfil en L se extruye hasta convertirse en un sólido">
                    {(() => {
                      const depth = beat === 0 ? 0 : beat === 1 ? 50 : 100;
                      const L = "h120 v-40 h-80 v-100 h-40 z";
                      return (
                        <>
                          {depth > 0 && (
                            <>
                              <path d={`M${150 + depth},${250 - depth} ${L}`} fill={`${C.curve}18`} stroke={C.curve} strokeWidth={1.4} />
                              {[
                                [0, 0],
                                [120, 0],
                                [120, -40],
                                [40, -40],
                                [40, -140],
                                [0, -140],
                              ].map(([dx, dy]) => (
                                <line key={`${dx},${dy}`} x1={150 + dx} y1={250 + dy} x2={150 + dx + depth} y2={250 + dy - depth} stroke={C.curve} strokeWidth={1.4} />
                              ))}
                            </>
                          )}
                          <path d={`M150,250 ${L}`} fill={beat === 2 ? `${C.curve}55` : `${C.curve}22`} stroke={C.curve} strokeWidth={2} />
                          {beat === 0 && (
                            <>
                              <text x={210} y={272} textAnchor="middle" fontSize={12} fill={C.ink}>
                                30 mm
                              </text>
                              <text x={140} y={184} textAnchor="end" fontSize={12} fill={C.ink}>
                                35 mm
                              </text>
                            </>
                          )}
                          {beat === 1 && (
                            <text x={340} y={170} fontSize={12} fill={C.secant}>
                              extrusión →
                            </text>
                          )}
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
              <PageHeading eyebrow="Explicar · añadir y quitar material">Operaciones de modelado</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Para añadir material: extrusión, que da altura a un perfil, y revolución, que gira un perfil alrededor de un eje.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para quitarlo o retocar: corte y agujero eliminan material; chaflán y redondeo suavizan las aristas vivas.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Operaciones de modelado 3D">
                    <Card x={130} y={80} w={190} h={56} label="extrusión" sub="da altura" color={C.curve} />
                    <Card x={350} y={80} w={190} h={56} label="revolución" sub="gira un perfil" color={C.curve} />
                    {beat >= 1 && <Card x={130} y={200} w={190} h={56} label="corte y agujero" sub="quitan material" color={C.derivative} />}
                    {beat >= 1 && <Card x={350} y={200} w={190} h={56} label="chaflán y redondeo" sub="suavizan aristas" color={C.secant} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · del archivo a la máquina">Fabricación digital</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Impresora 3D: deposita plástico fundido capa a capa. Corte láser: corta o graba láminas siguiendo un dibujo 2D. Fresadora CNC: talla la pieza en un bloque.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Ninguna se usa sin supervisión: gafas de protección, pelo recogido y la zona despejada.</p>
                    <Note tone="blue">El modelo también da la masa de la pieza antes de fabricarla: volumen × densidad.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Impresora 3D, corte láser y fresadora">
                    <Card x={240} y={60} w={300} h={50} label="impresora 3D" sub="capa a capa, formas complejas" color={C.curve} />
                    <Card x={240} y={135} w={300} h={50} label="corte láser" sub="láminas planas" color={C.secant} />
                    <Card x={240} y={210} w={300} h={50} label="fresadora CNC" sub="talla un bloque" color={C.point} />
                    {beat >= 1 && <Card x={240} y={280} w={300} h={40} label="gafas · pelo recogido · supervisión" color={C.derivative} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Una pieza de 432 g</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Diseña un prisma de base cuadrada que pese exactamente 432 g y quepa en una caja de 5 × 5 × 12 cm. Las medidas van en centímetros enteros.</p>
                <p className="nb-caption">Mueve el lado y la altura y cambia el material. La caja aparece en discontinuo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: lado, altura y material de un prisma">
                  <Prism x={70} y={222} side={5} height={12} k={16} color={C.muted} dashed />
                  <Prism x={70} y={222} side={state.side} height={state.height} k={16} color={solved ? C.tangent : C.curve} />
                  <text x={260} y={60} fontSize={13} fill={C.ink}>
                    {`V = ${state.side} · ${state.side} · ${state.height} = ${v} cm³`}
                  </text>
                  <text x={260} y={86} fontSize={13} fill={C.ink}>
                    {`ρ = ${num(MATERIALS[state.material].density)} g/cm³`}
                  </text>
                  <text x={260} y={112} fontSize={15} fill={solved ? C.tangent : C.point}>
                    {`m = ${num(m)} g`}
                  </text>
                  <SvgButton
                    x={260}
                    y={130}
                    w={190}
                    h={28}
                    label={`material: ${MATERIALS[state.material].name}`}
                    aria={`material: ${MATERIALS[state.material].name}`}
                    onPress={() => set({ material: (state.material + 1) % 3 })}
                    color={C.secant}
                  />
                  <Scale x0={130} y={258} width={260} min={1} max={5} step={1} value={state.side} label="lado" unit="cm" color={C.curve} onChange={(side) => side !== state.side && set({ side })} />
                  <Scale x0={130} y={292} width={260} min={1} max={12} step={1} value={state.height} label="altura" unit="cm" color={C.tangent} onChange={(height) => height !== state.height && set({ height })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
