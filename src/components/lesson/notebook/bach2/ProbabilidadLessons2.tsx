"use client";

import { Formula, Note } from "../primitives";
import { C } from "../kit";
import { FnLesson, Graph } from "../bach1/FuncionesLessons";
import { VHandle } from "../bach1/FuncionesLessons2";
import { BLUE, RED, Svg, T, clamp } from "../bach1/ProbabilidadLessons";
import { LEVEL, Slider } from "./MatricesLessons";
import { type SS, Table, Tile, selState, toggle } from "./ProbabilidadLessons";
import { PAIRS5, SEQ5, checkArbolConteo, checkBayes, checkDiagnostico, checkIdiomas, checkNewton, checkParejas, checkTotal, checkTresCaras, es } from "./prob2b";

const isBool = (v: unknown) => v === true;
type SN = { n: number; checked: boolean };
const BLACK = C.ink;

/** Urna de 10 bolas: `k` negras y el resto blancas. */
function Urn10({ x, y, k, label, color = C.muted }: { x: number; y: number; k: number; label: string; color?: string }) {
  return (
    <g pointerEvents="none">
      <rect x={x} y={y} width={150} height={74} rx={14} fill="#fff" stroke={color} strokeWidth={2} />
      {Array.from({ length: 10 }, (_, i) => (
        <circle key={i} cx={x + 19 + (i % 5) * 28} cy={y + 22 + Math.floor(i / 5) * 30} r={11} fill={i < k ? BLACK : "#fff"} stroke={C.ink} strokeWidth={1.2} />
      ))}
      <T x={x + 75} y={y + 96} size={13} bold color={color}>
        {label}
      </T>
    </g>
  );
}
/** Modelo de área de dos urnas elegidas al azar (½ y ½). */
function TotalArea({ a, b, ink }: { a: number; b: number; ink: string }) {
  const X = 90;
  const Y = 160;
  const W = 300;
  const H = 120;
  const col = (x: number, k: number, label: string) => (
    <g pointerEvents="none">
      <rect x={x} y={Y} width={W / 2} height={H} fill="#fff" stroke={C.muted} strokeWidth={1.2} />
      <rect x={x} y={Y + H - (H * k) / 10} width={W / 2} height={(H * k) / 10} fill={`${ink}44`} stroke={ink} strokeWidth={1.2} />
      <T x={x + W / 4} y={Y + H + 18} size={12} bold>
        {label}
      </T>
    </g>
  );
  return (
    <>
      {col(X, a, "urna A (½)")}
      {col(X + W / 2, b, "urna B (½)")}
    </>
  );
}

/* ── n2b-116 · Probabilidad total ── */
export function Pb116Total() {
  return (
    <FnLesson<SN>
      id="n2b-116"
      level={LEVEL}
      title="Teorema de la probabilidad total"
      initial={{ n: 2, checked: false }}
      validate={(raw) => ({ n: clamp((raw as Partial<SN>)?.n, 2, 0, 10), checked: isBool((raw as Partial<SN>)?.checked) })}
      check={(s) => checkTotal(s.n)}
      theory={[
        {
          eyebrow: "Explicar · caminos",
          title: "Sumar los caminos",
          say: "Si A₁, …, Aₙ forman un sistema completo (no se solapan y cubren todo), la probabilidad de B es la suma de los caminos que llegan a B.",
          doubt: ["¿Sistema completo?", "Sucesos incompatibles dos a dos cuya unión es E: por ejemplo, la urna elegida."],
          text: [<Formula key="0" tex="P(B) = \sum P(A_i)\,P(B \mid A_i)" />, <p key="1">Un camino por cada Aᵢ.</p>, <Note key="2" tone="blue">Multiplicar y sumar.</Note>],
          draw: () => (
            <Svg label="Dos urnas">
              <Urn10 x={70} y={40} k={2} label="urna A" />
              <Urn10 x={260} y={40} k={6} label="urna B" />
              <TotalArea a={2} b={6} ink={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · ejemplo",
          title: "Dos urnas",
          say: "Se elige una urna al azar y se saca una bola: P(negra) = ½ · 2/10 + ½ · 6/10 = 0,4.",
          doubt: ["¿Por qué ½?", "Cada urna se elige con la misma probabilidad."],
          text: [<Formula key="0" tex="P(N) = \tfrac12\cdot\tfrac{2}{10} + \tfrac12\cdot\tfrac{6}{10}" />, <p key="1">= 0,1 + 0,3.</p>, <p key="2">= 0,4.</p>],
          draw: () => (
            <Svg label="Modelo de área de dos urnas">
              <TotalArea a={2} b={6} ink={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · tres caminos",
          title: "Tres sastres",
          say: "A hace el 55 % de los arreglos (falla el 5 %), B el 30 % (8 %) y C el 15 % (10 %). Falla en total 0,55 · 0,05 + 0,3 · 0,08 + 0,15 · 0,1.",
          doubt: ["¿Cuánto?", "0,0275 + 0,024 + 0,015 = 0,0665: un 6,65 %."],
          text: [<p key="0">0,55 · 0,05 = 0,0275.</p>, <p key="1">0,3 · 0,08 = 0,024; 0,15 · 0,1 = 0,015.</p>, <p key="2">P(fallo) = 0,0665.</p>],
          draw: () => (
            <Svg label="Tres columnas de distinta anchura">
              {[
                [0, 0.55, 0.05],
                [0.55, 0.3, 0.08],
                [0.85, 0.15, 0.1],
              ].map(([x0, w, f], i) => (
                <g key={i} pointerEvents="none">
                  <rect x={60 + x0! * 360} y={60} width={w! * 360} height={200} fill="#fff" stroke={C.muted} />
                  <rect x={60 + x0! * 360} y={260 - f! * 2000} width={w! * 360} height={f! * 2000} fill={`${RED}44`} stroke={RED} />
                  <T x={60 + (x0! + w! / 2) * 360} y={285} size={12} bold>
                    {"ABC"[i]}
                  </T>
                </g>
              ))}
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "componer la urna B",
        say: "Urna A: 2 negras de 10. Se elige una urna al azar. Ajusta cuántas negras tiene la urna B para que P(negra) = 0,4.",
        hint: "P(negra) = ½ · 0,2 + ½ · P(negra | B).",
        lead: (
          <>
            Urna A: 2 negras de 10. Ajusta las <strong>negras de la urna B</strong> para que P(negra) = <strong>0,4</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: probabilidad total" group>
            <Urn10 x={70} y={30} k={2} label="urna A" />
            <Urn10 x={260} y={30} k={s.n} label="urna B" color={ink} />
            <TotalArea a={2} b={s.n} ink={ink} />
            <Slider x0={300} w={140} y={142} min={0} max={10} value={s.n} label="Negras en la urna B" color={ink} text={`${es(s.n)} negras`} onChange={(n) => set((q) => ({ ...q, n }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-117 · Teorema de Bayes ── */
/** 100 extracciones: 50 de A (10 negras) y 50 de B (30 negras). */
function Draws100({ hiB = false }: { hiB?: boolean }) {
  return (
    <g pointerEvents="none">
      {Array.from({ length: 100 }, (_, n) => {
        const fromB = n % 10 >= 5;
        const row = Math.floor(n / 10);
        const col = n % 10;
        const black = fromB ? row < 6 : row < 2;
        return <circle key={n} cx={70 + col * 26 + (fromB ? 14 : 0)} cy={40 + row * 22} r={8} fill={black ? (hiB && fromB ? BLUE : BLACK) : "#fff"} stroke={fromB ? C.secant : C.tangent} strokeWidth={1.6} />;
      })}
      <T x={135} y={272} size={12} bold color={C.tangent}>
        de la urna A
      </T>
      <T x={279} y={272} size={12} bold color={C.secant}>
        de la urna B
      </T>
    </g>
  );
}
export function Pb117Bayes() {
  return (
    <FnLesson<SN>
      id="n2b-117"
      level={LEVEL}
      title="Teorema de Bayes"
      initial={{ n: 2, checked: false }}
      validate={(raw) => ({ n: clamp((raw as Partial<SN>)?.n, 2, 0, 8), checked: isBool((raw as Partial<SN>)?.checked) })}
      check={(s) => checkBayes(s.n)}
      theory={[
        {
          eyebrow: "Explicar · dar la vuelta",
          title: "Dar la vuelta a la condicionada",
          say: "Se conoce P(B | Aᵢ) y se pregunta por P(Aᵢ | B): de qué camino vino el resultado observado.",
          doubt: ["¿Ejemplo?", "Ha salido negra: ¿de qué urna es?"],
          text: [<Formula key="0" tex="P(A_i \mid B) = \dfrac{P(A_i)\,P(B \mid A_i)}{P(B)}" />, <p key="1">P(B): probabilidad total.</p>, <Note key="2" tone="blue">Un camino entre todos.</Note>],
          draw: () => (
            <Svg label="Cien extracciones">
              <Draws100 />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · frecuencias",
          title: "Con frecuencias naturales",
          say: "En 100 extracciones: 50 de A con 10 negras y 50 de B con 30 negras. De las 40 negras, 30 son de B.",
          doubt: ["¿Por qué funciona?", "Es la misma cuenta que Bayes, con números enteros."],
          text: [<p key="0">Negras: 10 + 30 = 40.</p>, <p key="1">De B: 30.</p>, <p key="2">P(B | negra) = 30/40 = 0,75.</p>],
          draw: () => (
            <Svg label="Negras de la urna B">
              <Draws100 hiB />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · detector",
          title: "Un detector que se equivoca",
          say: "Si los defectuosos son pocos, incluso un buen detector marca muchos buenos: la mayoría de los marcados pueden ser buenos.",
          doubt: ["¿Por qué?", "Hay tantos buenos que un pequeño porcentaje de error es mucha gente."],
          text: [<p key="0">Pocos defectuosos.</p>, <p key="1">Muchos falsos positivos.</p>, <Note key="2" tone="red">Cuidado con la intuición.</Note>],
          draw: () => (
            <Svg label="Cien extracciones">
              <Draws100 />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "¿de qué urna?",
        say: "Urna A: 2 negras de 10; urna B: 6 de 10; urna al azar. Ha salido negra. Ajusta la fracción de las negras que vienen de B: esa es P(B | negra).",
        hint: "Cuenta las negras de cada lado en las 100 extracciones.",
        lead: (
          <>
            Ha salido <strong>negra</strong>. Ajusta qué fracción de las negras viene de la urna <strong>B</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: teorema de Bayes" group>
            <Draws100 />
            <rect x={380} y={40} width={34} height={200} fill="#fff" stroke={C.muted} pointerEvents="none" />
            <rect x={380} y={240 - (200 * s.n) / 8} width={34} height={(200 * s.n) / 8} fill={`${ink}55`} stroke={ink} pointerEvents="none" />
            <Slider x0={350} w={110} y={290} min={0} max={8} value={s.n} label="Fracción de negras de B" color={ink} text={`${es(s.n)}/8`} onChange={(n) => set((q) => ({ ...q, n }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-118 · Combinatoria: contar sin listar ── */
type S3 = { a: number; b: number; c: number; checked: boolean };
function CountTree({ a, b, c, ink }: { a: number; b: number; c: number; ink: string }) {
  const y0 = 160;
  const lv1 = Array.from({ length: a }, (_, i) => 40 + ((i + 0.5) * 240) / a);
  const lv2 = lv1.flatMap((y) => Array.from({ length: b }, (_, j) => y - 120 / a + ((j + 0.5) * (240 / a)) / b));
  const lv3 = lv2.flatMap((y) => Array.from({ length: c }, (_, k) => y - 120 / (a * b) + ((k + 0.5) * (240 / (a * b))) / c));
  const r = (v: number) => Math.round(v * 100) / 100;
  return (
    <g pointerEvents="none" stroke={ink} strokeWidth={1.2}>
      {lv1.map((y, i) => (
        <line key={`a${i}`} x1={40} y1={y0} x2={130} y2={r(y)} />
      ))}
      {lv2.map((y, i) => (
        <line key={`b${i}`} x1={130} y1={r(lv1[Math.floor(i / b)]!)} x2={220} y2={r(y)} />
      ))}
      {lv3.map((y, i) => (
        <line key={`c${i}`} x1={220} y1={r(lv2[Math.floor(i / c)]!)} x2={300} y2={r(y)} />
      ))}
    </g>
  );
}
export function Pb118Conteo() {
  return (
    <FnLesson<S3>
      id="n2b-118"
      level={LEVEL}
      title="Combinatoria: contar sin listar"
      initial={{ a: 2, b: 2, c: 2, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S3>;
        return { a: clamp(r.a, 2, 1, 4), b: clamp(r.b, 2, 1, 4), c: clamp(r.c, 2, 1, 4), checked: isBool(r.checked) };
      }}
      check={(s) => checkArbolConteo(s.a, s.b, s.c)}
      theory={[
        {
          eyebrow: "Explicar · multiplicar",
          title: "Principio multiplicativo",
          say: "Si una elección se hace en varias etapas, con n₁ opciones la primera, n₂ la segunda…, el total es n₁ · n₂ · …",
          doubt: ["¿Por qué multiplicar?", "Cada opción de una etapa se combina con todas las de la siguiente: es un árbol."],
          text: [<Formula key="0" tex="n_1\cdot n_2\cdots n_k" />, <p key="1">3 camisas y 4 pantalones: 12 conjuntos.</p>, <Note key="2" tone="blue">Cada rama, todas las siguientes.</Note>],
          draw: () => (
            <Svg label="Árbol de 3 por 4">
              <CountTree a={3} b={4} c={1} ink={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · ordenar",
          title: "Permutaciones y variaciones",
          say: "Ordenar n elementos: n! formas. Elegir y ordenar k de n sin repetir: n · (n − 1) · … (k factores). Con repetición: nᵏ.",
          doubt: ["¿5 personas en fila?", "5! = 120."],
          text: [<Formula key="0" tex="P_n = n!" />, <Formula key="1" tex="V_{n,k} = \dfrac{n!}{(n - k)!}" />, <Formula key="2" tex="VR_{n,k} = n^k" />],
          draw: () => (
            <Svg label="Árbol de 3 por 2 por 1">
              <CountTree a={3} b={2} c={1} ink={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · con repetición",
          title: "Con y sin repetición",
          say: "Con los dígitos 1, 2, 3, 4 y cifras repetidas se pueden formar 4³ = 64 números de 3 cifras.",
          doubt: ["¿Y sin repetir?", "En cada etapa hay una opción menos."],
          text: [<p key="0">Con repetición: 4 · 4 · 4 = 64.</p>, <p key="1">Sin repetición: una menos cada vez.</p>, <Note key="2" tone="green">El árbol se estrecha.</Note>],
          draw: () => (
            <Svg label="Árbol de 4 por 4 por 4">
              <CountTree a={4} b={4} c={4} ink={C.secant} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "números de cifras distintas",
        say: "¿Cuántos números de 3 cifras distintas se forman con 1, 2, 3 y 4? Ajusta las ramas de cada nivel del árbol.",
        hint: "Primera cifra: 4 opciones. Después, una menos cada vez.",
        lead: (
          <>
            Números de 3 <strong>cifras distintas</strong> con 1, 2, 3, 4. Ajusta las ramas de cada nivel del árbol.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: árbol de conteo" group>
            <CountTree a={s.a} b={s.b} c={s.c} ink={ink} />
            <T x={170} y={300} size={14} bold color={ink}>{`${es(s.a)} · ${es(s.b)} · ${es(s.c)} = ${es(s.a * s.b * s.c)} hojas`}</T>
            <Slider x0={360} w={90} y={80} min={1} max={4} value={s.a} label="Ramas de la 1.ª cifra" color={ink} text={`1.ª: ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />
            <Slider x0={360} w={90} y={150} min={1} max={4} value={s.b} label="Ramas de la 2.ª cifra" color={ink} text={`2.ª: ${es(s.b)}`} onChange={(b) => set((q) => ({ ...q, b }))} />
            <Slider x0={360} w={90} y={220} min={1} max={4} value={s.c} label="Ramas de la 3.ª cifra" color={ink} text={`3.ª: ${es(s.c)}`} onChange={(c) => set((q) => ({ ...q, c }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-119 · Combinaciones ── */
const P5 = [0, 1, 2, 3, 4].map((i) => [240 + 105 * Math.sin((2 * Math.PI * i) / 5), 165 - 105 * Math.cos((2 * Math.PI * i) / 5)].map((v) => Math.round(v * 100) / 100) as [number, number]);
const NAMES5 = ["Ana", "Bea", "Carlos", "Dani", "Eva"];
function Handshakes({ sel, onTap, ink }: { sel: string[]; onTap?: (k: string) => void; ink: string }) {
  return (
    <>
      {PAIRS5.map((k) => {
        const [i, j] = k.split("-").map(Number) as [number, number];
        const [x1, y1] = P5[i]!;
        const [x2, y2] = P5[j]!;
        const on = sel.includes(k);
        const line = <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={on ? ink : "#d7dbe4"} strokeWidth={on ? 4 : 3} strokeDasharray={on ? undefined : "5 5"} />;
        return onTap ? (
          <g key={k} role="button" tabIndex={0} aria-label={`Pareja ${NAMES5[i]} y ${NAMES5[j]}`} aria-pressed={on} style={{ cursor: "pointer" }} onClick={() => onTap(k)} onKeyDown={(ev) => (ev.key === "Enter" || ev.key === " ") && onTap(k)}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="transparent" strokeWidth={16} />
            {line}
          </g>
        ) : (
          <g key={k} pointerEvents="none">
            {line}
          </g>
        );
      })}
      {P5.map(([x, y], i) => (
        <g key={i} pointerEvents="none">
          <circle cx={x} cy={y} r={16} fill="#fff" stroke={C.ink} strokeWidth={1.6} />
          <T x={x} y={y + 5} size={12} bold>
            {NAMES5[i]![0]}
          </T>
        </g>
      ))}
    </>
  );
}
export function Pb119Combinaciones() {
  return (
    <FnLesson<SS>
      id="n2b-119"
      level={LEVEL}
      title="Combinaciones y números combinatorios"
      initial={{ sel: [], checked: false }}
      validate={selState(PAIRS5)}
      check={(s) => checkParejas(s.sel)}
      theory={[
        {
          eyebrow: "Explicar · sin orden",
          title: "Cuando el orden no importa",
          say: "Elegir k de n sin importar el orden: son las variaciones divididas entre k!, porque cada grupo aparece en k! órdenes.",
          doubt: ["¿Una pareja Ana-Bea y Bea-Ana?", "Es la misma pareja: se cuenta una vez."],
          text: [<Formula key="0" tex="C_{n,k} = \binom{n}{k} = \dfrac{n!}{k!\,(n - k)!}" />, <p key="1">C(5, 2) = 10.</p>, <p key="2">C(10, 3) = 120.</p>],
          draw: () => (
            <Svg label="Cinco personas">
              <Handshakes sel={["0-1"]} ink={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · propiedades",
          title: "Propiedades",
          say: "Elegir k es lo mismo que dejar fuera n − k. Y C(n, 0) = C(n, n) = 1.",
          doubt: ["¿C(10, 7)?", "= C(10, 3) = 120."],
          text: [<Formula key="0" tex="\binom{n}{k} = \binom{n}{n - k}" />, <Formula key="1" tex="\binom{n}{k} = \binom{n - 1}{k - 1} + \binom{n - 1}{k}" />, <Note key="2" tone="blue">Triángulo de Pascal.</Note>],
          draw: () => (
            <Svg label="Parejas de una persona">
              <Handshakes sel={["0-1", "0-2", "0-3", "0-4"]} ink={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · ejemplo",
          title: "Comités",
          say: "De 10 personas se elige un comité de 3: C(10, 3) = 10 · 9 · 8 / 3! = 120.",
          doubt: ["¿Y si hay presidente, secretario y tesorero?", "Entonces importa el orden: V(10, 3) = 720."],
          text: [<p key="0">Sin cargos: 120.</p>, <p key="1">Con cargos: 720.</p>, <Note key="2" tone="green">720 = 120 · 3!.</Note>],
          draw: () => (
            <Svg label="Todas las parejas">
              <Handshakes sel={PAIRS5} ink={C.secant} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "todos los saludos",
        say: "Cinco personas se saludan dándose la mano una vez cada pareja. Toca cada línea para marcar un saludo hasta tener todos.",
        hint: "Cada pareja es una combinación de 2 de 5.",
        lead: (
          <>
            Cinco personas. Marca <strong>todos los saludos</strong>: una línea por pareja.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: combinaciones" group>
            <Handshakes sel={s.sel} ink={ink} onTap={(k) => set((q) => ({ ...q, sel: toggle(q.sel, k) }))} />
            <T x={430} y={300} size={13} bold color={ink}>{`${es(s.sel.length)} saludos`}</T>
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-120 · Binomio de Newton ── */
const NEWTON = [16, 32, 24, 8, 1];
export function Pb120Newton() {
  return (
    <FnLesson<SN>
      id="n2b-120"
      level={LEVEL}
      title="Binomio de Newton"
      initial={{ n: 6, checked: false }}
      validate={(raw) => ({ n: clamp((raw as Partial<SN>)?.n, 6, 0, 34), checked: isBool((raw as Partial<SN>)?.checked) })}
      check={(s) => checkNewton(s.n)}
      theory={[
        {
          eyebrow: "Explicar · fórmula",
          title: "Potencias de un binomio",
          say: "Los coeficientes de (a + b)ⁿ son los números combinatorios de la fila n del triángulo de Pascal.",
          doubt: ["¿(a + b)³?", "a³ + 3a²b + 3ab² + b³: fila 1, 3, 3, 1."],
          text: [<Formula key="0" tex="(a + b)^n = \sum_{k=0}^{n}\binom{n}{k}a^{n-k}b^k" />, <p key="1">Fila 3: 1, 3, 3, 1.</p>, <p key="2">Fila 4: 1, 4, 6, 4, 1.</p>],
          draw: () => (
            <Svg label="Triángulo de Pascal">
              {[[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]].map((row, i) =>
                row.map((v, j) => (
                  <T key={`${i}-${j}`} x={240 + (j - i / 2) * 50} y={60 + i * 50} size={16} bold={i === 4}>
                    {v}
                  </T>
                )),
              )}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · un término",
          title: "Un término concreto",
          say: "En (x + 2)⁴, el término en x² es C(4, 2) · x² · 2². Se elige el número combinatorio y se multiplica por las potencias.",
          doubt: ["¿Y en x³?", "C(4, 1) · x³ · 2 = 8x³."],
          text: [<Formula key="0" tex="\binom{4}{2}x^2\,2^2" />, <p key="1">C(4, 2) = 6.</p>, <p key="2">2² = 4.</p>],
          draw: () => (
            <Graph label="Coeficientes de (x + 2)⁴" x0={-0.8} x1={4.8} y0={-2} y1={36} xLabel="grado">
              {(plot) =>
                NEWTON.map((v, k) => <rect key={k} x={plot.x(k - 0.3)} width={plot.x(0.6) - plot.x(0)} y={plot.y(v)} height={plot.y(0) - plot.y(v)} fill={`${C.secant}44`} stroke={C.secant} pointerEvents="none" />)
              }
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · suma",
          title: "Suma de coeficientes",
          say: "La suma de los coeficientes de un desarrollo es su valor en x = 1.",
          doubt: ["¿(2x − 1)³?", "(2 − 1)³ = 1."],
          text: [<p key="0">Sustituir x = 1.</p>, <p key="1">(2x − 1)³: (2 − 1)³ = 1.</p>, <p key="2">(x + 2)⁴: 3⁴ = 81.</p>],
          draw: () => (
            <Svg label="Suma de la fila 4">
              <T x={240} y={160} size={22} bold>
                1 + 4 + 6 + 4 + 1 = 16 = 2⁴
              </T>
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el coeficiente que falta",
        say: "Las barras son los coeficientes de (x + 2)⁴ según el grado de x. Falta la del grado 2: súbela hasta su altura.",
        hint: "C(4, 2) · 2².",
        lead: (
          <>
            Coeficientes de (x + 2)⁴. Ajusta la barra del <strong>término en x²</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: binomio de Newton" x0={-0.8} x1={4.8} y0={-2} y1={36} xLabel="grado">
            {(plot) => (
              <>
                {NEWTON.map((v, k) =>
                  k === 2 ? null : (
                    <g key={k} pointerEvents="none">
                      <rect x={plot.x(k - 0.3)} width={plot.x(0.6) - plot.x(0)} y={plot.y(v)} height={plot.y(0) - plot.y(v)} fill={`${C.secant}44`} stroke={C.secant} />
                      <T x={plot.x(k)} y={plot.y(v) - 6} size={12} bold color={C.secant}>
                        {v}
                      </T>
                    </g>
                  ),
                )}
                <rect x={plot.x(1.7)} width={plot.x(0.6) - plot.x(0)} y={plot.y(s.n)} height={plot.y(0) - plot.y(s.n)} fill={`${ink}44`} stroke={ink} pointerEvents="none" />
                <VHandle plot={plot} x={2} y={s.n} label="Coeficiente de x²" color={ink} lo={0} hi={34} onChange={(n) => set((q) => ({ ...q, n }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n2b-121 · Combinatoria y probabilidad ── */
function SeqTiles({ sel, onTap, ink }: { sel: string[]; onTap?: (k: string) => void; ink: string }) {
  return (
    <>
      {SEQ5.map((k, i) => {
        const x = 24 + (i % 8) * 55;
        const y = 40 + Math.floor(i / 8) * 62;
        return (
          <Tile key={k} x={x} y={y} w={50} h={48} label={`Secuencia ${k}`} on={sel.includes(k)} color={ink} onTap={onTap && (() => onTap(k))}>
            <T x={x + 25} y={y + 29} size={11} bold>
              {k}
            </T>
          </Tile>
        );
      })}
    </>
  );
}
export function Pb121Probabilidad() {
  return (
    <FnLesson<SS>
      id="n2b-121"
      level={LEVEL}
      title="Combinatoria aplicada a la probabilidad"
      initial={{ sel: [], checked: false }}
      validate={selState(SEQ5)}
      check={(s) => checkTresCaras(s.sel)}
      theory={[
        {
          eyebrow: "Explicar · contar casos",
          title: "Favorables entre posibles",
          say: "Con resultados equiprobables, la combinatoria cuenta los casos sin listarlos: Laplace con números grandes.",
          doubt: ["¿La lotería 6 de 49?", "C(49, 6) = 13 983 816 apuestas."],
          text: [<Formula key="0" tex="P = \dfrac{\text{favorables}}{\text{posibles}}" />, <p key="1">Lotería: C(49, 6) = 13 983 816.</p>, <Note key="2" tone="blue">Contar sin listar.</Note>],
          draw: () => (
            <Svg label="32 secuencias de 5 monedas">
              <SeqTiles sel={[]} ink={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · binomial",
          title: "Un primer vistazo a la binomial",
          say: "Al lanzar 5 monedas hay 2⁵ = 32 secuencias. Las de exactamente k caras son C(5, k): eligen dónde van las caras.",
          doubt: ["¿Dos seises en 4 dados?", "C(4, 2) · (1/6)² · (5/6)² ≈ 0,12."],
          text: [<Formula key="0" tex="P(k\ \text{caras}) = \dfrac{\binom{5}{k}}{2^5}" />, <p key="1">C(5, k): posiciones de las caras.</p>, <Note key="2" tone="green">Binomial.</Note>],
          draw: () => (
            <Svg label="Secuencias con 5 caras">
              <SeqTiles sel={["CCCCC"]} ink={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · no equiprobables",
          title: "Con probabilidades distintas",
          say: "Si los resultados no son equiprobables (un dado, sacar 6), cada secuencia con k éxitos tiene probabilidad pᵏ(1 − p)ⁿ⁻ᵏ, y hay C(n, k) secuencias.",
          doubt: ["¿Por qué multiplicar por C(n, k)?", "Todas esas secuencias tienen la misma probabilidad."],
          text: [<Formula key="0" tex="\binom{n}{k}p^k(1 - p)^{n-k}" />, <p key="1">C(n, k) secuencias.</p>, <p key="2">Cada una, pᵏ(1 − p)ⁿ⁻ᵏ.</p>],
          draw: () => (
            <Svg label="Secuencias con 4 caras">
              <SeqTiles sel={SEQ5.filter((s) => [...s].filter((c) => c === "C").length === 4)} ink={C.secant} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "exactamente tres caras",
        say: "Lanzamos 5 monedas. Toca todas las secuencias con exactamente 3 caras (C).",
        hint: "Hay C(5, 3) de ellas.",
        lead: (
          <>
            Toca las secuencias con <strong>exactamente 3 caras</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: combinatoria y probabilidad" group>
            <SeqTiles sel={s.sel} ink={ink} onTap={(k) => set((q) => ({ ...q, sel: toggle(q.sel, k) }))} />
            <T x={240} y={300} size={13} bold color={ink}>{`${es(s.sel.length)} de 32`}</T>
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-122 · Problemas con tablas (CCSS II) ── */
const table122 = (x: number) => [
  [x, 120 - x, 120],
  [90 - x, x - 10, 80],
  [90, 110, 200],
];
export function Pb122Idiomas() {
  return (
    <FnLesson<SN>
      id="n2b-122"
      level={LEVEL}
      title="Problemas con tablas de contingencia"
      initial={{ n: 7, checked: false }}
      validate={(raw) => ({ n: clamp((raw as Partial<SN>)?.n, 7, 1, 9), checked: isBool((raw as Partial<SN>)?.checked) })}
      check={(s) => checkIdiomas(s.n * 10)}
      theory={[
        {
          eyebrow: "Explicar · encuesta",
          title: "Una encuesta de idiomas",
          say: "200 estudiantes: 120 estudian inglés, 90 francés y 40 los dos. Con la tabla se ven todas las casillas.",
          doubt: ["¿Solo inglés?", "120 − 40 = 80."],
          text: [<p key="0">I ∩ F = 40.</p>, <p key="1">I ∩ Fᶜ = 80, Iᶜ ∩ F = 50.</p>, <p key="2">Ninguno: 30.</p>],
          draw: () => (
            <Svg label="Tabla de idiomas">
              <Table rows={["Inglés", "No inglés", "Total"]} cols={["Francés", "No francés", "Total"]} cells={table122(40)} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · probabilidades",
          title: "Leer probabilidades",
          say: "P(I ∪ F) = (120 + 90 − 40)/200 = 0,85, y P(ninguno) = 1 − 0,85 = 0,15.",
          doubt: ["¿P(F | I)?", "40/120 = 1/3: se mira solo la fila de inglés."],
          text: [<p key="0">P(I ∪ F) = 0,85.</p>, <p key="1">P(ninguno) = 0,15.</p>, <p key="2">P(F | I) = 1/3.</p>],
          draw: () => (
            <Svg label="Fila de inglés">
              <Table rows={["Inglés", "No inglés", "Total"]} cols={["Francés", "No francés", "Total"]} cells={table122(40)} hi={[0, 0]} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · independencia",
          title: "¿Independientes?",
          say: "Serían independientes si P(I ∩ F) = P(I) · P(F) = 0,6 · 0,45 = 0,27. Aquí P(I ∩ F) = 0,2.",
          doubt: ["¿Entonces?", "Dependientes."],
          text: [<p key="0">P(I) · P(F) = 0,27.</p>, <p key="1">P(I ∩ F) = 0,2.</p>, <Note key="2" tone="red">Dependientes.</Note>],
          draw: () => (
            <Svg label="Intersección">
              <Table rows={["Inglés", "No inglés", "Total"]} cols={["Francés", "No francés", "Total"]} cells={table122(40)} hi={[0, 0]} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "los que estudian los dos",
        say: "200 estudiantes, 120 de inglés y 90 de francés. Ajusta cuántos estudian los dos idiomas para que 30 no estudien ninguno.",
        hint: "Ninguno = 200 − 120 − 90 + (los dos).",
        lead: (
          <>
            120 inglés y 90 francés de 200. Ajusta <strong>los dos idiomas</strong> para que <strong>30</strong> no estudien ninguno.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: tabla de idiomas" group>
            <Table rows={["Inglés", "No inglés", "Total"]} cols={["Francés", "No francés", "Total"]} cells={table122(s.n * 10)} hi={[0, 0]} />
            <Slider x0={200} w={210} y={285} min={1} max={9} value={s.n} label="Estudian los dos" color={ink} text={`los dos: ${es(s.n * 10)}`} onChange={(n) => set((q) => ({ ...q, n }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-123 · Problemas de Bayes: diagnóstico (CCSS II) ── */
function People({ fp, ink }: { fp: number; ink: string }) {
  return (
    <g pointerEvents="none">
      {Array.from({ length: 1000 }, (_, n) => {
        const row = Math.floor(n / 50);
        const col = n % 50;
        const sick = n < 10;
        const pos = sick || (n >= 10 && n < 10 + fp);
        return <rect key={n} x={Math.round((20 + col * 8.8) * 10) / 10} y={40 + row * 11} width={7} height={9} rx={1.5} fill={sick ? RED : pos ? ink : "#e3e6ee"} />;
      })}
    </g>
  );
}
export function Pb123Diagnostico() {
  return (
    <FnLesson<SN>
      id="n2b-123"
      level={LEVEL}
      title="Problemas de Bayes: pruebas diagnósticas"
      initial={{ n: 10, checked: false }}
      validate={(raw) => ({ n: clamp((raw as Partial<SN>)?.n, 10, 0, 16), checked: isBool((raw as Partial<SN>)?.checked) })}
      check={(s) => checkDiagnostico(s.n * 5)}
      theory={[
        {
          eyebrow: "Explicar · test",
          title: "Un test que no es perfecto",
          say: "Una enfermedad afecta al 1 %. El test da positivo en el 95 % de los enfermos (sensibilidad) y en el 4 % de los sanos (falsos positivos).",
          doubt: ["¿P(+)?", "0,01 · 0,95 + 0,99 · 0,04 = 0,0491."],
          text: [<Formula key="0" tex="P(+) = 0{,}0095 + 0{,}0396 = 0{,}0491" />, <Formula key="1" tex="P(E \mid +) = \dfrac{0{,}0095}{0{,}0491} \approx 0{,}193" />, <Note key="2" tone="red">Solo un 19 % de los positivos.</Note>],
          draw: () => (
            <Svg label="Mil personas">
              <People fp={40} ink={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · frecuencias",
          title: "Con frecuencias naturales",
          say: "De 10 000 personas: 100 enfermas y 9 900 sanas. Dan positivo 95 enfermas y 396 sanas: de 491 positivos, solo 95 están enfermos.",
          doubt: ["¿Por qué tan pocos?", "Hay muchísimos sanos: un 4 % de ellos son muchos falsos positivos."],
          text: [<p key="0">95 + 396 = 491 positivos.</p>, <p key="1">95/491 ≈ 0,193.</p>, <Note key="2" tone="blue">La rareza de la enfermedad pesa.</Note>],
          draw: () => (
            <Svg label="Positivos entre mil">
              <People fp={40} ink={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · repetir",
          title: "Repetir el test",
          say: "Si un positivo repite el test, la nueva probabilidad de partida ya no es el 1 %, sino la del primer resultado: Bayes se aplica otra vez.",
          doubt: ["¿Sube mucho?", "Sí: de ≈ 19 % a ≈ 85 % con un segundo positivo."],
          text: [<p key="0">Partida: 0,193.</p>, <p key="1">Segundo positivo.</p>, <p key="2">≈ 0,85.</p>],
          draw: () => (
            <Svg label="Pocos falsos positivos">
              <People fp={5} ink={C.secant} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "uno de cada cinco",
        say: "De 1000 personas, 10 están enfermas y todas dan positivo (rojo). Ajusta cuántos sanos dan positivo para que solo 1 de cada 5 positivos esté enfermo.",
        hint: "P(enfermo | +) = 10 / (10 + falsos positivos).",
        lead: (
          <>
            10 enfermos de 1000, todos positivos. Ajusta los <strong>falsos positivos</strong> para que P(enfermo | +) = <strong>1/5</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: prueba diagnóstica" group>
            <People fp={s.n * 5} ink={ink} />
            <Slider x0={200} w={210} y={285} min={0} max={16} value={s.n} label="Falsos positivos" color={ink} text={`${es(s.n * 5)} sanos +`} onChange={(n) => set((q) => ({ ...q, n }))} />
          </Svg>
        ),
      }}
    />
  );
}

