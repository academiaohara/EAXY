"use client";

import type { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, q, useLiveClock, useTecId } from "./dibujo-tec";
import { ChainLoop, Gear, Spin } from "./mecanismos";
import { TrenEngranajes, alPulsarPuesto, analizarTren, explicarTren, type Puestos } from "../interactivos/TrenEngranajes";

/** Tecnología 1.º ESO · 05 Mecanismos básicos · 5. Engranajes y transmisión del giro. */

/** Reto: un motor mueve un piñón de 12 dientes a 120 rpm y el tambor tiene que girar a 40 rpm.
 *  n1 · z1 = n2 · z2 → z2 = 120 · 12 ÷ 40 = 36 dientes. */
export const Z1 = 12;
export const N1 = 120;
export const TARGET = 40;

/** Ejes a distancia fija: solo engranan ruedas cuyos dientes suman 48. El piñón (puesto A) es fijo. */
export const SUMA = 48;
export const BANDEJA = [8, 12, 16, 24, 36, 48] as const;
const FIJO = [true, false] as const;

type State = { z: Puestos; checked: boolean };
const INITIAL: State = { z: [Z1, null], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const b = Array.isArray(s.z) ? s.z : [];
  const ok = b.length === 2 && b[0] === Z1 && (b[1] === null || (BANDEJA as readonly number[]).includes(b[1] as number));
  return { z: ok ? ([Z1, b[1] as number | null] as Puestos) : [Z1, null], checked: s.checked === true };
};

export const drivenSpeed = (z: number) => (N1 * Z1) / z;

/** Comprobación completa: engrane (suma de dientes) y velocidad del tambor. */
export function checkTren(z: Puestos) {
  return explicarTren(z, 1, SUMA, N1, -TARGET);
}
export function checkGear(z: number) {
  if (z === 36) return { ok: true, message: "Conseguido: n2 = 120 · 12 ÷ 36 = 40 rpm. La rueda grande gira tres veces más despacio y en sentido contrario." };
  const n = drivenSpeed(z);
  if (n > TARGET) return { ok: false, message: `Con ${z} dientes, n2 = 120 · 12 ÷ ${z} ${plainRelation(n, 1)} rpm: demasiado rápido. Hace falta una rueda con más dientes.` };
  return { ok: false, message: `Con ${z} dientes, n2 = 120 · 12 ÷ ${z} ${plainRelation(n, 1)} rpm: demasiado despacio. Hace falta una rueda con menos dientes.` };
}

function L35Body({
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
  const [withChain, setWithChain] = useState(false);
  const [sel, setSel] = useState<number | null>(null);
  const t = useLiveClock(true, 1.3);

  if (page === 0) {
    const a1 = t * 1.4;
    const x1 = withChain ? 140 : 156;
    const x2 = withChain ? 326 : 156 + ((16 + 24) * 3.8) / 2;
    const a2 = withChain ? a1 * (16 / 24) : -a1 * (16 / 24);
    const phase2 = withChain ? 0 : Math.PI - Math.PI / 24;

    return (
      <>
        <PageHeading eyebrow="Explicar; diente contra diente">Dos ruedas que se empujan</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Un engranaje son dos ruedas dentadas en contacto. La que recibe el motor es la conductora; la otra, la conducida.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Engranadas directamente, giran en sentidos contrarios. Con una cadena entre ellas, como en la bicicleta, giran en el mismo sentido.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rueda conductora y rueda conducida girando en sentidos contrarios">
              <TecDefs id={id} />
              <CadBackdrop id={id} title={withChain ? "TRANSMISIÓN POR CADENA · MISMO SENTIDO" : "ENGRANAJE DIRECTO · SENTIDO CONTRARIO"} />

              {beat >= 1 && (
                <ToggleChip
                  x={280}
                  y={16}
                  w={182}
                  h={22}
                  label={withChain ? "Modo: con cadena" : "Probar con cadena"}
                  ariaLabel="Alternar entre engranaje directo y transmisión por cadena"
                  active={withChain}
                  color={TPAL.accent}
                  onClick={() => setWithChain((v) => !v)}
                />
              )}

              {withChain && <ChainLoop x1={x1} y1={146} r1={(16 * 3.8) / 2} x2={x2} y2={146} r2={(24 * 3.8) / 2} color={TPAL.ink} offset={t * 42} />}

              <Gear cx={x1} cy={146} z={16} m={3.8} color={TPAL.blueprint} angle={a1} showPitch />
              <Gear cx={x2} cy={146} z={24} m={3.8} color={TPAL.accent} phase={phase2} angle={a2} showPitch />

              <Badge x={x1} y={232} text="conductora (16)" tone="blue" w={116} />
              <Badge x={x2} y={232} text="conducida (24)" tone="accent" w={116} />

              {beat >= 1 && (
                <g>
                  <Spin cx={x1} cy={146} r={42} cw color={TPAL.blueprint} />
                  <Spin cx={x2} cy={146} r={58} cw={withChain} color={TPAL.accent} below={!withChain} />
                  <Badge
                    x={240}
                    y={280}
                    text={withChain ? "con cadena → giran en el mismo sentido" : "diente con diente → sentidos contrarios"}
                    tone={withChain ? "ok" : "warn"}
                    w={276}
                  />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const a1 = t * 2.1;
    const a2 = -a1 * (10 / 30);

    return (
      <>
        <PageHeading eyebrow="Explicar; n1; z1 = n2; z2">Dientes y velocidad</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>En cada vuelta, una rueda de z dientes hace pasar z dientes por el contacto. Como las dos comparten ese contacto:</p>
              <Formula tex="n_1 \cdot z_1 = n_2 \cdot z_2" />
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Si el piñón de 10 dientes va a 90 rpm y la rueda tiene 30 dientes: n2 = 90 · 10 ÷ 30 = 30 rpm.</p>
              <Note tone="blue">Rueda grande, giro lento; rueda pequeña, giro rápido.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Piñón de 10 dientes y rueda de 30 dientes">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="RELACIÓN DIENTES · VELOCIDAD (3 : 1)" />

              <Gear cx={142} cy={156} z={10} m={4} color={TPAL.blueprint} angle={a1} showPitch />
              <Gear cx={142 + ((10 + 30) * 4) / 2} cy={156} z={30} m={4} color={TPAL.ok} phase={Math.PI - Math.PI / 30} angle={a2} showPitch />

              <Spin cx={142} cy={156} r={32} cw color={TPAL.blueprint} />
              <Spin cx={222} cy={156} r={72} cw={false} color={TPAL.ok} below />

              <Badge x={142} y={76} text="10 dientes" tone="blue" w={88} />
              <Badge x={294} y={252} text="30 dientes" tone="ok" w={88} />

              {beat >= 1 && (
                <g>
                  <Badge x={142} y={50} text="90 rpm" tone="blue" w={72} />
                  <Badge x={294} y={278} text="30 rpm" tone="ok" w={72} />
                  <Badge x={392} y={84} text="3 vueltas → 1 vuelta" tone="neutral" w={128} />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkTren(state.z) : null;
  const analisis = analizarTren(state.z, 1, SUMA, N1);
  const drumMoving = analisis.salida !== null;
  const drumColor =
    analisis.salida === null
      ? TPAL.steelMid
      : Math.abs(analisis.salida - -TARGET) < 1e-6
        ? TPAL.ok
        : TPAL.warn;
  const drumDeg = drumMoving ? q((((analisis.salida as number) / N1) * t * 2.4 * 180) / Math.PI) : 0;
  const colocar = (i: number) => {
    const r = alPulsarPuesto(state.z, FIJO, sel, i);
    setSel(r.sel);
    if (r.z !== state.z) setState((s) => ({ ...s, z: r.z, checked: false }));
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Monta el tambor</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Un motor mueve un piñón de 12 dientes a 120 rpm. El tambor de una hormigonera tiene que girar a 40 rpm. Los ejes están a distancia fija: solo engranan dos ruedas cuyos dientes suman 48.</p>
          <p className="nb-caption">Coge una rueda de la bandeja y ponla en el puesto B. Prueba varias y mira qué pasa.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: rueda del tambor entre dos ejes a distancia fija">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="HORMIGONERA · META 40 rpm" />

            {/* Motor eléctrico técnico (izquierda, fuera del barrido de las ruedas) */}
            <g pointerEvents="none">
              {/* Patas y base */}
              <rect x={30} y={144} width={78} height={6} rx={2} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1.1} />
              <rect x={38} y={138} width={10} height={7} fill={TPAL.steelStroke} />
              <rect x={90} y={138} width={10} height={7} fill={TPAL.steelStroke} />
              {/* Caja de bornes superior */}
              <rect x={52} y={76} width={34} height={11} rx={2} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.1} />
              <line x1={58} y1={81.5} x2={80} y2={81.5} stroke={TPAL.steelStroke} strokeWidth={0.8} strokeOpacity={0.5} />
              {/* Tapa trasera */}
              <rect x={26} y={91} width={10} height={46} rx={4} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1.2} />
              {/* Carcasa principal */}
              <rect x={34} y={86} width={70} height={56} rx={4} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.4} />
              {/* Aletas de refrigeración arriba y abajo (banda central libre para el rótulo) */}
              {[92, 98, 103, 125, 130, 136].map((fy) => (
                <line key={fy} x1={40} y1={fy} x2={98} y2={fy} stroke={TPAL.steelStroke} strokeWidth={1} strokeOpacity={0.45} />
              ))}
              {/* Banda limpia para texto */}
              <rect x={41} y={106} width={56} height={16} rx={3} fill="#ffffff" fillOpacity={0.78} />
              <text x={69} y={117.5} textAnchor="middle" fontSize={9.5} fontWeight={700} letterSpacing={0.6} fill={TPAL.ink}>
                MOTOR
              </text>
              {/* Brida frontal y eje de salida */}
              <rect x={104} y={97} width={8} height={34} rx={2} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.2} />
              <rect x={112} y={110} width={10} height={8} rx={1} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1.1} />
              {/* Flecha guía hacia el eje A (sin cruzar los dientes) */}
              <line x1={126} y1={114} x2={172} y2={114} stroke={TPAL.blueprint} strokeWidth={1.4} strokeDasharray="3 3" />
              <path d="M168,110.5 L174,114 L168,117.5" fill="none" stroke={TPAL.blueprint} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
            </g>

            {/* Tambor de la hormigonera (derecha, vista frontal con paletas que giran a la velocidad real de salida) */}
            <g pointerEvents="none">
              {/* Flecha guía desde el eje B (fuera de la rueda máxima de 48 dientes) */}
              <line x1={356} y1={114} x2={380} y2={114} stroke={drumColor} strokeWidth={1.4} strokeDasharray="3 3" />
              <path d="M376,110.5 L382,114 L376,117.5" fill="none" stroke={drumColor} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
              {/* Bastidor de apoyo */}
              <line x1={392} y1={134} x2={386} y2={148} stroke={TPAL.steelStroke} strokeWidth={2.5} strokeLinecap="round" />
              <line x1={440} y1={134} x2={446} y2={148} stroke={TPAL.steelStroke} strokeWidth={2.5} strokeLinecap="round" />
              <rect x={380} y={146} width={72} height={4.5} rx={2} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1} />
              {/* Carcasa y boca del tambor */}
              <circle cx={416} cy={114} r={28} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.5} />
              <circle cx={416} cy={114} r={22} fill="#f8fafc" stroke={drumColor} strokeWidth={1.5} />
              {/* Paletas interiores giratorias */}
              <g transform={drumDeg ? `rotate(${drumDeg} 416 114)` : undefined}>
                {[0, 120, 240].map((deg) => (
                  <g key={deg} transform={`rotate(${deg} 416 114)`}>
                    <line x1={416} y1={108} x2={416} y2={93.5} stroke={drumColor} strokeWidth={2.8} strokeLinecap="round" />
                    <path d="M416,94 Q423,95 426,100" fill="none" stroke={drumColor} strokeWidth={2} strokeLinecap="round" />
                  </g>
                ))}
                <circle cx={416} cy={97.5} r={2.2} fill={drumColor} />
              </g>
              <circle cx={416} cy={114} r={6} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={1.3} />
              <circle cx={416} cy={114} r={2.3} fill={TPAL.steelStroke} />
              <text x={416} y={163} textAnchor="middle" fontSize={9.5} fontWeight={700} letterSpacing={0.5} fill={TPAL.ink}>
                TAMBOR
              </text>
            </g>

            <TrenEngranajes
              z={state.z}
              fijo={FIJO}
              etapas={1}
              suma={SUMA}
              n0={N1}
              meta={-TARGET}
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

export default function L35Engranajes() {
  const [state, setState] = useNotebookState("tec1-35", INITIAL, validate);
  const solved = state.checked && checkTren(state.z).ok;

  const pages: NotebookPage[] = [
    {
      title: "Dos ruedas que se empujan",
      beats: 2,
      tutor: {
        say: ["Los dientes de una rueda empujan a los de la otra: no patinan."],
        doubts: [{ id: "correa", label: "¿Y con una correa?", message: "Con correa o cadena las dos ruedas giran en el mismo sentido; engranadas directamente, en sentidos contrarios." }],
      },
    },
    {
      title: "Dientes y velocidad",
      beats: 2,
      tutor: {
        say: ["Por el punto de contacto pasan los mismos dientes por segundo en las dos ruedas."],
        doubts: [{ id: "rpm", label: "¿Qué es rpm?", message: "Revoluciones por minuto: vueltas completas que da la rueda en un minuto." }],
      },
    },
    {
      title: "Monta el tambor",
      done: solved,
      tutor: {
        say: ["Coge una rueda de la bandeja y ponla en el puesto B."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El tambor debe ir a la tercera parte de 120 rpm, así que su rueda tiene el triple de dientes que el piñón. Y recuerda: los dientes de las dos ruedas tienen que sumar 48." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-35" title="Engranajes y transmisión del giro" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L35Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
