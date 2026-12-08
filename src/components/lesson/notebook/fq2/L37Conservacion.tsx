"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "./movimiento";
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
const rampX = (h: number) => 290 - 25 * h;
const rampY = (h: number) => 250 - 18 * h;

function Ramp({ h, color }: { h: number; color?: string }) {
  return (
    <g>
      <path d={`M${rampX(TOP)},${rampY(TOP)} L${rampX(0)},${rampY(0)} H40 z`} fill={`${C.muted}18`} stroke={C.ink} strokeWidth={1.6} />
      <line x1={20} x2={310} y1={250} y2={250} stroke={C.ink} />
      <Ball x={rampX(h) + 7} y={rampY(h) - 10} color={color ?? C.secant} />
    </g>
  );
}

function Bars({ h, heat = 0, color }: { h: number; heat?: number; color?: string }) {
  const s = split(h);
  return (
    <g>
      <EnergyBar x={345} y={250} value={s.ep} max={196} label="Ep" color={C.secant} width={32} />
      <EnergyBar x={395} y={250} value={s.ec - heat} max={196} label="Ec" color={color ?? C.curve} width={32} />
      {heat > 0 && <EnergyBar x={445} y={250} value={heat} max={196} label="calor" color={C.derivative} width={32} />}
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
    <Notebook lessonId="fq2-37" title="Conservación de la energía" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · Ep + Ec constante">La energía mecánica se conserva</PageHeading>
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
                    <Ramp h={[10, 5, 0][Math.min(beat, 2)]} />
                    <Bars h={[10, 5, 0][Math.min(beat, 2)]} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · energía que se disipa">Cuando hay rozamiento</PageHeading>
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
                    <Bars h={0} heat={beat >= 1 ? 46 : 0} />
                    {beat === 0 && (
                      <text x={445} y={150} textAnchor="middle" fontSize={22} fill={C.derivative}>
                        ?
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Busca el punto de la rampa</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una bola de 2 kg baja sin rozamiento desde 10 m de altura. ¿En qué punto de la rampa tiene 147 J de energía cinética?</p>
                <p className="nb-caption">Arrastra el punto de la escala de altura: la bola se coloca en la rampa y las barras muestran su energía.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: altura de la rampa donde la energía cinética vale 147 julios">
                  <Ramp h={state.h} color={solved ? C.tangent : C.secant} />
                  <Bars h={state.h} color={solved ? C.tangent : C.curve} />
                  <Scale x0={90} y={300} width={240} min={0} max={10} step={0.5} value={state.h} label="h" unit="m" color={C.secant} onChange={(h) => setState((s) => (s.h === h ? s : { h, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
