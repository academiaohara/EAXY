"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const PAN_SRC = "/lesson/notebook/sistemas-2-4esoa/barra-pan.png";
const LECHE_SRC = "/lesson/notebook/sistemas-2-4esoa/carton-leche.png";

function BarraPanFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <ellipse cx={x} cy={y} rx={18} ry={8} fill="#fde68a" stroke={C.ink} strokeWidth={1.6} />
      <line x1={x - 9} y1={y - 5} x2={x - 4} y2={y + 1} stroke={C.secant} strokeWidth={1.4} />
      <line x1={x - 1} y1={y - 6} x2={x + 4} y2={y + 1} stroke={C.secant} strokeWidth={1.4} />
      <line x1={x + 7} y1={y - 5} x2={x + 11} y2={y + 1} stroke={C.secant} strokeWidth={1.4} />
    </g>
  );
}

function CartonLecheFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <polygon points={`${x - 10},${y - 8} ${x},${y - 16} ${x + 10},${y - 8}`} fill="#e0f2fe" stroke={C.ink} strokeWidth={1.5} />
      <rect x={x - 10} y={y - 8} width={20} height={22} rx={1.5} fill="#ffffff" stroke={C.ink} strokeWidth={1.5} />
      <rect x={x - 9} y={y - 1} width={18} height={8} fill="#bfdbfe" />
    </g>
  );
}

const LEFT = 86;
const RIGHT = 442;
const MAX_ITEM = 2; // 0 € .. 2,0 € en pasos de 0,1 €
const MAX_TOTAL = 12; // 0 € .. 12 €
const xItem = (eur: number) => LEFT + (eur / MAX_ITEM) * (RIGHT - LEFT);
const xTotal = (eur: number) => LEFT + (eur / MAX_TOTAL) * (RIGHT - LEFT);
const ITEM_STEP = ((RIGHT - LEFT) / MAX_ITEM) * 0.1;

const roundCents = (v: number) => Math.round(v * 100) / 100;
const roundTenth = (v: number) => Math.round(v * 10) / 10;

type State = { bread: number; milk: number; checked: boolean };
const INITIAL: State = { bread: 1.0, milk: 1.0, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    bread: roundTenth(num(s.bread, INITIAL.bread, 0, MAX_ITEM)),
    milk: roundTenth(num(s.milk, INITIAL.milk, 0, MAX_ITEM)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de A55 (problemas de compras):
 * 4 barras de pan (p) + 6 litros de leche (l) = 6,80 €
 * 3 barras de pan (p) + 4 litros de leche (l) = 4,70 €
 * Solución: p = 0,50 € y l = 0,80 €.
 */
export function checkBreadMilkProblem(bread: number, milk: number) {
  const buy1 = roundCents(4 * bread + 6 * milk);
  const buy2 = roundCents(3 * bread + 4 * milk);

  if (Math.abs(buy1 - 6.8) > 1e-6) {
    return {
      ok: false,
      message: `Con pan = ${es(bread)} € y leche = ${es(milk)} €, 4 barras y 6 litros cuestan ${es(buy1)} € en lugar de 6,8 €. Ajusta los precios.`,
    };
  }
  if (Math.abs(buy2 - 4.7) > 1e-6) {
    return {
      ok: false,
      message: `El primer ticket ya suma 6,8 €, pero 3 barras y 4 litros cuestan ${es(buy2)} € en vez de 4,7 €.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: una barra de pan cuesta 0,5 € y un litro de leche 0,8 € (4·0,5 + 6·0,8 = 6,8 € y 3·0,5 + 4·0,8 = 4,7 €).",
  };
}

export default function A55ProblemasCompras() {
  const [state, setState] = useNotebookState("n4a-55", INITIAL, validate);
  const result = state.checked ? checkBreadMilkProblem(state.bread, state.milk) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "De dos compras a dos ecuaciones",
      beats: 3,
      tutor: {
        say: ["Nombra cada incógnita con sus unidades y traduce cada ticket a una ecuación lineal."],
        doubts: [
          {
            id: "unidades",
            label: "¿Cómo elijo qué son x e y?",
            message: "Lo que te piden calcular: aquí x es el precio de un bocadillo (€) e y el de un refresco (€).",
          },
        ],
      },
    },
    {
      title: "Contar aciertos y errores",
      beats: 3,
      tutor: {
        say: ["Una ecuación cuenta las preguntas totales y la otra suma los puntos positivos y negativos."],
        doubts: [
          {
            id: "sentido",
            label: "¿Por qué conviene comprobar al final?",
            message: "Para verificar que los resultados son enteros positivos compatibles con las 48 preguntas.",
          },
        ],
      },
    },
    {
      title: "Rectángulo con perímetro y área",
      beats: 3,
      tutor: {
        say: ["El perímetro da una suma (x + y = 66) y el área da un producto (x·y = 1 040): un sistema no lineal."],
        doubts: [
          {
            id: "lados",
            label: "¿Por qué salen dos soluciones 40 y 26?",
            message: "Porque da igual llamar x a la base o a la altura: los dos lados del rectángulo miden 40 m y 26 m.",
          },
        ],
      },
    },
    {
      title: "Reto: pan y leche en la cesta",
      done: solved,
      tutor: {
        say: ["Ajusta el precio del pan (p) y de la leche (l) hasta cuadrar 6,80 € y 4,70 €."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Multiplica 4p + 6l = 6,8 por 3 y 3p + 4l = 4,7 por −4: al sumar queda 2l = 1,6 ⇒ l = 0,8 €.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-55"
      title="Problemas con sistemas (I)"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · compras y tickets">De dos compras a dos ecuaciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Elvira paga <strong>14 €</strong> por 4 bocadillos y 5 refrescos; Lorena paga <strong>8,40 €</strong> por 3 bocadillos y 2 refrescos.
                  </p>
                  <Formula tex="\begin{cases} 4x + 5y = 14 \\ 3x + 2y = 8{,}40 \end{cases}" />
                  <Reveal at={1} beat={beat}>
                    <p>Multiplicamos por <strong>3</strong> y por <strong>−4</strong> para eliminar <strong>x</strong>:</p>
                    <Formula tex="12x + 15y - (12x + 8y) = 42 - 33{,}6 \;\Rightarrow\; 7y = 8{,}4 \;\Rightarrow\; y = 1{,}20" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Con y = 1,20 €: 4x + 6 = 14 ⇒ x = 2 € por bocadillo. Comprobación: 3·2 + 2·1,20 = 8,40 € ✓.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos compras de bocadillos y refrescos traducidas a un sistema">
                    <text x={36} y={46} fontSize={14} fontWeight={600} fill={C.curve}>
                      Compra de Elvira: 4 bocadillos + 5 refrescos = 14 €
                    </text>
                    <rect x={36} y={58} width={224} height={34} rx={5} fill={`${C.curve}24`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={148} y={80} textAnchor="middle" fontSize={14} fill={C.curve}>
                      {beat >= 2 ? "4 · 2 € = 8 €" : "4x"}
                    </text>
                    <rect x={260} y={58} width={168} height={34} rx={5} fill={`${C.point}24`} stroke={C.point} strokeWidth={1.6} />
                    <text x={344} y={80} textAnchor="middle" fontSize={14} fill={C.point}>
                      {beat >= 1 ? "5 · 1,20 € = 6 €" : "5y"}
                    </text>

                    <text x={36} y={134} fontSize={14} fontWeight={600} fill={C.secant}>
                      Compra de Lorena: 3 bocadillos + 2 refrescos = 8,40 €
                    </text>
                    <rect x={36} y={146} width={168} height={34} rx={5} fill={`${C.curve}24`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={120} y={168} textAnchor="middle" fontSize={14} fill={C.curve}>
                      {beat >= 2 ? "3 · 2 € = 6 €" : "3x"}
                    </text>
                    <rect x={204} y={146} width={68} height={34} rx={5} fill={`${C.point}24`} stroke={C.point} strokeWidth={1.6} />
                    <text x={238} y={168} textAnchor="middle" fontSize={13} fill={C.point}>
                      {beat >= 1 ? "2,40 €" : "2y"}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={36} y={208} width={408} height={82} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={54} y={235} fontSize={14} fill={C.tangent}>
                          Reducción (×3 y ×(−4)): 7y = 8,40 → y = 1,20 € (refresco)
                        </text>
                        <text x={54} y={264} fontSize={14} fontWeight={600} fill={C.tangent}>
                          {beat >= 2 ? "Sustituyendo: x = 2 € (bocadillo) · 8 + 6 = 14 € ✓" : "Falta hallar x sustituyendo y = 1,20 €"}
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
              <PageHeading eyebrow="Explicar · conteo y puntuación">Contar aciertos y errores</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un test de <strong>48 preguntas</strong> suma <strong>0,75</strong> por acierto (<strong>a</strong>) y resta <strong>0,25</strong> por error (<strong>e</strong>). Si se contestan todas y se obtienen <strong>18 puntos</strong>:
                  </p>
                  <Formula tex="\begin{cases} a + e = 48 \\ 0{,}75a - 0{,}25e = 18 \end{cases}" />
                  <Reveal at={1} beat={beat}>
                    <p>Sustituimos <strong>e = 48 − a</strong> en la ecuación de puntos:</p>
                    <Formula tex="0{,}75a - 0{,}25(48 - a) = 18 \;\Rightarrow\; a - 12 = 18 \;\Rightarrow\; a = 30" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      30 aciertos y 18 errores (enteros no negativos): 30 · 0,75 − 18 · 0,25 = 22,5 − 4,5 = 18 puntos ✓.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reparto de 48 preguntas en 30 aciertos y 18 errores">
                    <text x={44} y={50} fontSize={14} fontWeight={600} fill={C.curve}>
                      Total de preguntas: a + e = 48
                    </text>
                    <rect x={44} y={66} width={245} height={36} rx={5} fill={`${C.tangent}28`} stroke={C.tangent} strokeWidth={1.6} />
                    <text x={166} y={89} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                      {beat >= 1 ? "a = 30 aciertos" : "a aciertos"}
                    </text>
                    <rect x={289} y={66} width={147} height={36} rx={5} fill={`${INK.red}20`} stroke={INK.red} strokeWidth={1.6} />
                    <text x={362} y={89} textAnchor="middle" fontSize={14} fontWeight={600} fill={INK.red}>
                      {beat >= 2 ? "e = 18 errores" : "e = 48 − a"}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={44} y={128} width={392} height={68} rx={8} fill={`${C.point}14`} stroke={C.point} strokeWidth={1.6} />
                        <text x={60} y={154} fontSize={14} fill={C.point}>
                          0,75a − 0,25(48 − a) = 0,75a − 12 + 0,25a = a − 12
                        </text>
                        <text x={60} y={179} fontSize={14} fontWeight={600} fill={C.point}>
                          a − 12 = 18  →  a = 30 aciertos
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={44} y={218} width={392} height={64} rx={8} fill={`${C.tangent}20`} stroke={C.tangent} strokeWidth={1.7} />
                        <text x={240} y={246} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                          +22,50 pts − 4,50 pts = 18,00 pts ✓
                        </text>
                        <text x={240} y={268} textAnchor="middle" fontSize={13} fill={C.tangent}>
                          30 y 18 son enteros positivos y suman 48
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
              <PageHeading eyebrow="Explicar · perímetro y área">Rectángulo con perímetro y área</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un rectángulo tiene <strong>132 m</strong> de perímetro y <strong>1 040 m²</strong> de área. Con lados <strong>x</strong> e <strong>y</strong>:
                  </p>
                  <Formula tex="\begin{cases} 2x + 2y = 132 \;\Rightarrow\; x + y = 66 \\ x \cdot y = 1\,040 \end{cases}" />
                  <Reveal at={1} beat={beat}>
                    <p>Despejamos <strong>y = 66 − x</strong> y sustituimos en el área:</p>
                    <Formula tex="x(66 - x) = 1\,040 \;\Rightarrow\; x^2 - 66x + 1\,040 = 0" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Resolviendo la ecuación de 2.º grado: x = 40 o x = 26. El rectángulo mide 40 m × 26 m.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectángulo de perímetro 132 metros y área 1040 metros cuadrados">
                    <rect x={92} y={48} width={296} height={176} rx={4} fill={`${C.curve}16`} stroke={C.curve} strokeWidth={2.2} />
                    <text x={240} y={36} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.curve}>
                      {beat >= 2 ? "x = 40 m" : "lado mayor: x"}
                    </text>
                    <text x={78} y={140} textAnchor="end" fontSize={15} fontWeight={600} fill={C.point}>
                      {beat >= 2 ? "y = 26 m" : "y = 66 − x"}
                    </text>
                    <text x={240} y={132} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.ink}>
                      Área = x · y = 1 040 m²
                    </text>
                    <text x={240} y={156} textAnchor="middle" fontSize={14} fill={C.muted}>
                      Perímetro = 2(x + y) = 132 m
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={44} y={244} width={392} height={54} rx={8} fill={`${beat >= 2 ? C.tangent : C.point}18`} stroke={beat >= 2 ? C.tangent : C.point} strokeWidth={1.6} />
                        <text x={240} y={268} textAnchor="middle" fontSize={14} fontWeight={600} fill={beat >= 2 ? C.tangent : C.point}>
                          {beat >= 2 ? "40 + 26 = 66 (P = 132 m)  ·  40 · 26 = 1 040 m² ✓" : "x² − 66x + 1 040 = 0  →  x = (66 ± 14) / 2"}
                        </text>
                        {beat >= 2 && (
                          <text x={240} y={288} textAnchor="middle" fontSize={12} fill={C.tangent}>
                            Lado mayor: 40 m · Lado menor: 26 m
                          </text>
                        )}
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const buy1 = roundCents(4 * state.bread + 6 * state.milk);
        const buy2 = roundCents(3 * state.bread + 4 * state.milk);
        const buy1Ok = Math.abs(buy1 - 6.8) < 1e-6;
        const buy2Ok = Math.abs(buy2 - 4.7) < 1e-6;
        const col1 = solved || buy1Ok ? C.tangent : C.curve;
        const col2 = solved || buy2Ok ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Pan y leche en la cesta</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Cuatro barras de pan (<strong>p</strong>) y seis litros de leche (<strong>l</strong>) cuestan <strong>6,80 €</strong>; tres barras y cuatro litros, <strong>4,70 €</strong>.
                </p>
                <p>Arrastra cada punto sobre la escala de precios (pasos de 0,10 €) hasta cuadrar los dos tickets:</p>
                <Note tone="blue">
                  Barra de pan (p): {es(state.bread)} € · Litro de leche (l): {es(state.milk)} €
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: barras de precio para barra de pan y cartón de leche">
                  {[0, 0.5, 1, 1.5, 2].map((eur) => (
                    <g key={`p${eur}`} pointerEvents="none">
                      <line x1={xItem(eur)} y1={24} x2={xItem(eur)} y2={134} stroke="#e3e5f3" strokeWidth={1.1} />
                      <text x={xItem(eur)} y={150} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {es(eur)} €
                      </text>
                    </g>
                  ))}

                  {/* Pan */}
                  <g>
                    <Sketch src={PAN_SRC} x={42} y={54} w={42} h={29} fallback={<BarraPanFallback x={42} y={54} />} />
                    <text x={LEFT} y={35} fontSize={13} fill={C.curve} pointerEvents="none">
                      Barra de pan (p)
                    </text>
                    <line x1={LEFT} y1={54} x2={RIGHT} y2={54} stroke="#cbd5e1" strokeWidth={2} pointerEvents="none" />
                    <rect
                      x={LEFT}
                      y={42}
                      width={Math.max(2, xItem(state.bread) - LEFT)}
                      height={24}
                      rx={4}
                      fill={`${solved ? C.tangent : C.curve}33`}
                      stroke={solved ? C.tangent : C.curve}
                      strokeWidth={1.6}
                      pointerEvents="none"
                    />
                    <text x={xItem(state.bread)} y={34} textAnchor="middle" fontSize={13} fill={solved ? C.tangent : C.curve} pointerEvents="none">
                      {es(state.bread)} €
                    </text>
                    <DraggablePoint
                      x={xItem(state.bread)}
                      y={54}
                      label="Precio de una barra de pan"
                      color={solved ? C.tangent : C.curve}
                      step={ITEM_STEP}
                      onMove={(mx) =>
                        setState((s) => ({
                          ...s,
                          bread: roundTenth(Math.max(0, Math.min(MAX_ITEM, ((mx - LEFT) / (RIGHT - LEFT)) * MAX_ITEM))),
                          checked: false,
                        }))
                      }
                    />
                  </g>

                  {/* Leche */}
                  <g>
                    <Sketch src={LECHE_SRC} x={42} y={110} w={32} h={42} fallback={<CartonLecheFallback x={42} y={110} />} />
                    <text x={LEFT} y={91} fontSize={13} fill={C.point} pointerEvents="none">
                      Litro de leche (l)
                    </text>
                    <line x1={LEFT} y1={110} x2={RIGHT} y2={110} stroke="#cbd5e1" strokeWidth={2} pointerEvents="none" />
                    <rect
                      x={LEFT}
                      y={98}
                      width={Math.max(2, xItem(state.milk) - LEFT)}
                      height={24}
                      rx={4}
                      fill={`${solved ? C.tangent : C.point}33`}
                      stroke={solved ? C.tangent : C.point}
                      strokeWidth={1.6}
                      pointerEvents="none"
                    />
                    <text x={xItem(state.milk)} y={90} textAnchor="middle" fontSize={13} fill={solved ? C.tangent : C.point} pointerEvents="none">
                      {es(state.milk)} €
                    </text>
                    <DraggablePoint
                      x={xItem(state.milk)}
                      y={110}
                      label="Precio de un litro de leche"
                      color={solved ? C.tangent : C.point}
                      step={ITEM_STEP}
                      onMove={(mx) =>
                        setState((s) => ({
                          ...s,
                          milk: roundTenth(Math.max(0, Math.min(MAX_ITEM, ((mx - LEFT) / (RIGHT - LEFT)) * MAX_ITEM))),
                          checked: false,
                        }))
                      }
                    />
                  </g>

                  {/* Escala inferior de los tickets (0..12 €) */}
                  <g pointerEvents="none">
                    {[0, 3, 6, 9, 12].map((eur) => (
                      <g key={`t${eur}`}>
                        <line x1={xTotal(eur)} y1={174} x2={xTotal(eur)} y2={284} stroke="#e3e5f3" strokeWidth={1.1} />
                        <text x={xTotal(eur)} y={302} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {es(eur)} €
                        </text>
                      </g>
                    ))}

                    <text x={LEFT} y={182} fontSize={13} fill={col1}>
                      4p + 6l = {es(buy1)} € (meta: 6,8 €)
                    </text>
                    <line x1={xTotal(6.8)} y1={188} x2={xTotal(6.8)} y2={220} stroke={C.tangent} strokeWidth={2} strokeDasharray="4 3" />
                    <rect
                      x={LEFT}
                      y={190}
                      width={Math.max(2, xTotal(Math.min(MAX_TOTAL, buy1)) - LEFT)}
                      height={22}
                      rx={4}
                      fill={`${col1}2b`}
                      stroke={col1}
                      strokeWidth={1.5}
                    />

                    <text x={LEFT} y={244} fontSize={13} fill={col2}>
                      3p + 4l = {es(buy2)} € (meta: 4,7 €)
                    </text>
                    <line x1={xTotal(4.7)} y1={250} x2={xTotal(4.7)} y2={282} stroke={C.tangent} strokeWidth={2} strokeDasharray="4 3" />
                    <rect
                      x={LEFT}
                      y={252}
                      width={Math.max(2, xTotal(Math.min(MAX_TOTAL, buy2)) - LEFT)}
                      height={22}
                      rx={4}
                      fill={`${col2}2b`}
                      stroke={col2}
                      strokeWidth={1.5}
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
