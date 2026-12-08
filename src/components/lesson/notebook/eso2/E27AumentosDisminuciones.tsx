"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const BILLETE_SRC = "/lesson/notebook/proporcionalidad-2eso/billete-avion.png";
const ETIQUETA_SRC = "/lesson/notebook/proporcionalidad-2eso/etiqueta-rebaja.png";
const CHAQUETA_SRC = "/lesson/notebook/proporcionalidad-2eso/chaqueta.png";

function BilleteFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 28} y={y - 14} width={56} height={28} rx={4} fill="#ecebfc" stroke={C.ink} strokeWidth={1.6} />
      <line x1={x + 8} y1={y - 14} x2={x + 8} y2={y + 14} stroke={C.ink} strokeDasharray="3 3" strokeWidth={1.2} />
      <path d={`M${x - 16},${y + 3} L${x - 4},${y - 4} L${x - 6},${y + 5} Z`} fill={C.curve} />
    </g>
  );
}

function EtiquetaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 24},${y - 12} H${x + 12} L${x + 24},${y} L${x + 12},${y + 12} H${x - 24} Z`} fill="#fee2e2" stroke={C.ink} strokeWidth={1.6} />
      <circle cx={x - 16} cy={y} r={3} fill="#ffffff" stroke={C.ink} strokeWidth={1.3} />
    </g>
  );
}

function ChaquetaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path
        d={`M${x - 12},${y - 20} L${x - 26},${y - 8} L${x - 20},${y + 4} L${x - 14},${y - 2} V${y + 22} H${x + 14} V${y - 2} L${x + 20},${y + 4} L${x + 26},${y - 8} L${x + 12},${y - 20} Q${x},${y - 14} ${x - 12},${y - 20} Z`}
        fill="#dbeafe"
        stroke={C.ink}
        strokeWidth={1.6}
      />
      <line x1={x} y1={y - 16} x2={x} y2={y + 22} stroke={C.ink} strokeWidth={1.2} />
    </g>
  );
}


const RED = INK.red;

/* Reto: una escala común de euros (2,4 px por euro). */
const LEFT = 60;
const PX_EUR = 2.4;
const xPrice = (p: number) => LEFT + p * PX_EUR;
const JACKET_FULL = 120;
const COAT_FULL = 150;
const JACKET_Y = 112;
const COAT_Y = 222;
const BAR_H = 30;

type State = { jacket: number; coatBefore: number; checked: boolean };
const INITIAL: State = { jacket: JACKET_FULL, coatBefore: COAT_FULL, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    jacket: Math.round(num(s.jacket, INITIAL.jacket, 0, JACKET_FULL)),
    coatBefore: Math.round(num(s.coatBefore, INITIAL.coatBefore, 0, COAT_FULL)),
    checked: s.checked === true,
  };
};

/** «= 25 %» si el porcentaje es exacto (con una cifra decimal) y «≈ 23,3 %» si se redondea. */
const pctRelation = (part: number, whole: number) => {
  const p = (part / whole) * 100;
  return Math.abs(p * 10 - Math.round(p * 10)) < 1e-9 ? `= ${es(p)} %` : `≈ ${es(p, 1)} %`;
};

/**
 * Validador puro del reto. Cada barra se corta en dos trozos:
 * - chaqueta (120 €): el trozo de rebaja tiene que ser el 30 % de 120 € ⇒ corte en 84 €;
 * - abrigo (150 € tras subir un 25 %): el trozo de subida tiene que ser el 25 % del
 *   trozo inicial, no de 150 € ⇒ corte en 120 €.
 * La corrección dice qué porcentaje representa el trozo marcado, sin dar el corte.
 */
export function checkPriceBars(jacket: number, coatBefore: number) {
  if (jacket !== 84) {
    const off = JACKET_FULL - jacket;
    if (off <= 0) {
      return { ok: false, message: "La barra de la chaqueta sigue entera: corta el trozo de la rebaja." };
    }
    const lead = off === 30 ? "Has quitado 30 €, no el 30 %. " : "";
    return {
      ok: false,
      message: `${lead}La rebaja marcada mide 120 − ${es(jacket)} = ${es(off)} €, y ${es(off)} : 120 ${pctRelation(off, JACKET_FULL)}. El trozo rebajado tiene que ser el 30 % de 120 €.`,
    };
  }
  const rise = COAT_FULL - coatBefore;
  if (coatBefore <= 0 || rise <= 0) {
    return { ok: false, message: "Corta la barra del abrigo en dos trozos: el precio inicial y la subida." };
  }
  if (coatBefore !== 120) {
    const lead = coatBefore === 112 || coatBefore === 113 ? "Has quitado el 25 % de 150 €. " : "";
    return {
      ok: false,
      message: `${lead}La subida marcada mide 150 − ${es(coatBefore)} = ${es(rise)} €, y ${es(rise)} : ${es(coatBefore)} ${pctRelation(rise, coatBefore)} del precio inicial. Tiene que ser el 25 % del precio inicial, no de 150 €.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: la chaqueta queda en 120 · 0,70 = 84 € y el abrigo costaba 150 : 1,25 = 120 €, porque 120 · 1,25 = 150 €.",
  };
}

/** Llave horizontal bajo (o sobre) un tramo, con su rótulo por fuera. */
function Brace({ x1, x2, y, label, color, up = false }: { x1: number; x2: number; y: number; label: string; color: string; up?: boolean }) {
  const d = up ? -8 : 8;
  return (
    <g pointerEvents="none">
      <path d={`M${x1},${y} V${y + d} H${x2} V${y}`} fill="none" stroke={color} strokeWidth={2} />
      <text x={(x1 + x2) / 2} y={up ? y + d - 8 : y + d + 18} textAnchor="middle" fontSize={14} fontWeight={700} fill={color}>
        {label}
      </text>
    </g>
  );
}

export default function E27AumentosDisminuciones() {
  const [state, setState] = useNotebookState("n2e-27", INITIAL, validate);
  const result = state.checked ? checkPriceBars(state.jacket, state.coatBefore) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Aumento porcentual",
      beats: 3,
      tutor: {
        say: ["Calcula el aumento y súmalo, o multiplica directamente por 1 + a/100."],
        doubts: [
          {
            id: "suma",
            label: "¿Por qué es más del 100 %?",
            message: "Porque mantienes el 100 % inicial y le añades el 20 %: en total, el 120 %.",
          },
        ],
      },
    },
    {
      title: "Disminución porcentual",
      beats: 3,
      tutor: {
        say: ["Calcula el descuento y réstalo, o multiplica directamente por 1 − a/100."],
        doubts: [
          {
            id: "resta",
            label: "¿Qué porcentaje queda por pagar?",
            message: "Al quitar un 15 % de descuento queda el 85 % del precio original.",
          },
        ],
      },
    },
    {
      title: "Deshacer una subida",
      beats: 3,
      tutor: {
        say: ["El precio final es el 125 % del inicial. Para volver atrás, divide entre 1,25."],
        doubts: [
          {
            id: "inversa",
            label: "¿Por qué no vale quitar el 25 % al final?",
            message: "El 25 % se calculó sobre el precio inicial (120 €), no sobre 150 €. Quitar el 25 % de 150 € da 112,50 €, que es distinto.",
          },
        ],
      },
    },
    {
      title: "Dos precios en tienda",
      done: solved,
      tutor: {
        say: ["Corta cada barra en dos trozos: lo que se paga y la rebaja; el precio inicial y la subida."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Chaqueta: la rebaja son 3 décimas de 120 €. Abrigo: 150 € son 5 cuartos del precio inicial, así que el inicial son 4 de esos 5 trozos.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-27"
      title="Aumentos y disminuciones porcentuales"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          /* 460 € = 280 px: cada trozo del 20 % mide 56 px (92 €). */
          const X0 = 50;
          const PIECE = 56;
          return (
            <>
              <PageHeading eyebrow="Explicar · sumar al 100 %">Aumento porcentual</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Un billete de avión costaba 460 € y sube un 20 %. Partimos el precio en cinco trozos del 20 %:</p>
                  <Formula tex="460 : 5 = 92\,\text{€}" />
                  <Reveal at={1} beat={beat}>
                    <p>La subida añade un trozo más:</p>
                    <Formula tex="460 + 92 = 552\,\text{€}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Ahora hay seis trozos: el 120 %. En un solo paso se multiplica por 1,20:</p>
                    <Formula tex="460 \cdot 1{,}20 = 552\,\text{€}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barra de 460 € en cinco trozos del 20 %; la subida añade un sexto trozo y el total es el 120 %">
                    <Sketch src={BILLETE_SRC} x={410} y={60} w={68} h={36} fallback={<BilleteFallback x={410} y={60} />} />
                    <text x={X0} y={120} fontSize={14} fill={C.curve}>
                      460 € = 100 %
                    </text>
                    {Array.from({ length: 5 }, (_, i) => (
                      <g key={i}>
                        <rect x={X0 + i * PIECE} y={134} width={PIECE} height={38} fill={`${C.curve}2e`} stroke={C.curve} strokeWidth={1.6} />
                        <text x={X0 + i * PIECE + PIECE / 2} y={158} textAnchor="middle" fontSize={12} fill={C.curve}>
                          20 %
                        </text>
                      </g>
                    ))}
                    {beat >= 1 && (
                      <g>
                        <rect x={X0 + 5 * PIECE} y={134} width={PIECE} height={38} fill={`${C.tangent}40`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={X0 + 5.5 * PIECE} y={158} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tangent}>
                          +20 %
                        </text>
                        <text x={X0 + 5.5 * PIECE} y={122} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                          +92 €
                        </text>
                      </g>
                    )}
                    {beat >= 2 && <Brace x1={X0} x2={X0 + 6 * PIECE} y={182} label="120 % = 552 €" color={C.tangent} />}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          /* 900 € = 360 px: veinte trocitos del 5 % de 18 px (45 €). */
          const X0 = 50;
          const PIECE = 18;
          return (
            <>
              <PageHeading eyebrow="Explicar · restar al 100 %">Disminución porcentual</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Un televisor de 900 € se rebaja un 15 %. Partimos el precio en veinte trocitos del 5 %:</p>
                  <Formula tex="900 : 20 = 45\,\text{€}" />
                  <Reveal at={1} beat={beat}>
                    <p>La rebaja son tres trocitos:</p>
                    <Formula tex="3 \cdot 45 = 135\,\text{€}, \qquad 900 - 135 = 765\,\text{€}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Quedan diecisiete trocitos: el 85 %. En un solo paso se multiplica por 0,85:</p>
                    <Formula tex="900 \cdot 0{,}85 = 765\,\text{€}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barra de 900 € en veinte trocitos del 5 %; la rebaja quita tres y queda el 85 %">
                    <Sketch src={ETIQUETA_SRC} x={410} y={60} w={58} h={32} fallback={<EtiquetaFallback x={410} y={60} />} />
                    <text x={X0} y={120} fontSize={14} fill={C.curve}>
                      900 € = 100 %
                    </text>
                    {Array.from({ length: 20 }, (_, i) => {
                      const cut = beat >= 1 && i >= 17;
                      const kept = beat >= 2 && i < 17;
                      const color = cut ? RED : kept ? C.tangent : C.curve;
                      return (
                        <rect
                          key={i}
                          x={X0 + i * PIECE}
                          y={134}
                          width={PIECE}
                          height={38}
                          fill={cut ? `${RED}1f` : `${color}2e`}
                          stroke={color}
                          strokeWidth={1.2}
                          strokeDasharray={cut ? "4 3" : undefined}
                        />
                      );
                    })}
                    {beat >= 1 && (
                      <text x={X0 + 18.5 * PIECE} y={122} textAnchor="middle" fontSize={14} fontWeight={700} fill={RED}>
                        −135 €
                      </text>
                    )}
                    {beat >= 2 && <Brace x1={X0} x2={X0 + 17 * PIECE} y={182} label="85 % = 765 €" color={C.tangent} />}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          /* 2 px por euro: 150 € = 300 px; cada cuarto del precio inicial (30 €) mide 60 px. */
          const X0 = 60;
          const px = (e: number) => X0 + e * 2;
          return (
            <>
              <PageHeading eyebrow="Explicar · dividir entre el factor">Deshacer una subida</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Tras subir un 25 %, un abrigo cuesta 150 €. Ese precio es el 125 % del inicial:</p>
                  <Formula tex="x \cdot 1{,}25 = 150" />
                  <Reveal at={1} beat={beat}>
                    <p>El 125 % son cinco cuartos del precio inicial. Cada cuarto vale 150 : 5 = 30 €, y el inicial son cuatro:</p>
                    <Formula tex="x = \dfrac{150}{1{,}25} = 120\,\text{€}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">Error frecuente: quitar el 25 % de 150 € da 112,50 €. La subida fue el 25 % de 120 €, no de 150 €.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="150 € son cinco cuartos del precio inicial: el inicial son cuatro, 120 €; quitar el 25 % de 150 € da 112,50 €">
                    <text x={X0} y={92} fontSize={14} fill={C.curve}>
                      150 € = 125 %
                    </text>
                    {beat === 0 && <rect x={X0} y={100} width={300} height={36} fill={`${C.curve}2e`} stroke={C.curve} strokeWidth={1.6} />}
                    {beat >= 1 &&
                      Array.from({ length: 5 }, (_, i) => {
                        const color = i < 4 ? C.tangent : C.curve;
                        return (
                          <g key={i}>
                            <rect x={X0 + i * 60} y={100} width={60} height={36} fill={`${color}2e`} stroke={color} strokeWidth={1.6} />
                            <text x={X0 + i * 60 + 30} y={123} textAnchor="middle" fontSize={12} fill={color}>
                              30 €
                            </text>
                          </g>
                        );
                      })}
                    {beat >= 1 && <Brace x1={X0} x2={px(120)} y={146} label="100 % = 120 €" color={C.tangent} />}
                    {beat >= 2 && (
                      <g>
                        <line x1={px(120)} y1={96} x2={px(120)} y2={240} stroke={C.tangent} strokeDasharray="4 4" />
                        <text x={X0} y={200} fontSize={14} fill={RED}>
                          150 € − 25 % de 150 €
                        </text>
                        {Array.from({ length: 4 }, (_, i) => (
                          <rect
                            key={i}
                            x={X0 + i * 75}
                            y={208}
                            width={75}
                            height={28}
                            fill={i < 3 ? `${RED}26` : "none"}
                            stroke={RED}
                            strokeWidth={1.4}
                            strokeDasharray={i < 3 ? undefined : "4 3"}
                          />
                        ))}
                        <text x={px(112.5) - 4} y={256} textAnchor="end" fontSize={14} fontWeight={700} fill={RED}>
                          112,50 €
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const col = solved ? C.tangent : C.point;
        const setJacket = (mx: number) =>
          setState((s) => ({
            ...s,
            jacket: Math.max(0, Math.min(JACKET_FULL, Math.round((mx - LEFT) / PX_EUR))),
            checked: false,
          }));
        const setCoat = (mx: number) =>
          setState((s) => ({
            ...s,
            coatBefore: Math.max(0, Math.min(COAT_FULL, Math.round((mx - LEFT) / PX_EUR))),
            checked: false,
          }));
        const jx = xPrice(state.jacket);
        const cx = xPrice(state.coatBefore);
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Dos precios en tienda</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  1. Una chaqueta de <strong>120 €</strong> se rebaja un <strong>30 %</strong>. Corta su barra para separar lo que se paga de la rebaja.
                </p>
                <p>
                  2. Un abrigo cuesta <strong>150 €</strong> tras subir un <strong>25 %</strong>. Corta su barra para separar el precio <strong>inicial</strong> de la subida.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: cortar la barra de la chaqueta y la del abrigo">
                  <Sketch src={CHAQUETA_SRC} x={440} y={60} w={46} h={46} fallback={<ChaquetaFallback x={440} y={60} />} />

                  {/* Chaqueta: 120 € = lo que se paga + la rebaja */}
                  <g pointerEvents="none">
                    <text x={LEFT} y={JACKET_Y - 12} fontSize={13} fill={C.ink}>
                      Chaqueta: 120 €, rebaja del 30 %
                    </text>
                    <rect x={LEFT} y={JACKET_Y} width={jx - LEFT} height={BAR_H} fill={`${C.curve}2e`} stroke={C.curve} strokeWidth={1.6} />
                    <rect
                      x={jx}
                      y={JACKET_Y}
                      width={xPrice(JACKET_FULL) - jx}
                      height={BAR_H}
                      fill={`${RED}1f`}
                      stroke={RED}
                      strokeDasharray="4 3"
                      strokeWidth={1.4}
                    />
                    <text x={xPrice(JACKET_FULL) + 8} y={JACKET_Y + 20} fontSize={13} fill={C.muted}>
                      120 €
                    </text>
                    <line x1={jx} y1={JACKET_Y - 4} x2={jx} y2={JACKET_Y + BAR_H + 4} stroke={col} strokeWidth={2.5} />
                    <text x={jx} y={JACKET_Y + BAR_H + 26} textAnchor="middle" fontSize={13} fontWeight={700} fill={col}>
                      {es(state.jacket)} €
                    </text>
                  </g>
                  <DraggablePoint x={jx} y={JACKET_Y + BAR_H / 2} label="Corte de la barra de la chaqueta" color={col} step={PX_EUR} onMove={(mx) => setJacket(mx)} />

                  {/* Abrigo: 150 € = precio inicial + subida */}
                  <g pointerEvents="none">
                    <text x={LEFT} y={COAT_Y - 12} fontSize={13} fill={C.ink}>
                      Abrigo: 150 € después de subir un 25 %
                    </text>
                    <rect x={LEFT} y={COAT_Y} width={cx - LEFT} height={BAR_H} fill={`${C.curve}2e`} stroke={C.curve} strokeWidth={1.6} />
                    <rect
                      x={cx}
                      y={COAT_Y}
                      width={xPrice(COAT_FULL) - cx}
                      height={BAR_H}
                      fill={`${C.secant}24`}
                      stroke={C.secant}
                      strokeDasharray="4 3"
                      strokeWidth={1.4}
                    />
                    <text x={xPrice(COAT_FULL) + 8} y={COAT_Y + 20} fontSize={13} fill={C.muted}>
                      150 €
                    </text>
                    <line x1={cx} y1={COAT_Y - 4} x2={cx} y2={COAT_Y + BAR_H + 4} stroke={col} strokeWidth={2.5} />
                    <text x={cx} y={COAT_Y + BAR_H + 26} textAnchor="middle" fontSize={13} fontWeight={700} fill={col}>
                      {es(state.coatBefore)} €
                    </text>
                  </g>
                  <DraggablePoint x={cx} y={COAT_Y + BAR_H / 2} label="Corte de la barra del abrigo" color={col} step={PX_EUR} onMove={(mx) => setCoat(mx)} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
