"use client";

import type { Dispatch, KeyboardEvent, SetStateAction } from "react";
import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, q, useLiveClock, useTecId } from "./dibujo-tec";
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
const M = 2.25;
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
  const pedalX = PX + 32 * Math.cos(pedalAngle);
  const pedalY = CY + 32 * Math.sin(pedalAngle);
  const limitFill = Math.min(1, ratio / 4);
  const limitMark = LIMIT / 4;
  const changePlate = (p: number) => setState((s) => (s.plate === p ? s : { ...s, plate: p, checked: false }));
  const changeSprocket = (next: number) => {
    const clamped = Math.max(12, Math.min(32, Math.round(next / 2) * 2));
    setState((s) => (s.sprocket === clamped ? s : { ...s, sprocket: clamped, checked: false }));
  };
  const onSprocketKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 2 : -2;
    changeSprocket(state.sprocket + dir);
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Elige la marcha</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">En esta cuesta no puedes mover una marcha en la que la rueda dé más de 1,5 vueltas por pedalada. Elige el plato y el piñón con los que más avanzas sin pasar de ese límite.</p>
          <p className="nb-caption">Cambia de plato y de piñón con los mandos y observa la dureza. La rueda mide 2 m de vuelta.</p>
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
            <BikeWheel cx={SX} cy={CY} r={56} angle={wheelAngle} color={overLimit ? TPAL.warn : TPAL.accent} />

            {/* Anillos guía de los platos y el rango de piñones */}
            <g pointerEvents="none">
              {PLATES.map((p) => (
                <circle
                  key={p}
                  cx={PX}
                  cy={CY}
                  r={q((p * M) / 2)}
                  fill="none"
                  stroke={TPAL.blueprint}
                  strokeWidth={0.9}
                  strokeDasharray="3 3"
                  strokeOpacity={p === state.plate ? 0 : 0.35}
                />
              ))}
              {[12, 32].map((sp) => (
                <circle
                  key={sp}
                  cx={SX}
                  cy={CY}
                  r={q((sp * M) / 2)}
                  fill="none"
                  stroke={TPAL.accent}
                  strokeWidth={0.9}
                  strokeDasharray="3 3"
                  strokeOpacity={sp === state.sprocket ? 0 : 0.35}
                />
              ))}
            </g>

            {/* Cadena animada */}
            <ChainLoop x1={PX} y1={CY} r1={rp} x2={SX} y2={CY} r2={rs} color={chainColor} offset={t * 40 * (state.plate / 36)} />

            {/* Plato y piñón */}
            <Gear cx={PX} cy={CY} z={state.plate} m={M} color={TPAL.blueprint} angle={pedalAngle} />
            <Gear cx={SX} cy={CY} z={state.sprocket} m={M} color={TPAL.accent} angle={wheelAngle} />

            {/* Biela y pedal */}
            <line x1={PX} y1={CY} x2={q(pedalX)} y2={q(pedalY)} stroke={TPAL.steelStroke} strokeWidth={4.5} strokeLinecap="round" />
            <circle cx={q(pedalX)} cy={q(pedalY)} r={4.5} fill={TPAL.ink} />
            <Spin cx={SX} cy={CY} r={63} cw color={overLimit ? TPAL.warn : TPAL.ok} />

            {/* Barra de carga / dureza vs límite 1,5 */}
            <text x={74} y={222} textAnchor="end" fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
              DUREZA
            </text>
            <rect x={82} y={212} width={316} height={12} rx={6} fill="#f1f5f9" stroke={TPAL.panelBorder} />
            <rect
              x={84}
              y={214}
              width={q(limitFill * 312)}
              height={8}
              rx={4}
              fill={overLimit ? TPAL.warn : TPAL.ok}
            />
            <line x1={q(84 + limitMark * 312)} x2={q(84 + limitMark * 312)} y1={207} y2={229} stroke={TPAL.ink} strokeWidth={1.8} />
            <text x={q(84 + limitMark * 312)} y={241} textAnchor="middle" fontSize={9} fontWeight={700} fill={TPAL.ink}>
              máx. 1,5
            </text>

            {/* Mando izquierdo: PLATO (pedales) */}
            <g>
              <rect x={20} y={258} width={206} height={42} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <text x={123} y={270} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={TPAL.muted} pointerEvents="none">
                PLATO (pedales)
              </text>
              {PLATES.map((p, idx) => {
                const bx = 30 + idx * 64;
                const active = state.plate === p;
                return (
                  <g
                    key={p}
                    role="button"
                    tabIndex={0}
                    aria-label={`Elegir plato de ${p} dientes`}
                    aria-pressed={active}
                    data-notebook-interactive="true"
                    style={{ cursor: "pointer" }}
                    onClick={(e) => {
                      e.stopPropagation();
                      changePlate(p);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                        changePlate(p);
                      }
                    }}
                  >
                    <rect
                      x={bx}
                      y={274}
                      width={58}
                      height={22}
                      rx={5}
                      fill={active ? TPAL.blueprint : "#f8fafc"}
                      stroke={active ? TPAL.blueprintDark : TPAL.panelBorder}
                      strokeWidth={1.2}
                    />
                    <text
                      x={bx + 29}
                      y={288.5}
                      textAnchor="middle"
                      fontSize={10.5}
                      fontWeight={700}
                      fill={active ? "#ffffff" : TPAL.ink}
                      pointerEvents="none"
                    >
                      {p}
                    </text>
                  </g>
                );
              })}
            </g>

            {/* Mando derecho: PIÑÓN (rueda) */}
            <g>
              <rect x={242} y={258} width={218} height={42} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <text x={351} y={270} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={TPAL.muted} pointerEvents="none">
                PIÑÓN (rueda)
              </text>
              <g
                role="button"
                tabIndex={state.sprocket > 12 ? 0 : -1}
                aria-label="Piñón más pequeño"
                aria-disabled={state.sprocket <= 12}
                data-notebook-interactive="true"
                style={{ cursor: state.sprocket > 12 ? "pointer" : "default", opacity: state.sprocket > 12 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.sprocket > 12) changeSprocket(state.sprocket - 2);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.sprocket > 12) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeSprocket(state.sprocket - 2);
                  }
                }}
              >
                <rect x={252} y={274} width={54} height={22} rx={5} fill="#f8fafc" stroke={TPAL.accent} strokeWidth={1.2} />
                <text x={279} y={288.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  − 2
                </text>
              </g>

              <g
                role="button"
                tabIndex={0}
                aria-label={`piñón: ${state.sprocket} dientes`}
                data-notebook-interactive="true"
                style={{ cursor: "ew-resize" }}
                onKeyDown={onSprocketKey}
              >
                <rect x={312} y={274} width={78} height={22} rx={5} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.3} />
                <text x={351} y={288.5} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                  {`${state.sprocket} dientes`}
                </text>
              </g>

              <g
                role="button"
                tabIndex={state.sprocket < 32 ? 0 : -1}
                aria-label="Piñón más grande"
                aria-disabled={state.sprocket >= 32}
                data-notebook-interactive="true"
                style={{ cursor: state.sprocket < 32 ? "pointer" : "default", opacity: state.sprocket < 32 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.sprocket < 32) changeSprocket(state.sprocket + 2);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.sprocket < 32) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeSprocket(state.sprocket + 2);
                  }
                }}
              >
                <rect x={396} y={274} width={54} height={22} rx={5} fill="#f8fafc" stroke={TPAL.accent} strokeWidth={1.2} />
                <text x={423} y={288.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  + 2
                </text>
              </g>
            </g>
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
