"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Axes, plane } from "./graficas";

/** Mascotas en casa de 20 alumnos (explicación). */
export const PETS = [1, 0, 2, 1, 3, 0, 1, 2, 1, 4, 0, 1, 2, 1, 0, 3, 1, 2, 0, 1];
/** Hermanos de 20 alumnos (reto). */
export const SIBLINGS = [1, 2, 0, 1, 1, 3, 2, 1, 0, 2, 1, 1, 4, 2, 0, 1, 2, 3, 1, 1];
const VALUES = [0, 1, 2, 3, 4];
export const freq = (data: number[]) => VALUES.map((v) => data.filter((d) => d === v).length);
const SHADES = [C.curve, C.secant, C.tangent, C.point, C.derivative];

const R = { ux: 60, uy: 22, ox: 70, oy: 285 };
const rp = plane(R.ux, R.uy, R.ox, R.oy);
const BAR = 40;

type State = { h: number[]; checked: boolean };
const INITIAL: State = { h: [1, 1, 1, 1, 1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const h = Array.isArray(s.h) && s.h.length === 5 ? s.h.map((v) => Math.round(num(v, 1, 0, 11))) : INITIAL.h;
  return { h, checked: s.checked === true };
};

/** Reto: diagrama de barras con las frecuencias absolutas de los hermanos. */
export function checkFrequencies(h: number[]) {
  const f = freq(SIBLINGS);
  const i = h.findIndex((v, k) => v !== f[k]);
  if (i < 0) return { ok: true, message: "Conseguido: f(0) = 3, f(1) = 9, f(2) = 5, f(3) = 2 y f(4) = 1. Suman 20, el número de datos." };
  const total = h.reduce((a, b) => a + b, 0);
  return {
    ok: false,
    message: `La barra del ${VALUES[i]} marca ${h[i]}: vuelve a contar cuántas veces aparece el ${VALUES[i]}.${total !== 20 ? ` Ahora tus barras suman ${total}, y hay 20 datos.` : ""}`,
  };
}

export default function N64Distribuciones() {
  const [state, setState] = useNotebookState("n1e-64", INITIAL, validate);
  const result = state.checked ? checkFrequencies(state.h) : null;
  const fPets = freq(PETS);

  const pages: NotebookPage[] = [
    {
      title: "Del dato a la tabla",
      beats: 3,
      tutor: {
        say: ["Se pregunta a 20 alumnos cuántas mascotas tienen. Las respuestas se cuentan y se ordenan en una tabla."],
        doubts: [
          {
            id: "proceso",
            label: "¿Cuál es el proceso?",
            message: "Preguntar, recoger los datos, contarlos en una tabla y representarlos en un gráfico.",
          },
        ],
      },
    },
    {
      title: "Cualitativa y cuantitativa",
      beats: 2,
      tutor: {
        say: ["Una variable es cuantitativa si sus valores son números, y cualitativa si son cualidades."],
        doubts: [
          {
            id: "codigo",
            label: "¿Un código postal es cuantitativo?",
            message: "No: es un número, pero no mide nada ni tiene sentido sumarlo. Es cualitativo.",
          },
        ],
      },
    },
    {
      title: "Frecuencias",
      beats: 2,
      tutor: {
        say: ["La frecuencia absoluta cuenta; la relativa dice qué parte del total es."],
        doubts: [
          {
            id: "suma",
            label: "¿Cuánto suman?",
            message: "Las absolutas suman N, el número de datos. Las relativas suman 1.",
          },
        ],
      },
    },
    {
      title: "Reto: hermanos",
      done: result?.ok === true,
      tutor: {
        say: ["Cuenta los datos y ajusta la altura de cada barra a su frecuencia absoluta."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Tacha cada dato al contarlo. Al final, las cinco barras tienen que sumar 20.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-64"
      title="Distribuciones estadísticas"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · contar y ordenar">Del dato a la tabla</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Las 20 respuestas forman una <strong>distribución estadística</strong>: la lista de valores observados.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se agrupan los datos iguales: cada color es un valor.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <table className="nb-table">
                      <thead>
                        <tr>
                          <th>mascotas</th>
                          {VALUES.map((v) => (
                            <th key={v}>{v}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>alumnos</td>
                          {fPets.map((f, i) => (
                            <td key={i}>{f}</td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Veinte datos agrupados por valor">
                    {beat === 0
                      ? PETS.map((d, i) => (
                          <g key={i}>
                            <circle cx={60 + (i % 10) * 40} cy={110 + Math.floor(i / 10) * 60} r={16} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
                            <text x={60 + (i % 10) * 40} y={115 + Math.floor(i / 10) * 60} textAnchor="middle" fontSize={15} fill={C.ink}>
                              {d}
                            </text>
                          </g>
                        ))
                      : VALUES.map((v, k) =>
                          Array.from({ length: fPets[k]! }, (_, j) => (
                            <g key={`${v}-${j}`}>
                              <circle cx={80 + k * 80} cy={270 - j * 30} r={13} fill={`${SHADES[k]}55`} stroke={SHADES[k]} strokeWidth={1.6} />
                              <text x={80 + k * 80} y={275 - j * 30} textAnchor="middle" fontSize={13} fill={C.ink}>
                                {v}
                              </text>
                            </g>
                          )),
                        )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const rows = [
            { v: "estación favorita", vals: "primavera, verano…", t: "cualitativa" },
            { v: "color de ojos", vals: "marrón, azul, verde…", t: "cualitativa" },
            { v: "número de hermanos", vals: "0, 1, 2, 3…", t: "cuantitativa" },
            { v: "estatura", vals: "152 cm, 160,5 cm…", t: "cuantitativa" },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · qué valores toma">Cualitativa y cuantitativa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Cualitativa:</strong> sus valores son cualidades, palabras.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Cuantitativa:</strong> sus valores son números que se pueden medir o contar.
                    </p>
                    <Note tone="red">Una variable cualitativa no tiene media: no se pueden sumar «primavera» y «verano».</Note>
                  </Reveal>
                </div>
                <div>
                  <table className="nb-table">
                    <thead>
                      <tr>
                        <th>variable</th>
                        <th>valores</th>
                        <th>tipo</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((r, i) => (
                        <tr key={r.v}>
                          <td>{r.v}</td>
                          <td>{r.vals}</td>
                          <td>{i < 2 || beat >= 1 ? r.t : ""}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const N = PETS.length;
          const starts = fPets.map((_, k) => fPets.slice(0, k).reduce((a, b) => a + b, 0));
          return (
            <>
              <PageHeading eyebrow="Explicar · contar y repartir">Frecuencias</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La <strong>frecuencia absoluta</strong> f de un valor es cuántas veces aparece: f(1) = 8.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      La <strong>frecuencia relativa</strong> divide entre el total N de datos:
                    </p>
                    <Formula tex="fr(1) = \dfrac{f(1)}{N} = \dfrac{8}{20} = 0{,}4" />
                    <p className="nb-caption">En la barra, cada valor ocupa la parte que le corresponde. Juntas, la barra entera: 1.</p>
                  </Reveal>
                </div>
                <div>
                  <table className="nb-table">
                    <thead>
                      <tr>
                        <th>valor</th>
                        <th>f</th>
                        <th>fr</th>
                      </tr>
                    </thead>
                    <tbody>
                      {VALUES.map((v, k) => (
                        <tr key={v}>
                          <td>{v}</td>
                          <td>{fPets[k]}</td>
                          <td>{beat >= 1 ? `${fPets[k]}/20` : ""}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {beat >= 1 && (
                    <svg className="nb-graph" viewBox="0 0 480 70" role="img" aria-label="Barra repartida según las frecuencias relativas">
                      {VALUES.map((v, k) => {
                        const w = (fPets[k]! / N) * 440;
                        const x = 20 + (starts[k]! / N) * 440;
                        return (
                          <g key={v}>
                            <rect x={x} y={14} width={w} height={36} fill={`${SHADES[k]}66`} stroke={SHADES[k]} strokeWidth={1.6} />
                            <text x={x + w / 2} y={38} textAnchor="middle" fontSize={14} fill={C.ink}>
                              {v}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  )}
                </div>
              </div>
            </>
          );
        }
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Hermanos</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Número de hermanos de 20 alumnos. Arrastra cada barra hasta su frecuencia absoluta.</p>
                <p className="nb-data" style={{ fontSize: "1.15rem", letterSpacing: "0.04em" }}>
                  {SIBLINGS.join(", ")}
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: diagrama de barras con alturas móviles">
                  <Axes ux={R.ux} uy={R.uy} ox={R.ox} oy={R.oy} x0={0} x1={6} y0={0} y1={11} yTicks={[2, 4, 6, 8, 10]} xLabel="hermanos" yLabel="alumnos" />
                  {VALUES.map((v, k) => {
                    const cx = rp.px(k + 0.6);
                    const h = state.h[k]!;
                    return (
                      <g key={v}>
                        <rect x={cx - BAR / 2} y={rp.py(h)} width={BAR} height={h * R.uy} fill={`${solved ? C.tangent : SHADES[k]}55`} stroke={solved ? C.tangent : SHADES[k]} strokeWidth={2} pointerEvents="none" />
                        <text x={cx} y={rp.py(0) + 18} textAnchor="middle" fontSize={14} fill={C.ink}>
                          {v}
                        </text>
                        <DraggablePoint
                          x={cx}
                          y={rp.py(h)}
                          label={`Barra del ${v}`}
                          color={solved ? C.tangent : C.point}
                          step={R.uy}
                          onMove={(_, my) => setState((s) => ({ h: s.h.map((w, j) => (j === k ? Math.max(0, Math.min(11, Math.round(rp.uny(my)))) : w)), checked: false }))}
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
