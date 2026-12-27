"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
const PORTATIL_SRC = "/lesson/notebook/decimales-porcentajes-3eso/portatil.png";

function PortatilFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 24} y={y - 18} width={48} height={30} rx={3} fill="#e0f2fe" stroke={C.ink} strokeWidth={1.6} />
      <rect x={x - 19} y={y - 13} width={38} height={20} fill="#ffffff" stroke={C.ink} strokeWidth={1.1} />
      <path d={`M${x - 28},${y + 12} H${x + 28} L${x + 32},${y + 19} H${x - 32} Z`} fill="#e2e8f0" stroke={C.ink} strokeWidth={1.5} />
    </g>
  );
}

const LEFT = 56;
const RIGHT = 440;
const MAX_EUR = 240;
const STEP_EUR = 2;
const xEur = (eur: number) => LEFT + (eur / MAX_EUR) * (RIGHT - LEFT);

type State = { afterUp: number; afterDown: number; checked: boolean };
const INITIAL: State = { afterUp: 170, afterDown: 150, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    afterUp: Math.round(num(s.afterUp, INITIAL.afterUp, 0, MAX_EUR) / STEP_EUR) * STEP_EUR,
    afterDown: Math.round(num(s.afterDown, INITIAL.afterDown, 0, MAX_EUR) / STEP_EUR) * STEP_EUR,
    checked: s.checked === true,
  };
};

export function checkChainedVariation(afterUp: number, afterDown: number) {
  if (afterUp !== 180) {
    return {
      ok: false,
      message: `Tras subir un 20 % marcas ${es(afterUp)} €. Multiplica 150 · 1,20 = 180 €.`,
    };
  }
  if (afterDown === 150) {
    return {
      ok: false,
      message:
        "Parece que +20 % y −20 % se anulan, pero la rebaja se aplica sobre 180 €, no sobre 150 €: 180 · 0,80 = 144 € (un 4 % menos).",
    };
  }
  if (afterDown !== 144) {
    return {
      ok: false,
      message: `El precio final marca ${es(afterDown)} €. Rebajar un 20 % a 180 € es multiplicar 180 · 0,80 = 144 €.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: 150 · 1,20 = 180 € y 180 · 0,80 = 144 € (índice global 1,20 · 0,80 = 0,96, un −4 %).",
  };
}

export default function T09VariacionesPorcentuales() {
  const [state, setState] = useNotebookState("n3e-09", INITIAL, validate);
  const result = state.checked ? checkChainedVariation(state.afterUp, state.afterDown) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Índice de variación",
      beats: 3,
      tutor: {
        say: ["El índice de variación convierte cualquier aumento o descuento en una sola multiplicación."],
        doubts: [
          {
            id: "indice",
            label: "¿Cuándo es mayor o menor que 1?",
            message: "En un aumento es 1 + 0,01x (> 1); en una rebaja es 1 − 0,01x (< 1).",
          },
        ],
      },
    },
    {
      title: "Hallar la cantidad inicial",
      beats: 3,
      tutor: {
        say: ["Para volver al valor de partida tras un porcentaje, divide entre el índice de variación."],
        doubts: [
          {
            id: "error",
            label: "¿Por qué no basta restar el 35 % a 783 €?",
            message: "Porque el 35 % se calculó sobre los 580 € iniciales, no sobre los 783 € finales.",
          },
        ],
      },
    },
    {
      title: "Variaciones porcentuales encadenadas",
      beats: 3,
      tutor: {
        say: ["Cuando se encadenan porcentajes, se multiplican sus índices de variación."],
        doubts: [
          {
            id: "anulan",
            label: "¿Subir un 20 % y bajar un 20 % deja el mismo precio?",
            message: "No: 1,20 · 0,80 = 0,96. El precio final es un 4 % menor que el inicial.",
          },
        ],
      },
    },
    {
      title: "Reto: variaciones encadenadas",
      done: solved,
      tutor: {
        say: ["Aplica primero +20 % a 150 € para situar P₁ y luego −20 % sobre P₁ para situar P₂."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "P₁ = 150 · 1,20 = 180 €. Después calcula P₂ = 180 · 0,80.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-09"
      title="Aumentos y disminuciones porcentuales"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; en una sola multiplicación">Índice de variación</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para aplicar una variación de un solo golpe multiplicamos por el <strong>índice de variación</strong>:
                  </p>
                  <Formula tex="\text{aumento } +x\,\%:\ \text{índice } = 1 + 0{,}01x" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="460\text{ €} \xrightarrow{+20\,\%} 460 \cdot 1{,}20 = 552\text{ €}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\text{rebaja } -x\,\%:\ \text{índice } = 1 - 0{,}01x" />
                    <Formula tex="620\text{ €} \xrightarrow{-40\,\%} 620 \cdot 0{,}60 = 372\text{ €}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de aumento del 20 % y rebaja del 40 %">
                    <text x={44} y={64} fontSize={14} fill={C.curve}>
                      Billete 460 € (+20 % → × 1,20)
                    </text>
                    <rect x={44} y={76} width={220} height={34} fill={`${C.curve}2e`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={154} y={98} textAnchor="middle" fontSize={13} fill={C.curve}>
                      460 € (100 %)
                    </text>
                    {beat >= 1 && (
                      <g>
                        <rect x={264} y={76} width={44} height={34} fill={`${C.tangent}3d`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={286} y={98} textAnchor="middle" fontSize={12} fill={C.tangent}>
                          +92
                        </text>
                        <text x={320} y={98} fontSize={14} fontWeight={600} fill={C.tangent}>
                          = 552 €
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <text x={44} y={176} fontSize={14} fill={C.ink}>
                          Nevera 620 € (−40 % → × 0,60)
                        </text>
                        <rect x={44} y={190} width={216} height={34} fill={`${C.tangent}38`} stroke={C.tangent} strokeWidth={1.6} />
                        <rect x={260} y={190} width={144} height={34} fill={`${INK.red}28`} stroke={INK.red} strokeDasharray="4 3" strokeWidth={1.5} />
                        <text x={152} y={212} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                          372 € (60 %)
                        </text>
                        <text x={332} y={212} textAnchor="middle" fontSize={13} fill={INK.red}>
                          −248 € (−40 %)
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
              <PageHeading eyebrow="Explicar; deshacer la variación">Hallar la cantidad inicial</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un ordenador portátil cuesta <strong>783 €</strong> tras subir un <strong>35 %</strong>. ¿Cuál era su precio inicial?
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>Como el precio se multiplicó por 1,35, para volver atrás dividimos:</p>
                    <Formula tex="\text{inicial} = 783 : 1{,}35 = 580\text{ €}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Error frecuente: quitar el 35 % a 783 € da 783 · 0,65 = 508,95 €, que es menor que el precio original.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Portátil de 580 € que sube 35 % hasta 783 € frente al error 508,95 €">
                    <Sketch
                      src={PORTATIL_SRC}
                      x={414}
                      y={58}
                      w={60}
                      h={42}
                      fallback={<PortatilFallback x={414} y={58} />}
                    />
                    <text x={44} y={84} fontSize={14} fill={C.tangent}>
                      Correcto: 580 € · 1,35 = 783 €
                    </text>
                    <rect x={44} y={98} width={220} height={34} fill={`${C.tangent}33`} stroke={C.tangent} strokeWidth={1.6} />
                    <rect x={264} y={98} width={77} height={34} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={154} y={120} textAnchor="middle" fontSize={13} fill={C.tangent}>
                      580 €
                    </text>
                    <text x={302} y={120} textAnchor="middle" fontSize={12} fill={C.curve}>
                      +35 % (+203)
                    </text>
                    <line x1={341} y1={90} x2={341} y2={252} stroke={C.ink} strokeDasharray="4 4" />
                    <text x={341} y={272} textAnchor="middle" fontSize={13} fill={C.ink}>
                      783 €
                    </text>

                    {beat >= 2 && (
                      <g>
                        <text x={44} y={184} fontSize={14} fill={INK.red}>
                          Error: 783 · 0,65 = 508,95 € (si sube +35 % → 687,08 €)
                        </text>
                        <rect x={44} y={198} width={193} height={34} fill={`${INK.red}28`} stroke={INK.red} strokeWidth={1.6} />
                        <rect x={237} y={198} width={67.5} height={34} fill={`${INK.red}14`} stroke={INK.red} strokeDasharray="4 3" strokeWidth={1.4} />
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
              <PageHeading eyebrow="Explicar; multiplicar índices">Variaciones porcentuales encadenadas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un artículo de <strong>200 €</strong> sube primero un <strong>20 %</strong> y después baja un <strong>20 %</strong>. ¿Vuelve a 200 €?
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="200 \xrightarrow{+20\,\%} 200 \cdot 1{,}20 = 240\text{ €}" />
                    <Formula tex="240 \xrightarrow{-20\,\%} 240 \cdot 0{,}80 = 192\text{ €}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\text{Índice global} = 1{,}20 \cdot 0{,}80 = 0{,}96 \;\to\; -4\,\%" />
                    <Note tone="red">El segundo porcentaje se aplica sobre 240 €, no sobre 200 €.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cadena de barras 200 €, 240 € (+20 %) y 192 € (−20 %)">
                    <text x={44} y={62} fontSize={13} fill={C.ink}>
                      Inicial: 200 €
                    </text>
                    <rect x={44} y={72} width={250} height={30} fill={`${C.curve}2e`} stroke={C.curve} strokeWidth={1.6} />
                    <line x1={294} y1={66} x2={294} y2={244} stroke={C.ink} strokeDasharray="4 4" />

                    {beat >= 1 && (
                      <g>
                        <text x={44} y={132} fontSize={13} fill={C.tangent}>
                          +20 % sobre 200 → 240 €
                        </text>
                        <rect x={44} y={142} width={300} height={30} fill={`${C.tangent}33`} stroke={C.tangent} strokeWidth={1.6} />
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <text x={44} y={202} fontSize={13} fill={C.point}>
                          −20 % sobre 240 → 192 € (faltan 8 € respecto a 200 €)
                        </text>
                        <rect x={44} y={212} width={240} height={30} fill={`${C.point}33`} stroke={C.point} strokeWidth={1.6} />
                        <rect x={284} y={212} width={10} height={30} fill={`${INK.red}48`} stroke={INK.red} strokeWidth={1.4} />
                        <text x={240} y={276} textAnchor="middle" fontSize={15} fontWeight={600} fill={INK.red}>
                          Variación neta: −8 € de 200 € = −4 %
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const colUp = solved ? C.tangent : C.curve;
        const colDown = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Variaciones encadenadas en tienda</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Un abrigo costaba <strong>150 €</strong>. Primero sube un <strong>20 %</strong> (marca <strong>P₁</strong>) y después se rebaja un <strong>20 %</strong> sobre ese nuevo precio (marca <strong>P₂</strong>).
                </p>
                <Note tone="blue">
                  Marcado: P₁ = {es(state.afterUp)} € · P₂ = {es(state.afterDown)} € (pasos de 2 €).
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: situar P1 (+20 %) y P2 (−20 % después) partiendo de 150 €">
                  {[0, 60, 120, 180, 240].map((eur) => (
                    <g key={eur} pointerEvents="none">
                      <line x1={xEur(eur)} y1={52} x2={xEur(eur)} y2={256} stroke="#e3e5f3" strokeWidth={1.2} />
                      <text x={xEur(eur)} y={278} textAnchor="middle" fontSize={12} fill={C.muted}>
                        {eur} €
                      </text>
                    </g>
                  ))}

                  {/* Referencia fija 150 € */}
                  <g pointerEvents="none">
                    <text x={LEFT} y={66} fontSize={13} fill={C.muted}>
                      Precio inicial: 150 €
                    </text>
                    <rect x={LEFT} y={76} width={xEur(150) - LEFT} height={22} rx={4} fill={`${C.muted}26`} stroke={C.muted} strokeWidth={1.5} />
                    <line x1={xEur(150)} y1={72} x2={xEur(150)} y2={254} stroke={C.muted} strokeDasharray="4 4" strokeWidth={1.5} />
                  </g>

                  {/* P1 (+20 %) */}
                  <g>
                    <text x={LEFT} y={134} fontSize={13} fill={C.ink} pointerEvents="none">
                      {hsub("P₁ tras +20 % sobre 150 €")}
                    </text>
                    <rect
                      x={LEFT}
                      y={144}
                      width={Math.max(0, xEur(state.afterUp) - LEFT)}
                      height={24}
                      rx={4}
                      fill={`${colUp}33`}
                      stroke={colUp}
                      strokeWidth={1.6}
                      pointerEvents="none"
                    />
                    <text x={xEur(state.afterUp)} y={134} textAnchor="middle" fontSize={13} fill={colUp} pointerEvents="none">
                      {hsub("P₁: ")}{es(state.afterUp)} €
                    </text>
                    <DraggablePoint
                      x={xEur(state.afterUp)}
                      y={156}
                      label="Precio intermedio P1"
                      color={colUp}
                      step={((RIGHT - LEFT) / MAX_EUR) * STEP_EUR}
                      onMove={(mx) =>
                        setState((s) => ({
                          ...s,
                          afterUp: Math.max(0, Math.min(MAX_EUR, Math.round((((mx - LEFT) / (RIGHT - LEFT)) * MAX_EUR) / STEP_EUR) * STEP_EUR)),
                          checked: false,
                        }))
                      }
                    />
                  </g>

                  {/* P2 (-20 % sobre P1) */}
                  <g>
                    <text x={LEFT} y={206} fontSize={13} fill={C.ink} pointerEvents="none">
                      {hsub("P₂ tras −20 % sobre P₁")}
                    </text>
                    <rect
                      x={LEFT}
                      y={216}
                      width={Math.max(0, xEur(state.afterDown) - LEFT)}
                      height={24}
                      rx={4}
                      fill={`${colDown}33`}
                      stroke={colDown}
                      strokeWidth={1.6}
                      pointerEvents="none"
                    />
                    <text x={xEur(state.afterDown)} y={256} textAnchor="middle" fontSize={13} fill={colDown} pointerEvents="none">
                      {hsub("P₂: ")}{es(state.afterDown)} €
                    </text>
                    <DraggablePoint
                      x={xEur(state.afterDown)}
                      y={228}
                      label="Precio final P2"
                      color={colDown}
                      step={((RIGHT - LEFT) / MAX_EUR) * STEP_EUR}
                      onMove={(mx) =>
                        setState((s) => ({
                          ...s,
                          afterDown: Math.max(0, Math.min(MAX_EUR, Math.round((((mx - LEFT) / (RIGHT - LEFT)) * MAX_EUR) / STEP_EUR) * STEP_EUR)),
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
