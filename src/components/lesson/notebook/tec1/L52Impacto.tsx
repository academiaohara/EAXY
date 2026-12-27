"use client";

import type { Dispatch, KeyboardEvent, SetStateAction } from "react";
import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { hsub } from "../svg-sub";
import { Badge, CadBackdrop, ForceArrow, IsoBlock, TPAL, TecDefs, ToggleChip, q, useLiveClock, useTecId } from "./dibujo-tec";

/** Tecnología 1.º ESO · 08 Tecnología sostenible · 1. Impacto ambiental de los productos. */

/** Reto: un móvil con 70 kg de CO₂ de huella; cuántos años usarlo para que pese 14 kg al año (5 años). */
export const FOOTPRINT = 70;
export const TARGET = 14;
export const MAX_YEARS = 8;
export const perYear = (years: number) => FOOTPRINT / years;

type State = { years: number; checked: boolean };
const INITIAL: State = { years: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const years = typeof s.years === "number" && Number.isInteger(s.years) && s.years >= 1 && s.years <= MAX_YEARS ? s.years : INITIAL.years;
  return { years, checked: s.checked === true };
};

export function checkLifespan(years: number) {
  const v = perYear(years);
  if (Math.abs(v - TARGET) < 1e-9) return { ok: true, message: `Conseguido: 70 ÷ ${years} = 14 kg de CO₂ al año. La misma huella repartida en más años pesa menos cada año.` };
  const tip = v > TARGET ? "Úsalo más tiempo." : "Así pesa aún menos, pero el reto pide exactamente 14 kg al año.";
  return { ok: false, message: `Con ${years} ${years === 1 ? "año" : "años"}, la huella por año es 70 ÷ ${years} ${plainRelation(v, 1)} kg de CO₂. ${tip}` };
}

const STAGES = ["extracción", "fabricación", "transporte", "uso", "fin de vida"] as const;
const STAGE_SHARES = [0.2, 0.6, 0.05, 0.12, 0.03] as const;
const STAGE_COLORS = [TPAL.copperMid, TPAL.warn, TPAL.blueprint, TPAL.ok, TPAL.accent] as const;

function L52Body({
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
  const [focusFab, setFocusFab] = useState(false);
  const t = useLiveClock(page === 0 || page === 1, 1.2);

  if (page === 0) {
    const pulse = (t * 28) % 52;
    return (
      <>
        <PageHeading eyebrow="Explicar; recursos, emisiones y residuos">Todo producto deja huella</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Fabricar un producto consume recursos: materias primas, energía y agua.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Fabricarlo, moverlo y usarlo produce emisiones: gases que contaminan o aumentan el efecto invernadero, como el CO₂.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Y al final queda un residuo. Todo eso junto es su impacto ambiental.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un producto consume recursos, emite gases y deja residuos">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="BALANCE AMBIENTAL DE UN PRODUCTO" />

              <rect x={22} y={42} width={436} height={254} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />

              {/* Entradas: recursos */}
              <IsoBlock x={42} y={76} w={132} h={50} dx={5} dy={-4} frontFill={`url(#${id}-wood)`} topFill={TPAL.woodLight} sideFill={TPAL.woodDark} stroke={TPAL.woodStroke} />
              <text x={108} y={97} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ink}>
                recursos
              </text>
              <text x={108} y={114} textAnchor="middle" fontSize={10} fill={TPAL.woodStroke}>
                materia, energía, agua
              </text>
              <ForceArrow x1={144} y1={132} x2={196} y2={166} color={TPAL.copperMid} width={2.4} />
              <circle cx={q(144 + pulse * 0.9)} cy={q(132 + pulse * 0.6)} r={3.5} fill={TPAL.copperMid} />

              {/* Producto central 2.5D */}
              <IsoBlock x={196} y={154} w={88} h={46} dx={6} dy={-5} frontFill={`url(#${id}-steel)`} topFill={TPAL.steelLight} sideFill={TPAL.steelDark} stroke={TPAL.ink} />
              <text x={240} y={182} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TPAL.ink}>
                producto
              </text>

              {/* Salidas: emisiones CO₂ */}
              {beat >= 1 && (
                <g>
                  <ForceArrow x1={284} y1={164} x2={336} y2={132} color={TPAL.warn} width={2.4} />
                  <circle cx={q(284 + pulse * 0.9)} cy={q(164 - pulse * 0.55)} r={3.5} fill={TPAL.warn} />
                  <IsoBlock x={306} y={76} w={134} h={50} dx={5} dy={-4} frontFill={TPAL.warnSoft} topFill="#ffedd5" sideFill="#fed7aa" stroke={TPAL.warn} />
                  <text x={373} y={97} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.warn}>
                    emisiones
                  </text>
                  <text x={373} y={114} textAnchor="middle" fontSize={10} fill={TPAL.warn}>
                    {hsub("CO₂ y otros gases")}
                  </text>
                </g>
              )}

              {/* Salida final: residuos */}
              {beat >= 2 && (
                <g>
                  <ForceArrow x1={240} y1={202} x2={240} y2={232} color={TPAL.accent} width={2.4} />
                  <IsoBlock x={165} y={236} w={150} h={46} dx={5} dy={-4} frontFill={TPAL.accentSoft} topFill="#faf5ff" sideFill="#e9d5ff" stroke={TPAL.accent} />
                  <text x={240} y={256} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.accent}>
                    residuos
                  </text>
                  <text x={240} y={272} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
                    al final de su vida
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
    const activePhase = Math.floor(t * 0.9) % STAGES.length;
    return (
      <>
        <PageHeading eyebrow="Explicar; de la mina al vertedero">El ciclo de vida de un producto</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Antes de llegar a la tienda, el producto ya ha dejado huella: se extraen los materiales, se fabrica y se transporta.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Después se usa y, al final, se tira. En un móvil, la mayor parte de la huella está en la extracción y la fabricación.</p>
              <Note tone="blue">Por eso alargar la vida de un producto reduce tanto su impacto.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ciclo de vida: extracción, fabricación, transporte, uso y fin de vida">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="CICLO DE VIDA · DE LA MINA AL RESIDUO" />

              {beat >= 1 && (
                <ToggleChip
                  x={278}
                  y={16}
                  w={182}
                  h={22}
                  label={focusFab ? "Destacando fabricación (60 %)" : "Resaltar mayor huella"}
                  ariaLabel="Resaltar la fase de mayor huella del móvil"
                  active={focusFab}
                  color={TPAL.warn}
                  onClick={() => setFocusFab((v) => !v)}
                />
              )}

              {/* Cadena de 5 fases */}
              {STAGES.map((s, k) => {
                const x = 62 + k * 89;
                const show = k < 3 || beat >= 1;
                if (!show) return null;
                const isPulse = activePhase === k || (focusFab && k === 1);
                return (
                  <g key={s}>
                    {k > 0 && <ForceArrow x1={x - 48} y1={84} x2={x - 39} y2={84} color={TPAL.steelStroke} width={1.8} />}
                    <rect
                      x={x - 39}
                      y={64}
                      width={78}
                      height={40}
                      rx={6}
                      fill={isPulse ? STAGE_COLORS[k] : "#ffffff"}
                      stroke={STAGE_COLORS[k]}
                      strokeWidth={isPulse ? 2 : 1.4}
                    />
                    <text x={x} y={88} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={isPulse ? "#ffffff" : STAGE_COLORS[k]}>
                      {s}
                    </text>
                  </g>
                );
              })}

              {/* Gráfica de barras del móvil */}
              {beat >= 1 && (
                <g>
                  <rect x={22} y={130} width={436} height={168} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                  <Badge x={240} y={148} text="huella de un móvil por fases (%)" tone="neutral" w={216} />
                  <line x1={38} x2={442} y1={276} y2={276} stroke={TPAL.steelStroke} strokeWidth={1.8} />
                  {STAGE_SHARES.map((f, k) => {
                    const x = 62 + k * 89;
                    const barH = f * 155;
                    const dimmed = focusFab && k !== 1;
                    return (
                      <g key={STAGES[k]} opacity={dimmed ? 0.35 : 1}>
                        <rect
                          x={x - 21}
                          y={q(276 - barH)}
                          width={42}
                          height={q(barH)}
                          rx={3}
                          fill={STAGE_COLORS[k]}
                          fillOpacity={0.28}
                          stroke={STAGE_COLORS[k]}
                          strokeWidth={1.6}
                        />
                        <text x={x} y={q(269 - barH)} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={STAGE_COLORS[k]}>
                          {`${Math.round(f * 100)} %`}
                        </text>
                      </g>
                    );
                  })}
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkLifespan(state.years) : null;
  const solved = result?.ok === true;
  const n = state.years;
  const slice = 360 / n;
  const annual = perYear(n);
  const changeYears = (next: number) => {
    const clamped = Math.max(1, Math.min(MAX_YEARS, Math.round(next)));
    setState((s) => (s.years === clamped ? s : { years: clamped, checked: false }));
  };
  const onYearsKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : -1;
    changeYears(state.years + dir);
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reparte la huella</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Fabricar un móvil deja 70 kg de CO₂. Elige cuántos años se usa para que su huella sea de 14 kg al año.</p>
          <p className="nb-caption">Ajusta los años de uso con − / + (o flechas). La barra se reparte en tantos trozos como años.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: huella de 70 kg repartida entre los años de uso">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="AMORTIZACIÓN DE HUELLA · 70 kg CO₂" />

            <rect x={24} y={40} width={432} height={212} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
            <Badge x={148} y={60} text="huella total: 70 kg de CO₂" tone="neutral" w={196} />

            {/* Barra dividida en años */}
            {Array.from({ length: n }, (_, k) => (
              <g key={k}>
                <rect
                  x={q(60 + k * slice)}
                  y={76}
                  width={q(slice)}
                  height={46}
                  fill={k === 0 ? (solved || Math.abs(annual - TARGET) < 1e-9 ? TPAL.okSoft : TPAL.warnSoft) : "#f8fafc"}
                  stroke={TPAL.steelStroke}
                  strokeWidth={1.1}
                />
                <text x={q(60 + (k + 0.5) * slice)} y={138} textAnchor="middle" fontSize={10} fontWeight={600} fill={TPAL.muted}>
                  {`año ${k + 1}`}
                </text>
              </g>
            ))}

            {/* Barra de huella anual frente al objetivo 14 kg */}
            <text x={60} y={176} fontSize={12} fontWeight={700} fill={TPAL.ink}>
              {`huella de un año: 70 ÷ ${n} ${plainRelation(annual, 1)} kg`}
            </text>
            <rect x={60} y={188} width={360} height={28} rx={5} fill="#f1f5f9" stroke={TPAL.panelBorder} />
            <rect
              x={62}
              y={190}
              width={q((annual / FOOTPRINT) * 356)}
              height={24}
              rx={4}
              fill={Math.abs(annual - TARGET) < 1e-9 ? `url(#${id}-ok-bar)` : `url(#${id}-warn-bar)`}
            />
            <line x1={q(62 + (TARGET / FOOTPRINT) * 356)} x2={q(62 + (TARGET / FOOTPRINT) * 356)} y1={182} y2={224} stroke={TPAL.ok} strokeWidth={2} strokeDasharray="4 3" />
            <Badge x={q(62 + (TARGET / FOOTPRINT) * 356)} y={236} text="meta: 14 kg" tone="ok" w={88} />

            {/* Barra inferior de años de uso (− 1 año / n años / + 1 año) */}
            <g>
              <g
                role="button"
                tabIndex={n > 1 ? 0 : -1}
                aria-label="Quitar un año de uso"
                aria-disabled={n <= 1}
                data-notebook-interactive="true"
                style={{ cursor: n > 1 ? "pointer" : "default", opacity: n > 1 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (n > 1) changeYears(n - 1);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && n > 1) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeYears(n - 1);
                  }
                }}
              >
                <rect x={104} y={266} width={82} height={30} rx={7} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.4} />
                <text x={145} y={285} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  − 1 año
                </text>
              </g>
              <g
                role="button"
                tabIndex={0}
                aria-label={`años de uso: ${n}`}
                data-notebook-interactive="true"
                style={{ cursor: "ew-resize" }}
                onKeyDown={onYearsKey}
              >
                <rect x={194} y={266} width={92} height={30} rx={7} fill={Math.abs(annual - TARGET) < 1e-9 ? TPAL.okSoft : TPAL.accentSoft} stroke={Math.abs(annual - TARGET) < 1e-9 ? TPAL.ok : TPAL.accent} strokeWidth={1.4} />
                <text x={240} y={285} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                  {`${n} ${n === 1 ? "año" : "años"}`}
                </text>
              </g>
              <g
                role="button"
                tabIndex={n < MAX_YEARS ? 0 : -1}
                aria-label="Añadir un año de uso"
                aria-disabled={n >= MAX_YEARS}
                data-notebook-interactive="true"
                style={{ cursor: n < MAX_YEARS ? "pointer" : "default", opacity: n < MAX_YEARS ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (n < MAX_YEARS) changeYears(n + 1);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && n < MAX_YEARS) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeYears(n + 1);
                  }
                }}
              >
                <rect x={294} y={266} width={82} height={30} rx={7} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.4} />
                <text x={335} y={285} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  + 1 año
                </text>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L52Impacto() {
  const [state, setState] = useNotebookState("tec1-52", INITIAL, validate);
  const solved = state.checked && checkLifespan(state.years).ok;

  const pages: NotebookPage[] = [
    {
      title: "Todo producto deja huella",
      beats: 3,
      tutor: {
        say: ["El impacto ambiental es lo que un producto le cuesta al entorno: recursos, emisiones y residuos."],
        doubts: [{ id: "co2", label: "¿Por qué se mide en kg de CO₂?", message: "Es una forma de sumar en una sola cifra todos los gases que calientan el planeta." }],
      },
    },
    {
      title: "El ciclo de vida de un producto",
      beats: 2,
      tutor: {
        say: ["El impacto empieza antes de comprar el producto y sigue después de tirarlo."],
        doubts: [{ id: "uso", label: "¿Y el cargador del móvil?", message: "La electricidad de cargarlo pesa mucho menos que fabricarlo: casi toda su huella está antes de usarlo." }],
      },
    },
    {
      title: "Reparte la huella",
      done: solved,
      tutor: {
        say: ["La huella de fabricar el móvil ya está hecha; lo que cambia es entre cuántos años se reparte."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "¿Entre qué número hay que dividir 70 para que salga 14?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-52" title="Impacto ambiental de los productos tecnológicos" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L52Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
