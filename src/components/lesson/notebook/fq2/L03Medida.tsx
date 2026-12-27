"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, curvedArrow } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { decimalNumber } from "../format";

/** Física y Química 2.º ESO · 01 La actividad científica · 3. Medida, error y cifras significativas. */

/** Regla de 10 a 15 cm con divisiones de milímetro; el lápiz acaba en 12,3 cm. */
export const PENCIL_END = 123; // en milímetros
const R0 = 100; // mm en el borde izquierdo de la regla dibujada
const RX = 40;
const PX = 7.6; // píxeles por milímetro
const mmX = (mm: number) => RX + (mm - R0) * PX;

type State = { mark: number; checked: boolean };
const INITIAL: State = { mark: 140, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const m = typeof s.mark === "number" && Number.isInteger(s.mark) && s.mark >= 100 && s.mark <= 150 ? s.mark : 140;
  return { mark: m, checked: s.checked === true };
};

/** Milímetros a centímetros con una cifra decimal siempre (14,0 cm): la resolución de la regla. */
const cm = (mm: number) => `${Math.floor(mm / 10)},${mm % 10}`;

export function checkReading(mark: number) {
  if (mark === PENCIL_END) return { ok: true, message: "Conseguido: el lápiz mide 12,3 cm. Con una regla de milímetros se escriben tres cifras significativas, ni una más." };
  const d = mark - PENCIL_END;
  return {
    ok: false,
    message: `Tu marca está en ${cm(mark)} cm: ${Math.abs(d)} mm ${d > 0 ? "más allá del final" : "antes del final"} del lápiz. Mira el borde de la punta con los ojos justo encima.`,
  };
}

export default function L03Medida() {
  const [state, setState] = useNotebookState("fq2-03", INITIAL, validate);
  const result = state.checked ? checkReading(state.mark) : null;

  const pages: NotebookPage[] = [
    {
      title: "Ninguna medida es exacta",
      beats: 2,
      tutor: {
        say: ["Al medir siempre hay un error: los instrumentos tienen una resolución limitada."],
        doubts: [{ id: "relativo", label: "¿Para qué el error relativo?", message: "Para comparar: 1 cm de error en un campo de fútbol es poco; en un lápiz, mucho. El relativo lo dice en %." }],
      },
    },
    {
      title: "Repetir y promediar",
      beats: 2,
      tutor: {
        say: ["Al repetir una medida salen valores algo distintos; su media se acerca más al valor verdadero."],
        doubts: [{ id: "cuantas", label: "¿Cuántas veces hay que medir?", message: "Cuantas más, mejor; en el laboratorio escolar suelen bastar tres o cinco." }],
      },
    },
    {
      title: "Cifras significativas",
      beats: 3,
      tutor: {
        say: ["Solo se escriben las cifras que el instrumento permite leer."],
        doubts: [{ id: "ceros", label: "¿Los ceros cuentan?", message: "Los de la izquierda no: 0,0042 tiene dos cifras significativas. Los ceros finales tras la coma sí: 0,50 tiene dos." }],
      },
    },
    {
      title: "Lee la regla",
      done: result?.ok === true,
      tutor: {
        say: ["Coloca la marca donde acaba la punta del lápiz."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cada raya pequeña es un milímetro; las largas, centímetros enteros. Cuenta las rayas desde el 12." }],
      },
    },
  ];

  const ruler = (mark: number | null, solved: boolean) => (
    <g>
      <rect x={RX - 10} y={150} width={50 * PX + 20} height={60} rx={4} fill="#f5e9c8" stroke={C.ink} strokeWidth={1.6} />
      {Array.from({ length: 51 }, (_, i) => {
        const mm = R0 + i;
        const big = mm % 10 === 0;
        const mid = mm % 5 === 0;
        return (
          <g key={i}>
            <line x1={mmX(mm)} x2={mmX(mm)} y1={150} y2={150 + (big ? 22 : mid ? 15 : 9)} stroke={C.ink} strokeWidth={big ? 1.6 : 0.9} />
            {big && (
              <text x={mmX(mm)} y={192} textAnchor="middle" fontSize={14} fill={C.ink}>
                {mm / 10}
              </text>
            )}
          </g>
        );
      })}
      <text x={mmX(150) + 18} y={192} fontSize={12} fill={C.muted}>
        cm
      </text>
      {/* Lápiz desde antes de la regla hasta 12,3 cm */}
      <g transform={`translate(${mmX(PENCIL_END)} 124)`} strokeLinejoin="round">
        <path d="M-76 -12 L0 0 L-76 12 Z" fill="#f3d9aa" stroke={C.ink} />
        <path d="M-21 -3.3 L0 0 L-21 3.3 Z" fill={C.ink} />
        <path d="M-185 -12 H-76 Q-85 -8 -76 -4 Q-85 0 -76 4 Q-85 8 -76 12 H-185" fill={C.secant} stroke={C.ink} />
        <path d="M-185 -4 H-77 V4 H-185" fill="#fff" opacity={0.32} />
      </g>
      {mark !== null && (
        <line x1={mmX(mark)} x2={mmX(mark)} y1={96} y2={218} stroke={solved ? C.tangent : C.point} strokeWidth={2.2} strokeDasharray="5 4" />
      )}
    </g>
  );

  return (
    <Notebook lessonId="fq2-03" title="Medida, error y cifras significativas" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; el error de una medida">Ninguna medida es exacta</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una varilla mide en realidad 20,0 cm y la medimos como 20,4 cm. La diferencia es el <strong>error absoluto</strong>.</p>
                    <Formula tex="E_a = |20{,}4 - 20{,}0| = 0{,}4\ \text{cm}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El <strong>error relativo</strong> compara ese error con lo que mide la varilla, y se da en %.</p>
                    <Formula tex="E_r = \dfrac{0{,}4}{20{,}0} = 0{,}02 = 2\,\%" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Valor verdadero y valor medido de una varilla">
                    <line x1={40} x2={440} y1={200} y2={200} stroke={C.ink} strokeWidth={1.6} />
                    {Array.from({ length: 9 }, (_, i) => (
                      <g key={i}>
                        <line x1={40 + i * 50} x2={40 + i * 50} y1={194} y2={206} stroke={C.ink} />
                        <text x={40 + i * 50} y={226} textAnchor="middle" fontSize={13} fill={C.muted}>
                          {decimalNumber(19.8 + i * 0.1, 1).plain}
                        </text>
                      </g>
                    ))}
                    <circle cx={140} cy={200} r={7} fill={C.tangent} />
                    <text x={140} y={180} textAnchor="middle" fontSize={14} fill={C.tangent}>
                      verdadero
                    </text>
                    <circle cx={340} cy={200} r={7} fill={C.derivative} />
                    <text x={340} y={180} textAnchor="middle" fontSize={14} fill={C.derivative}>
                      medido
                    </text>
                    <line x1={140} x2={340} y1={150} y2={150} stroke={C.point} strokeWidth={3} />
                    <text x={240} y={140} textAnchor="middle" fontSize={15} fill={C.point}>
                      0,4 cm
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const data = [2.1, 2.3, 2.2];
          const X = (v: number) => 60 + (v - 2) * 900;
          return (
            <>
              <PageHeading eyebrow="Explicar; muchas medidas, una media">Repetir y promediar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cronometramos tres veces la misma caída: 2,1 s, 2,3 s y 2,2 s. Cada medida tiene su error accidental.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se da como resultado la <strong>media</strong>: los errores por arriba y por abajo se compensan.</p>
                    <Formula tex="\bar t = \dfrac{2{,}1 + 2{,}3 + 2{,}2}{3} = 2{,}2\ \text{s}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres medidas de tiempo y su media">
                    {data.map((v, i) => (
                      <g key={v} transform={`translate(${X(v)} 50)`}>
                        <path d="M-6 -23 H6 M0 -23 V-17 M22 -16 l5 -5" fill="none" stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
                        <rect x={-32} y={-17} width={64} height={34} rx={12} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={2} />
                        <text textAnchor="middle" y={5} fontSize={15} fill={C.ink}>{decimalNumber(v, 1).plain} s</text>
                        <path d={`M0 18 V${122 - 6 * i}`} stroke={C.curve} strokeDasharray="3 4" opacity={beat >= 1 && v === 2.2 ? 0 : 0.6} />
                      </g>
                    ))}
                    <line x1={40} x2={440} y1={200} y2={200} stroke={C.ink} strokeWidth={1.6} />
                    {[2.0, 2.1, 2.2, 2.3, 2.4].map((v) => (
                      <g key={v}>
                        <line x1={X(v)} x2={X(v)} y1={194} y2={206} stroke={C.ink} />
                        <text x={X(v)} y={226} textAnchor="middle" fontSize={13} fill={C.muted}>
                          {decimalNumber(v, 1).plain}
                        </text>
                      </g>
                    ))}
                    {data.map((v, i) => (
                      <circle key={i} cx={X(v)} cy={200 - 20 - i * 6} r={8} fill={`${C.curve}aa`} />
                    ))}
                    {beat >= 1 && (
                      <>
                        <line x1={X(2.2)} x2={X(2.2)} y1={110} y2={210} stroke={C.derivative} strokeWidth={2.4} strokeDasharray="6 4" />
                        <text x={X(2.2)} y={100} textAnchor="middle" fontSize={15} fill={C.derivative}>
                          media 2,2 s
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const aria =
            beat === 0
              ? "Regla de milímetros con un lápiz de 12,3 cm y sus tres cifras significativas"
              : beat === 1
                ? "El mismo lápiz en centímetros, metros y kilómetros: los ceros de la izquierda no cuentan"
                : "Tramo de la regla entre 12 y 13 cm: 12,3 redondea a 12 y 12,7 redondea a 13";
          const zx = (t: number) => 60 + t * 36;
          const leftArrow = curvedArrow(164, 114, 114, 76, 64, 114, { size: 8 });
          const rightArrow = curvedArrow(316, 114, 366, 76, 416, 114, { size: 8 });
          return (
            <>
              <PageHeading eyebrow="Explicar; lo que se puede leer">Cifras significativas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con una regla de milímetros, este lápiz mide <strong>12,3 cm</strong>: tiene <strong>3 cifras significativas</strong>. Escribir 12,3456 cm sería inventar cifras que la regla no aprecia.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si escribimos <strong>el mismo lápiz</strong> en metros o kilómetros, la regla no se vuelve más precisa: los <strong>ceros de la izquierda</strong> solo colocan la coma y no cuentan.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Redondeo a 2 cifras:</strong> en nuestro lápiz (12,3 cm) quitamos el 3, que es menor que 5, y queda 12 cm. Si midiera 12,7 cm, quitamos el 7 (5 o más) y sube a 13 cm.</p>
                    <Formula tex="12{,}3\ \text{cm} \approx 12\ \text{cm},\quad 12{,}7\ \text{cm} \approx 13\ \text{cm}" />
                    <Note tone="blue">Si la primera cifra que se quita es 5 o más, la anterior sube 1; si es menor que 5, se queda igual.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={aria}>
                    {beat === 0 && (
                      <g>
                        <g transform="translate(0, -48)">
                          {ruler(PENCIL_END, true)}
                          <text x={mmX(PENCIL_END)} y={88} textAnchor="middle" fontSize={16} fill={C.tangent}>
                            12,3 cm
                          </text>
                        </g>
                        <rect x={55} y={212} width={160} height={44} rx={10} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={135} y={241} textAnchor="middle" fontSize={22} fontWeight={600} fill={C.tangent}>
                          12,3 cm
                        </text>
                        <text x={135} y={276} textAnchor="middle" fontSize={14} fill={C.tangent}>
                          ✓ 3 cifras leídas
                        </text>
                        <rect x={250} y={212} width={190} height={44} rx={10} fill={`${C.derivative}10`} stroke={C.derivative} strokeWidth={1.6} strokeDasharray="5 4" />
                        <text x={345} y={241} textAnchor="middle" fontSize={22} fill={C.ink}>
                          12,3<tspan fill={C.derivative} textDecoration="line-through">456</tspan> cm
                        </text>
                        <text x={345} y={276} textAnchor="middle" fontSize={14} fill={C.derivative}>
                          ✗ 456 son inventadas
                        </text>
                      </g>
                    )}
                    {beat === 1 && (
                      <g>
                        <text x={240} y={34} textAnchor="middle" fontSize={15} fill={C.muted}>
                          El mismo lápiz en distintas unidades
                        </text>
                        <rect x={24} y={60} width={432} height={46} rx={10} fill="#fffef7" stroke={`${C.curve}44`} strokeWidth={1.5} />
                        <text x={210} y={90} textAnchor="end" fontSize={24}>
                          <tspan fill={C.tangent} fontWeight={600}>12,3</tspan>
                          <tspan fill={C.ink}> cm</tspan>
                        </text>
                        <text x={232} y={90} textAnchor="start" fontSize={14} fill={C.tangent}>
                          → 3 cifras (1, 2 y 3)
                        </text>
                        <rect x={24} y={124} width={432} height={46} rx={10} fill="#fffef7" stroke={`${C.curve}44`} strokeWidth={1.5} />
                        <text x={210} y={154} textAnchor="end" fontSize={24}>
                          <tspan fill={C.muted}>0,</tspan>
                          <tspan fill={C.tangent} fontWeight={600}>123</tspan>
                          <tspan fill={C.ink}> m</tspan>
                        </text>
                        <text x={232} y={154} textAnchor="start" fontSize={14} fill={C.tangent}>
                          → 3 cifras (el 0 no cuenta)
                        </text>
                        <rect x={24} y={188} width={432} height={46} rx={10} fill="#fffef7" stroke={`${C.curve}44`} strokeWidth={1.5} />
                        <text x={210} y={218} textAnchor="end" fontSize={24}>
                          <tspan fill={C.muted}>0,000</tspan>
                          <tspan fill={C.tangent} fontWeight={600}>123</tspan>
                          <tspan fill={C.ink}> km</tspan>
                        </text>
                        <text x={232} y={218} textAnchor="start" fontSize={14} fill={C.tangent}>
                          → siguen siendo 3 cifras
                        </text>
                        <circle cx={64} cy={273} r={5} fill={C.muted} />
                        <text x={76} y={278} fontSize={14} fill={C.muted}>
                          ceros a la izquierda: no cuentan
                        </text>
                        <circle cx={304} cy={273} r={5} fill={C.tangent} />
                        <text x={316} y={278} fontSize={14} fill={C.tangent}>
                          cifras significativas
                        </text>
                      </g>
                    )}
                    {beat === 2 && (
                      <g>
                        <text x={240} y={32} textAnchor="middle" fontSize={15} fill={C.muted}>
                          Redondear a centímetros enteros (2 cifras)
                        </text>
                        <rect x={42} y={148} width={396} height={64} rx={6} fill="#f5e9c8" stroke={C.ink} strokeWidth={1.6} />
                        <line x1={240} x2={240} y1={72} y2={148} stroke={C.muted} strokeWidth={1.4} strokeDasharray="4 4" />
                        {Array.from({ length: 11 }, (_, k) => {
                          const x = zx(k);
                          const isEnd = k === 0 || k === 10;
                          const isMid = k === 5;
                          return (
                            <g key={k}>
                              <line x1={x} x2={x} y1={148} y2={isEnd ? 176 : isMid ? 170 : 162} stroke={C.ink} strokeWidth={isEnd ? 2 : isMid ? 1.4 : 1} />
                              {isEnd && (
                                <text x={x} y={198} textAnchor="middle" fontSize={16} fill={C.ink}>
                                  {k === 0 ? 12 : 13}
                                </text>
                              )}
                              {isMid && (
                                <text x={240} y={196} textAnchor="middle" fontSize={12} fill={C.muted}>
                                  12,5
                                </text>
                              )}
                            </g>
                          );
                        })}
                        <text x={446} y={198} fontSize={13} fill={C.muted}>
                          cm
                        </text>
                        <circle cx={zx(3)} cy={148} r={5.5} fill={C.curve} />
                        <text x={zx(3)} y={132} textAnchor="middle" fontSize={15} fill={C.curve}>
                          12,3 cm
                        </text>
                        <path d={leftArrow.arc} fill="none" stroke={C.curve} strokeWidth={1.8} />
                        <path d={leftArrow.head} fill={C.curve} />
                        <text x={114} y={84} textAnchor="middle" fontSize={13} fill={C.curve}>
                          {"3 < 5"}
                        </text>
                        <rect x={44} y={238} width={172} height={42} rx={10} fill="#fffef7" stroke={C.curve} strokeWidth={1.8} />
                        <text x={130} y={265} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.curve}>
                          12,3 → 12 cm
                        </text>
                        <circle cx={zx(7)} cy={148} r={5.5} fill={C.derivative} />
                        <text x={zx(7)} y={132} textAnchor="middle" fontSize={15} fill={C.derivative}>
                          12,7 cm
                        </text>
                        <path d={rightArrow.arc} fill="none" stroke={C.derivative} strokeWidth={1.8} />
                        <path d={rightArrow.head} fill={C.derivative} />
                        <text x={366} y={84} textAnchor="middle" fontSize={13} fill={C.derivative}>
                          {"7 ≥ 5"}
                        </text>
                        <rect x={264} y={238} width={172} height={42} rx={10} fill="#fffef7" stroke={C.derivative} strokeWidth={1.8} />
                        <text x={350} y={265} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.derivative}>
                          12,7 → 13 cm
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Lee la regla</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">¿Cuánto mide el lápiz? Coloca la marca justo donde acaba su punta.</p>
                <p className="nb-caption">Arrastra el punto morado: la marca salta de milímetro en milímetro.</p>
                <Formula tex={`\\text{lectura} = ${cm(state.mark).replace(",", "{,}")}\\ \\text{cm}`} />
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: leer la longitud del lápiz en la regla">
                  {ruler(state.mark, solved)}
                  <DraggablePoint
                    x={mmX(state.mark)}
                    y={250}
                    label={`Marca de lectura en ${cm(state.mark)} cm`}
                    color={solved ? C.tangent : C.point}
                    step={PX}
                    onMove={(mx) => {
                      const m = Math.max(100, Math.min(150, Math.round((mx - RX) / PX + R0)));
                      setState((s) => (s.mark === m ? s : { mark: m, checked: false }));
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
