"use client";

import type { ReactNode } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { C } from "../kit";
import { Ball, Coin } from "../naturales-1eso/azar";
import { FnLesson } from "./FuncionesLessons";
import { BLUE, RED, Svg, T, clamp } from "./ProbabilidadLessons";
import { BarChart } from "./EstadisticaLessons";
import { F132, P133, binom, checkBinomial, checkBinomio, checkDistribucion, checkEsperanza, checkPascal, checkSigma, checkUrnaCombinatoria, es } from "./dist1b";

const ints = (raw: unknown, len: number, fb: number, lo: number, hi: number) => Array.from({ length: len }, (_, i) => clamp(Array.isArray(raw) ? raw[i] : undefined, fb, lo, hi));

/** Barras que se arrastran en vertical, en unidades enteras. */
export function DragBars({ labels, values, u, base = 260, x0, w, gap, max, color, name, onChange, ghost, ghostShift = 0, children }: { labels: string[]; values: number[]; u: number; base?: number; x0: number; w: number; gap: number; max: number; color: string; name: (i: number) => string; onChange: (i: number, v: number) => void; ghost?: number[]; ghostShift?: number; children?: ReactNode }) {
  return (
    <BarChart labels={labels} values={values} u={u} base={base} x0={x0} w={w} gap={gap} color={color}>
      {ghost && (
        <g pointerEvents="none">
          {ghost.map((v, i) => (
            <rect key={i} x={x0 + i * gap + ghostShift - 4} y={base - v * u} width={w + 8} height={v * u} fill="none" stroke={C.muted} strokeDasharray="4 3" />
          ))}
        </g>
      )}
      {values.map((v, i) => (
        <DraggablePoint key={i} x={x0 + i * gap + w / 2} y={base - v * u} label={name(i)} color={color} step={u} onMove={(_, my) => onChange(i, clamp((base - my) / u, v, 0, max))} />
      ))}
      {children}
    </BarChart>
  );
}

/** Triángulo de Pascal hasta la fila `rows − 1`. */
function Pascal({ rows, lit }: { rows: number; lit?: (m: number, n: number) => boolean }) {
  return (
    <g pointerEvents="none">
      {Array.from({ length: rows }, (_, m) =>
        Array.from({ length: m + 1 }, (_, n) => {
          const x = 240 + (n - m / 2) * 52;
          const y = 50 + m * 42;
          const on = lit?.(m, n) ?? false;
          return (
            <g key={`${m}-${n}`}>
              <circle cx={x} cy={y} r={18} fill={on ? `${C.point}33` : "#fffef7"} stroke={on ? C.point : "#c9d3e0"} strokeWidth={on ? 2.4 : 1.2} />
              <T x={x} y={y + 5} size={14} bold={on} color={on ? C.point : C.ink}>
                {binom(m, n)}
              </T>
            </g>
          );
        }),
      )}
    </g>
  );
}

/* ── n1b-129 · Números combinatorios y triángulo de Pascal ── */
type S129 = { row: number[]; checked: boolean };
export function D129Pascal() {
  return (
    <FnLesson<S129>
      id="n1b-129"
      title="Números combinatorios y triángulo de Pascal"
      initial={{ row: [1, 1, 1, 1, 1, 1, 1], checked: false }}
      validate={(raw) => ({ row: ints((raw as Partial<S129>)?.row, 7, 1, 0, 22), checked: (raw as Partial<S129>)?.checked === true })}
      check={(s) => checkPascal(s.row)}
      theory={[
        {
          eyebrow: "Explicar · combinatorio",
          title: "El número combinatorio",
          say: "C(m, n), «m sobre n», cuenta las combinaciones de m elementos tomados de n en n: de cuántas formas se eligen n sin importar el orden.",
          doubt: ["¿Cuánto vale 0!?", "1, por convenio. Así C(m, 0) = C(m, m) = 1."],
          text: [<Formula key="0" tex="\binom{m}{n} = \dfrac{m!}{n!\,(m - n)!}" />, <Formula key="1" tex="\binom{7}{3} = \dfrac{7\cdot 6\cdot 5}{3\cdot 2\cdot 1} = 35" />, <Formula key="2" tex="\binom{10}{8} = \binom{10}{2} = 45" />],
          draw: (beat) => (
            <Svg label="Elegir 3 bolas de 7">
              {Array.from({ length: 7 }, (_, i) => (
                <g key={i} pointerEvents="none">
                  <Ball x={70 + i * 56} y={150} r={20} color={beat >= 1 && i < 3 ? C.point : BLUE} label={`${i + 1}`} />
                </g>
              ))}
              {beat >= 1 && <T x={240} y={220} bold color={C.point}>35 formas de elegir 3</T>}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · propiedades",
          title: "Propiedades",
          say: "C(m, 0) = C(m, m) = 1, C(m, 1) = m y C(m, n) = C(m, m − n): elegir los que entran es lo mismo que elegir los que se quedan fuera.",
          doubt: ["¿Para qué sirve la simetría?", "Para calcular menos: C(10, 8) = C(10, 2)."],
          text: [<Formula key="0" tex="\binom{m}{0} = \binom{m}{m} = 1" />, <Formula key="1" tex="\binom{m}{1} = m" />, <Formula key="2" tex="\binom{m}{n} = \binom{m}{m - n}" />],
          draw: (beat) => (
            <Svg label="Triángulo de Pascal">
              <Pascal rows={6} lit={(m, n) => (beat === 0 ? n === 0 || n === m : beat === 1 ? n === 1 : m === 5 && (n === 2 || n === 3))} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · Pascal",
          title: "La regla de Pascal",
          say: "Cada número del triángulo es la suma de los dos que tiene encima.",
          doubt: ["¿Cuánto suma una fila?", "La fila m suma 2ᵐ: todos los subconjuntos de m elementos."],
          text: [<Formula key="0" tex="\binom{m}{n} = \binom{m-1}{n-1} + \binom{m-1}{n}" />, <p key="1">10 + 10 = 20.</p>, <p key="2">La fila 5 suma 32 = 2⁵.</p>],
          draw: (beat) => (
            <Svg label="Regla de Pascal">
              <Pascal rows={beat >= 1 ? 7 : 6} lit={(m, n) => (m === 5 && (n === 2 || n === 3)) || (beat >= 1 && m === 6 && n === 3)} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "la fila 6 del triángulo",
        say: "Las barras grises son la fila 5 del triángulo de Pascal. Sube cada barra de la fila 6 hasta su valor.",
        hint: "Cada valor es la suma de los dos de la fila 5 que tiene encima: 1, 5, 10, 10, 5, 1.",
        lead: (
          <>
            Fila 5: <strong>1, 5, 10, 10, 5, 1</strong>. Arrastra las barras de la <strong>fila 6</strong> hasta C(6, 0), …, C(6, 6).
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: fila 6 del triángulo de Pascal" group>
            <DragBars
              labels={[0, 1, 2, 3, 4, 5, 6].map((k) => `C(6,${k})`)}
              values={s.row}
              u={10}
              base={270}
              x0={44}
              w={40}
              gap={60}
              max={22}
              color={ink}
              ghost={[0, 1, 2, 3, 4, 5].map((k) => binom(5, k))}
              ghostShift={30}
              name={(i) => `Barra de C(6, ${i})`}
              onChange={(i, v) => set((q) => ({ ...q, row: q.row.map((w, k) => (k === i ? v : w)) }))}
            />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n1b-130 · Binomio de Newton ── */
type S130 = { c: number[]; checked: boolean };
export function D130Newton() {
  return (
    <FnLesson<S130>
      id="n1b-130"
      title="Binomio de Newton"
      initial={{ c: [1, 1, 1, 1], checked: false }}
      validate={(raw) => ({ c: ints((raw as Partial<S130>)?.c, 4, 1, 0, 14), checked: (raw as Partial<S130>)?.checked === true })}
      check={(s) => checkBinomio(s.c)}
      theory={[
        {
          eyebrow: "Explicar · cuadrado",
          title: "Potencias de un binomio",
          say: "(a + b)² = a² + 2ab + b²: en el cuadrado de lado a + b hay un cuadrado a², otro b² y dos rectángulos ab.",
          doubt: ["¿Y el cubo?", "Salen 1, 3, 3, 1: la fila 3 del triángulo de Pascal."],
          text: [<Formula key="0" tex="(a + b)^2 = a^2 + 2ab + b^2" />, <p key="1">Coeficientes 1, 2, 1.</p>, <Formula key="2" tex="(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3" />],
          draw: (beat) => (
            <Svg label="Cuadrado de lado a más b">
              <g pointerEvents="none">
                <rect x={130} y={50} width={140} height={140} fill={`${BLUE}44`} stroke={BLUE} strokeWidth={2} />
                <rect x={270} y={190} width={80} height={80} fill={`${RED}44`} stroke={RED} strokeWidth={2} />
                {beat >= 1 && (
                  <>
                    <rect x={270} y={50} width={80} height={140} fill={`${C.tangent}33`} stroke={C.tangent} strokeWidth={2} />
                    <rect x={130} y={190} width={140} height={80} fill={`${C.tangent}33`} stroke={C.tangent} strokeWidth={2} />
                    <T x={310} y={125} bold color={C.tangent}>ab</T>
                    <T x={200} y={235} bold color={C.tangent}>ab</T>
                  </>
                )}
                <T x={200} y={125} bold color={BLUE}>a²</T>
                <T x={310} y={235} bold color={RED}>b²</T>
              </g>
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · fórmula",
          title: "El binomio de Newton",
          say: "Los coeficientes de (a + b)ⁿ son la fila n del triángulo. Los exponentes de a bajan, los de b suben y siempre suman n.",
          doubt: ["¿Cómo es el término k + 1?", "C(n, k) · aⁿ⁻ᵏ · bᵏ."],
          text: [<Formula key="0" tex="(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k" />, <p key="1">(x + 2)⁴ = x⁴ + 8x³ + 24x² + 32x + 16.</p>, <p key="2">Coeficiente de x³: C(4, 1) · 2 = 8.</p>],
          draw: (beat) => (
            <Svg label="Filas del triángulo como coeficientes">
              <Pascal rows={5} lit={(m) => m === Math.min(beat + 2, 4)} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · signos",
          title: "Signos alternados",
          say: "Con (a − b)ⁿ, el término k lleva (−b)ᵏ: positivo si k es par y negativo si es impar.",
          doubt: ["¿Cuánto suman los coeficientes?", "Se pone x = 1: (x + 1)⁶ suma 2⁶ = 64."],
          text: [<Formula key="0" tex="(x - 3)^4 = x^4 - 12x^3 + 54x^2 - 108x + 81" />, <p key="1">Signos: +, −, +, −, +.</p>, <p key="2">(2x − 1)⁵: coeficiente de x³ = C(5, 2) · 8 = 80.</p>],
          draw: (beat) => (
            <Svg label="Coeficientes con signo de (x − 3) a la cuarta">
              <g pointerEvents="none">
                <line x1={40} x2={440} y1={160} y2={160} stroke={C.muted} />
                {[1, -12, 54, -108, 81].map((v, i) => (
                  <g key={i} opacity={beat >= 1 || i < 2 ? 1 : 0.2}>
                    <rect x={60 + i * 80} y={v > 0 ? 160 - v * 1.1 : 160} width={50} height={Math.abs(v) * 1.1} fill={`${v > 0 ? C.tangent : RED}55`} stroke={v > 0 ? C.tangent : RED} strokeWidth={2} />
                    <T x={85 + i * 80} y={v > 0 ? 152 - v * 1.1 : 176 + Math.abs(v) * 1.1} size={12} bold>
                      {es(v)}
                    </T>
                  </g>
                ))}
              </g>
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "desarrollar (x + 2)³",
        say: "Sube cada barra hasta el coeficiente de su término en (x + 2)³.",
        hint: "Término k: C(3, k) · x³⁻ᵏ · 2ᵏ. La fila 3 es 1, 3, 3, 1.",
        lead: (
          <>
            Arrastra las barras hasta los coeficientes de <strong>(x + 2)³</strong> = □x³ + □x² + □x + □.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: binomio de Newton" group>
            <DragBars labels={["x³", "x²", "x", "1"]} values={s.c} u={15} base={270} x0={90} w={56} gap={86} max={14} color={ink} name={(i) => `Coeficiente de ${["x³", "x²", "x", "término independiente"][i]}`} onChange={(i, v) => set((q) => ({ ...q, c: q.c.map((w, k) => (k === i ? v : w)) }))} />
            <T x={240} y={40} bold color={ink}>{`${s.c[0]}x³ + ${s.c[1]}x² + ${s.c[2]}x + ${s.c[3]}`}</T>
          </Svg>
        ),
      }}
    />
  );
}

/* ── n1b-131 · Combinatoria y probabilidad ── */
type S131 = { c: number[]; checked: boolean };
export function D131Probabilidad() {
  return (
    <FnLesson<S131>
      id="n1b-131"
      title="Combinatoria y cálculo de probabilidades"
      initial={{ c: [30, 30, 30, 30], checked: false }}
      validate={(raw) => {
        return { c: ints((raw as Partial<S131>)?.c, 4, 30, 0, 64), checked: (raw as Partial<S131>)?.checked === true };
      }}
      check={(s) => checkUrnaCombinatoria(s.c)}
      theory={[
        {
          eyebrow: "Explicar · Laplace",
          title: "Contar en vez de listar",
          say: "La regla de Laplace sigue valiendo, pero con muchos casos no se listan: se cuentan con combinatoria. Si se extrae a la vez, no importa el orden: combinaciones.",
          doubt: ["¿Y si importa el orden?", "Entonces variaciones, tanto en los favorables como en los posibles."],
          text: [<p key="0">Urna de 10 bolas, 4 rojas. Se sacan 3.</p>, <Formula key="1" tex="\text{posibles} = \binom{10}{3} = 120" />, <Formula key="2" tex="P(3\ \text{rojas}) = \dfrac{\binom{4}{3}}{120} = \dfrac{1}{30}" />],
          draw: (beat) => (
            <Svg label="Urna con cuatro rojas y seis azules">
              {Array.from({ length: 10 }, (_, i) => (
                <g key={i} pointerEvents="none">
                  <Ball x={90 + (i % 5) * 70} y={110 + Math.floor(i / 5) * 70} r={22} color={i < 4 ? RED : BLUE} />
                  {beat >= 2 && i < 3 && <circle cx={90 + (i % 5) * 70} cy={110 + Math.floor(i / 5) * 70} r={28} fill="none" stroke={C.point} strokeWidth={2.6} />}
                </g>
              ))}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · producto",
          title: "Un comité",
          say: "Si hay que elegir de dos grupos, se multiplican las combinaciones de cada uno.",
          doubt: ["¿Por qué multiplicar?", "Cada elección de chicas se combina con cada elección de chicos."],
          text: [<p key="0">12 chicas, 8 chicos; comité de 4 con 2 chicas.</p>, <Formula key="1" tex="\binom{12}{2}\binom{8}{2} = 66\cdot 28 = 1\,848" />, <p key="2">P = 1 848 / 4 845 ≈ 0,38.</p>],
          draw: () => (
            <Svg label="Dos grupos">
              {Array.from({ length: 20 }, (_, i) => (
                <circle key={i} cx={60 + (i % 10) * 40} cy={130 + Math.floor(i / 10) * 60} r={14} fill={`${i < 12 ? RED : BLUE}66`} stroke={i < 12 ? RED : BLUE} pointerEvents="none" />
              ))}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · contrario",
          title: "La primitiva y el contrario",
          say: "En la primitiva se eligen 6 de 49 sin orden: C(49, 6) casos. Para «al menos uno», se calcula el contrario.",
          doubt: ["¿Cuántas combinaciones?", "13 983 816: un boleto tiene probabilidad 1 entre casi 14 millones."],
          text: [<Formula key="0" tex="\binom{49}{6} = 13\,983\,816" />, <p key="1">35 piezas, 5 defectuosas, se eligen 5.</p>, <Formula key="2" tex="P(\geq 1) = 1 - \dfrac{\binom{30}{5}}{\binom{35}{5}} \approx 0{,}58" />],
          draw: () => (
            <Svg label="Boleto de la primitiva">
              {Array.from({ length: 49 }, (_, i) => (
                <g key={i} pointerEvents="none">
                  <rect x={60 + (i % 7) * 52} y={30 + Math.floor(i / 7) * 38} width={44} height={30} rx={6} fill={[3, 11, 19, 24, 37, 45].includes(i) ? `${C.point}44` : "#fffef7"} stroke="#c9d3e0" />
                  <T x={82 + (i % 7) * 52} y={50 + Math.floor(i / 7) * 38} size={12}>{i + 1}</T>
                </g>
              ))}
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "cuántas rojas salen",
        say: "Se sacan 3 bolas a la vez de la urna (4 rojas y 6 azules). Sube cada barra hasta el número de extracciones con esa cantidad de rojas, de las 120 posibles.",
        hint: "k rojas: elegir k de las 4 rojas y 3 − k de las 6 azules.",
        lead: (
          <>
            4 rojas y 6 azules; se sacan <strong>3</strong>. Arrastra cada barra hasta los <strong>casos favorables</strong> a 0, 1, 2 y 3 rojas.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: casos según el número de rojas" group>
            <DragBars labels={["0 rojas", "1 roja", "2 rojas", "3 rojas"]} values={s.c} u={3.2} base={270} x0={90} w={56} gap={86} max={64} color={ink} name={(i) => `Casos con ${i} roja${i === 1 ? "" : "s"}`} onChange={(i, v) => set((q) => ({ ...q, c: q.c.map((w, k) => (k === i ? v : w)) }))} />
            <T x={240} y={40} bold color={ink}>{`Suma: ${s.c.reduce((a, b) => a + b, 0)} de 120`}</T>
          </Svg>
        ),
      }}
    />
  );
}

/* ── n1b-132 · Variables aleatorias discretas ── */
type S132 = { f: number[]; checked: boolean };
const Stairs = ({ f, color, x0 = 80, u = 80, base = 260, h = 24 }: { f: number[]; color: string; x0?: number; u?: number; base?: number; h?: number }) => (
  <g pointerEvents="none">
    <line x1={x0 - 60} x2={x0} y1={base} y2={base} stroke={color} strokeWidth={3} />
    <circle cx={x0} cy={base} r={5} fill="#fff" stroke={color} strokeWidth={2} />
    {f.map((v, i) => (
      <g key={i}>
        <line x1={x0 + i * u} x2={x0 + (i + 1) * u} y1={base - v * h} y2={base - v * h} stroke={color} strokeWidth={3} />
        <circle cx={x0 + i * u} cy={base - v * h} r={5} fill={color} />
        {i < f.length - 1 && <circle cx={x0 + (i + 1) * u} cy={base - v * h} r={5} fill="#fff" stroke={color} strokeWidth={2} />}
      </g>
    ))}
  </g>
);
const StairAxes = ({ x0 = 80, u = 80, base = 260, h = 24 }: { x0?: number; u?: number; base?: number; h?: number }) => (
  <g pointerEvents="none">
    <line x1={x0 - 60} x2={x0 + 4 * u + 20} y1={base} y2={base} stroke={C.muted} />
    {[0, 1, 2, 3].map((x) => (
      <T key={x} x={x0 + x * u} y={base + 18} size={12} color={C.muted}>
        {x}
      </T>
    ))}
    {[2, 4, 6, 8].map((v) => (
      <g key={v}>
        <line x1={x0 - 60} x2={x0 + 4 * u + 20} y1={base - v * h} y2={base - v * h} stroke="#e3e9f2" />
        <T x={x0 - 66} y={base - v * h + 4} anchor="end" size={11} color={C.muted}>
          {v === 8 ? "1" : `${v}/8`}
        </T>
      </g>
    ))}
  </g>
);
export function D132Discreta() {
  return (
    <FnLesson<S132>
      id="n1b-132"
      title="Variables aleatorias discretas"
      initial={{ f: [0, 0, 0, 0], checked: false }}
      validate={(raw) => ({ f: ints((raw as Partial<S132>)?.f, 4, 0, 0, 8), checked: (raw as Partial<S132>)?.checked === true })}
      check={(s) => checkDistribucion(s.f)}
      theory={[
        {
          eyebrow: "Explicar · variable",
          title: "De los resultados a los números",
          say: "Una variable aleatoria asigna un número a cada resultado. Es discreta si toma valores sueltos, como el número de caras.",
          doubt: ["¿Por qué «aleatoria»?", "Porque su valor depende del azar del experimento."],
          text: [<p key="0">Tres monedas: 8 resultados.</p>, <p key="1">X = número de caras: 0, 1, 2 o 3.</p>, <Note key="2" tone="blue">CCX, CXC y XCC dan X = 2.</Note>],
          draw: (beat) => (
            <Svg label="Ocho resultados de tres monedas">
              {["CCC", "CCX", "CXC", "XCC", "CXX", "XCX", "XXC", "XXX"].map((r, i) => (
                <g key={r} pointerEvents="none">
                  {[0, 1, 2].map((j) => (
                    <Coin key={j} x={60 + (i % 4) * 110 + j * 26} y={90 + Math.floor(i / 4) * 110} r={12} side={r[j] as "C" | "X"} />
                  ))}
                  {beat >= 1 && (
                    <T x={86 + (i % 4) * 110} y={128 + Math.floor(i / 4) * 110} bold color={C.point}>
                      {`X = ${[...r].filter((c) => c === "C").length}`}
                    </T>
                  )}
                </g>
              ))}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · cuantía",
          title: "Función de cuantía",
          say: "p(x) = P(X = x) da la probabilidad de cada valor. Nunca es negativa y suma 1.",
          doubt: ["¿Cómo se dibuja?", "Con barras: una por valor, de altura p(x)."],
          text: [<Formula key="0" tex="p(x) = P(X = x)" />, <p key="1">p(0) = 1/8, p(1) = 3/8, p(2) = 3/8, p(3) = 1/8.</p>, <Formula key="2" tex="\sum p(x) = 1" />],
          draw: () => (
            <Svg label="Función de cuantía del número de caras">
              <BarChart labels={["0", "1", "2", "3"]} values={[1, 3, 3, 1]} u={50} base={260} x0={90} w={56} gap={86} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · distribución",
          title: "Función de distribución",
          say: "F(x) = P(X ≤ x) va acumulando probabilidades: es una escalera creciente que acaba en 1.",
          doubt: ["¿Dónde salta?", "En cada valor de X, y sube justo p(x)."],
          text: [<Formula key="0" tex="F(x) = P(X \le x)" />, <p key="1">F(2) = 1/8 + 3/8 + 3/8 = 7/8.</p>, <p key="2">Es lo mismo que 1 − p(3).</p>],
          draw: (beat) => (
            <Svg label="Función de distribución en escalera">
              <StairAxes />
              <Stairs f={F132.slice(0, beat + 2)} color={BLUE} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "la escalera de F(x)",
        say: "X es el número de caras al lanzar tres monedas. Sube cada escalón hasta el valor de F(x) = P(X ≤ x).",
        hint: "p(x) = 1/8, 3/8, 3/8, 1/8. Ve sumando.",
        lead: (
          <>
            X = caras en <strong>tres monedas</strong>. Arrastra cada escalón hasta <strong>F(x) = P(X ≤ x)</strong>, en octavos.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: función de distribución" group>
            <StairAxes />
            <Stairs f={s.f} color={ink} />
            {s.f.map((v, i) => (
              <DraggablePoint key={i} x={80 + i * 80 + 40} y={260 - v * 24} label={`Escalón de x = ${i}`} color={ink} step={24} onMove={(_, my) => set((q) => ({ ...q, f: q.f.map((w, k) => (k === i ? clamp((260 - my) / 24, w, 0, 8) : w)) }))} />
            ))}
          </Svg>
        ),
      }}
    />
  );
}

/* ── n1b-133 · Esperanza, varianza y desviación típica ── */
type S133 = { half: number; checked: boolean };
const SX133 = (x: number) => 80 + x * 80;
export function D133Esperanza() {
  return (
    <FnLesson<S133>
      id="n1b-133"
      title="Esperanza, varianza y desviación típica"
      initial={{ half: 2, checked: false }}
      validate={(raw) => ({ half: clamp((raw as Partial<S133>)?.half, 2, 0, 8), checked: (raw as Partial<S133>)?.checked === true })}
      check={(s) => checkEsperanza(s.half)}
      theory={[
        {
          eyebrow: "Explicar · esperanza",
          title: "Esperanza matemática",
          say: "μ = E(X) = Σ x · p(x) es una media teórica: lo que se obtiene en promedio si se repite el experimento muchas veces.",
          doubt: ["¿Qué es un juego justo?", "Uno cuya ganancia esperada es 0."],
          text: [<Formula key="0" tex="\mu = E(X) = \sum x\,p(x)" />, <p key="1">Caras en dos monedas: 0 · ¼ + 1 · ½ + 2 · ¼.</p>, <Formula key="2" tex="E(X) = 1" />],
          draw: (beat) => (
            <Svg label="Esperanza como punto de equilibrio">
              <BarChart labels={["0", "1", "2"]} values={[1, 2, 1]} u={60} base={240} x0={112} w={56} gap={100} />
              {beat >= 2 && <path d={`M240,246 l-14,26 l28,0 Z`} fill={`${C.point}66`} stroke={C.point} strokeWidth={2} pointerEvents="none" />}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · juegos",
          title: "Ganancia esperada",
          say: "Si X es la ganancia de un juego, E(X) dice cuánto se gana o se pierde por partida a la larga.",
          doubt: ["¿Y la ruleta?", "Apostando 10 € a impar: E = 10 · 18/37 − 10 · 19/37 ≈ −0,27 €. El cero es la ventaja del casino."],
          text: [<p key="0">Pagas 1 €; tres monedas; cobras 1 € por cara.</p>, <p key="1">E(caras) = 1,5.</p>, <p key="2">Ganancia esperada: 0,5 € por partida.</p>],
          draw: () => (
            <Svg label="Ganancia de un juego">
              <BarChart labels={["−1 €", "0 €", "1 €", "2 €"]} values={[1, 3, 3, 1]} u={45} base={250} x0={90} w={56} gap={86} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · dispersión",
          title: "Varianza y desviación típica",
          say: "σ² mide cuánto se separan los valores de μ, pesando cada separación por su probabilidad.",
          doubt: ["¿Por qué letras griegas?", "μ y σ son parámetros teóricos; x̄ y s, los de una muestra."],
          text: [<Formula key="0" tex="\sigma^2 = \sum (x - \mu)^2 p(x)" />, <Formula key="1" tex="\sigma^2 = E(X^2) - \mu^2" />, <p key="2">Dos monedas: σ² = 1,5 − 1 = 0,5.</p>],
          draw: () => (
            <Svg label="Separaciones a la media">
              <BarChart labels={["0", "1", "2"]} values={[1, 2, 1]} u={60} base={240} x0={112} w={56} gap={100} />
              <line x1={140} x2={240} y1={160} y2={160} stroke={C.point} strokeWidth={3} pointerEvents="none" />
              <line x1={240} x2={340} y1={160} y2={160} stroke={C.point} strokeWidth={3} pointerEvents="none" />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el punto de equilibrio",
        say: "Las barras son la distribución de X. Mueve el apoyo hasta la esperanza μ, el punto donde las barras se equilibran.",
        hint: "μ = 0 · 0,2 + 1 · 0,1 + 2 · 0,1 + 3 · 0,2 + 4 · 0,4.",
        lead: (
          <>
            p(x) = 0,2; 0,1; 0,1; 0,2; 0,4 para x = 0…4. Arrastra el <strong>apoyo</strong> hasta <strong>μ = E(X)</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: esperanza" group>
            <g pointerEvents="none">
              <line x1={50} x2={430} y1={240} y2={240} stroke={C.ink} strokeWidth={3} />
              {P133.map((p, x) => (
                <g key={x}>
                  <rect x={SX133(x) - 22} y={240 - p * 400} width={44} height={p * 400} fill={`${BLUE}55`} stroke={BLUE} strokeWidth={2} />
                  <T x={SX133(x)} y={262} size={12} color={C.muted}>{x}</T>
                  <T x={SX133(x)} y={232 - p * 400} size={11} bold color={BLUE}>{es(p)}</T>
                </g>
              ))}
              <path d={`M${SX133(s.half / 2)},244 l-14,26 l28,0 Z`} fill={`${ink}66`} stroke={ink} strokeWidth={2} />
              <T x={240} y={40} bold color={ink}>{`Apoyo en ${es(s.half / 2)}`}</T>
            </g>
            <DraggablePoint x={SX133(s.half / 2)} y={284} label="Apoyo" color={ink} step={40} onMove={(mx) => set((q) => ({ ...q, half: clamp((mx - 80) / 40, q.half, 0, 8) }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n1b-134 · La distribución binomial ── */
type S134 = { c: number[]; checked: boolean };
export function D134Binomial() {
  return (
    <FnLesson<S134>
      id="n1b-134"
      title="La distribución binomial"
      initial={{ c: [4, 4, 4, 4], checked: false }}
      validate={(raw) => ({ c: ints((raw as Partial<S134>)?.c, 4, 4, 0, 14), checked: (raw as Partial<S134>)?.checked === true })}
      check={(s) => checkBinomial(s.c)}
      theory={[
        {
          eyebrow: "Explicar · modelo",
          title: "El modelo binomial",
          say: "X sigue una B(n, p) si cuenta los éxitos en n pruebas independientes, cada una con éxito de probabilidad p constante.",
          doubt: ["¿Sacar bolas sin devolver es binomial?", "No: las pruebas dejan de ser independientes y p cambia."],
          text: [<p key="0">Dos resultados: éxito (p) o fracaso (q = 1 − p).</p>, <p key="1">Pruebas independientes.</p>, <p key="2">p igual en todas.</p>],
          draw: (beat) => (
            <Svg label="Pruebas repetidas">
              {[0, 1, 2, 3].map((i) => (
                <g key={i} pointerEvents="none" opacity={beat >= Math.min(i, 2) ? 1 : 0.2}>
                  <Coin x={90 + i * 100} y={150} r={30} side={i % 3 === 0 ? "C" : "X"} />
                </g>
              ))}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · fórmula",
          title: "Probabilidad de x éxitos",
          say: "Cada orden concreto con x éxitos tiene probabilidad pˣ qⁿ⁻ˣ, y hay C(n, x) órdenes.",
          doubt: ["¿Por qué el combinatorio?", "Porque los x éxitos pueden estar en cualquiera de las n posiciones."],
          text: [<Formula key="0" tex="P(X = x) = \binom{n}{x} p^x q^{\,n-x}" />, <p key="1">Tres monedas, 2 caras:</p>, <Formula key="2" tex="\binom{3}{2}\left(\tfrac12\right)^3 = 0{,}375" />],
          draw: () => (
            <Svg label="Binomial de parámetros 3 y un medio">
              <BarChart labels={["0", "1", "2", "3"]} values={[1, 3, 3, 1]} u={50} base={260} x0={90} w={56} gap={86} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · al menos uno",
          title: "Ninguno y al menos uno",
          say: "P(X = 0) = qⁿ; para «al menos uno», el contrario: 1 − qⁿ.",
          doubt: ["¿Un ejemplo?", "5 % defectuosos, 10 ordenadores: P(ninguno) = 0,95¹⁰ ≈ 0,599."],
          text: [<Formula key="0" tex="P(X = 0) = q^n" />, <p key="1">María gana cada partida con p = 2/3; juegan 4.</p>, <Formula key="2" tex="P(X \geq 1) = 1 - \left(\tfrac13\right)^4 \approx 0{,}988" />],
          draw: () => (
            <Svg label="Binomial de parámetros 4 y dos tercios">
              <BarChart labels={["0", "1", "2", "3", "4"]} values={[1, 8, 24, 32, 16]} u={6} base={260} x0={70} w={50} gap={76} lit={[1, 2, 3, 4]} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "la distribución B(3, 1/3)",
        say: "X cuenta los éxitos en 3 pruebas con p = 1/3. Sube cada barra hasta P(X = k), en 27avos.",
        hint: "P(X = k) = C(3, k) · 1ᵏ · 2³⁻ᵏ / 27.",
        lead: (
          <>
            X ~ <strong>B(3, 1/3)</strong>. Arrastra las barras hasta <strong>P(X = 0), …, P(X = 3)</strong>, en 27avos.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: distribución binomial" group>
            <DragBars labels={["0", "1", "2", "3"]} values={s.c} u={15} base={270} x0={90} w={56} gap={86} max={14} color={ink} name={(i) => `P(X = ${i})`} onChange={(i, v) => set((q) => ({ ...q, c: q.c.map((w, k) => (k === i ? v : w)) }))} />
            <T x={240} y={40} bold color={ink}>{`Suma: ${s.c.reduce((a, b) => a + b, 0)}/27`}</T>
          </Svg>
        ),
      }}
    />
  );
}

/* ── n1b-135 · Media y desviación de la binomial ── */
type S135 = { p: number; checked: boolean };
const pmf = (n: number, p: number) => Array.from({ length: n + 1 }, (_, k) => binom(n, k) * p ** k * (1 - p) ** (n - k));
const Hist = ({ p, color }: { p: number; color: string }) => {
  const v = pmf(10, p);
  const mu = 10 * p;
  const sd = Math.sqrt(10 * p * (1 - p));
  const X = (k: number) => 60 + k * 36;
  return (
    <g pointerEvents="none">
      <rect x={X(mu - sd)} y={50} width={X(mu + sd) - X(mu - sd)} height={200} fill={`${C.secant}18`} />
      {v.map((q, k) => (
        <g key={k}>
          <rect x={X(k) - 14} y={250 - q * 500} width={28} height={q * 500} fill={`${color}55`} stroke={color} strokeWidth={1.6} />
          <T x={X(k)} y={268} size={11} color={C.muted}>{k}</T>
        </g>
      ))}
      <line x1={X(mu)} x2={X(mu)} y1={50} y2={250} stroke={C.point} strokeWidth={2.4} strokeDasharray="5 4" />
      <T x={X(mu)} y={44} bold color={C.point}>{`μ = ${es(mu)}`}</T>
    </g>
  );
};
export function D135Parametros() {
  return (
    <FnLesson<S135>
      id="n1b-135"
      title="Media y desviación de la binomial"
      initial={{ p: 5, checked: false }}
      validate={(raw) => ({ p: clamp((raw as Partial<S135>)?.p, 5, 1, 9), checked: (raw as Partial<S135>)?.checked === true })}
      check={(s) => checkSigma(s.p)}
      theory={[
        {
          eyebrow: "Explicar · parámetros",
          title: "Los parámetros de B(n, p)",
          say: "En una binomial, la media es np y la varianza npq. No hace falta sumar toda la distribución.",
          doubt: ["¿De dónde sale np?", "Cada prueba aporta p éxitos de media, y hay n."],
          text: [<Formula key="0" tex="\mu = n\,p" />, <Formula key="1" tex="\sigma^2 = n\,p\,q" />, <Formula key="2" tex="\sigma = \sqrt{n\,p\,q}" />],
          draw: () => (
            <Svg label="Binomial de parámetros 10 y 0,3">
              <Hist p={0.3} color={BLUE} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · ejemplos",
          title: "Lo que se espera",
          say: "El 90 % de las bombillas son buenas: en 500 se esperan 450, con σ² = 45.",
          doubt: ["¿Y un tratamiento que cura al 80 %?", "En 1 000 enfermos, μ = 800 y σ ≈ 12,6."],
          text: [<p key="0">B(500; 0,9).</p>, <Formula key="1" tex="\mu = 450" />, <Formula key="2" tex="\sigma^2 = 500\cdot 0{,}9\cdot 0{,}1 = 45" />],
          draw: () => (
            <Svg label="Binomial de parámetros 10 y 0,9">
              <Hist p={0.9} color={BLUE} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · dispersión",
          title: "¿Dónde hay más dispersión?",
          say: "Con n fijo, pq es máximo cuando p = q = ½: la binomial está más repartida.",
          doubt: ["¿Y con p muy pequeño?", "Casi todo se concentra en pocos valores: σ es pequeña."],
          text: [<p key="0">B(100; 0,5): σ = 5.</p>, <p key="1">B(100; 0,1): σ = 3.</p>, <Note key="2" tone="blue">La franja naranja es [μ − σ, μ + σ].</Note>],
          draw: (beat) => (
            <Svg label="Binomial con distintos valores de p">
              <Hist p={[0.1, 0.3, 0.5][Math.min(beat, 2)]!} color={BLUE} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "una binomial con σ² = 2,1",
        say: "La distribución es B(10, p). Mueve p hasta que la varianza sea 2,1.",
        hint: "σ² = 10 · p · (1 − p) = 2,1, así que p · q = 0,21.",
        lead: (
          <>
            X ~ <strong>B(10, p)</strong>. Arrastra <strong>p</strong> hasta que <strong>σ² = 2,1</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: parámetros de la binomial" group>
            <Hist p={s.p / 10} color={ink} />
            <T x={240} y={294} size={13} bold color={ink}>{`p = ${es(s.p / 10)} · σ² = ${es(10 * (s.p / 10) * (1 - s.p / 10))}`}</T>
            <g pointerEvents="none">
              <line x1={80} x2={400} y1={310} y2={310} stroke={C.muted} strokeWidth={4} strokeLinecap="round" />
            </g>
            <DraggablePoint x={80 + (s.p - 1) * 40} y={310} label="Probabilidad de éxito p" color={ink} step={40} onMove={(mx) => set((q) => ({ ...q, p: clamp(1 + (mx - 80) / 40, q.p, 1, 9) }))} />
          </Svg>
        ),
      }}
    />
  );
}

