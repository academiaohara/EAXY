"use client";

import type { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Badge, CadBackdrop, IsoBlock, TPAL, TecDefs, ToggleChip, q, useLiveClock, useTecId } from "./dibujo-tec";
import { Gear, GearSide, Spin } from "./mecanismos";
import { TrenEngranajes, alPulsarPuesto, analizarTren, explicarTren, type Puestos } from "../interactivos/TrenEngranajes";

/** Tecnología 1.º ESO · 05 Mecanismos básicos · 6. Relación de transmisión y trenes de engranajes. */

/** Reto clásico exportado para los tests de fórmula: n4 = 1600 · (10 ÷ z2) · (10 ÷ z4). */
export const MOTOR = 1600;
export const TARGET = 100;
export const PINION = 10;

/** Banco experimental de dos etapas: ejes a distancia fija (z + z = 54 en cada etapa).
 *  Hay más de una solución válida para llegar a 100 rpm en el mismo sentido: [6, 48, 18, 36] o [18, 36, 6, 48]. */
export const SUMA = 54;
export const BANDEJA = [6, 12, 18, 24, 30, 36, 42, 48] as const;
const FIJO = [false, false, false, false] as const;

type State = { z: Puestos; checked: boolean };
const INITIAL: State = { z: [null, null, null, null], checked: false };
const okSlot = (v: unknown) => v === null || (typeof v === "number" && (BANDEJA as readonly number[]).includes(v));
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const arr = Array.isArray(s.z) ? s.z : [];
  const ok = arr.length === 4 && arr.every(okSlot);
  return { z: ok ? ([arr[0], arr[1], arr[2], arr[3]] as Puestos) : [null, null, null, null], checked: s.checked === true };
};

export const middle = (z2: number) => (MOTOR * PINION) / z2;
export const output = (z2: number, z4: number) => (middle(z2) * PINION) / z4;

export function checkTrain(z2: number, z4: number) {
  const n = output(z2, z4);
  const calc = `n = 1600 · 10/${z2} · 10/${z4} ${plainRelation(n, 1)} rpm`;
  if (n === TARGET) return { ok: true, message: `Conseguido: ${calc}. Cada etapa divide la velocidad entre 4 y en total entre 16.` };
  if (n > TARGET) return { ok: false, message: `${calc}: la salida va demasiado rápida. Hacen falta ruedas con más dientes.` };
  return { ok: false, message: `${calc}: la salida va demasiado despacio. Hacen falta ruedas con menos dientes.` };
}

/** Comprobación completa del banco de dos etapas: engrane en ambas etapas y velocidad de salida. */
export function checkReductor(z: Puestos) {
  return explicarTren(z, 2, SUMA, MOTOR, TARGET);
}

function L36Body({
  page,
  beat,
  state,
  setState,
}: {
  page: number;
  beat: number;
  state: State;
  setState: Dispatch<SetStateAction<State>>;
}) {
  const id = useTecId();
  const [trainRunning, setTrainRunning] = useState(true);
  const [sel, setSel] = useState<number | null>(null);
  const t = useLiveClock(page === 0 || (page === 1 && trainRunning) || page === 2, 1.3);

  if (page === 0) {
    const aLeftIn = t * 2.4;
    const aLeftOut = -aLeftIn * 0.25;
    const aRightIn = t * 1.1;
    const aRightOut = -aRightIn * 2;

    return (
      <>
        <PageHeading eyebrow="Explicar; i = n2 ÷ n1">Relación de transmisión</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>La relación de transmisión compara la velocidad de salida con la de entrada:</p>
              <Formula tex="i = \dfrac{n_2}{n_1} = \dfrac{z_1}{z_2}" />
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Si i es menor que 1, el mecanismo es reductor: la salida va más lenta. Si es mayor que 1, es multiplicador.</p>
              <Note tone="blue">Piñón de 10 contra rueda de 40: i = 10 ÷ 40 = 0,25.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reductor y multiplicador">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="REDUCTOR (i < 1) VS MULTIPLICADOR (i > 1)" />

              {/* Mitad izquierda: Reductor i = 0,25 */}
              <rect x={22} y={44} width={214} height={248} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <Gear cx={66} cy={148} z={10} m={3} color={TPAL.blueprint} angle={aLeftIn} />
              <Gear cx={66 + ((10 + 40) * 3) / 2} cy={148} z={40} m={3} color={TPAL.ok} phase={Math.PI - Math.PI / 40} angle={aLeftOut} />
              <Spin cx={66} cy={148} r={26} cw color={TPAL.blueprint} />
              <Spin cx={141} cy={148} r={70} cw={false} color={TPAL.ok} below />
              <Badge x={129} y={248} text="reductor: i = 0,25" tone="ok" w={132} />
              <text x={129} y={276} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
                10 → 40 dientes · gana fuerza
              </text>

              {/* Mitad derecha: Multiplicador i = 2 */}
              {beat >= 1 && (
                <g>
                  <rect x={246} y={44} width={212} height={248} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                  <Gear cx={322} cy={148} z={20} m={3.6} color={TPAL.accent} angle={aRightIn} />
                  <Gear cx={322 + ((20 + 10) * 3.6) / 2} cy={148} z={10} m={3.6} color={TPAL.warn} phase={Math.PI - Math.PI / 10} angle={aRightOut} />
                  <Spin cx={322} cy={148} r={46} cw color={TPAL.accent} />
                  <Spin cx={376} cy={148} r={28} cw={false} color={TPAL.warn} below />
                  <Badge x={352} y={248} text="multiplicador: i = 2" tone="warn" w={140} />
                  <text x={352} y={276} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
                    20 → 10 dientes · gana velocidad
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const s1 = t * 44;
    const s2 = -t * 22;
    const s3 = t * 11;

    return (
      <>
        <PageHeading eyebrow="Explicar; las etapas se multiplican">Trenes de engranajes</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Un tren encadena varias parejas. La segunda rueda comparte eje con un piñón, que mueve a la cuarta.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>La relación total es el producto de las de cada etapa:</p>
              <Formula tex="i = \dfrac{z_1}{z_2} \cdot \dfrac{z_3}{z_4}" />
              <Note tone="blue">Dos etapas de 0,5 dan 0,5 · 0,5 = 0,25.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tren de engranajes de dos etapas visto de canto">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="TREN DE DOS ETAPAS · ÁRBOL INTERMEDIO" />

              {beat >= 1 && (
                <ToggleChip
                  x={318}
                  y={16}
                  w={142}
                  h={22}
                  label={trainRunning ? "Pausar tren" : "Reanudar tren"}
                  ariaLabel="Activar o pausar la animación del tren de engranajes"
                  active={trainRunning}
                  color={TPAL.blueprint}
                  onClick={() => setTrainRunning((v) => !v)}
                />
              )}

              {/* Ejes horizontales y rodamientos */}
              <line x1={48} x2={166} y1={72} y2={72} stroke={TPAL.steelStroke} strokeWidth={4} />
              <line x1={92} x2={340} y1={126} y2={126} stroke={TPAL.steelStroke} strokeWidth={4} />
              <line x1={250} x2={416} y1={180} y2={180} stroke={TPAL.steelStroke} strokeWidth={4} />

              {/* Motor y rodamientos */}
              <IsoBlock x={24} y={56} w={30} h={32} dx={4} dy={-3} frontFill={`url(#${id}-steel)`} topFill={TPAL.steelLight} sideFill={TPAL.steelDark} stroke={TPAL.steelStroke} />
              <text x={39} y={76} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ink}>
                M
              </text>
              {[104, 326].map((rx) => (
                <rect key={rx} x={rx} y={118} width={8} height={16} rx={2} fill={TPAL.copperMid} stroke={TPAL.copperDark} strokeWidth={1} />
              ))}

              {/* Ruedas vistas de canto animadas */}
              <GearSide x={136} y={72} z={12} k={3} color={TPAL.blueprint} w={16} scroll={s1} />
              <GearSide x={136} y={126} z={24} k={3} color={TPAL.accent} w={16} scroll={s2} />
              <GearSide x={290} y={126} z={12} k={3} color={TPAL.blueprint} w={16} scroll={s2} />
              <GearSide x={290} y={180} z={24} k={3} color={TPAL.ok} w={16} scroll={s3} />

              <Badge x={182} y={64} text="z1 = 12" tone="blue" w={60} />
              <Badge x={182} y={102} text="z2 = 24" tone="accent" w={60} />
              <Badge x={338} y={102} text="z3 = 12" tone="blue" w={60} />
              <Badge x={338} y={186} text="z4 = 24" tone="ok" w={60} />

              {/* Llave de árbol intermedio */}
              <path d="M136,166 L136,174 L290,174 L290,166" fill="none" stroke={TPAL.muted} strokeWidth={1.2} />
              <text x={213} y={188} textAnchor="middle" fontSize={10} fontWeight={600} fill={TPAL.muted}>
                árbol intermedio
              </text>

              <Badge x={416} y={180} text="salida" tone="ok" w={64} />

              {beat >= 1 && <Badge x={240} y={266} text="12/24 · 12/24 = 0,25 (4× más lento)" tone="blue" w={252} />}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkReductor(state.z) : null;
  const analisis = analizarTren(state.z, 2, SUMA, MOTOR);
  const outOk = analisis.salida !== null && Math.abs(analisis.salida - TARGET) < 1e-6;
  const shutterColor =
    analisis.salida === null ? TPAL.steelMid : outOk ? TPAL.ok : TPAL.warn;
  const shutterSoft =
    analisis.salida === null ? "#f1f5f9" : outOk ? TPAL.okSoft : TPAL.warnSoft;
  const rawOffset = analisis.salida !== null ? ((analisis.salida / MOTOR) * t * 110) % 9 : 0;
  const shutterOffset = ((rawOffset % 9) + 9) % 9;
  const colocar = (i: number) => {
    const r = alPulsarPuesto(state.z, FIJO, sel, i);
    setSel(r.sel);
    if (r.z !== state.z) setState((s) => ({ ...s, z: r.z, checked: false }));
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Monta el reductor</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">El motor de una persiana gira a 1600 rpm y el eje de salida debe ir a 100 rpm en el mismo sentido. Los ejes están a distancia fija: en cada etapa, las dos ruedas tienen que sumar 54 dientes.</p>
          <p className="nb-caption">Coge ruedas de la bandeja y colócalas en los puestos A, B, C y D. Hay más de una solución válida.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: tren reductor de dos etapas entre tres ejes a distancia fija">
            <TecDefs id={id} />
            <defs>
              <clipPath id={`${id}-shutter`}>
                <rect x={400} y={93} width={52} height={52} />
              </clipPath>
            </defs>
            <CadBackdrop id={id} title="REDUCTOR DE PERSIANA · META 100 rpm" />

            {/* Motor eléctrico compacto (izquierda, libre incluso con rueda de 48 dientes en Eje A) */}
            <g pointerEvents="none">
              <rect x={22} y={140} width={56} height={5} rx={1.5} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1.1} />
              <rect x={27} y={135} width={7} height={6} fill={TPAL.steelStroke} />
              <rect x={66} y={135} width={7} height={6} fill={TPAL.steelStroke} />
              <rect x={37} y={78} width={26} height={10} rx={2} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.1} />
              <rect x={18} y={92} width={8} height={42} rx={3.5} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1.1} />
              <rect x={24} y={87} width={52} height={52} rx={4} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.4} />
              {[93, 98, 127, 132].map((fy) => (
                <line key={fy} x1={29} y1={fy} x2={71} y2={fy} stroke={TPAL.steelStroke} strokeWidth={0.9} strokeOpacity={0.45} />
              ))}
              <rect x={28} y={106} width={44} height={15} rx={3} fill="#ffffff" fillOpacity={0.82} />
              <text x={50} y={116.5} textAnchor="middle" fontSize={8.5} fontWeight={700} letterSpacing={0.5} fill={TPAL.ink}>
                MOTOR
              </text>
              <rect x={76} y={98} width={6} height={32} rx={1.5} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.1} />
              <rect x={82} y={110.5} width={6} height={7} rx={1} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1} />
              <line x1={90} y1={114} x2={98} y2={114} stroke={TPAL.blueprint} strokeWidth={1.4} strokeDasharray="2.5 2.5" />
              <path d="M95,111 L99.5,114 L95,117" fill="none" stroke={TPAL.blueprint} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
            </g>

            {/* Persiana enrollable animada (derecha, libre incluso con rueda de 48 dientes en Eje C) */}
            <g pointerEvents="none">
              <line x1={381} y1={114} x2={389} y2={114} stroke={shutterColor} strokeWidth={1.4} strokeDasharray="2.5 2.5" />
              <path d="M386,111 L390.5,114 L386,117" fill="none" stroke={shutterColor} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
              {/* Cajón superior del rodillo */}
              <rect x={394} y={78} width={64} height={14} rx={2.5} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.3} />
              <line x1={400} y1={85} x2={452} y2={85} stroke={TPAL.steelStroke} strokeWidth={1.2} strokeDasharray="4 2" strokeOpacity={0.55} />
              {/* Fondo de hueco y lamas animadas recortadas */}
              <rect x={400} y={92} width={52} height={54} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={0.8} />
              <g clipPath={`url(#${id}-shutter)`}>
                {Array.from({ length: 8 }, (_, s) => {
                  const sy = q(84 + s * 9 + shutterOffset);
                  return (
                    <g key={s}>
                      <rect x={401} y={sy} width={50} height={7} rx={1} fill={shutterSoft} stroke={shutterColor} strokeWidth={1} />
                      <line x1={403} y1={q(sy + 3.5)} x2={449} y2={q(sy + 3.5)} stroke={shutterColor} strokeWidth={0.5} strokeOpacity={0.45} />
                    </g>
                  );
                })}
              </g>
              {/* Guías laterales y vierteaguas */}
              <rect x={395} y={92} width={5} height={55} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.1} />
              <rect x={452} y={92} width={5} height={55} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.1} />
              <rect x={394} y={146} width={64} height={4} rx={1.5} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1.1} />
              <text x={426} y={163} textAnchor="middle" fontSize={8.5} fontWeight={700} letterSpacing={0.5} fill={TPAL.ink}>
                PERSIANA
              </text>
            </g>

            <TrenEngranajes
              z={state.z}
              fijo={FIJO}
              etapas={2}
              suma={SUMA}
              n0={MOTOR}
              meta={TARGET}
              sel={sel}
              t={t}
              interactive
              onPick={setSel}
              onSlot={colocar}
              bandeja={BANDEJA}
            />
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L36Transmision() {
  const [state, setState] = useNotebookState("tec1-36", INITIAL, validate);
  const solved = state.checked && checkReductor(state.z).ok;

  const pages: NotebookPage[] = [
    {
      title: "Relación de transmisión",
      beats: 2,
      tutor: {
        say: ["La relación de transmisión dice cuántas veces más rápido o más despacio gira la salida que la entrada."],
        doubts: [{ id: "reductor", label: "¿Para qué quiero que gire más despacio?", message: "Un motor pequeño gira muy rápido y con poca fuerza; reduciendo la velocidad, la salida gana fuerza." }],
      },
    },
    {
      title: "Trenes de engranajes",
      beats: 2,
      tutor: {
        say: ["Con una sola pareja haría falta una rueda enorme; en varias etapas se reparte la reducción."],
        doubts: [{ id: "arbol", label: "¿Qué es el árbol intermedio?", message: "Un eje que lleva dos ruedas juntas: la grande recibe el giro y el piñón pequeño lo pasa a la siguiente etapa." }],
      },
    },
    {
      title: "Monta el reductor",
      done: solved,
      tutor: {
        say: ["Coloca ruedas de la bandeja en los cuatro puestos hasta lograr 100 rpm en la salida."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "De 1600 a 100 hay que dividir entre 16. Busca dos parejas que sumen 54 y cuyas reducciones multipliquen 16 (por ejemplo, ÷8 y ÷2)." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-36" title="Relación de transmisión y trenes" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L36Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
