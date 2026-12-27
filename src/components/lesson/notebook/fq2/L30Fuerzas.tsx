"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { hsub } from "../svg-sub";
import { Arrow } from "./fuerzas";

/** Física y Química 2.º ESO · 07 Las fuerzas · 1. Las fuerzas y su representación. */

/** Cuadrícula: cada cuadro de 30 px vale 10 N. Origen de la fuerza en (O.x, O.y). */
const CELL = 30;
const O = { x: 150, y: 250 };
const GX = (c: number) => O.x + c * CELL;
const GY = (c: number) => O.y - c * CELL;

/** Reto: una fuerza de 50 N, hacia arriba, cuyo efecto horizontal sea 30 N hacia la derecha. */
type State = { cx: number; cy: number; checked: boolean };
const INITIAL: State = { cx: 2, cy: 0, checked: false };
const cell = (v: unknown, lo: number, hi: number, d: number) => (typeof v === "number" && Number.isInteger(v) && v >= lo && v <= hi ? v : d);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { cx: cell(s.cx, -4, 8, 2), cy: cell(s.cy, -1, 7, 0), checked: s.checked === true };
};

/** Módulo en newtons de la fuerza de componentes (cx, cy) cuadros. */
export const modulus = (cx: number, cy: number) => Math.hypot(cx, cy) * 10;

export function checkForce(cx: number, cy: number) {
  if (cx === 3 && cy === 4) return { ok: true, message: "Conseguido: 30 N hacia la derecha y 40 N hacia arriba dan una flecha de 5 cuadros, 50 N." };
  if (cx !== 3) return { ok: false, message: `El efecto horizontal de tu fuerza es de ${Math.abs(cx) * 10} N${cx < 0 ? " hacia la izquierda" : ""}; tiene que ser 30 N hacia la derecha.` };
  if (cy <= 0) return { ok: false, message: "La fuerza tiene que tirar hacia arriba." };
  return { ok: false, message: `Tu fuerza mide ${plainRelation(modulus(cx, cy), 1)} N; tiene que medir 50 N.` };
}

export default function L30Fuerzas() {
  const [state, setState] = useNotebookState("fq2-30", INITIAL, validate);
  const result = state.checked ? checkForce(state.cx, state.cy) : null;

  const pages: NotebookPage[] = [
    {
      title: "Qué hace una fuerza",
      beats: 2,
      tutor: {
        say: ["Una fuerza es una interacción entre dos cuerpos. Puede deformarlos o cambiar su movimiento."],
        doubts: [{ id: "contacto", label: "¿Hace falta tocar?", message: "No siempre: el peso o la fuerza de un imán actúan a distancia." }],
      },
    },
    {
      title: "La fuerza es un vector",
      beats: 2,
      tutor: {
        say: ["No basta con decir cuánto: hay que decir hacia dónde. Por eso una fuerza se dibuja con una flecha."],
        doubts: [{ id: "newton", label: "¿Qué es un newton?", message: "La unidad de fuerza del SI. Sostener un yogur de 100 g cuesta más o menos 1 N." }],
      },
    },
    {
      title: "Dibuja la fuerza",
      done: result?.ok === true,
      tutor: {
        say: ["Dibuja una fuerza de 50 N que tire hacia arriba y cuyo efecto horizontal sea de 30 N hacia la derecha."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cada cuadro son 10 N. Avanza 3 cuadros a la derecha y sube hasta que la flecha mida 5 cuadros." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-30" title="Las fuerzas y su representación" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; efectos">Qué hace una fuerza</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Deforma:</strong> al apretar una pelota de goma, se aplasta.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Cambia el movimiento:</strong> al empujar un carro parado, empieza a moverse; al frenar, se para.</p>
                    <Note tone="blue">Las fuerzas se miden en newtons (N) con un dinamómetro.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Una pelota que se aplasta y un carro que empieza a moverse">
                    {/* Tarjeta 1: Deforma */}
                    <rect x={16} y={20} width={212} height={234} rx={12} fill="#fffef7" stroke={`${C.derivative}55`} strokeWidth={1.5} />
                    <text x={122} y={44} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.derivative}>
                      1. Deforma
                    </text>
                    <line x1={38} x2={206} y1={214} y2={214} stroke={C.ink} strokeWidth={2} />
                    {/* Forma original discontinua + pelota aplastada */}
                    <circle cx={122} cy={180} r={34} fill="none" stroke={C.muted} strokeDasharray="4 4" strokeWidth={1.3} />
                    <ellipse cx={122} cy={190} rx={44} ry={24} fill="#f8c8be" stroke={C.derivative} strokeWidth={2} />
                    <path d="M90,178 q32,14 64,0" fill="none" stroke={C.derivative} strokeOpacity={0.55} strokeWidth={1.5} />
                    <ellipse cx={104} cy={179} rx={10} ry={4} fill="#fffef7" fillOpacity={0.6} />
                    {/* Émbolo + flecha F terminando sobre la pelota */}
                    <rect x={100} y={144} width={44} height={9} rx={3} fill="#e2e8f0" stroke={C.ink} strokeWidth={1.3} />
                    <Arrow x1={122} y1={76} x2={122} y2={141} color={C.curve} label="F" labelSide="left" />
                    <text x={122} y={238} textAnchor="middle" fontSize={12} fill={C.muted}>
                      cambia la forma
                    </text>

                    {/* Tarjeta 2: Cambia el movimiento (carro con ruedas) */}
                    <g opacity={beat >= 1 ? 1 : 0.25}>
                      <rect x={252} y={20} width={212} height={234} rx={12} fill="#fffef7" stroke={`${C.curve}55`} strokeWidth={1.5} />
                      <text x={358} y={44} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>
                        2. Cambia el movimiento
                      </text>
                      <line x1={270} x2={446} y1={214} y2={214} stroke={C.ink} strokeWidth={2} />
                      {/* Estelas de movimiento a la derecha del carro */}
                      <line x1={328} x2={348} y1={146} y2={146} stroke={C.curve} strokeWidth={1.5} strokeDasharray="4 3" />
                      <line x1={336} x2={360} y1={154} y2={154} stroke={C.curve} strokeWidth={1.5} strokeDasharray="4 3" />
                      {/* Carro con caja y dos ruedas */}
                      <path d="M354 190 H430 V198 H354 Z" fill="#8099b1" stroke={C.ink} strokeWidth={1.7} />
                      <rect x={362} y={151} width={60} height={39} rx={2} fill="#f3d9aa" stroke={C.ink} strokeWidth={1.6} />
                      <path d="M366 155 L418 186 M366 186 L418 155" stroke="#b37c3a" strokeWidth={3} />
                      <path d="M354 193 l-6 -25 h-9" stroke={C.ink} strokeWidth={3} fill="none" strokeLinecap="round" />
                      <circle cx={370} cy={205} r={9} fill="#334155" stroke={C.ink} strokeWidth={1.4} />
                      <circle cx={370} cy={205} r={3.5} fill="#fffef7" />
                      <circle cx={414} cy={205} r={9} fill="#334155" stroke={C.ink} strokeWidth={1.4} />
                      <circle cx={414} cy={205} r={3.5} fill="#fffef7" />
                      {/* Flecha de empuje sin objetos detrás */}
                      <Arrow x1={274} y1={182} x2={348} y2={182} color={C.curve} label="F" labelSide="above" width={3.2} />
                      <text x={358} y={238} textAnchor="middle" fontSize={12} fill={C.muted}>
                        pone en marcha o frena
                      </text>
                    </g>

                    {beat >= 1 && (
                      <g>
                        <rect x={118} y={272} width={244} height={30} rx={15} fill="#eef5fc" stroke={`${C.curve}66`} />
                        <text x={240} y={292} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                          Unidad en el SI: newton (N)
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const tipX = beat >= 1 ? 240 : 270;
          return (
            <>
              <PageHeading eyebrow="Explicar; cuatro datos">La fuerza es un vector</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una flecha dice todo de una fuerza: su <strong>módulo</strong> (la longitud), su <strong>dirección</strong> (la recta), su <strong>sentido</strong> (la punta) y su <strong>punto de aplicación</strong> (el origen).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con una escala, 1 cuadro = 10 N, una fuerza de 40 N se dibuja con 4 cuadros.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Partes de una flecha de fuerza sobre cuadrícula">
                    {/* Cuadrícula de 30 px: 4 cuadros exactos = 120 px */}
                    {Array.from({ length: 13 }, (_, i) => (
                      <line key={`v${i}`} x1={60 + i * CELL} x2={60 + i * CELL} y1={50} y2={230} stroke={C.muted} strokeOpacity={0.22} />
                    ))}
                    {Array.from({ length: 7 }, (_, i) => (
                      <line key={`h${i}`} x1={60} x2={420} y1={50 + i * CELL} y2={50 + i * CELL} stroke={C.muted} strokeOpacity={0.22} />
                    ))}

                    {/* Recta de acción (dirección) */}
                    <line x1={48} x2={434} y1={140} y2={140} stroke={C.muted} strokeDasharray="6 5" strokeWidth={1.6} />

                    {/* Vector horizontal exactamente sobre la cuadrícula */}
                    <Arrow x1={120} y1={140} x2={tipX} y2={140} color={C.curve} width={3.8} />
                    <circle cx={120} cy={140} r={5.5} fill={C.ink} stroke="#fffef7" strokeWidth={1.5} />

                    {/* Llave de módulo arriba (coincide con 4 cuadros en beat >= 1) */}
                    <line x1={120} x2={tipX} y1={96} y2={96} stroke={C.tangent} strokeWidth={2} />
                    <line x1={120} x2={120} y1={90} y2={102} stroke={C.tangent} strokeWidth={2} />
                    <line x1={tipX} x2={tipX} y1={90} y2={102} stroke={C.tangent} strokeWidth={2} />

                    {/* Punteros a las partes */}
                    <line x1={120} y1={148} x2={110} y2={188} stroke={C.ink} strokeWidth={1.3} />
                    <line x1={tipX} y1={148} x2={tipX + 26} y2={184} stroke={C.derivative} strokeWidth={1.3} />
                    <line x1={372} y1={138} x2={372} y2={116} stroke={C.muted} strokeWidth={1.3} />

                    {/* Z-order superior: todas las pastillas al final */}
                    <rect x={312} y={12} width={128} height={24} rx={12} fill="#fffef7" stroke={`${C.curve}66`} />
                    <text x={376} y={28} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                      1 cuadro = 10 N
                    </text>

                    <rect x={beat >= 1 ? 102 : 114} y={60} width={beat >= 1 ? 156 : 162} height={26} rx={7} fill="#e7f5ec" stroke={`${C.tangent}88`} />
                    <text x={beat >= 1 ? 180 : 195} y={77} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tangent}>
                      {beat >= 1 ? "módulo = 40 N (4 cuad.)" : "módulo (longitud)"}
                    </text>

                    <rect x={314} y={90} width={120} height={24} rx={7} fill="#fffef7" stroke={`${C.muted}88`} />
                    <text x={374} y={106} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.muted}>
                      dirección (recta)
                    </text>

                    <rect x={42} y={188} width={136} height={26} rx={7} fill="#fffef7" stroke={`${C.ink}55`} />
                    <text x={110} y={205} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      punto de aplicación
                    </text>

                    <rect x={tipX - 24} y={184} width={118} height={26} rx={7} fill="#fdf2f0" stroke={`${C.derivative}88`} />
                    <text x={tipX + 35} y={201} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.derivative}>
                      sentido (punta)
                    </text>

                    <rect x={78} y={266} width={324} height={30} rx={15} fill="#eef5fc" stroke={`${C.curve}55`} />
                    <text x={240} y={286} textAnchor="middle" fontSize={13} fill={C.ink}>
                      Necesita módulo, dirección, sentido y origen
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const solved = result?.ok === true;
        const m = modulus(state.cx, state.cy);
        const fx = state.cx * 10;
        const fy = state.cy * 10;
        const fyOnLeft = state.cx >= 6;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Dibuja la fuerza</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Dibuja una fuerza de 50 N que tire hacia arriba y cuyo efecto horizontal sea de 30 N hacia la derecha.</p>
                <p className="nb-caption">Arrastra la punta de la flecha. Cada cuadro equivale a 10 N. El arco marca las fuerzas de 50 N, sea cual sea su inclinación.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: dibujar una fuerza en la cuadrícula">
                  {Array.from({ length: 13 }, (_, i) => (
                    <line
                      key={`v${i}`}
                      x1={GX(i - 4)}
                      x2={GX(i - 4)}
                      y1={GY(7)}
                      y2={GY(-1)}
                      stroke={i - 4 === 0 ? C.ink : C.muted}
                      strokeOpacity={i - 4 === 0 ? 0.35 : 0.22}
                    />
                  ))}
                  {Array.from({ length: 9 }, (_, i) => (
                    <line
                      key={`h${i}`}
                      x1={GX(-4)}
                      x2={GX(8)}
                      y1={GY(i - 1)}
                      y2={GY(i - 1)}
                      stroke={i - 1 === 0 ? C.ink : C.muted}
                      strokeOpacity={i - 1 === 0 ? 0.35 : 0.22}
                    />
                  ))}

                  {/* Referencia radial y proyecciones del vector en los dos ejes. */}
                  <path d={`M${GX(-4)} ${GY(3)} A150 150 0 0 1 ${GX(5)} ${GY(0)}`}
                    stroke={C.curve} strokeWidth={1.8} strokeDasharray="3 5" fill="none" opacity={0.75} />
                  <text x={75} y={99} fontSize={13} fontWeight={700} fill={C.curve} textAnchor="middle">50 N</text>
                  <path d={`M${GX(0)} ${GY(0)} H${GX(state.cx)} V${GY(state.cy)} Z`} fill={`${C.curve}0d`} />
                  <path d={`M${GX(0)} ${GY(0)} H${GX(state.cx)}`} stroke={C.secant} strokeWidth={2.8} strokeDasharray="6 3" />
                  <path d={`M${GX(state.cx)} ${GY(0)} V${GY(state.cy)}`} stroke={C.point} strokeWidth={2.8} strokeDasharray="6 3" />
                  {fx !== 0 && fy !== 0 && <path d={`M${GX(state.cx) - Math.sign(fx) * 9} ${GY(0)} v${-Math.sign(fy) * 9} h${Math.sign(fx) * 9}`} stroke={C.ink} fill="none" />}
                  <Arrow x1={GX(0)} y1={GY(0)} x2={GX(state.cx)} y2={GY(state.cy)} color={solved ? C.tangent : C.curve} width={3.6} />
                  <circle cx={GX(0)} cy={GY(0)} r={5.5} fill={C.ink} stroke="#fffef7" strokeWidth={1.5} />

                  {/* Rótulos en z-order superior */}
                  <text x={GX(0) - 10} y={GY(0) + 17} textAnchor="end" fontSize={12} fontWeight={600} fill={C.ink} paintOrder="stroke" stroke="#fffef7" strokeWidth={4}>
                    O
                  </text>
                  {Math.abs(state.cx) >= 1 && (
                    <text
                      x={Math.max(60, Math.min(420, (GX(0) + GX(state.cx)) / 2))}
                      y={GY(0) + 18}
                      textAnchor="middle"
                      fontSize={12}
                      fontWeight={700}
                      fill={C.secant}
                      paintOrder="stroke"
                      stroke="#fffef7"
                      strokeWidth={4}
                    >
                      {hsub(`F_x = ${fx} N`)}
                    </text>
                  )}
                  {Math.abs(state.cy) >= 1 && (
                    <text
                      x={GX(state.cx) + (fyOnLeft ? -8 : 8)}
                      y={(GY(0) + GY(state.cy)) / 2 + 4}
                      textAnchor={fyOnLeft ? "end" : "start"}
                      fontSize={12}
                      fontWeight={700}
                      fill={C.point}
                      paintOrder="stroke"
                      stroke="#fffef7"
                      strokeWidth={4}
                    >
                      {hsub(`F_y = ${fy} N`)}
                    </text>
                  )}

                  <rect x={18} y={6} width={124} height={24} rx={12} fill="#fffef7" stroke={`${C.muted}88`} />
                  <text x={80} y={22} textAnchor="middle" fontSize={12} fill={C.muted}>
                    1 cuadro = 10 N
                  </text>
                  <rect x={312} y={6} width={152} height={26} rx={13} fill={solved ? "#e7f5ec" : "#fffef7"} stroke={solved ? C.tangent : C.curve} strokeWidth={1.5} />
                  <text x={388} y={23} textAnchor="middle" fontSize={13} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {`módulo ${plainRelation(m, 1)} N`}
                  </text>

                  <DraggablePoint
                    x={GX(state.cx)}
                    y={GY(state.cy)}
                    label={`Punta de la fuerza: ${fx} N en horizontal, ${fy} N en vertical`}
                    color={C.point}
                    step={CELL}
                    onMove={(mx, my) => {
                      const cx = Math.max(-4, Math.min(8, Math.round((mx - O.x) / CELL)));
                      const cy = Math.max(-1, Math.min(7, Math.round((O.y - my) / CELL)));
                      setState((s) => (s.cx === cx && s.cy === cy ? s : { cx, cy, checked: false }));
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
