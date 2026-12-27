"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { round6 } from "./gravedad";

/** Física 2.º Bachillerato · 1 Campo gravitatorio · 1. Campo creado por varias masas. */

/** Reto: dos esferas de 10 t en (−3, 0) y (3, 0) m crean en P = (0, 4) m un campo vertical hacia abajo de
 *  2 · G·10/25 · 4/5 = 0,64·G. Una tercera esfera de 16 t sobre P lo anula si G·16/d² = 0,64·G → d = 5 m. */
export const M_BASE = 10;
export const M_TOP = 16;
export const D_MIN = 2;
export const D_MAX = 9;
export const D_STEP = 0.5;

type State = { d: number; checked: boolean };
const INITIAL: State = { d: D_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.d === "number" && s.d >= D_MIN && s.d <= D_MAX && Number.isInteger(s.d / D_STEP);
  return { d: ok ? (s.d as number) : D_MIN, checked: s.checked === true };
};

/** Campo en P, en unidades de G (t/m²): hacia abajo el de las dos esferas, hacia arriba el de la tercera. */
export const fieldsAtP = (d: number) => ({
  down: round6(2 * (M_BASE / 25) * (4 / 5)),
  up: round6(M_TOP / (d * d)),
});

export function checkBalance(d: number) {
  const { down, up } = fieldsAtP(d);
  if (down === up)
    return { ok: true, message: "Conseguido: a 5 m la tercera esfera crea G · 16 / 25 = 0,64·G hacia arriba, y las dos de abajo suman 2 · G · 10 / 25 · 0,8 = 0,64·G hacia abajo. El campo en P es nulo." };
  return {
    ok: false,
    message: up > down
      ? `A ${num(d)} m la esfera de arriba tira más (${num(up)}·G frente a 0,64·G): aléjala.`
      : `A ${num(d)} m la esfera de arriba tira menos (${num(up)}·G frente a 0,64·G): acércala.`,
  };
}

/** Dibujo de la hoja 2: 1 m = 26 px; P en (240, 100). */
const U = 26;
const P = { x: 240, y: 100 };
const toPx = (x: number, y: number) => ({ x: P.x + x * U, y: P.y + (4 - y) * U });
/** Dibujo del reto, más pequeño: 1 m = 18 px; P en (240, 200). */
const UR = 18;
const PR = { x: 240, y: 200 };
const ARROW = 100;

export default function L01Superposicion() {
  const [state, setState] = useNotebookState("fis2b-01", INITIAL, validate);
  const result = state.checked ? checkBalance(state.d) : null;
  const solved = result?.ok === true;
  const { down, up } = fieldsAtP(state.d);
  const a = toPx(-3, 0);
  const b = toPx(3, 0);
  const ra = { x: PR.x - 3 * UR, y: PR.y + 4 * UR };
  const rb = { x: PR.x + 3 * UR, y: PR.y + 4 * UR };
  const top = { x: PR.x, y: PR.y - state.d * UR };
  const net = up - down;

  const pages: NotebookPage[] = [
    {
      title: "Principio de superposición",
      beats: 3,
      tutor: {
        say: ["Cada masa crea su campo como si estuviera sola. En un punto, el campo total es la suma vectorial de todos."],
        doubts: [{ id: "suma", label: "¿Por qué no se suman los módulos?", message: "Porque cada campo apunta hacia su masa. Dos campos iguales en direcciones opuestas suman cero, no el doble." }],
      },
    },
    {
      title: "Suma con componentes",
      beats: 3,
      tutor: {
        say: ["Para sumar vectores, se descompone cada uno en x e y y se suman las componentes por separado."],
        doubts: [{ id: "simetria", label: "¿Por qué se anulan las componentes x?", message: "Las dos esferas son iguales y están a la misma distancia de P, una a cada lado: sus tirones horizontales son iguales y opuestos." }],
      },
    },
    {
      title: "Anula el campo en P",
      done: solved,
      tutor: {
        say: ["Sube o baja la tercera esfera hasta que el campo total en P sea cero."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Las dos esferas de abajo dan 0,64·G hacia abajo. La de arriba da G · 16 / d² hacia arriba: busca la d que lo iguale." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-01" title="Campo creado por varias masas" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; g = g₁ + g₂ + …">Principio de superposición</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una masa puntual M crea en cada punto un campo dirigido hacia ella. Su módulo baja con el cuadrado de la distancia.</p>
                    <Formula tex="\vec g = -G\,\dfrac{M}{r^2}\,\vec u_r" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si hay varias masas, cada una crea su campo sin enterarse de las demás.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El campo total es la suma vectorial. La fuerza sobre una masa m es m por ese campo.</p>
                    <Formula tex="\vec g = \vec g_1 + \vec g_2 + \dots \qquad \vec F = m\,\vec g" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos masas y la suma de sus campos en un punto">
                    <circle cx={110} cy={230} r={22} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />
                    <text x={110} y={235} textAnchor="middle" fontSize={13} fill={C.curve}>M₁</text>
                    <circle cx={380} cy={230} r={16} fill={`${C.derivative}33`} stroke={C.derivative} strokeWidth={2} />
                    <text x={380} y={235} textAnchor="middle" fontSize={13} fill={C.derivative}>M₂</text>
                    <circle cx={260} cy={90} r={5} fill={C.ink} />
                    <text x={268} y={80} fontSize={13} fill={C.ink}>P</text>
                    {beat >= 1 && <Arrow x1={260} y1={90} x2={198} y2={146} color={C.curve} label="g₁" labelSide="left" width={2.5} />}
                    {beat >= 1 && <Arrow x1={260} y1={90} x2={302} y2={130} color={C.derivative} label="g₂" labelSide="right" width={2.5} />}
                    {beat >= 2 && <line x1={198} y1={146} x2={240} y2={186} stroke={C.derivative} strokeDasharray="4 4" />}
                    {beat >= 2 && <line x1={302} y1={130} x2={240} y2={186} stroke={C.curve} strokeDasharray="4 4" />}
                    {beat >= 2 && <Arrow x1={260} y1={90} x2={240} y2={186} color={C.point} label="g" labelSide="below" width={3} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; se suman las componentes">Suma con componentes</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dos esferas de 10 t en (−3, 0) m y (3, 0) m. El punto P está en (0, 4) m: cada esfera está a 5 m de P.</p>
                    <Formula tex="g_1 = g_2 = G\,\dfrac{10}{5^2} = 0{,}4\,G" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las componentes x son iguales y opuestas: se anulan.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Las componentes y apuntan hacia abajo y se suman. El coseno del ángulo con la vertical es 4 / 5.</p>
                    <Formula tex="g = 2 \cdot 0{,}4\,G \cdot \dfrac{4}{5} = 0{,}64\,G" />
                    <Note tone="blue">Con G = 6,67 · 10⁻¹¹ N·m²/kg² y las masas en kilogramos, g ≈ 4,3 · 10⁻⁷ N/kg: la gravedad entre objetos corrientes es diminuta.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Componentes de los campos de dos esferas iguales en un punto">
                    <circle cx={a.x} cy={a.y} r={16} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />
                    <circle cx={b.x} cy={b.y} r={16} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />
                    <line x1={a.x} y1={a.y} x2={P.x} y2={P.y} stroke={C.muted} strokeDasharray="4 4" />
                    <line x1={b.x} y1={b.y} x2={P.x} y2={P.y} stroke={C.muted} strokeDasharray="4 4" />
                    <circle cx={P.x} cy={P.y} r={5} fill={C.ink} />
                    <text x={P.x + 8} y={P.y - 8} fontSize={13} fill={C.ink}>P</text>
                    <text x={(a.x + P.x) / 2 - 18} y={(a.y + P.y) / 2} fontSize={12} fill={C.muted}>5 m</text>
                    <Arrow x1={P.x} y1={P.y} x2={P.x - 36} y2={P.y + 48} color={C.curve} width={2.5} />
                    <Arrow x1={P.x} y1={P.y} x2={P.x + 36} y2={P.y + 48} color={C.curve} width={2.5} />
                    {beat >= 1 && <Arrow x1={P.x - 36} y1={P.y - 30} x2={P.x - 72} y2={P.y - 30} color={C.secant} label="x" labelSide="above" width={2} />}
                    {beat >= 1 && <Arrow x1={P.x + 36} y1={P.y - 30} x2={P.x + 72} y2={P.y - 30} color={C.secant} label="x" labelSide="above" width={2} />}
                    {beat >= 2 && <Arrow x1={P.x + 130} y1={P.y} x2={P.x + 130} y2={P.y + 96} color={C.point} label="0,64·G" labelSide="right" width={3} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Anula el campo en P</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Las dos esferas de 10 t crean en P un campo de 0,64·G hacia abajo. Coloca encima de P una tercera esfera de 16 t a la distancia justa para que el campo total en P sea cero.</p>
                <p className="nb-caption">Arrastra el punto de la escala de distancia. Las flechas son el campo de abajo, el de arriba y su suma.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: distancia de la tercera esfera para anular el campo en P">
                  <line x1={ra.x} y1={ra.y} x2={PR.x} y2={PR.y} stroke={C.muted} strokeDasharray="3 5" />
                  <line x1={rb.x} y1={rb.y} x2={PR.x} y2={PR.y} stroke={C.muted} strokeDasharray="3 5" />
                  <circle cx={ra.x} cy={ra.y} r={12} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />
                  <circle cx={rb.x} cy={rb.y} r={12} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />
                  <text x={ra.x - 18} y={ra.y + 4} textAnchor="end" fontSize={11} fill={C.curve}>10 t</text>
                  <text x={rb.x + 18} y={rb.y + 4} fontSize={11} fill={C.curve}>10 t</text>
                  <line x1={PR.x} y1={PR.y} x2={top.x} y2={top.y} stroke={C.muted} strokeDasharray="4 4" />
                  <circle cx={top.x} cy={top.y} r={16} fill={`${C.derivative}33`} stroke={C.derivative} strokeWidth={2} />
                  <text x={top.x - 24} y={top.y + 4} textAnchor="end" fontSize={11} fill={C.derivative}>16 t</text>
                  <Arrow x1={PR.x} y1={PR.y + 8} x2={PR.x} y2={PR.y + 8 + down * ARROW} color={C.curve} width={2.5} />
                  <Arrow x1={PR.x + 24} y1={PR.y} x2={PR.x + 24} y2={PR.y - Math.min(up, 1.2) * ARROW} color={C.derivative} width={2.5} />
                  <circle cx={PR.x} cy={PR.y} r={6} fill={solved ? C.tangent : C.point} />
                  <text x={PR.x - 12} y={PR.y + 4} textAnchor="end" fontSize={12} fill={C.ink}>P</text>
                  <text x={460} y={24} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>
                    {Math.abs(net) < 1e-9 ? "campo total nulo" : `campo total ${num(Math.abs(net))}·G ${net > 0 ? "hacia arriba" : "hacia abajo"}`}
                  </text>
                  <Scale x0={180} y={300} width={190} min={D_MIN} max={D_MAX} step={D_STEP} value={state.d} label="distancia a P" unit="m" color={C.derivative} onChange={(v) => setState((s) => { const r = Math.round(v / D_STEP) * D_STEP; return s.d === r ? s : { d: r, checked: false }; })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
