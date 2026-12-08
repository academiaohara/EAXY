"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { Round, Solid } from "../naturales-1eso/solidos";

const EMBUDO_SRC = "/lesson/notebook/cuerpos-vol-3eso/embudo-conico.png";

function EmbudoFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <ellipse cx={x} cy={y - 26} rx={28} ry={8} fill="#fef3c7" stroke={C.ink} strokeWidth={1.7} />
      <polygon points={`${x - 28},${y - 26} ${x + 28},${y - 26} ${x + 7},${y + 10} ${x - 7},${y + 10}`} fill="#fde68a" stroke={C.ink} strokeWidth={1.7} />
      <rect x={x - 5} y={y + 10} width={10} height={18} fill="#fef3c7" stroke={C.ink} strokeWidth={1.6} />
    </g>
  );
}

const MIN_P = 2;
const MAX_P = 10;

type State = { puntaH: number; coneVol: number; checked: boolean };
const INITIAL: State = { puntaH: 4, coneVol: 150, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    puntaH: Math.round(num(s.puntaH, INITIAL.puntaH, MIN_P, MAX_P)),
    coneVol: Math.round(num(s.coneVol, INITIAL.coneVol, 0, 270) / 30) * 30,
    checked: s.checked === true,
  };
};

/**
 * Reto:
 * 1) Pirámide cuadrangular de lado L = 6 cm y altura H = 12 cm (V_total = 144 cm³).
 *    Al cortar dejando una punta superior de altura puntaH, el tronco inferior vale 126 cm³ cuando puntaH = 6 cm.
 * 2) En un cilindro de 270 cm³, marcar el nivel que ocupa un cono de la misma base y altura (90 cm³).
 */
export function checkFrustumAndCone(puntaH: number, coneVol: number) {
  const smallVol = Math.round(((puntaH * puntaH * puntaH) / 12) * 100) / 100;
  const frustumVol = Math.round((144 - smallVol) * 100) / 100;
  if (puntaH !== 6) {
    return {
      ok: false,
      message: `Con punta superior de altura ${puntaH} cm, la base de corte mide ${es(puntaH / 2, 2)} cm y el tronco tiene volumen 144 − ${es(smallVol, 2)} = ${es(frustumVol, 2)} cm³ (debe valer 126 cm³).`,
    };
  }
  if (coneVol !== 90) {
    return {
      ok: false,
      message: `El tronco ya mide 126 cm³, pero marcas ${coneVol} cm³ en el cilindro de 270 cm³. Un cono de igual base y altura ocupa la tercera parte.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: con punta de 6 cm (base superior 3 × 3 cm), el tronco vale 144 − 18 = 126 cm³, y el cono ocupa 270 : 3 = 90 cm³.",
  };
}

const PYR_CX = 128;
const PYR_BASE_Y = 264;
const PYR_H = 12;
const PYR_SCALE = 15; // 12 cm = 180 px -> punta en y = 84
const PYR_R = 54;
const CYL_TOP = 84;
const CYL_BOT = 264;

export default function T63VolumenPiramideCono() {
  const [state, setState] = useNotebookState("n3e-63", INITIAL, validate);
  const result = state.checked ? checkFrustumAndCone(state.puntaH, state.coneVol) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Un tercio del prisma o del cilindro",
      beats: 3,
      tutor: {
        say: ["El volumen de una pirámide o de un cono es un tercio del área de su base por la altura."],
        doubts: [
          {
            id: "base",
            label: "¿Sirve para cualquier base?",
            message: "Sí: triangular, cuadrada, hexagonal o circular; siempre es (1/3) · A_base · h.",
          },
        ],
      },
    },
    {
      title: "Troncos por semejanza y resta",
      beats: 3,
      tutor: {
        say: ["Un tronco es el cuerpo grande completo menos el cuerpo pequeño semejante que se recorta en la punta."],
        doubts: [
          {
            id: "semejanza",
            label: "¿Cómo hallo el radio o lado del corte?",
            message: "Por semejanza (Tales): la razón entre las alturas h_pequeño / H_grande es igual a r / R.",
          },
        ],
      },
    },
    {
      title: "Ejemplo: tronco de cono",
      beats: 3,
      tutor: {
        say: ["Calcula primero el radio del cono pequeño por proporción, luego los dos volúmenes y réstalos."],
        doubts: [
          {
            id: "orden",
            label: "¿Por qué la altura del pequeño es 18 cm?",
            message: "Porque el cono grande mide 30 cm y el tronco se corta a 12 cm de la base: 30 − 12 = 18 cm.",
          },
        ],
      },
    },
    {
      title: "Reto: tronco y cono",
      done: solved,
      tutor: {
        say: ["Coloca el corte de la pirámide (V_total = 144 cm³) para dejar un tronco de 126 cm³, y marca un tercio de 270 cm³."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Para que el tronco mida 126 cm³, la punta retirada debe valer 144 − 126 = 18 cm³. Prueba con mitad de altura (6 cm, lado 3 cm).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-63"
      title="Volumen de la pirámide, del cono y de sus troncos"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · proporción 1 a 3">Un tercio del prisma o del cilindro</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El volumen de una <strong>pirámide</strong> o un <strong>cono</strong> es exactamente{" "}
                    <strong>un tercio</strong> del volumen del prisma o cilindro con su misma base y altura:
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="V_{\text{pirámide}} = \dfrac{1}{3} A_{\text{base}} \cdot h" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="V_{\text{cono}} = \dfrac{1}{3}\pi r^2 \cdot h = \dfrac{1}{3}\,V_{\text{cilindro}}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pirámide frente a prisma y cono frente a cilindro">
                    <Solid kind="piramide" n={4} cx={98} cy={236} r={54} h={142} color={C.secant} />
                    <text x={158} y={170} textAnchor="middle" fontSize={18} fill={C.ink}>
                      →
                    </text>
                    <Solid kind="prisma" n={4} cx={216} cy={236} r={54} h={142} color={C.curve} />
                    {beat >= 1 && (
                      <g>
                        <rect x={178} y={189} width={76} height={47} fill={`${C.secant}40`} stroke={C.secant} strokeWidth={1.5} />
                        <text x={156} y={276} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.secant}>
                          V = 1/3 · V<tspan fontSize={10} dy={2}>prisma</tspan>
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <Round kind="cono" cx={332} cy={236} r={42} h={142} color={C.tangent} />
                        <Round kind="cilindro" cx={422} cy={236} r={42} h={142} color={C.curve} />
                        <rect x={380} y={189} width={84} height={47} fill={`${C.tangent}38`} />
                        <text x={378} y={276} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                          V = 1/3 · V<tspan fontSize={10} dy={2}>cilindro</tspan>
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
              <PageHeading eyebrow="Explicar · cortar por un plano paralelo">Troncos por semejanza y resta</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al cortar un cono o una pirámide por un plano paralelo a la base, se separa una punta pequeña{" "}
                    <strong>semejante</strong> al cuerpo original.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>Por semejanza, el radio (o lado) y la altura del cono pequeño mantienen la misma razón:</p>
                    <Formula tex="\dfrac{h_{\text{menor}}}{H_{\text{mayor}}} = \dfrac{r}{R}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="V_{\text{tronco}} = V_{\text{mayor}} - V_{\text{menor}}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cono completo dividido en cono pequeño superior y tronco inferior">
                    {/* Cono completo a la izquierda */}
                    <Round kind="cono" cx={130} cy={254} r={74} h={184} color={C.curve} />
                    <line x1={130} y1={70} x2={130} y2={254} stroke={C.curve} strokeWidth={1.5} strokeDasharray="4 3" />
                    <text x={52} y={168} textAnchor="end" fontSize={13} fill={C.curve}>
                      H
                    </text>
                    <text x={166} y={272} textAnchor="middle" fontSize={13} fill={C.curve}>
                      R
                    </text>

                    {beat >= 1 && (
                      <g>
                        {/* Plano de corte */}
                        <ellipse cx={130} cy={180} rx={44.4} ry={16} fill={`${C.secant}24`} stroke={C.secant} strokeWidth={2} />
                        <line x1={130} y1={180} x2={174.4} y2={180} stroke={C.secant} strokeWidth={2} />
                        <text x={182} y={184} fontSize={13} fill={C.secant}>
                          r
                        </text>
                        <text x={138} y={128} fontSize={13} fill={C.secant}>
                          h<tspan fontSize={10} dy={2}>menor</tspan>
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <text x={242} y={176} textAnchor="middle" fontSize={18} fill={C.ink}>
                          =
                        </text>
                        {/* Cono pequeño arriba + tronco abajo separados */}
                        <Round kind="cono" cx={356} cy={146} r={44} h={84} color={INK.red} />
                        <text x={412} y={114} fontSize={12} fill={INK.red}>
                          se quita
                        </text>
                        {/* Tronco */}
                        <path d="M282,254 L312,186 A44,15 0 0 0 400,186 L430,254" fill={`${C.tangent}26`} stroke={C.tangent} strokeWidth={2.2} />
                        <ellipse cx={356} cy={186} rx={44} ry={15} fill={`${C.tangent}2e`} stroke={C.tangent} strokeWidth={2} />
                        <path d="M282,254 A74,24 0 0 0 430,254" fill="none" stroke={C.tangent} strokeWidth={2.2} />
                        <path d="M282,254 A74,24 0 0 1 430,254" fill="none" stroke={C.tangent} strokeWidth={1.2} strokeDasharray="4 3" />
                        <text x={356} y={294} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                          V<tspan fontSize={10} dy={2}>tronco</tspan><tspan dy={-2}> = V</tspan><tspan fontSize={10} dy={2}>mayor</tspan><tspan dy={-2}> − V</tspan><tspan fontSize={10} dy={2}>menor</tspan>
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
          return (
            <>
              <PageHeading eyebrow="Explicar · ejemplo resuelto">Ejemplo: tronco de cono</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Cono de <strong>10 cm</strong> de radio y <strong>30 cm</strong> de altura, cortado a <strong>12 cm</strong> de la base (π ≈ 3,14):
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>El cono pequeño mide 30 − 12 = 18 cm de alto:</p>
                    <Formula tex="\dfrac{18}{30} = \dfrac{x}{10} \;\Rightarrow\; x = 6\,\text{cm}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="V = \tfrac{1}{3}\pi \cdot 10^2 \cdot 30 - \tfrac{1}{3}\pi \cdot 6^2 \cdot 18 = 3\,140 - 678{,}24 = 2\,461{,}76\,\text{cm}^3" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Embudo cónico y esquema del tronco de cono de radios 10 cm y 6 cm">
                    <Sketch
                      src={EMBUDO_SRC}
                      x={98}
                      y={156}
                      w={104}
                      h={112}
                      fallback={
                        <g transform="translate(98 156) scale(1.6) translate(-98 -156)">
                          <EmbudoFallback x={98} y={156} />
                        </g>
                      }
                    />
                    <Round kind="cono" cx={314} cy={254} r={76} h={184} color={C.curve} />
                    <ellipse cx={314} cy={180} rx={45.6} ry={16} fill={`${C.secant}26`} stroke={C.secant} strokeWidth={2} />
                    <line x1={314} y1={180} x2={359.6} y2={180} stroke={C.secant} strokeWidth={2} />
                    <text x={337} y={172} textAnchor="middle" fontSize={12} fill={C.secant}>
                      {beat >= 1 ? "x = 6" : "x = ?"}
                    </text>
                    <line x1={314} y1={254} x2={390} y2={254} stroke={C.point} strokeWidth={2} />
                    <text x={352} y={244} textAnchor="middle" fontSize={12} fill={C.point}>
                      R = 10 cm
                    </text>
                    <text x={228} y={130} textAnchor="end" fontSize={12} fill={C.secant}>
                      18 cm
                    </text>
                    <text x={228} y={222} textAnchor="end" fontSize={12} fill={C.curve}>
                      12 cm
                    </text>
                    {beat >= 2 && (
                      <text x={314} y={294} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                        V = 3 140 − 678,24 = 2 461,76 cm³
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const cutY = PYR_BASE_Y - (PYR_H - state.puntaH) * PYR_SCALE;
        const ratio = state.puntaH / PYR_H;
        const cutR = PYR_R * ratio;
        const cutHalfW = cutR * Math.cos(Math.PI / 4);
        const cutHalfD = cutR * 0.38 * Math.sin(Math.PI / 4);
        const fillH = (state.coneVol / 270) * (CYL_BOT - CYL_TOP);
        const levelY = CYL_BOT - fillH;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Tronco de pirámide y cono</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  1. La pirámide cuadrada mide <strong>6 cm</strong> de lado y <strong>12 cm</strong> de altura (V<sub>total</sub> = 144 cm³). Arrastra el corte horizontal para que el{" "}
                  <strong>tronco inferior</strong> mida <strong>126 cm³</strong>.
                </p>
                <p>
                  2. Ajusta el nivel en el cilindro de <strong>270 cm³</strong> para marcar cuánto ocupa un cono de igual base y altura.
                </p>
                <Note tone="blue">
                  Punta retirada: h = {state.puntaH} cm (lado de corte = {es(state.puntaH / 2, 2)} cm).
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: corte del tronco de pirámide y volumen del cono en el cilindro">
                  {/* Izquierda: pirámide cortada */}
                  <g pointerEvents="none">
                    <text x={PYR_CX} y={32} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                      Pirámide (6 × 6 × 12 cm)
                    </text>
                    <line x1={38} y1={PYR_BASE_Y} x2={38} y2={PYR_BASE_Y - PYR_H * PYR_SCALE} stroke="#cbd5e1" strokeWidth={1.5} />
                    {[0, 3, 6, 9, 12].map((cm) => (
                      <g key={`p${cm}`}>
                        <line x1={33} y1={PYR_BASE_Y - cm * PYR_SCALE} x2={43} y2={PYR_BASE_Y - cm * PYR_SCALE} stroke={C.muted} strokeWidth={1.2} />
                        <text x={29} y={PYR_BASE_Y - cm * PYR_SCALE + 4} textAnchor="end" fontSize={11} fill={C.muted}>
                          {cm}
                        </text>
                      </g>
                    ))}
                    <Solid kind="piramide" n={4} cx={PYR_CX} cy={PYR_BASE_Y} r={PYR_R} h={PYR_H * PYR_SCALE} color={solved ? C.tangent : C.curve} />
                    {/* Sección de corte */}
                    <polygon
                      points={`${PYR_CX - cutHalfW},${cutY + cutHalfD} ${PYR_CX + cutHalfW},${cutY + cutHalfD} ${PYR_CX + cutHalfW},${cutY - cutHalfD} ${PYR_CX - cutHalfW},${cutY - cutHalfD}`}
                      fill={`${C.point}38`}
                      stroke={C.point}
                      strokeWidth={2}
                    />
                    <line x1={PYR_CX - 66} y1={cutY} x2={PYR_CX + 66} y2={cutY} stroke={C.point} strokeWidth={1.6} strokeDasharray="4 3" />
                    <text x={PYR_CX} y={298} textAnchor="middle" fontSize={13} fill={C.point}>
                      punta: {state.puntaH} cm · tronco: {12 - state.puntaH} cm
                    </text>
                  </g>
                  <DraggablePoint
                    x={PYR_CX + 66}
                    y={cutY}
                    label="Altura del plano de corte"
                    color={C.point}
                    step={PYR_SCALE}
                    onMove={(_, my) => {
                      const fromBase = Math.round((PYR_BASE_Y - my) / PYR_SCALE);
                      const nextPunta = Math.max(MIN_P, Math.min(MAX_P, PYR_H - fromBase));
                      setState((s) => ({ ...s, puntaH: nextPunta, checked: false }));
                    }}
                  />

                  {/* Derecha: cilindro de 270 cm³ */}
                  <g pointerEvents="none">
                    <text x={358} y={32} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.secant}>
                      Cilindro de 270 cm³
                    </text>
                    <rect
                      x={314}
                      y={levelY}
                      width={88}
                      height={fillH}
                      fill={solved ? `${C.tangent}40` : `${C.secant}33`}
                    />
                    <path d={`M314,${CYL_TOP} V${CYL_BOT} H402 V${CYL_TOP}`} fill="none" stroke={C.ink} strokeWidth={2} />
                    <ellipse cx={358} cy={CYL_TOP} rx={44} ry={10} fill="none" stroke={C.ink} strokeWidth={1.6} />
                    {[0, 90, 180, 270].map((v) => {
                      const yy = CYL_BOT - (v / 270) * (CYL_BOT - CYL_TOP);
                      return (
                        <g key={`c${v}`}>
                          <line x1={314} x2={328} y1={yy} y2={yy} stroke={C.ink} strokeWidth={1.2} />
                          <text x={308} y={yy + 4} textAnchor="end" fontSize={11} fill={C.muted}>
                            {v}
                          </text>
                        </g>
                      );
                    })}
                    <line x1={314} y1={levelY} x2={416} y2={levelY} stroke={C.secant} strokeWidth={2} />
                    <text x={358} y={298} textAnchor="middle" fontSize={13} fill={C.secant}>
                      {state.coneVol} cm³
                    </text>
                  </g>
                  <DraggablePoint
                    x={416}
                    y={levelY}
                    label="Volumen del cono en el cilindro"
                    color={C.secant}
                    step={(30 / 270) * (CYL_BOT - CYL_TOP)}
                    onMove={(_, my) => {
                      const raw = ((CYL_BOT - my) / (CYL_BOT - CYL_TOP)) * 270;
                      const nextV = Math.max(0, Math.min(270, Math.round(raw / 30) * 30));
                      setState((s) => ({ ...s, coneVol: nextV, checked: false }));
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
