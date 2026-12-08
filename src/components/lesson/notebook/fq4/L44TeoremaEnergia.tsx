"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Car, Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";

/** Física y Química 4.º ESO · 10 Trabajo, energía y potencia · 3. Teorema del trabajo y la energía. */

/** Reto: un carrito de 4 kg parte del reposo; se empuja a lo largo de 10 m sin rozamiento. ¿Qué fuerza lo deja a 10 m/s? W = ΔEc = 200 J → F = 20 N. */
export const MASS = 4;
export const DIST = 10;
export const TARGET_V = 10;

type State = { f: number; checked: boolean };
const INITIAL: State = { f: 5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.f === "number" && Number.isInteger(s.f / 5) && s.f >= 0 && s.f <= 40;
  return { f: ok ? (s.f as number) : 5, checked: s.checked === true };
};

/** Velocidad final (m/s) partiendo del reposo: ½ m v² = F d. */
export const finalSpeed = (f: number) => Math.round(Math.sqrt((2 * f * DIST) / MASS) * 1000) / 1000;

export function checkPush(f: number) {
  const v = finalSpeed(f);
  if (v === TARGET_V) return { ok: true, message: "Conseguido: W = 20 · 10 = 200 J = ΔEc = ½ · 4 · 10². Todo el trabajo se convierte en energía cinética." };
  return { ok: false, message: `Con ${f} N, W = ${f} · 10 = ${f * DIST} J y ½ · 4 · v² = ${f * DIST} → v ${plainRelation(v)} m/s. Tiene que llegar a 10 m/s.` };
}

export default function L44TeoremaEnergia() {
  const [state, setState] = useNotebookState("fq4-44", INITIAL, validate);
  const result = state.checked ? checkPush(state.f) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Trabajo que cambia la velocidad",
      beats: 2,
      tutor: {
        say: ["El trabajo de la fuerza neta sobre un cuerpo es igual a la variación de su energía cinética."],
        doubts: [{ id: "negativo", label: "¿Y si el trabajo es negativo?", message: "La energía cinética baja: el cuerpo frena. Es lo que hace el rozamiento." }],
      },
    },
    {
      title: "Frenar sin cronómetro",
      beats: 2,
      tutor: {
        say: ["El teorema permite calcular distancias de frenado sin conocer el tiempo."],
        doubts: [{ id: "doble", label: "¿Y si va al doble de rápido?", message: "Tiene cuatro veces más energía cinética: necesita cuatro veces más distancia para frenar." }],
      },
    },
    {
      title: "Empuja el carrito",
      done: solved,
      tutor: {
        say: ["Un carrito de 4 kg está parado. Lo empujas a lo largo de 10 m sin rozamiento. Ajusta la fuerza para que acabe a 10 m/s."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Energía cinética final: ½ · 4 · 10². Ese es el trabajo que tienes que hacer en 10 m." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-44" title="Teorema del trabajo y la energía" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · W = ΔEc">Trabajo que cambia la velocidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="W_{neto} = \Delta E_c = \tfrac12 m v^2 - \tfrac12 m v_0^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Trabajo positivo: el cuerpo acelera. Trabajo negativo: frena.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fuerza que acelera un coche">
                    <line x1={40} x2={440} y1={200} y2={200} stroke={C.ink} />
                    <Car x={beat >= 1 ? 400 : 160} y={200} color={C.curve} />
                    <Arrow x1={beat >= 1 ? 266 : 26} y1={188} x2={beat >= 1 ? 346 : 106} y2={188} color={C.tangent} label="F" />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · distancia de frenado">Frenar sin cronómetro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un coche de 1000 kg a 20 m/s frena con 5000 N de rozamiento: Ec₀ = 200 000 J.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>−5000 · d = 0 − 200 000 → d = 40 m.</p>
                    <Note tone="blue">Sin calcular la aceleración ni el tiempo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Coche que frena en 40 metros">
                    <line x1={40} x2={440} y1={200} y2={200} stroke={C.ink} />
                    <Car x={beat >= 1 ? 400 : 100} y={200} color={C.derivative} />
                    {beat >= 1 && <Arrow x1={390} y1={160} x2={320} y2={160} color={C.derivative} label="Fr" />}
                    {beat >= 1 && (
                      <text x={250} y={230} textAnchor="middle" fontSize={13} fill={C.muted}>
                        40 m
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Empuja el carrito</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un carrito de 4 kg está parado. Lo empujas con una fuerza constante a lo largo de 10 m, sin rozamiento. ¿Qué fuerza hace que termine a 10 m/s?</p>
                <p className="nb-caption">Arrastra el punto de la escala de la fuerza.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: fuerza para llegar a 10 metros por segundo">
                  <line x1={40} x2={440} y1={190} y2={190} stroke={C.ink} />
                  <line x1={100} x2={100} y1={182} y2={198} stroke={C.muted} />
                  <line x1={400} x2={400} y1={182} y2={198} stroke={C.muted} />
                  <text x={250} y={215} textAnchor="middle" fontSize={12} fill={C.muted}>
                    10 m
                  </text>
                  <Car x={150} y={190} color={solved ? C.tangent : C.curve} />
                  {state.f > 0 && <Arrow x1={96 - state.f * 2} y1={180} x2={96} y2={180} color={C.point} label="F" />}
                  <Scale x0={110} y={270} width={240} min={0} max={40} step={5} value={state.f} label="F" unit="N" color={C.point} onChange={(f) => setState((s) => (s.f === f ? s : { f, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
