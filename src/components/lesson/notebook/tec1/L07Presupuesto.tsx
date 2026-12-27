"use client";

import { type KeyboardEvent, useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { euros } from "./piezas";
import { useTween } from "../tween";
import {
  Badge,
  CadBackdrop,
  DimLine,
  ForceArrow,
  IsoBlock,
  q,
  TecDefs,
  ToggleChip,
  TPAL,
  useTecId,
} from "./dibujo-tec";

/** Tecnología 1.º ESO · 01 La tecnología y el proceso tecnológico · 7. Presupuesto, evaluación y propuestas de mejora. */

/** Reto: perchero para 25 mochilas, un gancho por mochila. Listón de 3,50 € (10 ganchos por listón), gancho de 0,40 €,
 *  10 % para imprevistos y 25 € como máximo. 3 listones + 25 ganchos = 20,50 € → 22,55 € con imprevistos. */
export const BAGS = 25;
export const PER_BAR = 10;
export const BAR_PRICE = 3.5;
export const HOOK_PRICE = 0.4;
export const MARGIN = 0.1;
export const BUDGET = 25;

type State = { bars: number; hooks: number; checked: boolean };
const INITIAL: State = { bars: 0, hooks: 0, checked: false };
const int = (v: unknown, hi: number) => (typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= hi ? v : 0);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { bars: int(s.bars, 5), hooks: int(s.hooks, 40), checked: s.checked === true };
};

/** Coste de materiales y total con imprevistos, en céntimos redondeados. */
export const materials = (bars: number, hooks: number) => Math.round((bars * BAR_PRICE + hooks * HOOK_PRICE) * 100) / 100;
export const total = (bars: number, hooks: number) => Math.round(materials(bars, hooks) * (1 + MARGIN) * 100) / 100;

export function checkRack(bars: number, hooks: number) {
  const t = total(bars, hooks);
  if (hooks < BAGS) return { ok: false, message: `Con ${hooks} ganchos no cuelgan las 25 mochilas: no cumple el requisito.` };
  if (hooks > bars * PER_BAR) return { ok: false, message: `${hooks} ganchos necesitan ${Math.ceil(hooks / PER_BAR)} listones y solo hay ${bars}.` };
  if (t > BUDGET) return { ok: false, message: `Total con imprevistos: ${euros(t)}. Te pasas de los 25 €.` };
  if (hooks > BAGS) return { ok: false, message: `Cumple y cabe en el presupuesto, pero sobran ${hooks - BAGS} ganchos: es gasto que no hace falta.` };
  return { ok: true, message: `Conseguido: 3 · 3,50 + 25 · 0,40 = 20,50 €; con el 10 % de imprevistos, ${euros(t)}, por debajo de 25 €.` };
}

/** Dibujo del reto: listones en pared de taller. */
const LX = 34;
const LY = (b: number) => 56 + b * 36;

export default function L07Presupuesto() {
  const svgId = useTecId();
  const [state, setState] = useNotebookState("tec1-07", INITIAL, validate);
  const [bracketOn, setBracketOn] = useState<boolean | null>(null);
  const [testLoad, setTestLoad] = useState<3 | 5 | 7>(5);

  const result = state.checked ? checkRack(state.bars, state.hooks) : null;
  const solved = result?.ok === true;
  const m = materials(state.bars, state.hooks);
  const t = total(state.bars, state.hooks);
  const hooks = Array.from({ length: state.hooks }, (_, k) => ({ b: Math.floor(k / PER_BAR), s: k % PER_BAR }));

  const pages: NotebookPage[] = [
    {
      title: "El presupuesto",
      beats: 3,
      tutor: {
        say: ["Un presupuesto estima lo que va a costar el proyecto antes de comprar nada."],
        doubts: [{ id: "margen", label: "¿Por qué un margen para imprevistos?", message: "Porque siempre se rompe una broca o se tuerce un tornillo. Un 10 % de más evita quedarse sin dinero a mitad del proyecto." }],
      },
    },
    {
      title: "Evaluar y mejorar",
      beats: 2,
      tutor: {
        say: ["Al final se comprueba si el producto cumple los requisitos, con criterios que se puedan medir."],
        doubts: [{ id: "opinion", label: "¿«Queda bonito» es un criterio?", message: "No sirve para evaluar: es una opinión. Un criterio sería «aguanta 5 kg por gancho durante un minuto»." }],
      },
    },
    {
      title: "Ajusta el presupuesto",
      done: solved,
      tutor: {
        say: ["Elige listones y ganchos para colgar 25 mochilas sin pasarte de 25 €, contando un 10 % para imprevistos."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Un gancho por mochila: 25 ganchos. Cada listón lleva 10, así que hacen falta 3 listones." }],
      },
    },
  ];

  const resetAll = () => {
    setBracketOn(null);
    setTestLoad(5);
    setState(INITIAL);
  };

  return (
    <Notebook lessonId="tec1-07" title="Presupuesto, evaluación y propuestas de mejora" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L07Body
          svgId={svgId}
          page={page}
          beat={beat}
          state={state}
          setState={setState}
          result={result}
          solved={solved}
          m={m}
          t={t}
          hooks={hooks}
          bracketOn={bracketOn}
          setBracketOn={setBracketOn}
          testLoad={testLoad}
          setTestLoad={setTestLoad}
        />
      )}
    </Notebook>
  );
}

function L07Body({
  svgId,
  page,
  beat,
  state,
  setState,
  result,
  solved,
  m,
  t,
  hooks,
  bracketOn,
  setBracketOn,
  testLoad,
  setTestLoad,
}: {
  svgId: string;
  page: number;
  beat: number;
  state: State;
  setState: (updater: State | ((prev: State) => State)) => void;
  result: { ok: boolean; message: string } | null;
  solved: boolean;
  m: number;
  t: number;
  hooks: { b: number; s: number }[];
  bracketOn: boolean | null;
  setBracketOn: (v: boolean | null) => void;
  testLoad: 3 | 5 | 7;
  setTestLoad: (v: 3 | 5 | 7) => void;
}) {
  const hasBracket = bracketOn ?? beat >= 1;
  const maxKg = hasBracket ? 8 : 4;
  const overloaded = testLoad > maxKg;
  const sagDeg = useTween(overloaded ? 11 : 0, `${page}-${hasBracket}-${testLoad}`);

  if (page === 0) {
    const items = [
      { label: "2 tableros · 13,00 €", v: 13, front: `url(#${svgId}-wood)`, top: TPAL.woodLight, side: TPAL.woodDark, stroke: TPAL.woodStroke },
      { label: "tornillos · 3,20 €", v: 3.2, front: `url(#${svgId}-steel)`, top: TPAL.steelLight, side: TPAL.steelDark, stroke: TPAL.steelStroke },
      { label: "cola · 2,40 €", v: 2.4, front: TPAL.blueprintSoft, top: "#dbeafe", side: "#93c5fd", stroke: TPAL.blueprint },
      { label: "barniz · 5,90 €", v: 5.9, front: TPAL.okSoft, top: "#bbf7d0", side: "#86efac", stroke: TPAL.ok },
    ].filter((_, i) => i === 0 || beat >= 1);

    const scalePx = 7.4;
    const baseY = 270;
    const sumMat = items.reduce((s, it) => s + it.v, 0);

    return (
      <>
        <PageHeading eyebrow="Explicar; cantidad por precio">El presupuesto</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>El coste de cada material es la cantidad por su precio unitario: 2 tableros a 6,50 € suman 13,00 €.</p>
              <Formula tex="\text{coste} = \text{cantidad} \times \text{precio unitario}" />
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Se suman todas las partidas: tableros 13,00 €, tornillos 3,20 €, cola 2,40 € y barniz 5,90 € dan 24,50 €.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Por seguridad se añade un margen de imprevistos del 10 % para roturas o ajustes.</p>
              <Note tone="blue">24,50 € + 10 % = 26,95 €.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Columna apilada 2.5D con el presupuesto de materiales e imprevistos">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Desglose de presupuesto · columna acumulada" />

              <line x1={68} x2={420} y1={baseY} y2={baseY} stroke={TPAL.steelStroke} strokeWidth={1.3} />

              {items.map((it, idx) => {
                const below = items.slice(0, idx).reduce((s, qx) => s + qx.v, 0);
                const h = q(it.v * scalePx);
                const y = q(baseY - (below + it.v) * scalePx);
                return (
                  <g key={it.label}>
                    <IsoBlock
                      x={140}
                      y={y}
                      w={86}
                      h={h}
                      dx={8}
                      dy={-5}
                      frontFill={it.front}
                      topFill={it.top}
                      sideFill={it.side}
                      stroke={it.stroke}
                    />
                    <line x1={236} x2={252} y1={q(y + h / 2)} y2={q(y + h / 2)} stroke={it.stroke} strokeWidth={1} />
                    <text x={258} y={q(y + h / 2 + 4)} fontSize={11.5} fontWeight={600} fill={TPAL.ink}>
                      {it.label}
                    </text>
                  </g>
                );
              })}

              {beat >= 2 && (
                <g pointerEvents="none">
                  <rect
                    x={140}
                    y={q(baseY - 26.95 * scalePx)}
                    width={86}
                    height={q(2.45 * scalePx)}
                    fill={TPAL.warnSoft}
                    stroke={TPAL.warn}
                    strokeWidth={1.4}
                    strokeDasharray="4 3"
                  />
                  <text x={258} y={q(baseY - 25.7 * scalePx + 4)} fontSize={11} fontWeight={700} fill={TPAL.warn}>
                    +10 % imprevistos (2,45 €)
                  </text>
                  <DimLine x1={120} y1={baseY} x2={120} y2={q(baseY - 26.95 * scalePx)} label="26,95 €" offset={-26} color={TPAL.blueprintDark} />
                </g>
              )}

              {beat >= 1 && beat < 2 && (
                <DimLine x1={120} y1={baseY} x2={120} y2={q(baseY - sumMat * scalePx)} label={euros(sumMat)} offset={-26} color={TPAL.blueprint} />
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    return (
      <>
        <PageHeading eyebrow="Explicar; criterios medibles">Evaluar y mejorar</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Se ensaya con criterios medibles (carga, coste, plazo). El gancho sin refuerzo cedió a los 5 kg: solo aguantaba 4 kg.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Con esa medida se diseña una mejora concreta: atornillar una escuadra metálica y repetir el ensayo.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Banco de ensayo de carga de un gancho con y sin escuadra de refuerzo">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Banco de ensayo mecánico · prueba la carga" />

              {/* Pared de ladrillo/hormigón */}
              <rect x={44} y={56} width={22} height={192} fill={`url(#${svgId}-stone)`} stroke={TPAL.stoneStroke} strokeWidth={1.3} />

              {/* Conjunto listón + gancho + pesa que cede si hay sobrecarga */}
              <g transform={`rotate(${q(sagDeg)} 66 96)`}>
                <IsoBlock
                  x={66}
                  y={84}
                  w={146}
                  h={18}
                  dx={6}
                  dy={-4}
                  frontFill={`url(#${svgId}-wood)`}
                  topFill={TPAL.woodLight}
                  sideFill={TPAL.woodDark}
                  stroke={TPAL.woodStroke}
                />

                {/* Escuadra metálica de refuerzo */}
                {hasBracket && (
                  <g>
                    <path d="M66,102 L114,102 L66,150 Z" fill={`url(#${svgId}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.4} strokeLinejoin="round" />
                    <circle cx={74} cy={112} r={2.2} fill={TPAL.ink} />
                    <circle cx={96} cy={108} r={2.2} fill={TPAL.ink} />
                    <circle cx={74} cy={134} r={2.2} fill={TPAL.ink} />
                  </g>
                )}

                {/* Gancho y pesa calibrada */}
                <path d="M168,102 L168,132 Q168,146 180,146 Q190,146 190,136" fill="none" stroke={TPAL.steelStroke} strokeWidth={3.2} strokeLinecap="round" />
                <line x1={180} x2={180} y1={146} y2={170} stroke={TPAL.ink} strokeWidth={1.4} />
                <IsoBlock
                  x={152}
                  y={170}
                  w={56}
                  h={42}
                  dx={7}
                  dy={-5}
                  frontFill={overloaded ? TPAL.warnSoft : `url(#${svgId}-steel)`}
                  topFill={overloaded ? "#fed7aa" : TPAL.steelLight}
                  sideFill={overloaded ? "#fdba74" : TPAL.steelDark}
                  stroke={overloaded ? TPAL.warn : TPAL.steelStroke}
                />
                <text x={180} y={196} textAnchor="middle" fontSize={13} fontWeight={700} fill={overloaded ? TPAL.warn : TPAL.ink}>
                  {`${testLoad} kg`}
                </text>
                <ForceArrow x1={222} y1={174} x2={222} y2={212} label="carga" color={overloaded ? TPAL.warn : TPAL.blueprint} width={2.2} />
              </g>

              {/* Panel de diagnóstico */}
              <rect x={262} y={64} width={192} height={154} rx={8} fill="#ffffff" stroke={overloaded ? TPAL.warn : TPAL.ok} strokeWidth={1.4} />
              <text x={276} y={86} fontSize={10} fontWeight={700} fill={TPAL.muted}>
                RESULTADO DEL ENSAYO
              </text>
              <Badge x={358} y={110} text={`Límite unión: ${maxKg} kg`} tone={hasBracket ? "ok" : "neutral"} w={164} />
              <Badge
                x={358}
                y={142}
                text={overloaded ? `✕ Cede a ${testLoad} kg` : `✓ Aguanta ${testLoad} kg`}
                tone={overloaded ? "warn" : "ok"}
                w={164}
              />
              <text x={276} y={176} fontSize={10.5} fontWeight={600} fill={TPAL.ink}>
                {hasBracket ? "Mejora: escuadra metálica" : "Sin refuerzo: cede la madera"}
              </text>
              <text x={276} y={194} fontSize={9.5} fill={TPAL.muted}>
                {hasBracket ? "Duplica la resistencia de la unión." : "Pulsa «Montar escuadra» para reforzar."}
              </text>

              {/* Controles interactivos de ensayo */}
              <ToggleChip
                x={24}
                y={274}
                w={162}
                label={hasBracket ? "Escuadra montada" : "Montar escuadra"}
                active={hasBracket}
                color={TPAL.ok}
                ariaLabel="Poner o quitar escuadra metálica de refuerzo"
                onClick={() => setBracketOn(!hasBracket)}
              />
              <ToggleChip
                x={198}
                y={274}
                w={140}
                label={`Probar carga: ${testLoad} kg`}
                active={testLoad > 3}
                color={TPAL.blueprint}
                ariaLabel="Cambiar la pesa de ensayo entre 3 kg, 5 kg y 7 kg"
                onClick={() => setTestLoad(testLoad === 3 ? 5 : testLoad === 5 ? 7 : 3)}
              />
              <Badge x={456} y={286} text={overloaded ? "Requiere mejora" : "Aprobado"} tone={overloaded ? "warn" : "ok"} anchor="end" />
            </svg>
          </div>
        </div>
      </>
    );
  }

  const gaugeBaseY = 164;
  const gaugePx = 3.2;
  const matH = q(Math.min(92, m * gaugePx));
  const totH = q(Math.min(92, t * gaugePx));
  const capOk = state.hooks <= state.bars * PER_BAR;
  const enoughBags = state.hooks >= BAGS;
  const underBudget = t <= BUDGET;
  const changeBars = (next: number) => {
    const clamped = Math.max(0, Math.min(5, Math.round(next)));
    setState((s) => (s.bars === clamped ? s : { ...s, bars: clamped, checked: false }));
  };
  const changeHooks = (next: number) => {
    const clamped = Math.max(0, Math.min(40, Math.round(next)));
    setState((s) => (s.hooks === clamped ? s : { ...s, hooks: clamped, checked: false }));
  };
  const onBarsKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : -1;
    changeBars(state.bars + dir);
  };
  const onHooksKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : -1;
    changeHooks(state.hooks + dir);
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ajusta el presupuesto</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Un perchero debe colgar 25 mochilas, una por gancho. Cada listón (3,50 €) lleva 10 ganchos (0,40 € cada uno). Hay 25 € y se reserva un 10 % para imprevistos.</p>
          <p className="nb-caption">Añade listones y ganchos con − / +. El indicador derecho suma el 10 % de imprevistos.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Banco de montaje y medidor de presupuesto de perchero">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Montaje de perchero · 10 ganchos por listón" />

            {/* Pared de montaje (listones y ganchos) */}
            <rect x={22} y={40} width={256} height={192} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.1} />
            {state.bars === 0 && state.hooks === 0 && (
              <text x={150} y={136} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
                Añade listones y ganchos con − / +
              </text>
            )}

            {Array.from({ length: state.bars }, (_, b) => (
              <g key={b}>
                <IsoBlock
                  x={LX}
                  y={LY(b)}
                  w={220}
                  h={13}
                  dx={5}
                  dy={-3}
                  frontFill={`url(#${svgId}-wood)`}
                  topFill={TPAL.woodLight}
                  sideFill={TPAL.woodDark}
                  stroke={TPAL.woodStroke}
                />
                {Array.from({ length: PER_BAR }, (_, s) => (
                  <circle key={s} cx={LX + 12 + s * 22} cy={LY(b) + 6.5} r={1.8} fill={TPAL.woodStroke} fillOpacity={0.45} pointerEvents="none" />
                ))}
              </g>
            ))}

            {hooks.map(({ b, s }) => {
              const hx = LX + 12 + s * 22;
              const hy = LY(Math.min(b, 4));
              const loose = b >= state.bars;
              return (
                <g key={`${b}-${s}`} pointerEvents="none">
                  <path
                    d={`M${hx},${hy + 8} L${hx},${hy + 17} Q${hx},${hy + 22} ${hx + 4.5},${hy + 22} Q${hx + 8},${hy + 22} ${hx + 8},${hy + 18}`}
                    fill="none"
                    stroke={loose ? TPAL.warn : TPAL.steelStroke}
                    strokeWidth={2}
                    strokeDasharray={loose ? "3 2" : undefined}
                  />
                  {!loose && (
                    <rect x={hx - 3} y={hy + 21} width={10} height={8} rx={2} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={0.9} />
                  )}
                </g>
              );
            })}

            {/* Medidor técnico de presupuesto 2.5D */}
            <rect x={290} y={40} width={168} height={192} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.1} />
            <text x={302} y={58} fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
              PRESUPUESTO (+10 %)
            </text>

            {/* Línea límite 25,00 € */}
            <line x1={300} x2={448} y1={q(gaugeBaseY - BUDGET * gaugePx)} y2={q(gaugeBaseY - BUDGET * gaugePx)} stroke={TPAL.warn} strokeWidth={1.7} strokeDasharray="5 3" />
            <text x={446} y={q(gaugeBaseY - BUDGET * gaugePx - 4)} textAnchor="end" fontSize={9.5} fontWeight={700} fill={TPAL.warn}>
              máx. 25,00 €
            </text>

            {/* Base cero */}
            <line x1={300} x2={448} y1={gaugeBaseY} y2={gaugeBaseY} stroke={TPAL.steelStroke} strokeWidth={1.2} />

            {/* Columna materiales + margen */}
            {m > 0 && (
              <IsoBlock
                x={306}
                y={q(gaugeBaseY - matH)}
                w={36}
                h={matH}
                dx={5}
                dy={-3}
                frontFill={underBudget ? `url(#${svgId}-ok-bar)` : `url(#${svgId}-warn-bar)`}
                topFill={underBudget ? "#86efac" : "#fdba74"}
                sideFill={underBudget ? TPAL.ok : TPAL.warn}
                stroke={TPAL.ink}
              />
            )}
            {totH > matH && (
              <rect
                x={306}
                y={q(gaugeBaseY - totH)}
                width={36}
                height={q(totH - matH)}
                fill={TPAL.blueprintSoft}
                stroke={TPAL.blueprint}
                strokeWidth={1.2}
                strokeDasharray="3 2"
              />
            )}

            {/* Telemetría numérica del medidor (a la derecha de la barra, sin solapes) */}
            <text x={404} y={118} textAnchor="middle" fontSize={14} fontWeight={700} fill={solved ? TPAL.ok : underBudget ? TPAL.ink : TPAL.warn}>
              {euros(t)}
            </text>
            <text x={404} y={136} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
              {`mat: ${euros(m)}`}
            </text>
            <Badge
              x={374}
              y={186}
              text={`${state.hooks} / ${BAGS} mochilas`}
              tone={enoughBags && capOk ? "ok" : capOk ? "neutral" : "warn"}
              w={142}
            />
            <Badge
              x={374}
              y={214}
              text={!capOk ? "Faltan listones" : underBudget ? "Dentro de límite" : "Supera 25 €"}
              tone={capOk && underBudget ? "ok" : "warn"}
              w={142}
            />

            {/* Mando izquierdo: LISTONES (3,50 €) */}
            <g>
              <rect x={20} y={256} width={206} height={42} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <text x={123} y={268} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={TPAL.muted} pointerEvents="none">
                LISTONES (3,50 €)
              </text>
              <g
                role="button"
                tabIndex={state.bars > 0 ? 0 : -1}
                aria-label="Quitar un listón"
                aria-disabled={state.bars <= 0}
                data-notebook-interactive="true"
                style={{ cursor: state.bars > 0 ? "pointer" : "default", opacity: state.bars > 0 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.bars > 0) changeBars(state.bars - 1);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.bars > 0) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeBars(state.bars - 1);
                  }
                }}
              >
                <rect x={30} y={272} width={54} height={22} rx={5} fill="#f8fafc" stroke={TPAL.woodStroke} strokeWidth={1.2} />
                <text x={57} y={286.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.woodStroke} pointerEvents="none">
                  − 1
                </text>
              </g>
              <g
                role="button"
                tabIndex={0}
                aria-label={`listones: ${state.bars}`}
                data-notebook-interactive="true"
                style={{ cursor: "ew-resize" }}
                onKeyDown={onBarsKey}
              >
                <rect x={90} y={272} width={66} height={22} rx={5} fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={1.3} />
                <text x={123} y={286.5} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                  {`${state.bars}`}
                </text>
              </g>
              <g
                role="button"
                tabIndex={state.bars < 5 ? 0 : -1}
                aria-label="Añadir un listón"
                aria-disabled={state.bars >= 5}
                data-notebook-interactive="true"
                style={{ cursor: state.bars < 5 ? "pointer" : "default", opacity: state.bars < 5 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.bars < 5) changeBars(state.bars + 1);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.bars < 5) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeBars(state.bars + 1);
                  }
                }}
              >
                <rect x={162} y={272} width={54} height={22} rx={5} fill="#f8fafc" stroke={TPAL.woodStroke} strokeWidth={1.2} />
                <text x={189} y={286.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.woodStroke} pointerEvents="none">
                  + 1
                </text>
              </g>
            </g>

            {/* Mando derecho: GANCHOS (0,40 €) */}
            <g>
              <rect x={242} y={256} width={218} height={42} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <text x={351} y={268} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={TPAL.muted} pointerEvents="none">
                GANCHOS (0,40 €)
              </text>
              {[
                { label: "−5", delta: -5, x: 250, w: 34, aria: "Quitar 5 ganchos", ok: state.hooks > 0 },
                { label: "−1", delta: -1, x: 288, w: 30, aria: "Quitar un gancho", ok: state.hooks > 0 },
              ].map((b) => (
                <g
                  key={b.label}
                  role="button"
                  tabIndex={b.ok ? 0 : -1}
                  aria-label={b.aria}
                  aria-disabled={!b.ok}
                  data-notebook-interactive="true"
                  style={{ cursor: b.ok ? "pointer" : "default", opacity: b.ok ? 1 : 0.45 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (b.ok) changeHooks(state.hooks + b.delta);
                  }}
                  onKeyDown={(e) => {
                    if ((e.key === "Enter" || e.key === " ") && b.ok) {
                      e.preventDefault();
                      e.stopPropagation();
                      changeHooks(state.hooks + b.delta);
                    }
                  }}
                >
                  <rect x={b.x} y={272} width={b.w} height={22} rx={5} fill="#f8fafc" stroke={TPAL.blueprint} strokeWidth={1.2} />
                  <text x={b.x + b.w / 2} y={286.5} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TPAL.blueprint} pointerEvents="none">
                    {b.label}
                  </text>
                </g>
              ))}
              <g
                role="button"
                tabIndex={0}
                aria-label={`ganchos: ${state.hooks}`}
                data-notebook-interactive="true"
                style={{ cursor: "ew-resize" }}
                onKeyDown={onHooksKey}
              >
                <rect x={322} y={272} width={58} height={22} rx={5} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.3} />
                <text x={351} y={286.5} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                  {`${state.hooks}`}
                </text>
              </g>
              {[
                { label: "+1", delta: 1, x: 384, w: 30, aria: "Añadir un gancho", ok: state.hooks < 40 },
                { label: "+5", delta: 5, x: 418, w: 34, aria: "Añadir 5 ganchos", ok: state.hooks < 40 },
              ].map((b) => (
                <g
                  key={b.label}
                  role="button"
                  tabIndex={b.ok ? 0 : -1}
                  aria-label={b.aria}
                  aria-disabled={!b.ok}
                  data-notebook-interactive="true"
                  style={{ cursor: b.ok ? "pointer" : "default", opacity: b.ok ? 1 : 0.45 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (b.ok) changeHooks(state.hooks + b.delta);
                  }}
                  onKeyDown={(e) => {
                    if ((e.key === "Enter" || e.key === " ") && b.ok) {
                      e.preventDefault();
                      e.stopPropagation();
                      changeHooks(state.hooks + b.delta);
                    }
                  }}
                >
                  <rect x={b.x} y={272} width={b.w} height={22} rx={5} fill="#f8fafc" stroke={TPAL.blueprint} strokeWidth={1.2} />
                  <text x={b.x + b.w / 2} y={286.5} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TPAL.blueprint} pointerEvents="none">
                    {b.label}
                  </text>
                </g>
              ))}
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}
