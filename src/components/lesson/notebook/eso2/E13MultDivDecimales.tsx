"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { nat } from "../naturales-1eso/shared";

/** Número m / 10^d multiplicado por 10^k, escrito con coma decimal. */
export function shifted(m: number, d: number, k: number) {
  const e = d - k;
  if (e <= 0) return nat(m * 10 ** -e);
  const s = String(m).padStart(e + 1, "0");
  return `${s.slice(0, -e)},${s.slice(-e)}`;
}

/** Reto: 7,5 : 0,25 sin decimales en el divisor. */
const DIVIDEND = { m: 75, d: 1 },
  DIVISOR = { m: 25, d: 2 };
const STOPS = ["× 1", "× 10", "× 100", "× 1000"];
const TX = 150,
  TW = 90;

type State = { ka: number; kd: number; checked: boolean };
const INITIAL: State = { ka: 0, kd: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { ka: Math.round(num(s.ka, 0, 0, 3)), kd: Math.round(num(s.kd, 0, 0, 3)), checked: s.checked === true };
};

export function checkShift(ka: number, kd: number) {
  if (kd < DIVISOR.d) return { ok: false, message: `El divisor, ${shifted(DIVISOR.m, DIVISOR.d, kd)}, todavía tiene decimales.` };
  if (ka !== kd) return { ok: false, message: `Has multiplicado el dividendo ${STOPS[ka]!.replace("× ", "por ")} y el divisor ${STOPS[kd]!.replace("× ", "por ")}: así el cociente cambia.` };
  return { ok: true, message: `Conseguido: ${shifted(DIVIDEND.m, DIVIDEND.d, ka)} : ${shifted(DIVISOR.m, DIVISOR.d, kd)} = 30. Los dos por lo mismo: el cociente no cambia.` };
}

export default function E13MultDivDecimales() {
  const [state, setState] = useNotebookState("n2e-13", INITIAL, validate);
  const result = state.checked ? checkShift(state.ka, state.kd) : null;

  const pages: NotebookPage[] = [
    {
      title: "Multiplicar decimales",
      beats: 2,
      tutor: { say: ["Se multiplica como si no hubiera comas, y el resultado lleva tantos decimales como los dos factores juntos."], doubts: [{ id: "por", label: "¿Por qué se suman?", message: "Décimas por décimas dan centésimas: 0,1 · 0,1 = 0,01." }] },
    },
    {
      title: "Por 10, 100, 1 000",
      beats: 4,
      tutor: { say: ["Multiplicar por 10 mueve la coma un lugar a la derecha; por 100, dos."], doubts: [{ id: "ceros", label: "¿Y si se acaban las cifras?", message: "Se añaden ceros: 2,5 · 100 = 250." }] },
    },
    {
      title: "Dividir entre un decimal",
      beats: 2,
      tutor: { say: ["Dividir es ver cuántas veces cabe el divisor. Si los dos se multiplican por lo mismo, el cociente no cambia."], doubts: [{ id: "por", label: "¿Por qué no cambia?", message: "Porque cuántas veces cabe 0,5 en 7,5 es lo mismo que cuántas veces cabe 5 en 75." }] },
    },
    {
      title: "Divisor decimal, paso a paso",
      tutor: { say: ["Lo importante es que el divisor quede sin coma. El dividendo puede tener coma o no."], doubts: [{ id: "dividendo", label: "¿Y si el dividendo tiene coma?", message: "No pasa nada: se divide normal y se pone la coma en el cociente al bajar la primera cifra decimal." }] },
    },
    {
      title: "Quitar la coma del divisor",
      done: result?.ok === true,
      tutor: { say: ["Mueve las comas de 7,5 : 0,25 para que el divisor quede sin decimales y el cociente no cambie."], doubts: [{ id: "pista", label: "Dame una pista", message: "0,25 tiene dos decimales: hay que multiplicar por 100. Y al dividendo, lo mismo." }] },
    },
  ];

  return (
    <Notebook lessonId="n2e-13" title="Multiplicación y división de decimales" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const u = 90,
            x0 = 80,
            y0 = 60;
          return (
            <>
              <PageHeading eyebrow="Explicar · un rectángulo">Multiplicar decimales</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>2,5 · 1,2 es el área de un rectángulo de 2,5 por 1,2. Cada cuadradito es una centésima.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Hay 25 · 12 = 300 cuadraditos: 300 centésimas.</p>
                    <Formula tex="2{,}5 \cdot 1{,}2 = 3{,}00 = 3" />
                    <Note tone="green">Un decimal y un decimal: dos decimales en el resultado.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectángulo de 2,5 por 1,2">
                    {beat >= 1 &&
                      Array.from({ length: 26 }, (_, i) => (
                        <line key={`v${i}`} x1={x0 + (i * u) / 10} x2={x0 + (i * u) / 10} y1={y0} y2={y0 + 1.2 * u} stroke={C.curve} strokeOpacity={0.3} />
                      ))}
                    {beat >= 1 &&
                      Array.from({ length: 13 }, (_, i) => (
                        <line key={`h${i}`} x1={x0} x2={x0 + 2.5 * u} y1={y0 + (i * u) / 10} y2={y0 + (i * u) / 10} stroke={C.curve} strokeOpacity={0.3} />
                      ))}
                    <rect x={x0} y={y0} width={2.5 * u} height={1.2 * u} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2.4} />
                    {[1, 2].map((i) => (
                      <line key={i} x1={x0 + i * u} x2={x0 + i * u} y1={y0} y2={y0 + 1.2 * u} stroke={C.ink} strokeWidth={1.4} />
                    ))}
                    <line x1={x0} x2={x0 + 2.5 * u} y1={y0 + u} y2={y0 + u} stroke={C.ink} strokeWidth={1.4} />
                    <text x={x0 + 1.25 * u} y={y0 + 1.2 * u + 26} textAnchor="middle" fontSize={15} fill={C.ink}>
                      2,5
                    </text>
                    <text x={x0 - 10} y={y0 + 0.6 * u + 5} textAnchor="end" fontSize={15} fill={C.ink}>
                      1,2
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          // Tabla de órdenes: la coma (raya roja) se queda quieta y las cifras de 3,47 saltan a la izquierda.
          const orders = ["UM", "C", "D", "U", "d", "c"];
          const k = Math.min(beat, 3);
          const digits = ["3", "4", "7"];
          const value = ["3,47", "34,7", "347", "3 470"][k]!;
          const cw = 70,
            tx = 30;
          const cx = (i: number) => tx + i * cw + cw / 2;
          return (
            <>
              <PageHeading eyebrow="Explicar · mover la coma">Por 10, 100, 1 000</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>3,47: un 3 en las unidades, un 4 en las décimas y un 7 en las centésimas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por 10, cada cifra pasa a la columna de la izquierda: 34,7.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Por 100, dos columnas: 347.</p>
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <p>Por 1 000, tres columnas. Las unidades quedan vacías y se escribe un 0: 3 470.</p>
                    <Note tone="green">Por 10, 100, 1 000, la coma se mueve 1, 2 o 3 lugares a la derecha.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={`Tabla de órdenes con ${value}`}>
                    {orders.map((o, i) => (
                      <g key={o}>
                        <rect x={tx + i * cw + 2} y={60} width={cw - 4} height={30} fill="#264e8210" />
                        <text x={cx(i)} y={81} textAnchor="middle" fontSize={15} fill={C.muted}>
                          {o}
                        </text>
                        <rect x={tx + i * cw + 2} y={94} width={cw - 4} height={70} fill="#fffef7" stroke="#264e8233" />
                      </g>
                    ))}
                    <line x1={tx + 4 * cw} x2={tx + 4 * cw} y1={54} y2={170} stroke={C.derivative} strokeWidth={3} />
                    {digits.map((d, i) => (
                      <text key={i} x={cx(3 + i - k)} y={142} textAnchor="middle" fontSize={36} fill={C.curve}>
                        {d}
                      </text>
                    ))}
                    {k === 3 && (
                      <text x={cx(3)} y={142} textAnchor="middle" fontSize={36} fill={C.muted}>
                        0
                      </text>
                    )}
                    <text x={240} y={236} textAnchor="middle" fontSize={26} fontWeight={600} fill={C.ink}>
                      {k === 0 ? "3,47" : `3,47 · ${["", "10", "100", "1 000"][k]} = ${value}`}
                    </text>
                  </svg>
                  <p className="nb-caption">La raya roja es la coma: las cifras se mueven y ella se queda.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const u = 52,
            x0 = 30;
          return (
            <>
              <PageHeading eyebrow="Explicar · cuántas veces cabe">Dividir entre un decimal</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>7,5 : 0,5: ¿cuántos trozos de 0,5 caben en 7,5? 15.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si se cuenta en décimas, la barra mide 75 y cada trozo, 5. Los dos se han multiplicado por 10 y siguen cabiendo 15 trozos:</p>
                    <Formula tex="7{,}5 : 0{,}5 = 75 : 5 = 15" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="7,5 partido en trozos de 0,5">
                    {Array.from({ length: 15 }, (_, i) => (
                      <rect key={i} x={x0 + (i * u) / 2} y={130} width={u / 2} height={50} fill={i % 2 ? `${C.curve}55` : `${C.curve}22`} stroke={C.curve} />
                    ))}
                    {Array.from({ length: 8 }, (_, i) => (
                      <text key={i} x={x0 + i * u} y={206} textAnchor="middle" fontSize={12} fill={C.muted}>
                        {beat >= 1 ? i * 10 : i}
                      </text>
                    ))}
                    <text x={x0 + 7.5 * u} y={224} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                      {beat >= 1 ? "75" : "7,5"}
                    </text>
                    <text x={x0 + u / 4} y={120} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                      {beat >= 1 ? "5" : "0,5"}
                    </text>
                    <text x={240} y={90} textAnchor="middle" fontSize={16} fill={C.ink}>
                      15 trozos
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar · el divisor sin coma">Divisor decimal, paso a paso</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>12 : 0,75. El divisor tiene dos cifras decimales.</p>
                  <p>Se multiplican los dos números por 100: el divisor queda sin coma y el cociente no cambia.</p>
                  <Note tone="blue">Si al dividendo le faltan cifras, se añaden ceros.</Note>
                </div>
                <div>
                  <WorkedSteps
                    id="n2e-13-divisor"
                    steps={[
                      { tex: String.raw`12 : 0{,}75`, reason: "0,75 tiene dos decimales: hay que multiplicar por 100." },
                      { tex: String.raw`(12 \cdot 100) : (0{,}75 \cdot 100)`, reason: "Los dos por lo mismo: el cociente no cambia." },
                      { tex: String.raw`1\,200 : 75`, reason: "12 no tiene coma: se le añaden dos ceros." },
                      { tex: String.raw`1\,200 : 75 = 16`, reason: "Ya es una división entre naturales." },
                      { tex: String.raw`16 \cdot 0{,}75 = 12`, reason: "Comprobación: el cociente por el divisor da el dividendo." },
                    ]}
                  />
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const row = (key: "ka" | "kd", y: number, label: string, m: number, d: number) => (
          <g>
            <text x={40} y={y - 40} fontSize={14} fill={C.muted}>
              {label}
            </text>
            <text x={40} y={y - 6} fontSize={30} fill={solved ? C.tangent : C.ink}>
              {shifted(m, d, state[key])}
            </text>
            <line x1={TX} x2={TX + 3 * TW} y1={y + 40} y2={y + 40} stroke={C.muted} strokeWidth={2} />
            {STOPS.map((s, i) => (
              <g key={s}>
                <line x1={TX + i * TW} x2={TX + i * TW} y1={y + 34} y2={y + 46} stroke={C.muted} strokeWidth={2} />
                <text x={TX + i * TW} y={y + 66} textAnchor="middle" fontSize={12} fill={C.muted}>
                  {s}
                </text>
              </g>
            ))}
            <DraggablePoint
              x={TX + state[key] * TW}
              y={y + 40}
              label={`Mover la coma de ${label}`}
              color={solved ? C.tangent : C.point}
              step={TW}
              onMove={(mx) => setState((s) => ({ ...s, [key]: Math.max(0, Math.min(3, Math.round((mx - TX) / TW))), checked: false }))}
            />
          </g>
        );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Quitar la coma del divisor</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">7,5 : 0,25. Mueve las comas para que el divisor quede sin decimales y el cociente no cambie.</p>
                <p className="nb-caption">Cada salto a la derecha multiplica por 10.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: dividendo y divisor con comas que se mueven">
                  {row("ka", 80, "dividendo", DIVIDEND.m, DIVIDEND.d)}
                  {row("kd", 230, "divisor", DIVISOR.m, DIVISOR.d)}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
