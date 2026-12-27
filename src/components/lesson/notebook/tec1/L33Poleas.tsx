"use client";

import type { Dispatch, KeyboardEvent, SetStateAction } from "react";
import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Badge, CadBackdrop, DimLine, ForceArrow, IsoBlock, TPAL, TecDefs, ToggleChip, q, useLiveClock, useTecId } from "./dibujo-tec";
import { PulleyWheel } from "./mecanismos";

/** Tecnología 1.º ESO · 05 Mecanismos básicos · 3. Poleas y polipastos. */

/** Reto: subir un motor de 200 kg 2 m tirando como mucho con 50 kg, y recogiendo la menor cuerda posible.
 *  F = 200 ÷ n ≤ 50 da n ≥ 4; con n = 4 se recogen 8 m de cuerda. */
export const LOAD = 200;
export const MAX_F = 50;
export const LIFT = 2;

type State = { n: number; checked: boolean };
const INITIAL: State = { n: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { n: typeof s.n === "number" && Number.isInteger(s.n) && s.n >= 1 && s.n <= 6 ? s.n : 1, checked: s.checked === true };
};

export const pull = (n: number) => LOAD / n;
export const rope = (n: number) => n * LIFT;

export function checkHoist(n: number) {
  if (n === 4) return { ok: true, message: "Conseguido: con 4 cuerdas, F = 200 ÷ 4 = 50 kg, justo lo que puedes. A cambio recoges 4 · 2 = 8 m de cuerda." };
  if (pull(n) > MAX_F) return { ok: false, message: `Con ${n === 1 ? "una cuerda" : `${n} cuerdas`}, F = 200 ÷ ${n} ${plainRelation(pull(n), 1)} kg, más de los 50 que puedes.` };
  return { ok: false, message: `Puedes subirlo, pero recoges ${rope(n)} m de cuerda. Con menos cuerdas también llegas y recoges menos.` };
}

/** Dibujo del reto. */
const TOP = 54;
const BLOCK_W = 148;
const BX = 152;

function L33Body({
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
  const [hoistAnim, setHoistAnim] = useState(true);
  const [testLift, setTestLift] = useState(false);

  const t = useLiveClock((page === 0 && hoistAnim) || (page === 1 && beat >= 1) || (page === 2 && testLift), 1.3);

  if (page === 0) {
    const pullStroke = hoistAnim ? (1 - Math.cos(t * 2)) * 18 : 0;
    const fixedLoadY = 208 - pullStroke;
    const fixedHandY = 178 + pullStroke;
    const mobilePulleyY = 176 - pullStroke * 0.5;
    const mobileHandY = 104 - pullStroke;

    return (
      <>
        <PageHeading eyebrow="Explicar; cambiar la dirección o reducir la fuerza">Polea fija y polea móvil</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Polea fija: su eje no se mueve. Solo cambia la dirección de la fuerza: F = R.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Polea móvil: sube con la carga, y la carga cuelga de dos tramos de cuerda. Reduce la fuerza a la mitad: F = R ÷ 2.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Polea fija y polea móvil">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="POLEA FIJA VS POLEA MÓVIL" />
              <ToggleChip
                x={306}
                y={16}
                w={154}
                h={22}
                label={hoistAnim ? "Pausar izado" : "Simular izado"}
                ariaLabel="Simular el izado en polea fija y polea móvil"
                active={hoistAnim}
                color={TPAL.blueprint}
                onClick={() => setHoistAnim((v) => !v)}
              />

              {/* Viga superior */}
              <rect x={32} y={42} width={416} height={10} rx={3} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.2} />

              {/* Polea fija (izquierda) */}
              <line x1={126} y1={52} x2={126} y2={82} stroke={TPAL.steelStroke} strokeWidth={4} />
              <line x1={104} y1={94} x2={104} y2={q(fixedLoadY)} stroke={TPAL.ink} strokeWidth={2.2} />
              <line x1={148} y1={94} x2={148} y2={q(fixedHandY)} stroke={TPAL.warn} strokeWidth={2.2} />
              <PulleyWheel cx={126} cy={94} r={22} angle={pullStroke / 22} color={TPAL.blueprint} strap="top" />

              <IsoBlock
                x={84}
                y={q(fixedLoadY)}
                w={40}
                h={34}
                dx={5}
                dy={-4}
                frontFill={`url(#${id}-stone)`}
                topFill={TPAL.stoneLight}
                sideFill={TPAL.stoneDark}
                stroke={TPAL.stoneStroke}
              />
              <text x={104} y={q(fixedLoadY + 21)} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
                R
              </text>
              <ForceArrow x1={148} y1={q(fixedHandY)} x2={148} y2={q(fixedHandY + 42)} color={TPAL.warn} width={2.6} label="F" />
              <Badge x={126} y={288} text="fija: F = R" tone="blue" w={112} />

              {/* Polea móvil (derecha) */}
              {beat >= 1 && (
                <g>
                  <line x1={314} y1={52} x2={314} y2={q(mobilePulleyY)} stroke={TPAL.ink} strokeWidth={2.2} />
                  <line x1={358} y1={q(mobilePulleyY)} x2={358} y2={q(mobileHandY)} stroke={TPAL.warn} strokeWidth={2.2} />
                  <line x1={336} y1={q(mobilePulleyY)} x2={336} y2={q(mobilePulleyY + 34)} stroke={TPAL.steelStroke} strokeWidth={3} />

                  <PulleyWheel cx={336} cy={q(mobilePulleyY)} r={22} angle={-pullStroke / 22} color={TPAL.ok} strap="bottom" />

                  <IsoBlock
                    x={316}
                    y={q(mobilePulleyY + 34)}
                    w={40}
                    h={34}
                    dx={5}
                    dy={-4}
                    frontFill={`url(#${id}-stone)`}
                    topFill={TPAL.stoneLight}
                    sideFill={TPAL.stoneDark}
                    stroke={TPAL.stoneStroke}
                  />
                  <text x={336} y={q(mobilePulleyY + 55)} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
                    R
                  </text>

                  <ForceArrow x1={358} y1={q(mobileHandY + 14)} x2={358} y2={q(mobileHandY - 26)} color={TPAL.warn} width={2.6} label="F" />

                  <Badge x={282} y={q(mobilePulleyY - 38)} text="R/2" tone="ok" w={44} />
                  <Badge x={392} y={q(mobilePulleyY - 38)} text="R/2" tone="ok" w={44} />
                  <Badge x={336} y={288} text="móvil: F = R ÷ 2" tone="ok" w={132} />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const liftPx = beat >= 1 ? (1 - Math.cos(t * 2)) * 11 : 0;
    const lowerBlockY = 178 - liftPx;
    const strandXs = [154, 198, 242, 286];

    return (
      <>
        <PageHeading eyebrow="Explicar; n tramos de cuerda">Polipasto: la carga se reparte</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Un polipasto combina poleas fijas y móviles. Si la carga cuelga de n tramos de cuerda, cada uno lleva una parte:</p>
              <Formula tex="F = \dfrac{R}{n}" />
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>A cambio, para subir la carga una altura h hay que recoger n · h de cuerda.</p>
              <Note tone="blue">Menos fuerza, más cuerda.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Polipasto de cuatro tramos">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="POLIPASTO DE 4 TRAMOS · REPARTO DE CARGA" />

              {/* Viga superior */}
              <rect x={92} y={42} width={276} height={10} rx={3} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.2} />

              {/* 4 tramos de cuerda */}
              {strandXs.map((x, idx) => (
                <g key={x}>
                  <line x1={x} y1={72} x2={x} y2={q(lowerBlockY)} stroke={TPAL.ink} strokeWidth={2} />
                  <Badge x={x} y={q((72 + lowerBlockY) / 2 + (idx % 2 === 0 ? -10 : 12))} text="R/4" tone="blue" w={38} />
                </g>
              ))}

              {/* Cuerda hacia el tirón de salida */}
              <line x1={286} y1={72} x2={342} y2={72} stroke={TPAL.warn} strokeWidth={2} />
              <ForceArrow x1={342} y1={72} x2={342} y2={q(126 + liftPx * 2.5)} color={TPAL.warn} width={2.6} label="F = R/4" />

              {/* Cuadernal superior */}
              <rect x={136} y={54} width={168} height={24} rx={6} fill={`url(#${id}-steel)`} stroke={TPAL.blueprint} strokeWidth={1.5} />
              <PulleyWheel cx={176} cy={66} r={11} angle={liftPx * 0.25} color={TPAL.blueprint} />
              <PulleyWheel cx={264} cy={66} r={11} angle={liftPx * 0.45} color={TPAL.blueprint} />

              {/* Cuadernal inferior + carga R */}
              <rect x={136} y={q(lowerBlockY - 10)} width={168} height={24} rx={6} fill={`url(#${id}-steel)`} stroke={TPAL.ok} strokeWidth={1.5} />
              <PulleyWheel cx={176} cy={q(lowerBlockY + 2)} r={11} angle={liftPx * 0.15} color={TPAL.ok} />
              <PulleyWheel cx={264} cy={q(lowerBlockY + 2)} r={11} angle={liftPx * 0.35} color={TPAL.ok} />

              <line x1={220} y1={q(lowerBlockY + 14)} x2={220} y2={q(lowerBlockY + 28)} stroke={TPAL.steelStroke} strokeWidth={3} />
              <IsoBlock
                x={192}
                y={q(lowerBlockY + 26)}
                w={56}
                h={40}
                dx={6}
                dy={-5}
                frontFill={`url(#${id}-wood)`}
                topFill={TPAL.woodLight}
                sideFill={TPAL.woodDark}
                stroke={TPAL.woodStroke}
              />
              <text x={220} y={q(lowerBlockY + 51)} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ink}>
                R
              </text>

              <Badge x={80} y={118} text="4 tramos" tone="neutral" w={80} />
              {beat >= 1 && (
                <g>
                  <DimLine x1={120} y1={178} x2={120} y2={156} offset={-18} label="sube 1 m" color={TPAL.ok} />
                  <Badge x={240} y={290} text="sube 1 m → recoges 4 m de cuerda" tone="warn" w={238} />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkHoist(state.n) : null;
  const solved = result?.ok === true;
  const f = pull(state.n);
  const canLift = f <= MAX_F;
  const liftOffset = testLift && canLift ? (1 - Math.cos(t * 2.1)) * 16 : 0;
  const strainX = testLift && !canLift ? Math.sin(t * 28) * 1.6 : 0;
  const lowY = 176 - liftOffset;
  const xs = Array.from({ length: state.n }, (_, k) =>
    state.n === 1 ? BX + BLOCK_W / 2 : BX + 18 + (k * (BLOCK_W - 36)) / (state.n - 1),
  );
  const ropeBarH = Math.min(108, (rope(state.n) / 12) * 108);
  const gaugeRatio = Math.min(1, f / 200);
  const changeN = (next: number) => {
    const clamped = Math.max(1, Math.min(6, next));
    setState((s) => (s.n === clamped ? s : { n: clamped, checked: false }));
  };
  const onTramosKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : -1;
    changeN(state.n + dir);
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Monta el polipasto</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Hay que subir 2 m un motor de 200 kg. Puedes tirar como mucho con 50 kg y quieres recoger la menor cuerda posible. Elige de cuántos tramos cuelga el motor.</p>
          <p className="nb-caption">Añade o quita tramos de cuerda y pulsa «Probar izado» para comprobar si puedes subir el motor.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: número de tramos de cuerda de un polipasto">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="POLIPASTO DE TALLER · MOTOR 200 kg" />

            <ToggleChip
              x={338}
              y={16}
              w={122}
              h={22}
              label={testLift ? "Detener izado" : "Probar izado"}
              ariaLabel="Simular el izado del motor con este polipasto"
              active={testLift}
              color={canLift ? TPAL.ok : TPAL.warn}
              onClick={() => setTestLift((v) => !v)}
            />

            {/* Indicador lateral de cuerda recogida */}
            <rect x={22} y={76} width={96} height={154} rx={7} fill="#ffffff" stroke={TPAL.panelBorder} />
            <text x={70} y={94} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.muted}>
              CUERDA
            </text>
            <rect x={54} y={102} width={32} height={116} rx={4} fill="#f1f5f9" stroke={TPAL.panelBorder} />
            <rect x={56} y={q(216 - ropeBarH)} width={28} height={q(ropeBarH)} rx={3} fill={state.n === 4 ? TPAL.ok : TPAL.blueprint} fillOpacity={0.85} />
            <Badge x={70} y={244} text={`cuerda: ${rope(state.n)} m`} tone={state.n === 4 ? "ok" : "neutral"} w={96} />

            {/* Viga superior en I */}
            <rect x={BX - 24} y={TOP - 14} width={BLOCK_W + 48} height={10} rx={3} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.2} />

            {/* Tramos de cuerda */}
            {xs.map((x) => (
              <line key={x} x1={q(x)} x2={q(x + strainX)} y1={TOP + 18} y2={q(lowY - 12)} stroke={solved ? TPAL.ok : testLift && !canLift ? TPAL.warn : TPAL.ink} strokeWidth={2} />
            ))}

            {/* Cuadernal superior */}
            <rect x={BX} y={TOP} width={BLOCK_W} height={22} rx={6} fill={`url(#${id}-steel)`} stroke={TPAL.blueprint} strokeWidth={1.4} />
            {xs.map((x, idx) => (
              <PulleyWheel key={idx} cx={x} cy={TOP + 11} r={8.5} angle={liftOffset * 0.25} color={TPAL.blueprint} />
            ))}

            {/* Cuadernal inferior y motor con temblor de sobrecarga si no puede subir */}
            <g transform={strainX ? `translate(${q(strainX)} 0)` : undefined}>
              <rect x={BX} y={q(lowY - 22)} width={BLOCK_W} height={22} rx={6} fill={`url(#${id}-steel)`} stroke={solved ? TPAL.ok : testLift && !canLift ? TPAL.warn : TPAL.accent} strokeWidth={1.4} />
              {xs.map((x, idx) => (
                <PulleyWheel key={idx} cx={x} cy={q(lowY - 11)} r={8.5} angle={-liftOffset * 0.2} color={solved ? TPAL.ok : testLift && !canLift ? TPAL.warn : TPAL.accent} />
              ))}

              {/* Gancho y motor 2.5D de 200 kg */}
              <line x1={BX + BLOCK_W / 2} y1={q(lowY)} x2={BX + BLOCK_W / 2} y2={q(lowY + 12)} stroke={TPAL.steelStroke} strokeWidth={3.2} />
              <IsoBlock
                x={BX + BLOCK_W / 2 - 38}
                y={q(lowY + 12)}
                w={76}
                h={44}
                dx={7}
                dy={-5}
                frontFill={`url(#${id}-steel)`}
                topFill={TPAL.steelLight}
                sideFill={TPAL.steelDark}
                stroke={solved ? TPAL.ok : testLift && !canLift ? TPAL.warn : TPAL.steelStroke}
              />
              {[0, 1, 2, 3].map((k) => (
                <line
                  key={k}
                  x1={BX + BLOCK_W / 2 - 28}
                  x2={BX + BLOCK_W / 2 + 28}
                  y1={q(lowY + 20 + k * 5)}
                  y2={q(lowY + 20 + k * 5)}
                  stroke={TPAL.steelStroke}
                  strokeWidth={1}
                  strokeOpacity={0.4}
                />
              ))}
              <text x={BX + BLOCK_W / 2} y={q(lowY + 48)} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ink}>
                200 kg
              </text>
            </g>

            {/* Cuerda hacia dinamómetro de la derecha */}
            <line x1={BX + BLOCK_W} x2={342} y1={TOP + 11} y2={TOP + 11} stroke={canLift ? TPAL.ok : TPAL.warn} strokeWidth={2} />
            <ForceArrow
              x1={342}
              y1={TOP + 11}
              x2={342}
              y2={q(TOP + 24 + Math.min(108, f * 0.54))}
              color={canLift ? TPAL.ok : TPAL.warn}
              width={2.6}
            />

            {/* Dinamómetro visual frente al límite de 50 kg */}
            <rect x={360} y={56} width={96} height={176} rx={7} fill="#ffffff" stroke={TPAL.panelBorder} />
            <text x={408} y={73} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
              DINAMÓMETRO
            </text>
            <rect x={392} y={82} width={32} height={106} rx={4} fill="#f1f5f9" stroke={TPAL.panelBorder} />
            <rect
              x={394}
              y={q(186 - gaugeRatio * 102)}
              width={28}
              height={q(gaugeRatio * 102)}
              rx={3}
              fill={canLift ? `url(#${id}-ok-bar)` : `url(#${id}-warn-bar)`}
            />
            {/* Línea límite 50 kg (25% de 200) */}
            <line x1={382} x2={434} y1={q(186 - 0.25 * 102)} y2={q(186 - 0.25 * 102)} stroke={TPAL.ink} strokeWidth={1.6} strokeDasharray="3 2" />
            <text x={436} y={q(186 - 0.25 * 102 + 3)} fontSize={8.5} fontWeight={700} fill={TPAL.ink}>
              50
            </text>
            <Badge x={408} y={214} text={`F ${plainRelation(f, 1)} kg`} tone={canLift ? "ok" : "warn"} w={86} />

            {/* Resultado físico visible al probar el izado */}
            {testLift && (
              <Badge
                x={226}
                y={248}
                text={canLift ? "✓ Sube el motor" : "✗ Demasiado peso (> 50 kg)"}
                tone={canLift ? "ok" : "warn"}
                w={canLift ? 128 : 186}
              />
            )}

            {/* Barra de aparejo: quitar / añadir tramos de cuerda directamente */}
            <g>
              <g
                role="button"
                tabIndex={state.n > 1 ? 0 : -1}
                aria-label="Quitar un tramo de cuerda"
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
                <rect x={122} y={268} width={72} height={28} rx={7} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.4} />
                <text x={158} y={286} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.blueprint} pointerEvents="none">
                  − Tramo
                </text>
              </g>

              <g
                role="button"
                tabIndex={0}
                aria-label={`tramos: ${state.n}`}
                data-notebook-interactive="true"
                style={{ cursor: "ew-resize" }}
                onKeyDown={onTramosKey}
              >
                <rect x={202} y={268} width={76} height={28} rx={7} fill={canLift ? TPAL.okSoft : TPAL.blueprintSoft} stroke={canLift ? TPAL.ok : TPAL.blueprint} strokeWidth={1.4} />
                <text x={240} y={286} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                  {`${state.n} ${state.n === 1 ? "tramo" : "tramos"}`}
                </text>
              </g>

              <g
                role="button"
                tabIndex={state.n < 6 ? 0 : -1}
                aria-label="Añadir un tramo de cuerda"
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
                <rect x={286} y={268} width={72} height={28} rx={7} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.4} />
                <text x={322} y={286} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.blueprint} pointerEvents="none">
                  + Tramo
                </text>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L33Poleas() {
  const [state, setState] = useNotebookState("tec1-33", INITIAL, validate);
  const solved = state.checked && checkHoist(state.n).ok;

  const pages: NotebookPage[] = [
    {
      title: "Polea fija y polea móvil",
      beats: 2,
      tutor: {
        say: ["Una polea es una rueda con una ranura por la que pasa una cuerda."],
        doubts: [{ id: "fija", label: "¿Para qué sirve la fija si no ahorra fuerza?", message: "Cambia la dirección: tiras hacia abajo y aprovechas tu propio peso." }],
      },
    },
    {
      title: "Polipasto: la carga se reparte",
      beats: 2,
      tutor: {
        say: ["Con varias poleas, la carga cuelga de varios tramos de cuerda y cada uno lleva una parte."],
        doubts: [{ id: "cuerda", label: "¿Por qué recojo más cuerda?", message: "Para subir la carga 1 m, cada uno de los n tramos se acorta 1 m: recoges n metros." }],
      },
    },
    {
      title: "Monta el polipasto",
      done: solved,
      tutor: {
        say: ["Elige cuántos tramos de cuerda sostienen el motor."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "¿Entre cuántos tramos hay que repartir 200 kg para que cada uno lleve 50?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-33" title="Poleas y polipastos" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L33Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
