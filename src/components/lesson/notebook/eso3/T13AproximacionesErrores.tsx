"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { dec } from "../naturales-1eso/shared";

import { hsub } from "../svg-sub";
const CALIBRE_SRC = "/lesson/notebook/potencias-raices-3eso/calibre.png";

function CalibreFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 30} y={y - 7} width={60} height={10} rx={2} fill="#ecebfc" stroke={C.ink} strokeWidth={1.6} />
      <path d={`M${x - 24},${y + 3} V${y + 18} L${x - 16},${y + 8} V${y + 3}`} fill="#e3e5f3" stroke={C.ink} strokeWidth={1.5} />
      <path d={`M${x - 6},${y + 3} V${y + 18} L${x - 14},${y + 8} V${y + 3}`} fill="#dfe6f7" stroke={C.curve} strokeWidth={1.5} />
      <rect x={x - 10} y={y - 9} width={16} height={14} rx={2} fill="#ffffff" stroke={C.curve} strokeWidth={1.5} />
    </g>
  );
}

const LEFT = 60;
const RIGHT = 420;

const EXACT_LEN = 4.36;
const MIN_A = 4.0;
const MAX_A = 4.6;
const xApprox = (v: number) => LEFT + ((v - MIN_A) / (MAX_A - MIN_A)) * (RIGHT - LEFT);

const MIN_E = 0;
const MAX_E = 0.15;
const xErr = (v: number) => LEFT + ((v - MIN_E) / (MAX_E - MIN_E)) * (RIGHT - LEFT);

type State = { approx: number; ea: number; checked: boolean };
const INITIAL: State = { approx: 4.1, ea: 0.1, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const approx = Math.round(num(s.approx, INITIAL.approx, MIN_A, MAX_A) * 10) / 10;
  const ea = Math.round(num(s.ea, INITIAL.ea, MIN_E, MAX_E) * 100) / 100;
  return { approx, ea, checked: s.checked === true };
};

/** Reto: redondear 4,36 cm a las décimas (4,4) y marcar su error absoluto E_a (0,04 cm). */
export function checkApproxAndError(approx: number, ea: number) {
  if (Math.abs(approx - 4.4) > 1e-9) {
    return {
      ok: false,
      message: `Has redondeado a ${dec(approx, 1)} cm. En 4,36 la cifra de las centésimas es 6 (≥ 5), así que se redondea a 4,4 cm.`,
    };
  }
  if (Math.abs(ea - 0.04) > 1e-9) {
    return {
      ok: false,
      message: `Has marcado un error absoluto E_a = ${dec(ea, 2)} cm. La distancia entre 4,36 y 4,4 es |4,36 − 4,4| = 0,04 cm.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: 4,36 cm ≈ 4,4 cm con E_a = 0,04 cm (menor que la cota 0,05 cm) y E_r = 0,04 / 4,36 ≈ 0,92 %.",
  };
}

export default function T13AproximacionesErrores() {
  const [state, setState] = useNotebookState("n3e-13", INITIAL, validate);
  const result = state.checked ? checkApproxAndError(state.approx, state.ea) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cifras significativas y redondeo",
      beats: 3,
      tutor: {
        say: ["Las cifras significativas muestran hasta qué orden conocemos una medida con fiabilidad."],
        doubts: [
          {
            id: "ceros-finales",
            label: "¿Los ceros del final cuentan?",
            message: "Si solo sirven para colocar la coma o cambiar de unidad (9,2 km = 9 200 m), esos ceros finales no aportan precisión.",
          },
        ],
      },
    },
    {
      title: "Error absoluto y error relativo",
      beats: 3,
      tutor: {
        say: ["El error absoluto mide cuánto nos separamos del valor real; el relativo lo compara con el tamaño de lo medido."],
        doubts: [
          {
            id: "cual-precisa",
            label: "¿Cómo sé qué medida es más precisa?",
            message: "Compara siempre el error relativo (o porcentaje): 0,5 t en 37 t (1,4 %) es mucho más preciso que 0,5 kg en 3 kg (16,7 %).",
          },
        ],
      },
    },
    {
      title: "Cota del error al redondear",
      beats: 3,
      tutor: {
        say: ["Redondear hasta un orden garantiza que el error absoluto no supera la mitad de una unidad de ese orden."],
        doubts: [
          {
            id: "cota-decimas",
            label: "¿Cuál es la cota en las décimas?",
            message: "La mitad de una décima (0,1) es 0,05.",
          },
        ],
      },
    },
    {
      title: "Reto: redondea y mide el error",
      done: solved,
      tutor: {
        say: ["Coloca A en el redondeo a las décimas de 4,36 cm y ajusta E hasta el error absoluto correspondiente."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "4,36 está más cerca de 4,4 que de 4,3. Después resta |4,36 − 4,4| para obtener E_a.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-13"
      title="Aproximaciones y errores"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const xRound = (v: number) => 60 + ((v - 2.31) / 0.01) * 360;
          return (
            <>
              <PageHeading eyebrow="Explicar; precisión y cifras">Cifras significativas y redondeo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Las <strong>cifras significativas</strong> son las cifras ciertas de una medida aproximada:
                    </p>
                    <Formula tex="9\text{ km (1 cifra)} \quad 9{,}2\text{ km (2 cifras)} \quad 9\,246\text{ m (4 cifras)}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      Los ceros del final no son significativos si solo cambian la unidad: 9 200 m puede tener solo 2 cifras significativas.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Al <strong>redondear</strong>, si la primera cifra suprimida es 5 o mayor, se suma 1 a la anterior; si es menor que 5, queda igual:
                    </p>
                    <Formula tex="2{,}3148 \approx 2{,}31 \quad (\text{primera quitada: } 4 < 5)" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Calibre de medida y redondeo de 2,3148 a las centésimas">
                    <Sketch
                      src={CALIBRE_SRC}
                      x={240}
                      y={66}
                      w={84}
                      h={42}
                      fallback={<CalibreFallback x={240} y={66} />}
                    />
                    <text x={240} y={108} textAnchor="middle" fontSize={13} fill={C.muted}>
                      La herramienta fija cuántas cifras tienen sentido
                    </text>

                    <line x1={60} y1={214} x2={420} y2={214} stroke={C.ink} strokeWidth={1.6} />
                    {Array.from({ length: 11 }, (_, i) => {
                      const px = 60 + i * 36;
                      return <line key={i} x1={px} y1={i % 5 === 0 ? 204 : 208} x2={px} y2={i % 5 === 0 ? 224 : 220} stroke={C.ink} />;
                    })}
                    <text x={60} y={244} textAnchor="middle" fontSize={13} fill={C.ink}>
                      2,31
                    </text>
                    <text x={240} y={244} textAnchor="middle" fontSize={12} fill={C.muted}>
                      2,315
                    </text>
                    <text x={420} y={244} textAnchor="middle" fontSize={13} fill={C.ink}>
                      2,32
                    </text>

                    <circle cx={xRound(2.3148)} cy={214} r={6.5} fill={C.curve} />
                    <text x={xRound(2.3148)} y={194} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                      2,3148
                    </text>
                    {beat >= 2 && (
                      <>
                        <path d={`M${xRound(2.3148)},224 Q${(xRound(2.3148) + 60) / 2},278 60,224`} fill="none" stroke={C.tangent} strokeWidth={2.2} />
                        <text x={150} y={288} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                          Más cerca de 2,31
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar; comparar tamaños">Error absoluto y error relativo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El <strong>error absoluto</strong> es la distancia entre el valor real y el aproximado (siempre positivo, en las mismas unidades):
                    </p>
                    <Formula tex="E_a = |\text{real} - \text{aprox.}| = |7\,236 - 7\,200| = 36\text{ m}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      El <strong>error relativo</strong> compara ese error con el valor real y suele expresarse en porcentaje:
                    </p>
                    <Formula tex="E_r = \dfrac{E_a}{|\text{real}|} = \dfrac{36}{7\,236} \approx 0{,}005 = 0{,}5\,\%" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Cuantas más cifras significativas tiene una medida, menor es su error relativo.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación del error relativo entre pesar una ballena y pesar un pavo">
                    <text x={44} y={52} fontSize={13} fill={C.muted}>
                      {hsub("Ballena: 37 t (E_a ≤ 0,5 t)")}
                    </text>
                    <rect x={44} y={64} width={360} height={30} rx={6} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={1.6} />
                    <rect x={44} y={64} width={6} height={30} rx={2} fill={C.tangent} />
                    <text x={44} y={114} fontSize={14} fontWeight={600} fill={C.tangent}>
                      {hsub("E_r ≤ 0,5 / 37 ≈ 1,4 % (muy precisa)")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={44} y={168} fontSize={13} fill={C.muted}>
                          {hsub("Pavo: 3 kg (E_a ≤ 0,5 kg)")}
                        </text>
                        <rect x={44} y={180} width={360} height={30} rx={6} fill={`${C.secant}22`} stroke={C.secant} strokeWidth={1.6} />
                        <rect x={44} y={180} width={60} height={30} rx={4} fill={`${INK.red}66`} stroke={INK.red} strokeWidth={1.4} />
                        <text x={44} y={230} fontSize={14} fontWeight={600} fill={INK.red}>
                          {hsub("E_r ≤ 0,5 / 3 ≈ 16,7 % (error grande)")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={284} textAnchor="middle" fontSize={14} fill={C.ink}>
                        Mismo error de media unidad, distinta importancia relativa
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Ejemplo desarrollado; garantía de precisión">Cota del error al redondear</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Al redondear hasta un orden, el error absoluto es siempre menor o igual que media unidad de ese orden:</p>
                    <Formula tex="9{,}2\text{ km (décimas)} \;\Rightarrow\; E_a \le 0{,}05\text{ km} = 50\text{ m}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Ejemplo: un coche cuesta 12 387 € y lo redondeamos a las centenas (12 400 €):</p>
                    <Formula tex="E_a = |12\,387 - 12\,400| = 13\text{ €} \le 50\text{ €}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Su error relativo es mínimo:</p>
                    <Formula tex="E_r = \dfrac{13}{12\,387} \approx 0{,}001 = 0{,}1\,\%" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Intervalo de cota de error de ±50 € alrededor de 12 400 €">
                    <text x={240} y={64} textAnchor="middle" fontSize={14} fill={C.muted}>
                      Todos los precios entre 12 350 € y 12 450 € redondean a 12 400 €
                    </text>
                    <rect x={80} y={120} width={320} height={48} rx={8} fill={`${C.tangent}1f`} stroke={C.tangent} strokeWidth={1.6} />
                    <line x1={60} y1={144} x2={420} y2={144} stroke={C.ink} strokeWidth={1.6} />
                    <circle cx={240} cy={144} r={6} fill={C.tangent} />
                    <text x={80} y={192} textAnchor="middle" fontSize={13} fill={C.ink}>
                      12 350 €
                    </text>
                    <text x={240} y={192} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                      12 400 €
                    </text>
                    <text x={400} y={192} textAnchor="middle" fontSize={13} fill={C.ink}>
                      12 450 €
                    </text>
                    {beat >= 1 && (
                      <g>
                        <circle cx={240 - (13 / 50) * 160} cy={144} r={6.5} fill={C.curve} />
                        <text x={240 - (13 / 50) * 160} y={104} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                          12 387 €
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <text x={240} y={248} textAnchor="middle" fontSize={14} fill={C.curve}>
                        {hsub("E_a = 13 € ≤ cota 50 € → E_r ≈ 0,1 %")}
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const approxPx = xApprox(state.approx);
        const exactPx = xApprox(EXACT_LEN);
        const errPx = xErr(state.ea);
        const colA = solved ? C.tangent : C.point;
        const colE = solved ? C.tangent : C.secant;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Redondeo y error absoluto</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Un calibre mide una pieza de <strong>4,36 cm</strong>. Arrastra <strong>A</strong> al redondeo a las décimas y ajusta <strong>E_a</strong> al error absoluto cometido:
                </p>
                <Note tone="blue">Arriba el salto es de 0,1 cm; abajo cada marca vale 0,01 cm.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: redondeo de 4,36 cm y su error absoluto">
                  <Sketch
                    src={CALIBRE_SRC}
                    x={74}
                    y={40}
                    w={68}
                    h={34}
                    fallback={<CalibreFallback x={74} y={40} />}
                  />
                  <text x={122} y={44} fontSize={13} fill={C.curve} pointerEvents="none">
                    Medida real = 4,36 cm
                  </text>

                  {/* Escala superior: redondeo a décimas */}
                  <text x={LEFT} y={84} fontSize={13} fill={C.muted} pointerEvents="none">
                    1. Redondeo a las décimas (cm)
                  </text>
                  <line x1={LEFT} y1={124} x2={RIGHT} y2={124} stroke={C.ink} strokeWidth={1.6} pointerEvents="none" />
                  {Array.from({ length: 7 }, (_, i) => {
                    const v = 4.0 + i * 0.1;
                    const px = xApprox(v);
                    return (
                      <g key={i} pointerEvents="none">
                        <line x1={px} y1={117} x2={px} y2={131} stroke={C.ink} />
                        <text x={px} y={149} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {dec(v, 1)}
                        </text>
                      </g>
                    );
                  })}
                  <circle cx={exactPx} cy={124} r={5.5} fill={C.curve} pointerEvents="none" />
                  <text x={exactPx} y={108} textAnchor="middle" fontSize={12} fill={C.curve} pointerEvents="none">
                    4,36
                  </text>
                  <text x={approxPx} y={168} textAnchor="middle" fontSize={13} fontWeight={600} fill={colA} pointerEvents="none">
                    A = {dec(state.approx, 1)}
                  </text>
                  <DraggablePoint
                    x={approxPx}
                    y={124}
                    label="Redondeo a las décimas"
                    color={colA}
                    step={(RIGHT - LEFT) / 6}
                    onMove={(mx) => {
                      const raw = MIN_A + ((mx - LEFT) / (RIGHT - LEFT)) * (MAX_A - MIN_A);
                      const snapped = Math.round(Math.max(MIN_A, Math.min(MAX_A, raw)) * 10) / 10;
                      setState((s) => ({ ...s, approx: snapped, checked: false }));
                    }}
                  />

                  {/* Escala inferior: error absoluto */}
                  <text x={LEFT} y={208} fontSize={13} fill={C.muted} pointerEvents="none">
                    {hsub("2. Error absoluto E_a = |real − aprox.| (cm)")}
                  </text>
                  <line x1={LEFT} y1={248} x2={RIGHT} y2={248} stroke={C.ink} strokeWidth={1.6} pointerEvents="none" />
                  <rect x={LEFT} y={241} width={Math.max(0, errPx - LEFT)} height={14} rx={7} fill={`${colE}33`} stroke={colE} strokeWidth={1.4} pointerEvents="none" />
                  {Array.from({ length: 16 }, (_, i) => {
                    const v = i * 0.01;
                    const px = xErr(v);
                    const major = i % 5 === 0;
                    return (
                      <g key={i} pointerEvents="none">
                        <line x1={px} y1={major ? 239 : 243} x2={px} y2={major ? 257 : 253} stroke={C.ink} />
                        {major && (
                          <text x={px} y={274} textAnchor="middle" fontSize={12} fill={C.muted}>
                            {dec(v, 2)}
                          </text>
                        )}
                      </g>
                    );
                  })}
                  <text x={errPx} y={230} textAnchor="middle" fontSize={13} fontWeight={600} fill={colE} pointerEvents="none">
                    {hsub("E_a = ")}{dec(state.ea, 2)}
                  </text>
                  <DraggablePoint
                    x={errPx}
                    y={248}
                    label="Error absoluto"
                    color={colE}
                    step={(RIGHT - LEFT) / 15}
                    onMove={(mx) => {
                      const raw = MIN_E + ((mx - LEFT) / (RIGHT - LEFT)) * (MAX_E - MIN_E);
                      const snapped = Math.round(Math.max(MIN_E, Math.min(MAX_E, raw)) * 100) / 100;
                      setState((s) => ({ ...s, ea: snapped, checked: false }));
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
