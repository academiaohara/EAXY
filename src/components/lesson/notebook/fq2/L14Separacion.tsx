"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

/** Física y Química 2.º ESO · 03 Sustancias puras y mezclas · 4. Técnicas de separación de mezclas. */

/** Tres instantes de una destilación simulada, a presión atmosférica. */
const samples = [60, 85, 100];
export const ALCOHOL = 78;
export const WATER = 100;
type State = { temp: number; checked: boolean };
const INITIAL: State = { temp: 60, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const t = typeof s.temp === "number" && Number.isFinite(s.temp)
    ? s.temp < ALCOHOL ? 60 : s.temp < WATER ? 85 : 100
    : INITIAL.temp;
  return { temp: t, checked: s.checked === true };
};

export function checkDistill(t: number) {
  if (t >= ALCOHOL && t < WATER) return { ok: true, message: "Has elegido la primera fracción. El vapor es más rico en etanol que la mezcla inicial. Al enfriarse se condensa y todavía contiene agua." };
  if (t < ALCOHOL) return { ok: false, message: `A ${t} °C, en este modelo no hierve ninguno de los dos líquidos puros y todavía no se ha recogido destilado.` };
  return { ok: false, message: "A presión atmosférica, a 100 °C ya se han alcanzado las temperaturas a las que hierven los dos líquidos puros. En esta última fracción queda sobre todo agua. Compara con las primeras gotas." };
}

/** Montaje de destilación: matraz al fuego, refrigerante Liebig inclinado y vaso que recoge. */
function Destilacion({ temp, collected, showLabels = false }: { temp: number; collected: number; showLabels?: boolean }) {
  const boilsA = temp >= ALCOHOL;
  const boilsW = temp >= WATER;
  const distColor = boilsW ? C.point : C.secant;
  const flameH = temp <= 40 ? 0 : Math.min(20, 8 + (temp - 40) * 0.16);
  // Tubo interior de (125, 118) a (334, 200): vector (209, 82), normal unitaria (-0.365, 0.931)
  const nx = -0.365,
    ny = 0.931;
  const p = (t: number, off: number) => `${(125 + 209 * t + nx * off).toFixed(1)},${(118 + 82 * t + ny * off).toFixed(1)}`;
  const jacket = `M${p(0.14, -11)} L${p(0.86, -11)} L${p(0.86, 11)} L${p(0.14, 11)} Z`;
  const inner = `M${p(0, -3.5)} L${p(1, -3.5)} L${p(1, 3.5)} L${p(0, 3.5)} Z`;
  return (
    <g>
      <defs>
        <clipPath id="fq2-14-flask">
          <circle cx={116} cy={194} r={45} />
        </clipPath>
      </defs>
      {/* Matraz de fondo redondo */}
      <circle cx={116} cy={194} r={46} fill="#fffef7" />
      <g clipPath="url(#fq2-14-flask)">
        <rect x={68} y={198} width={96} height={48} fill={`${C.curve}38`} />
        <path d="M70,198 q23,-3 46,0 t46,0" fill="none" stroke={`${C.curve}88`} strokeWidth={1.4} />
      </g>
      <circle cx={116} cy={194} r={46} fill="none" stroke={C.ink} strokeWidth={2.2} />
      <rect x={107} y={98} width={18} height={52} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
      <rect x={108} y={145} width={16} height={8} fill="#fffef7" />
      <rect x={104} y={92} width={24} height={10} rx={3} fill="#475569" stroke={C.ink} strokeWidth={1.4} />
      {boilsA && (
        <>
          {(boilsW
            ? [
                [96, 226, 3.5],
                [112, 212, 4.5],
                [128, 224, 3.5],
                [136, 208, 4],
                [104, 204, 3],
              ]
            : [
                [100, 218, 3.5],
                [118, 209, 4],
                [132, 220, 3],
              ]
          ).map(([bx, by, br], i) => (
            <circle key={i} cx={bx} cy={by} r={br} fill="#fffef7" stroke={C.curve} strokeWidth={1.2} />
          ))}
          <path d="M114,174 q-4,-12 0,-24 t0,-18" fill="none" stroke={distColor} strokeWidth={1.5} strokeDasharray="3 3" />
        </>
      )}
      {/* Refrigerante Liebig: camisa exterior de agua fría + tubo interior de vapor */}
      <path d={jacket} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={1.6} strokeLinejoin="round" />
      <line x1={171} y1={136} x2={176} y2={122} stroke={C.curve} strokeWidth={2.6} strokeLinecap="round" />
      <line x1={288} y1={182} x2={283} y2={196} stroke={C.curve} strokeWidth={2.6} strokeLinecap="round" />
      <path d={inner} fill="#fffef7" stroke={C.ink} strokeWidth={1.5} strokeLinejoin="round" />
      {boilsA && (
        <>
          <line x1={140} y1={124} x2={326} y2={197} stroke={distColor} strokeWidth={2.4} strokeDasharray="5 5" />
          <path d="M336,204 q4,5 0,9 q-4,-4 0,-9 Z" fill={distColor} />
        </>
      )}
      {/* Vaso colector */}
      {collected > 0 && <rect x={313} y={276 - collected} width={78} height={collected} fill={`${distColor}44`} />}
      {collected > 0 && (
        <path d={`M313,${276 - collected} q19.5,-2.5 39,0 t39,0`} fill="none" stroke={`${distColor}88`} strokeWidth={1.3} />
      )}
      <path d="M312,212 V276 H392 V212" fill="none" stroke={C.ink} strokeWidth={2} strokeLinejoin="round" />
      <text x={352} y={296} textAnchor="middle" fontSize={12} fill={collected > 0 ? distColor : C.muted}>
        {collected === 0 ? "vacío" : boilsW ? "última fracción" : "primera fracción"}
      </text>
      {/* Mechero y llama */}
      {flameH > 0 &&
        [98, 116, 134].map((fx, i) => (
          <path
            key={i}
            d={`M${fx - 5},266 Q${fx},${266 - flameH * 1.4} ${fx + 5},266 Z`}
            fill={C.derivative}
            fillOpacity={0.85}
          />
        ))}
      <rect x={76} y={266} width={80} height={10} rx={3} fill="#475569" stroke={C.ink} strokeWidth={1.4} />
      <text x={116} y={296} textAnchor="middle" fontSize={13} fill={C.ink}>
        {`${temp} °C`}
      </text>
      {showLabels && (
        <g>
          <text x={60} y={198} textAnchor="end" fontSize={12} fill={C.muted}>
            matraz
          </text>
          <text x={236} y={106} textAnchor="middle" fontSize={11} fill={C.muted}>
            vapor que se enfría
          </text>
          <text x={242} y={122} textAnchor="middle" fontSize={12} fill={C.curve}>
            refrigerante
          </text>
        </g>
      )}
    </g>
  );
}

export default function L14Separacion() {
  const [state, setState] = useNotebookState("fq2-14", INITIAL, validate);
  const result = state.checked ? checkDistill(state.temp) : null;

  const pages: NotebookPage[] = [
    {
      title: "Filtrar y decantar",
      beats: 2,
      tutor: {
        say: ["Cada técnica aprovecha una propiedad en la que los componentes son distintos."],
        doubts: [{ id: "inmiscible", label: "¿Qué es inmiscible?", message: "Que no se mezcla: el aceite y el agua forman dos capas." }],
      },
    },
    {
      title: "Evaporar y destilar",
      beats: 2,
      tutor: {
        say: ["Para separar algo disuelto se usa el calor."],
        doubts: [{ id: "diferencia", label: "¿Qué diferencia hay?", message: "Al evaporar se pierde el líquido y queda el sólido. Al destilar, el vapor se enfría y el líquido también se recupera." }],
      },
    },
    {
      title: "Imán y cromatografía",
      beats: 2,
      tutor: {
        say: ["Hay técnicas para casos especiales: el imán para metales magnéticos y la cromatografía para tintas."],
        doubts: [{ id: "tinta", label: "¿Por qué se separan los colores?", message: "Cada pigmento avanza por el papel a una velocidad distinta, arrastrado por el disolvente." }],
      },
    },
    {
      title: "Destila el alcohol",
      done: result?.ok === true,
      tutor: {
        say: ["Compara tres momentos de la destilación. Elige cuándo recoger la fracción más rica en etanol."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El etanol es más volátil que el agua. Las primeras gotas de destilado contienen una proporción mayor de etanol que las últimas." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-14" title="Técnicas de separación de mezclas" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; sólidos y líquidos que no se mezclan">Filtrar y decantar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Filtración:</strong> separa un sólido que no se disuelve, como la arena, de un líquido. El papel de filtro retiene el sólido.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Decantación:</strong> separa dos líquidos inmiscibles, como agua y aceite. Se deja reposar y se abre la llave del embudo.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Embudo de filtración y embudo de decantación">
                    <defs>
                      <clipPath id="fq2-14-sep">
                        <path d="M336,56 C300,66 290,104 316,154 L336,184 V224 H352 V184 L372,154 C398,104 388,66 352,56 Z" />
                      </clipPath>
                    </defs>
                    {/* Izquierda: filtración */}
                    <g opacity={beat >= 0 ? 1 : 0.2}>
                      <text x={116} y={62} textAnchor="middle" fontSize={12} fill={C.muted}>
                        papel de filtro
                      </text>
                      <text x={116} y={78} textAnchor="middle" fontSize={13} fill={C.secant}>
                        arena retenida
                      </text>
                      <path d="M58,92 L174,92 L124,166 V206 H108 V166 Z" fill="#fffef7" stroke={C.ink} strokeWidth={2} strokeLinejoin="round" />
                      <path d="M64,86 L168,86 L116,162 Z" fill="#fffdf4" stroke="#cbd5e1" strokeWidth={1.4} strokeLinejoin="round" />
                      <path d="M84,116 L148,116 L120,158 H112 Z" fill="#d6a36b" />
                      {[
                        [96, 124, "#8c5a2b"],
                        [112, 122, "#f5d5a7"],
                        [130, 126, "#8c5a2b"],
                        [104, 134, "#8c5a2b"],
                        [122, 132, "#f5d5a7"],
                        [136, 136, "#8c5a2b"],
                        [110, 144, "#f5d5a7"],
                        [124, 146, "#8c5a2b"],
                        [116, 152, "#f5d5a7"],
                      ].map(([sx, sy, sc], i) => (
                        <circle key={i} cx={sx as number} cy={sy as number} r={1.5} fill={sc as string} />
                      ))}
                      <path d="M116,211 q3,4 0,7 q-3,-3 0,-7 Z" fill={C.curve} />
                      <path d="M116,224 q3,4 0,7 q-3,-3 0,-7 Z" fill={C.curve} />
                      <rect x={76} y={254} width={80} height={26} fill={`${C.curve}38`} />
                      <path d="M76,254 q20,-2.5 40,0 t40,0" fill="none" stroke={`${C.curve}88`} strokeWidth={1.3} />
                      <path d="M76,232 V280 H156 V232" fill="none" stroke={C.ink} strokeWidth={2} strokeLinejoin="round" />
                      <text x={164} y={270} textAnchor="start" fontSize={13} fill={C.curve}>
                        agua
                      </text>
                      <text x={116} y={304} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                        filtración
                      </text>
                    </g>
                    {/* Derecha: embudo de decantación */}
                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <rect x={338} y={32} width={12} height={10} rx={2} fill="#475569" stroke={C.ink} strokeWidth={1.3} />
                      <rect x={336} y={42} width={16} height={14} fill="#fffef7" stroke={C.ink} strokeWidth={1.8} />
                      <path d="M336,56 C300,66 290,104 316,154 L336,184 V224 H352 V184 L372,154 C398,104 388,66 352,56 Z" fill="#fffef7" />
                      <g clipPath="url(#fq2-14-sep)">
                        <rect x={288} y={86} width={112} height={48} fill="#e5a93c" fillOpacity={0.75} />
                        <rect x={288} y={134} width={112} height={54} fill={`${C.curve}55`} />
                        <line x1={288} y1={134} x2={400} y2={134} stroke={C.curve} strokeWidth={1.2} strokeOpacity={0.7} />
                      </g>
                      <path d="M336,56 C300,66 290,104 316,154 L336,184 V224 H352 V184 L372,154 C398,104 388,66 352,56 Z" fill="none" stroke={C.ink} strokeWidth={2} strokeLinejoin="round" />
                      <rect x={330} y={194} width={28} height={8} rx={2} fill="#475569" stroke={C.ink} strokeWidth={1.3} />
                      <circle cx={362} cy={198} r={5} fill={C.ink} />
                      <path d="M344,228 q3,4 0,7 q-3,-3 0,-7 Z" fill={C.curve} />
                      <rect x={304} y={262} width={80} height={18} fill={`${C.curve}38`} />
                      <path d="M304,262 q20,-2.5 40,0 t40,0" fill="none" stroke={`${C.curve}88`} strokeWidth={1.3} />
                      <path d="M304,236 V280 H384 V236" fill="none" stroke={C.ink} strokeWidth={2} strokeLinejoin="round" />
                      <text x={398} y={114} textAnchor="start" fontSize={13} fill={C.secant}>
                        aceite
                      </text>
                      <text x={386} y={162} textAnchor="start" fontSize={13} fill={C.curve}>
                        agua
                      </text>
                      <text x={376} y={202} textAnchor="start" fontSize={12} fill={C.muted}>
                        llave
                      </text>
                      <text x={344} y={304} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                        decantación
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; separar con calor">Evaporar y destilar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Evaporación y cristalización:</strong> para la sal disuelta en agua. El agua se evapora y la sal queda en forma de cristales.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Destilación:</strong> en una mezcla de agua y etanol, el vapor inicial suele ser más rico en etanol que el líquido. El refrigerante enfría el vapor y lo condensa. El destilado aún contiene agua.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={beat === 0 ? "Evaporación y cristalización en cápsula" : "Montaje de destilación"}>
                    {beat === 0 ? (
                      <g>
                        <text x={240} y={66} textAnchor="middle" fontSize={13} fill={C.curve}>
                          agua que se evapora
                        </text>
                        {[196, 240, 284].map((vx, i) => (
                          <g key={i}>
                            <path d={`M${vx},142 q-7,-14 0,-28 t0,-24`} fill="none" stroke={C.curve} strokeWidth={1.8} strokeLinecap="round" />
                            <path d={`M${vx - 4},95 l4,-8 l4,8`} fill="none" stroke={C.curve} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
                          </g>
                        ))}
                        <path d="M148,154 Q240,214 332,154 Z" fill="#fffef7" stroke={C.ink} strokeWidth={2.2} strokeLinejoin="round" />
                        <path d="M168,166 Q240,204 312,166 Z" fill={`${C.curve}30`} />
                        {[
                          [218, 178],
                          [228, 176],
                          [238, 179],
                          [248, 177],
                          [258, 178],
                          [233, 173],
                          [244, 173],
                        ].map(([cx, cy], i) => (
                          <rect key={i} x={cx} y={cy} width={5} height={5} fill="#ffffff" stroke="#64748b" strokeWidth={0.8} />
                        ))}
                        <text x={344} y={180} textAnchor="start" fontSize={13} fill={C.ink}>
                          cristales de sal
                        </text>
                        {[210, 240, 270].map((fx, i) => (
                          <path key={i} d={`M${fx - 6},238 Q${fx},212 ${fx + 6},238 Z`} fill={C.derivative} fillOpacity={0.85} />
                        ))}
                        <rect x={188} y={238} width={104} height={11} rx={4} fill="#475569" stroke={C.ink} strokeWidth={1.5} />
                        <text x={240} y={294} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                          evaporación y cristalización
                        </text>
                      </g>
                    ) : (
                      <Destilacion temp={85} collected={30} showLabels />
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; casos especiales">Imán y cromatografía</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Separación magnética:</strong> un imán atrae las limaduras de hierro y las separa de la arena.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Cromatografía:</strong> una mancha de tinta en un papel con el borde en agua. Cada colorante sube a una velocidad y se separan.</p>
                    <Note tone="blue">La técnica se elige según la propiedad distinta: tamaño, densidad, punto de ebullición, magnetismo…</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Imán con limaduras y tira de cromatografía">
                    {/* Izquierda: imán en U boca abajo sobre mezcla de arena y limaduras */}
                    <g opacity={beat >= 0 ? 1 : 0.2}>
                      <path
                        d="M82,130 V96 A40,40 0 0 1 162,96 V130 H138 V96 A16,16 0 0 0 106,96 V130 Z"
                        fill={C.derivative}
                        stroke="#7c2d12"
                        strokeWidth={1.5}
                      />
                      <rect x={82} y={130} width={24} height={18} fill="#cbd5e1" stroke={C.ink} strokeWidth={1.4} />
                      <rect x={138} y={130} width={24} height={18} fill="#cbd5e1" stroke={C.ink} strokeWidth={1.4} />
                      <text x={94} y={144} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                        N
                      </text>
                      <text x={150} y={144} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                        S
                      </text>
                      <path d="M94,154 Q88,186 96,216" fill="none" stroke={C.muted} strokeWidth={1.2} strokeDasharray="3 3" />
                      <path d="M150,154 Q156,186 148,216" fill="none" stroke={C.muted} strokeWidth={1.2} strokeDasharray="3 3" />
                      {/* Limaduras adheridas a los polos y subiendo */}
                      {[
                        [84, 152, 91, 148],
                        [94, 154, 102, 150],
                        [89, 162, 95, 156],
                        [140, 152, 147, 148],
                        [150, 155, 158, 149],
                        [145, 163, 152, 157],
                        [92, 178, 97, 171],
                        [102, 194, 105, 186],
                        [148, 179, 144, 172],
                        [138, 196, 136, 188],
                      ].map(([x1, y1, x2, y2], i) => (
                        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1e293b" strokeWidth={2.2} strokeLinecap="round" />
                      ))}
                      {/* Montón de arena con granos */}
                      <path d="M52,256 Q122,216 192,256 Z" fill="#e5c194" stroke="#b4834b" strokeWidth={1.3} strokeLinejoin="round" />
                      {[
                        [80, 248],
                        [102, 242],
                        [122, 238],
                        [142, 244],
                        [162, 249],
                        [114, 249],
                        [134, 248],
                      ].map(([sx, sy], i) => (
                        <circle key={i} cx={sx} cy={sy} r={1.6} fill="#8c5a2b" />
                      ))}
                      <text x={174} y={176} textAnchor="start" fontSize={13} fill={C.ink}>
                        hierro
                      </text>
                      <text x={182} y={244} textAnchor="start" fontSize={13} fill={C.secant}>
                        arena
                      </text>
                      <text x={122} y={294} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                        separación magnética
                      </text>
                    </g>
                    {/* Derecha: cromatografía en tira de papel */}
                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <line x1={314} y1={48} x2={402} y2={48} stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
                      <rect x={304} y={236} width={108} height={30} fill={`${C.curve}30`} />
                      <path d="M304,236 q27,-2.5 54,0 t54,0" fill="none" stroke={`${C.curve}88`} strokeWidth={1.3} />
                      <rect x={330} y={48} width={56} height={208} fill="#fffdf4" stroke={C.ink} strokeWidth={1.6} />
                      <rect x={331} y={236} width={54} height={20} fill={`${C.curve}22`} />
                      <line x1={330} y1={224} x2={386} y2={224} stroke={C.muted} strokeWidth={1.2} strokeDasharray="3 3" />
                      <line x1={330} y1={82} x2={386} y2={82} stroke={C.curve} strokeWidth={1.2} strokeDasharray="4 3" />
                      <path d="M318,220 V90 m-4,6 l4,-6 l4,6" fill="none" stroke={C.curve} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
                      {[
                        { cy: 196, fill: C.secant },
                        { cy: 148, fill: C.curve },
                        { cy: 104, fill: C.point },
                      ].map(({ cy, fill }, i) => (
                        <g key={i}>
                          <ellipse cx={358} cy={cy} rx={15} ry={9} fill={fill} fillOpacity={0.28} />
                          <ellipse cx={358} cy={cy} rx={9} ry={5.5} fill={fill} fillOpacity={0.85} />
                        </g>
                      ))}
                      <path d="M304,184 V266 H412 V184" fill="none" stroke={C.ink} strokeWidth={2} strokeLinejoin="round" />
                      <text x={394} y={74} textAnchor="start" fontSize={12} fill={C.muted}>
                        papel
                      </text>
                      <text x={394} y={152} textAnchor="start" fontSize={13} fill={C.point}>
                        pigmentos
                      </text>
                      <text x={418} y={256} textAnchor="start" fontSize={13} fill={C.curve}>
                        agua
                      </text>
                      <text x={358} y={294} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                        cromatografía
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const collected = state.temp >= ALCOHOL ? 30 : 0;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Destila el alcohol</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una mezcla de agua y etanol se destila en el laboratorio virtual. ¿Cuándo colocarías el vaso para recoger la fracción más rica en etanol?</p>
                <p className="nb-caption">Pulsa un vaso para ver qué recoge en ese momento. A presión atmosférica, el etanol puro hierve a unos 78 °C y el agua pura a 100 °C.</p>
                <div className="nb-controls" data-notebook-interactive role="group" aria-label="Momento de recogida">
                  {samples.map((temp, i) => (
                    <button key={temp} type="button" aria-pressed={state.temp === temp}
                      style={{ borderBottom: `3px solid ${temp === state.temp ? C.curve : "transparent"}` }}
                      onClick={() => setState({ temp, checked: false })}>
                      <svg aria-hidden="true" width={86} height={72} viewBox="0 0 86 72" style={{ display: "block", margin: "auto" }}>
                        {i > 0 && <path d="M20 24 H66 V46 H20 Z" fill={i === 1 ? `${C.secant}44` : `${C.point}44`} />}
                        <path d="M16 5 L20 10 V46 H66 V5" fill="none" stroke={C.ink} strokeWidth={2} />
                        <path d="M66 14 h-9 M66 23 h-6 M66 32 h-9 M66 41 h-6" stroke={C.ink} />
                        <text x={43} y={65} fontSize={15} textAnchor="middle" fill={C.ink}>{temp} °C</text>
                      </svg>
                      {["Inicio", "Primeras gotas", "Final"][i]}
                    </button>
                  ))}
                </div>
                <p role="status" className="nb-caption">
                  {state.temp < ALCOHOL ? "El vaso sigue vacío." : state.temp < WATER ? "Empieza a caer destilado. En el matraz aún hay ambos líquidos." : "Ya se ha retirado casi todo el etanol del matraz."}
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={`Destilación a ${state.temp} °C. ${collected ? "El vaso recoge destilado." : "Vaso vacío."}`}>
                  <Destilacion temp={state.temp} collected={collected} />
                  {solved && <path d="M398 239 l8 8 18 -22" stroke={C.tangent} strokeWidth={4} fill="none" strokeLinecap="round" />}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
