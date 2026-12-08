"use client";

import { Formula, Note } from "../primitives";
import { C } from "../kit";
import { FnLesson } from "../bach1/FuncionesLessons";
import { RED, Svg, T, clamp } from "../bach1/ProbabilidadLessons";
import { LEVEL, Slider } from "./MatricesLessons";
import { D142, N143, Z_LEVELS, checkCaras100, checkContrasteMedia, checkCobertura, checkIntervaloN, checkNivelProporcion, checkTamanoMinimo, dec, err144, es, hits142, se145 } from "./est2b";

const isBool = (v: unknown) => v === true;
const r2 = (v: number) => Math.round(v * 100) / 100;
type SI = { i: number; checked: boolean };

/** Eje horizontal con un intervalo (barra) y, si se da, la caja discontinua objetivo. */
function IntervalAxis({ min, max, ticks, lo, hi, center, target, ink, note, fmt = (v: number) => dec(v), y = 150 }: { min: number; max: number; ticks: number[]; lo: number; hi: number; center: number; target?: [number, number]; ink: string; note?: string; fmt?: (v: number) => string; y?: number }) {
  const x = (v: number) => r2(40 + ((v - min) / (max - min)) * 400);
  const cl = (v: number) => Math.max(min, Math.min(max, v));
  return (
    <g pointerEvents="none">
      <line x1={40} x2={440} y1={y + 55} y2={y + 55} stroke={C.muted} />
      {ticks.map((t) => (
        <T key={t} x={x(t)} y={y + 75} size={11} color={C.muted}>
          {fmt(t)}
        </T>
      ))}
      {target && <rect x={x(target[0])} y={y - 35} width={x(target[1]) - x(target[0])} height={70} fill="none" stroke={C.muted} strokeDasharray="5 4" />}
      <line x1={x(cl(lo))} x2={x(cl(hi))} y1={y} y2={y} stroke={ink} strokeWidth={6} strokeLinecap="round" />
      <circle cx={x(center)} cy={y} r={6} fill={RED} />
      {note && (
        <T x={240} y={y - 48} size={12} color={C.muted}>
          {note}
        </T>
      )}
    </g>
  );
}

/* ── n2b-142 · Estimadores e idea de intervalo ── */
function Coverage({ z, ink }: { z: number; ink: string }) {
  const y = (v: number) => r2(150 - v * 22);
  return (
    <g pointerEvents="none">
      <line x1={30} x2={450} y1={150} y2={150} stroke={C.ink} strokeDasharray="6 4" />
      <T x={20} y={155} size={13} bold anchor="end">
        μ
      </T>
      {D142.map((d, i) => {
        const miss = Math.abs(d) > z;
        const cx = 45 + i * 20.5;
        return (
          <g key={i}>
            <line x1={cx} x2={cx} y1={y(d - z)} y2={y(d + z)} stroke={miss ? RED : ink} strokeWidth={3} />
            <circle cx={cx} cy={y(d)} r={3.5} fill={miss ? RED : ink} />
          </g>
        );
      })}
      <T x={240} y={290} size={13} bold color={ink}>{`${es(hits142(z))} de 20 contienen a μ`}</T>
    </g>
  );
}
export function Es142Estimadores() {
  return (
    <FnLesson<SI>
      id="n2b-142"
      level={LEVEL}
      title="Estimadores y concepto de intervalo de confianza"
      initial={{ i: 0, checked: false }}
      validate={(raw) => ({ i: clamp((raw as Partial<SI>)?.i, 0, 0, 3), checked: isBool((raw as Partial<SI>)?.checked) })}
      check={(s) => checkCobertura(s.i)}
      theory={[
        {
          eyebrow: "Explicar · estimador",
          title: "Estimar un parámetro",
          say: "Un estimador es un estadístico que se usa para aproximar un parámetro: x̄ para μ, p̂ para p. Es mejor cuanto menos varía: más eficiente.",
          doubt: ["¿Eficiencia?", "Inversa de la varianza: para x̄, n/σ². Con n = 100 y σ = 2, vale 25."],
          text: [<p key="0">x̄ estima μ.</p>, <p key="1">p̂ estima p.</p>, <Formula key="2" tex="\text{eficiencia de }\bar x = \dfrac{n}{\sigma^2}" />],
          draw: () => (
            <Svg label="Veinte medias muestrales">
              <Coverage z={0} ink={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · intervalo",
          title: "Un intervalo en lugar de un valor",
          say: "En vez de un solo valor, se da un intervalo x̄ ± E que, con una probabilidad (nivel de confianza), contiene al parámetro.",
          doubt: ["¿Qué significa el 95 %?", "Que de cada 100 intervalos hechos así, unos 95 contienen a μ."],
          text: [<p key="0">Nivel de confianza: 1 − α.</p>, <p key="1">95 %: z = 1,96.</p>, <Note key="2" tone="blue">Se acierta 95 de cada 100 veces.</Note>],
          draw: () => (
            <Svg label="Intervalos al 95 %">
              <Coverage z={1.96} ink={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · amplitud",
          title: "Más confianza, más ancho",
          say: "Para acertar más veces el intervalo tiene que ser más ancho. Con N(100; 4) al 99 %: 100 ± 2,575 · 4, amplitud 20,6.",
          doubt: ["¿Por qué no siempre el 99,9 %?", "El intervalo sería tan ancho que no informaría de mucho."],
          text: [<p key="0">↑ confianza: ↑ amplitud.</p>, <p key="1">Amplitud = 2E.</p>, <p key="2">2 · 2,575 · 4 = 20,6.</p>],
          draw: () => (
            <Svg label="Intervalos al 99 %">
              <Coverage z={2.575} ink={C.secant} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "19 de cada 20",
        say: "Cada línea es un intervalo construido con una muestra distinta. Ajusta el nivel de confianza hasta que contengan a μ exactamente 19 de los 20.",
        hint: "19 de 20 es el 95 %.",
        lead: (
          <>
            20 muestras, 20 intervalos. Ajusta el <strong>nivel de confianza</strong> hasta que <strong>19 de 20</strong> contengan a μ.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: nivel de confianza" group>
            <Coverage z={Z_LEVELS[s.i]!.z} ink={ink} />
            <Slider x0={300} w={140} y={26} min={0} max={3} value={s.i} label="Nivel de confianza" color={ink} text={Z_LEVELS[s.i]!.name} onChange={(i) => set((q) => ({ ...q, i }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-143 · Intervalo de confianza para la media ── */
export function Es143Media() {
  return (
    <FnLesson<SI>
      id="n2b-143"
      level={LEVEL}
      title="Intervalo de confianza para la media"
      initial={{ i: 0, checked: false }}
      validate={(raw) => ({ i: clamp((raw as Partial<SI>)?.i, 0, 0, 4), checked: isBool((raw as Partial<SI>)?.checked) })}
      check={(s) => checkIntervaloN(s.i)}
      theory={[
        {
          eyebrow: "Explicar · fórmula",
          title: "La fórmula",
          say: "Con σ conocida, el intervalo de confianza para μ es x̄ ± z · σ/√n, con z el valor crítico del nivel.",
          doubt: ["¿Y si no se conoce σ?", "Con n grande se usa la desviación de la muestra."],
          text: [<Formula key="0" tex="\left(\bar x - z\,\dfrac{\sigma}{\sqrt n},\ \bar x + z\,\dfrac{\sigma}{\sqrt n}\right)" />, <p key="1">95 %: z = 1,96.</p>, <p key="2">99 %: z = 2,575.</p>],
          draw: () => (
            <Svg label="Intervalo para la media">
              <IntervalAxis min={1.35} max={1.65} ticks={[1.4, 1.45, 1.5, 1.55, 1.6]} lo={1.4216} hi={1.5784} center={1.5} ink={C.secant} fmt={(v) => es(v)} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · ejemplo",
          title: "Un ejemplo",
          say: "σ = 0,4, n = 100, x̄ = 1,5 al 95 %: E = 1,96 · 0,4/10 = 0,0784. Intervalo (1,4216; 1,5784).",
          doubt: ["¿Y con otra muestra?", "Otra x̄ da otro intervalo, con la misma amplitud."],
          text: [<p key="0">E = 0,0784.</p>, <p key="1">(1,4216; 1,5784).</p>, <Note key="2" tone="blue">Centrado en x̄.</Note>],
          draw: () => (
            <Svg label="Intervalo del ejemplo">
              <IntervalAxis min={1.35} max={1.65} ticks={[1.4, 1.45, 1.5, 1.55, 1.6]} lo={1.4216} hi={1.5784} center={1.5} ink={C.secant} fmt={(v) => es(v)} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · interpretar",
          title: "Cómo se lee",
          say: "«Con un 95 % de confianza, la media de la población está entre 1,4216 y 1,5784.» No es que μ cambie: lo que varía es el intervalo de muestra en muestra.",
          doubt: ["¿Puedo decir P(μ en el intervalo) = 0,95?", "Mejor «confianza»: μ es fijo; el azar está en la muestra."],
          text: [<p key="0">μ es fijo.</p>, <p key="1">El intervalo varía.</p>, <Note key="2" tone="green">Confianza, no probabilidad de μ.</Note>],
          draw: () => (
            <Svg label="Otro intervalo">
              <IntervalAxis min={1.35} max={1.65} ticks={[1.4, 1.45, 1.5, 1.55, 1.6]} lo={1.4416} hi={1.5984} center={1.52} ink={C.secant} fmt={(v) => es(v)} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el tamaño del estudio",
        say: "x̄ = 1,5 y σ = 0,4 al 95 %. Ajusta el tamaño de la muestra hasta reproducir el intervalo publicado (1,4216; 1,5784), la caja discontinua.",
        hint: "E = 1,96 · 0,4/√n = 0,0784.",
        lead: (
          <>
            x̄ = 1,5, σ = 0,4, 95 %. Ajusta <strong>n</strong> hasta obtener <strong>(1,4216; 1,5784)</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const n = N143[s.i]!;
          const e = (1.96 * 0.4) / Math.sqrt(n);
          return (
            <Svg label="Reto: intervalo para la media" group>
              <IntervalAxis min={1.3} max={1.7} ticks={[1.3, 1.4, 1.5, 1.6, 1.7]} lo={1.5 - e} hi={1.5 + e} center={1.5} target={[1.4216, 1.5784]} ink={ink} note="intervalo publicado" fmt={(v) => es(v)} />
              <Slider x0={180} w={240} y={280} min={0} max={4} value={s.i} label="Tamaño de la muestra n" color={ink} text={`n = ${es(n)}`} onChange={(i) => set((q) => ({ ...q, i }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-144 · Error, confianza y tamaño ── */
export function Es144Tamano() {
  return (
    <FnLesson<SI>
      id="n2b-144"
      level={LEVEL}
      title="Error máximo, nivel de confianza y tamaño"
      initial={{ i: 4, checked: false }}
      validate={(raw) => ({ i: clamp((raw as Partial<SI>)?.i, 4, 1, 25), checked: isBool((raw as Partial<SI>)?.checked) })}
      check={(s) => checkTamanoMinimo(100 * s.i)}
      theory={[
        {
          eyebrow: "Explicar · relación",
          title: "Tres magnitudes ligadas",
          say: "E = z · σ/√n liga el error, el nivel de confianza (z) y el tamaño. Fijadas dos, la tercera queda determinada.",
          doubt: ["¿n mínimo?", "Despejando: n ≥ (z · σ/E)², redondeando hacia arriba."],
          text: [<Formula key="0" tex="E = z\,\dfrac{\sigma}{\sqrt n}" />, <Formula key="1" tex="n \ge \left(\dfrac{z\,\sigma}{E}\right)^2" />, <Note key="2" tone="blue">Redondear hacia arriba.</Note>],
          draw: () => (
            <Svg label="Error con n = 400">
              <IntervalAxis min={-0.3} max={0.3} ticks={[-0.2, -0.1, 0, 0.1, 0.2]} lo={-err144(400)} hi={err144(400)} center={0} target={[-0.1, 0.1]} ink={C.secant} note="error permitido ± 0,1" />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · ejemplo",
          title: "Tamaño mínimo",
          say: "σ = 2, E = 0,1 al 95 %: n ≥ (1,96 · 2/0,1)² = 1536,64, así que n = 1537.",
          doubt: ["¿Y con σ = 4?", "Cuatro veces más: 6147."],
          text: [<p key="0">(1,96 · 2/0,1)² = 1536,64.</p>, <p key="1">n = 1537.</p>, <p key="2">σ = 4: n = 6147.</p>],
          draw: () => (
            <Svg label="Error con n = 1537">
              <IntervalAxis min={-0.3} max={0.3} ticks={[-0.2, -0.1, 0, 0.1, 0.2]} lo={-err144(1537)} hi={err144(1537)} center={0} target={[-0.1, 0.1]} ink={C.secant} note="error permitido ± 0,1" />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · nivel",
          title: "Despejar el nivel",
          say: "Con σ = 1, E = 0,1 y n = 100: z = E√n/σ = 1. P(−1 < Z < 1) = 0,6826: un 68,26 % de confianza.",
          doubt: ["¿Para reducir el error a la mitad?", "Cuatro veces n, con el mismo nivel."],
          text: [<p key="0">z = 0,1 · 10/1 = 1.</p>, <p key="1">Nivel: 68,26 %.</p>, <Note key="2" tone="green">Mitad de error: ×4 n.</Note>],
          draw: () => (
            <Svg label="Error con n = 6000">
              <IntervalAxis min={-0.3} max={0.3} ticks={[-0.2, -0.1, 0, 0.1, 0.2]} lo={-err144(6000)} hi={err144(6000)} center={0} target={[-0.1, 0.1]} ink={C.secant} note="error permitido ± 0,1" />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el tamaño mínimo",
        say: "σ = 2 y 95 %. Ajusta n, de 100 en 100, hasta el menor tamaño con el que el error queda dentro de ± 0,1 (la caja).",
        hint: "n ≥ (1,96 · 2/0,1)².",
        lead: (
          <>
            σ = 2, 95 %. Busca el <strong>menor n</strong> (de 100 en 100) con error <strong>≤ 0,1</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const n = 100 * s.i;
          return (
            <Svg label="Reto: tamaño mínimo" group>
              <IntervalAxis min={-0.3} max={0.3} ticks={[-0.2, -0.1, 0, 0.1, 0.2]} lo={-err144(n)} hi={err144(n)} center={0} target={[-0.1, 0.1]} ink={ink} note="error permitido ± 0,1" />
              <Slider x0={180} w={240} y={280} min={1} max={25} value={s.i} label="Tamaño de la muestra n" color={ink} text={`n = ${es(n)}`} onChange={(i) => set((q) => ({ ...q, i }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-145 · Intervalo para una proporción ── */
export function Es145Proporcion() {
  return (
    <FnLesson<SI>
      id="n2b-145"
      level={LEVEL}
      title="Intervalo de confianza para una proporción"
      initial={{ i: 0, checked: false }}
      validate={(raw) => ({ i: clamp((raw as Partial<SI>)?.i, 0, 0, 3), checked: isBool((raw as Partial<SI>)?.checked) })}
      check={(s) => checkNivelProporcion(s.i)}
      theory={[
        {
          eyebrow: "Explicar · fórmula",
          title: "Fórmula y ejemplo",
          say: "El intervalo para una proporción es p̂ ± z · √(p̂(1 − p̂)/n). Con p̂ = 0,35, n = 2000 al 95 %: E ≈ 0,021.",
          doubt: ["¿Intervalo?", "≈ (0,329; 0,371)."],
          text: [<Formula key="0" tex="\hat p \pm z\sqrt{\dfrac{\hat p(1 - \hat p)}{n}}" />, <p key="1">E ≈ 0,021.</p>, <p key="2">(0,329; 0,371).</p>],
          draw: () => (
            <Svg label="Intervalo al 95 %">
              <IntervalAxis min={0.31} max={0.39} ticks={[0.32, 0.34, 0.36, 0.38]} lo={0.35 - 1.96 * se145} hi={0.35 + 1.96 * se145} center={0.35} ink={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · tamaño",
          title: "Tamaño mínimo",
          say: "Sin conocer p se toma p̂ = 0,5: n ≥ (z/E)² · 0,25. Para E = 0,03 al 95 %, n ≥ 1067,1: n = 1068.",
          doubt: ["¿Y E = 0,02 al 99 %?", "(2,575/0,02)² · 0,25 ≈ 4144,1: n = 4145."],
          text: [<Formula key="0" tex="n \ge \left(\dfrac{z}{E}\right)^2\cdot 0{,}25" />, <p key="1">E = 0,03, 95 %: 1068.</p>, <p key="2">E = 0,02, 99 %: 4145.</p>],
          draw: () => (
            <Svg label="Intervalo al 99 %">
              <IntervalAxis min={0.31} max={0.39} ticks={[0.32, 0.34, 0.36, 0.38]} lo={0.35 - 2.575 * se145} hi={0.35 + 2.575 * se145} center={0.35} ink={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · interpretar",
          title: "Encuestas",
          say: "En los sondeos se publica p̂ y el «margen de error» E, casi siempre al 95 %.",
          doubt: ["¿«± 3 puntos»?", "E = 0,03: unas 1068 personas si p ≈ 0,5."],
          text: [<p key="0">p̂ ± margen de error.</p>, <p key="1">Normalmente al 95 %.</p>, <Note key="2" tone="blue">± 3 puntos: ~1068 personas.</Note>],
          draw: () => (
            <Svg label="Intervalo al 90 %">
              <IntervalAxis min={0.31} max={0.39} ticks={[0.32, 0.34, 0.36, 0.38]} lo={0.35 - 1.645 * se145} hi={0.35 + 1.645 * se145} center={0.35} ink={C.secant} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "¿a qué nivel?",
        say: "Una encuesta de 2000 personas da p̂ = 0,35 y publica el intervalo (0,3225; 0,3775), la caja discontinua. Ajusta el nivel de confianza hasta reproducirlo.",
        hint: "E = 0,0275 y √(0,35 · 0,65/2000) ≈ 0,0107.",
        lead: (
          <>
            p̂ = 0,35, n = 2000. Ajusta el <strong>nivel de confianza</strong> hasta obtener <strong>(0,3225; 0,3775)</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const e = Z_LEVELS[s.i]!.z * se145;
          return (
            <Svg label="Reto: intervalo para una proporción" group>
              <IntervalAxis min={0.31} max={0.39} ticks={[0.32, 0.34, 0.36, 0.38]} lo={0.35 - e} hi={0.35 + e} center={0.35} target={[0.3225, 0.3775]} ink={ink} note="intervalo publicado" />
              <Slider x0={200} w={200} y={280} min={0} max={3} value={s.i} label="Nivel de confianza" color={ink} text={Z_LEVELS[s.i]!.name} onChange={(i) => set((q) => ({ ...q, i }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-146 · Contraste de hipótesis para la media ── */
export function Es146Contraste() {
  return (
    <FnLesson<SI>
      id="n2b-146"
      level={LEVEL}
      title="Contraste de hipótesis: la media"
      initial={{ i: 3, checked: false }}
      validate={(raw) => ({ i: clamp((raw as Partial<SI>)?.i, 3, 0, 3), checked: isBool((raw as Partial<SI>)?.checked) })}
      check={(s) => checkContrasteMedia(s.i)}
      theory={[
        {
          eyebrow: "Explicar · pasos",
          title: "Cuatro pasos",
          say: "1) Hipótesis nula H₀ y alternativa H₁. 2) Nivel de significación α. 3) Zona de aceptación: μ₀ ± z · σ/√n. 4) Decidir con x̄.",
          doubt: ["¿Qué es α?", "La probabilidad de rechazar H₀ siendo cierta."],
          text: [<p key="0">H₀: μ = 2.</p>, <p key="1">σ = 0,4, n = 100, α = 0,05.</p>, <p key="2">Zona: 2 ± 1,96 · 0,04.</p>],
          draw: () => (
            <Svg label="Zona de aceptación">
              <IntervalAxis min={1.85} max={2.15} ticks={[1.9, 1.95, 2, 2.05, 2.1]} lo={1.9216} hi={2.0784} center={2} ink={C.secant} fmt={(v) => es(v)} note="zona de aceptación al 5 %" />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · decidir",
          title: "Aceptar o rechazar",
          say: "Si x̄ cae en la zona de aceptación (1,9216; 2,0784), no se rechaza H₀. Si cae fuera, se rechaza.",
          doubt: ["¿x̄ = 1,8?", "Fuera: se rechaza H₀."],
          text: [<p key="0">Dentro: no se rechaza.</p>, <p key="1">Fuera: se rechaza.</p>, <Note key="2" tone="red">x̄ = 1,8: se rechaza.</Note>],
          draw: () => (
            <Svg label="Media fuera de la zona">
              <IntervalAxis min={1.75} max={2.15} ticks={[1.8, 1.9, 2, 2.1]} lo={1.9216} hi={2.0784} center={1.8} ink={C.secant} fmt={(v) => es(v)} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · unilateral",
          title: "Contraste unilateral",
          say: "Si H₀: μ ≥ 2, solo preocupan los valores bajos: la zona de aceptación es (2 − 1,645 · 0,04; +∞) = (1,9342; +∞).",
          doubt: ["¿Por qué 1,645?", "Todo el 5 % se pone en una sola cola."],
          text: [<p key="0">H₀: μ ≥ 2.</p>, <p key="1">z = 1,645.</p>, <p key="2">Crítico: 1,9342.</p>],
          draw: () => (
            <Svg label="Zona unilateral">
              <IntervalAxis min={1.85} max={2.15} ticks={[1.9, 1.95, 2, 2.05, 2.1]} lo={1.9342} hi={2.15} center={2} ink={C.secant} fmt={(v) => es(v)} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el α más pequeño",
        say: "H₀: μ = 2, σ = 0,4, n = 100. Una muestra da x̄ = 1,91 (punto rojo). Ajusta el nivel de significación y busca el α más pequeño con el que todavía se rechaza H₀.",
        hint: "Con α más pequeño la zona de aceptación se ensancha.",
        lead: (
          <>
            H₀: μ = 2, x̄ = <strong>1,91</strong>. Busca el <strong>α más pequeño</strong> con el que se rechaza H₀.
          </>
        ),
        draw: (s, set, ink) => {
          const e = Z_LEVELS[s.i]!.z * 0.04;
          return (
            <Svg label="Reto: contraste de la media" group>
              <IntervalAxis min={1.85} max={2.15} ticks={[1.9, 1.95, 2, 2.05, 2.1]} lo={2 - e} hi={2 + e} center={1.91} ink={ink} fmt={(v) => es(v)} note="zona de aceptación de H₀" />
              <Slider x0={200} w={200} y={280} min={0} max={3} value={s.i} label="Nivel de significación α" color={ink} text={`α = ${Z_LEVELS[s.i]!.alpha}`} onChange={(i) => set((q) => ({ ...q, i }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-147 · Contraste de una proporción ── */
export function Es147ProporcionContraste() {
  return (
    <FnLesson<SI>
      id="n2b-147"
      level={LEVEL}
      title="Contraste de una proporción y errores"
      initial={{ i: 52, checked: false }}
      validate={(raw) => ({ i: clamp((raw as Partial<SI>)?.i, 52, 50, 70), checked: isBool((raw as Partial<SI>)?.checked) })}
      check={(s) => checkCaras100(s.i)}
      theory={[
        {
          eyebrow: "Explicar · proporción",
          title: "Contraste para una proporción",
          say: "Para H₀: p = p₀ la zona de aceptación es p₀ ± z · √(p₀q₀/n). Moneda: p₀ = 0,5, n = 100: 0,5 ± 1,96 · 0,05 = (0,402; 0,598).",
          doubt: ["¿Y con 65 caras?", "p̂ = 0,65, fuera: se rechaza que la moneda sea equilibrada."],
          text: [<Formula key="0" tex="p_0 \pm z\sqrt{\dfrac{p_0 q_0}{n}}" />, <p key="1">(0,402; 0,598).</p>, <p key="2">65 caras: se rechaza.</p>],
          draw: () => (
            <Svg label="Zona de la moneda">
              <IntervalAxis min={0.35} max={0.7} ticks={[0.4, 0.5, 0.6, 0.7]} lo={0.402} hi={0.598} center={0.65} ink={C.secant} note="zona de aceptación al 5 %" />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · errores",
          title: "Los dos errores posibles",
          say: "Error de tipo I: rechazar H₀ siendo cierta (su probabilidad es α). Error de tipo II: no rechazar H₀ siendo falsa.",
          doubt: ["¿Puedo hacer los dos pequeños?", "Con n fijo, al bajar uno sube el otro; solo más muestra baja los dos."],
          text: [<p key="0">Tipo I: rechazar una H₀ cierta.</p>, <p key="1">Tipo II: aceptar una H₀ falsa.</p>, <Note key="2" tone="red">P(tipo I) = α.</Note>],
          draw: () => (
            <Svg label="Zona y errores">
              <IntervalAxis min={0.35} max={0.7} ticks={[0.4, 0.5, 0.6, 0.7]} lo={0.402} hi={0.598} center={0.5} ink={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · decisión",
          title: "No rechazar no es demostrar",
          say: "Si p̂ cae en la zona, no se rechaza H₀: los datos no la contradicen, pero no prueban que sea cierta.",
          doubt: ["¿Entonces la moneda es justa?", "Solo que no hay pruebas suficientes de que no lo sea."],
          text: [<p key="0">Dentro: no hay pruebas en contra.</p>, <p key="1">Fuera: pruebas en contra.</p>, <Note key="2" tone="blue">No se demuestra H₀.</Note>],
          draw: () => (
            <Svg label="Proporción dentro de la zona">
              <IntervalAxis min={0.35} max={0.7} ticks={[0.4, 0.5, 0.6, 0.7]} lo={0.402} hi={0.598} center={0.55} ink={C.secant} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "¿cuántas caras hacen falta?",
        say: "Se lanza 100 veces una moneda para contrastar H₀: p = 0,5 al 5 %. Mueve el número de caras hasta el menor con el que se rechaza H₀ por arriba.",
        hint: "Zona de aceptación (0,402; 0,598).",
        lead: (
          <>
            100 lanzamientos, H₀: p = 0,5, α = 0,05. Busca el <strong>menor número de caras</strong> que hace rechazar H₀.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: contraste de una proporción" group>
            <IntervalAxis min={0.35} max={0.75} ticks={[0.4, 0.5, 0.6, 0.7]} lo={0.402} hi={0.598} center={s.i / 100} ink={ink} note="zona de aceptación de H₀" />
            <Slider x0={200} w={220} y={280} min={50} max={70} value={s.i} label="Número de caras" color={ink} text={`${es(s.i)} caras`} onChange={(i) => set((q) => ({ ...q, i }))} />
          </Svg>
        ),
      }}
    />
  );
}
