"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { dec, HundredSquare, Mark, NumberLine } from "./shared";

type State = { cells: number; checked: boolean };
const INITIAL: State = { cells: 20, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { cells: Math.round(num(s.cells, 20, 0, 100)), checked: s.checked === true };
};

/** Reto: sombrear un decimal que esté entre 0,4 y 0,45. */
export function checkBetween(cells: number) {
  const v = dec(cells / 100, 2);
  if (cells > 40 && cells < 45)
    return { ok: true, message: `Conseguido: 0,40 < ${v} < 0,45. Entre dos decimales siempre cabe otro.` };
  if (cells === 40 || cells === 45)
    return { ok: false, message: `${v} es uno de los extremos. Tiene que quedar entre los dos, no encima.` };
  return {
    ok: false,
    message: cells < 40 ? `${v} es menor que 0,4: sombrea más.` : `${v} es mayor que 0,45: sombrea menos.`,
  };
}

export default function N16OrdenesDecimales() {
  const [state, setState] = useNotebookState("n1e-16", INITIAL, validate);
  const result = state.checked ? checkBetween(state.cells) : null;

  const pages: NotebookPage[] = [
    {
      title: "Dividir en diez, y otra vez en diez",
      beats: 3,
      tutor: {
        say: ["Para nombrar trozos más pequeños que la unidad, se parte en diez, y cada trozo otra vez en diez."],
        doubts: [
          {
            id: "milesima",
            label: "¿Y las milésimas?",
            message: "Cada centésima partida en diez: 1 milésima = 0,001.",
          },
        ],
      },
    },
    {
      title: "Leer y comparar",
      beats: 3,
      tutor: {
        say: ["Para comparar, primero la parte entera; si empata, cifra a cifra desde las décimas."],
        doubts: [
          {
            id: "largo",
            label: "¿Más cifras es más grande?",
            message: "No: 5,4 > 5,04. Lo que cuenta es el valor de cada posición.",
          },
          {
            id: "ceros",
            label: "¿Los ceros cambian algo?",
            message: "A la derecha del todo, no: 2,5 = 2,50. Entre la coma y otra cifra, sí: 0,05 ≠ 0,5.",
          },
        ],
      },
    },
    {
      title: "Entre dos decimales hay otro",
      beats: 3,
      tutor: {
        say: ["Si haces zoom en un tramo de la recta y lo partes en diez, aparecen decimales nuevos. No se acaba nunca."],
        doubts: [
          {
            id: "naturales",
            label: "¿Pasa con los naturales?",
            message: "No: entre 5 y 6 no hay ningún natural.",
          },
        ],
      },
    },
    {
      title: "Redondear decimales",
      beats: 3,
      tutor: {
        say: ["Se redondea igual que con naturales: si la primera cifra que se quita es 5 o más, se sube."],
        doubts: [
          {
            id: "cadena",
            label: "¿Puedo redondear por pasos?",
            message: "No: se redondea siempre desde el número original. 4,449 a las décimas es 4,4.",
          },
        ],
      },
    },
    {
      title: "Reto: entre 0,4 y 0,45",
      done: result?.ok === true,
      tutor: {
        say: ["Sombrea una parte del cuadrado que valga más de 0,4 y menos de 0,45."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "0,4 son 4 columnas. 0,45 son 4 columnas y media. Lo que buscas está en medio.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-16"
      title="Los órdenes de unidades decimales"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · décimas y centésimas">Dividir en diez, y otra vez en diez</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">El cuadrado grande es la unidad.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Partido en 10 tiras iguales: cada tira es una <strong>décima</strong>, 0,1.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada tira partida en 10: cada casilla es una <strong>centésima</strong>, 0,01.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Lo sombreado son 3 tiras y 7 casillas:</p>
                    <Formula tex="0{,}37 = 3 \text{ décimas} + 7 \text{ centésimas}" />
                    <Note tone="green">1 = 10 décimas = 100 centésimas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Unidad dividida en décimas y centésimas">
                    <HundredSquare x={110} y={20} size={260} cells={beat === 0 ? 10 : beat === 1 ? 1 : 37} grid={beat === 0 ? "strips" : "cells"} />
                    <text x={240} y={308} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.curve}>
                      {beat === 0 ? "1 décima = 0,1" : beat === 1 ? "1 centésima = 0,01" : "0,37"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · el valor de cada posición">Leer y comparar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      2,375 se lee «dos unidades y trescientas setenta y cinco milésimas». La última cifra da nombre a la parte
                      decimal.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>¿Qué es mayor, 5,4 o 5,04? La parte entera empata. En las décimas: 4 frente a 0.</p>
                    <Formula tex="5{,}4 > 5{,}04" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">Más cifras no significa más valor: 0,4 son 40 centésimas; 0,04, solo 4.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de órdenes y comparación de 0,4 con 0,04">
                    {beat === 0 ? (
                      ["U", "d", "c", "m"].map((o, i) => (
                        <g key={o}>
                          <rect x={70 + i * 90} y={90} width={80} height={34} fill="#264e8210" />
                          <text x={110 + i * 90} y={113} textAnchor="middle" fontSize={16} fill={C.muted}>
                            {o}
                          </text>
                          <rect x={70 + i * 90} y={128} width={80} height={64} fill="#fffef7" stroke="#264e8233" />
                          <text x={110 + i * 90} y={174} textAnchor="middle" fontSize={34} fill={C.ink}>
                            {["2", "3", "7", "5"][i]}
                          </text>
                          {i === 0 && (
                            <text x={155} y={178} textAnchor="middle" fontSize={34} fill={C.derivative}>
                              ,
                            </text>
                          )}
                        </g>
                      ))
                    ) : (
                      <>
                        <HundredSquare x={40} y={40} size={180} cells={40} />
                        <HundredSquare x={260} y={40} size={180} cells={4} color={C.secant} />
                        <text x={130} y={250} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.curve}>
                          0,4
                        </text>
                        <text x={350} y={250} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.secant}>
                          0,04
                        </text>
                      </>
                    )}
                    {beat === 0 && (
                      <text x={240} y={250} textAnchor="middle" fontSize={14} fill={C.muted}>
                        U: unidades · d: décimas · c: centésimas · m: milésimas
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          const zoom = [
            { min: 5, max: 6, tick: 0.1, every: 1, d: 1, lit: [5.2, 5.3] },
            { min: 5.2, max: 5.3, tick: 0.01, every: 1, d: 2, lit: [5.23] },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · zoom en la recta">Entre dos decimales hay otro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Entre 5 y 6 no hay naturales, pero partiendo en diez aparecen 5,1; 5,2; 5,3…</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si se amplía el tramo de 5,2 a 5,3 y se parte otra vez en diez: 5,21; 5,22; 5,23…</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="5{,}2 < 5{,}23 < 5{,}3" />
                    <Note tone="green">Siempre se puede volver a partir: entre dos decimales hay infinitos.</Note>
                  </Reveal>
                </div>
                <div>
                  {zoom.slice(0, beat === 0 ? 1 : 2).map((z, i) => (
                    <NumberLine key={i} label={`Recta de ${dec(z.min, z.d - 1)} a ${dec(z.max, z.d - 1)}`} min={z.min} max={z.max} tick={z.tick} every={z.every} height={150} y={80} fmt={(v) => dec(v, z.d)}>
                      {(line) => (
                        <>
                          {i === 0 && beat >= 1 && (
                            <rect x={line.x(5.2)} y={line.y - 14} width={line.x(5.3) - line.x(5.2)} height={28} fill="#f5d85a55" />
                          )}
                          {i === 1 && beat >= 2 && <Mark line={line} at={5.23} label="5,23" color={C.tangent} />}
                        </>
                      )}
                    </NumberLine>
                  ))}
                  <p className="nb-caption">Abajo: el tramo amarillo de arriba, ampliado.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar · la centésima más cercana">Redondear decimales</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Siete amigos pagan 30 €. La calculadora da 4,2857… € a cada uno.</p>
                  <Reveal at={0} beat={beat}>
                    <p>En dinero se redondea a las centésimas (céntimos). 4,2857 está entre 4,28 y 4,29.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La primera cifra que se quita es un 5: se sube.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="4{,}2857\ldots \approx 4{,}29" />
                    <Note tone="green">Se escribe ≈: es un valor aproximado, no exacto.</Note>
                  </Reveal>
                </div>
                <div>
                  <NumberLine label="Recta de 4,28 a 4,29" min={4.28} max={4.29} tick={0.001} every={5} fmt={(v) => dec(v, 3)}>
                    {(line) => (
                      <>
                        {beat >= 1 && <line x1={line.x(4.285)} x2={line.x(4.285)} y1={line.y - 60} y2={line.y + 8} stroke={C.muted} strokeDasharray="4 4" />}
                        <Mark line={line} at={4.2857} label="4,2857…" color={C.secant} />
                        {beat >= 2 && (
                          <>
                            <line x1={line.x(4.2857)} x2={line.x(4.29)} y1={line.y + 50} y2={line.y + 50} stroke={C.tangent} strokeWidth={3} />
                            <Mark line={line} at={4.29} color={C.tangent} />
                          </>
                        )}
                      </>
                    )}
                  </NumberLine>
                  <p className="nb-caption">Discontinua: la mitad, 4,285. Verde: la centésima más cercana.</p>
                </div>
              </div>
            </>
          );
        const cells = state.cells;
        const size = 250,
          x0 = 60,
          y0 = 30,
          u = size / 10;
        const solved = result?.ok === true;
        const hx = x0 + Math.floor((cells - 1) / 10) * u + u / 2;
        const hy = cells === 0 ? y0 : y0 + (((cells - 1) % 10) + 1) * u;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Entre 0,4 y 0,45</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra S para sombrear una parte de la unidad que sea mayor que 0,4 y menor que 0,45.
                </p>
                <p className="nb-caption">Se sombrea columna a columna, de arriba abajo: cada casilla es 0,01.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: cuadrado de cien casillas">
                  <HundredSquare x={x0} y={y0} size={size} cells={cells} color={solved ? C.tangent : C.curve} />
                  <text x={x0 + size + 30} y={y0 + 130} fontSize={30} fontWeight={600} fill={solved ? C.tangent : C.ink}>
                    {dec(cells / 100, 2)}
                  </text>
                  <DraggablePoint
                    x={cells === 0 ? x0 : hx}
                    y={hy}
                    label="S"
                    color={C.point}
                    step={u}
                    onMove={(px, py) => {
                      const curX = cells === 0 ? x0 : hx;
                      const dx = px - curX;
                      const dy = py - hy;
                      if (Math.abs(dx) < 0.5 && Math.abs(dy) > 0 && Math.abs(dy) <= u + 1) {
                        const next = Math.max(0, Math.min(100, cells + (dy > 0 ? 1 : -1)));
                        setState((s) => ({ ...s, cells: next, checked: false }));
                        return;
                      }
                      const col = Math.max(0, Math.min(9, Math.floor((px - x0) / u)));
                      const row = Math.max(0, Math.min(10, Math.round((py - y0) / u)));
                      const next = Math.max(0, Math.min(100, col * 10 + row));
                      setState((s) => ({ ...s, cells: next, checked: false }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
