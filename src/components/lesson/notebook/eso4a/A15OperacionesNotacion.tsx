"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
const LEFT = 56;
const RIGHT = 236;
const EXP_L = 266;
const EXP_R = 446;

// Operación 1: (6 · 10⁸) : (1,6 · 10⁻²) = 3,75 · 10¹⁰
const M1_MIN = 1.0;
const M1_MAX = 6.0;
const xM1 = (v: number) => LEFT + ((v - M1_MIN) / (M1_MAX - M1_MIN)) * (RIGHT - LEFT);
const E1_MIN = 4;
const E1_MAX = 12;
const xE1 = (n: number) => EXP_L + ((n - E1_MIN) / (E1_MAX - E1_MIN)) * (EXP_R - EXP_L);

// Operación 2: 6 · 10⁻³ + 5 · 10⁻⁴ = 6,5 · 10⁻³
const M2_MIN = 1.0;
const M2_MAX = 11.0;
const xM2 = (v: number) => LEFT + ((v - M2_MIN) / (M2_MAX - M2_MIN)) * (RIGHT - LEFT);
const E2_MIN = -8;
const E2_MAX = 0;
const xE2 = (n: number) => EXP_L + ((n - E2_MIN) / (E2_MAX - E2_MIN)) * (EXP_R - EXP_L);

type State = { m1: number; e1: number; m2: number; e2: number; checked: boolean };
const INITIAL: State = { m1: 2.0, e1: 6, m2: 1.5, e2: -7, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const m1 = Math.round(num(s.m1, INITIAL.m1, M1_MIN, M1_MAX) * 4) / 4;
  const e1 = Math.round(num(s.e1, INITIAL.e1, E1_MIN, E1_MAX));
  const m2 = Math.round(num(s.m2, INITIAL.m2, M2_MIN, M2_MAX) * 2) / 2;
  const e2 = Math.round(num(s.e2, INITIAL.e2, E2_MIN, E2_MAX));
  return { m1, e1, m2, e2, checked: s.checked === true };
};

/** Reto: (6·10⁸):(1,6·10⁻²) = 3,75·10¹⁰ y 6·10⁻³ + 5·10⁻⁴ = 6,5·10⁻³. */
export function checkOperacionesNotacion(m1: number, e1: number, m2: number, e2: number) {
  if (Math.abs(m1 - 3.75) > 1e-9) {
    return {
      ok: false,
      message: `En el cociente has marcado mantisa ${es(m1, 2)}. Divide las mantisas: 6 : 1,6 = 3,75.`,
    };
  }
  if (e1 === 6) {
    return {
      ok: false,
      message: "En el cociente pusiste exponente 6 (= 8 − 2), pero hay que restar un negativo: 8 − (−2) = 8 + 2 = 10.",
    };
  }
  if (e1 !== 10) {
    return {
      ok: false,
      message: `En el cociente has marcado 10^(${es(e1)}). Resta los exponentes: 8 − (−2) = 10.`,
    };
  }
  if (e2 === -7) {
    return {
      ok: false,
      message: "En la suma has puesto 10⁻⁷: nunca se suman los exponentes al sumar. Iguala ambos términos a la mayor potencia (10⁻³).",
    };
  }
  if (e2 !== -3) {
    return {
      ok: false,
      message: `En la suma has marcado 10^(${es(e2)}). El mayor exponente de los sumandos es −3, luego el resultado lleva 10⁻³.`,
    };
  }
  if (Math.abs(m2 - 6.5) > 1e-9) {
    return {
      ok: false,
      message: `Has puesto mantisa ${es(m2, 1)} · 10⁻³. Al pasar 5 · 10⁻⁴ a 0,5 · 10⁻³, queda 6 + 0,5 = 6,5.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: (6 · 10⁸) : (1,6 · 10⁻²) = 3,75 · 10¹⁰ y 6 · 10⁻³ + 5 · 10⁻⁴ = 6,5 · 10⁻³.",
  };
}

export default function A15OperacionesNotacion() {
  const [state, setState] = useNotebookState("n4a-15", INITIAL, validate);
  const result = state.checked
    ? checkOperacionesNotacion(state.m1, state.e1, state.m2, state.e2)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Producto y cociente: mantisas y exponentes",
      beats: 3,
      tutor: {
        say: ["Multiplica o divide las mantisas por un lado y suma o resta los exponentes por otro. Si la mantisa sale fuera de [1, 10), normaliza."],
        doubts: [
          {
            id: "restar-negativo",
            label: "¿Por qué 10⁸ : 10⁻² da 10¹⁰?",
            message: "Porque al dividir se restan exponentes: 8 − (−2) = 8 + 2 = 10.",
          },
        ],
      },
    },
    {
      title: "Potencias y reajuste de la mantisa",
      beats: 3,
      tutor: {
        say: ["En (a · 10ⁿ)ᵏ se eleva a a k y se multiplican los exponentes n · k; después se ajusta la coma si pasa de 10."],
        doubts: [
          {
            id: "normalizar",
            label: "¿Cómo normalizo 37,665 · 10⁸?",
            message: "Corres la coma un lugar a la izquierda (3,7665) y compensas sumando 1 al exponente: 3,7665 · 10⁹.",
          },
        ],
      },
    },
    {
      title: "Sumar y restar: igualar exponentes",
      beats: 3,
      tutor: {
        say: ["Solo se suman cantidades con la misma potencia de 10. Pasa el exponente menor al mayor y suma las mantisas."],
        doubts: [
          {
            id: "calculadora",
            label: "¿Cómo se teclea en la calculadora?",
            message: "Usa la tecla ×10ˣ (o EXP) y pon el exponente negativo con (−). En divisiones con varios factores abajo, usa paréntesis.",
          },
        ],
      },
    },
    {
      title: "Reto: construye cociente y suma",
      done: solved,
      tutor: {
        say: ["Ajusta la mantisa y el exponente de cada operación arrastrando los puntos sobre sus escalas."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "6 : 1,6 = 3,75 y 8 − (−2) = 10. En la suma, 5 · 10⁻⁴ = 0,5 · 10⁻³, así que 6 + 0,5 = 6,5 con 10⁻³.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-15"
      title="Operar con notación científica"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; multiplicar y dividir">Producto y cociente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="(a \cdot 10^m)(b \cdot 10^n) = (a \cdot b) \cdot 10^{m+n}" />
                    <Formula tex="\dfrac{a \cdot 10^m}{b \cdot 10^n} = \dfrac{a}{b} \cdot 10^{m-n}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el producto se suman los exponentes; en el cociente se restan (atento al signo):</p>
                    <Formula tex="(4{,}5 \cdot 10^{12}) \cdot (2{,}1 \cdot 10^{-8}) = 9{,}45 \cdot 10^{4}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Si la mantisa resulta ≥ 10 o &lt; 1, corre la coma y compensa el exponente:
                    </Note>
                    <Formula tex="(4{,}5 \cdot 10^{12}) \cdot (8{,}37 \cdot 10^{-4}) = 37{,}665 \cdot 10^{8} = 3{,}7665 \cdot 10^{9} \approx 3{,}77 \cdot 10^{9}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Separación de mantisas y exponentes en producto y reajuste">
                    <rect x={36} y={40} width={408} height={66} rx={8} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={1.5} />
                    <text x={54} y={66} fontSize={13} fontWeight={600} fill={C.curve}>
                      {hsub("Producto: (4,5 · 10¹²) · (2,1 · 10⁻⁸)")}
                    </text>
                    <text x={54} y={90} fontSize={14} fill={C.ink}>
                      Mantisas: 4,5 · 2,1 = 9,45  |  Exponentes: 12 + (−8) = 4
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={36} y={124} width={408} height={68} rx={8} fill={`${C.point}14`} stroke={C.point} strokeWidth={1.5} />
                        <text x={54} y={150} fontSize={13} fontWeight={600} fill={C.point}>
                          {hsub("Cociente con negativo: (6 · 10⁸) : (1,6 · 10⁻²)")}
                        </text>
                        <text x={54} y={176} fontSize={14} fill={C.ink}>
                          {hsub("6 : 1,6 = 3,75  |  8 − (−2) = 8 + 2 = 10 ⇒ 3,75 · 10¹⁰")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={36} y={210} width={408} height={74} rx={8} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.5} />
                        <text x={54} y={236} fontSize={13} fontWeight={600} fill={C.tangent}>
                          Normalizar cuando a ≥ 10:
                        </text>
                        <text x={54} y={262} fontSize={14} fill={C.ink}>
                          {hsub("37,665 · 10⁸ → (3,7665 · 10¹) · 10⁸ = 3,7665 · 10⁹")}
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
              <PageHeading eyebrow="Explicar; elevar una potencia">Potencias en notación científica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se eleva la mantisa y se multiplican los exponentes:</p>
                    <Formula tex="(a \cdot 10^n)^k = a^k \cdot 10^{n \cdot k}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si la potencia de la mantisa sigue entre 1 y 10, ya está normalizada:</p>
                    <Formula tex="(3 \cdot 10^3)^2 = 3^2 \cdot 10^{3 \cdot 2} = 9 \cdot 10^6" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si pasa de 10 (como 5 000³ = (5 · 10³)³), ajustamos la coma:</p>
                    <Formula tex="(5 \cdot 10^3)^3 = 125 \cdot 10^9 = 1{,}25 \cdot 10^{11}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cálculo de (5; 10³)³ paso a paso y normalización a 1,25; 10¹¹">
                    <rect x={44} y={48} width={392} height={64} rx={8} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={1.5} />
                    <text x={240} y={76} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.curve}>
                      {hsub("(3 · 10³)² = 3² · (10³)² = 9 · 10⁶")}
                    </text>
                    <text x={240} y={98} textAnchor="middle" fontSize={12} fill={C.muted}>
                      Mantisa 9 en [1, 10): no hace falta reajustar
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={44} y={132} width={392} height={68} rx={8} fill={`${C.point}14`} stroke={C.point} strokeWidth={1.5} />
                        <text x={240} y={160} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.point}>
                          {hsub("5 000³ = (5 · 10³)³ = 5³ · 10³·³ = 125 · 10⁹")}
                        </text>
                        <text x={240} y={184} textAnchor="middle" fontSize={12} fill={INK.red}>
                          125 ≥ 10 → todavía no está en notación científica
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={44} y={220} width={392} height={66} rx={8} fill={`${C.tangent}16`} stroke={C.tangent} strokeWidth={1.5} />
                        <text x={240} y={248} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.tangent}>
                          {hsub("125 · 10⁹ = (1,25 · 10²) · 10⁹ = 1,25 · 10¹¹")}
                        </text>
                        <text x={240} y={272} textAnchor="middle" fontSize={12} fill={C.ink}>
                          La coma corre 2 lugares a la izquierda → el exponente sube +2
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
              <PageHeading eyebrow="Ejemplo desarrollado; misma unidad">Sumar y restar: igualar exponentes</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Solo se suman o restan cantidades con la <strong>misma potencia de 10</strong>. Conviene pasar el exponente menor al <strong>mayor</strong>:
                    </p>
                    <Formula tex="6 \cdot 10^{-3} + 5 \cdot 10^{-4}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Como −4 &lt; −3, pasamos 5 · 10⁻⁴ a potencia 10⁻³:</p>
                    <Formula tex="5 \cdot 10^{-4} = 0{,}5 \cdot 10^{-3} \implies (6 + 0{,}5) \cdot 10^{-3} = 6{,}5 \cdot 10^{-3}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Nunca sumes los exponentes (10⁻³ + 10⁻⁴ ≠ 10⁻⁷). Con calculadora, teclea ×10ˣ y usa paréntesis si divides entre un producto.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Igualación de exponentes a 10⁻³ para sumar 6; 10⁻³ + 5; 10⁻⁴">
                    <text x={44} y={44} fontSize={13} fill={C.muted}>
                      {hsub("Cada bloque representa 1 unidad de 10⁻³:")}
                    </text>

                    {/* 6 bloques de 10^-3 */}
                    {Array.from({ length: 6 }, (_, i) => (
                      <rect
                        key={i}
                        x={44 + i * 44}
                        y={62}
                        width={40}
                        height={34}
                        rx={4}
                        fill={`${C.curve}22`}
                        stroke={C.curve}
                        strokeWidth={1.5}
                      />
                    ))}
                    <text x={324} y={84} fontSize={14} fontWeight={600} fill={C.curve}>
                      {hsub("6 · 10⁻³")}
                    </text>

                    {/* Segundo sumando */}
                    {beat === 0 && (
                      <g>
                        <rect x={44} y={118} width={20} height={34} rx={4} fill={`${C.point}22`} stroke={C.point} strokeWidth={1.5} />
                        <text x={80} y={140} fontSize={14} fontWeight={600} fill={C.point}>
                          {hsub("5 · 10⁻⁴ (distinta unidad: 10⁻⁴)")}
                        </text>
                      </g>
                    )}

                    {beat >= 1 && (
                      <g>
                        <rect x={44} y={118} width={20} height={34} rx={4} fill={`${C.point}33`} stroke={C.point} strokeWidth={1.5} />
                        <text x={80} y={140} fontSize={14} fontWeight={600} fill={C.point}>
                          {hsub("= 0,5 · 10⁻³ (medio bloque de 10⁻³)")}
                        </text>

                        <line x1={44} y1={174} x2={420} y2={174} stroke={C.ink} strokeWidth={1.5} />
                        {Array.from({ length: 6 }, (_, i) => (
                          <rect
                            key={`s${i}`}
                            x={44 + i * 44}
                            y={190}
                            width={40}
                            height={34}
                            rx={4}
                            fill={`${C.tangent}22`}
                            stroke={C.tangent}
                            strokeWidth={1.5}
                          />
                        ))}
                        <rect x={44 + 6 * 44} y={190} width={20} height={34} rx={4} fill={`${C.tangent}44`} stroke={C.tangent} strokeWidth={1.5} />
                        <text x={340} y={212} fontSize={15} fontWeight={700} fill={C.tangent}>
                          {hsub("= 6,5 · 10⁻³")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={44} y={248} width={392} height={42} rx={8} fill={`${INK.red}14`} stroke={INK.red} strokeWidth={1.4} />
                        <text x={240} y={274} textAnchor="middle" fontSize={13} fontWeight={600} fill={INK.red}>
                          {hsub("Error frecuente: 1,1 · 10⁻⁷ (no se suman exponentes)")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const col1 = solved ? C.tangent : C.curve;
        const col2 = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Construye el cociente y la suma</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Ajusta la <strong>mantisa</strong> y el <strong>exponente</strong> de cada resultado en notación científica:
                </p>
                <Formula tex={`1.\\;(6 \\cdot 10^{8}) : (1{,}6 \\cdot 10^{-2}) = ${es(state.m1, 2).replace(",", "{,}")} \\cdot 10^{${state.e1}}`} />
                <Formula tex={`2.\\;6 \\cdot 10^{-3} + 5 \\cdot 10^{-4} = ${es(state.m2, 1).replace(",", "{,}")} \\cdot 10^{${state.e2}}`} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: ajustar mantisa y exponente del cociente y de la suma">
                  {/* Bloque 1: Cociente */}
                  <text x={LEFT} y={34} fontSize={13} fontWeight={600} fill={C.ink} pointerEvents="none">
                    {hsub("1. Cociente (6 · 10⁸) : (1,6 · 10⁻²)")}
                  </text>
                  <text x={LEFT} y={56} fontSize={11} fill={C.muted} pointerEvents="none">
                    Mantisa a (pasos de 0,25)
                  </text>
                  <line x1={LEFT} y1={90} x2={RIGHT} y2={90} stroke={C.ink} strokeWidth={1.6} pointerEvents="none" />
                  {[1, 2, 3, 4, 5, 6].map((v) => (
                    <g key={`m1${v}`} pointerEvents="none">
                      <line x1={xM1(v)} y1={84} x2={xM1(v)} y2={96} stroke={C.ink} />
                      <text x={xM1(v)} y={114} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {v}
                      </text>
                    </g>
                  ))}
                  <text x={xM1(state.m1)} y={74} textAnchor="middle" fontSize={12} fontWeight={600} fill={col1} pointerEvents="none">
                    a = {es(state.m1, 2)}
                  </text>
                  <DraggablePoint
                    x={xM1(state.m1)}
                    y={90}
                    label="Mantisa del cociente"
                    color={col1}
                    step={(RIGHT - LEFT) / 20}
                    onMove={(mx) => {
                      const raw = M1_MIN + ((mx - LEFT) / (RIGHT - LEFT)) * (M1_MAX - M1_MIN);
                      const snapped = Math.round(Math.max(M1_MIN, Math.min(M1_MAX, raw)) * 4) / 4;
                      setState((s) => ({ ...s, m1: snapped, checked: false }));
                    }}
                  />

                  <text x={EXP_L} y={56} fontSize={11} fill={C.muted} pointerEvents="none">
                    Exponente n
                  </text>
                  <line x1={EXP_L} y1={90} x2={EXP_R} y2={90} stroke={C.ink} strokeWidth={1.6} pointerEvents="none" />
                  {[4, 6, 8, 10, 12].map((n) => (
                    <g key={`e1${n}`} pointerEvents="none">
                      <line x1={xE1(n)} y1={84} x2={xE1(n)} y2={96} stroke={C.ink} />
                      <text x={xE1(n)} y={114} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {n}
                      </text>
                    </g>
                  ))}
                  <text x={xE1(state.e1)} y={74} textAnchor="middle" fontSize={12} fontWeight={600} fill={col1} pointerEvents="none">
                    n = {state.e1}
                  </text>
                  <DraggablePoint
                    x={xE1(state.e1)}
                    y={90}
                    label="Exponente del cociente"
                    color={col1}
                    step={(EXP_R - EXP_L) / 8}
                    onMove={(mx) => {
                      const n = Math.round(E1_MIN + ((mx - EXP_L) / (EXP_R - EXP_L)) * (E1_MAX - E1_MIN));
                      setState((s) => ({ ...s, e1: Math.max(E1_MIN, Math.min(E1_MAX, n)), checked: false }));
                    }}
                  />

                  <line x1={32} y1={148} x2={448} y2={148} stroke="#e3e5f3" strokeWidth={1.4} pointerEvents="none" />

                  {/* Bloque 2: Suma */}
                  <text x={LEFT} y={182} fontSize={13} fontWeight={600} fill={C.ink} pointerEvents="none">
                    {hsub("2. Suma 6 · 10⁻³ + 5 · 10⁻⁴")}
                  </text>
                  <text x={LEFT} y={204} fontSize={11} fill={C.muted} pointerEvents="none">
                    Mantisa a (pasos de 0,5)
                  </text>
                  <line x1={LEFT} y1={238} x2={RIGHT} y2={238} stroke={C.ink} strokeWidth={1.6} pointerEvents="none" />
                  {[1, 3, 5, 7, 9, 11].map((v) => (
                    <g key={`m2${v}`} pointerEvents="none">
                      <line x1={xM2(v)} y1={232} x2={xM2(v)} y2={244} stroke={C.ink} />
                      <text x={xM2(v)} y={262} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {v}
                      </text>
                    </g>
                  ))}
                  <text x={xM2(state.m2)} y={222} textAnchor="middle" fontSize={12} fontWeight={600} fill={col2} pointerEvents="none">
                    a = {es(state.m2, 1)}
                  </text>
                  <DraggablePoint
                    x={xM2(state.m2)}
                    y={238}
                    label="Mantisa de la suma"
                    color={col2}
                    step={(RIGHT - LEFT) / 20}
                    onMove={(mx) => {
                      const raw = M2_MIN + ((mx - LEFT) / (RIGHT - LEFT)) * (M2_MAX - M2_MIN);
                      const snapped = Math.round(Math.max(M2_MIN, Math.min(M2_MAX, raw)) * 2) / 2;
                      setState((s) => ({ ...s, m2: snapped, checked: false }));
                    }}
                  />

                  <text x={EXP_L} y={204} fontSize={11} fill={C.muted} pointerEvents="none">
                    Exponente n
                  </text>
                  <line x1={EXP_L} y1={238} x2={EXP_R} y2={238} stroke={C.ink} strokeWidth={1.6} pointerEvents="none" />
                  {[-8, -6, -4, -2, 0].map((n) => (
                    <g key={`e2${n}`} pointerEvents="none">
                      <line x1={xE2(n)} y1={232} x2={xE2(n)} y2={244} stroke={C.ink} />
                      <text x={xE2(n)} y={262} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {es(n)}
                      </text>
                    </g>
                  ))}
                  <text x={xE2(state.e2)} y={222} textAnchor="middle" fontSize={12} fontWeight={600} fill={col2} pointerEvents="none">
                    n = {es(state.e2)}
                  </text>
                  <DraggablePoint
                    x={xE2(state.e2)}
                    y={238}
                    label="Exponente de la suma"
                    color={col2}
                    step={(EXP_R - EXP_L) / 8}
                    onMove={(mx) => {
                      const n = Math.round(E2_MIN + ((mx - EXP_L) / (EXP_R - EXP_L)) * (E2_MAX - E2_MIN));
                      setState((s) => ({ ...s, e2: Math.max(E2_MIN, Math.min(E2_MAX, n)), checked: false }));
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
