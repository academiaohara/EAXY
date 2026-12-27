"use client";

import type { Dispatch, KeyboardEvent, SetStateAction } from "react";
import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { Badge, CadBackdrop, DimLine, IsoBlock, TPAL, TecDefs, ToggleChip, q, useLiveClock, useTecId } from "./dibujo-tec";
import { SvgButton } from "./robot";

/** Tecnología 1.º ESO · 08 Tecnología sostenible · 3. Ahorro de materiales y de energía. */

/** Reto: bombilla y horas al día para que la lámpara gaste 1,2 kWh al mes (LED de 8 W, 5 h). */
export const BULBS = [
  { name: "incandescente", w: 60 },
  { name: "bajo consumo", w: 15 },
  { name: "LED", w: 8 },
] as const;
export const DAYS = 30;
export const TARGET = 1.2;
/** Energía al mes en kWh. */
export const monthly = (watts: number, hours: number) => (watts * hours * DAYS) / 1000;

type State = { bulb: number; hours: number; checked: boolean };
const INITIAL: State = { bulb: 0, hours: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const bulb = s.bulb === 0 || s.bulb === 1 || s.bulb === 2 ? s.bulb : INITIAL.bulb;
  const hours = typeof s.hours === "number" && s.hours >= 0.5 && s.hours <= 8 && Number.isInteger(s.hours * 2) ? s.hours : INITIAL.hours;
  return { bulb, hours, checked: s.checked === true };
};

export function checkLamp(bulb: number, hours: number) {
  const { name, w } = BULBS[bulb];
  const e = monthly(w, hours);
  const calc = `${w} · ${num(hours)} · 30 ÷ 1000 ${plainRelation(e)} kWh`;
  if (Math.abs(e - TARGET) < 1e-9) return { ok: true, message: `Conseguido: con la ${name} de ${w} W encendida ${num(hours)} h al día, E = ${calc} al mes.` };
  return { ok: false, message: `Con la ${name} de ${w} W y ${num(hours)} h al día, E = ${calc} al mes, ${e > TARGET ? "más" : "menos"} de 1,2 kWh.` };
}

const MAX_BAR = 4;

function L54Body({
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
  const [compareLed, setCompareLed] = useState(false);
  const t = useLiveClock(page === 2, 1.3);

  if (page === 0) {
    return (
      <>
        <PageHeading eyebrow="Explicar; ahorrar desde el diseño">Ahorrar materiales</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Un perfil hueco tiene el mismo tamaño que uno macizo y gasta mucho menos material.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>También se ahorra aprovechando los recortes, eligiendo materiales reciclados o reciclables y haciendo productos duraderos y reparables.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Perfil macizo y perfil hueco del mismo tamaño">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="DISEÑO ESTRUCTURAL · MACIZO VS HUECO" />

              <rect x={24} y={40} width={432} height={154} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />

              {/* Perfil macizo 2.5D */}
              <IsoBlock x={92} y={76} w={76} h={76} dx={12} dy={-9} frontFill={`url(#${id}-steel)`} topFill={TPAL.steelLight} sideFill={TPAL.steelDark} stroke={TPAL.warn} strokeWidth={1.6} />
              <Badge x={134} y={174} text="macizo · 100 % material" tone="warn" w={144} />

              {/* Perfil hueco 2.5D con abertura pasante */}
              <polygon points="300,76 312,67 388,67 376,76" fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.5} strokeLinejoin="round" />
              <polygon points="376,76 388,67 388,143 376,152" fill="#86efac" stroke={TPAL.ok} strokeWidth={1.5} strokeLinejoin="round" />
              <path d="M300,76 h76 v76 h-76 z M314,90 v48 h48 v-48 z" fill={TPAL.okSoft} fillRule="evenodd" stroke={TPAL.ok} strokeWidth={1.8} />
              <DimLine x1={300} y1={67} x2={376} y2={67} offset={-16} label="mismo ancho" color={TPAL.blueprint} />
              <Badge x={342} y={174} text="hueco · −44 % material" tone="ok" w={152} />

              {beat >= 1 && (
                <g>
                  <Badge x={134} y={222} text="aprovechar recortes" tone="blue" w={172} />
                  <Badge x={346} y={222} text="reciclado y reciclable" tone="blue" w={172} />
                  <Badge x={240} y={272} text="duradero y reparable" tone="ok" w={248} />
                </g>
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
        <PageHeading eyebrow="Explicar; vatios por horas">Energía = potencia × tiempo</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>La energía que gasta un aparato es su potencia por el tiempo que está encendido. Con la potencia en W y el tiempo en h, dividiendo entre 1000 sale en kilovatios hora (kWh).</p>
              <Formula tex="E\ (\text{kWh}) = \dfrac{P\ (\text{W}) \cdot t\ (\text{h})}{1000}" />
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Una bombilla de 60 W encendida 5 h al día: E = 60 · 5 ÷ 1000 = 0,3 kWh al día, y 0,3 · 30 = 9 kWh al mes.</p>
              <Note tone="blue">Para gastar menos: menos potencia o menos horas.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectángulo de energía: potencia por tiempo">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="ENERGÍA = ÁREA (POTENCIA × TIEMPO)" />

              {beat >= 1 && (
                <ToggleChip
                  x={276}
                  y={16}
                  w={184}
                  h={22}
                  label={compareLed ? "Ocultar LED (8 W)" : "Comparar con LED (8 W)"}
                  ariaLabel="Comparar bombilla de 60 W frente a LED de 8 W en el gráfico de energía"
                  active={compareLed}
                  color={TPAL.ok}
                  onClick={() => setCompareLed((v) => !v)}
                />
              )}

              <rect x={24} y={44} width={432} height={250} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <line x1={68} x2={68} y1={56} y2={256} stroke={TPAL.steelStroke} strokeWidth={2} />
              <line x1={68} x2={428} y1={256} y2={256} stroke={TPAL.steelStroke} strokeWidth={2} />
              <text x={58} y={62} textAnchor="end" fontSize={11} fontWeight={700} fill={TPAL.muted}>
                W
              </text>
              <text x={428} y={274} textAnchor="end" fontSize={11} fontWeight={700} fill={TPAL.muted}>
                h
              </text>

              {/* Rectángulo 60 W × 5 h */}
              <rect x={68} y={76} width={300} height={180} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.8} />
              <text x={58} y={82} textAnchor="end" fontSize={11} fontWeight={700} fill={TPAL.warn}>
                60
              </text>
              <text x={368} y={274} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.warn}>
                5 h
              </text>

              {beat >= 1 && <Badge x={218} y={142} text="área = 300 Wh = 0,3 kWh" tone="warn" w={184} />}

              {/* Rectángulo LED 8 W × 5 h superpuesto */}
              {beat >= 1 && compareLed && (
                <g>
                  <rect x={68} y={232} width={300} height={24} fill={TPAL.ok} fillOpacity={0.35} stroke={TPAL.ok} strokeWidth={1.8} />
                  <text x={58} y={248} textAnchor="end" fontSize={10.5} fontWeight={700} fill={TPAL.ok}>
                    8
                  </text>
                  <Badge x={218} y={244} text="LED: 40 Wh = 0,04 kWh" tone="ok" w={164} />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkLamp(state.bulb, state.hours) : null;
  const solved = result?.ok === true;
  const { name, w } = BULBS[state.bulb];
  const e = monthly(w, state.hours);
  const barW = (Math.min(e, MAX_BAR) / MAX_BAR) * 300;
  const exact = Math.abs(e - TARGET) < 1e-9;
  const meterSpin = q((t * w * 6) % 360);
  const changeHours = (next: number) => {
    const snapped = Math.round(next * 2) / 2;
    const clamped = Math.max(0.5, Math.min(8, snapped));
    setState((s) => (s.hours === clamped ? s : { ...s, hours: clamped, checked: false }));
  };
  const onHoursKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 0.5 : -0.5;
    changeHours(state.hours + dir);
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Una lámpara de 1,2 kWh al mes</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">La lámpara del escritorio debe gastar 1,2 kWh al mes. Elige la bombilla y cuántas horas al día está encendida.</p>
          <p className="nb-caption">Pulsa la bombilla para cambiarla y ajusta las horas con − / + (o flechas).</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: bombilla y horas de una lámpara">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="CONTADOR MENSUAL · OBJETIVO 1,2 kWh" />

            <rect x={22} y={40} width={436} height={214} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />

            {/* Bombilla y halo proporcional */}
            <circle cx={96} cy={98} r={q(22 + Math.min(20, w * 0.35))} fill="#facc15" fillOpacity={0.22} />
            <circle cx={96} cy={98} r={22} fill="#fef9c3" stroke={TPAL.ink} strokeWidth={1.8} />
            <path d="M84,98 q6,-13 12,0 q6,13 12,0" fill="none" stroke={TPAL.warn} strokeWidth={2.2} />

            {/* Disco contador que gira más rápido con más potencia */}
            <g transform={`translate(402, 98) rotate(${meterSpin})`}>
              <circle cx={0} cy={0} r={18} fill={TPAL.panel} stroke={TPAL.steelStroke} strokeWidth={1.5} />
              <line x1={0} y1={-15} x2={0} y2={15} stroke={TPAL.blueprint} strokeWidth={2} />
              <circle cx={0} cy={-12} r={2.5} fill={TPAL.warn} />
            </g>

            <SvgButton
              x={152}
              y={74}
              w={212}
              h={30}
              label={`${name}; ${w} W`}
              aria={`bombilla: ${name}, ${w} W`}
              onPress={() => setState((s) => ({ ...s, bulb: (s.bulb + 1) % 3, checked: false }))}
              color={TPAL.accent}
            />
            <text x={258} y={122} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
              las tres dan una luz parecida
            </text>

            {/* Fórmula en vivo y barra comparadora frente a 1,2 kWh */}
            <text x={60} y={166} fontSize={12} fontWeight={700} fill={TPAL.ink}>
              {`E = ${w} · ${num(state.hours)} · 30 ÷ 1000 ${plainRelation(e)} kWh al mes`}
            </text>
            <rect x={60} y={178} width={300} height={26} rx={5} fill="#f1f5f9" stroke={TPAL.panelBorder} />
            <rect
              x={62}
              y={180}
              width={q(Math.max(4, barW - 4))}
              height={22}
              rx={4}
              fill={solved || exact ? `url(#${id}-ok-bar)` : `url(#${id}-warn-bar)`}
            />
            {e > MAX_BAR && (
              <text x={368} y={196} fontSize={12} fontWeight={700} fill={TPAL.warn}>
                → {num(e, 1)}
              </text>
            )}
            <line x1={q(60 + (TARGET / MAX_BAR) * 300)} x2={q(60 + (TARGET / MAX_BAR) * 300)} y1={172} y2={212} stroke={TPAL.ok} strokeWidth={2} strokeDasharray="4 3" />
            <Badge x={q(60 + (TARGET / MAX_BAR) * 300)} y={228} text="meta: 1,2 kWh" tone="ok" w={104} />

            {/* Barra inferior de horas al día (− 0,5 h / h/día / + 0,5 h) */}
            <g>
              <g
                role="button"
                tabIndex={state.hours > 0.5 ? 0 : -1}
                aria-label="Quitar media hora al día"
                aria-disabled={state.hours <= 0.5}
                data-notebook-interactive="true"
                style={{ cursor: state.hours > 0.5 ? "pointer" : "default", opacity: state.hours > 0.5 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.hours > 0.5) changeHours(state.hours - 0.5);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.hours > 0.5) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeHours(state.hours - 0.5);
                  }
                }}
              >
                <rect x={104} y={266} width={82} height={30} rx={7} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.4} />
                <text x={145} y={285} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  − 0,5 h
                </text>
              </g>
              <g
                role="button"
                tabIndex={0}
                aria-label={`horas al día: ${num(state.hours)} h`}
                data-notebook-interactive="true"
                style={{ cursor: "ew-resize" }}
                onKeyDown={onHoursKey}
              >
                <rect x={194} y={266} width={92} height={30} rx={7} fill={exact ? TPAL.okSoft : TPAL.accentSoft} stroke={exact ? TPAL.ok : TPAL.accent} strokeWidth={1.4} />
                <text x={240} y={285} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                  {`${num(state.hours)} h/día`}
                </text>
              </g>
              <g
                role="button"
                tabIndex={state.hours < 8 ? 0 : -1}
                aria-label="Añadir media hora al día"
                aria-disabled={state.hours >= 8}
                data-notebook-interactive="true"
                style={{ cursor: state.hours < 8 ? "pointer" : "default", opacity: state.hours < 8 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.hours < 8) changeHours(state.hours + 0.5);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.hours < 8) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeHours(state.hours + 0.5);
                  }
                }}
              >
                <rect x={294} y={266} width={82} height={30} rx={7} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.4} />
                <text x={335} y={285} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  + 0,5 h
                </text>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L54Ahorro() {
  const [state, setState] = useNotebookState("tec1-54", INITIAL, validate);
  const solved = state.checked && checkLamp(state.bulb, state.hours).ok;

  const pages: NotebookPage[] = [
    {
      title: "Ahorrar materiales",
      beats: 2,
      tutor: {
        say: ["Se ahorra material desde el diseño: que cada pieza tenga lo que necesita y nada más."],
        doubts: [{ id: "hueco", label: "¿Un tubo hueco no es más débil?", message: "Algo menos, pero aguanta casi lo mismo con mucho menos material: por eso las bicis y las farolas son tubos." }],
      },
    },
    {
      title: "Energía = potencia × tiempo",
      beats: 2,
      tutor: {
        say: ["Un aparato gasta más cuanto más potente es y cuanto más tiempo está encendido."],
        doubts: [{ id: "espera", label: "¿El modo en espera gasta?", message: "Sí, poco cada hora, pero son muchas horas: al año se nota." }],
      },
    },
    {
      title: "Una lámpara de 1,2 kWh al mes",
      done: solved,
      tutor: {
        say: ["Puedes bajar la potencia, el tiempo o las dos cosas."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "1,2 kWh al mes son 40 Wh al día. ¿Qué potencia y qué horas multiplicadas dan 40?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-54" title="Ahorro de materiales y de energía" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L54Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
