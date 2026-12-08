"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { Abaco } from "../interactivos/Abaco";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { LinePoint, Mark, nat, NumberLine } from "./shared";

type State = { n: number; r: number; checked: boolean };
const INITIAL: State = { n: 24630, r: 24800, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    n: Math.round(num(s.n, 24630, 24000, 25000)),
    r: Math.round(num(s.r, 24800, 24700, 25100) / 100) * 100,
    checked: s.checked === true,
  };
};

/** Redondeo a un orden: si la primera cifra que se quita es 5 o más, se sube. */
export const roundTo = (n: number, order: number) => Math.round(n / order) * order;

/** Reto: R tiene que quedar en el redondeo de 24 963 a las centenas. */
export function checkRounding(r: number) {
  if (r === 25000)
    return {
      ok: true,
      message:
        "Conseguido: 24 963 está a 37 de 25 000 y a 63 de 24 900. La centena sube de 9 a 10 y «se lleva una» a los millares.",
    };
  if (r === 24900)
    return {
      ok: false,
      message: "R está en 24 900, la centena de abajo. Mira la cifra de las decenas: es un 6, así que se sube.",
    };
  return {
    ok: false,
    message: `R está en ${nat(r)}. El redondeo es la centena más cercana a 24 963: busca la marca grande que tenga más cerca.`,
  };
}

/* ── Jeroglíficos egipcios, dibujados con trazos sencillos ── */
function Glyph({ kind, x, y }: { kind: 1 | 10 | 100 | 1000; x: number; y: number }) {
  const ink = { stroke: C.ink, strokeWidth: 2.4, fill: "none", strokeLinecap: "round" as const };
  if (kind === 1) return <line x1={x} x2={x} y1={y - 15} y2={y + 15} {...ink} />;
  if (kind === 10) return <path d={`M${x - 9},${y + 15} V${y - 3} A9,10 0 0 1 ${x + 9},${y - 3} V${y + 15}`} {...ink} />;
  if (kind === 100)
    return (
      <path
        d={`M${x - 2},${y + 15} V${y - 2} M${x - 2},${y - 2} a9,9 0 1 1 9,-9 a5,5 0 1 1 -5,-5`}
        {...ink}
      />
    );
  return (
    <path
      d={`M${x},${y + 15} V${y - 6} M${x},${y - 6} q-11,-4 -9,-13 q6,2 9,9 q3,-7 9,-9 q2,9 -9,13 M${x - 9},${y + 15} h18`}
      {...ink}
    />
  );
}

const EGYPT: { kind: 1 | 10 | 100 | 1000; count: number; name: string }[] = [
  { kind: 1000, count: 1, name: "flor de loto · 1 000" },
  { kind: 100, count: 4, name: "espiral · 100" },
  { kind: 10, count: 3, name: "arco · 10" },
  { kind: 1, count: 5, name: "trazo · 1" },
];

const ROMAN: { letters: { l: string; v: number; minus?: boolean }[]; total: number }[] = [
  { letters: [{ l: "X", v: 10 }, { l: "I", v: 1, minus: true }, { l: "V", v: 5 }], total: 14 },
  { letters: [{ l: "X", v: 10, minus: true }, { l: "C", v: 100 }], total: 90 },
  {
    letters: [
      { l: "M", v: 1000 },
      { l: "C", v: 100 },
      { l: "C", v: 100 },
      { l: "L", v: 50 },
      { l: "X", v: 10 },
      { l: "X", v: 10 },
      { l: "X", v: 10 },
    ],
    total: 1280,
  },
];

const ORDERS = ["DM", "UM", "C", "D", "U"];

export default function N01Numeracion() {
  const [state, setState] = useNotebookState("n1e-01", INITIAL, validate);
  const result = state.checked ? checkRounding(state.r) : null;

  const pages: NotebookPage[] = [
    {
      title: "Egipto: símbolos que se suman",
      beats: 3,
      tutor: {
        say: ["Un sistema de numeración son unos símbolos y unas reglas para combinarlos. En Egipto la regla era sumar."],
        doubts: [
          {
            id: "aditivo",
            label: "¿Qué es un sistema aditivo?",
            message: "El número es la suma de lo que vale cada símbolo.",
            detail: ["El orden en que se dibujan da igual: solo cuenta cuántos hay de cada clase."],
          },
          {
            id: "muchos",
            label: "¿Por qué hacen falta tantos símbolos?",
            message: "Porque no hay posiciones: para un 9 se repite el trazo nueve veces.",
            detail: ["Por eso 999 necesita 9 + 9 + 9 = 27 símbolos."],
          },
        ],
      },
    },
    {
      title: "Roma: sumar y, a veces, restar",
      beats: 3,
      tutor: {
        say: ["Las letras se suman de izquierda a derecha, salvo cuando una menor va delante de una mayor: entonces resta."],
        doubts: [
          {
            id: "cuando",
            label: "¿Cuándo resta una letra?",
            message: "Solo I, X y C, y solo delante de las dos letras siguientes.",
            detail: ["I delante de V o X; X delante de L o C; C delante de D o M."],
          },
          {
            id: "cuatro",
            label: "¿Por qué 4 es IV y no IIII?",
            message: "Ninguna letra se repite más de tres veces seguidas.",
          },
        ],
      },
    },
    {
      title: "Diez forman uno",
      beats: 3,
      tutor: {
        say: ["Nuestro sistema solo tiene diez cifras. La regla que lo sostiene es el canje: diez de un orden forman uno del siguiente."],
        doubts: [
          {
            id: "origen",
            label: "¿De dónde viene?",
            message: "Nació en la India hacia el siglo VII y llegó a Europa a través de los árabes.",
          },
        ],
      },
    },
    {
      title: "El valor lo da el lugar",
      beats: 3,
      tutor: {
        say: ["En 35 318 hay dos treses, pero no valen lo mismo: depende de la columna en la que están."],
        doubts: [
          {
            id: "cero",
            label: "¿Para qué sirve el 0?",
            message: "Ocupa las columnas vacías y mantiene cada cifra en su sitio.",
            detail: ["Sin el 0, 305, 35 y 3 050 se escribirían igual."],
          },
        ],
      },
    },
    {
      title: "Redondear",
      beats: 3,
      tutor: {
        say: ["Redondear es cambiar un número por el más cercano que acaba en ceros. Se gana claridad y se pierde precisión."],
        doubts: [
          {
            id: "regla",
            label: "¿Cómo sé si subo o bajo?",
            message: "Mira la primera cifra que vas a quitar: si es 5 o más, se sube; si es menor, se queda.",
          },
          {
            id: "mitad",
            label: "¿Y si está justo en la mitad?",
            message: "Con un 5 se sube: 24 500 redondea a 25 000.",
          },
        ],
      },
    },
    {
      title: "Reto: redondea a las centenas",
      done: result?.ok === true,
      tutor: {
        say: ["Lleva R a la centena más cercana a 24 963."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Las centenas cercanas son 24 900 y 25 000. ¿A cuál le falta menos?",
            detail: ["La cifra de las decenas es un 6: 6 ≥ 5, se sube."],
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-01"
      title="Origen de los números y redondeo"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · sistema aditivo">Egipto: símbolos que se suman</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Un <strong>sistema de numeración</strong> son unos símbolos y las reglas para combinarlos.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <p>Los egipcios tenían un símbolo para 1, otro para 10, otro para 100 y otro para 1 000.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada símbolo se repite las veces necesarias y se suman todos:</p>
                    <Formula tex={String.raw`1\,000 + 4\cdot100 + 3\cdot10 + 5 = 1\,435`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">No hay posiciones: para escribir 999 hacen falta 9 + 9 + 9 = 27 símbolos.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El número 1 435 en jeroglíficos egipcios">
                    {EGYPT.map((g, i) => (
                      <g key={g.kind}>
                        <Glyph kind={g.kind} x={60} y={50 + i * 46} />
                        <text x={90} y={56 + i * 46} fontSize={14} fill={C.muted}>
                          {g.name}
                        </text>
                      </g>
                    ))}
                    {beat >= 1 && (
                      <g>
                        <rect x={240} y={52} width={220} height={196} rx={8} fill="#f5d85a22" stroke="#e7c749" />
                        {EGYPT.flatMap((g, i) =>
                          Array.from({ length: g.count }, (_, k) => (
                            <Glyph key={`${i}-${k}`} kind={g.kind} x={264 + k * 30} y={84 + i * 44} />
                          )),
                        )}
                        <text x={350} y={280} textAnchor="middle" fontSize={22} fontWeight={600} fill={C.ink}>
                          {nat(1435)}
                        </text>
                      </g>
                    )}
                  </svg>
                  <p className="nb-caption">Izquierda: los cuatro símbolos. Recuadro: el número 1 435.</p>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · sumar y restar letras">Roma: sumar y, a veces, restar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1 000.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Se lee de izquierda a derecha. Si la letra siguiente es mayor, la actual <strong>resta</strong>; si no, suma.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Solo restan I, X y C: I delante de V o X; X delante de L o C; C delante de D o M.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Ninguna letra se repite más de tres veces seguidas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres números romanos con el valor de cada letra">
                    {ROMAN.map((row, i) => {
                      const y = 50 + i * 95;
                      const on = beat >= i;
                      return (
                        <g key={i} opacity={on ? 1 : 0.15}>
                          {row.letters.map((l, k) => (
                            <g key={k}>
                              <rect x={20 + k * 44} y={y - 26} width={38} height={40} rx={4} fill={l.minus ? "#b34e4915" : "#264e8210"} stroke={l.minus ? C.derivative : "#264e8244"} />
                              <text x={39 + k * 44} y={y + 3} textAnchor="middle" fontSize={24} fontFamily="serif" fill={C.ink}>
                                {l.l}
                              </text>
                              <text x={39 + k * 44} y={y + 34} textAnchor="middle" fontSize={13} fill={l.minus ? C.derivative : C.muted}>
                                {l.minus ? `−${nat(l.v)}` : `+${nat(l.v)}`}
                              </text>
                            </g>
                          ))}
                          <text x={340} y={y + 6} fontSize={24} fontWeight={600} fill={C.ink}>
                            = {nat(row.total)}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                  <p className="nb-caption">En rojo, las letras que restan.</p>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          // Ábaco: 9 unidades → la décima no cabe y viaja a las decenas → 1 decena y 0 unidades.
          return (
            <>
              <PageHeading eyebrow="Explicar · el canje">Diez forman uno</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">El sistema decimal usa solo diez cifras: 0, 1, 2, 3, 4, 5, 6, 7, 8 y 9.</p>
                  <Reveal at={0} beat={beat}>
                    <p>En la varilla de las unidades caben hasta 9 bolas: la cifra 9.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al añadir una más hay 10, y ninguna cifra sola escribe el 10.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Se cambian por <strong>una</strong> bola en la varilla siguiente: 10 unidades = 1 decena. El número se escribe 10.</p>
                    <Note tone="green">10 unidades = 1 decena · 10 decenas = 1 centena · 10 centenas = 1 millar.</Note>
                    <p className="nb-caption">Pulsa una varilla para añadir bolas y mira cuándo hay canje.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Ábaco con el canje de diez unidades por una decena" data-notebook-interactive="true">
                    <Abaco
                      value={beat >= 2 ? { c: 0, d: 1, u: 0 } : { c: 0, d: 0, u: 9 }}
                      carry={beat === 1}
                      interactive={beat >= 2}
                    />
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 3) {
          const digits = [3, 5, 3, 1, 8];
          const lit = beat === 0 ? 1 : beat === 1 ? 2 : -1;
          return (
            <>
              <PageHeading eyebrow="Explicar · sistema posicional">El valor lo da el lugar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">En el sistema decimal, cada cifra vale según la columna que ocupa.</p>
                  <Reveal at={0} beat={beat}>
                    <p>En 35 318, el primer 3 está en las decenas de millar: vale 30 000.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El segundo 3 está en las centenas: vale solo 300.</p>
                    <Formula tex={String.raw`35\,318 = 30\,000 + 5\,000 + 300 + 10 + 8`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">El 0 ocupa las columnas vacías: 305, 3 050 y 35 son números distintos.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de órdenes con el número 35 318">
                    {ORDERS.map((o, i) => (
                      <g key={o}>
                        <rect x={40 + i * 82} y={30} width={76} height={34} fill="#264e8210" />
                        <text x={78 + i * 82} y={53} textAnchor="middle" fontSize={15} fill={C.muted}>
                          {o}
                        </text>
                        {beat < 2 && (
                          <>
                            <rect x={40 + i * 82} y={68} width={76} height={60} fill={(lit === 1 && i === 0) || (lit === 2 && i === 2) ? "#f5d85a55" : "#fffef7"} stroke="#264e8233" />
                            <text x={78 + i * 82} y={110} textAnchor="middle" fontSize={34} fill={C.ink}>
                              {digits[i]}
                            </text>
                          </>
                        )}
                      </g>
                    ))}
                    {beat === 0 && <text x={78} y={168} textAnchor="middle" fontSize={18} fontWeight={600} fill={C.secant}>30 000</text>}
                    {beat === 1 && <text x={242} y={168} textAnchor="middle" fontSize={18} fontWeight={600} fill={C.secant}>300</text>}
                    {beat === 2 &&
                      [
                        { n: "305", d: ["", "", "3", "0", "5"] },
                        { n: "3 050", d: ["", "3", "0", "5", "0"] },
                        { n: "35", d: ["", "", "", "3", "5"] },
                      ].map((row, r) => (
                        <g key={r}>
                          {row.d.map((d, i) => (
                            <g key={i}>
                              <rect x={40 + i * 82} y={70 + r * 72} width={76} height={60} fill="#fffef7" stroke="#264e8233" />
                              <text x={78 + i * 82} y={111 + r * 72} textAnchor="middle" fontSize={30} fill={d === "0" ? C.derivative : C.ink}>
                                {d}
                              </text>
                            </g>
                          ))}
                        </g>
                      ))}
                  </svg>
                  <p className="nb-caption">DM: decenas de millar · UM: unidades de millar · C · D · U.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 4) {
          const n = state.n;
          const r = roundTo(n, 1000);
          return (
            <>
              <PageHeading eyebrow="Explicar · redondeo">Redondear</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Redondear a los millares es cambiar el número por el millar más cercano.</p>
                  <Reveal at={0} beat={beat}>
                    <p>{nat(n)} está entre 24 000 y 25 000.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La mitad del tramo es 24 500. Lo que está a la derecha de la mitad sube; lo que está a la izquierda, baja.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      {nat(n)} redondea a <strong>{nat(r)}</strong>. Mueve N y mira cuándo cambia.
                    </p>
                    <Note tone="green">Regla: si la primera cifra que se quita es 5 o más, se sube.</Note>
                  </Reveal>
                </div>
                <div>
                  <NumberLine label="Recta de 24 000 a 25 000" min={24000} max={25000} tick={100} every={5}>
                    {(line) => (
                      <>
                        {beat >= 1 && (
                          <line x1={line.x(24500)} x2={line.x(24500)} y1={line.y - 60} y2={line.y + 8} stroke={C.muted} strokeDasharray="4 4" />
                        )}
                        {beat >= 2 && (
                          <>
                            <line x1={line.x(n)} x2={line.x(r)} y1={line.y + 50} y2={line.y + 50} stroke={C.tangent} strokeWidth={3} />
                            <Mark line={line} at={r} color={C.tangent} />
                          </>
                        )}
                        <text
                          x={line.x(n)}
                          y={beat >= 1 && Math.abs(n - 24500) < 120 ? line.y - 68 : line.y - 22}
                          textAnchor={n > 24800 ? "end" : n < 24200 ? "start" : "middle"}
                          fontSize={15}
                          fontWeight={600}
                          fill={C.point}
                        >
                          N = {nat(n)}
                        </text>
                        <LinePoint line={line} at={n} name="N" step={1} onMove={(v) => setState((s) => ({ ...s, n: v }))} />
                      </>
                    )}
                  </NumberLine>
                  <p className="nb-caption">Línea discontinua: la mitad. Verde: el millar al que redondea.</p>
                </div>
              </div>
            </>
          );
        }
        const r = state.r;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Redondea a las centenas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Lleva R al redondeo de 24 963 a las centenas.</p>
                <p className="nb-caption">R salta de centena en centena.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <NumberLine label="Reto: recta de 24 700 a 25 100" min={24700} max={25100} tick={10} every={10}>
                  {(line) => (
                    <>
                      <Mark line={line} at={24963} label="24 963" color={C.secant} />
                      {solved && (
                        <line x1={line.x(24963)} x2={line.x(25000)} y1={line.y + 50} y2={line.y + 50} stroke={C.tangent} strokeWidth={3} />
                      )}
                      <text x={line.x(r)} y={line.y - 18} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.point}>
                        R
                      </text>
                      <LinePoint
                        line={line}
                        at={r}
                        name="R"
                        step={100}
                        onMove={(v) => setState((s) => ({ ...s, r: v, checked: false }))}
                      />
                    </>
                  )}
                </NumberLine>
                <p className="nb-caption">Naranja: el número. Las marcas pequeñas van de 10 en 10.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
