"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { round6 } from "./gravedad";
import { Charge } from "./electrico";

/** Física 2.º Bachillerato · 2 Campo eléctrico · 1. Ley de Coulomb y campo de cargas puntuales. */

/** Reto: +4q en x = 0 y +q en x = 30 cm. Los campos se anulan entre ellas si 4 / x² = 1 / (30 − x)² → x = 20 cm. */
export const D = 30;
export const X_MIN = 2;
export const X_MAX = 28;
export const X_STEP = 2;

type State = { x: number; checked: boolean };
const INITIAL: State = { x: X_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.x === "number" && Number.isInteger(s.x / X_STEP) && s.x >= X_MIN && s.x <= X_MAX;
  return { x: ok ? (s.x as number) : X_MIN, checked: s.checked === true };
};

/** Módulo del campo de cada carga en x cm, en unidades de k·q / cm². */
export const fieldsAt = (x: number) => ({ big: round6(4 / (x * x)), small: round6(1 / ((D - x) * (D - x))) });

export function checkNullField(x: number) {
  const { big, small } = fieldsAt(x);
  if (big === small)
    return { ok: true, message: "Conseguido: a 20 cm de +4q, 4 / 20² = 1 / 10² = 0,01. La carga grande está el doble de lejos y tiene cuatro veces más carga: sus campos, opuestos, se anulan." };
  return { ok: false, message: `A ${x} cm el campo de ${big > small ? "+4q empuja más: acércate a +q" : "+q empuja más: acércate a +4q"}.` };
}

/** Recta del reto: 1 cm = 10 px, de x = 80 a x = 380. */
const X0 = 80;
const PX = 10;
const Y = 150;
const len = (e: number) => Math.min(110, e * 3000);

export default function L07Coulomb() {
  const [state, setState] = useNotebookState("fis2b-07", INITIAL, validate);
  const result = state.checked ? checkNullField(state.x) : null;
  const solved = result?.ok === true;
  const { big, small } = fieldsAt(state.x);
  const xp = X0 + state.x * PX;

  const pages: NotebookPage[] = [
    {
      title: "Ley de Coulomb",
      beats: 3,
      tutor: {
        say: ["Las cargas del mismo signo se repelen y las de signo contrario se atraen, con una fuerza que baja con el cuadrado de la distancia."],
        doubts: [{ id: "gravedad", label: "¿En qué se parece a la gravedad?", message: "Las dos bajan con 1 / r². Pero la eléctrica puede atraer o repeler, y es muchísimo más intensa: entre un protón y un electrón es unas 10³⁹ veces la gravitatoria." }],
      },
    },
    {
      title: "Campo eléctrico",
      beats: 3,
      tutor: {
        say: ["El campo es la fuerza sobre cada culombio de carga positiva que pusieras en el punto."],
        doubts: [{ id: "negativa", label: "¿Y si la carga de prueba es negativa?", message: "La fuerza es q·E: con q negativa apunta en contra del campo. Por eso un electrón se mueve al revés que las líneas." }],
      },
    },
    {
      title: "Punto de campo nulo",
      done: solved,
      tutor: {
        say: ["Mueve la carga de prueba por la recta hasta el punto donde los dos campos se anulan."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Entre dos cargas del mismo signo los campos son opuestos. Busca x con 4 / x² = 1 / (30 − x)²." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-07" title="Ley de Coulomb y campo eléctrico" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; F = k·q·q′ / r²">Ley de Coulomb</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dos cargas puntuales se ejercen fuerzas iguales y opuestas, en la recta que las une.</p>
                    <Formula tex="F = k\,\dfrac{|q\,q'|}{r^2} \qquad k = 9\cdot 10^9\ \mathrm{N\,m^2/C^2}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si tienen el mismo signo se repelen; si tienen signo contrario se atraen.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>k depende del medio. En el vacío k = 1 / (4π·ε₀), con ε₀ la permitividad del vacío.</p>
                    <Note tone="blue">ε₀ = 8,85 · 10⁻¹² C²/(N·m²).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pares de cargas que se repelen y que se atraen">
                    <Charge x={150} y={100} sign={1} />
                    <Charge x={330} y={100} sign={1} />
                    <Arrow x1={134} y1={100} x2={80} y2={100} color={C.ink} width={2.5} />
                    <Arrow x1={346} y1={100} x2={400} y2={100} color={C.ink} width={2.5} />
                    <text x={240} y={70} textAnchor="middle" fontSize={12} fill={C.muted}>se repelen</text>
                    {beat >= 1 && <Charge x={150} y={230} sign={1} />}
                    {beat >= 1 && <Charge x={330} y={230} sign={-1} />}
                    {beat >= 1 && <Arrow x1={166} y1={230} x2={220} y2={230} color={C.ink} width={2.5} />}
                    {beat >= 1 && <Arrow x1={314} y1={230} x2={260} y2={230} color={C.ink} width={2.5} />}
                    {beat >= 1 && <text x={240} y={280} textAnchor="middle" fontSize={12} fill={C.muted}>se atraen</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; E = F / q">Campo eléctrico</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una carga Q crea un campo. En cada punto, su intensidad es la fuerza sobre cada culombio positivo.</p>
                    <Formula tex="\vec E = \dfrac{\vec F}{q} = k\,\dfrac{Q}{r^2}\,\vec u_r" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si Q es positiva, el campo apunta hacia fuera; si es negativa, hacia la carga.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con varias cargas, los campos se suman como vectores, igual que en gravitación.</p>
                    <Formula tex="\vec E = \vec E_1 + \vec E_2 + \dots" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Campo de una carga positiva y de una negativa">
                    <Charge x={130} y={160} sign={1} />
                    <text x={160} y={130} fontSize={12} fill={C.derivative}>Q &gt; 0</text>
                    {[0, 90, 180, 270].map((deg) => {
                      const t = (deg * Math.PI) / 180;
                      return <Arrow key={deg} x1={130 + 26 * Math.cos(t)} y1={160 + 26 * Math.sin(t)} x2={130 + 80 * Math.cos(t)} y2={160 + 80 * Math.sin(t)} color={C.derivative} width={2} />;
                    })}
                    {beat >= 1 && <Charge x={350} y={160} sign={-1} />}
                    {beat >= 1 && <text x={380} y={130} fontSize={12} fill={C.curve}>Q &lt; 0</text>}
                    {beat >= 1 && [0, 90, 180, 270].map((deg) => {
                      const t = (deg * Math.PI) / 180;
                      return <Arrow key={deg} x1={350 + 84 * Math.cos(t)} y1={160 + 84 * Math.sin(t)} x2={350 + 28 * Math.cos(t)} y2={160 + 28 * Math.sin(t)} color={C.curve} width={2} />;
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Punto de campo nulo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una carga +4q está en x = 0 y otra +q en x = 30 cm. Lleva la carga de prueba al punto entre las dos donde el campo eléctrico total es nulo.</p>
                <p className="nb-caption">Arrastra el punto de la escala. Las flechas son el campo de cada carga en ese punto.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: punto entre dos cargas positivas donde el campo es nulo">
                  <line x1={X0} x2={X0 + D * PX} y1={Y} y2={Y} stroke={C.muted} strokeDasharray="4 4" />
                  <Charge x={X0} y={Y} sign={1} r={20} label="+4q" />
                  <Charge x={X0 + D * PX} y={Y} sign={1} r={12} label="+q" />
                  <Arrow x1={xp} y1={Y - 26} x2={xp + len(big)} y2={Y - 26} color={C.derivative} width={2.5} />
                  <Arrow x1={xp} y1={Y + 26} x2={xp - len(small)} y2={Y + 26} color={C.secant} width={2.5} />
                  <circle cx={xp} cy={Y} r={6} fill={solved ? C.tangent : C.point} />
                  <text x={240} y={90} textAnchor="middle" fontSize={12} fill={C.derivative}>campo de +4q</text>
                  <text x={240} y={222} textAnchor="middle" fontSize={12} fill={C.secant}>campo de +q</text>
                  <Scale x0={180} y={300} width={182} min={X_MIN} max={X_MAX} step={X_STEP} value={state.x} label="posición" unit="cm" color={C.point} onChange={(v) => setState((s) => (s.x === v ? s : { x: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
