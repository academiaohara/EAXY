"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, curvedArrow } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { decimalNumber } from "../format";
import { DensityLab, EMPTY_LAB, LabReadings, checkLab, readLab } from "../interactivos/LaboratorioDensidad";
import labStyles from "../interactivos/LaboratorioDensidad.module.css";

import { hsub } from "../svg-sub";
/** Física y Química 2.º ESO · 02 La materia y sus propiedades · 1. Masa, volumen y densidad. */

/** Se ajusta el largo de una cavidad de 5 cm × 5 cm para un lingote de 270 g. */
export const MASS = 270;
type State = { len: number; checked: boolean };
const INITIAL: State = { len: 6, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const l = typeof s.len === "number" && Number.isFinite(s.len) ? Math.max(2, Math.min(8, Math.round(s.len * 5) / 5)) : 6;
  return { len: l, checked: s.checked === true };
};
export const volumeOf = (len: number) => Math.round(25 * len);

export function checkBlock(len: number) {
  const v = volumeOf(len);
  const d = MASS / v;
  if (v === 100) return { ok: true, message: "El molde tiene el volumen justo. Con 4 cm de largo caben 100 cm³ de aluminio, es decir, 270 g." };
  return {
    ok: false,
    message: `Para llenar ${v} cm³ con 270 g haría falta un material ${d > 2.7 ? "más denso" : "menos denso"} que el aluminio (${decimalNumber(d, 2).plain} g/cm³). ${d > 2.7 ? "Alarga" : "Acorta"} el molde.`,
  };
}

/** Prisma 3D en perspectiva caballera con textura opcional de material. */
function Prism({
  x,
  y,
  w,
  h,
  dx,
  dy,
  color,
  texture,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  dx: number;
  dy: number;
  color: string;
  texture?: "wood" | "metal" | "cork" | "ice";
}) {
  const isIce = texture === "ice";
  const frontFill = isIce ? "#bae6fd66" : `${color}44`;
  const topFill = isIce ? "#e0f2fe88" : `${color}24`;
  const rightFill = isIce ? "#7dd3fc66" : `${color}68`;
  return (
    <g pointerEvents="none">
      <path d={`M${x},${y} h${w} v${h} h${-w} Z`} fill={frontFill} stroke={color} strokeWidth={1.6} strokeLinejoin="round" />
      <path d={`M${x},${y} l${dx},${-dy} h${w} l${-dx},${dy} Z`} fill={topFill} stroke={color} strokeWidth={1.6} strokeLinejoin="round" />
      <path d={`M${x + w},${y} l${dx},${-dy} v${h} l${-dx},${dy} Z`} fill={rightFill} stroke={color} strokeWidth={1.6} strokeLinejoin="round" />
      {texture === "wood" &&
        [0.28, 0.54, 0.78].map((t, idx) => {
          const gy = y + h * t;
          return (
            <path
              key={idx}
              d={`M${x + 4},${gy} q${w * 0.28},${idx % 2 ? 3 : -3} ${w * 0.5},0 t${w * 0.42 - 4},0`}
              fill="none"
              stroke={`${color}88`}
              strokeWidth={1}
            />
          );
        })}
      {texture === "metal" && (
        <>
          <line x1={x + w * 0.16} y1={y + h * 0.74} x2={x + w * 0.52} y2={y + h * 0.22} stroke="#fffef7" strokeOpacity={0.65} strokeWidth={2} strokeLinecap="round" />
          <line x1={x + w * 0.36} y1={y + h * 0.8} x2={x + w * 0.68} y2={y + h * 0.34} stroke="#fffef7" strokeOpacity={0.65} strokeWidth={2} strokeLinecap="round" />
        </>
      )}
      {texture === "cork" &&
        [
          [0.24, 0.26],
          [0.62, 0.24],
          [0.42, 0.48],
          [0.74, 0.56],
          [0.28, 0.72],
          [0.6, 0.78],
        ].map(([px, py], idx) => (
          <circle key={idx} cx={x + w * px} cy={y + h * py} r={1.4} fill={`${color}aa`} />
        ))}
      {texture === "ice" && (
        <>
          <line x1={x + w * 0.18} y1={y + h * 0.68} x2={x + w * 0.54} y2={y + h * 0.2} stroke="#ffffff" strokeOpacity={0.85} strokeWidth={1.8} strokeLinecap="round" />
          <line x1={x + w * 0.44} y1={y + h * 0.76} x2={x + w * 0.74} y2={y + h * 0.34} stroke="#ffffff" strokeOpacity={0.85} strokeWidth={1.8} strokeLinecap="round" />
        </>
      )}
    </g>
  );
}

export default function L06Densidad() {
  const [state, setState] = useNotebookState("fq2-06", INITIAL, validate);
  const [lab, setLab] = useNotebookState("fq2-06:lab", EMPTY_LAB, readLab);
  const labResult = lab.checked ? checkLab(lab) : null;
  const result = state.checked ? checkBlock(state.len) : null;
  const v = volumeOf(state.len);

  const pages: NotebookPage[] = [
    {
      title: "Masa y volumen",
      beats: 2,
      tutor: {
        say: ["Materia es todo lo que tiene masa y ocupa un volumen."],
        doubts: [{ id: "peso", label: "¿Masa y peso son lo mismo?", message: "No: la masa es la cantidad de materia (kg); el peso es la fuerza con que la Tierra la atrae (N)." }],
      },
    },
    {
      title: "La densidad",
      beats: 2,
      tutor: {
        say: ["La densidad dice cuánta masa hay en cada centímetro cúbico."],
        doubts: [{ id: "unidades", label: "¿En qué unidades?", message: "En g/cm³ o en kg/m³. El agua tiene 1 g/cm³, que son 1 000 kg/m³." }],
      },
    },
    {
      title: "¿Flota o se hunde?",
      beats: 2,
      tutor: {
        say: ["Un objeto macizo flota en un líquido si es menos denso que él."],
        doubts: [{ id: "barco", label: "¿Y los barcos de hierro?", message: "Un barco está hueco: el conjunto de hierro y aire que encierra es menos denso que el agua." }],
      },
    },
    {
      title: "Una propiedad característica",
      beats: 2,
      tutor: {
        say: ["La densidad no depende de cuánta sustancia haya: sirve para reconocerla."],
        doubts: [{ id: "temp", label: "¿Cambia con algo?", message: "Un poco con la temperatura: al calentar, casi todo se dilata y la densidad baja." }],
      },
    },
    {
      title: "Un molde para 270 g",
      done: result?.ok === true,
      tutor: {
        say: ["Ajusta el molde para que el lingote de aluminio tenga una masa de 270 g."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Si d = m / V, entonces V = m / d: 270 entre 2,7." }],
      },
    },
    {
      title: "¿Cuál es de aluminio?",
      done: labResult?.ok === true,
      tutor: {
        say: ["Mide la masa y el volumen de cada pieza. Busca la que tenga 2,7 gramos por centímetro cúbico."],
        doubts: [
          { id: "probeta", label: "¿Cómo se mide el volumen?", message: "La pieza se sumerge por completo. Resta los 100 mL iniciales a la lectura nueva. Cada mililitro de agua desplazada equivale a un centímetro cúbico de la pieza." },
          { id: "misma-masa", label: "¿Y si pesan lo mismo?", message: "Compara cuánto sube el agua. Con la misma masa, la pieza que ocupa más volumen es la menos densa." },
        ],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-06" title="Masa, volumen y densidad" level="Física y Química; 2.º ESO" pages={pages} onReset={() => {
      setState(INITIAL);
      setLab(EMPTY_LAB);
    }}>
      {(page, beat) => {
        if (page === 0) {
          const angle = beat >= 1 ? 11 : 0;
          const rad = (angle * Math.PI) / 180;
          const L = 114;
          const lx = 240 - L * Math.cos(rad),
            ly = 88 - L * Math.sin(rad);
          const rx = 240 + L * Math.cos(rad),
            ry = 88 + L * Math.sin(rad);
          const drop = 92;
          const panHalfW = 54;
          const pans = [
            { hx: lx, hy: ly, color: C.secant, texture: "wood" as const },
            { hx: rx, hy: ry, color: C.muted, texture: "metal" as const },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar; lo que tiene la materia">Masa y volumen</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La <strong>masa</strong> es la cantidad de materia; se mide con la balanza en kg o g. El <strong>volumen</strong> es el espacio que ocupa: m³, cm³ o L.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Dos cubos del mismo tamaño, uno de madera y otro de hierro, ocupan lo mismo pero no tienen la misma masa.</p>
                    <Note tone="blue">El mismo volumen no significa la misma masa.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Balanza con un cubo de madera y uno de hierro del mismo tamaño">
                    <text x={240} y={26} textAnchor="middle" fontSize={14} fill={C.muted}>
                      mismo volumen (dos cubos iguales)
                    </text>
                    <rect x={188} y={248} width={104} height={14} rx={5} fill={`${C.ink}18`} stroke={C.ink} strokeWidth={1.8} />
                    <path d="M233,96 L225,248 H255 L247,96 Z" fill={`${C.ink}14`} stroke={C.ink} strokeWidth={1.8} strokeLinejoin="round" />
                    <line x1={240} y1={88} x2={240 + 28 * Math.sin(rad)} y2={88 - 28 * Math.cos(rad)} stroke={C.derivative} strokeWidth={2.2} strokeLinecap="round" />
                    <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={C.ink} strokeWidth={3.4} strokeLinecap="round" />
                    <circle cx={240} cy={88} r={6} fill="#fffef7" stroke={C.ink} strokeWidth={2.2} />
                    {pans.map(({ hx, hy, color, texture }, idx) => {
                      const py = hy + drop;
                      return (
                        <g key={idx}>
                          <line x1={hx} y1={hy + 3} x2={hx - panHalfW} y2={py} stroke={C.muted} strokeWidth={1.3} />
                          <line x1={hx} y1={hy + 3} x2={hx + panHalfW} y2={py} stroke={C.muted} strokeWidth={1.3} />
                          <circle cx={hx} cy={hy} r={3.5} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
                          <Prism x={hx - 22.5} y={py - 34} w={34} h={34} dx={11} dy={10} color={color} texture={texture} />
                          <path d={`M${hx - panHalfW},${py} Q${hx},${py + 13} ${hx + panHalfW},${py} Z`} fill={`${C.ink}18`} stroke={C.ink} strokeWidth={1.8} />
                          <line x1={hx - 56} x2={hx + 56} y1={py} y2={py} stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
                        </g>
                      );
                    })}
                    <text x={128} y={286} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.secant}>
                      madera
                    </text>
                    {beat >= 1 && (
                      <text x={128} y={304} textAnchor="middle" fontSize={12} fill={C.muted}>
                        menor masa
                      </text>
                    )}
                    <text x={352} y={286} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.ink}>
                      hierro
                    </text>
                    {beat >= 1 && (
                      <text x={352} y={304} textAnchor="middle" fontSize={12} fill={C.muted}>
                        mayor masa
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          const bx = 56,
            by = 128,
            u = 28,
            w = 140,
            h = 112,
            dx = 55,
            dy = 45;
          const extract = curvedArrow(196, 126, 272, 92, 336, 134, { size: 7.5 });
          return (
            <>
              <PageHeading eyebrow="Explicar; masa en cada cm³">La densidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un bloque de aluminio de 270 g ocupa 100 cm³. Si lo partimos en cubitos de 1 cm³, cada uno tiene la misma masa.</p>
                    <Formula tex="d = \dfrac{m}{V}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="d = \dfrac{270\ \text{g}}{100\ \text{cm}^3} = 2{,}7\ \text{g/cm}^3" />
                    <p>Despejando: <strong>m = d · V</strong> y <strong>V = m / d</strong>.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Bloque partido en cubitos de un centímetro cúbico">
                    <text x={154} y={54} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.ink}>
                      Bloque de aluminio: 270 g
                    </text>
                    <Prism x={bx} y={by} w={w} h={h} dx={dx} dy={dy} color={C.muted} />
                    {[1, 2, 3, 4].map((i) => (
                      <g key={`v-${i}`} stroke={C.ink} strokeOpacity={0.35} strokeWidth={0.8}>
                        <line x1={bx + i * u} y1={by} x2={bx + i * u} y2={by + h} />
                        <line x1={bx + i * u} y1={by} x2={bx + i * u + dx} y2={by - dy} />
                      </g>
                    ))}
                    {[1, 2, 3].map((j) => (
                      <g key={`h-${j}`} stroke={C.ink} strokeOpacity={0.35} strokeWidth={0.8}>
                        <line x1={bx} y1={by + j * u} x2={bx + w} y2={by + j * u} />
                        <line x1={bx + w} y1={by + j * u} x2={bx + w + dx} y2={by + j * u - dy} />
                      </g>
                    ))}
                    {[1, 2, 3, 4].map((k) => {
                      const ox = (dx * k) / 5,
                        oy = (dy * k) / 5;
                      return (
                        <g key={`d-${k}`} stroke={C.ink} strokeOpacity={0.35} strokeWidth={0.8}>
                          <line x1={bx + ox} y1={by - oy} x2={bx + w + ox} y2={by - oy} />
                          <line x1={bx + w + ox} y1={by - oy} x2={bx + w + ox} y2={by + h - oy} />
                        </g>
                      );
                    })}
                    <text x={126} y={266} textAnchor="middle" fontSize={14} fill={C.muted}>
                      {hsub("5 × 4 × 5 = 100 cm³")}
                    </text>
                    {beat >= 1 && (
                      <g>
                        <Prism x={168} y={128} w={28} h={28} dx={11} dy={9} color={C.derivative} />
                        <path d={extract.arc} fill="none" stroke={C.derivative} strokeDasharray="5 4" strokeWidth={1.8} />
                        <path d={extract.head} fill={C.derivative} />
                        <Prism x={346} y={142} w={54} h={54} dx={20} dy={17} color={C.derivative} texture="metal" />
                        <text x={382} y={224} textAnchor="middle" fontSize={15} fill={C.derivative}>
                          {hsub("1 cubito = 1 cm³")}
                        </text>
                        <text x={382} y={248} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.derivative}>
                          masa = 2,7 g
                        </text>
                        <text x={382} y={274} textAnchor="middle" fontSize={14} fill={C.muted}>
                          {hsub("d = 2,7 g/cm³")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const items: { name: string; d: string; color: string; x: number; y: number; texture: "cork" | "ice" | "metal"; show: boolean }[] = [
            { name: "corcho", d: "0,25 g/cm³", color: C.secant, x: 99, y: 79, texture: "cork", show: true },
            { name: "hielo", d: "0,92 g/cm³", color: C.curve, x: 211, y: 108, texture: "ice", show: true },
            { name: "hierro", d: "7,9 g/cm³", color: C.muted, x: 323, y: 212, texture: "metal", show: beat >= 1 },
          ];
          const sinkArrow = curvedArrow(352, 130, 352, 160, 352, 192, { size: 7 });
          return (
            <>
              <PageHeading eyebrow="Explicar; comparar densidades">¿Flota o se hunde?</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El agua tiene 1 g/cm³. El corcho (0,25) y el hielo (0,92) son menos densos: flotan.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El hierro (7,9 g/cm³) es mucho más denso: se hunde.</p>
                    <Note tone="blue">El hielo flota con casi todo su volumen bajo el agua: su densidad está muy cerca de 1.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Corcho, hielo y hierro en agua">
                    <rect x={56} y={112} width={368} height={146} fill={`${C.curve}16`} />
                    {items
                      .filter((it) => it.show)
                      .map((it) => (
                        <Prism key={it.name} x={it.x} y={it.y} w={44} h={44} dx={14} dy={12} color={it.color} texture={it.texture} />
                      ))}
                    <rect x={56} y={112} width={368} height={146} fill={`${C.curve}16`} />
                    <path d="M56,112 Q102,108 148,112 T240,112 T332,112 T424,112" fill="none" stroke={C.curve} strokeWidth={1.8} />
                    <path d="M56,56 V258 H424 V56" fill="none" stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
                    <text x={68} y={246} textAnchor="start" fontSize={13} fill={C.curve}>
                      {hsub("agua: 1 g/cm³")}
                    </text>
                    {beat >= 1 && (
                      <g>
                        <path d={sinkArrow.arc} fill="none" stroke={C.muted} strokeWidth={1.6} strokeDasharray="4 4" />
                        <path d={sinkArrow.head} fill={C.muted} />
                      </g>
                    )}
                    {items
                      .filter((it) => it.show)
                      .map((it) => (
                        <g key={it.name}>
                          <text x={it.x + 29} y={282} textAnchor="middle" fontSize={14} fontWeight={600} fill={it.color}>
                            {it.name}
                          </text>
                          <text x={it.x + 29} y={301} textAnchor="middle" fontSize={12} fill={C.muted}>
                            {hsub(it.d)}
                          </text>
                        </g>
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar; la misma en cualquier trozo">Una propiedad característica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un cubo de hierro de 79 g ocupa 10 cm³: 7,9 g/cm³.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si lo cortamos por la mitad, cada trozo tiene la mitad de masa y la mitad de volumen. La densidad no cambia.</p>
                    <Formula tex="\dfrac{39{,}5\ \text{g}}{5\ \text{cm}^3} = 7{,}9\ \text{g/cm}^3" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un cubo de hierro cortado en dos mitades">
                    <rect x={166} y={20} width={148} height={34} rx={17} fill={`${C.derivative}12`} stroke={C.derivative} strokeWidth={1.6} />
                    <text x={240} y={43} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.derivative}>
                      {hsub("d = 7,9 g/cm³")}
                    </text>
                    {beat === 0 ? (
                      <g>
                        <Prism x={176} y={116} w={100} h={100} dx={32} dy={26} color={C.muted} texture="metal" />
                        <text x={226} y={250} textAnchor="middle" fontSize={15} fill={C.ink}>
                          {hsub("79 g  //  10 cm³")}
                        </text>
                      </g>
                    ) : (
                      <g>
                        <Prism x={104} y={116} w={50} h={100} dx={32} dy={26} color={C.muted} texture="metal" />
                        <text x={136} y={250} textAnchor="middle" fontSize={14} fill={C.ink}>
                          {hsub("39,5 g  //  5 cm³")}
                        </text>
                        <text x={136} y={274} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.derivative}>
                          {hsub("7,9 g/cm³")}
                        </text>
                        <line x1={236} y1={84} x2={236} y2={234} stroke={C.derivative} strokeDasharray="6 5" strokeWidth={1.6} />
                        <Prism x={286} y={116} w={50} h={100} dx={32} dy={26} color={C.muted} texture="metal" />
                        <text x={318} y={250} textAnchor="middle" fontSize={14} fill={C.ink}>
                          {hsub("39,5 g  //  5 cm³")}
                        </text>
                        <text x={318} y={274} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.derivative}>
                          {hsub("7,9 g/cm³")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 5)
          return (
            <>
              <PageHeading eyebrow="Laboratorio · Masa y volumen">¿Cuál es de aluminio?</PageHeading>
              <div className={`nb-columns ${labStyles.columns}`}>
                <div className={labStyles.journal}>
                  <div>
                    <p className="nb-lead">Una de las tres piezas es de <strong>aluminio</strong> (2,7 g/cm³). Identifícala y déjala en la balanza.</p>
                    <p className="nb-caption">Arrastra las piezas a la balanza y a la probeta. También puedes pulsar una pieza y luego su destino.</p>
                  </div>
                  <LabReadings value={lab} />
                  <CheckButton onClick={() => setLab((current) => ({ ...current, checked: true }))} />
                  <Feedback result={labResult} />
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Laboratorio de densidad con tres piezas, balanza y probeta">
                    <DensityLab value={lab} onChange={setLab} />
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const px = 30;
        const blockW = state.len * px;
        const blockColor = solved ? C.tangent : C.muted;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba">Un molde para 270 g</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Diseña un molde para un lingote de 270 g de aluminio (2,7 g/cm³). La sección mide 5 cm × 5 cm. ¿Qué largo necesita?</p>
                <p className="nb-caption">Arrastra el asa de la pared morada para cambiar la capacidad del molde.</p>
                <Formula tex={`V = 5 \\cdot 5 \\cdot ${decimalNumber(state.len, 1).tex} = ${v}\\ \\text{cm}^3`} />
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Molde con una pared móvil">
                  <text x={240} y={44} textAnchor="middle" fontSize={16} fill={solved ? C.tangent : C.ink} pointerEvents="none">
                    {hsub(`Capacidad del molde: ${v} cm³`)}
                  </text>
                  <Prism x={60} y={150} w={blockW} h={70} dx={24} dy={24} color={blockColor} />
                  <path d={`M${60 + blockW} 150 l24 -24 v70 l-24 24Z`} fill={`${C.point}48`} stroke={C.point} strokeWidth={2} />
                  <g pointerEvents="none">
                    <path d="M48,150 H42 V220 H48" fill="none" stroke={C.muted} strokeWidth={1.3} />
                    <text x={36} y={190} textAnchor="end" fontSize={13} fill={C.muted}>
                      5 cm
                    </text>
                    <text x={58} y={132} textAnchor="end" fontSize={13} fill={C.muted}>
                      5 cm
                    </text>
                    <path d={`M60,236 v6 h${blockW} v-6`} fill="none" stroke={C.ink} strokeWidth={1.3} />
                    <text x={60 + blockW / 2} y={262} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.ink}>
                      {`${decimalNumber(state.len, 1).plain} cm`}
                    </text>
                  </g>
                  <DraggablePoint
                    x={60 + blockW + 12}
                    y={177}
                    label={`Largo del molde: ${decimalNumber(state.len, 1).plain} cm`}
                    color={solved ? C.tangent : C.point}
                    step={px / 5}
                    onMove={(mx) => {
                      const l = Math.max(2, Math.min(8, Math.round(((mx - 72) / px) * 5) / 5));
                      setState((s) => (s.len === l ? s : { len: l, checked: false }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
