"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Ball } from "../fq2/energia";

/** Física y Química 4.º ESO · 07 Cinemática · 3. Caída libre y tiro vertical. */

/** Reto (g = 10 m/s²): lanzar una pelota hacia arriba para que suba justo hasta un balcón a 20 m → v₀ = 20 m/s. */
export const G = 10;
export const BALCONY = 20;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: 10, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger(s.v / 5) && s.v >= 0 && s.v <= 30;
  return { v: ok ? (s.v as number) : 10, checked: s.checked === true };
};

/** Altura máxima (m) y tiempo de subida (s) de un tiro vertical desde el suelo. */
export const maxHeight = (v0: number) => (v0 * v0) / (2 * G);
export const riseTime = (v0: number) => v0 / G;

export function checkThrow(v: number) {
  const h = maxHeight(v);
  if (h === BALCONY) return { ok: true, message: "Conseguido: arriba v = 0, así que 0 = v₀² − 2 · 10 · 20 → v₀ = 20 m/s. Tarda 2 s en subir." };
  if (h < BALCONY) return { ok: false, message: `A ${v} m/s sube ${num(h)} m: se queda corta.` };
  return { ok: false, message: `A ${v} m/s sube ${num(h)} m: pasa de largo el balcón y llega a él todavía subiendo.` };
}

/** Escena: suelo en y = 280, 1 m = 5 px. */
const Y = (h: number) => 280 - h * 5;

export default function L30CaidaLibre() {
  const [state, setState] = useNotebookState("fq4-30", INITIAL, validate);
  const result = state.checked ? checkThrow(state.v) : null;
  const solved = result?.ok === true;
  const h = maxHeight(state.v);

  const pages: NotebookPage[] = [
    {
      title: "Caída libre",
      beats: 2,
      tutor: {
        say: ["Sin rozamiento del aire, todos los cuerpos caen con la misma aceleración: g ≈ 9,8 m/s², que aquí redondeamos a 10."],
        doubts: [{ id: "pluma", label: "¿Y una pluma?", message: "El aire la frena mucho y el modelo no sirve. En el vacío, una pluma y un martillo caen a la vez." }],
      },
    },
    {
      title: "Tiro vertical",
      beats: 2,
      tutor: {
        say: ["Si se lanza hacia arriba, sube frenando, se para un instante y cae."],
        doubts: [{ id: "arriba", label: "¿La aceleración es cero arriba?", message: "No: la velocidad es cero, pero la aceleración sigue siendo g hacia abajo. Por eso vuelve a caer." }],
      },
    },
    {
      title: "Lanza la pelota al balcón",
      done: solved,
      tutor: {
        say: ["Lanza una pelota desde el suelo para que suba justo hasta el balcón, a 20 m, y llegue allí parada."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "En el punto más alto v = 0. Usa v² = v₀² − 2 g h con h = 20 m." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-30" title="Caída libre y tiro vertical" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · MRUA con a = g">Caída libre</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="v = g\,t \qquad h = \tfrac12 g t^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Desde 45 m: 45 = 5 t² → t = 3 s, y llega a 10 · 3 = 30 m/s.</p>
                    <Note tone="blue">Cada segundo cae más que el anterior: 5, 15, 25 m…</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Posiciones de una piedra que cae, segundo a segundo">
                    <line x1={160} x2={320} y1={280} y2={280} stroke={C.ink} />
                    {[0, 1, 2, 3].map((k) => (
                      <g key={k} opacity={beat >= 1 || k === 0 ? 1 : 0.15}>
                        <Ball x={240} y={Y(45 - 5 * k * k)} r={10} />
                        <text x={262} y={Y(45 - 5 * k * k) + 4} fontSize={12} fill={C.muted}>
                          {`${k} s`}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · subir frenando">Tiro vertical</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="v = v_0 - g\,t \qquad h = v_0 t - \tfrac12 g t^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Lanzada a 30 m/s: tarda 30 / 10 = 3 s en subir y llega a 30 · 3 − 5 · 9 = 45 m.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pelota lanzada hacia arriba">
                    <line x1={160} x2={320} y1={280} y2={280} stroke={C.ink} />
                    <line x1={240} x2={240} y1={280} y2={beat >= 1 ? Y(45) : Y(25)} stroke={C.muted} strokeDasharray="4 4" />
                    <Ball x={240} y={beat >= 1 ? Y(45) : Y(25)} r={10} color={C.derivative} />
                    {beat >= 1 && (
                      <text x={262} y={Y(45) + 4} fontSize={13} fill={C.derivative}>
                        v = 0
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Lanza la pelota al balcón</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Desde el suelo lanzas una pelota hacia arriba. El balcón está a 20 m. ¿Con qué velocidad hay que lanzarla para que llegue justo allí, parada? (g = 10 m/s²)</p>
                <p className="nb-caption">Arrastra el punto de la escala de velocidad: se dibuja hasta dónde sube.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: velocidad de lanzamiento para llegar a un balcón a 20 metros">
                  <rect x={300} y={Y(45)} width={90} height={Y(0) - Y(45)} fill="#f3ead6" stroke={C.ink} />
                  <rect x={268} y={Y(BALCONY) - 2} width={32} height={6} fill={C.ink} />
                  <path d={`M268,${Y(BALCONY) - 2} v-24 M276,${Y(BALCONY) - 2} v-24 M284,${Y(BALCONY) - 2} v-24 M292,${Y(BALCONY) - 2} v-24 M268,${Y(BALCONY) - 26} h32`} stroke={C.ink} />
                  <line x1={150} x2={400} y1={280} y2={280} stroke={C.ink} strokeWidth={2} />
                  <line x1={240} x2={240} y1={280} y2={Y(h)} stroke={C.muted} strokeDasharray="4 4" />
                  <Ball x={240} y={Y(h) - 10} r={10} color={solved ? C.tangent : C.derivative} />
                  <Scale x0={60} y={22} width={180} min={0} max={30} step={5} value={state.v} label="v₀" unit="m/s" color={C.derivative} onChange={(v) => setState((s) => (s.v === v ? s : { v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
