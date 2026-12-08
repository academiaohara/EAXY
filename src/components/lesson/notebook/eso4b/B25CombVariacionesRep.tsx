"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Tap } from "../eso4a/probabilidad-dibujo";
import { checkBanderas } from "./comb";

export { checkBanderas };

const N = 8;
const STRIPES = 3;
const COLORS = ["#e74c3c", "#3498db"];

type State = { flags: number[][]; checked: boolean };
const blank = () => Array.from({ length: N }, () => Array(STRIPES).fill(0) as number[]);
const INITIAL: State = { flags: blank(), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const flags = blank().map((f, i) => f.map((_, j) => (Array.isArray(s.flags?.[i]) && s.flags[i][j] === 1 ? 1 : 0)));
  return { flags, checked: s.checked === true };
};

/** Bandera de franjas horizontales. */
function Flag({ x, y, stripes, w = 90, h = 66, onTap, name }: { x: number; y: number; stripes: number[]; w?: number; h?: number; onTap?: (j: number) => void; name?: string }) {
  const sh = h / stripes.length;
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={y + h + 30} stroke={C.ink} strokeWidth={2} pointerEvents="none" />
      {stripes.map((c, j) => {
        const r = <rect x={x} y={y + j * sh} width={w} height={sh} fill={COLORS[c]} stroke="#fff" strokeWidth={1} />;
        return onTap ? (
          <Tap key={j} label={`${name}, franja ${j + 1}`} pressed={c === 1} onTap={() => onTap(j)}>
            {r}
          </Tap>
        ) : (
          <g key={j} pointerEvents="none">
            {r}
          </g>
        );
      })}
    </g>
  );
}

export default function B25CombVariacionesRep() {
  const [state, setState] = useNotebookState("n4b-25", INITIAL, validate);
  const result = state.checked ? checkBanderas(state.flags) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Un modelo general",
      beats: 3,
      tutor: {
        say: ["Con m elementos se forman tiras ordenadas de n, pudiendo repetir: son variaciones con repetición."],
        doubts: [{ id: "potencia", label: "¿Por qué una potencia?", message: "Cada uno de los n lugares tiene las mismas m opciones: m · m · … · m, n veces." }],
      },
    },
    {
      title: "Números con cifras impares",
      beats: 3,
      tutor: {
        say: ["Las cifras impares son 1, 3, 5, 7 y 9; en un número de 4 cifras se pueden repetir."],
        doubts: [{ id: "orden", label: "¿Importa el orden?", message: "Sí: 1357 y 7531 son números distintos." }],
      },
    },
    {
      title: "Bytes y dados",
      beats: 3,
      tutor: {
        say: ["Un byte son 8 dígitos 0 o 1; un dado lanzado 4 veces da tiras de 4 números del 1 al 6."],
        doubts: [{ id: "crece", label: "¿Por qué salen tan grandes?", message: "Las potencias crecen muy deprisa: cada lugar más multiplica por m." }],
      },
    },
    {
      title: "Reto: ocho banderas",
      done: solved,
      tutor: {
        say: ["Cada bandera tiene 3 franjas, rojas o azules. Toca las franjas para cambiar su color hasta que no haya dos banderas iguales."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Ordénalas: primero las que no tienen azul, luego las de una franja azul, luego las de dos…" }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-25" title="Variaciones con repetición" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · tiras con repetición">Un modelo general</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Banderas de 3 franjas con 7 colores, que se pueden repetir.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Cada franja admite los 7 colores.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="7 \cdot 7 \cdot 7 = 7^3 = 343" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="VR_{m,n} = m^n" />
                    <Note tone="green">m elementos para elegir, n lugares que rellenar.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Bandera de tres franjas con siete colores para cada una">
                    {[0, 1, 2].map((j) =>
                      ["#e74c3c", "#e67e22", "#f1c40f", "#2ecc71", "#3498db", "#9b59b6", "#34495e"].map((c, k) => (
                        <rect key={`${j}${k}`} x={250 + k * 28} y={70 + j * 60} width={22} height={40} rx={3} fill={beat >= 0 ? c : "#ddd"} opacity={0.85} />
                      )),
                    )}
                    <line x1={60} y1={60} x2={60} y2={290} stroke={C.ink} strokeWidth={2} />
                    {[0, 1, 2].map((j) => (
                      <g key={j}>
                        <rect x={60} y={60 + j * 60} width={150} height={60} fill="#fff" stroke={C.ink} />
                        <text x={135} y={96 + j * 60} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.point}>
                          {beat >= 1 ? "7" : "?"}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · un ejemplo">Números con cifras impares</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">¿Cuántos números de 4 cifras se forman solo con cifras impares?</p>
                  <Reveal at={0} beat={beat}>
                    <p>m = 5 cifras (1, 3, 5, 7, 9) y n = 4 lugares.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="VR_{5,4} = 5^4 = 625" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Con 7 colores y 3 franjas era al revés: m = 7, n = 3. No los confundas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro casillas con cinco cifras posibles cada una">
                    {[0, 1, 2, 3].map((i) => (
                      <g key={i}>
                        <rect x={50 + i * 100} y={110} width={80} height={80} rx={8} fill="#fff" stroke={C.curve} strokeWidth={2} />
                        <text x={90 + i * 100} y={162} textAnchor="middle" fontSize={30} fontWeight={700} fill={C.curve}>
                          {["1", "3", "5", "7"][i]}
                        </text>
                        {beat >= 1 && (
                          <text x={90 + i * 100} y={220} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.point}>
                            5
                          </text>
                        )}
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · más casos">Bytes y dados</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Dos casos del mismo modelo:</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\text{byte: } VR_{2,8} = 2^8 = 256" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\text{dado 4 veces: } VR_{6,4} = 6^4 = 1296" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Reconócelo así: importa el orden y se puede repetir.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un byte de ocho dígitos">
                    {[1, 0, 1, 1, 0, 0, 1, 0].map((d, i) => (
                      <g key={i}>
                        <rect x={40 + i * 52} y={120} width={44} height={60} rx={6} fill={d ? `${C.point}33` : "#fff"} stroke={C.point} />
                        <text x={62 + i * 52} y={160} textAnchor="middle" fontSize={24} fontWeight={700} fill={C.ink}>
                          {d}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Ocho banderas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Toca las franjas para pintarlas de <strong>rojo o azul</strong> hasta que las <strong>8 banderas sean distintas</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: ocho banderas distintas" data-notebook-interactive="true">
                  {state.flags.map((f, i) => (
                    <Flag
                      key={i}
                      x={24 + (i % 4) * 116}
                      y={30 + Math.floor(i / 4) * 150}
                      stripes={f}
                      name={`Bandera ${i + 1}`}
                      onTap={(j) =>
                        setState((s) => ({
                          flags: s.flags.map((g, a) => (a === i ? g.map((c, b) => (b === j ? 1 - c : c)) : g)),
                          checked: false,
                        }))
                      }
                    />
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
