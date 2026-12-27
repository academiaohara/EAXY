"use client";

import { type KeyboardEvent, useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { useTween } from "../tween";
import {
  Badge,
  CadBackdrop,
  q,
  TecDefs,
  ToggleChip,
  TPAL,
  useLiveClock,
  useTecId,
} from "./dibujo-tec";

/** Tecnología 1.º ESO · 03 Materiales de uso técnico · 4. Metales y aleaciones. */

/** Reto: 500 g de bronce con un 10 % de estaño y el resto de cobre: 450 g de cobre y 50 g de estaño. */
export const TOTAL = 500;
export const TIN_PCT = 10;

type State = { cu: number; sn: number; checked: boolean };
const INITIAL: State = { cu: 0, sn: 0, checked: false };
const pick = (v: unknown, hi: number) => (typeof v === "number" && Number.isInteger(v) && v % 25 === 0 && v >= 0 && v <= hi ? v : 0);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { cu: pick(s.cu, 600), sn: pick(s.sn, 150), checked: s.checked === true };
};

/** Porcentaje de estaño de la mezcla. */
export const tinShare = (cu: number, sn: number) => (cu + sn === 0 ? 0 : (100 * sn) / (cu + sn));

export function checkBronze(cu: number, sn: number) {
  const total = cu + sn;
  const pct = tinShare(cu, sn);
  if (total === TOTAL && sn * 100 === TIN_PCT * total) return { ok: true, message: "Conseguido: 450 g de cobre y 50 g de estaño son 500 g de bronce con un 10 % de estaño. Es más duro que el cobre y el estaño por separado." };
  if (total === 0) return { ok: false, message: "El crisol está vacío: añade cobre y estaño." };
  if (total !== TOTAL) return { ok: false, message: `En el crisol hay ${total} g de metal y la pieza necesita 500 g.` };
  return { ok: false, message: `Son 500 g, pero el estaño es el ${num(pct, 1)} % de la mezcla. Tiene que ser el 10 %.` };
}

/** Crisol del reto: 0,27 px por gramo. */
const G = 0.27;
const CX = 180;
const CW = 120;
const BOTTOM = 216;

const ALLOYS = [
  { id: "steel", name: "Acero", base: "Hierro (>98 %)", add: "+ Carbono (<2 %)", gain: "Mucho más duro y tenaz que el hierro puro.", c: TPAL.blueprint },
  { id: "brass", name: "Latón", base: "Cobre", add: "+ Cinc", gain: "Dorado, fácil de mecanizar y resistente a la corrosión.", c: TPAL.warn },
  { id: "bronze", name: "Bronce", base: "Cobre", add: "+ Estaño", gain: "Gran dureza y bajo rozamiento en engranajes y campanas.", c: TPAL.copperDark },
  { id: "dural", name: "Duraluminio", base: "Aluminio", add: "+ Cobre + Magnesio", gain: "Muy ligero pero con resistencia cercana al acero.", c: TPAL.accent },
] as const;

export default function L18Metales() {
  const svgId = useTecId();
  const [state, setState] = useNotebookState("tec1-18", INITIAL, validate);
  const [magnetOn, setMagnetOn] = useState(true);
  const [alloyIdx, setAlloyIdx] = useState(0);

  const result = state.checked ? checkBronze(state.cu, state.sn) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Férricos y no férricos",
      beats: 2,
      tutor: {
        say: ["Los metales brillan, conducen el calor y la electricidad, y se pueden estirar en hilos o laminar en chapas."],
        doubts: [{ id: "oxido", label: "¿Por qué se oxida el hierro?", message: "El hierro reacciona con el oxígeno y la humedad del aire y forma óxido, que se desprende y deja el metal expuesto." }],
      },
    },
    {
      title: "Aleaciones: mezclar para mejorar",
      beats: 2,
      tutor: {
        say: ["Una aleación mezcla un metal con otros elementos para mejorar sus propiedades."],
        doubts: [{ id: "inox", label: "¿Por qué no se oxida el inoxidable?", message: "Lleva cromo, que forma una capa finísima que protege el acero de la corrosión." }],
      },
    },
    {
      title: "Funde el bronce",
      done: solved,
      tutor: {
        say: ["Echa cobre y estaño en el crisol hasta tener la pieza de bronce que se pide."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El 10 % de 500 g es 50 g. El resto es cobre." }],
      },
    },
  ];

  const resetAll = () => {
    setMagnetOn(true);
    setAlloyIdx(0);
    setState(INITIAL);
  };

  return (
    <Notebook lessonId="tec1-18" title="Metales y aleaciones" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L18Body
          svgId={svgId}
          page={page}
          beat={beat}
          state={state}
          setState={setState}
          result={result}
          solved={solved}
          magnetOn={magnetOn}
          setMagnetOn={setMagnetOn}
          alloyIdx={alloyIdx}
          setAlloyIdx={setAlloyIdx}
        />
      )}
    </Notebook>
  );
}

function L18Body({
  svgId,
  page,
  beat,
  state,
  setState,
  result,
  solved,
  magnetOn,
  setMagnetOn,
  alloyIdx,
  setAlloyIdx,
}: {
  svgId: string;
  page: number;
  beat: number;
  state: State;
  setState: (updater: State | ((prev: State) => State)) => void;
  result: { ok: boolean; message: string } | null;
  solved: boolean;
  magnetOn: boolean;
  setMagnetOn: (v: boolean | ((p: boolean) => boolean)) => void;
  alloyIdx: number;
  setAlloyIdx: (v: number) => void;
}) {
  const clock = useLiveClock(page === 0 || page === 2, 1);
  const lift = useTween(magnetOn ? 58 : 0, `${page}-${magnetOn}`);

  if (page === 0) {
    return (
      <>
        <PageHeading eyebrow="Explicar; con hierro o sin hierro">Férricos y no férricos</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Férricos: contienen hierro (acero, fundición). Un imán los atrae con fuerza y tienden a oxidarse.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>No férricos: cobre, aluminio, estaño, cinc, latón. No los atrae el imán y resisten mejor la corrosión.</p>
              <Note tone="blue">En el reciclaje basta un electroimán para separar los férricos.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Separación magnética interactiva entre tornillo de acero y de latón">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Separador magnético · prueba el imán" />

              {/* Electroimán de herradura */}
              <path
                d="M196,48 v46 a44,44 0 0 0 88,0 v-46 h-22 v46 a22,22 0 0 1 -44,0 v-46 z"
                fill={magnetOn ? TPAL.warnSoft : `url(#${svgId}-steel)`}
                stroke={magnetOn ? TPAL.warn : TPAL.steelStroke}
                strokeWidth={1.8}
              />
              {magnetOn && (
                <g pointerEvents="none" opacity={q(0.45 + 0.35 * Math.sin(clock * 4))}>
                  <path d="M188,130 Q174,154 176,178" fill="none" stroke={TPAL.blueprint} strokeWidth={1.3} strokeDasharray="3 3" />
                  <path d="M214,136 Q208,158 206,178" fill="none" stroke={TPAL.blueprint} strokeWidth={1.3} strokeDasharray="3 3" />
                </g>
              )}

              {/* Mesa de trabajo */}
              <rect x={44} y={228} width={392} height={14} rx={3} fill={`url(#${svgId}-wood)`} stroke={TPAL.woodStroke} strokeWidth={1.2} />

              {/* Tornillo de acero (atraído por el imán) */}
              <g transform={`translate(0 ${q(-lift)})`} pointerEvents="none">
                <rect x={144} y={208} width={44} height={14} rx={2} fill={`url(#${svgId}-steel)`} stroke={TPAL.ink} strokeWidth={1.4} />
                <rect x={136} y={204} width={10} height={22} rx={2} fill={`url(#${svgId}-steel-dark)`} stroke={TPAL.ink} strokeWidth={1.4} />
              </g>
              <Badge x={162} y={256} text="Acero (férrico)" tone="blue" />

              {/* Tornillo de latón (no magnético) */}
              {beat >= 1 && (
                <g pointerEvents="none">
                  <rect x={294} y={208} width={44} height={14} rx={2} fill={`url(#${svgId}-copper)`} stroke={TPAL.copperDark} strokeWidth={1.4} />
                  <rect x={286} y={204} width={10} height={22} rx={2} fill={TPAL.copperMid} stroke={TPAL.copperDark} strokeWidth={1.4} />
                  <Badge x={312} y={256} text="Latón (no férrico)" tone="warn" />
                </g>
              )}

              <ToggleChip
                x={24}
                y={278}
                w={180}
                label={magnetOn ? "Apagar electroimán" : "Activar electroimán"}
                active={magnetOn}
                color={TPAL.blueprint}
                ariaLabel="Activar o apagar el electroimán separador"
                onClick={() => setMagnetOn((v) => !v)}
              />
              <Badge x={456} y={290} text={magnetOn ? "Atrae solo al acero" : "Piezas en reposo"} tone={magnetOn ? "ok" : "neutral"} anchor="end" />
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const active = ALLOYS[alloyIdx]!;
    return (
      <>
        <PageHeading eyebrow="Explicar; cuatro aleaciones">Aleaciones: mezclar para mejorar</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>El acero es hierro mezclado con menos de un 2 % de carbono: gana mucha dureza y tenacidad.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Latón, bronce y duraluminio parten de cobre o aluminio para ganar dureza, ligereza o resistencia a la corrosión.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro aleaciones industriales y su composición">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Aleaciones metálicas · pulsa una ficha" />

              {ALLOYS.map((a, i) => {
                const enabled = i === 0 || beat >= 1;
                const isSel = alloyIdx === i;
                const x = i % 2 === 0 ? 24 : 248;
                const y = i < 2 ? 48 : 146;
                return (
                  <g
                    key={a.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${a.name}: ${a.base} ${a.add}`}
                    data-notebook-interactive="true"
                    style={{ cursor: "pointer" }}
                    opacity={enabled ? 1 : 0.35}
                    onClick={(e) => {
                      e.stopPropagation();
                      setAlloyIdx(i);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                        setAlloyIdx(i);
                      }
                    }}
                  >
                    <rect x={x} y={y} width={208} height={84} rx={8} fill="#ffffff" stroke={isSel ? a.c : TPAL.panelBorder} strokeWidth={isSel ? 2 : 1.1} />
                    <text x={x + 14} y={y + 24} fontSize={13} fontWeight={700} fill={a.c}>
                      {a.name}
                    </text>
                    {/* Barra de composición */}
                    <rect x={x + 14} y={y + 36} width={144} height={12} rx={3} fill={`url(#${svgId}-steel)`} stroke={TPAL.steelStroke} strokeWidth={0.8} />
                    <rect x={x + 160} y={y + 36} width={34} height={12} rx={3} fill={a.c} />
                    <text x={x + 14} y={y + 68} fontSize={10} fontWeight={600} fill={TPAL.ink}>
                      {`${a.base} ${a.add}`}
                    </text>
                  </g>
                );
              })}

              <rect x={24} y={248} width={432} height={46} rx={7} fill="#ffffff" stroke={active.c} strokeWidth={1.3} />
              <text x={36} y={268} fontSize={11} fontWeight={700} fill={active.c}>
                {`${active.name} = ${active.base} ${active.add}`}
              </text>
              <text x={36} y={284} fontSize={10.5} fill={TPAL.ink}>
                {active.gain}
              </text>
            </svg>
          </div>
        </div>
      </>
    );
  }

  const total = state.cu + state.sn;
  const pct = tinShare(state.cu, state.sn);
  const changeCu = (next: number) => {
    const clamped = Math.max(0, Math.min(600, Math.round(next / 25) * 25));
    setState((s) => (s.cu === clamped ? s : { ...s, cu: clamped, checked: false }));
  };
  const changeSn = (next: number) => {
    const clamped = Math.max(0, Math.min(150, Math.round(next / 25) * 25));
    setState((s) => (s.sn === clamped ? s : { ...s, sn: clamped, checked: false }));
  };
  const onCuKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 25 : -25;
    changeCu(state.cu + dir);
  };
  const onSnKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 25 : -25;
    changeSn(state.sn + dir);
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Funde el bronce</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Una pieza de bronce pesa 500 g y lleva un 10 % de estaño; el resto es cobre. Echa en el crisol el metal justo.</p>
          <p className="nb-caption">Añade o quita cobre y estaño en el crisol con − / + (o flechas).</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Crisol refractario de fundición con cobre y estaño">
            <TecDefs id={svgId} />
            <defs>
              <clipPath id={`${svgId}-crisol`}>
                <rect x={CX + 1} y={54} width={CW - 2} height={BOTTOM - 54} />
              </clipPath>
            </defs>
            <CadBackdrop id={svgId} title="Crisol · 500 g (10 % Sn)" />

            {/* Pastilla de estado arriba a la derecha (sin solapar título ni crisol) */}
            <g pointerEvents="none">
              <rect
                x={264}
                y={15}
                width={198}
                height={20}
                rx={5}
                fill={solved ? TPAL.okSoft : total === TOTAL ? TPAL.warnSoft : "#ffffff"}
                stroke={solved ? TPAL.ok : total === TOTAL ? TPAL.warn : TPAL.panelBorder}
                strokeWidth={1.2}
              />
              <text
                x={363}
                y={28.5}
                textAnchor="middle"
                fontSize={9.5}
                fontWeight={700}
                fill={solved ? TPAL.ok : total === TOTAL ? TPAL.warn : TPAL.ink}
              >
                {`Total: ${total} g · estaño ${plainRelation(pct, 1)} %`}
              </text>
            </g>

            {/* Cuerpo exterior del crisol refractario */}
            <path
              d={`M${CX - 18},54 L${CX - 10},${BOTTOM + 12} H${CX + CW + 10} L${CX + CW + 18},54`}
              fill={TPAL.stoneLight}
              stroke={solved ? TPAL.ok : TPAL.stoneStroke}
              strokeWidth={3}
              strokeLinejoin="round"
            />
            <rect x={CX} y={54} width={CW} height={BOTTOM - 54} fill="#ffffff" stroke={TPAL.panelBorder} />

            {/* Cobre y estaño fundidos recortados al interior del crisol */}
            <g clipPath={`url(#${svgId}-crisol)`} pointerEvents="none">
              {state.cu > 0 && (
                <rect x={CX + 1} y={q(BOTTOM - state.cu * G)} width={CW - 2} height={q(state.cu * G)} fill={`url(#${svgId}-copper)`} />
              )}
              {state.sn > 0 && (
                <rect x={CX + 1} y={q(BOTTOM - total * G)} width={CW - 2} height={q(state.sn * G)} fill={`url(#${svgId}-steel)`} />
              )}
              {/* Burbujas térmicas animadas si hay metal */}
              {total > 0 &&
                [0, 1, 2].map((b) => {
                  const age = (clock * 0.7 + b * 0.33) % 1;
                  const by = q(BOTTOM - age * Math.min(140, total * G));
                  return <circle key={b} cx={CX + 26 + b * 34} cy={by} r={2.8} fill="#ffffff" fillOpacity={q(0.65 * (1 - age))} />;
                })}
            </g>

            {/* Marca objetivo 500 g */}
            <line x1={CX - 22} x2={CX + CW + 22} y1={q(BOTTOM - TOTAL * G)} y2={q(BOTTOM - TOTAL * G)} stroke={TPAL.blueprint} strokeWidth={1.6} strokeDasharray="5 3" />
            <Badge x={CX + CW + 32} y={q(BOTTOM - TOTAL * G)} text="500 g" tone="blue" anchor="start" w={56} />

            <text x={CX - 22} y={BOTTOM - 8} textAnchor="end" fontSize={11} fontWeight={700} fill={TPAL.copperDark}>
              cobre
            </text>
            {state.sn > 0 && (
              <text x={CX - 22} y={q(Math.max(66, BOTTOM - total * G + (total === TOTAL ? 18 : 10)))} textAnchor="end" fontSize={11} fontWeight={700} fill={TPAL.steelStroke}>
                estaño
              </text>
            )}

            {/* Mando izquierdo: COBRE (Cu) */}
            <g>
              <rect x={20} y={258} width={206} height={42} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <text x={123} y={270} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={TPAL.muted} pointerEvents="none">
                COBRE (Cu)
              </text>
              <g
                role="button"
                tabIndex={state.cu > 0 ? 0 : -1}
                aria-label="Quitar 25 g de cobre"
                aria-disabled={state.cu <= 0}
                data-notebook-interactive="true"
                style={{ cursor: state.cu > 0 ? "pointer" : "default", opacity: state.cu > 0 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.cu > 0) changeCu(state.cu - 25);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.cu > 0) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeCu(state.cu - 25);
                  }
                }}
              >
                <rect x={30} y={274} width={54} height={22} rx={5} fill="#f8fafc" stroke={TPAL.copperMid} strokeWidth={1.2} />
                <text x={57} y={288.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.copperDark} pointerEvents="none">
                  − 25
                </text>
              </g>
              <g
                role="button"
                tabIndex={0}
                aria-label={`cobre: ${state.cu} g`}
                data-notebook-interactive="true"
                style={{ cursor: "ew-resize" }}
                onKeyDown={onCuKey}
              >
                <rect x={90} y={274} width={66} height={22} rx={5} fill={TPAL.copperLight} stroke={TPAL.copperMid} strokeWidth={1.3} />
                <text x={123} y={288.5} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                  {`${state.cu} g`}
                </text>
              </g>
              <g
                role="button"
                tabIndex={state.cu < 600 ? 0 : -1}
                aria-label="Añadir 25 g de cobre"
                aria-disabled={state.cu >= 600}
                data-notebook-interactive="true"
                style={{ cursor: state.cu < 600 ? "pointer" : "default", opacity: state.cu < 600 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.cu < 600) changeCu(state.cu + 25);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.cu < 600) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeCu(state.cu + 25);
                  }
                }}
              >
                <rect x={162} y={274} width={54} height={22} rx={5} fill="#f8fafc" stroke={TPAL.copperMid} strokeWidth={1.2} />
                <text x={189} y={288.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.copperDark} pointerEvents="none">
                  + 25
                </text>
              </g>
            </g>

            {/* Mando derecho: ESTAÑO (Sn) */}
            <g>
              <rect x={242} y={258} width={218} height={42} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <text x={351} y={270} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={TPAL.muted} pointerEvents="none">
                ESTAÑO (Sn)
              </text>
              <g
                role="button"
                tabIndex={state.sn > 0 ? 0 : -1}
                aria-label="Quitar 25 g de estaño"
                aria-disabled={state.sn <= 0}
                data-notebook-interactive="true"
                style={{ cursor: state.sn > 0 ? "pointer" : "default", opacity: state.sn > 0 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.sn > 0) changeSn(state.sn - 25);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.sn > 0) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeSn(state.sn - 25);
                  }
                }}
              >
                <rect x={252} y={274} width={56} height={22} rx={5} fill="#f8fafc" stroke={TPAL.accent} strokeWidth={1.2} />
                <text x={280} y={288.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  − 25
                </text>
              </g>
              <g
                role="button"
                tabIndex={0}
                aria-label={`estaño: ${state.sn} g`}
                data-notebook-interactive="true"
                style={{ cursor: "ew-resize" }}
                onKeyDown={onSnKey}
              >
                <rect x={314} y={274} width={74} height={22} rx={5} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.3} />
                <text x={351} y={288.5} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                  {`${state.sn} g`}
                </text>
              </g>
              <g
                role="button"
                tabIndex={state.sn < 150 ? 0 : -1}
                aria-label="Añadir 25 g de estaño"
                aria-disabled={state.sn >= 150}
                data-notebook-interactive="true"
                style={{ cursor: state.sn < 150 ? "pointer" : "default", opacity: state.sn < 150 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.sn < 150) changeSn(state.sn + 25);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.sn < 150) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeSn(state.sn + 25);
                  }
                }}
              >
                <rect x={394} y={274} width={56} height={22} rx={5} fill="#f8fafc" stroke={TPAL.accent} strokeWidth={1.2} />
                <text x={422} y={288.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  + 25
                </text>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}
