"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { HundredSquare, readTable, UnitTable } from "./shared";

export const AREA = ["km²", "hm²", "dam²", "m²", "dm²", "cm²", "mm²"];
/** Reto: una finca de 3,5 hm². */
const FARM: (string | null)[] = [null, "03", "50", null, null, null, null];

type State = { comma: number; checked: boolean };
const INITIAL: State = { comma: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { comma: Math.round(num(s.comma, 1, 0, 6)), checked: s.checked === true };
};

/** Reto: escribir 3,5 hm² en m² moviendo la coma (dos cifras por columna). */
export function checkFarm(comma: number) {
  const read = `${readTable(FARM, comma, 2)} ${AREA[comma]}`;
  if (comma === 3)
    return { ok: true, message: `Conseguido: 3,5 hm² = ${read}. Dos saltos, cuatro lugares: cada salto de superficie mueve la coma dos.` };
  return { ok: false, message: `Ahora se lee ${read}. Es la misma superficie, pero te piden metros cuadrados.` };
}

export default function N23Superficie() {
  const [state, setState] = useNotebookState("n1e-23", INITIAL, validate);
  const result = state.checked ? checkFarm(state.comma) : null;

  const pages: NotebookPage[] = [
    {
      title: "Medir una superficie es contar cuadrados",
      beats: 3,
      tutor: {
        say: ["La unidad de superficie es un cuadrado. Medir es contar cuántos caben."],
        doubts: [
          {
            id: "filas",
            label: "¿Hay que contarlos uno a uno?",
            message: "No: en un rectángulo se cuentan filas por cuadrados en cada fila.",
          },
        ],
      },
    },
    {
      title: "1 m² = 100 dm²",
      beats: 3,
      tutor: {
        say: ["Si el lado se divide en 10, el cuadrado queda partido en 10 filas de 10: 100 cuadraditos."],
        doubts: [
          {
            id: "diez",
            label: "¿No son 10 dm²?",
            message: "No: 1 m = 10 dm, pero 1 m² = 10 · 10 = 100 dm².",
          },
        ],
      },
    },
    {
      title: "La tabla de superficie",
      beats: 3,
      tutor: {
        say: ["Cada columna de superficie ocupa dos cifras: un salto mueve la coma dos lugares."],
        doubts: [
          {
            id: "agrarias",
            label: "¿Qué son la hectárea y el área?",
            message: "Unidades para medir campos: 1 ha = 1 hm², 1 a = 1 dam², 1 ca = 1 m².",
          },
        ],
      },
    },
    {
      title: "Reto: la finca en m²",
      done: result?.ok === true,
      tutor: {
        say: ["Una finca mide 3,5 hm². Arrastra la coma para escribir su superficie en metros cuadrados."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "La coma tiene que quedar justo detrás de la columna de los m².",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-23"
      title="Medida de la superficie"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const u = 50;
          return (
            <>
              <PageHeading eyebrow="Explicar · la unidad cuadrada">Medir una superficie es contar cuadrados</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La unidad es un cuadrado: la unidad cuadrada (u.c.).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El rectángulo tiene 3 filas de 4 cuadrados:</p>
                    <Formula tex="3 \cdot 4 = 12\ \text{u.c.}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El triángulo es la mitad de ese rectángulo:</p>
                    <Formula tex="12 : 2 = 6\ \text{u.c.}" />
                    <Note tone="green">Un triángulo rectángulo es la mitad del rectángulo que forma con otro igual.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectángulo de 3 por 4 unidades cuadradas y su mitad">
                    <rect x={30} y={40} width={u} height={u} fill={`${C.secant}44`} stroke={C.secant} strokeWidth={2} />
                    <text x={55} y={110} textAnchor="middle" fontSize={13} fill={C.secant}>
                      1 u.c.
                    </text>
                    {beat >= 1 &&
                      Array.from({ length: 12 }, (_, k) => (
                        <rect key={k} x={140 + (k % 4) * u} y={60 + Math.floor(k / 4) * u} width={u} height={u} fill="#1d5bbf1c" stroke={C.curve} />
                      ))}
                    {beat >= 2 && <path d={`M140,${60 + 3 * u} L${140 + 4 * u},${60 + 3 * u} L${140 + 4 * u},60 Z`} fill={`${C.tangent}55`} stroke={C.tangent} strokeWidth={2.4} />}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · de 100 en 100">1 m² = 100 dm²</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El <strong>metro cuadrado</strong> es un cuadrado de 1 m de lado.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada lado mide 10 dm: caben 10 filas de 10 cuadrados de 1 dm².</p>
                    <Formula tex="1\ \text{m}^2 = 10 \cdot 10 = 100\ \text{dm}^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">Error típico: 1 m² no son 10 dm². En superficie, cada salto vale 100.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un metro cuadrado dividido en cien decímetros cuadrados">
                    <HundredSquare x={120} y={20} size={250} cells={beat >= 2 ? 1 : 0} grid={beat >= 1 ? "cells" : "none"} />
                    <text x={245} y={300} textAnchor="middle" fontSize={15} fill={C.muted}>
                      1 m = 10 dm
                    </text>
                    {beat >= 2 && (
                      <text x={108} y={38} textAnchor="end" fontSize={14} fontWeight={600} fill={C.curve}>
                        1 dm²
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          const comma = beat === 0 ? 1 : 3;
          return (
            <>
              <PageHeading eyebrow="Explicar · dos cifras por columna">La tabla de superficie</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cada columna guarda dos cifras: 3,5 hm² se escribe 03 en hm² y 50 en dam².</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>De hm² a m² hay dos saltos: la coma se mueve cuatro lugares.</p>
                    <Formula tex="3{,}5\ \text{hm}^2 = 35\,000\ \text{m}^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Para medir campos: hectárea (ha), área (a) y centiárea (ca).</p>
                    <Note tone="green">1 ha = 1 hm² · 1 a = 1 dam² · 1 ca = 1 m²</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de superficie con 3,5 hm²">
                    <UnitTable units={AREA} digits={FARM} comma={comma} width={2} y={50} lit={beat === 2 ? [1, 2, 3] : [comma]} />
                    {beat < 2 && (
                      <text x={240} y={220} textAnchor="middle" fontSize={26} fontWeight={600} fill={C.ink}>
                        {readTable(FARM, comma, 2)} {AREA[comma]}
                      </text>
                    )}
                    {beat === 2 &&
                      ["ha", "a", "ca"].map((u, i) => {
                        const W = 440 / 7;
                        return (
                          <text key={u} x={20 + (i + 1) * W + (W - 3) / 2} y={176} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.tangent}>
                            {u}
                          </text>
                        );
                      })}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">La finca en m²</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Una finca mide 3,5 hm². Arrastra la coma por la tabla hasta que la superficie quede escrita en metros
                  cuadrados.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: tabla de superficie con la coma móvil">
                  <UnitTable
                    units={AREA}
                    digits={FARM}
                    comma={state.comma}
                    width={2}
                    y={40}
                    lit={[state.comma]}
                    onComma={(k) => setState((s) => ({ ...s, comma: k, checked: false }))}
                  />
                  <text x={240} y={250} textAnchor="middle" fontSize={26} fontWeight={600} fill={solved ? C.tangent : C.ink}>
                    {readTable(FARM, state.comma, 2)} {AREA[state.comma]}
                  </text>
                </svg>
                <p className="nb-caption">Gris: los ceros que aparecen al mover la coma, de dos en dos.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
