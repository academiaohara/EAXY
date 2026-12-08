"use client";

import { Formula, Note, type Plot } from "../primitives";
import { C } from "../kit";
import { FnLesson, Graph } from "../bach1/FuncionesLessons";
import { BLUE, RED, Svg, T, clamp } from "../bach1/ProbabilidadLessons";
import { DragBars } from "../bach1/DistribucionesLessons";
import { BarChart } from "../bach1/EstadisticaLessons";
import { LEVEL, Slider } from "./MatricesLessons";
import { D124, checkCaras, checkChebychev, checkDensidadCola, checkForma, checkJusto, checkParametros, dec, es, pmf } from "./dist2b";

const isBool = (v: unknown) => v === true;
const r2 = (v: number) => Math.round(v * 100) / 100;

/** Barras de una binomial B(n, p) en un marco 480 × 320. */
function BinomBars({ n, p, color, ghost, kMax = n, top = 0.5 }: { n: number; p: number; color: string; ghost?: number[]; kMax?: number; top?: number }) {
  const ks = Array.from({ length: kMax + 1 }, (_, k) => k);
  const gap = 400 / (kMax + 1);
  const w = Math.min(40, gap * 0.7);
  const u = 210 / top;
  return (
    <g pointerEvents="none">
      <line x1={36} y1={260} x2={460} y2={260} stroke={C.muted} strokeWidth={1.4} />
      {ghost?.map((v, k) => (
        <rect key={`g${k}`} x={r2(50 + k * gap - 3)} y={r2(260 - v * u)} width={r2(w + 6)} height={r2(v * u)} fill="none" stroke={C.muted} strokeDasharray="4 3" />
      ))}
      {ks.map((k) => {
        const v = k <= n ? pmf(n, p, k) : 0;
        return (
          <g key={k}>
            <rect x={r2(50 + k * gap)} y={r2(260 - v * u)} width={r2(w)} height={r2(v * u)} fill={`${color}55`} stroke={color} strokeWidth={1.4} />
            {(kMax <= 12 || k % 5 === 0) && (
              <T x={r2(50 + k * gap + w / 2)} y={278} size={11} color={C.muted}>
                {k}
              </T>
            )}
          </g>
        );
      })}
    </g>
  );
}

/* ── n2b-124 · Variable aleatoria discreta ── */
type SV = { v: number[]; checked: boolean };
export function Ds124Discreta() {
  const init = [2, 2, 2, 2];
  return (
    <FnLesson<SV>
      id="n2b-124"
      level={LEVEL}
      title="Variable aleatoria y distribución de probabilidad"
      initial={{ v: init, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SV>;
        const a = Array.isArray(r.v) ? r.v : [];
        return { v: init.map((d, i) => clamp(a[i], d, 0, 8)), checked: isBool(r.checked) };
      }}
      check={(s) => checkCaras(s.v)}
      theory={[
        {
          eyebrow: "Explicar · variable",
          title: "De los resultados a los números",
          say: "Una variable aleatoria asigna un número a cada resultado del experimento. Es discreta si toma valores aislados.",
          doubt: ["¿Ejemplo?", "X = número de caras al lanzar 3 monedas: toma 0, 1, 2 o 3."],
          text: [<p key="0">CCX → X = 2.</p>, <p key="1">XXX → X = 0.</p>, <Note key="2" tone="blue">Un número por resultado.</Note>],
          draw: () => (
            <Svg label="Distribución de las caras">
              <BarChart labels={["0", "1", "2", "3"]} values={D124} u={25} x0={110} w={50} gap={80} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · distribución",
          title: "Distribución de probabilidad",
          say: "La distribución da P(X = xᵢ) para cada valor. Las probabilidades son ≥ 0 y suman 1.",
          doubt: ["¿P(X ≥ 2)?", "3/8 + 1/8 = 1/2."],
          text: [<Formula key="0" tex="\sum p_i = 1" />, <p key="1">P(X ≥ 2) = 4/8 = 0,5.</p>, <p key="2">P(X = 0) = 1/8 = 0,125.</p>],
          draw: () => (
            <Svg label="Barras de X ≥ 2">
              <BarChart labels={["0", "1", "2", "3"]} values={D124} u={25} x0={110} w={50} gap={80} lit={[2, 3]} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · completar",
          title: "Completar una distribución",
          say: "Si falta una probabilidad, se obtiene restando de 1 las demás.",
          doubt: ["¿0,2; 0,5; p?", "p = 1 − 0,7 = 0,3."],
          text: [<p key="0">0,2 + 0,5 + p = 1.</p>, <p key="1">p = 0,3.</p>, <Note key="2" tone="green">Suman 1.</Note>],
          draw: () => (
            <Svg label="Distribución con tres valores">
              <BarChart labels={["1", "2", "3"]} values={[2, 5, 3]} u={20} x0={140} w={50} gap={80} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "las caras de tres monedas",
        say: "X = número de caras al lanzar 3 monedas. Sube o baja cada barra (en octavos) hasta construir su distribución.",
        hint: "De las 8 secuencias, ¿cuántas tienen 0, 1, 2 y 3 caras?",
        lead: (
          <>
            X = caras en 3 monedas. Ajusta las barras, en <strong>octavos</strong>, hasta tener la <strong>distribución</strong> de X.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: distribución de probabilidad" group>
            <DragBars labels={["0", "1", "2", "3"]} values={s.v} u={25} x0={110} w={50} gap={80} max={8} color={ink} name={(i) => `Barra de X = ${i}`} onChange={(i, val) => set((q) => ({ ...q, v: q.v.map((o, j) => (j === i ? val : o)) }))}>
              <T x={420} y={40} size={13} bold color={ink}>{`suma: ${es(s.v.reduce((a, b) => a + b, 0))}/8`}</T>
            </DragBars>
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-125 · Media, varianza y desviación ── */
type SI = { i: number; checked: boolean };
export function Ds125Media() {
  return (
    <FnLesson<SI>
      id="n2b-125"
      level={LEVEL}
      title="Media, varianza y desviación típica"
      initial={{ i: 2, checked: false }}
      validate={(raw) => ({ i: clamp((raw as Partial<SI>)?.i, 2, 0, 12), checked: isBool((raw as Partial<SI>)?.checked) })}
      check={(s) => checkJusto(s.i)}
      theory={[
        {
          eyebrow: "Explicar · media",
          title: "La media o esperanza",
          say: "La media μ = Σ xᵢ pᵢ es el valor medio a la larga: el punto de equilibrio de las barras.",
          doubt: ["¿Con 3 monedas?", "μ = 0 · 1/8 + 1 · 3/8 + 2 · 3/8 + 3 · 1/8 = 1,5."],
          text: [<Formula key="0" tex="\mu = \sum x_i\,p_i" />, <p key="1">3 monedas: μ = 1,5.</p>, <Note key="2" tone="blue">Punto de equilibrio.</Note>],
          draw: () => (
            <Svg label="Media de las caras">
              <BarChart labels={["0", "1", "2", "3"]} values={D124} u={25} x0={110} w={50} gap={80} />
              <path d="M 255 270 l -10 16 h 20 z" fill={RED} pointerEvents="none" />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · varianza",
          title: "Varianza y desviación",
          say: "La varianza mide la dispersión: σ² = Σ xᵢ² pᵢ − μ². La desviación típica es σ = √σ².",
          doubt: ["¿2 monedas?", "σ² = 0,5 + 1 − 1 = 0,5."],
          text: [<Formula key="0" tex="\sigma^2 = \sum x_i^2\,p_i - \mu^2" />, <p key="1">2 monedas: σ² = 0,5.</p>, <p key="2">σ = √0,5 ≈ 0,71.</p>],
          draw: () => (
            <Svg label="Dos monedas">
              <BarChart labels={["0", "1", "2"]} values={[1, 2, 1]} u={50} x0={140} w={50} gap={80} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · juego justo",
          title: "Juegos justos",
          say: "Un juego es justo si la ganancia media del jugador es 0: lo que paga por jugar es igual al premio esperado.",
          doubt: ["¿2 € por cara con 3 monedas?", "Premio medio: 2 · 1,5 = 3 €."],
          text: [<p key="0">Premio medio = precio.</p>, <p key="1">E(ganancia) = 0.</p>, <Note key="2" tone="green">Ni gana la banca ni el jugador.</Note>],
          draw: () => (
            <Svg label="Premios del juego">
              <BarChart labels={["0 €", "2 €", "4 €", "6 €"]} values={D124} u={25} x0={110} w={50} gap={80} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "un juego justo",
        say: "Se lanzan 3 monedas y se cobran 2 € por cada cara. Mueve el precio de jugar hasta que el juego sea justo: el triángulo (ganancia media) tiene que quedar en 0.",
        hint: "Premio medio = 2 · E(caras).",
        lead: (
          <>
            3 monedas, <strong>2 € por cara</strong>. Ajusta el <strong>precio</strong> hasta que la ganancia media sea 0.
          </>
        ),
        draw: (s, set, ink) => {
          const c = s.i / 2;
          const gx = (g: number) => r2(240 + g * 30);
          const mean = 3 - c;
          return (
            <Svg label="Reto: juego justo" group>
              <line x1={40} y1={230} x2={440} y2={230} stroke={C.muted} strokeWidth={1.4} pointerEvents="none" />
              {[-6, -4, -2, 0, 2, 4, 6].map((g) => (
                <T key={g} x={gx(g)} y={250} size={11} color={C.muted}>
                  {es(g)}
                </T>
              ))}
              <line x1={gx(0)} y1={60} x2={gx(0)} y2={232} stroke={C.muted} strokeDasharray="4 4" pointerEvents="none" />
              {D124.map((v, k) => (
                <rect key={k} x={gx(2 * k - c) - 14} y={230 - v * 40} width={28} height={v * 40} fill={`${ink}55`} stroke={ink} pointerEvents="none" />
              ))}
              <path d={`M ${gx(mean)} 236 l -10 16 h 20 z`} fill={RED} pointerEvents="none" />
              <T x={240} y={290} size={12} color={C.muted}>
                ganancia del jugador (€)
              </T>
              <Slider x0={300} w={140} y={40} min={0} max={12} value={s.i} label="Precio de jugar" color={ink} text={`precio ${es(c)} €`} onChange={(i) => set((q) => ({ ...q, i }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-126 · Distribución binomial ── */
type SNP = { n: number; p: number; checked: boolean };
const GHOST126 = Array.from({ length: 7 }, (_, k) => pmf(6, 0.3, k));
export function Ds126Binomial() {
  return (
    <FnLesson<SNP>
      id="n2b-126"
      level={LEVEL}
      title="Distribución binomial"
      initial={{ n: 4, p: 5, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SNP>;
        return { n: clamp(r.n, 4, 2, 9), p: clamp(r.p, 5, 1, 9), checked: isBool(r.checked) };
      }}
      check={(s) => checkForma(s.n, s.p)}
      theory={[
        {
          eyebrow: "Explicar · binomial",
          title: "Éxitos en n pruebas",
          say: "Si se repite n veces una prueba independiente con probabilidad de éxito p, el número de éxitos X sigue una binomial B(n, p).",
          doubt: ["¿Requisitos?", "Dos resultados, n fijo, p constante e independencia."],
          text: [<Formula key="0" tex="P(X = k) = \binom{n}{k}p^k(1 - p)^{n-k}" />, <p key="1">k = 0, 1, …, n.</p>, <Note key="2" tone="blue">Pruebas independientes.</Note>],
          draw: () => (
            <Svg label="B(6; 0,3)">
              <BinomBars n={6} p={0.3} color={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · ejemplo",
          title: "Una probabilidad",
          say: "Si X ~ B(6; 0,3), P(X = 2) = C(6, 2) · 0,3² · 0,7⁴ ≈ 0,3241.",
          doubt: ["¿P(X = 0)?", "0,7⁶ ≈ 0,1176."],
          text: [<p key="0">C(6, 2) = 15.</p>, <p key="1">15 · 0,09 · 0,2401.</p>, <p key="2">≈ 0,3241.</p>],
          draw: () => (
            <Svg label="Barra de X = 2">
              <BinomBars n={6} p={0.3} color={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · forma",
          title: "Cómo cambia la forma",
          say: "Con p = 0,5 la binomial es simétrica; con p pequeño se acumula a la izquierda, con p grande a la derecha.",
          doubt: ["¿Y al crecer n?", "Se ensancha y se parece cada vez más a una campana."],
          text: [<p key="0">p = 0,5: simétrica.</p>, <p key="1">p &lt; 0,5: a la izquierda.</p>, <p key="2">p &gt; 0,5: a la derecha.</p>],
          draw: () => (
            <Svg label="B(6; 0,5)">
              <BinomBars n={6} p={0.5} color={C.secant} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "copiar una binomial",
        say: "Las barras discontinuas son una binomial. Ajusta n y p hasta que tus barras coincidan con ellas.",
        hint: "Cuenta las barras: n + 1. La más alta está cerca de n · p.",
        lead: (
          <>
            Ajusta <strong>n</strong> y <strong>p</strong> hasta que tus barras coincidan con las discontinuas.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: forma de la binomial" group>
            <BinomBars n={s.n} p={s.p / 10} color={ink} ghost={GHOST126} kMax={9} top={0.5} />
            <Slider x0={290} w={150} y={34} min={2} max={9} value={s.n} label="Número de pruebas n" color={ink} text={`n = ${es(s.n)}`} onChange={(n) => set((q) => ({ ...q, n }))} />
            <Slider x0={290} w={150} y={72} min={1} max={9} value={s.p} label="Probabilidad de éxito p" color={ink} text={`p = ${dec(s.p / 10)}`} onChange={(p) => set((q) => ({ ...q, p }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-127 · Parámetros de la binomial ── */
export function Ds127Parametros() {
  return (
    <FnLesson<SNP>
      id="n2b-127"
      level={LEVEL}
      title="Media y desviación típica de la binomial"
      initial={{ n: 20, p: 3, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SNP>;
        return { n: clamp(r.n, 20, 10, 60), p: clamp(r.p, 3, 1, 5), checked: isBool(r.checked) };
      }}
      check={(s) => checkParametros(s.n, s.p)}
      theory={[
        {
          eyebrow: "Explicar · fórmulas",
          title: "Fórmulas directas",
          say: "En una binomial no hace falta sumar: μ = np, σ² = np(1 − p) y σ = √(np(1 − p)).",
          doubt: ["¿B(50; 0,1)?", "μ = 5, σ² = 4,5, σ ≈ 2,12."],
          text: [<Formula key="0" tex="\mu = np" />, <Formula key="1" tex="\sigma^2 = np(1 - p)" />, <p key="2">B(50; 0,1): μ = 5, σ² = 4,5.</p>],
          draw: () => (
            <Svg label="B(50; 0,1)">
              <BinomBars n={50} p={0.1} color={C.secant} kMax={20} top={0.2} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · significado",
          title: "Qué significan",
          say: "μ = np es el número de éxitos que se espera. σ dice cuánto suelen alejarse los resultados de μ.",
          doubt: ["¿Cuándo es máxima la varianza?", "Con p = 0,5: p(1 − p) vale como mucho 1/4."],
          text: [<p key="0">μ: éxitos esperados.</p>, <p key="1">σ: dispersión típica.</p>, <Note key="2" tone="blue">p(1 − p) ≤ 1/4.</Note>],
          draw: () => (
            <Svg label="B(20; 0,5)">
              <BinomBars n={20} p={0.5} color={C.secant} kMax={20} top={0.2} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · al revés",
          title: "De los parámetros a n y p",
          say: "Si se conocen μ y σ², se despeja: 1 − p = σ²/μ, y luego n = μ/p.",
          doubt: ["¿μ = 5, σ² = 4,5?", "1 − p = 0,9, p = 0,1 y n = 50."],
          text: [<Formula key="0" tex="1 - p = \dfrac{\sigma^2}{\mu}" />, <p key="1">p = 0,1.</p>, <p key="2">n = 5/0,1 = 50.</p>],
          draw: () => (
            <Svg label="B(50; 0,1)">
              <BinomBars n={50} p={0.1} color={C.secant} kMax={20} top={0.2} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "media 5 y varianza 4,5",
        say: "Ajusta n y p hasta que la binomial tenga media 5 y varianza 4,5. Se dibujan las barras de 0 a 20.",
        hint: "1 − p = σ²/μ.",
        lead: (
          <>
            Ajusta <strong>n</strong> y <strong>p</strong> para que <strong>μ = 5</strong> y <strong>σ² = 4,5</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const p = s.p / 10;
          const mu = s.n * p;
          const gap = 400 / 21;
          return (
            <Svg label="Reto: parámetros de la binomial" group>
              <BinomBars n={s.n} p={p} color={ink} kMax={20} top={0.35} />
              {mu <= 20 && <path d={`M ${r2(50 + mu * gap + Math.min(40, gap * 0.7) / 2)} 264 l -8 14 h 16 z`} fill={RED} pointerEvents="none" />}
              <Slider x0={290} w={150} y={34} min={10} max={60} value={s.n} label="Número de pruebas n" color={ink} text={`n = ${es(s.n)}`} onChange={(n) => set((q) => ({ ...q, n }))} />
              <Slider x0={290} w={150} y={72} min={1} max={5} value={s.p} label="Probabilidad de éxito p" color={ink} text={`p = ${dec(p)}`} onChange={(v) => set((q) => ({ ...q, p: v }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-128 · Desigualdad de Chebychev ── */
type SK = { k: number; checked: boolean };
const HIST128 = [1, 2, 4, 7, 10, 13, 14, 13, 10, 7, 4, 2, 1];
export function Ds128Chebychev() {
  return (
    <FnLesson<SK>
      id="n2b-128"
      level={LEVEL}
      title="Desigualdad de Chebychev"
      initial={{ k: 1, checked: false }}
      validate={(raw) => ({ k: clamp((raw as Partial<SK>)?.k, 1, 1, 5), checked: isBool((raw as Partial<SK>)?.checked) })}
      check={(s) => checkChebychev(s.k)}
      theory={[
        {
          eyebrow: "Explicar · cota",
          title: "Una cota para cualquier distribución",
          say: "Sea cual sea la distribución, la probabilidad de quedar a menos de k desviaciones de la media es al menos 1 − 1/k².",
          doubt: ["¿Para qué sirve?", "Para acotar probabilidades sin conocer la distribución, solo μ y σ."],
          text: [<Formula key="0" tex="P(|X - \mu| < k\sigma) \ge 1 - \dfrac{1}{k^2}" />, <p key="1">k = 2: al menos 0,75.</p>, <p key="2">k = 3: al menos 8/9 ≈ 0,89.</p>],
          draw: () => <Band k={2} ink={C.secant} />,
        },
        {
          eyebrow: "Explicar · ejemplo",
          title: "Con k = 2",
          say: "Con μ = 50 y σ = 5, P(40 < X < 60) ≥ 1 − 1/4 = 0,75.",
          doubt: ["¿Y si la distribución es normal?", "La probabilidad real es mayor (≈ 0,95): Chebychev es una cota, no el valor."],
          text: [<p key="0">40 = 50 − 2 · 5.</p>, <p key="1">60 = 50 + 2 · 5.</p>, <p key="2">≥ 0,75.</p>],
          draw: () => <Band k={2} ink={C.secant} />,
        },
        {
          eyebrow: "Explicar · fuera",
          title: "Lo que queda fuera",
          say: "Por el contrario, P(|X − μ| ≥ kσ) ≤ 1/k²: lejos de la media hay poca probabilidad.",
          doubt: ["¿k = 1?", "La cota da 0: no informa nada."],
          text: [<Formula key="0" tex="P(|X - \mu| \ge k\sigma) \le \dfrac{1}{k^2}" />, <p key="1">k = 3: como mucho 1/9.</p>, <Note key="2" tone="red">k = 1: inútil.</Note>],
          draw: () => <Band k={3} ink={C.secant} />,
        },
      ]}
      reto={{
        title: "asegurar 8/9",
        say: "μ = 50 y σ = 5, distribución desconocida. Ajusta k (la banda μ ± kσ) hasta la banda más estrecha que, según Chebychev, garantiza al menos 8/9 de probabilidad.",
        hint: "1 − 1/k² ≥ 8/9.",
        lead: (
          <>
            μ = 50, σ = 5. Ajusta <strong>k</strong>: la banda más estrecha que garantice al menos <strong>8/9</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: desigualdad de Chebychev" group>
            <Band k={s.k} ink={ink} />
            <Slider x0={300} w={140} y={34} min={1} max={5} value={s.k} label="Número de desviaciones k" color={ink} text={`k = ${es(s.k)}`} onChange={(k) => set((q) => ({ ...q, k }))} />
          </Svg>
        ),
      }}
    />
  );
}
/** Histograma centrado en 50 con σ = 5 y la banda μ ± kσ. */
function Band({ k, ink }: { k: number; ink: string }) {
  const x = (v: number) => r2(240 + (v - 50) * 6);
  const lo = Math.max(10, 50 - 5 * k);
  const hi = Math.min(90, 50 + 5 * k);
  return (
    <g pointerEvents="none">
      <rect x={x(lo)} y={60} width={x(hi) - x(lo)} height={200} fill={`${ink}1f`} stroke={ink} strokeDasharray="5 4" />
      {HIST128.map((v, i) => (
        <rect key={i} x={x(20 + i * 5) - 14} y={260 - v * 13} width={28} height={v * 13} fill={`${BLUE}44`} stroke={BLUE} />
      ))}
      <line x1={20} y1={260} x2={460} y2={260} stroke={C.muted} />
      {[20, 30, 40, 50, 60, 70, 80].map((v) => (
        <T key={v} x={x(v)} y={278} size={11} color={C.muted}>
          {v}
        </T>
      ))}
      <T x={x(50)} y={300} size={12} bold color={ink}>{`${es(50 - 5 * k)} < X < ${es(50 + 5 * k)}`}</T>
    </g>
  );
}

/* ── n2b-129 · Variables continuas y densidad ── */
type SA = { a: number; checked: boolean };
export function Ds129Densidad() {
  return (
    <FnLesson<SA>
      id="n2b-129"
      level={LEVEL}
      title="Variables continuas y función de densidad"
      initial={{ a: 8, checked: false }}
      validate={(raw) => ({ a: clamp((raw as Partial<SA>)?.a, 8, 1, 10), checked: isBool((raw as Partial<SA>)?.checked) })}
      check={(s) => checkDensidadCola(s.a)}
      theory={[
        {
          eyebrow: "Explicar · área",
          title: "El área es la probabilidad",
          say: "Una variable continua se describe con una función de densidad f ≥ 0 con área total 1. La probabilidad de un intervalo es el área bajo f en él.",
          doubt: ["¿f(x) = x/50 en [0, 10]?", "Es un triángulo de base 10 y altura 0,2: área 1."],
          text: [<Formula key="0" tex="P(a \le X \le b) = \int_a^b f(x)\,dx" />, <p key="1">f ≥ 0.</p>, <p key="2">Área total = 1.</p>],
          draw: () => <DensityPlot a={10} ink={C.secant} />,
        },
        {
          eyebrow: "Explicar · intervalo",
          title: "Un intervalo",
          say: "P(5 ≤ X ≤ 10) es el área del trapecio bajo f entre 5 y 10: 1 − 0,25 = 0,75.",
          doubt: ["¿Por qué 0,25?", "El triángulo hasta 5 tiene área 5 · 0,1 / 2 = 0,25."],
          text: [<p key="0">P(X ≤ 5) = 0,25.</p>, <p key="1">P(5 ≤ X ≤ 10) = 0,75.</p>, <Note key="2" tone="blue">Áreas de figuras.</Note>],
          draw: () => <DensityPlot a={5} ink={C.secant} />,
        },
        {
          eyebrow: "Explicar · un punto",
          title: "Un punto suelto",
          say: "En una variable continua P(X = a) = 0: un punto no tiene área. Por eso da igual < que ≤.",
          doubt: ["¿Entonces nunca sale 5?", "Sale, pero la probabilidad se mide en intervalos."],
          text: [<Formula key="0" tex="P(X = a) = 0" />, <p key="1">P(X ≤ 5) = P(X &lt; 5).</p>, <Note key="2" tone="green">Área nula.</Note>],
          draw: () => <DensityPlot a={5} ink={C.secant} />,
        },
      ]}
      reto={{
        title: "un cuarto del área",
        say: "f(x) = x/50 en [0, 10]. Desliza a hasta que P(X ≤ a) = 0,25.",
        hint: "El área hasta a es un triángulo: a · (a/50) / 2.",
        lead: (
          <>
            f(x) = x/50 en [0, 10]. Mueve <strong>a</strong> hasta que <strong>P(X ≤ a) = 0,25</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <DensityPlot a={s.a} ink={ink}>
            {(plot) => <Slider x0={plot.x(1.8)} w={plot.x(6.2) - plot.x(1.8)} y={plot.y(0.22)} min={1} max={10} value={s.a} label="Límite a" color={ink} text={`a = ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />}
          </DensityPlot>
        ),
      }}
    />
  );
}
function DensityPlot({ a, ink, children }: { a: number; ink: string; children?: (plot: Plot) => React.ReactNode }) {
  return (
    <Graph label="Densidad x/50" x0={-1} x1={11} y0={-0.02} y1={0.26} fns={[{ f: (x) => (x >= 0 && x <= 10 ? x / 50 : NaN), color: C.ink }]}>
      {(plot) => (
        <>
        <polygon points={[`${plot.x(0)},${plot.y(0)}`, `${plot.x(a)},${plot.y(a / 50)}`, `${plot.x(a)},${plot.y(0)}`].join(" ")} fill={`${ink}44`} stroke={ink} pointerEvents="none" />
        {children?.(plot)}
        </>
      )}
    </Graph>
  );
}

