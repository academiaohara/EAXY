"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { nat, natTex } from "../naturales-1eso/shared";

const HUCHA_SRC = "/lesson/notebook/decimales-porcentajes-3eso/hucha.png";

function HuchaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <ellipse cx={x} cy={y + 2} rx={24} ry={17} fill="#fce7f3" stroke={C.ink} strokeWidth={1.7} />
      <circle cx={x + 24} cy={y + 2} r={5.5} fill="#fbcfe8" stroke={C.ink} strokeWidth={1.5} />
      <path d={`M${x - 10},${y - 12} L${x - 15},${y - 22} L${x - 3},${y - 15}`} fill="#fbcfe8" stroke={C.ink} strokeWidth={1.5} />
      <line x1={x - 7} y1={y - 10} x2={x + 6} y2={y - 10} stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
      <line x1={x - 13} y1={y + 17} x2={x - 13} y2={y + 24} stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
      <line x1={x + 11} y1={y + 17} x2={x + 11} y2={y + 24} stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
    </g>
  );
}

const LEFT = 56;
const RIGHT = 440;
const MAX_KM = 240;
const STEP_KM = 10;
const xKm = (km: number) => LEFT + (km / MAX_KM) * (RIGHT - LEFT);

type State = { morning: number; total: number; checked: boolean };
const INITIAL: State = { morning: 80, total: 200, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    morning: Math.round(num(s.morning, INITIAL.morning, 0, MAX_KM) / STEP_KM) * STEP_KM,
    total: Math.round(num(s.total, INITIAL.total, 0, MAX_KM) / STEP_KM) * STEP_KM,
    checked: s.checked === true,
  };
};

export function checkStageProgress(morningKm: number, totalKm: number) {
  if (morningKm !== 60) {
    return {
      ok: false,
      message: `Por la mañana marcas ${es(morningKm)} km. Como 1/4 de 240 km es 240 : 4 = 60 km, sitúa M en 60 km.`,
    };
  }
  if (totalKm === 220) {
    return {
      ok: false,
      message:
        "220 km sería sumar 1/4 + 2/3 del total (60 + 160). Pero por la tarde recorre 2/3 de lo que queda (180 km): 120 km más, así que T = 60 + 120 = 180 km.",
    };
  }
  if (totalKm !== 180) {
    return {
      ok: false,
      message: `El total acumulado T marca ${es(totalKm)} km. Tras 60 km quedan 180 km, y 2/3 de 180 son 120 km; en total lleva 60 + 120 = 180 km.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: 1/4 de 240 son 60 km por la mañana y 2/3 de los 180 km restantes son 120 km, en total 180 km.",
  };
}

export default function T06FraccionOperador() {
  const [state, setState] = useNotebookState("n3e-06", INITIAL, validate);
  const result = state.checked ? checkStageProgress(state.morning, state.total) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Fracción de una cantidad",
      beats: 2,
      tutor: {
        say: ["Divide la cantidad entre el denominador para hallar una parte y multiplica por el numerador."],
        doubts: [
          {
            id: "orden",
            label: "¿Puedo multiplicar primero y dividir después?",
            message: "Sí: (2 · 600) : 3 = 1 200 : 3 = 400 €, aunque dividir primero maneja números más pequeños.",
          },
        ],
      },
    },
    {
      title: "Hallar el total conocida la parte",
      beats: 3,
      tutor: {
        say: ["Si conoces una fracción del total, multiplica por la fracción inversa para recuperar el total."],
        doubts: [
          {
            id: "inversa",
            label: "¿Por qué se usa la fracción inversa?",
            message: "Porque si 7/20 del total valen 37 800 €, una vigésima parte vale 37 800 : 7 = 5 400 €, y el total son 20 partes.",
          },
        ],
      },
    },
    {
      title: "Fracción de otra fracción",
      beats: 3,
      tutor: {
        say: ["Cuando una fracción se aplica a lo que queda, se multiplican las dos fracciones."],
        doubts: [
          {
            id: "resto",
            label: "¿Por qué no se suman 3/8 + 5/12 directamente?",
            message: "Porque los 5/12 no son del total inicial, sino de los 5/8 que quedaban tras el primer gasto.",
          },
        ],
      },
    },
    {
      title: "Reto: etapa ciclista en dos tramos",
      done: solved,
      tutor: {
        say: ["Calcula 1/4 de 240 km para M y luego 2/3 de los kilómetros que faltan para situar T."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "M = 240 : 4 = 60 km. Lo que queda es 240 − 60 = 180 km; añade 2/3 de 180 km.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-06"
      title="La fracción como operador"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · operador sobre una cantidad">Fracción de una cantidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La parte <strong>P</strong> que corresponde a la fracción{" "}
                    <span style={{ whiteSpace: "nowrap" }}>a/b</span> de una cantidad <strong>C</strong> es:
                  </p>
                  <Formula tex="P = \dfrac{a}{b} \cdot C" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Ejemplo: los <strong>2/3</strong> de <strong>600 €</strong>:
                    </p>
                    <Formula tex="600 : 3 = 200\text{ € cada tercio}" />
                    <Formula tex="\dfrac{2}{3} \cdot 600 = 2 \cdot 200 = 400\text{ €}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barra de 600 € partida en tres tercios, tomando dos">
                    <text x={60} y={78} fontSize={15} fill={C.ink}>
                      Cantidad total C = 600 €
                    </text>
                    {[0, 1, 2].map((i) => {
                      const active = beat >= 1 && i < 2;
                      return (
                        <g key={i}>
                          <rect
                            x={60 + i * 120}
                            y={104}
                            width={120}
                            height={52}
                            fill={active ? `${C.curve}38` : "#ffffff"}
                            stroke={active ? C.curve : C.ink}
                            strokeWidth={active ? 2 : 1.5}
                          />
                          <text x={120 + i * 120} y={136} textAnchor="middle" fontSize={15} fill={active ? C.curve : C.muted}>
                            200 €
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 1 && (
                      <g>
                        <path d="M60,174 v8 h240 v-8" fill="none" stroke={C.tangent} strokeWidth={2.2} />
                        <text x={180} y={208} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.tangent}>
                          2/3 de 600 € = 400 €
                        </text>
                      </g>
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
              <PageHeading eyebrow="Explicar · problema inverso">Hallar el total conocida la parte</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si conocemos la parte <strong>P</strong> que corresponde a{" "}
                    <span style={{ whiteSpace: "nowrap" }}>a/b</span> del total, multiplicamos por la{" "}
                    <strong>fracción inversa</strong>:
                  </p>
                  <Formula tex="C = P \cdot \dfrac{b}{a}" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Ramiro posee <strong>7/20</strong> de una empresa, que valen{" "}
                      <strong>{nat(37800)} €</strong>. Una parte vale:
                    </p>
                    <Formula tex={`${natTex(37800)} : 7 = ${natTex(5400)}\\text{ €}`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={`C = ${natTex(5400)} \\cdot 20 = ${natTex(108000)}\\text{ €}`} />
                    <Note tone="blue">Las 20 partes juntas completan la unidad (20/20).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barra de 20 partes donde 7 partes valen 37 800 € y el total 108 000 €">
                    <text x={40} y={78} fontSize={14} fill={C.curve}>
                      7 partes de 20 = {nat(37800)} €
                    </text>
                    {Array.from({ length: 20 }, (_, i) => {
                      const inPart = i < 7;
                      const litAll = beat >= 2;
                      const litOne = beat >= 1 && i === 0;
                      return (
                        <rect
                          key={i}
                          x={40 + i * 20}
                          y={104}
                          width={20}
                          height={46}
                          fill={inPart ? `${C.curve}40` : litAll ? `${C.tangent}28` : "#ffffff"}
                          stroke={litOne ? C.point : C.ink}
                          strokeWidth={litOne ? 2.2 : 1.1}
                        />
                      );
                    })}
                    <rect x={40} y={104} width={140} height={46} fill="none" stroke={C.curve} strokeWidth={2.2} />
                    {beat >= 1 && (
                      <g>
                        <line x1={50} y1={154} x2={50} y2={182} stroke={C.point} strokeWidth={2} />
                        <text x={50} y={202} fontSize={14} fontWeight={600} fill={C.point}>
                          1/20 = {nat(5400)} €
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <path d="M40,224 v8 h400 v-8" fill="none" stroke={C.tangent} strokeWidth={2.2} />
                        <text x={240} y={258} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.tangent}>
                          Total (20/20) = 20 · {nat(5400)} = {nat(108000)} €
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const cols = 8;
          const rows = 12;
          const cw = 32;
          const ch = 15;
          const gx = 52;
          const gy = 68;
          return (
            <>
              <PageHeading eyebrow="Explicar · sobre lo que queda">Fracción de otra fracción</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Marta gasta <strong>3/8</strong> de sus ahorros y luego <strong>5/12 de lo que le queda</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>Le queda 1 − 3/8 = 5/8. El segundo gasto es:</p>
                    <Formula tex="\dfrac{5}{12} \cdot \dfrac{5}{8} = \dfrac{25}{96}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\text{Gastado: }\dfrac{36}{96} + \dfrac{25}{96} = \dfrac{61}{96} \;\to\; \text{queda }\dfrac{35}{96}" />
                    <Note tone="red">5/12 se aplica sobre lo que quedaba (5/8), no sobre el total.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrícula de 8 por 12 mostrando 3/8 gastados y 5/12 del resto">
                    <Sketch
                      src={HUCHA_SRC}
                      x={416}
                      y={68}
                      w={56}
                      h={50}
                      fallback={<HuchaFallback x={416} y={68} />}
                    />
                    {Array.from({ length: cols * rows }, (_, idx) => {
                      const c = idx % cols;
                      const r = Math.floor(idx / cols);
                      const firstSpend = c < 3;
                      const secondSpend = beat >= 1 && c >= 3 && r < 5;
                      const remain = beat >= 2 && c >= 3 && r >= 5;
                      let fill = "#ffffff";
                      if (firstSpend) fill = `${INK.red}42`;
                      else if (secondSpend) fill = `${C.secant}45`;
                      else if (remain) fill = `${C.tangent}36`;
                      return (
                        <rect
                          key={idx}
                          x={gx + c * cw}
                          y={gy + r * ch}
                          width={cw}
                          height={ch}
                          fill={fill}
                          stroke={C.ink}
                          strokeOpacity={0.28}
                          strokeWidth={0.9}
                        />
                      );
                    })}
                    <rect x={gx} y={gy} width={cols * cw} height={rows * ch} fill="none" stroke={C.ink} strokeWidth={1.8} />
                    <text x={gx + 48} y={gy - 10} textAnchor="middle" fontSize={13} fill={INK.red}>
                      3/8 (36/96)
                    </text>
                    {beat >= 1 && (
                      <text x={gx + 176} y={gy - 10} textAnchor="middle" fontSize={13} fill={C.secant}>
                        5/12 de 5/8 = 25/96
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={gx + (cols * cw) / 2} y={gy + rows * ch + 28} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                        Quedan 35/96 sin gastar
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const colM = solved ? C.tangent : C.curve;
        const colT = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Etapa ciclista en dos tramos</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Un ciclista recorre por la mañana <strong>1/4</strong> de una etapa de <strong>240 km</strong> y por la tarde <strong>2/3 de lo que le queda</strong>.
                </p>
                <p>
                  Arrastra <strong>M</strong> hasta los kilómetros de la mañana y <strong>T</strong> hasta el total acumulado tras la tarde.
                </p>
                <Note tone="blue">
                  Marcado: M = {es(state.morning)} km · T = {es(state.total)} km (pasos de 10 km).
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: situar M y T en la etapa de 240 km">
                  {[0, 60, 120, 180, 240].map((km) => (
                    <g key={km} pointerEvents="none">
                      <line x1={xKm(km)} y1={72} x2={xKm(km)} y2={250} stroke="#e3e5f3" strokeWidth={1.2} />
                      <text x={xKm(km)} y={272} textAnchor="middle" fontSize={12} fill={C.muted}>
                        {km} km
                      </text>
                    </g>
                  ))}

                  {/* Barra 1: Mañana M */}
                  <g>
                    <text x={LEFT} y={102} fontSize={13} fill={C.ink} pointerEvents="none">
                      Mañana M (1/4 de 240 km)
                    </text>
                    <line x1={LEFT} y1={128} x2={RIGHT} y2={128} stroke={C.ink} strokeOpacity={0.25} strokeWidth={2} pointerEvents="none" />
                    <rect
                      x={LEFT}
                      y={116}
                      width={Math.max(0, xKm(state.morning) - LEFT)}
                      height={24}
                      rx={5}
                      fill={`${colM}33`}
                      stroke={colM}
                      strokeWidth={1.6}
                      pointerEvents="none"
                    />
                    <text x={xKm(state.morning)} y={104} textAnchor="middle" fontSize={13} fill={colM} pointerEvents="none">
                      M: {es(state.morning)} km
                    </text>
                    <DraggablePoint
                      x={xKm(state.morning)}
                      y={128}
                      label="Kilómetros de la mañana M"
                      color={colM}
                      step={(RIGHT - LEFT) / (MAX_KM / STEP_KM)}
                      onMove={(mx) =>
                        setState((s) => ({
                          ...s,
                          morning: Math.max(0, Math.min(MAX_KM, Math.round((((mx - LEFT) / (RIGHT - LEFT)) * MAX_KM) / STEP_KM) * STEP_KM)),
                          checked: false,
                        }))
                      }
                    />
                  </g>

                  {/* Barra 2: Total acumulado T */}
                  <g>
                    <text x={LEFT} y={184} fontSize={13} fill={C.ink} pointerEvents="none">
                      Total acumulado T (mañana + 2/3 de lo que queda)
                    </text>
                    <line x1={LEFT} y1={210} x2={RIGHT} y2={210} stroke={C.ink} strokeOpacity={0.25} strokeWidth={2} pointerEvents="none" />
                    <rect
                      x={LEFT}
                      y={198}
                      width={Math.max(0, xKm(state.total) - LEFT)}
                      height={24}
                      rx={5}
                      fill={`${colT}33`}
                      stroke={colT}
                      strokeWidth={1.6}
                      pointerEvents="none"
                    />
                    <text x={xKm(state.total)} y={244} textAnchor="middle" fontSize={13} fill={colT} pointerEvents="none">
                      T: {es(state.total)} km
                    </text>
                    <DraggablePoint
                      x={xKm(state.total)}
                      y={210}
                      label="Kilómetros totales acumulados T"
                      color={colT}
                      step={(RIGHT - LEFT) / (MAX_KM / STEP_KM)}
                      onMove={(mx) =>
                        setState((s) => ({
                          ...s,
                          total: Math.max(0, Math.min(MAX_KM, Math.round((((mx - LEFT) / (RIGHT - LEFT)) * MAX_KM) / STEP_KM) * STEP_KM)),
                          checked: false,
                        }))
                      }
                    />
                  </g>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
