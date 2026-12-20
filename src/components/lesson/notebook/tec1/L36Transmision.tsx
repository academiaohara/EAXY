"use client";

import type { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { Badge, CadBackdrop, IsoBlock, TPAL, TecDefs, TechRail, ToggleChip, q, useLiveClock, useTecId } from "./dibujo-tec";
import { Gear, GearSide, Spin } from "./mecanismos";

/** Tecnología 1.º ESO · 05 Mecanismos básicos · 6. Relación de transmisión y trenes de engranajes. */

/** Reto: reductor de dos etapas con piñones de 10 dientes; el motor va a 1600 rpm y la salida debe ir a 100 rpm.
 *  n4 = 1600 · (10 ÷ z2) · (10 ÷ z4) = 100 → z2 · z4 = 1600; entre 10 y 60 de 10 en 10 solo vale 40 y 40. */
export const MOTOR = 1600;
export const TARGET = 100;
export const PINION = 10;

type State = { z2: number; z4: number; checked: boolean };
const INITIAL: State = { z2: 20, z4: 20, checked: false };
const okTeeth = (z: unknown) => typeof z === "number" && z >= 10 && z <= 60 && z % 10 === 0;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { z2: okTeeth(s.z2) ? (s.z2 as number) : 20, z4: okTeeth(s.z4) ? (s.z4 as number) : 20, checked: s.checked === true };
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

/** Dibujo del reto: el árbol intermedio lleva la rueda z2 y el piñón z3 juntos. */
const K = 2;
const YA = 44;
const RP = (PINION * K) / 2;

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

  const result = state.checked ? checkTrain(state.z2, state.z4) : null;
  const solved = result?.ok === true;
  const yb = YA + RP + (state.z2 * K) / 2;
  const yc = yb + RP + (state.z4 * K) / 2;
  const nMid = middle(state.z2);
  const nOut = output(state.z2, state.z4);
  const outOk = nOut === TARGET;
  const outTone = outOk ? "ok" : "warn";

  // Velocidades visuales escaladas para apreciar en vivo la reducción entre etapas
  const scroll1 = t * 56;
  const scroll2 = -scroll1 * (PINION / state.z2);
  const scroll3 = -scroll2 * (PINION / state.z4);

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Monta el reductor</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">El motor de una persiana gira a 1600 rpm y el eje de salida debe ir a 100 rpm. El tren tiene dos piñones de 10 dientes. Elige los dientes de las dos ruedas grandes.</p>
          <p className="nb-caption">Arrastra los puntos de las escalas.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: tren reductor de dos etapas visto de canto">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="REDUCTOR DE PERSIANA · 1600 → 100 rpm" />

            {/* Motor M */}
            <IsoBlock x={22} y={YA - 14} w={34} h={28} dx={4} dy={-3} frontFill={`url(#${id}-steel)`} topFill={TPAL.steelLight} sideFill={TPAL.steelDark} stroke={TPAL.steelStroke} />
            <text x={39} y={YA + 4} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
              M
            </text>

            {/* Tres árboles paralelos */}
            <line x1={56} x2={138} y1={YA} y2={YA} stroke={TPAL.steelStroke} strokeWidth={3.5} />
            <line x1={74} x2={278} y1={q(yb)} y2={q(yb)} stroke={TPAL.steelStroke} strokeWidth={3.5} />
            <line x1={216} x2={304} y1={q(yc)} y2={q(yc)} stroke={TPAL.steelStroke} strokeWidth={3.5} />

            {/* Ruedas vistas de canto con movimiento proporcional a su velocidad */}
            <GearSide x={102} y={YA} z={PINION} k={K} color={TPAL.blueprint} w={18} scroll={scroll1} />
            <GearSide x={102} y={q(yb)} z={state.z2} k={K} color={TPAL.accent} w={18} scroll={scroll2} />
            <GearSide x={244} y={q(yb)} z={PINION} k={K} color={TPAL.blueprint} w={18} scroll={scroll2} />
            <GearSide x={244} y={q(yc)} z={state.z4} k={K} color={outOk ? TPAL.ok : TPAL.warn} w={18} scroll={scroll3} />

            {/* Telemetría por eje */}
            <Badge x={208} y={YA} text="1600 rpm · z1 = z3 = 10" tone="blue" w={144} />
            <Badge x={366} y={q(yb)} text={`z2 = ${num(state.z2)} · n2 ${plainRelation(nMid, 1)} rpm`} tone="accent" w={160} />
            <Badge x={378} y={q(yc)} text={`salida ${plainRelation(nOut, 1)} rpm`} tone={solved || outOk ? "ok" : outTone} w={140} />

            <TechRail
              x0={148}
              y={274}
              width={218}
              min={10}
              max={60}
              step={10}
              value={state.z2}
              label="z2"
              unit=""
              color={TPAL.accent}
              onChange={(v) => setState((s) => (s.z2 === v ? s : { ...s, z2: v, checked: false }))}
            />
            <TechRail
              x0={148}
              y={302}
              width={218}
              min={10}
              max={60}
              step={10}
              value={state.z4}
              label="z4"
              unit=""
              color={TPAL.warn}
              onChange={(v) => setState((s) => (s.z4 === v ? s : { ...s, z4: v, checked: false }))}
            />
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L36Transmision() {
  const [state, setState] = useNotebookState("tec1-36", INITIAL, validate);
  const solved = state.checked && checkTrain(state.z2, state.z4).ok;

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
        say: ["Ajusta los dientes de las dos ruedas grandes del tren."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "De 1600 a 100 hay que dividir entre 16. Repártelo en dos etapas iguales." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-36" title="Relación de transmisión y trenes" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L36Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
