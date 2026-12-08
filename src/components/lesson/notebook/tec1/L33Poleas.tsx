"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";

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
const TOP = 40;
const BLOCK_W = 150;
const BX = 170;

export default function L33Poleas() {
  const [state, setState] = useNotebookState("tec1-33", INITIAL, validate);
  const result = state.checked ? checkHoist(state.n) : null;
  const solved = result?.ok === true;
  const f = pull(state.n);
  const lowY = 190;
  const xs = Array.from({ length: state.n }, (_, k) => BX + 20 + (k * (BLOCK_W - 40)) / Math.max(1, state.n - 1));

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
    <Notebook lessonId="tec1-33" title="Poleas y polipastos" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · cambiar la dirección o reducir la fuerza">Polea fija y polea móvil</PageHeading>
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
                    <line x1={40} x2={440} y1={30} y2={30} stroke={C.ink} strokeWidth={4} />
                    <line x1={130} x2={130} y1={30} y2={60} stroke={C.ink} />
                    <circle cx={130} cy={80} r={20} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2} />
                    <line x1={110} x2={110} y1={80} y2={210} stroke={C.ink} />
                    <line x1={150} x2={150} y1={80} y2={190} stroke={C.ink} />
                    <rect x={90} y={210} width={40} height={36} fill={`${C.muted}88`} stroke={C.ink} />
                    <Arrow x1={150} y1={190} x2={150} y2={240} color={C.derivative} />
                    <text x={130} y={280} textAnchor="middle" fontSize={12} fill={C.curve}>
                      fija: F = R
                    </text>
                    {beat >= 1 && (
                      <g>
                        <line x1={300} x2={300} y1={30} y2={170} stroke={C.ink} />
                        <circle cx={320} cy={170} r={20} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={2} />
                        <line x1={340} x2={340} y1={170} y2={80} stroke={C.ink} />
                        <rect x={302} y={196} width={36} height={34} fill={`${C.muted}88`} stroke={C.ink} />
                        <line x1={320} x2={320} y1={190} y2={196} stroke={C.ink} />
                        <Arrow x1={340} y1={100} x2={340} y2={50} color={C.derivative} />
                        <text x={320} y={280} textAnchor="middle" fontSize={12} fill={C.tangent}>
                          móvil: F = R ÷ 2
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · n tramos de cuerda">Polipasto: la carga se reparte</PageHeading>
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
                    <line x1={120} x2={360} y1={30} y2={30} stroke={C.ink} strokeWidth={4} />
                    <rect x={170} y={40} width={140} height={20} rx={8} fill={`${C.curve}33`} stroke={C.curve} />
                    <rect x={170} y={170} width={140} height={20} rx={8} fill={`${C.tangent}33`} stroke={C.tangent} />
                    {[190, 223, 257, 290].map((x) => (
                      <line key={x} x1={x} x2={x} y1={60} y2={170} stroke={C.ink} strokeWidth={1.5} />
                    ))}
                    <line x1={240} x2={240} y1={190} y2={200} stroke={C.ink} />
                    <rect x={210} y={200} width={60} height={50} fill={`${C.muted}88`} stroke={C.ink} />
                    <text x={240} y={230} textAnchor="middle" fontSize={12} fill={C.ink}>
                      R
                    </text>
                    <text x={330} y={120} fontSize={12} fill={C.ink}>
                      4 tramos
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={286} textAnchor="middle" fontSize={12} fill={C.derivative}>
                        sube 1 m → recoges 4 m
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Monta el polipasto</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Hay que subir 2 m un motor de 200 kg. Puedes tirar como mucho con 50 kg y quieres recoger la menor cuerda posible. Elige de cuántos tramos cuelga el motor.</p>
                <p className="nb-caption">Arrastra el punto de la escala.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: número de tramos de cuerda de un polipasto">
                  <line x1={BX - 30} x2={BX + BLOCK_W + 30} y1={TOP - 10} y2={TOP - 10} stroke={C.ink} strokeWidth={4} />
                  <rect x={BX} y={TOP} width={BLOCK_W} height={18} rx={8} fill={`${C.curve}33`} stroke={C.curve} />
                  <rect x={BX} y={lowY - 18} width={BLOCK_W} height={18} rx={8} fill={`${C.tangent}33`} stroke={C.tangent} />
                  {xs.map((x) => (
                    <line key={x} x1={x} x2={x} y1={TOP + 18} y2={lowY - 18} stroke={solved ? C.tangent : C.ink} strokeWidth={1.8} />
                  ))}
                  <line x1={BX + BLOCK_W} x2={BX + BLOCK_W + 40} y1={TOP + 9} y2={TOP + 9} stroke={C.ink} strokeWidth={1.8} />
                  <Arrow x1={BX + BLOCK_W + 40} y1={TOP + 9} x2={BX + BLOCK_W + 40} y2={TOP + 9 + Math.min(140, f * 0.7)} color={f > MAX_F ? C.derivative : C.tangent} />
                  <text x={BX + BLOCK_W + 50} y={TOP + 40} fontSize={12} fill={f > MAX_F ? C.derivative : C.tangent}>
                    {`F ${plainRelation(f, 1)} kg`}
                  </text>
                  <rect x={BX + BLOCK_W / 2 - 35} y={lowY} width={70} height={50} fill={`${C.muted}88`} stroke={C.ink} />
                  <text x={BX + BLOCK_W / 2} y={lowY + 30} textAnchor="middle" fontSize={12} fill={C.ink}>
                    200 kg
                  </text>
                  <text x={BX - 20} y={130} textAnchor="end" fontSize={12} fill={C.muted}>
                    {`cuerda: ${rope(state.n)} m`}
                  </text>
                  <Scale x0={170} y={290} width={200} min={1} max={6} step={1} value={state.n} label="tramos" unit="" color={C.point} onChange={(v) => setState((s) => (s.n === v ? s : { n: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
