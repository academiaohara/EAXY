"use client";

import type { ReactNode } from "react";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { decimalNumber } from "../format";

/** Física y Química 2.º ESO · 03 Sustancias puras y mezclas · 3. Solubilidad y saturación. */

/** Solubilidad aproximada del nitrato de potasio: gramos por 100 g de agua según la temperatura. */
export const solubility = (T: number) => 13 + 0.6 * T + 0.017 * T * T;
export const SALT = 50;
const X = (T: number) => 70 + T * 4.2;
const Y = (g: number) => 270 - g * 1.4;

type State = { temp: number; checked: boolean };
const INITIAL: State = { temp: 10, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const t = typeof s.temp === "number" && Number.isFinite(s.temp) ? Math.max(0, Math.min(80, Math.round(s.temp / 5) * 5)) : 10;
  return { temp: t, checked: s.checked === true };
};

/** Temperatura mínima, de 5 en 5 °C, a la que se disuelven los 50 g. */
export const MIN_TEMP = (() => {
  let T = 0;
  while (solubility(T) < SALT) T += 5;
  return T;
})();

export function checkHeat(T: number) {
  const s = solubility(T);
  if (T === MIN_TEMP) return { ok: true, message: `Conseguido: a ${T} °C caben unos ${decimalNumber(s, 0).plain} g, y ya se disuelven los 50 g. Más frío, sobraría sal.` };
  if (s < SALT) return { ok: false, message: `A ${T} °C solo se disuelven unos ${decimalNumber(s, 0).plain} g: quedan ${decimalNumber(SALT - s, 0).plain} g en el fondo.` };
  return { ok: false, message: `A ${T} °C se disuelve todo, pero has calentado de más: con menos temperatura también bastaría.` };
}

function Axes({ children }: { children?: ReactNode }) {
  return (
    <>
      <line x1={X(0)} x2={X(80) + 10} y1={Y(0)} y2={Y(0)} stroke={C.ink} strokeWidth={1.6} />
      <line x1={X(0)} x2={X(0)} y1={Y(0)} y2={Y(150)} stroke={C.ink} strokeWidth={1.6} />
      {[20, 40, 60, 80].map((T) => (
        <text key={T} x={X(T)} y={Y(0) + 18} textAnchor="middle" fontSize={11} fill={C.muted}>
          {T}
        </text>
      ))}
      {[50, 100, 150].map((g) => (
        <text key={g} x={X(0) - 8} y={Y(g) + 4} textAnchor="end" fontSize={11} fill={C.muted}>
          {g}
        </text>
      ))}
      <text x={X(80)} y={Y(0) + 34} textAnchor="end" fontSize={12} fill={C.muted}>
        temperatura (°C)
      </text>
      <text x={X(0) + 6} y={Y(150) - 4} fontSize={12} fill={C.muted}>
        g en 100 g de agua
      </text>
      <polyline
        points={Array.from({ length: 41 }, (_, i) => `${X(i * 2)},${Y(solubility(i * 2))}`).join(" ")}
        fill="none"
        stroke={C.secant}
        strokeWidth={2.6}
      />
      {children}
    </>
  );
}

export default function L13Solubilidad() {
  const [state, setState] = useNotebookState("fq2-13", INITIAL, validate);
  const result = state.checked ? checkHeat(state.temp) : null;

  const pages: NotebookPage[] = [
    {
      title: "Insaturada, saturada o sobresaturada",
      beats: 3,
      tutor: {
        say: ["En una cantidad de agua no se disuelve todo el soluto que queramos: hay un máximo."],
        doubts: [{ id: "precipita", label: "¿Qué es precipitar?", message: "Que el soluto que sobra se separa como sólido y cae al fondo." }],
      },
    },
    {
      title: "La curva de solubilidad",
      beats: 2,
      tutor: {
        say: ["La solubilidad es la máxima cantidad de soluto que se disuelve en 100 g de agua a una temperatura."],
        doubts: [{ id: "gases", label: "¿Con los gases también sube?", message: "Al revés: los gases se disuelven peor en agua caliente. Por eso un refresco caliente pierde el gas." }],
      },
    },
    {
      title: "Con otra cantidad de agua",
      beats: 2,
      tutor: {
        say: ["Con el doble de agua se disuelve el doble de soluto."],
        doubts: [{ id: "remover", label: "¿Remover aumenta la solubilidad?", message: "No: remover hace que se disuelva antes, pero el máximo es el mismo." }],
      },
    },
    {
      title: "Calienta lo justo",
      done: result?.ok === true,
      tutor: {
        say: ["Hay 50 g de nitrato de potasio en 100 g de agua. Calienta lo justo para que se disuelva todo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Busca en la curva la temperatura a la que la solubilidad llega a 50 g." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-13" title="Solubilidad y saturación" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const vaso = (x: number, extra: number, label: string, k: number) => (
            <g opacity={beat >= k ? 1 : 0.2}>
              <rect x={x} y={130} width={110} height={120} fill={`${C.curve}33`} />
              <path d={`M${x},90 V250 H${x + 110} V90`} fill="none" stroke={C.ink} strokeWidth={2} />
              {Array.from({ length: 14 }, (_, i) => (
                <rect key={i} x={x + 8 + ((i * 31) % 94)} y={244 - ((i * 47) % 104)} width={4} height={4} fill={C.secant} />
              ))}
              {extra > 0 && <path d={`M${x + 20},248 q35,-${extra} 70,0 z`} fill={C.secant} />}
              <text x={x + 55} y={278} textAnchor="middle" fontSize={13} fill={C.ink}>
                {label}
              </text>
            </g>
          );
          return (
            <>
              <PageHeading eyebrow="Explicar · cuánto cabe">Insaturada, saturada o sobresaturada</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Insaturada:</strong> tiene menos soluto del máximo; admite más.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Saturada:</strong> tiene justo el máximo. Lo que se añada se queda en el fondo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Sobresaturada:</strong> tiene más del máximo, por ejemplo al enfriar una saturada con cuidado. Es inestable y el exceso acaba precipitando.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres vasos: insaturada, saturada y con sal en el fondo">
                    {vaso(20, 0, "insaturada", 0)}
                    {vaso(185, 0, "saturada", 1)}
                    {vaso(350, 16, "precipita", 2)}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · solubilidad y temperatura">La curva de solubilidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La curva dice cuántos gramos se disuelven como máximo en 100 g de agua a cada temperatura.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para casi todos los sólidos, la solubilidad <strong>sube al calentar</strong>. A 60 °C se disuelven unos 110 g de nitrato de potasio.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curva de solubilidad del nitrato de potasio">
                    <Axes>
                      {beat >= 1 && (
                        <>
                          <line x1={X(60)} x2={X(60)} y1={Y(0)} y2={Y(solubility(60))} stroke={C.derivative} strokeDasharray="5 4" />
                          <line x1={X(0)} x2={X(60)} y1={Y(solubility(60))} y2={Y(solubility(60))} stroke={C.derivative} strokeDasharray="5 4" />
                          <circle cx={X(60)} cy={Y(solubility(60))} r={6} fill={C.derivative} />
                        </>
                      )}
                    </Axes>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · proporcional al agua">Con otra cantidad de agua</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>A 20 °C se disuelven 32 g de una sal en 100 g de agua. En 250 g de agua, 2,5 veces más:</p>
                    <Formula tex="32 \cdot \dfrac{250}{100} = 80\ \text{g}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si en 100 g de agua echamos 50 g, se disuelven 32 g y quedan 18 g en el fondo.</p>
                    <Note tone="blue">La solubilidad siempre se refiere a 100 g de agua.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de agua y sal disuelta">
                    {[
                      { y: 90, w: 100, s: 32, t: "100 g de agua: 32 g", k: 0 },
                      { y: 180, w: 250, s: 80, t: "250 g de agua: 80 g", k: 0 },
                    ].map((r) => (
                      <g key={r.y}>
                        <rect x={60} y={r.y} width={r.w * 1.4} height={40} fill={`${C.curve}33`} stroke={C.curve} />
                        <rect x={60} y={r.y} width={r.s * 1.4} height={40} fill={`${C.secant}88`} />
                        <text x={60} y={r.y - 8} fontSize={13} fill={C.ink}>
                          {r.t}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const s = solubility(state.temp);
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Calienta lo justo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En 100 g de agua hay 50 g de nitrato de potasio. ¿A qué temperatura mínima se disuelve todo?</p>
                <p className="nb-caption">Arrastra el punto morado a lo largo de la curva: la temperatura cambia de 5 en 5 °C.</p>
                <Formula tex={`T = ${state.temp}\\ ^{\\circ}\\text{C} \\qquad \\text{caben} \\approx ${decimalNumber(s, 0).tex}\\ \\text{g}`} />
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((v) => ({ ...v, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: elegir la temperatura en la curva de solubilidad">
                  <Axes>
                    <line x1={X(0)} x2={X(80)} y1={Y(SALT)} y2={Y(SALT)} stroke={C.curve} strokeDasharray="6 4" />
                    <text x={X(80)} y={Y(SALT) - 6} textAnchor="end" fontSize={12} fill={C.curve}>
                      50 g
                    </text>
                    <line x1={X(state.temp)} x2={X(state.temp)} y1={Y(0)} y2={Y(s)} stroke={solved ? C.tangent : C.point} strokeDasharray="4 3" />
                    <DraggablePoint
                      x={X(state.temp)}
                      y={Y(s)}
                      label={`Temperatura ${state.temp} grados`}
                      color={solved ? C.tangent : C.point}
                      step={21}
                      onMove={(mx) => {
                        const T = Math.max(0, Math.min(80, Math.round((mx - 70) / 4.2 / 5) * 5));
                        setState((v) => (v.temp === T ? v : { temp: T, checked: false }));
                      }}
                    />
                  </Axes>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
