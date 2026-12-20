"use client";

import type { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { Badge, CadBackdrop, TPAL, TecDefs, TechRail, ToggleChip, q, useLiveClock, useTecId } from "./dibujo-tec";
import { ChainLoop, Gear, PulleyWheel, Spin } from "./mecanismos";

/** Tecnología 1.º ESO · 05 Mecanismos básicos · 7. Mecanismos cotidianos: la bicicleta. */

/** Reto: en una cuesta la rueda no puede dar más de 1,5 vueltas por pedalada; se busca la marcha que más avanza.
 *  vueltas = plato ÷ piñón. Platos 28, 38, 48; piñones de 12 a 32. La mayor relación ≤ 1,5 es 48/32 = 1,5. */
export const LIMIT = 1.5;
export const WHEEL = 2;
export const PLATES = [28, 38, 48] as const;

type State = { plate: number; sprocket: number; checked: boolean };
const INITIAL: State = { plate: 48, sprocket: 12, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const plate = typeof s.plate === "number" && (PLATES as readonly number[]).includes(s.plate) ? s.plate : 48;
  const sprocket = typeof s.sprocket === "number" && s.sprocket >= 12 && s.sprocket <= 32 && s.sprocket % 2 === 0 ? s.sprocket : 12;
  return { plate, sprocket, checked: s.checked === true };
};

export const turns = (plate: number, sprocket: number) => plate / sprocket;

/** La mejor marcha posible dentro del límite (se calcula, no se escribe a mano). */
export const BEST = PLATES.flatMap((p) => Array.from({ length: 11 }, (_, k) => ({ p, s: 12 + 2 * k })))
  .filter(({ p, s }) => turns(p, s) <= LIMIT)
  .reduce((a, b) => (turns(b.p, b.s) > turns(a.p, a.s) ? b : a));

export function checkGearing(plate: number, sprocket: number) {
  const t = turns(plate, sprocket);
  const calc = `${plate}/${sprocket} ${plainRelation(t, 2)} vueltas por pedalada`;
  if (plate === BEST.p && sprocket === BEST.s) return { ok: true, message: `Conseguido: ${calc}, justo el límite. Avanzas 1,5 · 2 = 3 m por pedalada.` };
  if (t > LIMIT) return { ok: false, message: `${calc}: es una marcha demasiado dura para la cuesta.` };
  return { ok: false, message: `${calc}: subes, pero hay otra combinación que avanza más sin pasar de 1,5.` };
}

/** Dibujo del reto. */
const M = 2.6;
const PX = 135;
const SX = 345;
const CY = 132;

function BikeWheel({ cx, cy, r, angle, color = TPAL.steelStroke }: { cx: number; cy: number; r: number; angle: number; color?: string }) {
  return (
    <g pointerEvents="none">
      <circle cx={q(cx)} cy={q(cy)} r={q(r)} fill="none" stroke={TPAL.ink} strokeWidth={5} strokeOpacity={0.85} />
      <circle cx={q(cx)} cy={q(cy)} r={q(r - 4)} fill="none" stroke={color} strokeWidth={1.6} />
      {Array.from({ length: 8 }, (_, idx) => {
        const a = angle + (idx * Math.PI) / 4;
        return (
          <line
            key={idx}
            x1={q(cx)}
            y1={q(cy)}
            x2={q(cx + (r - 5) * Math.cos(a))}
            y2={q(cy + (r - 5) * Math.sin(a))}
            stroke={color}
            strokeWidth={1.1}
            strokeOpacity={0.55}
          />
        );
      })}
      <circle cx={q(cx + (r - 7) * Math.cos(angle))} cy={q(cy + (r - 7) * Math.sin(angle))} r={3} fill={TPAL.warn} />
    </g>
  );
}

function L37Body({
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
  const [climbingMode, setClimbingMode] = useState(false);
  const t = useLiveClock(true, 1.3);

  if (page === 0) {
    const scissorAngle = Math.sin(t * 2.2) * 11;
    const hoistPhase = (1 - Math.cos(t * 1.8)) * 10;

    return (
      <>
        <PageHeading eyebrow="Explicar; palancas, poleas y engranajes en casa">Mecanismos de todos los días</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Palancas: tijeras, alicates, cascanueces, la carretilla o el brazo humano.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Poleas y tornos: la persiana, el tendedero, la grúa de obra o el pozo.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Engranajes y cadenas: la batidora, el reloj de agujas, el taladro de mano y la bicicleta.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Objetos cotidianos agrupados por mecanismo">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="GALERÍA DE MECANISMOS COTIDIANOS" />

              {/* Estación 1: Palanca (tijeras articuladas) */}
              <rect x={24} y={42} width={432} height={78} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <g transform={`rotate(${q(scissorAngle)} 92 81)`}>
                <line x1={48} y1={81} x2={156} y2={81} stroke={TPAL.blueprint} strokeWidth={4} strokeLinecap="round" />
                <circle cx={48} cy={81} r={9} fill="none" stroke={TPAL.blueprint} strokeWidth={2.5} />
              </g>
              <g transform={`rotate(${q(-scissorAngle)} 92 81)`}>
                <line x1={48} y1={81} x2={156} y2={81} stroke={TPAL.steelStroke} strokeWidth={4} strokeLinecap="round" />
                <circle cx={48} cy={81} r={9} fill="none" stroke={TPAL.steelStroke} strokeWidth={2.5} />
              </g>
              <circle cx={92} cy={81} r={3.5} fill={TPAL.warn} />
              <Badge x={250} y={68} text="palanca" tone="blue" w={100} />
              <text x={320} y={96} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
                tijeras, alicates, carretilla
              </text>

              {/* Estación 2: Polea y torno */}
              {beat >= 1 && (
                <g>
                  <rect x={24} y={132} width={432} height={78} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                  <line x1={62} y1={142} x2={132} y2={142} stroke={TPAL.steelStroke} strokeWidth={3} />
                  <line x1={82} y1={164} x2={82} y2={q(194 - hoistPhase * 0.5)} stroke={TPAL.ink} strokeWidth={1.8} />
                  <line x1={110} y1={164} x2={110} y2={q(186 + hoistPhase * 0.5)} stroke={TPAL.warn} strokeWidth={1.8} />
                  <PulleyWheel cx={96} cy={164} r={14} angle={t * 1.8} color={TPAL.accent} strap="top" />
                  <rect x={73} y={q(192 - hoistPhase * 0.5)} width={18} height={12} rx={2} fill={TPAL.woodMid} stroke={TPAL.woodStroke} />
                  <Badge x={250} y={158} text="polea y torno" tone="accent" w={122} />
                  <text x={320} y={186} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
                    persiana, tendedero, grúa
                  </text>
                </g>
              )}

              {/* Estación 3: Engranaje y cadena */}
              {beat >= 2 && (
                <g>
                  <rect x={24} y={222} width={432} height={78} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                  <ChainLoop x1={66} y1={261} r1={20} x2={140} y2={261} r2={12} color={TPAL.ink} offset={t * 36} />
                  <Gear cx={66} cy={261} z={16} m={2.5} color={TPAL.ok} angle={t * 1.5} />
                  <Gear cx={140} cy={261} z={10} m={2.5} color={TPAL.blueprint} angle={t * 1.5 * 1.6} />
                  <Badge x={250} y={248} text="engranaje y cadena" tone="ok" w={144} />
                  <text x={320} y={276} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
                    batidora, reloj, bicicleta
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
    const zPlate = climbingMode ? 22 : 44;
    const zCog = climbingMode ? 22 : 11;
    const ratio = zPlate / zCog;
    const plateM = 2.6;
    const aPedal = t * 1.3;
    const aWheel = aPedal * ratio;
    const rPlate = (zPlate * plateM) / 2;
    const rCog = (zCog * plateM) / 2;
    const pedalX = 140 + 44 * Math.cos(aPedal);
    const pedalY = 166 + 44 * Math.sin(aPedal);

    return (
      <>
        <PageHeading eyebrow="Explicar; plato, cadena, piñón">La bicicleta por dentro</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Cada pedalada da una vuelta al plato. La cadena arrastra el piñón, que gira con la rueda trasera. Como en los engranajes:</p>
              <Formula tex="\text{vueltas de la rueda} = \dfrac{z_\text{plato}}{z_\text{piñón}}" />
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Plato 44 y piñón 11: 4 vueltas por pedalada, marcha dura para llano. Plato 22 y piñón 22: 1 vuelta, marcha suave para cuestas.</p>
              <Note tone="blue">Plato grande y piñón pequeño, avanzas más; plato pequeño y piñón grande, cuesta menos.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Plato, cadena y piñón de una bicicleta">
              <TecDefs id={id} />
              <CadBackdrop id={id} title={climbingMode ? "DESARROLLO SUAVE · CUESTA (22 / 22)" : "DESARROLLO LARGO · LLANO (44 / 11)"} />

              {beat >= 1 && (
                <ToggleChip
                  x={262}
                  y={16}
                  w={198}
                  h={22}
                  label={climbingMode ? "Modo: cuesta (22/22)" : "Modo: llano (44/11)"}
                  ariaLabel="Alternar entre desarrollo de llano y desarrollo de cuesta"
                  active={climbingMode}
                  color={climbingMode ? TPAL.ok : TPAL.warn}
                  onClick={() => setClimbingMode((v) => !v)}
                />
              )}

              {/* Rueda trasera concéntrica con el piñón */}
              <BikeWheel cx={346} cy={166} r={74} angle={aWheel} color={TPAL.accent} />

              {/* Cadena */}
              <ChainLoop x1={140} y1={166} r1={rPlate} x2={346} y2={166} r2={rCog} color={TPAL.ink} offset={t * 48 * (zPlate / 32)} />

              {/* Plato y piñón */}
              <Gear cx={140} cy={166} z={zPlate} m={plateM} color={TPAL.blueprint} angle={aPedal} />
              <Gear cx={346} cy={166} z={zCog} m={plateM} color={TPAL.accent} angle={aWheel} />

              {/* Biela y pedal del ciclista */}
              <line x1={140} y1={166} x2={q(pedalX)} y2={q(pedalY)} stroke={TPAL.steelStroke} strokeWidth={5} strokeLinecap="round" />
              <line x1={140} y1={166} x2={q(pedalX)} y2={q(pedalY)} stroke={TPAL.steelLight} strokeWidth={2} strokeLinecap="round" />
              <rect x={q(pedalX - 9)} y={q(pedalY - 4)} width={18} height={8} rx={2} fill={TPAL.ink} />

              <Badge x={140} y={266} text={`plato · ${zPlate}`} tone="blue" w={92} />
              <Badge x={346} y={266} text={`piñón · ${zCog}`} tone="accent" w={92} />

              {beat >= 1 && (
                <Badge
                  x={240}
                  y={58}
                  text={`${zPlate} ÷ ${zCog} = ${plainRelation(ratio, 1)} ${ratio === 1 ? "vuelta" : "vueltas"} por pedalada`}
                  tone={climbingMode ? "ok" : "warn"}
                  w={256}
                />
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkGearing(state.plate, state.sprocket) : null;
  const solved = result?.ok === true;
  const ratio = turns(state.plate, state.sprocket);
  const rp = (state.plate * M) / 2;
  const rs = (state.sprocket * M) / 2;
  const overLimit = ratio > LIMIT;
  const chainColor = solved ? TPAL.ok : overLimit ? TPAL.warn : TPAL.ink;

  const pedalAngle = t * 1.25;
  const wheelAngle = pedalAngle * ratio;
  const pedalX = PX + 40 * Math.cos(pedalAngle);
  const pedalY = CY + 40 * Math.sin(pedalAngle);
  const limitFill = Math.min(1, ratio / 4);
  const limitMark = LIMIT / 4;

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Elige la marcha</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">En esta cuesta no puedes mover una marcha en la que la rueda dé más de 1,5 vueltas por pedalada. Elige el plato y el piñón con los que más avanzas sin pasar de ese límite.</p>
          <p className="nb-caption">Arrastra los puntos de las escalas. La rueda mide 2 m de vuelta.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: plato y piñón de una bicicleta">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="DESARROLLO EN CUESTA · LÍMITE 1,5 VUELTAS" />

            <Badge
              x={240}
              y={46}
              text={`${num(state.plate)} ÷ ${num(state.sprocket)} ${plainRelation(ratio, 2)} vueltas; avance ${plainRelation(ratio * WHEEL, 2)} m`}
              tone={overLimit ? "warn" : "ok"}
              w={290}
            />

            {/* Rueda trasera de 2 m concéntrica con el piñón */}
            <BikeWheel cx={SX} cy={CY} r={72} angle={wheelAngle} color={overLimit ? TPAL.warn : TPAL.accent} />

            {/* Cadena animada */}
            <ChainLoop x1={PX} y1={CY} r1={rp} x2={SX} y2={CY} r2={rs} color={chainColor} offset={t * 40 * (state.plate / 36)} />

            {/* Plato y piñón */}
            <Gear cx={PX} cy={CY} z={state.plate} m={M} color={TPAL.blueprint} angle={pedalAngle} />
            <Gear cx={SX} cy={CY} z={state.sprocket} m={M} color={TPAL.accent} angle={wheelAngle} />

            {/* Biela y pedal */}
            <line x1={PX} y1={CY} x2={q(pedalX)} y2={q(pedalY)} stroke={TPAL.steelStroke} strokeWidth={4.5} strokeLinecap="round" />
            <circle cx={q(pedalX)} cy={q(pedalY)} r={4.5} fill={TPAL.ink} />
            <Spin cx={SX} cy={CY} r={80} cw color={overLimit ? TPAL.warn : TPAL.ok} />

            {/* Barra de carga / dureza vs límite 1,5 */}
            <text x={74} y={229} textAnchor="end" fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
              DUREZA
            </text>
            <rect x={82} y={219} width={316} height={12} rx={6} fill="#f1f5f9" stroke={TPAL.panelBorder} />
            <rect
              x={84}
              y={221}
              width={q(limitFill * 312)}
              height={8}
              rx={4}
              fill={overLimit ? TPAL.warn : TPAL.ok}
            />
            <line x1={q(84 + limitMark * 312)} x2={q(84 + limitMark * 312)} y1={214} y2={236} stroke={TPAL.ink} strokeWidth={1.8} />
            <text x={q(84 + limitMark * 312)} y={246} textAnchor="middle" fontSize={9} fontWeight={700} fill={TPAL.ink}>
              máx. 1,5
            </text>

            <TechRail
              x0={148}
              y={268}
              width={218}
              min={28}
              max={48}
              step={10}
              value={state.plate}
              label="plato"
              unit=""
              color={TPAL.blueprint}
              onChange={(v) => setState((s) => (s.plate === v ? s : { ...s, plate: v, checked: false }))}
            />
            <TechRail
              x0={148}
              y={298}
              width={218}
              min={12}
              max={32}
              step={2}
              value={state.sprocket}
              label="piñón"
              unit=""
              color={TPAL.accent}
              onChange={(v) => setState((s) => (s.sprocket === v ? s : { ...s, sprocket: v, checked: false }))}
            />
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L37Bicicleta() {
  const [state, setState] = useNotebookState("tec1-37", INITIAL, validate);
  const solved = state.checked && checkGearing(state.plate, state.sprocket).ok;

  const pages: NotebookPage[] = [
    {
      title: "Mecanismos de todos los días",
      beats: 3,
      tutor: {
        say: ["Casi todos los objetos con piezas que se mueven esconden alguno de los mecanismos del tema."],
        doubts: [{ id: "tijeras", label: "¿Unas tijeras son una palanca?", message: "Dos palancas de primer género unidas por el mismo eje, que hace de apoyo." }],
      },
    },
    {
      title: "La bicicleta por dentro",
      beats: 2,
      tutor: {
        say: ["El plato va con los pedales; el piñón, con la rueda trasera; la cadena los une."],
        doubts: [{ id: "cambio", label: "¿Qué hace el cambio?", message: "Pasa la cadena a otro plato u otro piñón: cambia la relación sin bajarte." }],
      },
    },
    {
      title: "Elige la marcha",
      done: solved,
      tutor: {
        say: ["Cambia el plato y el piñón por los que pasa la cadena."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Vueltas = plato ÷ piñón. Busca la división más grande que no pase de 1,5." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-37" title="Mecanismos cotidianos: la bicicleta" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L37Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
