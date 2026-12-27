"use client";

import type { Dispatch, KeyboardEvent, SetStateAction } from "react";
import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, q, useLiveClock, useTecId } from "./dibujo-tec";
import { CurrentFlow, Dot, TechBattery, TechLamp } from "./circuitos";

/** Tecnología 1.º ESO · 06 Iniciación a la electricidad · 5. Circuitos en serie y en paralelo. */

/** Reto: guirnalda con una pila de 4,5 V y lámparas de 1,5 V. En serie, cada lámpara recibe 4,5 ÷ n;
 *  en paralelo, los 4,5 V enteros. Lucen bien en serie con n = 3. */
export const PILE = 4.5;
export const RATED = 1.5;
export type Mode = "serie" | "paralelo";

type State = { mode: Mode; n: number; checked: boolean };
const INITIAL: State = { mode: "paralelo", n: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    mode: s.mode === "serie" || s.mode === "paralelo" ? s.mode : "paralelo",
    n: typeof s.n === "number" && Number.isInteger(s.n) && s.n >= 1 && s.n <= 6 ? s.n : 2,
    checked: s.checked === true,
  };
};

export const lampVoltage = (mode: Mode, n: number) => Math.round(((mode === "serie" ? PILE / n : PILE) * 1000)) / 1000;

export function checkGarland(mode: Mode, n: number) {
  const v = lampVoltage(mode, n);
  if (mode === "paralelo") return { ok: false, message: "En paralelo cada lámpara recibe los 4,5 V de la pila, el triple de lo que aguanta: se funden." };
  if (v === RATED) return { ok: true, message: `Conseguido: en serie, 4,5 ÷ ${n} = 1,5 V por lámpara, justo su tensión. Lucen bien.` };
  if (v > RATED) return { ok: false, message: `En serie con ${n === 1 ? "una lámpara" : `${n} lámparas`}, cada una recibe 4,5 ÷ ${n} ${plainRelation(v, 2)} V, más de 1,5: se funden.` };
  return { ok: false, message: `En serie con ${n} lámparas, cada una recibe 4,5 ÷ ${n} ${plainRelation(v, 2)} V, menos de 1,5: lucen débiles.` };
}

/** Circuito pequeño de dos lámparas, en serie o en paralelo, con flujo animado. */
function Pair({ x0, y0, mode, out = false, phase }: { x0: number; y0: number; mode: Mode; out?: boolean; phase: number }) {
  const serieGlow = out ? 0 : 0.48;
  if (mode === "serie") {
    return (
      <g>
        <CurrentFlow
          points={[
            [x0, y0 + 60],
            [x0, y0],
            [x0 + 170, y0],
            [x0 + 170, y0 + 120],
            [x0, y0 + 120],
            [x0, y0 + 60],
          ]}
          active={!out}
          phase={phase}
          speed={30}
        />
        <TechBattery x={x0} y={y0 + 60} />
        <TechLamp x={x0 + 60} y={y0} glow={serieGlow} />
        <TechLamp x={x0 + 118} y={y0} glow={serieGlow} blown={out} />
      </g>
    );
  }
  return (
    <g>
      <CurrentFlow
        points={[
          [x0, y0 + 60],
          [x0, y0],
          [x0 + 82, y0],
        ]}
        active
        phase={phase}
        speed={48}
      />
      <CurrentFlow
        points={[
          [x0 + 82, y0 + 120],
          [x0, y0 + 120],
          [x0, y0 + 60],
        ]}
        active
        phase={phase}
        speed={48}
      />
      <CurrentFlow
        points={[
          [x0 + 82, y0],
          [x0 + 82, y0 + 120],
        ]}
        active
        phase={phase}
        speed={48}
      />
      <CurrentFlow
        points={[
          [x0 + 82, y0],
          [x0 + 170, y0],
          [x0 + 170, y0 + 120],
          [x0 + 82, y0 + 120],
        ]}
        active={!out}
        phase={phase}
        speed={48}
      />
      <Dot x={x0 + 82} y={y0} />
      <Dot x={x0 + 82} y={y0 + 120} />
      <TechBattery x={x0} y={y0 + 60} />
      <TechLamp x={x0 + 82} y={y0 + 60} glow={0.92} />
      <TechLamp x={x0 + 170} y={y0 + 60} glow={out ? 0 : 0.92} blown={out} />
    </g>
  );
}

/** Dibujo del reto. */
const TOP = 88;
const BOT = 224;
const X0 = 86;
const X1 = 432;

function L42Body({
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
  const [secondBroken, setSecondBroken] = useState(true);
  const t = useLiveClock(true, 1.3);

  if (page === 0) {
    return (
      <>
        <PageHeading eyebrow="Explicar; uno tras otro o cada uno en su rama">Un camino o varios</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>En serie, los receptores van uno a continuación del otro: la corriente tiene un único camino. La tensión de la pila se reparte entre ellos y lucen menos.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>En paralelo, cada receptor está en su propia rama: hay varios caminos. Cada uno recibe la tensión entera de la pila.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos lámparas en serie y dos lámparas en paralelo">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="CONEXIÓN EN SERIE VS EN PARALELO" />

              <rect x={22} y={44} width={210} height={250} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <Pair x0={48} y0={92} mode="serie" phase={t} />
              <Badge x={127} y={258} text="serie: 2,25 V cada una" tone="blue" w={156} />

              {beat >= 1 && (
                <g>
                  <rect x={246} y={44} width={212} height={250} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                  <Pair x0={270} y0={92} mode="paralelo" phase={t} />
                  <Badge x={352} y={258} text="paralelo: 4,5 V cada una" tone="ok" w={162} />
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
        <PageHeading eyebrow="Explicar; quitar una y mirar la otra">Si una lámpara se funde</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>En serie, si una lámpara se funde, el único camino queda cortado y se apagan todas.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>En paralelo, solo se apaga la que falla; las demás ramas siguen cerradas.</p>
              <Note tone="blue">Por eso las instalaciones de una casa van en paralelo.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Al quitar una lámpara, en serie se apagan todas y en paralelo sigue la otra">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="EFECTO DE UNA LÁMPARA FUNDIDA" />
              <ToggleChip
                x={276}
                y={16}
                w={186}
                h={22}
                label={secondBroken ? "2.ª lámpara: fundida" : "2.ª lámpara: sana"}
                ariaLabel="Fundir o reponer la segunda lámpara para comparar serie y paralelo"
                active={secondBroken}
                color={TPAL.warn}
                onClick={() => setSecondBroken((v) => !v)}
              />

              <rect x={22} y={46} width={210} height={248} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <Pair x0={48} y0={92} mode="serie" out={secondBroken} phase={t} />
              <Badge
                x={127}
                y={258}
                text={secondBroken ? "serie: se apagan todas" : "serie: ambas lucen débiles"}
                tone={secondBroken ? "warn" : "blue"}
                w={168}
              />

              {beat >= 1 && (
                <g>
                  <rect x={246} y={46} width={212} height={248} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                  <Pair x0={270} y0={92} mode="paralelo" out={secondBroken} phase={t} />
                  <Badge
                    x={352}
                    y={258}
                    text={secondBroken ? "paralelo: la otra sigue" : "paralelo: ambas lucen fuerte"}
                    tone="ok"
                    w={168}
                  />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkGarland(state.mode, state.n) : null;
  const solved = result?.ok === true;
  const v = lampVoltage(state.mode, state.n);
  const blown = v > RATED;
  const activeFlow = !blown;
  const xs = Array.from({ length: state.n }, (_, k) => 138 + ((k + 0.5) * (X1 - 156)) / state.n);
  const toggle = () => setState((s) => ({ ...s, mode: s.mode === "serie" ? "paralelo" : "serie", checked: false }));
  const lampY = state.mode === "serie" ? TOP : (TOP + BOT) / 2;
  const changeN = (next: number) => {
    const clamped = Math.max(1, Math.min(6, Math.round(next)));
    setState((s) => (s.n === clamped ? s : { ...s, n: clamped, checked: false }));
  };
  const onLampsKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : -1;
    changeN(state.n + dir);
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Guirnalda de 4,5 V</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Tienes una pila de 4,5 V y lámparas pequeñas de 1,5 V. Monta una guirnalda en la que todas luzcan bien: ni débiles ni fundidas.</p>
          <p className="nb-caption">Pulsa el recuadro del montaje para cambiarlo y añade o quita lámparas con − / +.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: guirnalda de lámparas en serie o en paralelo">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="GUIRNALDA 4,5 V · LÁMPARAS 1,5 V" />

            <rect x={22} y={40} width={436} height={220} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />

            {/* Selector serie / paralelo arriba a la derecha (sin solapar lámparas) */}
            <g
              role="button"
              tabIndex={0}
              aria-label={`montaje: ${state.mode}`}
              data-notebook-interactive="true"
              onClick={(e) => {
                e.stopPropagation();
                toggle();
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  e.stopPropagation();
                  toggle();
                }
              }}
              style={{ cursor: "pointer" }}
            >
              <rect x={306} y={14} width={156} height={22} rx={6} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.3} />
              <text x={384} y={29} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.accent}>
                {`montaje: ${state.mode}`}
              </text>
            </g>

            {/* Lazo principal y ramas en paralelo */}
            {state.mode === "serie" ? (
              <CurrentFlow
                points={[
                  [X0, 154],
                  [X0, TOP],
                  [X1, TOP],
                  [X1, BOT],
                  [X0, BOT],
                  [X0, 154],
                ]}
                active={activeFlow}
                phase={t}
                speed={v === RATED ? 42 : 24}
              />
            ) : (
              <g>
                <CurrentFlow
                  points={[
                    [X0, 154],
                    [X0, TOP],
                    [xs[xs.length - 1], TOP],
                  ]}
                  active={activeFlow}
                  phase={t}
                />
                <CurrentFlow
                  points={[
                    [xs[xs.length - 1], BOT],
                    [X0, BOT],
                    [X0, 154],
                  ]}
                  active={activeFlow}
                  phase={t}
                />
                {xs.map((x) => (
                  <g key={x}>
                    <CurrentFlow
                      points={[
                        [x, TOP],
                        [x, BOT],
                      ]}
                      active={activeFlow}
                      phase={t}
                    />
                    <Dot x={x} y={TOP} />
                    <Dot x={x} y={BOT} />
                  </g>
                ))}
              </g>
            )}

            <TechBattery x={X0} y={154} label="4,5 V" />

            {xs.map((x) => (
              <TechLamp key={x} x={q(x)} y={lampY} glow={blown ? 0 : Math.min(1, v / RATED) * 0.92} blown={blown} />
            ))}

            <Badge
              x={244}
              y={state.mode === "serie" ? 154 : 244}
              text={`tensión en cada lámpara ${plainRelation(v, 2)} V${blown ? " · fundidas" : v < RATED ? " · débiles" : " · óptima"}`}
              tone={blown ? "warn" : solved || v === RATED ? "ok" : "blue"}
              w={274}
            />

            {/* Barra inferior: quitar / añadir lámparas directamente */}
            <g>
              <g
                role="button"
                tabIndex={state.n > 1 ? 0 : -1}
                aria-label="Quitar una lámpara"
                aria-disabled={state.n <= 1}
                data-notebook-interactive="true"
                style={{ cursor: state.n > 1 ? "pointer" : "default", opacity: state.n > 1 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.n > 1) changeN(state.n - 1);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.n > 1) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeN(state.n - 1);
                  }
                }}
              >
                <rect x={104} y={268} width={86} height={28} rx={7} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.4} />
                <text x={147} y={286} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  − Lámpara
                </text>
              </g>

              <g
                role="button"
                tabIndex={0}
                aria-label={`lámparas: ${state.n}`}
                data-notebook-interactive="true"
                style={{ cursor: "ew-resize" }}
                onKeyDown={onLampsKey}
              >
                <rect x={198} y={268} width={84} height={28} rx={7} fill={blown ? TPAL.warnSoft : v === RATED ? TPAL.okSoft : TPAL.blueprintSoft} stroke={blown ? TPAL.warn : v === RATED ? TPAL.ok : TPAL.blueprint} strokeWidth={1.4} />
                <text x={240} y={286} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                  {`${state.n} ${state.n === 1 ? "lámpara" : "lámparas"}`}
                </text>
              </g>

              <g
                role="button"
                tabIndex={state.n < 6 ? 0 : -1}
                aria-label="Añadir una lámpara"
                aria-disabled={state.n >= 6}
                data-notebook-interactive="true"
                style={{ cursor: state.n < 6 ? "pointer" : "default", opacity: state.n < 6 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.n < 6) changeN(state.n + 1);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.n < 6) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeN(state.n + 1);
                  }
                }}
              >
                <rect x={290} y={268} width={86} height={28} rx={7} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.4} />
                <text x={333} y={286} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  + Lámpara
                </text>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L42SerieParalelo() {
  const [state, setState] = useNotebookState("tec1-42", INITIAL, validate);
  const solved = state.checked && checkGarland(state.mode, state.n).ok;

  const pages: NotebookPage[] = [
    {
      title: "Un camino o varios",
      beats: 2,
      tutor: {
        say: ["Con dos receptores hay dos formas de conectarlos: uno tras otro o cada uno en su rama."],
        doubts: [{ id: "casa", label: "¿Cómo están las luces de casa?", message: "En paralelo: cada aparato recibe los 230 V y funciona aunque otro se estropee." }],
      },
    },
    {
      title: "Si una lámpara se funde",
      beats: 2,
      tutor: {
        say: ["Quitar una lámpara es la mejor prueba para saber cómo está montado un circuito."],
        doubts: [{ id: "pila", label: "¿Qué montaje gasta antes la pila?", message: "El paralelo: cada rama toma su corriente y la pila alimenta varias a la vez." }],
      },
    },
    {
      title: "Guirnalda de 4,5 V",
      done: solved,
      tutor: {
        say: ["Elige el montaje y el número de lámparas de la guirnalda."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "En serie, la tensión de la pila se reparte entre las lámparas. ¿Entre cuántas hay que repartir 4,5 V para que toquen a 1,5?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-42" title="Circuitos en serie y en paralelo" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L42Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
