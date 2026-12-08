"use client";

import { Formula, Note } from "../primitives";
import { C } from "../kit";
import { Tap } from "../eso4a/probabilidad-dibujo";
import { FnLesson } from "../bach1/FuncionesLessons";
import { BLUE, RED, Svg, T, clamp, isStr, pick } from "../bach1/ProbabilidadLessons";
import { LEVEL, Slider } from "./MatricesLessons";
import { COINS, checkDeMorgan, checkIndependientes, checkInterseccion, checkMonedas, checkSinReemplazo, checkSuma7, dec, es } from "./prob2b";

const isBool = (v: unknown) => v === true;
export type SS = { sel: string[]; checked: boolean };
export const toggle = (sel: string[], k: string) => (sel.includes(k) ? sel.filter((x) => x !== k) : [...sel, k]);
export const selState = (ok: string[]) => (raw: unknown): SS => {
  const r = (raw ?? {}) as Partial<SS>;
  return { sel: pick(r.sel, isStr).filter((x) => ok.includes(x)), checked: isBool(r.checked) };
};

/** Casilla que se marca o desmarca al tocarla. */
export function Tile({ x, y, w, h, label, on, color, onTap, children }: { x: number; y: number; w: number; h: number; label: string; on: boolean; color: string; onTap?: () => void; children: React.ReactNode }) {
  const body = (
    <>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={on ? `${color}33` : "#fff"} stroke={on ? color : C.muted} strokeWidth={on ? 2.4 : 1.4} />
      {children}
    </>
  );
  return onTap ? (
    <Tap label={label} pressed={on} onTap={onTap}>
      {body}
    </Tap>
  ) : (
    <g pointerEvents="none">{body}</g>
  );
}
/** Tres monedas: C (cara) y X (cruz). */
function CoinTiles({ sel, onTap, mark = [] }: { sel: string[]; onTap?: (k: string) => void; mark?: string[] }) {
  return (
    <>
      {COINS.map((k, i) => {
        const x = 52 + (i % 4) * 98;
        const y = 90 + Math.floor(i / 4) * 86;
        return (
          <Tile key={k} x={x} y={y} w={84} h={62} label={`Resultado ${k}`} on={sel.includes(k) || mark.includes(k)} color={BLUE} onTap={onTap && (() => onTap(k))}>
            {[...k].map((c, j) => (
              <g key={j}>
                <circle cx={x + 18 + j * 24} cy={y + 31} r={10} fill={c === "C" ? "#f3d27a" : "#d9dde6"} stroke={C.ink} strokeWidth={1} />
                <T x={x + 18 + j * 24} y={y + 36} size={11} bold>
                  {c}
                </T>
              </g>
            ))}
          </Tile>
        );
      })}
    </>
  );
}
const A111 = ["2", "4", "6"];
const B111 = ["3", "6"];
function DieTiles({ sel, onTap, mark = [] }: { sel: string[]; onTap?: (k: string) => void; mark?: string[] }) {
  return (
    <>
      {["1", "2", "3", "4", "5", "6"].map((k, i) => {
        const x = 40 + i * 70;
        return (
          <Tile key={k} x={x} y={110} w={58} h={58} label={`Cara ${k}`} on={sel.includes(k) || mark.includes(k)} color={RED} onTap={onTap && (() => onTap(k))}>
            <T x={x + 29} y={146} size={22} bold>
              {k}
            </T>
            {A111.includes(k) && (
              <T x={x + 18} y={192} size={12} bold color={BLUE}>
                A
              </T>
            )}
            {B111.includes(k) && (
              <T x={x + 40} y={192} size={12} bold color={C.secant}>
                B
              </T>
            )}
          </Tile>
        );
      })}
    </>
  );
}
function DiceGrid({ sel, onTap, mark = [], sums = true }: { sel: string[]; onTap?: (k: string) => void; mark?: string[]; sums?: boolean }) {
  return (
    <>
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <T key={`r${i}`} x={130} y={62 + (i - 1) * 40} size={13} bold color={BLUE}>
          {i}
        </T>
      ))}
      {[1, 2, 3, 4, 5, 6].map((j) => (
        <T key={`c${j}`} x={168 + (j - 1) * 44} y={30} size={13} bold color={C.secant}>
          {j}
        </T>
      ))}
      {[1, 2, 3, 4, 5, 6].flatMap((i) =>
        [1, 2, 3, 4, 5, 6].map((j) => {
          const k = `${i}-${j}`;
          const x = 148 + (j - 1) * 44;
          const y = 42 + (i - 1) * 40;
          return (
            <Tile key={k} x={x} y={y} w={40} h={34} label={`Dados ${i} y ${j}`} on={sel.includes(k) || mark.includes(k)} color={C.point} onTap={onTap && (() => onTap(k))}>
              {sums && (
                <T x={x + 20} y={y + 22} size={11} color={C.muted}>
                  {i + j}
                </T>
              )}
            </Tile>
          );
        }),
      )}
    </>
  );
}
/** Venn de dos sucesos con las probabilidades de cada región. */
function Venn({ a, b, ab, color = C.secant }: { a: number; b: number; ab: number; color?: string }) {
  return (
    <g pointerEvents="none">
      <rect x={60} y={40} width={360} height={190} rx={12} fill="#fff" stroke={C.muted} strokeWidth={1.4} />
      <circle cx={190} cy={135} r={72} fill={`${BLUE}22`} stroke={BLUE} strokeWidth={2} />
      <circle cx={290} cy={135} r={72} fill={`${color}22`} stroke={color} strokeWidth={2} />
      <T x={150} y={78} size={14} bold color={BLUE}>
        A
      </T>
      <T x={330} y={78} size={14} bold color={color}>
        B
      </T>
      <T x={160} y={140} size={14} bold>
        {dec(a - ab)}
      </T>
      <T x={240} y={140} size={14} bold>
        {dec(ab)}
      </T>
      <T x={320} y={140} size={14} bold>
        {dec(b - ab)}
      </T>
      <T x={390} y={215} size={13} color={C.muted}>
        {dec(1 - a - b + ab)}
      </T>
    </g>
  );
}

/* ── n2b-110 · Experimentos y sucesos ── */
export function Pb110Sucesos() {
  return (
    <FnLesson<SS>
      id="n2b-110"
      level={LEVEL}
      title="Experimentos aleatorios y sucesos"
      initial={{ sel: [], checked: false }}
      validate={selState(COINS)}
      check={(s) => checkMonedas(s.sel)}
      theory={[
        {
          eyebrow: "Explicar · aleatorio",
          title: "Experimento aleatorio",
          say: "Un experimento es aleatorio si, repitiéndolo en las mismas condiciones, no se puede predecir el resultado. El conjunto de resultados posibles es el espacio muestral E.",
          doubt: ["¿Calcular un precio es aleatorio?", "No: conocidos el peso y el precio, el resultado es fijo."],
          text: [<p key="0">Tres monedas: E tiene 2 · 2 · 2 = 8 resultados.</p>, <p key="1">C = cara, X = cruz.</p>, <Note key="2" tone="blue">Espacio muestral E.</Note>],
          draw: () => (
            <Svg label="Espacio muestral de tres monedas">
              <CoinTiles sel={[]} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · sucesos",
          title: "Sucesos",
          say: "Un suceso es cualquier subconjunto de E. Elemental si tiene un solo resultado; seguro si es E; imposible si es ∅.",
          doubt: ["¿«Sacar tres caras»?", "Suceso elemental: {CCC}."],
          text: [<p key="0">Elemental: un resultado.</p>, <p key="1">Seguro: E. Imposible: ∅.</p>, <Note key="2" tone="green">Un suceso es un subconjunto.</Note>],
          draw: () => (
            <Svg label="Suceso elemental">
              <CoinTiles sel={["CCC"]} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · cuántos",
          title: "Cuántos sucesos hay",
          say: "Si E tiene n resultados, hay 2ⁿ sucesos: cada resultado está dentro o fuera. Con un dado, 2⁶ = 64, incluidos ∅ y E.",
          doubt: ["¿Con tres monedas?", "2⁸ = 256 sucesos."],
          text: [<Formula key="0" tex="2^n\ \text{sucesos}" />, <p key="1">Dado: 64.</p>, <p key="2">Tres monedas: 256.</p>],
          draw: () => (
            <Svg label="Un suceso con varios resultados">
              <CoinTiles sel={["CXX", "XCX", "XXC"]} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "al menos dos caras",
        say: "Toca los resultados que forman el suceso «al menos dos caras» al lanzar tres monedas.",
        hint: "Dos caras o tres caras.",
        lead: (
          <>
            Toca los resultados del suceso <strong>«al menos dos caras»</strong>.
          </>
        ),
        draw: (s, set) => (
          <Svg label="Reto: construir un suceso" group>
            <CoinTiles sel={s.sel} onTap={(k) => set((q) => ({ ...q, sel: toggle(q.sel, k) }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-111 · Álgebra de sucesos ── */
export function Pb111Algebra() {
  return (
    <FnLesson<SS>
      id="n2b-111"
      level={LEVEL}
      title="Álgebra de sucesos"
      initial={{ sel: [], checked: false }}
      validate={selState(["1", "2", "3", "4", "5", "6"])}
      check={(s) => checkDeMorgan(s.sel)}
      theory={[
        {
          eyebrow: "Explicar · operaciones",
          title: "Unión, intersección y contrario",
          say: "A ∪ B: ocurre A o B. A ∩ B: ocurren los dos. Aᶜ: no ocurre A. A − B: ocurre A pero no B.",
          doubt: ["¿A − B?", "A ∩ Bᶜ: {2, 4} con A = {2, 4, 6} y B = {3, 6}."],
          text: [<p key="0">A ∪ B = {"{2, 3, 4, 6}"}.</p>, <p key="1">A ∩ B = {"{6}"}.</p>, <p key="2">A − B = {"{2, 4}"}.</p>],
          draw: () => (
            <Svg label="Unión de A y B">
              <DieTiles sel={[]} mark={["2", "3", "4", "6"]} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · incompatibles",
          title: "Sucesos incompatibles",
          say: "A y B son incompatibles si A ∩ B = ∅. Un suceso y su contrario siempre lo son, y A ∪ Aᶜ = E.",
          doubt: ["¿A = par y B = {3, 6}?", "No: comparten el 6."],
          text: [<Formula key="0" tex="A \cap B = \varnothing" />, <p key="1">A y Aᶜ: incompatibles.</p>, <Note key="2" tone="blue">A ∪ Aᶜ = E.</Note>],
          draw: () => (
            <Svg label="Suceso contrario de A">
              <DieTiles sel={[]} mark={["1", "3", "5"]} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · De Morgan",
          title: "Leyes de De Morgan",
          say: "El contrario de una unión es la intersección de los contrarios, y al revés.",
          doubt: ["¿Cómo se lee?", "«No ocurre ni A ni B» es lo mismo que «no A y no B»."],
          text: [<Formula key="0" tex="(A \cup B)^c = A^c \cap B^c" />, <Formula key="1" tex="(A \cap B)^c = A^c \cup B^c" />, <Note key="2" tone="green">Ni A ni B.</Note>],
          draw: () => (
            <Svg label="Intersección de A y B">
              <DieTiles sel={[]} mark={["6"]} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "ni A ni B",
        say: "Con un dado, A = {2, 4, 6} y B = {3, 6}. Toca las caras del suceso (A ∪ B)ᶜ.",
        hint: "De Morgan: ni en A ni en B.",
        lead: (
          <>
            A = {"{2, 4, 6}"}, B = {"{3, 6}"}. Toca las caras de <strong>(A ∪ B)ᶜ</strong>.
          </>
        ),
        draw: (s, set) => (
          <Svg label="Reto: leyes de De Morgan" group>
            <DieTiles sel={s.sel} onTap={(k) => set((q) => ({ ...q, sel: toggle(q.sel, k) }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-112 · Asignación de probabilidades ── */
const CELLS = [1, 2, 3, 4, 5, 6].flatMap((i) => [1, 2, 3, 4, 5, 6].map((j) => `${i}-${j}`));
export function Pb112Laplace() {
  return (
    <FnLesson<SS>
      id="n2b-112"
      level={LEVEL}
      title="Asignación de probabilidades"
      initial={{ sel: [], checked: false }}
      validate={selState(CELLS)}
      check={(s) => checkSuma7(s.sel)}
      theory={[
        {
          eyebrow: "Explicar · Laplace",
          title: "Regla de Laplace",
          say: "Si todos los resultados son equiprobables, la probabilidad de A es el número de casos favorables entre el de posibles.",
          doubt: ["¿Una carta de oros?", "10 de 40: 0,25."],
          text: [<Formula key="0" tex="P(A) = \dfrac{\text{favorables}}{\text{posibles}}" />, <p key="1">Oros: 10/40 = 0,25.</p>, <Note key="2" tone="blue">Solo si son equiprobables.</Note>],
          draw: () => (
            <Svg label="Dos dados: 36 resultados">
              <DiceGrid sel={[]} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · dos dados",
          title: "Contar en la cuadrícula",
          say: "Con dos dados hay 6 · 6 = 36 resultados equiprobables. Cada casilla es una pareja (primer dado, segundo dado).",
          doubt: ["¿Por qué no 11 sumas?", "Las sumas no son equiprobables: el 7 sale de más formas que el 2."],
          text: [<p key="0">36 casillas.</p>, <p key="1">Suma 2: una sola casilla.</p>, <Note key="2" tone="green">Se cuentan casillas, no sumas.</Note>],
          draw: () => (
            <Svg label="Suma 2 y suma 12">
              <DiceGrid sel={[]} mark={["1-1", "6-6"]} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · frecuencias",
          title: "Frecuencia relativa",
          say: "Si los resultados no son equiprobables, se asigna la frecuencia relativa en muchas repeticiones: por la ley de los grandes números se estabiliza.",
          doubt: ["¿Una chincheta?", "No es simétrica: hay que lanzarla muchas veces."],
          text: [<Formula key="0" tex="P(A) \approx \dfrac{n_A}{n}" />, <p key="1">n grande.</p>, <Note key="2" tone="blue">Ley de los grandes números.</Note>],
          draw: () => (
            <Svg label="Suma 4">
              <DiceGrid sel={[]} mark={["1-3", "2-2", "3-1"]} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "suma 7",
        say: "Lanzamos dos dados. Toca todas las casillas en las que la suma es 7.",
        hint: "La casilla de la fila i y la columna j es el resultado (i, j).",
        lead: (
          <>
            Toca las casillas en las que los dos dados <strong>suman 7</strong>.
          </>
        ),
        draw: (s, set) => (
          <Svg label="Reto: regla de Laplace" group>
            <DiceGrid sel={s.sel} sums={false} onTap={(k) => set((q) => ({ ...q, sel: toggle(q.sel, k) }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-113 · Axiomas de Kolmogorov ── */
type SI = { i: number; checked: boolean };
export function Pb113Axiomas() {
  return (
    <FnLesson<SI>
      id="n2b-113"
      level={LEVEL}
      title="Axiomas de Kolmogorov y propiedades"
      initial={{ i: 0, checked: false }}
      validate={(raw) => ({ i: clamp((raw as Partial<SI>)?.i, 0, 0, 5), checked: isBool((raw as Partial<SI>)?.checked) })}
      check={(s) => checkInterseccion(s.i)}
      theory={[
        {
          eyebrow: "Explicar · axiomas",
          title: "Los tres axiomas",
          say: "Una probabilidad cumple: P(A) ≥ 0; P(E) = 1; y si A y B son incompatibles, P(A ∪ B) = P(A) + P(B).",
          doubt: ["¿Para qué axiomas?", "Todo lo demás se deduce de ellos."],
          text: [<p key="0">1. P(A) ≥ 0.</p>, <p key="1">2. P(E) = 1.</p>, <p key="2">3. Incompatibles: se suman.</p>],
          draw: () => (
            <Svg label="Sucesos incompatibles">
              <Venn a={0.3} b={0.3} ab={0} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · propiedades",
          title: "Propiedades",
          say: "P(Aᶜ) = 1 − P(A), P(∅) = 0, y si A ⊂ B, P(A) ≤ P(B). Para la unión se resta lo que se cuenta dos veces.",
          doubt: ["¿P(A) = 3/8?", "P(Aᶜ) = 5/8 = 0,625."],
          text: [<Formula key="0" tex="P(A^c) = 1 - P(A)" />, <Formula key="1" tex="P(A \cup B) = P(A) + P(B) - P(A \cap B)" />, <Note key="2" tone="blue">La intersección se cuenta dos veces.</Note>],
          draw: () => (
            <Svg label="Unión con solapamiento">
              <Venn a={0.4} b={0.25} ab={0.1} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · ninguno",
          title: "Ninguno de los dos",
          say: "P(Aᶜ ∩ Bᶜ) = P((A ∪ B)ᶜ) = 1 − P(A ∪ B), por De Morgan.",
          doubt: ["¿Con P(A ∪ B) = 0,55?", "1 − 0,55 = 0,45."],
          text: [<Formula key="0" tex="P(A^c \cap B^c) = 1 - P(A \cup B)" />, <p key="1">= 1 − 0,55.</p>, <p key="2">= 0,45.</p>],
          draw: () => (
            <Svg label="Fuera de A y de B">
              <Venn a={0.4} b={0.25} ab={0.1} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "la intersección",
        say: "P(A) = 0,4 y P(B) = 0,25. Ajusta P(A ∩ B) hasta que P(A ∪ B) = 0,55. El diagrama muestra la probabilidad de cada región.",
        hint: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B).",
        lead: (
          <>
            P(A) = 0,4 y P(B) = 0,25. Ajusta <strong>P(A ∩ B)</strong> hasta que <strong>P(A ∪ B) = 0,55</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: probabilidad de la unión" group>
            <Venn a={0.4} b={0.25} ab={s.i * 0.05} color={ink} />
            <Slider x0={180} w={200} y={275} min={0} max={5} value={s.i} label="Intersección P(A ∩ B)" color={ink} text={`P(A ∩ B) = ${dec(s.i * 0.05)}`} onChange={(i) => set((q) => ({ ...q, i }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-114 · Condicionada e independencia ── */
type SRA = { r: number; a: number; checked: boolean };
/** Modelo de área: columnas para la 1.ª extracción y alturas para la 2.ª. */
function AreaModel({ r, a, ink }: { r: number; a: number; ink: string }) {
  const X = 50;
  const Y = 50;
  const W = 220;
  const H = 220;
  const wr = (W * 3) / 5;
  const col = (x: number, w: number, k: number, label: string) => (
    <g pointerEvents="none">
      <rect x={x} y={Y} width={w} height={H} fill="#fff" stroke={C.muted} strokeWidth={1.4} />
      <rect x={x} y={Y + H - (H * k) / 4} width={w} height={(H * k) / 4} fill={`${RED}44`} stroke={RED} strokeWidth={1.4} />
      <T x={x + w / 2} y={Y + H + 20} size={12} bold>
        {label}
      </T>
      <T x={x + w / 2} y={Y + H - (H * k) / 8 + 5} size={13} bold color={RED}>
        {k > 0 ? `${es(k)}/4` : ""}
      </T>
    </g>
  );
  return (
    <>
      {col(X, wr, r, "1.ª roja (3/5)")}
      {col(X + wr, W - wr, a, "1.ª azul (2/5)")}
      <T x={X + W / 2} y={Y - 14} size={12} color={ink}>
        sombreado: 2.ª roja
      </T>
    </>
  );
}
export function Pb114Condicionada() {
  return (
    <FnLesson<SRA>
      id="n2b-114"
      level={LEVEL}
      title="Probabilidad condicionada e independencia"
      initial={{ r: 3, a: 2, checked: false }}
      validate={(raw) => {
        const s = (raw ?? {}) as Partial<SRA>;
        return { r: clamp(s.r, 3, 0, 4), a: clamp(s.a, 2, 0, 4), checked: isBool(s.checked) };
      }}
      check={(s) => checkSinReemplazo(s.r, s.a)}
      theory={[
        {
          eyebrow: "Explicar · condicionada",
          title: "Información que cambia la probabilidad",
          say: "La probabilidad de B sabiendo que ha ocurrido A es la parte de A en la que también ocurre B.",
          doubt: ["¿Y si P(A) = 0?", "No se define: no se puede condicionar a algo imposible."],
          text: [<Formula key="0" tex="P(B \mid A) = \dfrac{P(A \cap B)}{P(A)}" />, <Formula key="1" tex="P(A \cap B) = P(A)\,P(B \mid A)" />, <Note key="2" tone="blue">Regla del producto.</Note>],
          draw: () => (
            <Svg label="Modelo de área">
              <AreaModel r={2} a={3} ink={C.muted} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · independencia",
          title: "Sucesos independientes",
          say: "A y B son independientes si saber que ocurre A no cambia la probabilidad de B: P(B | A) = P(B), o P(A ∩ B) = P(A) P(B).",
          doubt: ["¿Independientes es incompatibles?", "No: incompatibles con probabilidad positiva nunca son independientes."],
          text: [<Formula key="0" tex="P(A \cap B) = P(A)\,P(B)" />, <p key="1">En el área: alturas iguales.</p>, <Note key="2" tone="red">No es lo mismo que incompatibles.</Note>],
          draw: () => (
            <Svg label="Alturas iguales: independientes">
              <AreaModel r={3} a={3} ink={C.muted} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · reemplazamiento",
          title: "Con y sin reemplazamiento",
          say: "Con reemplazamiento las extracciones son independientes; sin reemplazamiento, la segunda depende de lo que salió en la primera.",
          doubt: ["¿Con 3 rojas y 2 azules, devolviendo?", "P(roja) = 3/5 siempre."],
          text: [<p key="0">Con: la urna no cambia.</p>, <p key="1">Sin: la urna cambia.</p>, <Note key="2" tone="green">Sin reemplazamiento: dependientes.</Note>],
          draw: () => (
            <Svg label="Urna con 3 rojas y 2 azules">
              {[0, 1, 2, 3, 4].map((i) => (
                <circle key={i} cx={170 + i * 36} cy={150} r={14} fill={i < 3 ? RED : BLUE} pointerEvents="none" />
              ))}
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "sin reemplazamiento",
        say: "Urna con 3 rojas y 2 azules. Se sacan dos bolas sin devolver la primera. Ajusta la altura sombreada de cada columna: la probabilidad de roja en la 2.ª extracción.",
        hint: "Cuenta las bolas que quedan después de la primera.",
        lead: (
          <>
            3 rojas y 2 azules, <strong>sin reemplazamiento</strong>. Ajusta P(2.ª roja) en cada columna.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: probabilidad condicionada" group>
            <AreaModel r={s.r} a={s.a} ink={ink} />
            <T x={390} y={88} size={12} bold color={RED}>
              tras 1.ª roja
            </T>
            <T x={390} y={158} size={12} bold color={BLUE}>
              tras 1.ª azul
            </T>
            <Slider x0={330} w={120} y={110} min={0} max={4} value={s.r} label="P(2.ª roja | 1.ª roja)" color={ink} text={`${es(s.r)}/4`} onChange={(r) => set((q) => ({ ...q, r }))} />
            <Slider x0={330} w={120} y={180} min={0} max={4} value={s.a} label="P(2.ª roja | 1.ª azul)" color={ink} text={`${es(s.a)}/4`} onChange={(a) => set((q) => ({ ...q, a }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-115 · Árboles y tablas ── */
type SX = { x: number; checked: boolean };
export function Table({ rows, cols, cells, hi }: { rows: string[]; cols: string[]; cells: number[][]; hi?: [number, number] }) {
  const X = 70;
  const Y = 50;
  const cw = 100;
  const ch = 44;
  return (
    <g pointerEvents="none">
      {cols.map((c, j) => (
        <T key={c} x={X + cw * (j + 1.5)} y={Y + 28} size={13} bold color={C.muted}>
          {c}
        </T>
      ))}
      {rows.map((r, i) => (
        <g key={r}>
          <T x={X + cw / 2} y={Y + ch * (i + 1) + 28} size={13} bold color={C.muted}>
            {r}
          </T>
          {cells[i]!.map((v, j) => {
            const on = hi && hi[0] === i && hi[1] === j;
            return (
              <g key={j}>
                <rect x={X + cw * (j + 1)} y={Y + ch * (i + 1)} width={cw} height={ch} fill={on ? `${C.point}22` : "#fff"} stroke={C.muted} strokeWidth={1.2} />
                <T x={X + cw * (j + 1.5)} y={Y + ch * (i + 1) + 28} size={15} bold={j === cells[i]!.length - 1 || i === cells.length - 1}>
                  {es(v)}
                </T>
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );
}
const table115 = (x: number) => [
  [x, 100 - x, 100],
  [30, 70, 100],
  [x + 30, 170 - x, 200],
];
export function Pb115Tablas() {
  return (
    <FnLesson<SX>
      id="n2b-115"
      level={LEVEL}
      title="Diagramas de árbol y tablas de contingencia"
      initial={{ x: 6, checked: false }}
      validate={(raw) => ({ x: clamp((raw as Partial<SX>)?.x, 6, 0, 10), checked: isBool((raw as Partial<SX>)?.checked) })}
      check={(s) => checkIndependientes(s.x * 10)}
      theory={[
        {
          eyebrow: "Explicar · árbol",
          title: "El árbol: multiplicar y sumar",
          say: "En un árbol, las probabilidades de cada camino se multiplican, y las de los caminos que llevan al mismo suceso se suman.",
          doubt: ["¿Cuánto suman las ramas de un nudo?", "1: son todas las posibilidades desde ese punto."],
          text: [<p key="0">Por un camino: multiplicar.</p>, <p key="1">Varios caminos: sumar.</p>, <Note key="2" tone="blue">Cada nudo suma 1.</Note>],
          draw: () => (
            <Svg label="Árbol de dos niveles">
              <g pointerEvents="none" stroke={C.muted} strokeWidth={2}>
                <line x1={80} y1={160} x2={220} y2={90} />
                <line x1={80} y1={160} x2={220} y2={230} />
                <line x1={240} y1={90} x2={380} y2={60} />
                <line x1={240} y1={90} x2={380} y2={120} />
                <line x1={240} y1={230} x2={380} y2={200} />
                <line x1={240} y1={230} x2={380} y2={260} />
              </g>
              <T x={230} y={95} size={13} bold>
                chica
              </T>
              <T x={230} y={235} size={13} bold>
                chico
              </T>
              <T x={410} y={65} size={12}>
                gafas
              </T>
              <T x={410} y={205} size={12}>
                gafas
              </T>
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · tabla",
          title: "La tabla de contingencia",
          say: "Una tabla 2 × 2 recoge los casos de A, Aᶜ, B, Bᶜ y sus intersecciones. De ella se leen las probabilidades marginales, de intersección y condicionadas.",
          doubt: ["¿P(gafas | chico)?", "Se mira solo la fila de los chicos: 30/90 = 1/3."],
          text: [<p key="0">200 alumnos.</p>, <p key="1">P(chica) = 110/200 = 0,55.</p>, <p key="2">P(gafas | chico) = 30/90 = 1/3.</p>],
          draw: () => (
            <Svg label="Tabla de 200 alumnos">
              <Table rows={["Chica", "Chico", "Total"]} cols={["Gafas", "Sin gafas", "Total"]} cells={[[40, 70, 110], [30, 60, 90], [70, 130, 200]]} hi={[1, 0]} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · independencia",
          title: "¿Son independientes?",
          say: "En la tabla se comprueba si P(chica ∩ gafas) = P(chica) · P(gafas).",
          doubt: ["¿En esta tabla?", "0,2 frente a 0,55 · 0,35 = 0,1925: dependientes."],
          text: [<p key="0">P(chica ∩ gafas) = 0,2.</p>, <p key="1">P(chica) · P(gafas) = 0,1925.</p>, <Note key="2" tone="red">Dependientes.</Note>],
          draw: () => (
            <Svg label="Intersección en la tabla">
              <Table rows={["Chica", "Chico", "Total"]} cols={["Gafas", "Sin gafas", "Total"]} cells={[[40, 70, 110], [30, 60, 90], [70, 130, 200]]} hi={[0, 0]} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "hacerlos independientes",
        say: "Otra clase de 200: 100 chicas y 100 chicos, y 30 chicos con gafas. Ajusta cuántas chicas llevan gafas para que «ser chica» y «llevar gafas» sean independientes.",
        hint: "Independientes: P(chica ∩ gafas) = P(chica) · P(gafas).",
        lead: (
          <>
            100 chicas, 100 chicos, 30 chicos con gafas. Ajusta las <strong>chicas con gafas</strong> para que sean sucesos <strong>independientes</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: independencia en una tabla" group>
            <Table rows={["Chica", "Chico", "Total"]} cols={["Gafas", "Sin gafas", "Total"]} cells={table115(s.x * 10)} hi={[0, 0]} />
            <Slider x0={190} w={220} y={285} min={0} max={10} value={s.x} label="Chicas con gafas" color={ink} text={`${es(s.x * 10)} con gafas`} onChange={(x) => set((q) => ({ ...q, x }))} />
          </Svg>
        ),
      }}
    />
  );
}

