"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { IsoCube, nat, readTable, UnitTable } from "./shared";

export const MASS = ["kg", "hg", "dag", "g", "dg", "cg", "mg"];
const MASS_BIG = ["t", "q", "mag", "kg"];
/** Paquete del reto: 1,35 kg. Pesas disponibles, en gramos. */
const PARCEL = 1350;
export const WEIGHTS = [1000, 500, 200, 200, 100, 50, 20, 10] as const;

type State = { on: boolean[]; checked: boolean };
const INITIAL: State = { on: WEIGHTS.map(() => false), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const on = Array.isArray(s.on) && s.on.length === WEIGHTS.length ? s.on.map((v) => v === true) : INITIAL.on;
  return { on, checked: s.checked === true };
};

const label = (g: number) => (g >= 1000 ? `${g / 1000} kg` : `${g} g`);
export const totalOn = (on: boolean[]) => WEIGHTS.reduce((t, w, i) => t + (on[i] ? w : 0), 0);

/** Reto: equilibrar un paquete de 1,35 kg con pesas. */
export function checkBalance(on: boolean[]) {
  const t = totalOn(on);
  if (t === PARCEL) return { ok: true, message: "Conseguido: 1 kg + 200 g + 100 g + 50 g = 1 350 g = 1,35 kg." };
  return {
    ok: false,
    message: `Las pesas suman ${nat(t)} g y el paquete pesa 1 350 g: ${t < PARCEL ? `faltan ${nat(PARCEL - t)} g` : `sobran ${nat(t - PARCEL)} g`}.`,
  };
}

export default function N22Peso() {
  const [state, setState] = useNotebookState("n1e-22", INITIAL, validate);
  const result = state.checked ? checkBalance(state.on) : null;

  const pages: NotebookPage[] = [
    {
      title: "El gramo",
      beats: 2,
      tutor: {
        say: ["Un gramo es lo que pesa 1 cm³ de agua. Es muy poco: por eso se usa tanto el kilogramo."],
        doubts: [
          {
            id: "tabla",
            label: "¿Cómo se cambia de unidad?",
            message: "Igual que en longitud y capacidad: de 10 en 10, moviendo la coma.",
          },
        ],
      },
    },
    {
      title: "Quintal y tonelada",
      beats: 2,
      tutor: {
        say: ["Para pesos grandes se usan el quintal (100 kg) y la tonelada (1 000 kg)."],
        doubts: [
          {
            id: "t",
            label: "¿Cuántas toneladas son 8 200 kg?",
            message: "Se divide entre 1 000: 8,2 t.",
          },
        ],
      },
    },
    {
      title: "Forma compleja e incompleja",
      beats: 2,
      tutor: {
        say: ["Cada parte a su columna, ceros en las vacías y la coma tras la unidad pedida."],
        doubts: [
          {
            id: "separar",
            label: "¿Cómo separo 1 206 g?",
            message: "1 en kg, 2 en hg, 0 en dag y 6 en g: 1 kg 2 hg 6 g.",
          },
        ],
      },
    },
    {
      title: "Reto: equilibra la balanza",
      done: result?.ok === true,
      tutor: {
        say: ["El paquete pesa 1,35 kg. Pon pesas en el otro plato hasta equilibrar la balanza."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "1,35 kg = 1 kg 3 hg 5 dag = 1 000 g + 300 g + 50 g.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-22"
      title="Medida del peso"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · la unidad de peso">El gramo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un <strong>gramo</strong> (g) es lo que pesa un cubito de agua de 1 cm de arista.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Sus unidades van de 10 en 10:</p>
                    <Formula tex="1\ \text{kg} = 10\ \text{hg} = 100\ \text{dag} = 1\,000\ \text{g}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cubito de agua de un gramo y tabla de peso">
                    <IsoCube x={215} y={70} n={1} u={40} color={C.curve} />
                    <text x={240} y={140} textAnchor="middle" fontSize={15} fill={C.curve}>
                      1 cm³ de agua → 1 g
                    </text>
                    {beat >= 1 && <UnitTable units={MASS} digits={MASS.map(() => null)} comma={3} y={190} lit={[3]} commaColor="transparent" />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const d: (string | null)[] = ["8", "2", "0", "0"];
          return (
            <>
              <PageHeading eyebrow="Explicar · pesos grandes">Quintal y tonelada</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="1\ \text{q} = 100\ \text{kg} \qquad 1\ \text{t} = 1\,000\ \text{kg}" />
                    <p>Se colocan a la izquierda del kilogramo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Una furgoneta lleva 8 200 kg. De kg a t, la coma se mueve tres lugares a la izquierda:</p>
                    <Formula tex="8\,200\ \text{kg} = 8{,}2\ \text{t}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla con tonelada, quintal y kilogramo">
                    <UnitTable units={MASS_BIG} digits={beat >= 1 ? d : MASS_BIG.map(() => null)} comma={beat >= 1 ? 0 : 3} y={70} lit={beat >= 1 ? [0] : [0, 1]} commaColor={beat >= 1 ? C.derivative : "transparent"} />
                    {beat >= 1 && (
                      <text x={240} y={240} textAnchor="middle" fontSize={26} fontWeight={600} fill={C.ink}>
                        {readTable(d, 0)} t
                      </text>
                    )}
                  </svg>
                  <p className="nb-caption">mag: miriagramo, 10 kg. Hoy casi no se usa.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const d: (string | null)[] = ["1", "2", "0", "6", null, null, null];
          return (
            <>
              <PageHeading eyebrow="Explicar · juntar y separar">Forma compleja e incompleja</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">1 206 g</p>
                  <Reveal at={0} beat={beat}>
                    <p>En la tabla: 1 en kg, 2 en hg, 0 en dag y 6 en g.</p>
                    <Formula tex="1\,206\ \text{g} = 1\ \text{kg}\ 2\ \text{hg}\ 6\ \text{g}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con la coma tras los kilogramos:</p>
                    <Formula tex="1\,206\ \text{g} = 1{,}206\ \text{kg}" />
                    <Note tone="green">La cantidad no cambia; solo la unidad en que se lee.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de peso con 1 206 g">
                    <UnitTable units={MASS} digits={d} comma={beat === 0 ? 3 : 0} y={60} lit={beat === 0 ? [0, 1, 3] : [0]} />
                    <text x={240} y={240} textAnchor="middle" fontSize={26} fontWeight={600} fill={C.ink}>
                      {readTable(d, beat === 0 ? 3 : 0)} {beat === 0 ? "g" : "kg"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const t = totalOn(state.on);
        const solved = result?.ok === true;
        const tilt = Math.max(-1, Math.min(1, (t - PARCEL) / 600)) * 14; // grados: >0 baja el plato derecho
        const cx = 240,
          cy = 110,
          arm = 150;
        const r2 = (v: number) => Math.round(v * 100) / 100;
        const rad = (tilt * Math.PI) / 180;
        const lx = r2(cx - arm * Math.cos(rad)),
          ly = r2(cy - arm * Math.sin(rad));
        const rx = r2(cx + arm * Math.cos(rad)),
          ry = r2(cy + arm * Math.sin(rad));
        const pan = (x: number, y: number) => (
          <g>
            <line x1={x} x2={x - 40} y1={y} y2={y + 60} stroke={C.muted} />
            <line x1={x} x2={x + 40} y1={y} y2={y + 60} stroke={C.muted} />
            <path d={`M${x - 50},${y + 60} Q${x},${y + 80} ${x + 50},${y + 60} Z`} fill="#264e8222" stroke={C.ink} />
          </g>
        );
        const placed = WEIGHTS.map((w, i) => ({ w, i })).filter((p) => state.on[p.i]);
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Equilibra la balanza</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El paquete pesa 1,35 kg. Pulsa las pesas para ponerlas o quitarlas del plato derecho.</p>
                <div className="nb-controls" data-notebook-interactive style={{ flexWrap: "wrap" }}>
                  {WEIGHTS.map((w, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-pressed={state.on[i]}
                      aria-label={`Pesa de ${label(w)}${WEIGHTS.indexOf(w) !== i ? " (segunda)" : ""}`}
                      onClick={() => setState((s) => ({ on: s.on.map((v, j) => (j === i ? !v : v)), checked: false }))}
                      style={{ background: state.on[i] ? "#f5d85a66" : undefined, minWidth: "4.2em" }}
                    >
                      {label(w)}
                    </button>
                  ))}
                </div>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: balanza con un paquete y pesas">
                  <path d={`M${cx},${cy} L${cx - 30},300 H${cx + 30} Z`} fill="#264e8218" stroke={C.ink} />
                  <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={solved ? C.tangent : C.ink} strokeWidth={5} strokeLinecap="round" />
                  <circle cx={cx} cy={cy} r={6} fill={C.ink} />
                  {pan(lx, ly)}
                  {pan(rx, ry)}
                  <rect x={lx - 30} y={ly + 22} width={60} height={44} rx={4} fill="#b4530944" stroke={C.secant} />
                  <text x={lx} y={ly + 50} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.secant}>
                    1,35 kg
                  </text>
                  {placed.map((p, k) => {
                    const h = p.w >= 1000 ? 22 : p.w >= 200 ? 18 : 14;
                    const row = Math.floor(k / 4);
                    const wx = r2(rx - 46 + (k % 4) * 24);
                    const wy = r2(ry + 62 - h - row * 20);
                    return (
                      <g key={p.i}>
                        <rect x={wx} y={wy} width={21} height={h} rx={3} fill="#1d5bbf44" stroke={C.curve} />
                        <text x={r2(wx + 10.5)} y={r2(wy + h - 3)} textAnchor="middle" fontSize={8} fontWeight={600} fill={C.ink}>
                          {p.w >= 1000 ? "1k" : p.w}
                        </text>
                      </g>
                    );
                  })}
                  <text x={cx} y={313} textAnchor="middle" fontSize={placed.length > 5 ? 11.5 : 14} fill={C.curve}>
                    {placed.length ? placed.map((p) => label(p.w)).join(" + ") : "plato vacío"}
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
