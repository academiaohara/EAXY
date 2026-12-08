"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";

const COL = 36,
  GX = 120;

/** Escribe sumandos en columna: cada cifra en su casilla y la coma entre la parte entera y la decimal. */
function Column({ rows, y0, sign, result, zeros = false }: { rows: string[]; y0: number; sign: string; result?: string; zeros?: boolean }) {
  const ints = Math.max(...rows.map((r) => r.split(",")[0]!.length), result ? result.split(",")[0]!.length : 0);
  const decs = Math.max(...rows.map((r) => (r.split(",")[1] ?? "").length));
  const comma = GX + ints * COL;
  const draw = (r: string, y: number, color: string, pad: boolean) => {
    const [i, d = ""] = r.split(",");
    const dd = pad ? d.padEnd(decs, "0") : d;
    return (
      <g key={`${r}-${y}`}>
        {i!.split("").map((c, k) => (
          <text key={`i${k}`} x={comma - (i!.length - k - 0.5) * COL} y={y} textAnchor="middle" fontSize={24} fill={color}>
            {c}
          </text>
        ))}
        {dd && (
          <text x={comma} y={y} textAnchor="middle" fontSize={24} fill={color}>
            ,
          </text>
        )}
        {dd.split("").map((c, k) => (
          <text key={`d${k}`} x={comma + (k + 0.5) * COL} y={y} textAnchor="middle" fontSize={24} fill={k >= d.length ? C.muted : color}>
            {c}
          </text>
        ))}
      </g>
    );
  };
  return (
    <g>
      <line x1={comma} x2={comma} y1={y0 - 30} y2={y0 + rows.length * 40 + (result ? 40 : 0)} stroke={C.secant} strokeDasharray="4 4" />
      {rows.map((r, k) => draw(r, y0 + k * 40, C.ink, zeros))}
      <text x={GX - 40} y={y0 + (rows.length - 1) * 40} fontSize={24} fill={C.ink}>
        {sign}
      </text>
      <line x1={GX - 40} x2={comma + (decs + 0.5) * COL} y1={y0 + (rows.length - 1) * 40 + 14} y2={y0 + (rows.length - 1) * 40 + 14} stroke={C.ink} strokeWidth={2} />
      {result && draw(result, y0 + rows.length * 40 + 8, C.tangent, false)}
    </g>
  );
}

/** Reto: alinear 12,5, 0,375 y 7,08 coma bajo coma. */
export const ADDENDS = ["12,5", "0,375", "7,08"];
const intLen = (s: string) => s.split(",")[0]!.length;

type State = { o: number[]; checked: boolean };
const INITIAL: State = { o: [1, 1, 1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const o = Array.isArray(s.o) && s.o.length === 3 ? s.o.map((v) => Math.round(num(v, 1, 0, 5))) : INITIAL.o;
  return { o, checked: s.checked === true };
};

export function commaColumns(o: number[]) {
  return o.map((v, i) => v + intLen(ADDENDS[i]!));
}

const DEC_ORDERS = ["décimas", "centésimas", "milésimas", "diezmilésimas"];
const INT_ORDERS = ["decenas", "centenas", "unidades de millar", "decenas de millar", "centenas de millar", "unidades de millón"];

export function checkAlign(o: number[]) {
  const cols = commaColumns(o);
  if (cols.every((c) => c === cols[0])) return { ok: true, message: "Conseguido: coma bajo coma. 12,500 + 0,375 + 7,080 = 19,955." };
  const k = cols.findIndex((c) => c !== cols[0]);
  // Columna de 12,5 en la que caen las unidades del sumando k: 0 = unidades, +1 = décimas, −1 = decenas…
  const off = cols[k]! - cols[0]!;
  const order = off > 0 ? DEC_ORDERS[off - 1]! : INT_ORDERS[-off - 1]!;
  return {
    ok: false,
    message: `Las unidades de ${ADDENDS[k]} caen en la columna de las ${order} de ${ADDENDS[0]}: así sumarías cifras de distinto orden. Su coma tiene que quedar justo debajo de la de ${ADDENDS[0]}.`,
  };
}

export default function E12SumaRestaDecimales() {
  const [state, setState] = useNotebookState("n2e-12", INITIAL, validate);
  const result = state.checked ? checkAlign(state.o) : null;

  const pages: NotebookPage[] = [
    {
      title: "Sumar en columna",
      beats: 2,
      tutor: { say: ["Coma bajo coma: así se suman unidades con unidades, décimas con décimas…"], doubts: [{ id: "huecos", label: "¿Y los huecos?", message: "Se pueden rellenar con ceros: 3,1 = 3,10. No cambian el valor." }] },
    },
    {
      title: "Restar en columna",
      beats: 3,
      tutor: { say: ["En la resta, los ceros que faltan son imprescindibles: hay que poder restar cifra a cifra."], doubts: [{ id: "llevar", label: "¿Y si arriba hay menos?", message: "Se pide una unidad a la columna de la izquierda, como con naturales." }] },
    },
    {
      title: "Coma bajo coma",
      done: result?.ok === true,
      tutor: { say: ["Arrastra cada número para poner las comas en la misma columna."], doubts: [{ id: "pista", label: "Dame una pista", message: "12,5 tiene dos cifras enteras; 0,375 y 7,08, una. Las unidades tienen que quedar en la misma columna." }] },
    },
  ];

  return (
    <Notebook lessonId="n2e-12" title="Sumas y restas de decimales" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · coma bajo coma">Sumar en columna</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cuatro amigos juntan 4,35 €, 3,1 €, 6,22 € y 5,3 €. Se escriben con las comas en la misma columna.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los huecos se rellenan con ceros, se suma como con naturales y la coma baja en su sitio: 18,97 €.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Suma de decimales en columna">
                    <Column rows={["4,35", "3,1", "6,22", "5,3"]} y0={60} sign="+" result={beat >= 1 ? "18,97" : undefined} zeros={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · los ceros que faltan">Restar en columna</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Pagas con 20 € una compra de 14,35 €. Coma bajo coma, a 20 le faltan las décimas y las centésimas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se escribe 20 como 20,00: ahora se puede restar cifra a cifra.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Te devuelven 5,65 €.</p>
                    <Note tone="green">Comprobación: 14,35 + 5,65 = 20.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Resta de decimales en columna">
                    <Column rows={["20", "14,35"]} y0={90} sign="−" result={beat >= 2 ? "5,65" : undefined} zeros={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const cols = commaColumns(state.o);
        const x0 = 110;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Coma bajo coma</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Arrastra cada sumando por su punto para colocar las comas en la misma columna.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: tres sumandos que se desplazan">
                  {Array.from({ length: 9 }, (_, c) => (
                    <rect key={c} x={x0 + c * COL} y={40} width={COL - 2} height={170} fill={c % 2 ? "#264e8208" : "#264e8214"} pointerEvents="none" />
                  ))}
                  {ADDENDS.map((a, r) => {
                    const digits = a.replace(",", "").split("");
                    const y = 80 + r * 50;
                    const start = x0 + state.o[r]! * COL;
                    const p = intLen(a);
                    return (
                      <g key={a}>
                        {digits.map((d, k) => (
                          <text key={k} x={start + k * COL + COL / 2} y={y + 9} textAnchor="middle" fontSize={24} fill={C.ink} pointerEvents="none">
                            {d}
                          </text>
                        ))}
                        <text x={start + p * COL} y={y + 12} textAnchor="middle" fontSize={28} fontWeight={700} fill={solved ? C.tangent : C.derivative} pointerEvents="none">
                          ,
                        </text>
                        <DraggablePoint
                          x={start - 18}
                          y={y}
                          label={`Mover ${a}`}
                          color={solved ? C.tangent : C.point}
                          step={COL}
                          onMove={(mx) => setState((s) => ({ o: s.o.map((v, j) => (j === r ? Math.max(0, Math.min(5, Math.round((mx + 18 - x0) / COL))) : v)), checked: false }))}
                        />
                      </g>
                    );
                  })}
                  <line x1={x0} x2={x0 + 9 * COL} y1={224} y2={224} stroke={C.ink} strokeWidth={2} />
                  {solved && (
                    <text x={x0 + cols[0]! * COL} y={262} textAnchor="middle" fontSize={24} fill={C.tangent}>
                      <tspan x={x0 + cols[0]! * COL - 2 * COL + COL / 2}>1</tspan>
                      <tspan x={x0 + cols[0]! * COL - COL + COL / 2}>9</tspan>
                      <tspan x={x0 + cols[0]! * COL}>,</tspan>
                      <tspan x={x0 + cols[0]! * COL + COL / 2}>9</tspan>
                      <tspan x={x0 + cols[0]! * COL + COL + COL / 2}>5</tspan>
                      <tspan x={x0 + cols[0]! * COL + 2 * COL + COL / 2}>5</tspan>
                    </text>
                  )}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
