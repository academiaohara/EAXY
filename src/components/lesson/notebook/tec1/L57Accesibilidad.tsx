"use client";

import type { Dispatch, KeyboardEvent, SetStateAction } from "react";
import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { Badge, CadBackdrop, DimLine, TPAL, TecDefs, ToggleChip, q, useLiveClock, useTecId } from "./dibujo-tec";

/** Tecnología 1.º ESO · 08 Tecnología sostenible · 6. Seguridad, salud y accesibilidad en el diseño. */

/** Reto: la rampa más corta que salva 40 cm con una pendiente de 8 % o menos (5 m). */
export const RISE_CM = 40;
export const MAX_SLOPE = 8;
export const slope = (lengthM: number) => RISE_CM / lengthM;

type State = { length: number; checked: boolean };
const INITIAL: State = { length: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const length = typeof s.length === "number" && s.length >= 1 && s.length <= 8 && Number.isInteger(s.length * 2) ? s.length : INITIAL.length;
  return { length, checked: s.checked === true };
};

export function checkRamp(length: number) {
  const p = slope(length);
  const calc = `0,40 ÷ ${num(length)} · 100 ${plainRelation(p, 1)} %`;
  if (p > MAX_SLOPE + 1e-9) return { ok: false, message: `Pendiente = ${calc}, más del 8 %: en silla de ruedas cuesta demasiado subirla. Alárgala.` };
  if (p < MAX_SLOPE - 1e-9) return { ok: false, message: `Pendiente = ${calc}: cumple, pero ocupa más sitio del necesario. Busca la rampa más corta que cumpla.` };
  return { ok: true, message: `Conseguido: pendiente = ${calc}. Es la rampa más corta que cumple el 8 %.` };
}

const PX = 42;

function L57Body({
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
  const [slouched, setSlouched] = useState(false);
  const t = useLiveClock(page === 2, 0.9);

  if (page === 0) {
    const pillars = [
      { y: 74, title: "seguridad", sub: "esquinas redondeadas, aislamiento", tone: "warn" as const, show: true },
      { y: 156, title: "salud y ergonomía", sub: "adaptado al cuerpo", tone: "ok" as const, show: beat >= 1 },
      { y: 238, title: "accesibilidad", sub: "rampas, braille, avisos sonoros", tone: "blue" as const, show: beat >= 2 },
    ];
    return (
      <>
        <PageHeading eyebrow="Explicar; seguro, saludable y accesible">Diseñar para todas las personas</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Seguridad: evitar accidentes con esquinas redondeadas, materiales no tóxicos y aislamiento eléctrico.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Salud y ergonomía: adaptar el objeto al cuerpo, como la altura de una silla o la forma de un mango.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Accesibilidad: que lo puedan usar personas con movilidad reducida, con discapacidad visual o auditiva, niños y mayores.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Seguridad, salud y accesibilidad">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="DISEÑO UNIVERSAL · TRES PILARES" />

              {pillars.map(
                (p) =>
                  p.show && (
                    <g key={p.title}>
                      <rect x={28} y={p.y - 26} width={424} height={64} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                      <Badge x={122} y={p.y + 6} text={p.title} tone={p.tone} w={156} />
                      <text x={324} y={p.y + 10} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={TPAL.muted}>
                        {p.sub}
                      </text>
                    </g>
                  ),
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const headX = slouched ? 186 : 142;
    const headY = slouched ? 118 : 90;
    const shoulderX = slouched ? 168 : 142;
    const shoulderY = slouched ? 142 : 126;

    return (
      <>
        <PageHeading eyebrow="Explicar; silla, espalda y pantalla">Ergonomía en tu mesa de trabajo</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Pies apoyados en el suelo, rodillas a unos 90° y la espalda recta contra el respaldo.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>La pantalla, a la altura de los ojos y a un brazo de distancia. Cada hora, un descanso para estirarse y mirar a lo lejos.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Postura correcta frente al ordenador">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="ERGONOMÍA · PUESTO DE TRABAJO" />

              {beat >= 1 && (
                <ToggleChip
                  x={278}
                  y={16}
                  w={182}
                  h={22}
                  label={slouched ? "Postura: encorvada" : "Simular mala postura"}
                  ariaLabel="Comparar postura correcta frente a postura encorvada"
                  active={slouched}
                  color={TPAL.warn}
                  onClick={() => setSlouched((v) => !v)}
                />
              )}

              <rect x={22} y={44} width={436} height={248} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <line x1={38} x2={442} y1={264} y2={264} stroke={TPAL.steelStroke} strokeWidth={2.2} />

              {/* Silla ergonómica */}
              <path d="M108,118 L108,200 L186,200 M122,200 L122,264 M174,200 L174,264" fill="none" stroke={TPAL.steelStroke} strokeWidth={3.5} strokeLinecap="round" />

              {/* Persona */}
              <circle cx={headX} cy={headY} r={15} fill={slouched ? TPAL.warnSoft : TPAL.okSoft} stroke={slouched ? TPAL.warn : TPAL.ink} strokeWidth={2} />
              <path
                d={`M${headX},${headY + 15} L${shoulderX},${shoulderY} L142,194 L232,194 L232,262 L254,262 M${shoulderX},${shoulderY} L204,162 L266,162`}
                fill="none"
                stroke={slouched ? TPAL.warn : TPAL.ink}
                strokeWidth={3.2}
                strokeLinejoin="round"
                strokeLinecap="round"
              />

              {/* Ángulo de 90° en rodilla */}
              <path d="M218,194 L218,181 L232,181" fill="none" stroke={TPAL.ok} strokeWidth={1.8} />
              <text x={246} y={214} fontSize={11} fontWeight={700} fill={TPAL.ok}>
                90°
              </text>

              {/* Mesa */}
              <line x1={250} x2={418} y1={168} y2={168} stroke={TPAL.woodStroke} strokeWidth={4} />
              <line x1={396} x2={396} y1={168} y2={264} stroke={TPAL.steelStroke} strokeWidth={3.5} />

              {/* Pantalla y línea de ojos */}
              {beat >= 1 && (
                <g>
                  <rect x={368} y={64} width={11} height={60} rx={2} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2} />
                  <line x1={374} x2={374} y1={124} y2={168} stroke={TPAL.blueprint} strokeWidth={2.5} />
                  <line x1={headX + 16} x2={366} y1={headY} y2={92} stroke={slouched ? TPAL.warn : TPAL.blueprint} strokeWidth={1.6} strokeDasharray="5 4" />
                  <Badge
                    x={280}
                    y={62}
                    text={slouched ? "cuello forzado" : "a la altura de los ojos"}
                    tone={slouched ? "warn" : "blue"}
                    w={152}
                  />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkRamp(state.length) : null;
  const solved = result?.ok === true;
  const p = slope(state.length);
  const okSlope = p <= MAX_SLOPE + 1e-9;
  const x0 = 56;
  const x1 = x0 + state.length * PX;
  const rampColor = solved || okSlope ? TPAL.ok : TPAL.warn;

  // Silla de ruedas subiendo por la rampa cuando la pendiente cumple
  const u = okSlope ? (t * 0.45) % 1 : 0.18;
  const chairX = x0 + u * (x1 - x0);
  const chairY = 200 - u * 56;
  const rampDeg = -(Math.atan2(56, x1 - x0) * 180) / Math.PI;
  const changeLength = (next: number) => {
    const snapped = Math.round(next * 2) / 2;
    const clamped = Math.max(1, Math.min(8, snapped));
    setState((s) => (s.length === clamped ? s : { length: clamped, checked: false }));
  };
  const onLengthKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 0.5 : -0.5;
    changeLength(state.length + dir);
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Una rampa accesible</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">La entrada de un local tiene un escalón de 40 cm. Diseña la rampa más corta que lo salve con una pendiente del 8 % como máximo.</p>
          <p className="nb-caption">Ajusta la longitud de la rampa con − / + (o flechas). El desnivel del dibujo está exagerado para que se vea.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: longitud de una rampa que salva 40 cm">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="DISEÑO DE RAMPA ACCESIBLE · MÁX. 8 %" />

            <rect x={22} y={40} width={436} height={212} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />

            {/* Telemetría de pendiente */}
            <Badge x={196} y={62} text={`pendiente = 0,40 ÷ ${num(state.length)} · 100 ${plainRelation(p, 1)} %`} tone={okSlope ? "ok" : "warn"} w={252} />
            <Badge x={392} y={62} text="máximo: 8 %" tone="neutral" w={98} />

            {/* Suelo, escalón y rampa */}
            <line x1={32} x2={444} y1={200} y2={200} stroke={TPAL.steelStroke} strokeWidth={2} />
            <rect x={q(x1)} y={144} width={q(436 - x1)} height={56} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={1.4} />
            <polygon points={`${x0},200 ${q(x1)},200 ${q(x1)},144`} fill={rampColor} fillOpacity={0.22} stroke={rampColor} strokeWidth={2} strokeLinejoin="round" />

            {/* Silla de ruedas esquemática sobre la rampa */}
            <g transform={`translate(${q(chairX)}, ${q(chairY)}) rotate(${q(rampDeg)})`}>
              <circle cx={0} cy={-7} r={7} fill="#ffffff" stroke={rampColor} strokeWidth={2} />
              <circle cx={0} cy={-7} r={2} fill={rampColor} />
              <path d="M-4,-10 L-4,-22 L6,-22 L9,-10" fill="none" stroke={rampColor} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            </g>

            {/* Cotas ISO */}
            <text x={q(Math.min(420, x1 + 10))} y={176} fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
              40 cm
            </text>
            <DimLine x1={x0} y1={202} x2={x1} y2={202} offset={24} label={`${num(state.length)} m`} color={TPAL.blueprint} />

            {/* Barra inferior de longitud (− 0,5 m / l / + 0,5 m) */}
            <g>
              <g
                role="button"
                tabIndex={state.length > 1 ? 0 : -1}
                aria-label="Acortar rampa 0,5 m"
                aria-disabled={state.length <= 1}
                data-notebook-interactive="true"
                style={{ cursor: state.length > 1 ? "pointer" : "default", opacity: state.length > 1 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.length > 1) changeLength(state.length - 0.5);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.length > 1) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeLength(state.length - 0.5);
                  }
                }}
              >
                <rect x={104} y={266} width={82} height={30} rx={7} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.4} />
                <text x={145} y={285} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  − 0,5 m
                </text>
              </g>
              <g
                role="button"
                tabIndex={0}
                aria-label={`longitud: ${num(state.length)} m`}
                data-notebook-interactive="true"
                style={{ cursor: "ew-resize" }}
                onKeyDown={onLengthKey}
              >
                <rect x={194} y={266} width={92} height={30} rx={7} fill={okSlope ? TPAL.okSoft : TPAL.accentSoft} stroke={okSlope ? TPAL.ok : TPAL.accent} strokeWidth={1.4} />
                <text x={240} y={285} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                  {`${num(state.length)} m`}
                </text>
              </g>
              <g
                role="button"
                tabIndex={state.length < 8 ? 0 : -1}
                aria-label="Alargar rampa 0,5 m"
                aria-disabled={state.length >= 8}
                data-notebook-interactive="true"
                style={{ cursor: state.length < 8 ? "pointer" : "default", opacity: state.length < 8 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.length < 8) changeLength(state.length + 0.5);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.length < 8) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeLength(state.length + 0.5);
                  }
                }}
              >
                <rect x={294} y={266} width={82} height={30} rx={7} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.4} />
                <text x={335} y={285} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  + 0,5 m
                </text>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L57Accesibilidad() {
  const [state, setState] = useNotebookState("tec1-57", INITIAL, validate);
  const solved = state.checked && checkRamp(state.length).ok;

  const pages: NotebookPage[] = [
    {
      title: "Diseñar para todas las personas",
      beats: 3,
      tutor: {
        say: ["Un buen diseño funciona, no hace daño y lo puede usar cualquiera."],
        doubts: [{ id: "universal", label: "¿Qué es el diseño universal?", message: "Diseñar para que lo use todo el mundo sin adaptaciones: una puerta ancha sirve a una silla de ruedas, a un carrito y a quien lleva una maleta." }],
      },
    },
    {
      title: "Ergonomía en tu mesa de trabajo",
      beats: 2,
      tutor: {
        say: ["La ergonomía adapta los objetos al cuerpo para evitar dolores y cansancio."],
        doubts: [{ id: "movil", label: "¿Y con el móvil?", message: "Súbelo a la altura de los ojos en vez de bajar la cabeza: el cuello lo agradece." }],
      },
    },
    {
      title: "Una rampa accesible",
      done: solved,
      tutor: {
        say: ["La pendiente es el desnivel dividido entre la longitud, en porcentaje."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Con un 8 %, por cada metro de rampa se sube 8 cm. ¿Cuántos metros hacen falta para 40 cm?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-57" title="Seguridad, salud y accesibilidad en el diseño" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L57Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
