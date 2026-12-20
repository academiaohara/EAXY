"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { hsub } from "../svg-sub";
import { num } from "./movimiento";
import { Arrow } from "./fuerzas";
import { Ball, EnergyBar } from "./energia";

/** Física y Química 2.º ESO · 08 La energía · 3. Conservación de la energía. */

/** Bola de 2 kg que baja sin rozamiento desde 10 m: Em = 196 J. */
export const MASS = 2;
export const TOP = 10;
export const TARGET_EC = 147;

type State = { h: number; checked: boolean };
const INITIAL: State = { h: 10, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.h === "number" && Number.isInteger(s.h * 2) && s.h >= 0 && s.h <= TOP;
  return { h: ok ? (s.h as number) : 10, checked: s.checked === true };
};

/** Reparto de la energía mecánica a la altura h (sin rozamiento), en julios redondeados a décimas. */
export function split(h: number) {
  const total = Math.round(MASS * 9.8 * TOP * 10) / 10;
  const ep = Math.round(MASS * 9.8 * h * 10) / 10;
  return { ep, ec: Math.round((total - ep) * 10) / 10, total };
}

export function checkRamp(h: number) {
  const s = split(h);
  if (s.ec === TARGET_EC) return { ok: true, message: "Conseguido: a 2,5 m quedan Ep = 2 · 9,8 · 2,5 = 49 J, y Ec = 196 − 49 = 147 J." };
  return { ok: false, message: `A ${num(h)} m, Ep = ${num(s.ep)} J y Ec = 196 − ${num(s.ep)} = ${num(s.ec)} J; tiene que ser 147 J. ${s.ec < TARGET_EC ? "Baja más la bola." : "Súbela un poco."}` };
}

/** Rampa recta de 10 m de alto; la bola se coloca a la altura h. */
const rampX = (h: number) => 270 - 21 * h;
const rampY = (h: number) => 242 - 16 * h;

function Ramp({ h, color }: { h: number; color?: string }) {
  const bx = rampX(h) + 6;
  const by = rampY(h) - 10;
  return (
    <g>
      {/* Escala vertical de alturas a la izquierda */}
      <line x1={38} x2={38} y1={rampY(TOP)} y2={rampY(0)} stroke={C.muted} strokeWidth={1.3} />
      {[0, 5, 10].map((m) => (
        <g key={m}>
          <line x1={34} x2={42} y1={rampY(m)} y2={rampY(m)} stroke={C.ink} />
          <text x={30} y={rampY(m) + 4} textAnchor="end" fontSize={10.5} fill={C.muted}>
            {`${m} m`}
          </text>
        </g>
      ))}

      {/* Rampa */}
      <path d={`M${rampX(TOP)},${rampY(TOP)} L${rampX(0)},${rampY(0)} H${rampX(TOP)} z`} fill="#eef3f8" stroke={C.ink} strokeWidth={1.7} />
      <line x1={26} x2={292} y1={242} y2={242} stroke={C.ink} strokeWidth={1.8} />

      <path d="M66 104 V235 H238 Z" fill="#fff" stroke="#9eb8ca" strokeWidth={2} />
      <path d="M66 235 L116 142 V235 L166 180 V235 L211 214 V235" stroke="#a9c7d9" strokeWidth={5} fill="none" strokeLinejoin="round" />
      {Array.from({ length: 11 }, (_, i) => (
        <path key={i} d={`M${rampX(i)} ${rampY(i)} l-3 4`} stroke={C.ink} strokeWidth={1.4} />
      ))}
      {/* Línea horizontal de cota hacia la escala */}
      {h > 0 && <line x1={38} x2={bx} y1={rampY(h)} y2={rampY(h)} stroke={C.secant} strokeDasharray="4 3" strokeOpacity={0.75} />}

      {/* Pastilla fija de altura arriba-izquierda (cero solape con la bola) */}
      <rect x={46} y={14} width={96} height={26} rx={13} fill="#fffef7" stroke={C.secant} strokeWidth={1.4} />
      <text x={94} y={32} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.secant}>
        {`h = ${num(h)} m`}
      </text>

      <Ball x={bx} y={by} r={11} color={color ?? C.secant} />
      {h === 0 ? (
        <Arrow x1={bx + 14} y1={by} x2={bx + 34} y2={by} color={C.curve} width={2.2} />
      ) : (
        h < TOP && <Arrow x1={bx + 12} y1={by + 8} x2={bx + 32} y2={by + 23} color={C.curve} width={2.2} />
      )}
    </g>
  );
}

function Bars({ h, heat = 0, showHeatSlot = false, color }: { h: number; heat?: number; showHeatSlot?: boolean; color?: string }) {
  const s = split(h);
  const ecVal = Math.max(0, s.ec - heat - (showHeatSlot && heat === 0 ? 46 : 0));
  const threeCols = heat > 0 || showHeatSlot;
  return (
    <g>
      <line x1={308} x2={466} y1={86} y2={86} stroke={C.ink} strokeDasharray="4 3" strokeOpacity={0.45} />
      <text x={387} y={54} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
        {hsub("Total: E_m = 196 J")}
      </text>

      {threeCols ? (
        <>
          <EnergyBar x={328} y={242} value={s.ep} max={196} label="E_p" color={C.secant} height={156} width={34} />
          <EnergyBar x={386} y={242} value={ecVal} max={196} label="E_c" color={color ?? C.curve} height={156} width={34} />
          {heat > 0 ? (
            <EnergyBar x={444} y={242} value={heat} max={196} label="calor" color={C.derivative} height={156} width={34} />
          ) : (
            <g>
              <rect x={427} y={86} width={34} height={156} rx={4} fill="#fffef7" stroke={C.derivative} strokeDasharray="3 3" strokeOpacity={0.7} />
              <text x={444} y={170} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.derivative}>
                ?
              </text>
              <text x={444} y={260} textAnchor="middle" fontSize={12} fill={C.derivative}>
                46 J ?
              </text>
            </g>
          )}
        </>
      ) : (
        <>
          <EnergyBar x={346} y={242} value={s.ep} max={196} label="E_p" color={C.secant} height={156} width={44} />
          <EnergyBar x={422} y={242} value={ecVal} max={196} label="E_c" color={color ?? C.curve} height={156} width={44} />
        </>
      )}
    </g>
  );
}

export default function L37Conservacion() {
  const [state, setState] = useNotebookState("fq2-37", INITIAL, validate);
  const result = state.checked ? checkRamp(state.h) : null;

  const pages: NotebookPage[] = [
    {
      title: "La energía mecánica se conserva",
      beats: 3,
      tutor: {
        say: ["Sin rozamiento, lo que pierde la energía potencial lo gana la cinética: la suma no cambia."],
        doubts: [{ id: "masa", label: "¿Influye la masa?", message: "Cambia los julios de cada barra, pero no el reparto: a media altura, mitad y mitad." }],
      },
    },
    {
      title: "Cuando hay rozamiento",
      beats: 2,
      tutor: {
        say: ["Con rozamiento, parte de la energía mecánica se convierte en calor."],
        doubts: [{ id: "pendulo", label: "¿Por eso se para un péndulo?", message: "Sí: el rozamiento con el aire y con el eje convierte poco a poco su energía mecánica en calor." }],
      },
    },
    {
      title: "Busca el punto de la rampa",
      done: result?.ok === true,
      tutor: {
        say: ["La bola de 2 kg baja sin rozamiento desde 10 m. Colócala donde su energía cinética valga 147 J."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Si Ec = 147 J, a la Ep le quedan 196 − 147 = 49 J. ¿A qué altura tiene 49 J?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-37" title="Conservación de la energía" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const hBeat = [10, 5, 0][Math.min(beat, 2)];
          return (
            <>
              <PageHeading eyebrow="Explicar; Ep + Ec constante">La energía mecánica se conserva</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Arriba, una bola de 2 kg a 10 m está quieta: toda su energía es potencial, 196 J.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>A media altura, la mitad se ha convertido en cinética.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Abajo, toda es cinética.</p>
                    <Formula tex="E_m = E_p + E_c = 196\ \text{J}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Bola bajando una rampa y barras de energía">
                    <Ramp h={hBeat} />
                    <Bars h={hBeat} />
                    <text x={240} y={292} textAnchor="middle" fontSize={13} fill={C.muted}>
                      {hsub("Sin rozamiento: lo que baja E_p, sube E_c")}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; energía que se disipa">Cuando hay rozamiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con rozamiento, la misma bola llega abajo con solo 150 J de energía cinética.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los 46 J que faltan no han desaparecido: se han convertido en calor.</p>
                    <Note tone="green">La energía mecánica disminuye, pero la total se conserva: 150 + 46 = 196 J.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Bola abajo de la rampa con parte de la energía convertida en calor">
                    <Ramp h={0} />
                    <Bars h={0} heat={beat >= 1 ? 46 : 0} showHeatSlot />
                    <text x={240} y={292} textAnchor="middle" fontSize={13} fontWeight={600} fill={beat >= 1 ? C.derivative : C.muted}>
                      {beat >= 1 ? hsub("150 J de E_c + 46 J de calor = 196 J") : "¿Dónde han ido los 46 J que faltan?"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Busca el punto de la rampa</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una bola de 2 kg baja sin rozamiento desde 10 m de altura. ¿En qué punto de la rampa tiene 147 J de energía cinética?</p>
                <p className="nb-caption">Arrastra la bola por la rampa y observa cómo se reparte la energía. Cada pulsación de una flecha cambia la altura medio metro.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: altura de la rampa donde la energía cinética vale 147 julios">
                  <Ramp h={state.h} color={solved ? C.tangent : C.secant} />
                  <Bars h={state.h} color={solved ? C.tangent : C.curve} />
                  <DraggablePoint x={rampX(state.h) + 6} y={rampY(state.h) - 10} step={15}
                    color={solved ? C.tangent : C.secant} label={`Bola a ${num(state.h)} m de altura`}
                    onMove={(x, y) => {
                      // Proyecta el puntero sobre la pendiente y encaja cada medio metro.
                      const height = ((276 - x) * 21 + (232 - y) * 16) / (21 ** 2 + 16 ** 2);
                      const h = Math.max(0, Math.min(TOP, Math.round(height * 2) / 2));
                      setState(s => s.h === h ? s : { h, checked: false });
                    }} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
