"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";

/** Química 2.º Bachillerato · 3 Enlace químico · 2. Geometría molecular: modelo RPECV. */

/** Direcciones (grados, y profundidad 0–1 para acortar) de los pares alrededor del átomo central, por número de pares. */
const SLOTS: Record<number, { a: number; k: number }[]> = {
  2: [{ a: 180, k: 1 }, { a: 0, k: 1 }],
  3: [{ a: 90, k: 1 }, { a: 210, k: 1 }, { a: 330, k: 1 }],
  4: [{ a: 90, k: 1 }, { a: 270, k: 0.55 }, { a: 205, k: 1 }, { a: 335, k: 1 }],
  5: [{ a: 0, k: 1 }, { a: 215, k: 0.8 }, { a: 145, k: 0.8 }, { a: 90, k: 1 }, { a: 270, k: 1 }],
  6: [{ a: 90, k: 1 }, { a: 270, k: 1 }, { a: 0, k: 1 }, { a: 180, k: 1 }, { a: 35, k: 0.55 }, { a: 215, k: 0.55 }],
};

/** Nombre de la forma (posición de los átomos) según los pares totales y los libres. */
export const SHAPES: Record<string, string> = {
  "2-0": "lineal",
  "3-0": "trigonal plana",
  "3-1": "angular",
  "4-0": "tetraédrica",
  "4-1": "pirámide trigonal",
  "4-2": "angular",
  "5-0": "bipirámide trigonal",
  "5-1": "balancín",
  "5-2": "forma de T",
  "5-3": "lineal",
  "6-0": "octaédrica",
  "6-1": "pirámide cuadrada",
  "6-2": "plana cuadrada",
};
export const shapeOf = (b: number, l: number) => SHAPES[`${b + l}-${l}`] ?? null;

/** Reto: ClF₃. El Cl aporta 7 electrones: 3 a los enlaces con F y 4 en dos pares libres → AX₃E₂, forma de T. */
export const TARGET = { b: 3, l: 2 };

type State = { b: number; l: number; checked: boolean };
const INITIAL: State = { b: 2, l: 0, checked: false };
const intIn = (x: unknown, a: number, z: number) => typeof x === "number" && Number.isInteger(x) && x >= a && x <= z;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { b: intIn(s.b, 2, 6) ? (s.b as number) : 2, l: intIn(s.l, 0, 3) ? (s.l as number) : 0, checked: s.checked === true };
};

export function checkClF3(b: number, l: number) {
  if (b !== TARGET.b) return { ok: false, message: `El cloro se une a tres átomos de flúor: hacen falta 3 pares enlazantes, no ${b}.` };
  if (l !== TARGET.l) return { ok: false, message: `Al Cl le quedan 7 − 3 = 4 electrones sin enlazar: ${l} par${l === 1 ? "" : "es"} libre${l === 1 ? "" : "s"} no los coloca todos.` };
  return { ok: true, message: "Conseguido: AX₃E₂, cinco pares en bipirámide trigonal. Los dos pares libres ocupan posiciones ecuatoriales, donde tienen más sitio, y los tres F quedan en forma de T, con ángulos algo menores de 90°." };
}

/** Molécula AXₙEₘ dibujada desde el átomo central (x, y). */
export function Molecule({ x, y, b, l, center, ligand, color, r = 70 }: { x: number; y: number; b: number; l: number; center: string; ligand: string; color: string; r?: number }) {
  const d = b + l;
  const slots = SLOTS[d];
  if (!slots) return <text x={x} y={y} textAnchor="middle" fontSize={13} fill={C.curve}>{d < 2 ? "hacen falta al menos 2 pares" : "más de 6 pares: no cabe"}</text>;
  const kinds = slots.map((_, i) => (i < l ? "E" : "X"));
  return (
    <g>
      {slots.map((s, i) => {
        const rad = (s.a * Math.PI) / 180;
        const px = x + r * s.k * Math.cos(rad);
        const py = y - r * s.k * Math.sin(rad);
        if (kinds[i] === "E") {
          const lx = x + r * 0.55 * s.k * Math.cos(rad);
          const ly = y - r * 0.55 * s.k * Math.sin(rad);
          return (
            <g key={i}>
              <ellipse cx={lx} cy={ly} rx={r * 0.32} ry={r * 0.2} transform={`rotate(${-s.a} ${lx} ${ly})`} fill={`${C.curve}22`} stroke={C.curve} strokeDasharray="4 3" />
              <circle cx={lx + 4 * Math.sin(rad)} cy={ly + 4 * Math.cos(rad)} r={2.4} fill={C.curve} />
              <circle cx={lx - 4 * Math.sin(rad)} cy={ly - 4 * Math.cos(rad)} r={2.4} fill={C.curve} />
            </g>
          );
        }
        return (
          <g key={i}>
            <line x1={x} y1={y} x2={px} y2={py} stroke={color} strokeWidth={s.k < 1 ? 2 : 3} strokeDasharray={s.k < 1 ? "5 3" : undefined} />
            <circle cx={px} cy={py} r={14} fill="#fffef7" stroke={color} strokeWidth={1.6} />
            <text x={px} y={py + 4} textAnchor="middle" fontSize={11} fill={C.ink}>{ligand}</text>
          </g>
        );
      })}
      <circle cx={x} cy={y} r={17} fill={`${color}33`} stroke={color} strokeWidth={1.8} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={13} fill={C.ink}>{center}</text>
    </g>
  );
}

export default function L10Rpecv() {
  const [state, setState] = useNotebookState("qui2b-10", INITIAL, validate);
  const result = state.checked ? checkClF3(state.b, state.l) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;
  const shape = shapeOf(state.b, state.l);

  const pages: NotebookPage[] = [
    {
      title: "Pares que se repelen",
      beats: 3,
      tutor: {
        say: ["Los pares de electrones de la capa de valencia del átomo central se colocan lo más lejos posible unos de otros."],
        doubts: [{ id: "doble", label: "¿Y los dobles enlaces?", message: "Cuentan como una sola dirección: en el CO₂, el carbono tiene dos dobles enlaces y dos direcciones, así que la molécula es lineal." }],
      },
    },
    {
      title: "Los pares libres ocupan más",
      beats: 3,
      tutor: {
        say: ["Un par libre solo está atraído por un núcleo, así que se ensancha y empuja a los enlaces."],
        doubts: [{ id: "forma", label: "¿Geometría de pares o forma de la molécula?", message: "Los pares se reparten como siempre (tetraedro, bipirámide…), pero la forma de la molécula se nombra solo por la posición de los átomos." }],
      },
    },
    {
      title: "La molécula de ClF₃",
      done: solved,
      tutor: {
        say: ["Ajusta los pares enlazantes y libres del cloro en el ClF₃ y mira qué forma sale."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El Cl tiene 7 electrones de valencia y forma un enlace sencillo con cada F. Los que no enlaza van de dos en dos." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-10" title="Geometría molecular: modelo RPECV" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; de 2 a 6 pares">Pares que se repelen</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El modelo de repulsión de los pares electrónicos de la capa de valencia (RPECV) cuenta los pares del átomo central y los separa al máximo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>2 pares: lineal (180°); 3: trigonal plana (120°); 4: tetraédrica (109,5°).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con átomos del periodo 3 en adelante caben más: 5 pares, bipirámide trigonal; 6, octaedro.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Geometrías con 2, 3, 4, 5 y 6 pares">
                    <Molecule x={90} y={80} b={2} l={0} center="Be" ligand="Cl" color={C.point} r={48} />
                    <Molecule x={240} y={80} b={3} l={0} center="B" ligand="F" color={C.point} r={48} />
                    {beat >= 1 && <Molecule x={390} y={80} b={4} l={0} center="C" ligand="H" color={C.point} r={48} />}
                    {beat >= 2 && <Molecule x={150} y={230} b={5} l={0} center="P" ligand="Cl" color={C.secant} r={52} />}
                    {beat >= 2 && <Molecule x={330} y={230} b={6} l={0} center="S" ligand="F" color={C.secant} r={52} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Comparar; CH₄, NH₃ y H₂O">Los pares libres ocupan más</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>CH₄, NH₃ y H₂O tienen 4 pares alrededor del átomo central. Cambia cuántos son libres.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los ángulos se cierran: 109,5° en el CH₄, 107° en el NH₃, 104,5° en el H₂O.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Notación AXₙEₘ: A, el átomo central; X, cada átomo unido; E, cada par libre. El NH₃ es AX₃E: pirámide trigonal.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Metano, amoniaco y agua con sus pares libres">
                    {[
                      { c: "C", l: 0, n: "CH₄; 109,5°" },
                      { c: "N", l: 1, n: "NH₃; 107°" },
                      { c: "O", l: 2, n: "H₂O; 104,5°" },
                    ].map((m, i) => (
                      <g key={m.c}>
                        <Molecule x={85 + i * 155} y={150} b={4 - m.l} l={m.l} center={m.c} ligand="H" color={C.point} r={56} />
                        {beat >= 1 && <text x={85 + i * 155} y={250} textAnchor="middle" fontSize={12} fill={C.ink}>{hsub(m.n)}</text>}
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">La molécula de ClF₃</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El trifluoruro de cloro se usa como agente fluorante. Ajusta cuántos pares enlazantes y cuántos libres rodean al cloro.</p>
                <p className="nb-caption">Arrastra los puntos de las dos escalas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: pares del cloro en el trifluoruro de cloro">
                  <Molecule x={220} y={130} b={state.b} l={state.l} center="Cl" ligand="F" color={color} r={84} />
                  <text x={240} y={242} textAnchor="middle" fontSize={14} fill={color}>
                    {hsub(`AX${["", "", "₂", "₃", "₄", "₅", "₆"][state.b]}${state.l ? `E${["", "", "₂", "₃"][state.l]}` : ""}${shape ? `; ${shape}` : ""}`)}
                  </text>
                  <Scale x0={200} y={272} width={140} min={2} max={6} step={1} value={state.b} label="enlazantes" unit="" color={C.point} onChange={(b) => setState((s) => (s.b === b ? s : { ...s, b, checked: false }))} />
                  <Scale x0={200} y={306} width={140} min={0} max={3} step={1} value={state.l} label="libres" unit="" color={C.curve} onChange={(l) => setState((s) => (s.l === l ? s : { ...s, l, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
