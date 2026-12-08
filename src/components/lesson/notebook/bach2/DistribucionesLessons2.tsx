"use client";

import { Formula, Note } from "../primitives";
import { C } from "../kit";
import { FnLesson } from "../bach1/FuncionesLessons";
import { RED, Svg, T, clamp } from "../bach1/ProbabilidadLessons";
import { Normal } from "../bach1/DistribucionesLessons2";
import { LEVEL, Slider } from "./MatricesLessons";
import { LEVELS, checkCorreccion, checkIntervaloMedia, checkNoventaCinco, checkTamano, checkTipificar, checkUmbral, dec, errP, es, pmf, x131 } from "./dist2b";

const isBool = (v: unknown) => v === true;
const r2 = (v: number) => Math.round(v * 100) / 100;

/* ── n2b-130 · La distribución normal ── */
type SLH = { lo: number; hi: number; checked: boolean };
export function Ds130Normal() {
  return (
    <FnLesson<SLH>
      id="n2b-130"
      level={LEVEL}
      title="La distribución normal"
      initial={{ lo: 10, hi: 2, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SLH>;
        return { lo: clamp(r.lo, 10, 0, 12), hi: clamp(r.hi, 2, 0, 12), checked: isBool(r.checked) };
      }}
      check={(s) => checkNoventaCinco(40 + 5 * s.lo, 100 + 5 * s.hi)}
      theory={[
        {
          eyebrow: "Explicar · campana",
          title: "La campana de Gauss",
          say: "La normal N(μ, σ) tiene forma de campana simétrica alrededor de μ. σ dice lo ancha que es: más σ, más aplastada.",
          doubt: ["¿Dónde está el máximo?", "En x = μ, que es a la vez media, mediana y moda."],
          text: [<p key="0">Simétrica respecto de μ.</p>, <p key="1">Puntos de inflexión en μ ± σ.</p>, <Note key="2" tone="blue">Área total 1.</Note>],
          draw: () => (
            <Svg label="N(100, 15)">
              <Normal mu={100} s={15} xmin={40} xmax={160} k={7000} ticks={[55, 70, 85, 100, 115, 130, 145]} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · regla",
          title: "Regla 68-95-99,7",
          say: "En cualquier normal, entre μ ± σ queda el 68,27 %; entre μ ± 2σ, el 95,45 %; entre μ ± 3σ, el 99,73 %.",
          doubt: ["¿N(100, 15) entre 85 y 115?", "Es μ ± σ: un 68,3 %."],
          text: [<p key="0">μ ± σ: 68,27 %.</p>, <p key="1">μ ± 2σ: 95,45 %.</p>, <p key="2">μ ± 3σ: 99,73 %.</p>],
          draw: (beat) => (
            <Svg label="Regla 68-95-99,7">
              <Normal mu={100} s={15} xmin={40} xmax={160} k={7000} lo={100 - 15 * (beat + 1)} hi={100 + 15 * (beat + 1)} ticks={[55, 70, 85, 100, 115, 130, 145]} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · simetría",
          title: "Usar la simetría",
          say: "Por simetría, P(X < μ − a) = P(X > μ + a), y cada mitad de la campana vale 0,5.",
          doubt: ["¿P(X > 130)?", "(1 − 0,9545)/2 ≈ 0,0228."],
          text: [<Formula key="0" tex="P(X < \mu) = 0{,}5" />, <p key="1">Colas iguales.</p>, <p key="2">P(X &gt; 130) ≈ 0,0228.</p>],
          draw: () => (
            <Svg label="Dos colas iguales">
              <Normal mu={100} s={15} xmin={40} xmax={160} k={7000} lo={130} hi={160} ticks={[70, 100, 130]} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el 95 % central",
        say: "Las puntuaciones siguen N(100, 15). Mueve los dos extremos hasta encerrar el 95 % central de la campana.",
        hint: "Regla 68-95-99,7.",
        lead: (
          <>
            X ~ N(100, 15). Mueve los extremos hasta encerrar el <strong>95 % central</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const lo = 40 + 5 * s.lo;
          const hi = 100 + 5 * s.hi;
          return (
            <Svg label="Reto: la normal" group>
              <Normal mu={100} s={15} xmin={40} xmax={160} k={7000} lo={lo} hi={hi} color={ink} ticks={[40, 55, 70, 85, 100, 115, 130, 145, 160]} />
              <Slider x0={110} w={110} y={30} min={0} max={12} value={s.lo} label="Extremo izquierdo" color={ink} text={`desde ${es(lo)}`} onChange={(v) => set((q) => ({ ...q, lo: v }))} />
              <Slider x0={340} w={110} y={30} min={0} max={12} value={s.hi} label="Extremo derecho" color={ink} text={`hasta ${es(hi)}`} onChange={(v) => set((q) => ({ ...q, hi: v }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-131 · Tipificación ── */
type SI = { i: number; checked: boolean };
export function Ds131Tipificacion() {
  return (
    <FnLesson<SI>
      id="n2b-131"
      level={LEVEL}
      title="Tipificación y tabla de la N(0, 1)"
      initial={{ i: 6, checked: false }}
      validate={(raw) => ({ i: clamp((raw as Partial<SI>)?.i, 6, 0, 12), checked: isBool((raw as Partial<SI>)?.checked) })}
      check={(s) => checkTipificar(s.i)}
      theory={[
        {
          eyebrow: "Explicar · tipificar",
          title: "Reducir toda normal a una",
          say: "Si X ~ N(μ, σ), la variable Z = (X − μ)/σ sigue N(0, 1). Así basta una sola tabla.",
          doubt: ["¿Qué mide z?", "Cuántas desviaciones típicas está x por encima o por debajo de μ."],
          text: [<Formula key="0" tex="Z = \dfrac{X - \mu}{\sigma}" />, <p key="1">N(5,7; 1,1), x = 7,9:</p>, <p key="2">z = 2,2/1,1 = 2.</p>],
          draw: () => (
            <Svg label="N(0, 1)">
              <Normal mu={0} s={1} xmin={-4} xmax={4} k={500} ticks={[-3, -2, -1, 0, 1, 2, 3]} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · tabla",
          title: "Leer la tabla",
          say: "La tabla da P(Z ≤ z) para z ≥ 0: el área a la izquierda. Los demás casos salen por complementario y simetría.",
          doubt: ["¿P(Z > 1,25)?", "1 − 0,8944 = 0,1056."],
          text: [<p key="0">P(Z ≤ 1,25) = 0,8944.</p>, <p key="1">P(Z &gt; 1,25) = 0,1056.</p>, <Note key="2" tone="blue">Área a la izquierda.</Note>],
          draw: () => (
            <Svg label="Área hasta 1,25">
              <Normal mu={0} s={1} xmin={-4} xmax={4} k={500} lo={-4} hi={1.25} ticks={[-2, 0, 1.25, 2]} fmt={(v) => es(v)} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · negativos",
          title: "Valores negativos",
          say: "P(Z ≤ −a) = P(Z ≥ a) = 1 − P(Z ≤ a). Por simetría no hacen falta valores negativos en la tabla.",
          doubt: ["¿P(Z ≤ −1)?", "1 − 0,8413 = 0,1587."],
          text: [<Formula key="0" tex="P(Z \le -a) = 1 - P(Z \le a)" />, <p key="1">P(Z ≤ −1) = 0,1587.</p>, <Note key="2" tone="green">Simetría.</Note>],
          draw: () => (
            <Svg label="Cola izquierda">
              <Normal mu={0} s={1} xmin={-4} xmax={4} k={500} lo={-4} hi={-1} ticks={[-1, 0, 1]} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "una cola de 0,0228",
        say: "X ~ N(5,7; 1,1). Mueve x hasta que la cola de la derecha, P(X > x), valga 0,0228. Dato: P(Z ≤ 2) = 0,9772.",
        hint: "P(Z > 2) = 0,0228. Despeja x de z = (x − 5,7)/1,1.",
        lead: (
          <>
            X ~ N(5,7; 1,1). Mueve <strong>x</strong> hasta que <strong>P(X &gt; x) = 0,0228</strong>. Dato: P(Z ≤ 2) = 0,9772.
          </>
        ),
        draw: (s, set, ink) => {
          const x = x131(s.i);
          return (
            <Svg label="Reto: tipificación" group>
              <Normal mu={5.7} s={1.1} xmin={2} xmax={9.4} k={500} lo={x} hi={9.4} color={ink} ticks={[3.5, 4.6, 5.7, 6.8, 7.9, 9]} fmt={(v) => es(v)} />
              <Slider x0={290} w={150} y={30} min={0} max={12} value={s.i} label="Valor x" color={ink} text={`x = ${dec(x)}`} onChange={(i) => set((q) => ({ ...q, i }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-132 · Problemas con la normal ── */
export function Ds132Problemas() {
  return (
    <FnLesson<SI>
      id="n2b-132"
      level={LEVEL}
      title="Problemas con la normal"
      initial={{ i: 2, checked: false }}
      validate={(raw) => ({ i: clamp((raw as Partial<SI>)?.i, 2, 0, 15), checked: isBool((raw as Partial<SI>)?.checked) })}
      check={(s) => checkUmbral(160 + 2 * s.i)}
      theory={[
        {
          eyebrow: "Explicar · método",
          title: "Método",
          say: "1) Identificar μ y σ. 2) Dibujar la campana y sombrear lo que se pide. 3) Tipificar. 4) Leer la tabla y ajustar con complementario o simetría.",
          doubt: ["¿Por qué dibujar?", "Para no equivocarse de cola."],
          text: [<p key="0">Dibujar y sombrear.</p>, <p key="1">Tipificar.</p>, <p key="2">Tabla + simetría.</p>],
          draw: () => (
            <Svg label="N(170, 8)">
              <Normal mu={170} s={8} xmin={140} xmax={200} k={3700} ticks={[154, 162, 170, 178, 186]} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · intervalo",
          title: "Un intervalo",
          say: "P(162 < X < 178) con N(170, 8): z = ±1, así que 2 · 0,8413 − 1 = 0,6826.",
          doubt: ["¿Por qué 2 · Φ(1) − 1?", "Es Φ(1) − Φ(−1) = Φ(1) − (1 − Φ(1))."],
          text: [<p key="0">z = ±1.</p>, <Formula key="1" tex="P = 2\,\Phi(1) - 1" />, <p key="2">= 0,6826.</p>],
          draw: () => (
            <Svg label="Entre 162 y 178">
              <Normal mu={170} s={8} xmin={140} xmax={200} k={3700} lo={162} hi={178} ticks={[162, 170, 178]} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · al revés",
          title: "Buscar z en la tabla",
          say: "A veces se da la probabilidad y se busca el valor: se lee la tabla al revés. P(Z ≤ z) = 0,975 da z = 1,96.",
          doubt: ["¿Y x?", "x = μ + zσ."],
          text: [<p key="0">P(Z ≤ z) = 0,975.</p>, <p key="1">z = 1,96.</p>, <Formula key="2" tex="x = \mu + z\,\sigma" />],
          draw: () => (
            <Svg label="Cola del 2,5 %">
              <Normal mu={0} s={1} xmin={-4} xmax={4} k={500} lo={1.96} hi={4} ticks={[-1.96, 0, 1.96]} fmt={(v) => es(v)} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "106 de cada 1000",
        say: "Las estaturas siguen N(170, 8) cm. Mueve el umbral hasta que, de 1000 personas, unas 106 lo superen. Dato: P(Z ≤ 1,25) = 0,8944.",
        hint: "1000 · (1 − 0,8944) ≈ 106.",
        lead: (
          <>
            N(170, 8). Mueve el <strong>umbral</strong> hasta que unas <strong>106 de 1000</strong> personas lo superen.
          </>
        ),
        draw: (s, set, ink) => {
          const x = 160 + 2 * s.i;
          return (
            <Svg label="Reto: problema con la normal" group>
              <Normal mu={170} s={8} xmin={140} xmax={200} k={3700} lo={x} hi={200} color={ink} ticks={[150, 160, 170, 180, 190]} />
              <Slider x0={290} w={150} y={30} min={0} max={15} value={s.i} label="Umbral" color={ink} text={`${es(x)} cm`} onChange={(i) => set((q) => ({ ...q, i }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-133 · Binomial a normal ── */
function BinomNormal({ c, ink }: { c?: number; ink: string }) {
  const x = (v: number) => r2(50 + (v - 35) * 13.3);
  const y = (d: number) => r2(250 - d * 2200);
  return (
    <g pointerEvents="none">
      {Array.from({ length: 31 }, (_, j) => {
        const k = 35 + j;
        const p = pmf(100, 0.5, k);
        const on = c !== undefined && k >= c;
        return <rect key={k} x={x(k - 0.5)} y={y(p)} width={r2(13.3)} height={r2(p * 2200)} fill={on ? `${ink}55` : "#fff"} stroke={on ? ink : C.muted} strokeWidth={1} />;
      })}
      <Normal mu={50} s={5} xmin={35} xmax={65} k={2200} color={C.secant} ticks={[35, 40, 45, 50, 55, 60, 65]} />
      {c !== undefined && <line x1={x(c)} x2={x(c)} y1={40} y2={256} stroke={RED} strokeWidth={2.4} />}
    </g>
  );
}
export function Ds133Aproximacion() {
  return (
    <FnLesson<SI>
      id="n2b-133"
      level={LEVEL}
      title="Aproximación de la binomial a la normal"
      initial={{ i: 2, checked: false }}
      validate={(raw) => ({ i: clamp((raw as Partial<SI>)?.i, 2, 0, 12), checked: isBool((raw as Partial<SI>)?.checked) })}
      check={(s) => checkCorreccion(s.i)}
      theory={[
        {
          eyebrow: "Explicar · n grande",
          title: "Cuando n es grande",
          say: "Si np ≥ 5 y n(1 − p) ≥ 5, B(n, p) se parece mucho a N(np, √(np(1 − p))).",
          doubt: ["¿B(100; 0,5)?", "μ = 50 y σ = √25 = 5."],
          text: [<Formula key="0" tex="B(n, p) \approx N\big(np,\ \sqrt{np(1 - p)}\big)" />, <p key="1">B(100; 0,5) ≈ N(50, 5).</p>, <Note key="2" tone="blue">np ≥ 5 y n(1 − p) ≥ 5.</Note>],
          draw: () => (
            <Svg label="B(100; 0,5) y N(50, 5)">
              <BinomNormal ink={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · corrección",
          title: "Corrección de continuidad",
          say: "Cada barra k ocupa en la normal el intervalo [k − 0,5; k + 0,5]. Por eso P(X ≥ 60) se aproxima por P(Y ≥ 59,5).",
          doubt: ["¿Y P(X ≤ 60)?", "P(Y ≤ 60,5)."],
          text: [<p key="0">P(X ≥ 60) ≈ P(Y ≥ 59,5).</p>, <p key="1">P(X ≤ 60) ≈ P(Y ≤ 60,5).</p>, <p key="2">P(X = 60) ≈ P(59,5 ≤ Y ≤ 60,5).</p>],
          draw: () => (
            <Svg label="Barras desde 60">
              <BinomNormal c={59.5} ink={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · calcular",
          title: "Tipificar con corrección",
          say: "z = (59,5 − 50)/5 = 1,9, y P(Z ≥ 1,9) = 1 − 0,9713 = 0,0287.",
          doubt: ["¿Sin corrección?", "z = 2: saldría 0,0228, menos preciso."],
          text: [<p key="0">z = 9,5/5 = 1,9.</p>, <p key="1">P(Z ≥ 1,9) = 0,0287.</p>, <Note key="2" tone="green">Más preciso.</Note>],
          draw: () => (
            <Svg label="Cola desde 59,5">
              <Normal mu={50} s={5} xmin={35} xmax={65} k={2200} lo={59.5} hi={65} ticks={[50, 59.5]} fmt={(v) => es(v)} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "dónde cortar",
        say: "X ~ B(100; 0,5) se aproxima por N(50, 5). Mueve la línea de corte para calcular P(X ≥ 60) con corrección de continuidad: tienen que entrar enteras las barras del 60 en adelante.",
        hint: "La barra del 60 empieza en 59,5.",
        lead: (
          <>
            B(100; 0,5) ≈ N(50, 5). Coloca el <strong>corte</strong> para P(X ≥ 60) con corrección de continuidad.
          </>
        ),
        draw: (s, set, ink) => {
          const c = 55 + 0.5 * s.i;
          return (
            <Svg label="Reto: corrección de continuidad" group>
              <BinomNormal c={c} ink={ink} />
              <Slider x0={300} w={150} y={30} min={0} max={12} value={s.i} label="Línea de corte" color={ink} text={`corte en ${dec(c)}`} onChange={(i) => set((q) => ({ ...q, i }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-134 · Intervalo de confianza para una proporción ── */
function PropInterval({ n, ink }: { n: number; ink: string }) {
  const x = (p: number) => r2(60 + (p - 0.35) * 1200);
  const e = errP(n);
  return (
    <g pointerEvents="none">
      <line x1={x(0.35)} x2={x(0.65)} y1={200} y2={200} stroke={C.muted} />
      {[0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65].map((p) => (
        <T key={p} x={x(p)} y={222} size={11} color={C.muted}>
          {dec(p)}
        </T>
      ))}
      <rect x={x(0.45)} y={110} width={x(0.55) - x(0.45)} height={70} fill="none" stroke={C.muted} strokeDasharray="5 4" />
      <line x1={x(0.5 - e)} x2={x(0.5 + e)} y1={145} y2={145} stroke={ink} strokeWidth={6} strokeLinecap="round" />
      <circle cx={x(0.5)} cy={145} r={6} fill={RED} />
      <T x={x(0.5)} y={100} size={12} color={C.muted}>
        margen permitido: ± 0,05
      </T>
    </g>
  );
}
export function Ds134Proporcion() {
  return (
    <FnLesson<SI>
      id="n2b-134"
      level={LEVEL}
      title="Intervalos de confianza para una proporción"
      initial={{ i: 2, checked: false }}
      validate={(raw) => ({ i: clamp((raw as Partial<SI>)?.i, 2, 0, 18), checked: isBool((raw as Partial<SI>)?.checked) })}
      check={(s) => checkTamano(100 + 50 * s.i)}
      theory={[
        {
          eyebrow: "Explicar · intervalo",
          title: "De una muestra a la población",
          say: "Con una muestra de tamaño n y proporción p̂, la proporción de la población está, con una confianza dada, en p̂ ± E.",
          doubt: ["¿Qué es z?", "El valor crítico del nivel de confianza: 1,96 para el 95 %."],
          text: [<Formula key="0" tex="E = z\sqrt{\dfrac{\hat p(1 - \hat p)}{n}}" />, <Formula key="1" tex="(\hat p - E,\ \hat p + E)" />, <Note key="2" tone="blue">95 %: z = 1,96.</Note>],
          draw: () => (
            <Svg label="Intervalo con n = 400">
              <PropInterval n={400} ink={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · ejemplo",
          title: "Un ejemplo",
          say: "p̂ = 0,35 y n = 2000 al 95 %: E = 1,96 · √(0,35 · 0,65/2000) ≈ 0,021. Intervalo ≈ (0,329; 0,371).",
          doubt: ["¿Y al 99 %?", "z = 2,575: el intervalo se ensancha."],
          text: [<p key="0">E ≈ 0,021.</p>, <p key="1">(0,329; 0,371).</p>, <Note key="2" tone="red">Más confianza, más ancho.</Note>],
          draw: () => (
            <Svg label="Intervalo con n = 2000">
              <PropInterval n={2000} ink={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · tamaño",
          title: "El tamaño de la muestra",
          say: "Si se quiere un error menor que E, se despeja n. Sin información previa se toma p̂ = 0,5, el caso más desfavorable.",
          doubt: ["¿Por qué 0,5?", "p̂(1 − p̂) es máximo en 0,5: da el n más grande, el seguro."],
          text: [<Formula key="0" tex="n \ge \left(\dfrac{z}{E}\right)^2 \hat p(1 - \hat p)" />, <p key="1">p̂ = 0,5 si no se sabe.</p>, <Note key="2" tone="green">Cuatro veces n, mitad de error.</Note>],
          draw: () => (
            <Svg label="Intervalo con n = 100">
              <PropInterval n={100} ink={C.secant} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el tamaño de la encuesta",
        say: "Encuesta al 95 % sin información previa (p̂ = 0,5). Ajusta el tamaño n, de 50 en 50, hasta el menor que deje el intervalo dentro del margen ± 0,05.",
        hint: "n ≥ (1,96/0,05)² · 0,25.",
        lead: (
          <>
            95 %, p̂ = 0,5. Busca el <strong>menor n</strong> (de 50 en 50) con error <strong>≤ 0,05</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const n = 100 + 50 * s.i;
          return (
            <Svg label="Reto: intervalo para una proporción" group>
              <PropInterval n={n} ink={ink} />
              <Slider x0={180} w={240} y={270} min={0} max={18} value={s.i} label="Tamaño de la muestra n" color={ink} text={`n = ${es(n)}`} onChange={(i) => set((q) => ({ ...q, i }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-135 · Intervalo de confianza para la media ── */
type SLN = { l: number; n: number; checked: boolean };
function MeanInterval({ e, ink }: { e: number; ink: string }) {
  const x = (v: number) => r2(240 + (v - 100) * 20);
  return (
    <g pointerEvents="none">
      <line x1={x(90)} x2={x(110)} y1={200} y2={200} stroke={C.muted} />
      {[90, 94, 97, 100, 103, 106, 110].map((v) => (
        <T key={v} x={x(v)} y={222} size={11} color={C.muted}>
          {es(v)}
        </T>
      ))}
      <rect x={x(97.06)} y={110} width={x(102.94) - x(97.06)} height={70} fill="none" stroke={C.muted} strokeDasharray="5 4" />
      <line x1={x(Math.max(90, 100 - e))} x2={x(Math.min(110, 100 + e))} y1={145} y2={145} stroke={ink} strokeWidth={6} strokeLinecap="round" />
      <circle cx={x(100)} cy={145} r={6} fill={RED} />
      <T x={x(100)} y={100} size={12} color={C.muted}>
        objetivo: (97,06; 102,94)
      </T>
    </g>
  );
}
export function Ds135Media() {
  return (
    <FnLesson<SLN>
      id="n2b-135"
      level={LEVEL}
      title="Intervalo de confianza para la media"
      initial={{ l: 0, n: 7, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SLN>;
        return { l: clamp(r.l, 0, 0, 3), n: clamp(r.n, 7, 0, 15), checked: isBool(r.checked) };
      }}
      check={(s) => checkIntervaloMedia(s.l, 25 * (s.n + 1))}
      theory={[
        {
          eyebrow: "Explicar · intervalo",
          title: "Estimar una media",
          say: "Con una muestra de tamaño n y media x̄, de una población con desviación σ, la media μ está con la confianza dada en x̄ ± E.",
          doubt: ["¿Por qué √n?", "La media muestral varía menos que cada dato: su desviación es σ/√n."],
          text: [<Formula key="0" tex="E = z\,\dfrac{\sigma}{\sqrt n}" />, <Formula key="1" tex="(\bar x - E,\ \bar x + E)" />, <Note key="2" tone="blue">σ/√n.</Note>],
          draw: () => (
            <Svg label="Intervalo al 95 % con n = 100">
              <MeanInterval e={2.94} ink={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · ejemplo",
          title: "Un ejemplo",
          say: "x̄ = 100, σ = 15, n = 100 al 95 %: E = 1,96 · 15/10 = 2,94. Intervalo (97,06; 102,94).",
          doubt: ["¿Al 99 %?", "E = 2,575 · 1,5 ≈ 3,86."],
          text: [<p key="0">E = 2,94.</p>, <p key="1">(97,06; 102,94).</p>, <p key="2">99 %: E ≈ 3,86.</p>],
          draw: () => (
            <Svg label="Intervalo al 99 %">
              <MeanInterval e={3.8625} ink={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · equilibrio",
          title: "Confianza, precisión y tamaño",
          say: "Más confianza ensancha el intervalo; más muestra lo estrecha. Para reducir el error a la mitad hace falta cuatro veces n.",
          doubt: ["¿Se puede tener 100 % de confianza?", "Solo con un intervalo infinito: no sirve de nada."],
          text: [<p key="0">↑ confianza: ↑ E.</p>, <p key="1">↑ n: ↓ E.</p>, <Note key="2" tone="green">E ∝ 1/√n.</Note>],
          draw: () => (
            <Svg label="Intervalo con n = 400">
              <MeanInterval e={1.47} ink={C.secant} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el intervalo del estudio",
        say: "x̄ = 100 y σ = 15. Un estudio publicó el intervalo (97,06; 102,94). Ajusta el nivel de confianza y el tamaño de la muestra hasta reproducirlo.",
        hint: "E = 2,94 = z · 15/√n.",
        lead: (
          <>
            x̄ = 100, σ = 15. Ajusta <strong>confianza</strong> y <strong>n</strong> hasta obtener (97,06; 102,94).
          </>
        ),
        draw: (s, set, ink) => {
          const n = 25 * (s.n + 1);
          const e = (LEVELS[s.l]!.z * 15) / Math.sqrt(n);
          return (
            <Svg label="Reto: intervalo para la media" group>
              <MeanInterval e={e} ink={ink} />
              <Slider x0={110} w={110} y={270} min={0} max={3} value={s.l} label="Nivel de confianza" color={ink} text={LEVELS[s.l]!.name} onChange={(l) => set((q) => ({ ...q, l }))} />
              <Slider x0={320} w={130} y={270} min={0} max={15} value={s.n} label="Tamaño de la muestra n" color={ink} text={`n = ${es(n)}`} onChange={(v) => set((q) => ({ ...q, n: v }))} />
            </Svg>
          );
        },
      }}
    />
  );
}
