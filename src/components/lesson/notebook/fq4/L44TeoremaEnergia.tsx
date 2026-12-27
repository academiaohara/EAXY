"use client";

import { useRef } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Car } from "../fq2/movimiento";
import { Control } from "./laboratorio";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { CocheVelocidadSketch } from "./tema10-sketches";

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
  if (f === 0) return { ok: false, message: "Sin empuje, el carrito sigue en reposo y no llega a la meta." };
  const v = finalSpeed(f);
  if (v === TARGET_V)
    return { ok: true, message: "Conseguido: W = 20 · 10 = 200 J = ΔEc = ½ · 4 · 10². Todo el trabajo se convierte en energía cinética." };
  return {
    ok: false,
    message: `Con ${f} N, W = ${f} · 10 = ${f * DIST} J y ½ · 4 · v² = ${f * DIST} → v ${plainRelation(v)} m/s. Tiene que llegar a 10 m/s.`,
  };
}

export default function L44TeoremaEnergia() {
  const [state, setState] = useNotebookState("fq4-44", INITIAL, validate);
  const result = state.checked ? checkPush(state.f) : null;
  const solved = result?.ok === true;

  const cart = useRef<SVGGElement>(null);
  function stop() {
    cart.current?.getAnimations?.().forEach((a) => a.cancel());
  }
  function launch() {
    stop();
    setState((s) => ({ ...s, checked: true }));
    if (state.f === 0 || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const duration = 1000 * Math.sqrt((2 * DIST * MASS) / state.f);
    cart.current?.animate?.([{ transform: "translateX(0px)" }, { transform: "translateX(300px)" }], {
      duration,
      easing: "cubic-bezier(0.333333,0,0.666667,0.333333)",
    });
  }
  const pages: NotebookPage[] = [
    {
      title: "Trabajo que cambia la velocidad",
      beats: 2,
      tutor: {
        say: ["El trabajo de la fuerza neta sobre un cuerpo es igual a la variación de su energía cinética."],
        doubts: [
          {
            id: "negativo",
            label: "¿Y si el trabajo es negativo?",
            message: "La energía cinética baja: el cuerpo frena. Es lo que hace el rozamiento.",
          },
        ],
      },
    },
    {
      title: "Frenar sin cronómetro",
      beats: 2,
      tutor: {
        say: ["El teorema permite calcular distancias de frenado sin conocer el tiempo."],
        doubts: [
          {
            id: "doble",
            label: "¿Y si va al doble de rápido?",
            message: "Tiene cuatro veces más energía cinética: necesita cuatro veces más distancia para frenar.",
          },
        ],
      },
    },
    {
      title: "Empuja el carrito",
      done: solved,
      tutor: {
        say: ["Un carrito de 4 kg está parado. Lo empujas a lo largo de 10 m sin rozamiento. Ajusta la fuerza para que acabe a 10 m/s."],
        doubts: [
          { id: "pista", label: "Dame una pista", message: "Energía cinética final: ½ · 4 · 10². Ese es el trabajo que tienes que hacer en 10 m." },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="fq4-44"
      title="Teorema del trabajo y la energía"
      level="Física y Química; 4.º ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; W = ΔEc">Trabajo que cambia la velocidad</PageHeading>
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
                    <g pointerEvents="none">
                      <rect x={22} y={22} width={436} height={272} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <CocheVelocidadSketch x={78} y={76} w={54} opacity={0.85} />
                      <rect x={126} y={44} width={284} height={26} rx={13} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                      <text x={268} y={61} textAnchor="middle" fontSize={12} fontWeight={600} fill={beat >= 1 ? C.tangent : C.curve}>
                        {beat >= 1 ? "W > 0 → aumenta la energía cinética" : "La fuerza actúa en el sentido del avance"}
                      </text>
                      <rect x={36} y={190} width={408} height={20} rx={6} fill="#e8dfd0" stroke="#d9d0be" strokeWidth={1} />
                      <line x1={42} x2={438} y1={200} y2={200} stroke="#fffef7" strokeWidth={1.8} strokeDasharray="8 6" />
                      <Car x={beat >= 1 ? 400 : 160} y={200} color={C.curve} />
                      <Arrow x1={beat >= 1 ? 266 : 26} y1={162} x2={beat >= 1 ? 346 : 106} y2={162} color={C.tangent} label="F" />
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; distancia de frenado">Frenar sin cronómetro</PageHeading>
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
                    <g pointerEvents="none">
                      <rect x={22} y={22} width={436} height={272} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <rect
                        x={118}
                        y={44}
                        width={244}
                        height={26}
                        rx={13}
                        fill="#fffef7"
                        stroke={C.derivative}
                        strokeOpacity={0.5}
                        strokeWidth={1.1}
                      />
                      <text x={240} y={61} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.derivative}>
                        W = −Fr · d = 0 − Ec₀
                      </text>
                      <rect x={36} y={190} width={408} height={20} rx={6} fill="#e8dfd0" stroke="#d9d0be" strokeWidth={1} />
                      <line x1={42} x2={438} y1={200} y2={200} stroke="#fffef7" strokeWidth={1.8} strokeDasharray="8 6" />
                      {beat >= 1 && <rect x={100} y={214} width={300} height={8} rx={4} fill={`${C.derivative}48`} />}
                      <Car x={beat >= 1 ? 400 : 100} y={200} color={C.derivative} />
                      {beat >= 1 && <Arrow x1={390} y1={160} x2={320} y2={160} color={C.derivative} label="Fr" />}
                      {beat >= 1 && (
                        <>
                          <rect x={216} y={230} width={68} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                          <text x={250} y={245} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                            40 m
                          </text>
                        </>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Empuja el carrito</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Un carrito de 4 kg está parado. Lo empujas con una fuerza constante a lo largo de 10 m, sin rozamiento. ¿Qué fuerza hace que termine
                  a 10 m/s?
                </p>
                <p className="nb-caption">
                  Acopla propulsores de 5 o 10 N y pulsa Comprobar para lanzar el carrito. Puedes reducir el empuje y repetir el recorrido.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={launch} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: fuerza para llegar a 10 metros por segundo">
                  <g pointerEvents="none">
                    <rect x={22} y={12} width={436} height={224} rx={15} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} />
                    <rect x={92} y={22} width={296} height={24} rx={12} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.1} />
                    <text x={240} y={38} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={solved ? C.tangent : C.ink}>
                      m = 4 kg · tramo = 10 m · meta: 10 m/s
                    </text>
                    <rect x={36} y={182} width={408} height={18} rx={5} fill="#e8dfd0" stroke="#d9d0be" strokeWidth={1} />
                    <line x1={42} x2={438} y1={190} y2={190} stroke={C.ink} strokeWidth={1.8} />
                    <line x1={100} x2={100} y1={182} y2={198} stroke={C.muted} strokeWidth={1.5} />
                    <line x1={400} x2={400} y1={182} y2={198} stroke={C.muted} strokeWidth={1.5} />
                    <rect x={222} y={204} width={56} height={20} rx={10} fill="#fffef7" stroke="#d9d0be" strokeWidth={1} />
                    <text x={250} y={218} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
                      10 m
                    </text>
                    <text x="240" y="75" fill={C.ink} fontSize="16" textAnchor="middle">
                      F = {state.f} N · W = {state.f * DIST} J
                    </text>
                    <path d="M400 190V96h31v22h-31" fill="white" stroke={C.ink} strokeWidth="2" />
                    <path d="M401 97h10v10h-10zm20 0h9v10h-9zm-10 10h10v10h-10z" fill={C.ink} />
                    <text x="100" y="216" textAnchor="middle" fill={C.muted} fontSize="14">
                      Salida
                    </text>
                    <text x="400" y="216" textAnchor="middle" fill={C.muted} fontSize="14">
                      Meta
                    </text>
                    <g ref={cart} style={{ transform: state.checked && state.f > 0 ? "translateX(300px)" : "translateX(0px)" }}>
                      <rect x="69" y="150" width="62" height="27" rx="6" fill={solved ? "#7ed1ba" : "#89c9e6"} stroke={C.ink} strokeWidth="2" />
                      <rect x="63" y="171" width="74" height="9" rx="4" fill="#355b79" />
                      {[77, 123].map((x) => (
                        <circle key={x} cx={x} cy="182" r="7" stroke={C.ink} strokeWidth="4" fill="white" />
                      ))}
                      {Array.from({ length: 8 }, (_, i) => (
                        <rect key={i} x={73 + i * 7} y="155" width="5" height="12" rx="1" fill={i * 5 < state.f ? "#1b516a" : "white"} />
                      ))}
                    </g>
                    {state.checked ? (
                      <text x="240" y="111" textAnchor="middle" fontSize="16" fill={solved ? C.tangent : C.ink}>
                        {state.f ? `Velocidad final ${plainRelation(finalSpeed(state.f))} m/s` : "En reposo"}
                      </text>
                    ) : (
                      <Arrow x1={100} y1={133} x2={100 + state.f * 4} y2={133} color={C.point} />
                    )}
                  </g>
                  {[-5, 5, 10].map((delta, i) => (
                    <Control
                      key={delta}
                      label={delta < 0 ? "Retirar 5 N" : `Acoplar ${delta} N`}
                      disabled={state.f + delta < 0 || state.f + delta > 40}
                      act={() => {
                        stop();
                        setState({ f: state.f + delta, checked: false });
                      }}
                    >
                      <g transform={`translate(${96 + i * 144} 275)`}>
                        <rect
                          x="-65"
                          y="-25"
                          width="130"
                          height="50"
                          rx="12"
                          stroke={delta < 0 ? C.derivative : C.curve}
                          fill={delta < 0 ? "#ffeede" : "#e6f4fb"}
                        />
                        <path d="M-50 -9L-38 -5H-22V5H-38L-50 9Z" fill="#8bbbd3" stroke={C.ink} strokeWidth="2" />
                        <text x="18" y="6" textAnchor="middle" fontSize="17" fill={C.ink}>
                          {delta < 0 ? "− 5 N" : `+ ${delta} N`}
                        </text>
                      </g>
                    </Control>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
