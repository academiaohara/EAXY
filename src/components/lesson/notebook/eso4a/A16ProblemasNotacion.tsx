"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { nat } from "../naturales-1eso/shared";

import { hsub } from "../svg-sub";
const BALLENA_SRC = "/lesson/notebook/decimales-2-4esoa/ballena-azul.png";

function BallenaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <path
        d={`M${x - 28},${y + 4} C${x - 24},${y - 12} ${x + 12},${y - 12} ${x + 22},${y + 2} C${x + 14},${y + 10} ${x - 16},${y + 10} ${x - 28},${y + 4}Z`}
        fill="#bfdbfe"
        stroke={C.ink}
        strokeWidth={1.6}
      />
      <path d={`M${x + 22},${y + 2} L${x + 32},${y - 7} L${x + 29},${y + 2} L${x + 33},${y + 9} Z`} fill="#93c5fd" stroke={C.ink} strokeWidth={1.4} />
      <circle cx={x - 18} cy={y} r={1.8} fill={C.ink} />
    </g>
  );
}

const WHALE_DIGITS = [1, 3, 8];

function format138(comma: number): string {
  const intPart = WHALE_DIGITS.slice(0, comma + 1).join("");
  const fracPart = WHALE_DIGITS.slice(comma + 1).join("");
  return fracPart ? `${intPart},${fracPart}` : intPart;
}

type State = { comma: number; expWhale: number; expRatio: number; checked: boolean };
const INITIAL: State = { comma: 2, expWhale: 6, expRatio: -10, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    comma: Math.round(num(s.comma, INITIAL.comma, 0, WHALE_DIGITS.length - 1)),
    expWhale: Math.round(num(s.expWhale, INITIAL.expWhale, 0, 10)),
    expRatio: Math.round(num(s.expRatio, INITIAL.expRatio, -10, 30)),
    checked: s.checked === true,
  };
};

/** Reto: 138 t = 1,38 · 10⁸ g y cociente frente a virus (10⁻¹⁸ g) = 1,38 · 10²⁶ virus. */
export function checkBallenaYVirus(comma: number, expWhale: number, expRatio: number) {
  if (comma !== 0) {
    return {
      ok: false,
      message: `Tienes ${format138(comma)} en la mantisa de 138 t. Para que quede entre 1 y 10, coloca la coma tras el 1 (1,38).`,
    };
  }
  if (expWhale !== 8) {
    return {
      ok: false,
      message: `Has marcado 1,38 · 10^(${es(expWhale)}) g. Como 1 t = 10⁶ g y 138 = 1,38 · 10², resulta 1,38 · 10⁸ g.`,
    };
  }
  if (expRatio === -10) {
    return {
      ok: false,
      message: "Has puesto 10⁻¹⁰ (como si sumaras 8 + (−18)). Para comparar cuántos virus caben, divide: 8 − (−18) = 26.",
    };
  }
  if (expRatio !== 26) {
    return {
      ok: false,
      message: `Has marcado 1,38 · 10^(${es(expRatio)}) virus. Al dividir 1,38 · 10⁸ entre 10⁻¹⁸ se restan exponentes: 8 − (−18) = 26.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: 138 t = 1,38 · 10⁸ g, y hacen falta 1,38 · 10²⁶ virus para igualar el peso de una ballena azul.",
  };
}

export default function A16ProblemasNotacion() {
  const [state, setState] = useNotebookState("n4a-16", INITIAL, validate);
  const result = state.checked
    ? checkBallenaYVirus(state.comma, state.expWhale, state.expRatio)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Estrategia: unidades y orden de magnitud",
      beats: 3,
      tutor: {
        say: ["Antes de operar, unifica unidades y estima el orden de magnitud para cazar errores de exponente."],
        doubts: [
          {
            id: "cabello",
            label: "¿Cómo paso km/h a cm/h?",
            message: "1 km = 10⁵ cm, así que 1,6 · 10⁻⁸ km/h = 1,6 · 10⁻³ cm/h. En 30 días (720 h) crece 1,152 cm.",
          },
        ],
      },
    },
    {
      title: "Ejemplo: presupuesto y cota relativa",
      beats: 3,
      tutor: {
        say: ["Con un presupuesto grande redondeado a 2 cifras significativas, el error relativo baja al entorno del 1,5 %."],
        doubts: [
          {
            id: "cota-presupuesto",
            label: "¿De dónde sale la cota 5 · 10⁷ €?",
            message: "3 430 millones = 3,43 · 10⁹ €. Al redondear a 3,4 · 10⁹ €, la primera cifra suprimida ocupa el orden 10⁷: cota 5 · 10⁷ €.",
          },
        ],
      },
    },
    {
      title: "Ejemplo: de moléculas a ballenas",
      beats: 3,
      tutor: {
        say: ["Los cocientes entre masas astronómicas o animales y masas microscópicas suman los exponentes al restar un negativo."],
        doubts: [
          {
            id: "agua",
            label: "¿Por qué 18 / (6,02 · 10²³) da exponente −23?",
            message: "18 = 1,8 · 10¹: 1 − 23 = −22, y al dividir 1,8 : 6,02 ≈ 0,299 ajustamos la coma a 2,99 · 10⁻²³ g.",
          },
        ],
      },
    },
    {
      title: "Reto: ballena azul frente a un virus",
      done: solved,
      tutor: {
        say: ["Pasa primero las 138 toneladas de la ballena a gramos y luego divide entre el peso de un virus (10⁻¹⁸ g)."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "1 t = 10⁶ g → 138 t = 1,38 · 10⁸ g. Después divide entre 10⁻¹⁸: exponente 8 − (−18) = 26.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-16"
      title="Problemas con decimales y notación científica"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; método de trabajo">Unidades y orden de magnitud</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En problemas científicos sigue este orden:</p>
                    <Note tone="blue">
                      1. Unifica unidades y pasa a notación científica. 2. Estima el orden de magnitud. 3. Opera y redondea.
                    </Note>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Ejemplo: el cabello crece a <strong>1,6 · 10⁻⁸ km/h</strong>. ¿Cuántos centímetros crece en 30 días?
                    </p>
                    <Formula tex="1{,}6 \cdot 10^{-8}\text{ km/h} \cdot 10^{5}\text{ cm/km} = 1{,}6 \cdot 10^{-3}\text{ cm/h}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Un mes de 30 días tiene 30 · 24 = 720 h:</p>
                    <Formula tex="720 \cdot 1{,}6 \cdot 10^{-3} = 1{,}152\text{ cm}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Conversión de unidades en el crecimiento del cabello">
                    <rect x={40} y={42} width={400} height={60} rx={8} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={1.5} />
                    <text x={58} y={68} fontSize={13} fontWeight={600} fill={C.curve}>
                      Paso 1; Misma unidad (km → cm)
                    </text>
                    <text x={58} y={90} fontSize={14} fill={C.ink}>
                      {hsub("1 km = 10⁵ cm ⇒ 1,6 · 10⁻⁸ km/h = 1,6 · 10⁻³ cm/h")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={40} y={122} width={400} height={60} rx={8} fill={`${C.point}14`} stroke={C.point} strokeWidth={1.5} />
                        <text x={58} y={148} fontSize={13} fontWeight={600} fill={C.point}>
                          Paso 2; Tiempo en horas (30 días)
                        </text>
                        <text x={58} y={170} fontSize={14} fill={C.ink}>
                          {hsub("30 · 24 = 720 h = 7,2 · 10² h")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={40} y={202} width={400} height={74} rx={8} fill={`${C.tangent}16`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={58} y={230} fontSize={13} fontWeight={600} fill={C.tangent}>
                          Paso 3; Producto de mantisas y potencias
                        </text>
                        <text x={58} y={256} fontSize={15} fontWeight={700} fill={C.ink}>
                          {hsub("(7,2 · 1,6) · 10²⁻³ = 11,52 · 10⁻¹ = 1,152 cm")}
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
              <PageHeading eyebrow="Ejemplo desarrollado; errores en cifras grandes">Presupuesto y cota relativa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un presupuesto regional es de <strong>{nat(3430)} millones de €</strong>. En notación científica:
                    </p>
                    <Formula tex={`3\\,430\\text{ millones} = 3{,}43 \\cdot 10^{9}\\text{ €}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al aproximar con 2 cifras significativas (3,4 · 10⁹ €), la primera cifra suprimida vale 10⁷:</p>
                    <Formula tex="E_a < 5 \cdot 10^{7}\text{ €}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La cota del error relativo baja por debajo del 1,5 %:</p>
                    <Formula tex="E_r < \dfrac{5 \cdot 10^{7}}{3{,}4 \cdot 10^{9}} = \dfrac{5}{3{,}4} \cdot 10^{-2} \approx 0{,}0147 \approx 0{,}015" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cota del error absoluto y relativo en un presupuesto de 3 430 millones">
                    <text x={44} y={50} fontSize={13} fill={C.muted}>
                      {hsub("Escala alrededor de 3,4 · 10⁹ €:")}
                    </text>
                    <rect x={80} y={84} width={320} height={44} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.5} />
                    <line x1={56} y1={106} x2={424} y2={106} stroke={C.ink} strokeWidth={1.6} />
                    <circle cx={240} cy={106} r={5.5} fill={C.tangent} />
                    <circle cx={240 + (3 / 5) * 160} cy={106} r={6} fill={C.curve} />
                    <text x={80} y={150} textAnchor="middle" fontSize={12} fill={C.muted}>
                      {hsub("3,35 · 10⁹")}
                    </text>
                    <text x={240} y={150} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                      {hsub("3,4 · 10⁹ €")}
                    </text>
                    <text x={400} y={150} textAnchor="middle" fontSize={12} fill={C.muted}>
                      {hsub("3,45 · 10⁹")}
                    </text>
                    <text x={240 + (3 / 5) * 160} y={74} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                      {hsub("3,43 · 10⁹ €")}
                    </text>

                    {beat >= 1 && (
                      <text x={240} y={192} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                        {hsub("Cota absoluta: E_a < 5 · 10⁷ € (50 millones)")}
                      </text>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={44} y={222} width={392} height={58} rx={8} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={1.5} />
                        <text x={240} y={248} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                          {hsub("E_r < (5 · 10⁷) / (3,4 · 10⁹) ≈ 0,015 (1,5 %)")}
                        </text>
                        <text x={240} y={268} textAnchor="middle" fontSize={12} fill={C.ink}>
                          Con 2 cifras significativas ya es una aproximación fina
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
              <PageHeading eyebrow="Ejemplo desarrollado; extremos de escala">De moléculas a ballenas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Dosis de vacuna:</strong> 0,05 cm³ con {nat(100000000)} bacterias/cm³:
                    </p>
                    <Formula tex="(5 \cdot 10^{-2}) \cdot 10^{8} = 5 \cdot 10^{6}\text{ bacterias}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Molécula de agua:</strong> en 18 g hay 6,02 · 10²³ moléculas. Una pesa:
                    </p>
                    <Formula tex="\dfrac{18}{6{,}02 \cdot 10^{23}} \approx 2{,}99 \cdot 10^{-23}\text{ g}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Para comparar una ballena (138 t) con un virus (10⁻¹⁸ g), pasa todo a gramos y divide: los exponentes se restan.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación de masas desde un virus y una molécula de agua hasta una ballena azul">
                    <Sketch
                      src={BALLENA_SRC}
                      x={386}
                      y={70}
                      w={86}
                      h={46}
                      fallback={<BallenaFallback x={386} y={70} />}
                    />
                    <text x={44} y={62} fontSize={13} fontWeight={600} fill={C.curve}>
                      {hsub("Ballena azul: 138 t = 1,38 · 10⁸ g")}
                    </text>
                    <text x={44} y={84} fontSize={12} fill={C.muted}>
                      {hsub("(1 t = 1 000 kg = 10⁶ g)")}
                    </text>

                    <line x1={52} y1={164} x2={428} y2={164} stroke={C.ink} strokeWidth={1.6} />
                    <circle cx={96} cy={164} r={6} fill={C.point} />
                    <text x={96} y={194} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.point}>
                      {hsub("Molécula: ~10⁻²³ g")}
                    </text>

                    <circle cx={196} cy={164} r={6} fill={INK.red} />
                    <text x={196} y={142} textAnchor="middle" fontSize={12} fontWeight={600} fill={INK.red}>
                      {hsub("Virus: 10⁻¹⁸ g")}
                    </text>

                    <circle cx={386} cy={164} r={6.5} fill={C.curve} />
                    <text x={386} y={194} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                      {hsub("Ballena: 1,38 · 10⁸ g")}
                    </text>

                    {beat >= 2 && (
                      <g>
                        <path d="M200,174 Q291,246 382,174" fill="none" stroke={C.tangent} strokeWidth={2.2} />
                        <text x={291} y={248} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                          Salto: 8 − (−18) = 26 órdenes de magnitud
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const X_DIG = 148;
        const W_CELL = 44;
        const commaPx = X_DIG + (state.comma + 1) * W_CELL;

        const EXP1_L = 148;
        const EXP1_R = 428;
        const xExp1 = (n: number) => EXP1_L + (n / 10) * (EXP1_R - EXP1_L);

        const EXP2_L = 72;
        const EXP2_R = 428;
        const xExp2 = (n: number) => EXP2_L + ((n + 10) / 40) * (EXP2_R - EXP2_L);

        const col1 = solved ? C.tangent : C.curve;
        const col2 = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ballena azul frente a un virus</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Un virus pesa <strong>10⁻¹⁸ g</strong> y una ballena azul <strong>138 t</strong> (1 t = 10⁶ g).
                </p>
                <p>1. Pasa la masa de la ballena a gramos en notación científica:</p>
                <Formula tex={`138\\text{ t} = ${format138(state.comma).replace(",", "{,}")} \\cdot 10^{${state.expWhale}}\\text{ g}`} />
                <p>2. Ajusta cuántos virus igualan el peso de la ballena:</p>
                <Formula tex={`\\text{virus} = ${format138(state.comma).replace(",", "{,}")} \\cdot 10^{${state.expRatio}}`} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: convertir 138 t a gramos y calcular cuántos virus igualan a una ballena">
                  <Sketch
                    src={BALLENA_SRC}
                    x={74}
                    y={64}
                    w={84}
                    h={46}
                    fallback={<BallenaFallback x={74} y={64} />}
                  />
                  <text x={X_DIG} y={24} fontSize={12} fontWeight={600} fill={C.ink} pointerEvents="none">
                    {hsub("1. Normaliza 138 t en gramos (a · 10ⁿ g)")}
                  </text>
                  {WHALE_DIGITS.map((d, i) => (
                    <g key={i} pointerEvents="none">
                      <rect
                        x={X_DIG + i * W_CELL}
                        y={34}
                        width={W_CELL - 4}
                        height={36}
                        rx={5}
                        fill={i === state.comma ? `${col1}18` : "#fffef7"}
                        stroke="#264e8238"
                      />
                      <text x={X_DIG + i * W_CELL + (W_CELL - 4) / 2} y={58} textAnchor="middle" fontSize={20} fill={C.ink}>
                        {d}
                      </text>
                    </g>
                  ))}
                  <text x={commaPx - 2} y={74} textAnchor="middle" fontSize={28} fontWeight={700} fill={INK.red} pointerEvents="none">
                    ,
                  </text>
                  <DraggablePoint
                    x={commaPx - 2}
                    y={88}
                    label="Coma de 138"
                    color={INK.red}
                    step={W_CELL}
                    onMove={(mx) => {
                      const k = Math.round((mx - X_DIG) / W_CELL) - 1;
                      setState((s) => ({ ...s, comma: Math.max(0, Math.min(WHALE_DIGITS.length - 1, k)), checked: false }));
                    }}
                  />

                  <line x1={EXP1_L} y1={138} x2={EXP1_R} y2={138} stroke={C.ink} strokeWidth={1.5} pointerEvents="none" />
                  {Array.from({ length: 11 }, (_, n) => (
                    <g key={`w${n}`} pointerEvents="none">
                      <line x1={xExp1(n)} y1={133} x2={xExp1(n)} y2={143} stroke={C.ink} />
                      {n % 2 === 0 && (
                        <text x={xExp1(n)} y={158} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {n}
                        </text>
                      )}
                    </g>
                  ))}
                  <text x={xExp1(state.expWhale)} y={122} textAnchor="middle" fontSize={12} fontWeight={600} fill={col1} pointerEvents="none">
                    n = {state.expWhale}
                  </text>
                  <DraggablePoint
                    x={xExp1(state.expWhale)}
                    y={138}
                    label="Exponente de gramos de la ballena"
                    color={col1}
                    step={(EXP1_R - EXP1_L) / 10}
                    onMove={(mx) => {
                      const n = Math.round(((mx - EXP1_L) / (EXP1_R - EXP1_L)) * 10);
                      setState((s) => ({ ...s, expWhale: Math.max(0, Math.min(10, n)), checked: false }));
                    }}
                  />

                  <line x1={32} y1={184} x2={448} y2={184} stroke="#e3e5f3" strokeWidth={1.4} pointerEvents="none" />

                  <text x={EXP2_L} y={214} fontSize={12} fontWeight={600} fill={C.ink} pointerEvents="none">
                    {hsub("2. Cociente (masa ballena : 10⁻¹⁸ g) → exponente de 10ⁿ virus")}
                  </text>
                  <line x1={EXP2_L} y1={258} x2={EXP2_R} y2={258} stroke={C.ink} strokeWidth={1.6} pointerEvents="none" />
                  {[-10, 0, 10, 20, 30].map((n) => (
                    <g key={`r${n}`} pointerEvents="none">
                      <line x1={xExp2(n)} y1={252} x2={xExp2(n)} y2={264} stroke={C.ink} />
                      <text x={xExp2(n)} y={280} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {es(n)}
                      </text>
                    </g>
                  ))}
                  <text x={xExp2(state.expRatio)} y={240} textAnchor="middle" fontSize={12} fontWeight={600} fill={col2} pointerEvents="none">
                    n = {es(state.expRatio)}
                  </text>
                  <DraggablePoint
                    x={xExp2(state.expRatio)}
                    y={258}
                    label="Exponente del número de virus"
                    color={col2}
                    step={(EXP2_R - EXP2_L) / 40}
                    onMove={(mx) => {
                      const n = Math.round(((mx - EXP2_L) / (EXP2_R - EXP2_L)) * 40) - 10;
                      setState((s) => ({ ...s, expRatio: Math.max(-10, Math.min(30, n)), checked: false }));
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
