"use client";

import { type KeyboardEvent, useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import {
  Badge,
  CadBackdrop,
  ForceArrow,
  IsoBlock,
  q,
  TecDefs,
  ToggleChip,
  TPAL,
  useTecId,
} from "./dibujo-tec";

/** Tecnología 1.º ESO · 03 Materiales de uso técnico · 6. Materiales textiles, pétreos y cerámicos. */

/** Reto: hormigón en proporción 1 : 2 : 3 (cemento, arena, grava) con 2 cubos de cemento: 4 de arena y 6 de grava. */
export const CEMENT = 2;

type State = { sand: number; gravel: number; checked: boolean };
const INITIAL: State = { sand: 0, gravel: 0, checked: false };
const int = (v: unknown) => (typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= 10 ? v : 0);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { sand: int(s.sand), gravel: int(s.gravel), checked: s.checked === true };
};

export function checkConcrete(sand: number, gravel: number) {
  const sandOk = sand === 2 * CEMENT;
  const gravelOk = gravel === 3 * CEMENT;
  if (sandOk && gravelOk) return { ok: true, message: "Conseguido: 2 de cemento, 4 de arena y 6 de grava guardan la proporción 1 : 2 : 3. Con agua, el cemento fragua y une la arena y la grava." };
  if (gravel === 0 && sand > 0) return { ok: false, message: "Sin grava, la mezcla de cemento, arena y agua es mortero, no hormigón." };
  if (sandOk) return { ok: false, message: `La arena está bien. De grava van 3 cubos por cada cubo de cemento, y hay ${gravel}.` };
  if (gravelOk) return { ok: false, message: `La grava está bien. De arena van 2 cubos por cada cubo de cemento, y hay ${sand}.` };
  return { ok: false, message: `Con ${CEMENT} de cemento, ${sand} de arena y ${gravel} de grava no se guarda la proporción 1 : 2 : 3.` };
}

/** Columnas de cubos 2.5D del reto: 16 px por cubo. */
const B = 16;
const BASE = 216;

function Buckets({ x, n, front, top, side, stroke }: { x: number; n: number; front: string; top: string; side: string; stroke: string }) {
  return (
    <g pointerEvents="none">
      {Array.from({ length: n }, (_, k) => (
        <IsoBlock
          key={k}
          x={x - 20}
          y={q(BASE - (k + 1) * B)}
          w={40}
          h={B - 2}
          dx={5}
          dy={-3}
          frontFill={front}
          topFill={top}
          sideFill={side}
          stroke={stroke}
        />
      ))}
    </g>
  );
}

const PETREOUS = [
  { id: "stone", title: "Piedra natural", sub: "granito, mármol, pizarra", detail: "Se extrae en bloques de cantera: muy dura y duradera, pero pesada.", c: TPAL.steelStroke },
  { id: "mortar", title: "Mortero", sub: "cemento + arena + agua", detail: "Pasta aglomerante para unir ladrillos y revestir muros.", c: TPAL.woodStroke },
  { id: "concrete", title: "Hormigón", sub: "cemento + arena + grava + agua", detail: "Resiste muy bien a compresión; con barras de acero forma hormigón armado.", c: TPAL.ink },
  { id: "ceramic", title: "Cerámica", sub: "arcilla cocida (ladrillo, porcelana)", detail: "Moldeable húmeda y rígida al cocerse; aislante, pero frágil ante golpes.", c: TPAL.warn },
  { id: "glass", title: "Vidrio", sub: "arena de sílice fundida", detail: "Transparente, impermeable e inerte químicamente, aunque frágil.", c: TPAL.water },
] as const;

export default function L20Petreos() {
  const svgId = useTecId();
  const [state, setState] = useNotebookState("tec1-20", INITIAL, validate);
  const [fiberKind, setFiberKind] = useState<"natural" | "synthetic">("natural");
  const [matIdx, setMatIdx] = useState(2);

  const result = state.checked ? checkConcrete(state.sand, state.gravel) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "De la fibra al tejido",
      beats: 2,
      tutor: {
        say: ["Los textiles se fabrican con fibras que se hilan y después se tejen."],
        doubts: [{ id: "sinteticas", label: "¿Por qué hay tanto poliéster?", message: "Es barato y resistente, aunque transpira peor que el algodón y procede del petróleo." }],
      },
    },
    {
      title: "Piedra, cemento y cerámica",
      beats: 3,
      tutor: {
        say: ["Los pétreos salen de la piedra; los cerámicos, de arcilla cocida; el vidrio, de arena fundida."],
        doubts: [{ id: "armado", label: "¿Qué es el hormigón armado?", message: "Hormigón con varillas de acero dentro: el hormigón aguanta la compresión y el acero, la tracción." }],
      },
    },
    {
      title: "Prepara el hormigón",
      done: solved,
      tutor: {
        say: ["Añade cubos de arena y de grava para hacer hormigón con los dos cubos de cemento."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "1 : 2 : 3 quiere decir que por cada cubo de cemento van dos de arena y tres de grava." }],
      },
    },
  ];

  const resetAll = () => {
    setFiberKind("natural");
    setMatIdx(2);
    setState(INITIAL);
  };

  return (
    <Notebook lessonId="tec1-20" title="Materiales textiles, pétreos y cerámicos" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L20Body
          svgId={svgId}
          page={page}
          beat={beat}
          state={state}
          setState={setState}
          result={result}
          solved={solved}
          fiberKind={fiberKind}
          setFiberKind={setFiberKind}
          matIdx={matIdx}
          setMatIdx={setMatIdx}
        />
      )}
    </Notebook>
  );
}

function L20Body({
  svgId,
  page,
  beat,
  state,
  setState,
  result,
  solved,
  fiberKind,
  setFiberKind,
  matIdx,
  setMatIdx,
}: {
  svgId: string;
  page: number;
  beat: number;
  state: State;
  setState: (updater: State | ((prev: State) => State)) => void;
  result: { ok: boolean; message: string } | null;
  solved: boolean;
  fiberKind: "natural" | "synthetic";
  setFiberKind: (v: "natural" | "synthetic") => void;
  matIdx: number;
  setMatIdx: (v: number) => void;
}) {
  if (page === 0) {
    const isNat = fiberKind === "natural";
    const warpC = isNat ? TPAL.woodStroke : TPAL.blueprint;
    const weftC = isNat ? TPAL.ok : TPAL.accent;

    return (
      <>
        <PageHeading eyebrow="Explicar; hilar y tejer">De la fibra al tejido</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Las fibras se retuercen en hilos largos y los hilos se entrelazan (urdimbre y trama) para tejer la tela.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Naturales (algodón, lana, lino): transpirables y renovables. Sintéticas (poliéster, nailon): muy resistentes y derivadas del petróleo.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Transformación de fibras a hilo y tejido entrelazado">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Proceso textil · urdimbre y trama" />

              {/* Fibra */}
              <rect x={24} y={66} width={96} height={106} rx={8} fill="#ffffff" stroke={warpC} strokeWidth={1.3} />
              <path d="M40,104 q18,-10 34,0 M42,116 q18,10 34,-4 M44,128 q18,-8 32,2" fill="none" stroke={warpC} strokeWidth={1.8} />
              <Badge x={72} y={154} text="1. Fibra" tone="neutral" w={72} />

              <ForceArrow x1={124} y1={119} x2={156} y2={119} color={TPAL.muted} width={1.8} />

              {/* Hilo retorcido */}
              <rect x={160} y={66} width={116} height={106} rx={8} fill="#ffffff" stroke={warpC} strokeWidth={1.3} />
              <path d="M176,119 c10,-12 18,12 28,0 s18,12 28,0 s18,12 28,0" fill="none" stroke={warpC} strokeWidth={3.2} />
              <Badge x={218} y={154} text="2. Hilo" tone="neutral" w={72} />

              <ForceArrow x1={280} y1={119} x2={312} y2={119} color={TPAL.muted} width={1.8} />

              {/* Tejido entrelazado */}
              <rect x={316} y={66} width={140} height={106} rx={8} fill="#ffffff" stroke={weftC} strokeWidth={1.3} />
              {[0, 1, 2, 3].map((k) => (
                <line key={`h${k}`} x1={334} x2={438} y1={84 + k * 14} y2={84 + k * 14} stroke={warpC} strokeWidth={4.5} />
              ))}
              {[0, 1, 2, 3, 4, 5].map((k) => (
                <line key={`v${k}`} x1={342 + k * 17} x2={342 + k * 17} y1={78} y2={136} stroke={weftC} strokeWidth={4.5} strokeDasharray="7 7" strokeDashoffset={k % 2 ? 7 : 0} />
              ))}
              <Badge x={386} y={154} text="3. Tela" tone={isNat ? "ok" : "blue"} w={72} />

              {beat >= 1 && (
                <g>
                  <ToggleChip
                    x={24}
                    y={198}
                    w={196}
                    label="Fibras naturales (algodón, lana)"
                    active={isNat}
                    color={TPAL.ok}
                    onClick={() => setFiberKind("natural")}
                  />
                  <ToggleChip
                    x={232}
                    y={198}
                    w={216}
                    label="Fibras sintéticas (poliéster, nailon)"
                    active={!isNat}
                    color={TPAL.blueprint}
                    onClick={() => setFiberKind("synthetic")}
                  />
                  <rect x={24} y={240} width={432} height={46} rx={7} fill="#ffffff" stroke={isNat ? TPAL.ok : TPAL.blueprint} strokeWidth={1.2} />
                  <text x={36} y={260} fontSize={11} fontWeight={700} fill={isNat ? TPAL.ok : TPAL.blueprint}>
                    {isNat ? "Origen vegetal o animal (renovable)" : "Origen fósil (petróleo)"}
                  </text>
                  <text x={36} y={276} fontSize={10} fill={TPAL.ink}>
                    {isNat ? "Transpiran muy bien y son agradables, aunque se arrugan con facilidad." : "Muy resistentes, elásticas y baratas; apenas se arrugan pero transpiran menos."}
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
    const active = PETREOUS[matIdx]!;
    return (
      <>
        <PageHeading eyebrow="Explicar; pétreos, cerámicos y vidrio">Piedra, cemento y cerámica</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Piedra natural (granito, mármol, pizarra): muy resistente a la compresión y duradera.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Cemento: mezclado con arena y agua forma mortero; con arena, grava y agua forma hormigón.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Cerámica (arcilla cocida) y vidrio (arena fundida): resisten el calor y la corrosión, pero son frágiles.</p>
              <Note tone="blue">A compresión aguantan muchísimo; ante un golpe seco, son frágiles.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Muestras de piedra, mortero, hormigón, cerámica y vidrio">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Pétreos, aglomerantes y cerámicos · pulsa una muestra" />

              {PETREOUS.map((m, i) => {
                const enabled = i === 0 || (i <= 2 && beat >= 1) || beat >= 2;
                const isSel = matIdx === i;
                const col = i % 3;
                const row = Math.floor(i / 3);
                const x = 24 + col * 148;
                const y = 48 + row * 96;
                return (
                  <g
                    key={m.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${m.title}: ${m.sub}`}
                    data-notebook-interactive="true"
                    style={{ cursor: "pointer" }}
                    opacity={enabled ? 1 : 0.35}
                    onClick={(e) => {
                      e.stopPropagation();
                      setMatIdx(i);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                        setMatIdx(i);
                      }
                    }}
                  >
                    <rect x={x} y={y} width={136} height={82} rx={8} fill="#ffffff" stroke={isSel ? m.c : TPAL.panelBorder} strokeWidth={isSel ? 2 : 1.1} />
                    <rect x={x + 12} y={y + 12} width={112} height={18} rx={3} fill={m.c} fillOpacity={0.22} stroke={m.c} strokeWidth={1} />
                    <text x={x + 14} y={y + 48} fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
                      {m.title}
                    </text>
                    <text x={x + 14} y={y + 64} fontSize={9.5} fill={TPAL.muted}>
                      {m.sub.slice(0, 22)}
                    </text>
                  </g>
                );
              })}

              <rect x={24} y={248} width={432} height={46} rx={7} fill="#ffffff" stroke={active.c} strokeWidth={1.3} />
              <text x={36} y={268} fontSize={11} fontWeight={700} fill={active.c}>
                {`${active.title} (${active.sub})`}
              </text>
              <text x={36} y={284} fontSize={10} fill={TPAL.ink}>
                {active.detail}
              </text>
            </svg>
          </div>
        </div>
      </>
    );
  }

  const mixLabel =
    state.gravel === 0 && state.sand > 0
      ? "Mezcla actual: mortero (falta grava)"
      : state.sand === 0 && state.gravel === 0
        ? "Solo cemento (sin áridos)"
        : `Proporción actual: ${CEMENT} : ${state.sand} : ${state.gravel}`;

  const changeSand = (next: number) => {
    const clamped = Math.max(0, Math.min(10, Math.round(next)));
    setState((s) => (s.sand === clamped ? s : { ...s, sand: clamped, checked: false }));
  };
  const changeGravel = (next: number) => {
    const clamped = Math.max(0, Math.min(10, Math.round(next)));
    setState((s) => (s.gravel === clamped ? s : { ...s, gravel: clamped, checked: false }));
  };
  const onSandKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : -1;
    changeSand(state.sand + dir);
  };
  const onGravelKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : -1;
    changeGravel(state.gravel + dir);
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Prepara el hormigón</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Para una solera se prepara hormigón en proporción 1 : 2 : 3 de cemento, arena y grava. Ya hay 2 cubos de cemento: añade la arena y la grava.</p>
          <p className="nb-caption">Añade o quita cubos de arena y grava con − / + (o flechas).</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cubos 2.5D de cemento, arena y grava para dosificar hormigón">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Dosificación 1 : 2 : 3" />

            {/* Pastilla de mezcla arriba a la derecha (sin solapar los cubos) */}
            <g pointerEvents="none">
              <rect
                x={236}
                y={15}
                width={226}
                height={20}
                rx={5}
                fill={solved ? TPAL.okSoft : "#ffffff"}
                stroke={solved ? TPAL.ok : TPAL.panelBorder}
                strokeWidth={1.2}
              />
              <text
                x={349}
                y={28.5}
                textAnchor="middle"
                fontSize={9.5}
                fontWeight={700}
                fill={solved ? TPAL.ok : TPAL.ink}
              >
                {mixLabel}
              </text>
            </g>

            <line x1={68} x2={412} y1={BASE} y2={BASE} stroke={solved ? TPAL.ok : TPAL.steelStroke} strokeWidth={2} />

            {/* Cemento (fijo 2 cubos) */}
            <Buckets x={128} n={CEMENT} front={`url(#${svgId}-steel)`} top={TPAL.steelLight} side={TPAL.steelDark} stroke={TPAL.steelStroke} />
            <text x={128} y={BASE + 16} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.steelStroke}>
              {`cemento: ${CEMENT}`}
            </text>

            {/* Arena */}
            <Buckets x={240} n={state.sand} front={`url(#${svgId}-wood)`} top={TPAL.woodLight} side={TPAL.woodDark} stroke={TPAL.woodStroke} />
            <text x={240} y={BASE + 16} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.woodStroke}>
              {`arena: ${state.sand}`}
            </text>

            {/* Grava */}
            <Buckets x={352} n={state.gravel} front={`url(#${svgId}-stone)`} top={TPAL.stoneLight} side={TPAL.stoneDark} stroke={TPAL.stoneStroke} />
            <text x={352} y={BASE + 16} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink}>
              {`grava: ${state.gravel}`}
            </text>

            {/* Mando izquierdo: ARENA (cubos) */}
            <g>
              <rect x={20} y={258} width={206} height={42} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <text x={123} y={270} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={TPAL.muted} pointerEvents="none">
                ARENA (cubos)
              </text>
              <g
                role="button"
                tabIndex={state.sand > 0 ? 0 : -1}
                aria-label="Quitar un cubo de arena"
                aria-disabled={state.sand <= 0}
                data-notebook-interactive="true"
                style={{ cursor: state.sand > 0 ? "pointer" : "default", opacity: state.sand > 0 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.sand > 0) changeSand(state.sand - 1);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.sand > 0) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeSand(state.sand - 1);
                  }
                }}
              >
                <rect x={30} y={274} width={54} height={22} rx={5} fill="#f8fafc" stroke={TPAL.woodStroke} strokeWidth={1.2} />
                <text x={57} y={288.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.woodStroke} pointerEvents="none">
                  − 1
                </text>
              </g>
              <g
                role="button"
                tabIndex={0}
                aria-label={`arena: ${state.sand} cubos`}
                data-notebook-interactive="true"
                style={{ cursor: "ew-resize" }}
                onKeyDown={onSandKey}
              >
                <rect x={90} y={274} width={66} height={22} rx={5} fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={1.3} />
                <text x={123} y={288.5} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                  {`${state.sand}`}
                </text>
              </g>
              <g
                role="button"
                tabIndex={state.sand < 10 ? 0 : -1}
                aria-label="Añadir un cubo de arena"
                aria-disabled={state.sand >= 10}
                data-notebook-interactive="true"
                style={{ cursor: state.sand < 10 ? "pointer" : "default", opacity: state.sand < 10 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.sand < 10) changeSand(state.sand + 1);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.sand < 10) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeSand(state.sand + 1);
                  }
                }}
              >
                <rect x={162} y={274} width={54} height={22} rx={5} fill="#f8fafc" stroke={TPAL.woodStroke} strokeWidth={1.2} />
                <text x={189} y={288.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.woodStroke} pointerEvents="none">
                  + 1
                </text>
              </g>
            </g>

            {/* Mando derecho: GRAVA (cubos) */}
            <g>
              <rect x={242} y={258} width={218} height={42} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <text x={351} y={270} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={TPAL.muted} pointerEvents="none">
                GRAVA (cubos)
              </text>
              <g
                role="button"
                tabIndex={state.gravel > 0 ? 0 : -1}
                aria-label="Quitar un cubo de grava"
                aria-disabled={state.gravel <= 0}
                data-notebook-interactive="true"
                style={{ cursor: state.gravel > 0 ? "pointer" : "default", opacity: state.gravel > 0 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.gravel > 0) changeGravel(state.gravel - 1);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.gravel > 0) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeGravel(state.gravel - 1);
                  }
                }}
              >
                <rect x={252} y={274} width={56} height={22} rx={5} fill="#f8fafc" stroke={TPAL.accent} strokeWidth={1.2} />
                <text x={280} y={288.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  − 1
                </text>
              </g>
              <g
                role="button"
                tabIndex={0}
                aria-label={`grava: ${state.gravel} cubos`}
                data-notebook-interactive="true"
                style={{ cursor: "ew-resize" }}
                onKeyDown={onGravelKey}
              >
                <rect x={314} y={274} width={74} height={22} rx={5} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.3} />
                <text x={351} y={288.5} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                  {`${state.gravel}`}
                </text>
              </g>
              <g
                role="button"
                tabIndex={state.gravel < 10 ? 0 : -1}
                aria-label="Añadir un cubo de grava"
                aria-disabled={state.gravel >= 10}
                data-notebook-interactive="true"
                style={{ cursor: state.gravel < 10 ? "pointer" : "default", opacity: state.gravel < 10 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.gravel < 10) changeGravel(state.gravel + 1);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.gravel < 10) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeGravel(state.gravel + 1);
                  }
                }}
              >
                <rect x={394} y={274} width={56} height={22} rx={5} fill="#f8fafc" stroke={TPAL.accent} strokeWidth={1.2} />
                <text x={422} y={288.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  + 1
                </text>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}
