"use client";

import { Formula, Note } from "../primitives";
import { C } from "../kit";
import { FnLesson } from "../bach1/FuncionesLessons";
import { BLUE, RED, Svg, T, clamp } from "../bach1/ProbabilidadLessons";
import { Normal } from "../bach1/DistribucionesLessons2";
import { LEVEL, Slider } from "./MatricesLessons";
import { type SS, Tile, selState, toggle } from "./ProbabilidadLessons";
import { POB136, checkEstratos, checkMediaMuestral, checkMuestra, checkProporcionMuestral, checkTCL, checkTercio, dec, errE, es } from "./est2b";

const isBool = (v: unknown) => v === true;
const r2 = (v: number) => Math.round(v * 100) / 100;
const IDX = POB136.map((_, i) => String(i));

/** Población de 20 individuos con su valor; los elegidos se resaltan. */
function Population({ sel, onTap, ink }: { sel: string[]; onTap?: (k: string) => void; ink: string }) {
  return (
    <>
      {POB136.map((v, i) => {
        const x = 30 + (i % 10) * 43;
        const y = 70 + Math.floor(i / 10) * 90;
        const k = String(i);
        return (
          <Tile key={k} x={x} y={y} w={38} h={70} label={`Individuo ${i + 1}, valor ${v}`} on={sel.includes(k)} color={ink} onTap={onTap && (() => onTap(k))}>
            <rect x={x + 12} y={y + 52 - v * 2.6} width={14} height={v * 2.6} fill={`${BLUE}55`} pointerEvents="none" />
            <T x={x + 19} y={y + 66} size={11} bold>
              {v}
            </T>
          </Tile>
        );
      })}
    </>
  );
}

/* ── n2b-136 · Población y muestra ── */
export function Es136Muestra() {
  return (
    <FnLesson<SS>
      id="n2b-136"
      level={LEVEL}
      title="Población y muestra"
      initial={{ sel: [], checked: false }}
      validate={selState(IDX)}
      check={(s) => checkMuestra(s.sel.map(Number))}
      theory={[
        {
          eyebrow: "Explicar · conceptos",
          title: "Estudiar una parte para conocer el todo",
          say: "La población es el conjunto de todos los individuos que se estudian; la muestra, un subconjunto de tamaño n. Los parámetros (μ, p) describen la población; los estadísticos (x̄, p̂), la muestra.",
          doubt: ["¿Qué hace la inferencia?", "Estima parámetros a partir de estadísticos, siempre con una probabilidad, nunca con certeza."],
          text: [<p key="0">Población: todos.</p>, <p key="1">Muestra: n individuos.</p>, <Note key="2" tone="blue">Parámetro ↔ estadístico.</Note>],
          draw: () => (
            <Svg label="Población de 20 individuos">
              <Population sel={[]} ink={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · por qué",
          title: "¿Por qué no estudiar a todos?",
          say: "A veces es caro o lento, y otras el estudio destruye lo que mide: para medir la duración de unas bombillas hay que fundirlas.",
          doubt: ["¿Y un censo?", "Estudia a toda la población: posible cuando es pequeña o muy importante."],
          text: [<p key="0">Coste y tiempo.</p>, <p key="1">Pruebas destructivas.</p>, <Note key="2" tone="green">Censo: toda la población.</Note>],
          draw: () => (
            <Svg label="Una muestra de 4">
              <Population sel={["2", "9", "13", "18"]} ink={C.secant} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · variación",
          title: "Cada muestra, un resultado",
          say: "Dos muestras distintas dan, en general, estadísticos distintos. Esa variación es la que estudia la inferencia.",
          doubt: ["¿Entonces no sirve?", "Sí: se sabe cuánto suele variar, y eso permite dar márgenes de error."],
          text: [<p key="0">Muestra 1: x̄ = 9,5.</p>, <p key="1">Muestra 2: x̄ = 11.</p>, <Note key="2" tone="blue">El estadístico varía.</Note>],
          draw: () => (
            <Svg label="Otra muestra de 4">
              <Population sel={["0", "7", "16", "19"]} ink={C.secant} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "una muestra que acierta",
        say: "La población tiene media μ = 10. Toca 4 individuos de forma que la media de tu muestra, x̄, sea exactamente 10.",
        hint: "Los cuatro valores tienen que sumar 40.",
        lead: (
          <>
            μ = 10. Elige una muestra de <strong>n = 4</strong> con <strong>x̄ = 10</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const m = s.sel.length ? s.sel.reduce((a, k) => a + POB136[Number(k)]!, 0) / s.sel.length : 0;
          return (
            <Svg label="Reto: muestra de una población" group>
              <Population sel={s.sel} ink={ink} onTap={(k) => set((q) => ({ ...q, sel: toggle(q.sel, k) }))} />
              <T x={240} y={270} size={14} bold color={ink}>{`n = ${es(s.sel.length)}${s.sel.length ? ` · x̄ = ${dec(m)}` : ""}`}</T>
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-137 · Tipos de muestreo ── */
type S3 = { a: number; b: number; c: number; checked: boolean };
const STRATA = [
  { name: "1.º", size: 60, color: BLUE },
  { name: "2.º", size: 30, color: C.secant },
  { name: "3.º", size: 10, color: C.tangent },
];
function Strata({ take, ink }: { take: number[]; ink: string }) {
  const offsets = [0, 60, 90];
  return (
    <g pointerEvents="none">
      {STRATA.map((st, s) => {
        const first = offsets[s]!;
        return (
          <g key={st.name}>
            <T x={40} y={70 + s * 70} size={13} bold color={st.color}>
              {st.name}
            </T>
            {Array.from({ length: st.size }, (_, i) => {
              const row = Math.floor(i / 20);
              const col = i % 20;
              const on = i < take[s]!;
              return <circle key={first + i} cx={70 + col * 18} cy={56 + s * 70 + row * 16} r={6} fill={on ? ink : `${st.color}33`} stroke={st.color} strokeWidth={1} />;
            })}
          </g>
        );
      })}
    </g>
  );
}
export function Es137Muestreo() {
  return (
    <FnLesson<S3>
      id="n2b-137"
      level={LEVEL}
      title="Tipos de muestreo aleatorio"
      initial={{ a: 4, b: 4, c: 4, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S3>;
        return { a: clamp(r.a, 4, 0, 20), b: clamp(r.b, 4, 0, 20), c: clamp(r.c, 4, 0, 10), checked: isBool(r.checked) };
      }}
      check={(s) => checkEstratos(s.a, s.b, s.c)}
      theory={[
        {
          eyebrow: "Explicar · aleatorio",
          title: "Que todos tengan la misma oportunidad",
          say: "Un muestreo es aleatorio si se elige al azar y todos pueden entrar. Si no, la muestra puede ser sesgada: errores sistemáticos.",
          doubt: ["¿Un sesgo típico?", "Preguntar solo a los que salen de una tienda: no representan a todos."],
          text: [<p key="0">Al azar: sin sesgo.</p>, <p key="1">Elegir a mano: sesgo.</p>, <Note key="2" tone="red">Errores sistemáticos.</Note>],
          draw: () => (
            <Svg label="Población por cursos">
              <Strata take={[0, 0, 0]} ink={RED} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · tipos",
          title: "Cuatro tipos",
          say: "Simple: sorteo entre todos. Sistemático: uno de cada k desde un inicio al azar. Estratificado: se divide en grupos y se sortea en cada uno. Por conglomerados: se sortean grupos enteros.",
          doubt: ["¿Estratificado o conglomerados?", "Estratos: se toma algo de cada grupo. Conglomerados: se toman grupos enteros."],
          text: [<p key="0">Simple y sistemático.</p>, <p key="1">Estratificado: de cada estrato.</p>, <p key="2">Conglomerados: grupos enteros.</p>],
          draw: () => (
            <Svg label="Muestreo por estratos">
              <Strata take={[6, 3, 1]} ink={RED} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · afijación",
          title: "Reparto proporcional",
          say: "En la afijación proporcional, cada estrato aporta a la muestra la misma fracción de sus individuos.",
          doubt: ["¿Muestra de 10 entre 60, 30 y 10?", "1/10 de cada uno: 6, 3 y 1."],
          text: [<Formula key="0" tex="n_i = n\cdot\dfrac{N_i}{N}" />, <p key="1">10 de 100: 6, 3 y 1.</p>, <Note key="2" tone="green">Misma fracción.</Note>],
          draw: () => (
            <Svg label="Afijación proporcional">
              <Strata take={[6, 3, 1]} ink={RED} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "muestra estratificada",
        say: "Un instituto tiene 60 alumnos de 1.º, 30 de 2.º y 10 de 3.º. Ajusta cuántos se toman de cada curso para una muestra de 20 con reparto proporcional.",
        hint: "20 de 100 es la quinta parte.",
        lead: (
          <>
            60, 30 y 10 alumnos. Reparte una muestra de <strong>20</strong> de forma <strong>proporcional</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: muestreo estratificado" group>
            <Strata take={[s.a, s.b, s.c]} ink={ink} />
            <T x={240} y={262} size={13} bold color={ink}>{`muestra: ${es(s.a + s.b + s.c)}`}</T>
            <Slider x0={70} w={90} y={292} min={0} max={20} value={s.a} label="Alumnos de 1.º" color={ink} text={`1.º: ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />
            <Slider x0={225} w={90} y={292} min={0} max={20} value={s.b} label="Alumnos de 2.º" color={ink} text={`2.º: ${es(s.b)}`} onChange={(b) => set((q) => ({ ...q, b }))} />
            <Slider x0={375} w={80} y={292} min={0} max={10} value={s.c} label="Alumnos de 3.º" color={ink} text={`3.º: ${es(s.c)}`} onChange={(c) => set((q) => ({ ...q, c }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-138 · Tamaño y representatividad ── */
type SN = { n: number; checked: boolean };
function ErrorBars({ n, ink }: { n: number; ink: string }) {
  const x = (p: number) => r2(240 + (p - 0.5) * 1500);
  const ref = errE(100);
  return (
    <g pointerEvents="none">
      <line x1={x(0.35)} x2={x(0.65)} y1={230} y2={230} stroke={C.muted} />
      {[0.4, 0.45, 0.5, 0.55, 0.6].map((p) => (
        <T key={p} x={x(p)} y={250} size={11} color={C.muted}>
          {dec(p)}
        </T>
      ))}
      <line x1={x(0.5 - ref)} x2={x(0.5 + ref)} y1={110} y2={110} stroke={C.muted} strokeWidth={6} strokeLinecap="round" />
      <T x={x(0.5)} y={94} size={12} color={C.muted}>
        n = 100
      </T>
      <rect x={x(0.5 - ref / 3)} y={150} width={x(0.5 + ref / 3) - x(0.5 - ref / 3)} height={40} fill="none" stroke={C.muted} strokeDasharray="5 4" />
      <line x1={x(0.5 - errE(n))} x2={x(0.5 + errE(n))} y1={170} y2={170} stroke={ink} strokeWidth={6} strokeLinecap="round" />
      <T x={x(0.5)} y={210} size={12} color={C.muted}>
        un tercio del error
      </T>
    </g>
  );
}
export function Es138Tamano() {
  return (
    <FnLesson<SN>
      id="n2b-138"
      level={LEVEL}
      title="Tamaño y representatividad de la muestra"
      initial={{ n: 2, checked: false }}
      validate={(raw) => ({ n: clamp((raw as Partial<SN>)?.n, 2, 1, 10), checked: isBool((raw as Partial<SN>)?.checked) })}
      check={(s) => checkTercio(100 * s.n)}
      theory={[
        {
          eyebrow: "Explicar · representativa",
          title: "Aleatoria y de tamaño suficiente",
          say: "Una muestra es representativa si está elegida al azar y es suficientemente grande. Cinco amigos no representan a los jóvenes de una ciudad.",
          doubt: ["¿Y una muestra enorme pero sesgada?", "Sigue sin servir: el tamaño no arregla el sesgo."],
          text: [<p key="0">Al azar.</p>, <p key="1">Tamaño suficiente.</p>, <Note key="2" tone="red">El tamaño no corrige el sesgo.</Note>],
          draw: () => <Svg label="Error con n = 100"><ErrorBars n={100} ink={C.secant} /></Svg>,
        },
        {
          eyebrow: "Explicar · √n",
          title: "El error baja con √n",
          say: "Con p̂ = 0,5 al 95 %, E = 1,96 · √(0,25/n). Con n = 100, E ≈ 0,098; con n = 400, E = 0,049: la mitad.",
          doubt: ["¿Por qué no se divide entre 4?", "Porque n está dentro de la raíz."],
          text: [<Formula key="0" tex="E = z\sqrt{\dfrac{\hat p(1 - \hat p)}{n}}" />, <p key="1">n = 100: 0,098.</p>, <p key="2">n = 400: 0,049.</p>],
          draw: () => <Svg label="Error con n = 400"><ErrorBars n={400} ink={C.secant} /></Svg>,
        },
        {
          eyebrow: "Explicar · coste",
          title: "¿Más es siempre mejor?",
          say: "Más muestra da menos error, pero cuesta más, y la mejora es cada vez menor. Hay que buscar un equilibrio.",
          doubt: ["¿Cuánto cuesta reducir el error a la mitad?", "Cuatro veces más muestra."],
          text: [<p key="0">Mitad de error: ×4.</p>, <p key="1">Tercio de error: ×9.</p>, <Note key="2" tone="blue">Rendimientos decrecientes.</Note>],
          draw: () => <Svg label="Error con n = 1000"><ErrorBars n={1000} ink={C.secant} /></Svg>,
        },
      ]}
      reto={{
        title: "un tercio del error",
        say: "Con n = 100 el error es la barra gris. Ajusta n hasta que el error sea la tercera parte (la caja discontinua).",
        hint: "El error baja con √n.",
        lead: (
          <>
            Ajusta <strong>n</strong> hasta que el error sea <strong>la tercera parte</strong> del de n = 100.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: tamaño de la muestra" group>
            <ErrorBars n={100 * s.n} ink={ink} />
            <Slider x0={180} w={240} y={285} min={1} max={10} value={s.n} label="Tamaño de la muestra n" color={ink} text={`n = ${es(100 * s.n)}`} onChange={(n) => set((q) => ({ ...q, n }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-139 · Teorema central del límite ── */
const N139 = [4, 9, 16, 25, 36, 49];
export function Es139TCL() {
  return (
    <FnLesson<SN>
      id="n2b-139"
      level={LEVEL}
      title="Teorema central del límite"
      initial={{ n: 1, checked: false }}
      validate={(raw) => ({ n: clamp((raw as Partial<SN>)?.n, 1, 0, 5), checked: isBool((raw as Partial<SN>)?.checked) })}
      check={(s) => checkTCL(N139[s.n]!)}
      theory={[
        {
          eyebrow: "Explicar · teorema",
          title: "El teorema",
          say: "Si la población tiene media μ y desviación σ, la media x̄ de muestras de tamaño n tiene media μ y desviación σ/√n, y para n grande es aproximadamente normal.",
          doubt: ["¿Cuándo es grande?", "Se suele pedir n ≥ 30. Si la población ya es normal, vale para cualquier n."],
          text: [<Formula key="0" tex="\bar x \approx N\!\left(\mu,\ \dfrac{\sigma}{\sqrt n}\right)" />, <p key="1">n ≥ 30.</p>, <Note key="2" tone="blue">Aunque la población no sea normal.</Note>],
          draw: () => (
            <Svg label="Población y medias">
              <Normal mu={50} s={6} xmin={30} xmax={70} k={300} color={C.muted} dashed ticks={[38, 44, 50, 56, 62]} />
              <Normal mu={50} s={2} xmin={30} xmax={70} k={300} color={C.secant} axis={false} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · ejemplo",
          title: "Desviación de la media",
          say: "Con μ = 10, σ = 20 y n = 100, x̄ ≈ N(10; 2): σ/√n = 20/10 = 2.",
          doubt: ["¿σ = 6 y n = 36?", "6/6 = 1."],
          text: [<p key="0">σ/√n = 20/10 = 2.</p>, <p key="1">x̄ ≈ N(10; 2).</p>, <Note key="2" tone="green">Las medias varían menos.</Note>],
          draw: () => (
            <Svg label="Medias con n = 100">
              <Normal mu={10} s={2} xmin={0} xmax={20} k={500} color={C.secant} ticks={[4, 6, 8, 10, 12, 14, 16]} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · la mitad",
          title: "Reducir a la mitad",
          say: "Para reducir a la mitad la desviación de x̄ hay que multiplicar n por 4.",
          doubt: ["¿Y a la tercera parte?", "Por 9."],
          text: [<p key="0">σ/√(4n) = (σ/√n)/2.</p>, <p key="1">Mitad: ×4.</p>, <p key="2">Tercio: ×9.</p>],
          draw: () => (
            <Svg label="Medias con más muestra">
              <Normal mu={10} s={1} xmin={0} xmax={20} k={500} color={C.secant} ticks={[4, 6, 8, 10, 12, 14, 16]} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "medias con σ = 1",
        say: "La población (discontinua) tiene μ = 50 y σ = 6. Ajusta el tamaño n de las muestras hasta que la campana de las medias tenga desviación 1.",
        hint: "σ/√n = 1.",
        lead: (
          <>
            Población con σ = 6. Ajusta <strong>n</strong> hasta que las medias tengan desviación <strong>1</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const n = N139[s.n]!;
          return (
            <Svg label="Reto: teorema central del límite" group>
              <Normal mu={50} s={6} xmin={30} xmax={70} k={500} color={C.muted} dashed ticks={[35, 40, 45, 50, 55, 60, 65]} />
              <Normal mu={50} s={6 / Math.sqrt(n)} xmin={30} xmax={70} k={500} color={ink} axis={false} />
              <Slider x0={330} w={120} y={30} min={0} max={5} value={s.n} label="Tamaño de las muestras n" color={ink} text={`n = ${es(n)}`} onChange={(v) => set((q) => ({ ...q, n: v }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-140 · Distribución de la media muestral ── */
type SH = { h: number; checked: boolean };
export function Es140MediaMuestral() {
  return (
    <FnLesson<SH>
      id="n2b-140"
      level={LEVEL}
      title="Distribución de la media muestral"
      initial={{ h: 2, checked: false }}
      validate={(raw) => ({ h: clamp((raw as Partial<SH>)?.h, 2, 1, 8), checked: isBool((raw as Partial<SH>)?.checked) })}
      check={(s) => checkMediaMuestral(s.h)}
      theory={[
        {
          eyebrow: "Explicar · tipificar",
          title: "Probabilidades de x̄",
          say: "Como x̄ ≈ N(μ, σ/√n), sus probabilidades se calculan tipificando con σ/√n.",
          doubt: ["¿μ = 10, σ = 20, n = 100?", "x̄ ≈ N(10; 2): P(8 < x̄ < 12) = P(−1 < z < 1) = 0,6826."],
          text: [<Formula key="0" tex="z = \dfrac{\bar x - \mu}{\sigma/\sqrt n}" />, <p key="1">x̄ ≈ N(10; 2).</p>, <p key="2">P(8 &lt; x̄ &lt; 12) = 0,6826.</p>],
          draw: () => (
            <Svg label="Entre 8 y 12">
              <Normal mu={10} s={2} xmin={2} xmax={18} k={500} lo={8} hi={12} color={C.secant} ticks={[4, 6, 8, 10, 12, 14, 16]} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · cola",
          title: "Una cola",
          say: "μ = 4, σ = 1,5 y n = 64: σ/√n = 0,1875. P(x̄ < 3,5): z = −0,5/0,1875 ≈ −2,67, y P ≈ 0,0038.",
          doubt: ["¿Y P(x̄ > 4,5)?", "Por simetría, también ≈ 0,0038."],
          text: [<p key="0">σ/√n = 0,1875.</p>, <p key="1">z ≈ −2,67.</p>, <p key="2">P ≈ 0,0038.</p>],
          draw: () => (
            <Svg label="Cola izquierda">
              <Normal mu={4} s={0.1875} xmin={3.2} xmax={4.8} k={40} lo={3.2} hi={3.5} color={C.secant} ticks={[3.5, 4, 4.5]} fmt={(v) => es(v)} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · simetría",
          title: "Intervalos centrados",
          say: "Un intervalo centrado en μ de semiancho k · σ/√n tiene la probabilidad de la regla 68-95-99,7.",
          doubt: ["¿μ ± 1 desviación?", "68,26 %."],
          text: [<p key="0">± 1 desviación: 68,26 %.</p>, <p key="1">± 2 desviaciones: 95,45 %.</p>, <p key="2">± 3 desviaciones: 99,73 %.</p>],
          draw: () => (
            <Svg label="Tres bandas">
              <Normal mu={10} s={2} xmin={2} xmax={18} k={500} lo={4} hi={16} color={C.secant} ticks={[4, 6, 8, 10, 12, 14, 16]} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el 95,45 % de las medias",
        say: "Población con μ = 10 y σ = 20; muestras de n = 100. Ajusta el semiancho del intervalo centrado en 10 hasta encerrar el 95,45 % de las medias muestrales.",
        hint: "Primero σ/√n; luego, dos veces.",
        lead: (
          <>
            μ = 10, σ = 20, n = 100. Ajusta el <strong>semiancho</strong> hasta encerrar el <strong>95,45 %</strong> de las medias.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: media muestral" group>
            <Normal mu={10} s={2} xmin={2} xmax={18} k={500} lo={10 - s.h} hi={10 + s.h} color={ink} ticks={[2, 4, 6, 8, 10, 12, 14, 16, 18]} />
            <Slider x0={300} w={150} y={30} min={1} max={8} value={s.h} label="Semiancho del intervalo" color={ink} text={`10 ± ${es(s.h)}`} onChange={(h) => set((q) => ({ ...q, h }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n2b-141 · Distribución de la proporción muestral ── */
export function Es141Proporcion() {
  return (
    <FnLesson<SN>
      id="n2b-141"
      level={LEVEL}
      title="Distribución de la proporción muestral"
      initial={{ n: 1, checked: false }}
      validate={(raw) => ({ n: clamp((raw as Partial<SN>)?.n, 1, 1, 8), checked: isBool((raw as Partial<SN>)?.checked) })}
      check={(s) => checkProporcionMuestral(100 * s.n)}
      theory={[
        {
          eyebrow: "Explicar · proporción",
          title: "Una proporción también es una media",
          say: "Si la proporción en la población es p, la proporción p̂ de muestras de tamaño n (con np ≥ 5 y nq ≥ 5) es aproximadamente normal.",
          doubt: ["¿Por qué normal?", "p̂ es la media de muchos ceros y unos: se aplica el teorema central del límite."],
          text: [<Formula key="0" tex="\hat p \approx N\!\left(p,\ \sqrt{\dfrac{pq}{n}}\right)" />, <p key="1">np ≥ 5 y nq ≥ 5.</p>, <Note key="2" tone="blue">q = 1 − p.</Note>],
          draw: () => (
            <Svg label="Proporciones con n = 100">
              <Normal mu={0.2} s={0.04} xmin={0.05} xmax={0.35} k={20} color={C.secant} ticks={[0.1, 0.15, 0.2, 0.25, 0.3]} fmt={(v) => es(v)} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · ejemplo",
          title: "Un ejemplo",
          say: "p = 0,2 y n = 100: √(0,2 · 0,8/100) = 0,04. P(0,16 < p̂ < 0,24) = P(−1 < z < 1) = 0,6826.",
          doubt: ["¿P(p̂ < 0,28)?", "z = 2: 0,9772."],
          text: [<p key="0">σ(p̂) = 0,04.</p>, <p key="1">P(0,16 &lt; p̂ &lt; 0,24) = 0,6826.</p>, <p key="2">P(p̂ &lt; 0,28) = 0,9772.</p>],
          draw: () => (
            <Svg label="Entre 0,16 y 0,24">
              <Normal mu={0.2} s={0.04} xmin={0.05} xmax={0.35} k={20} lo={0.16} hi={0.24} color={C.secant} ticks={[0.12, 0.16, 0.2, 0.24, 0.28]} fmt={(v) => es(v)} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · tamaño",
          title: "Más muestra, menos dispersión",
          say: "Al crecer n, la campana de p̂ se estrecha: las muestras grandes dan proporciones más parecidas a p.",
          doubt: ["¿Para la mitad de σ?", "Cuatro veces n."],
          text: [<p key="0">σ(p̂) baja con √n.</p>, <p key="1">×4 n: mitad de σ.</p>, <Note key="2" tone="green">Campana más estrecha.</Note>],
          draw: () => (
            <Svg label="Proporciones con n = 400">
              <Normal mu={0.2} s={0.02} xmin={0.05} xmax={0.35} k={10} color={C.secant} ticks={[0.1, 0.15, 0.2, 0.25, 0.3]} fmt={(v) => es(v)} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el 68 % entre 0,18 y 0,22",
        say: "En la población p = 0,2. Ajusta el tamaño n de las muestras hasta que el 68 % de las proporciones muestrales caiga entre 0,18 y 0,22 (la banda).",
        hint: "El 68 % está en p ± σ(p̂).",
        lead: (
          <>
            p = 0,2. Ajusta <strong>n</strong> hasta que el <strong>68 %</strong> de las p̂ caiga entre <strong>0,18 y 0,22</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const n = 100 * s.n;
          const sd = Math.sqrt(0.16 / n);
          return (
            <Svg label="Reto: proporción muestral" group>
              <Normal mu={0.2} s={sd} xmin={0.05} xmax={0.35} k={7} lo={0.2 - sd} hi={0.2 + sd} color={ink} ticks={[0.1, 0.14, 0.18, 0.22, 0.26, 0.3]} fmt={(v) => es(v)}>
                {(sc) => <rect x={sc.x(0.18)} y={40} width={sc.x(0.22) - sc.x(0.18)} height={210} fill="none" stroke={C.muted} strokeDasharray="5 4" pointerEvents="none" />}
              </Normal>
              <Slider x0={340} w={110} y={30} min={1} max={8} value={s.n} label="Tamaño de las muestras n" color={ink} text={`n = ${es(n)}`} onChange={(v) => set((q) => ({ ...q, n: v }))} />
            </Svg>
          );
        },
      }}
    />
  );
}
