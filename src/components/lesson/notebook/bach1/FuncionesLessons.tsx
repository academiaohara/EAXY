"use client";

import type { ReactNode } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, Note, PageHeading, type Plot } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Tap } from "../eso4a/probabilidad-dibujo";
import { IntervalLine } from "../eso4b/IntervalLine";
import type { Interval } from "../eso4b/intervalos";
import { validateIv } from "./ecuaciones";
import { BASES, RIGHT68, checkAsintotas, checkBase, checkDominio, checkImpar, checkRaizTraslada, checkSigno, es } from "./fun1b";

type TheoryPage = { eyebrow: string; title: string; beats?: number; text: ReactNode[]; draw: (beat: number) => ReactNode; say: string; doubt: [string, string] };
type Reto<S> = {
  title: string;
  say: string;
  hint: string;
  lead: ReactNode;
  eyebrow?: string;
  controls?: (s: S, set: (f: (s: S) => S) => void) => ReactNode;
  draw: (s: S, set: (f: (s: S) => S) => void, ink: string, solved: boolean) => ReactNode;
};

export function useFnChallenge<S extends { checked: boolean }>({ id, initial, validate, check, reto }: {
  id: string; initial: S; validate: (raw: unknown) => S;
  check: (s: S) => { ok: boolean; message: ReactNode }; reto: Reto<S>;
}) {
  const [state, setState] = useNotebookState(id, initial, validate);
  const result = state.checked ? check(state) : null;
  const solved = result?.ok === true;
  const ink = solved ? C.tangent : C.point;
  const set = (f: (s: S) => S) => setState((s) => ({ ...f(s), checked: false }));
  return {
    page: { title: `Reto: ${reto.title}`, done: solved, tutor: { say: [reto.say], doubts: [{ id: "pista", label: "Dame una pista", message: reto.hint }] } },
    reset: () => setState(initial),
    render: () => (
      <>
        <PageHeading eyebrow={reto.eyebrow ?? "Tu construcción; sin respuestas escritas"}>{reto.title.charAt(0).toUpperCase() + reto.title.slice(1)}</PageHeading>
        <div className="nb-columns">
          <div>
            <p className="nb-lead">{reto.lead}</p>
            {reto.controls?.(state, set)}
            <div className="nb-controls" data-notebook-interactive="true">
              <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
            </div>
            <Feedback result={result} />
          </div>
          <div data-notebook-interactive="true">{reto.draw(state, set, ink, solved)}</div>
        </div>
      </>
    )
  };
}

/** Esqueleto común: tres hojas de teoría con su dibujo y el reto. */
export function FnLesson<S extends { checked: boolean }>({ id, title, initial, validate, check, theory, reto, extra, level = "1.º de Bachillerato" }: { id: string; title: string; initial: S; validate: (raw: unknown) => S; check: (s: S) => { ok: boolean; message: ReactNode }; theory: TheoryPage[]; reto: Reto<S>; extra?: ReturnType<typeof useFnChallenge>; level?: string }) {
  const first = useFnChallenge({ id, initial, validate, check, reto });
  const pages: NotebookPage[] = [
    ...theory.map((t) => ({ title: t.title, beats: t.beats ?? 3, tutor: { say: [t.say], doubts: [{ id: "duda", label: t.doubt[0], message: t.doubt[1] }] } })),
    { ...first.page, resetChallenge: first.reset },
    ...(extra ? [{ ...extra.page, resetChallenge: extra.reset }] : []),
  ];

  return (
    <Notebook lessonId={id} title={title} level={level} pages={pages} onReset={() => { first.reset(); extra?.reset(); }}>
      {(page, beat) => {
        const t = theory[page];
        if (t)
          return (
            <>
              <PageHeading eyebrow={t.eyebrow}>{t.title}</PageHeading>
              <div className="nb-columns">
                <div>
                  {t.text.map((node, i) => (
                    <Reveal key={i} at={i} beat={beat}>
                      {node}
                    </Reveal>
                  ))}
                </div>
                <div>{t.draw(beat)}</div>
              </div>
            </>
          );
        return page === theory.length ? first.render() : extra?.render();
      }}
    </Notebook>
  );
}

/** Plano de −5 a 5 en x y de `y0` a `y1` en y, con las funciones dadas. */
export function Graph({ label, fns, y0 = -5, y1 = 5, x0 = -5, x1 = 5, xLabel, yLabel, children }: { label: string; fns?: { f: (x: number) => number; color?: string; dashed?: boolean }[]; y0?: number; y1?: number; x0?: number; x1?: number; xLabel?: string; yLabel?: string; children?: (plot: Plot) => ReactNode }) {
  return (
    <CartesianPlane label={label} xMin={x0} xMax={x1} yMin={y0} yMax={y1} xLabel={xLabel} yLabel={yLabel}>
      {(plot) => (
        <>
          <g pointerEvents="none">
            {fns?.map((fn, i) => (
              <Curve key={i} plot={plot} f={fn.f} color={fn.color ?? C.curve} dashed={fn.dashed} />
            ))}
          </g>
          {children?.(plot)}
        </>
      )}
    </CartesianPlane>
  );
}

export const unitY = (plot: Plot) => Math.abs(plot.y(1) - plot.y(0));
export const unitX = (plot: Plot) => Math.abs(plot.x(1) - plot.x(0));
export const safe = (f: (x: number) => number) => (x: number) => {
  const v = f(x);
  return Number.isFinite(v) && Math.abs(v) < 12 ? v : NaN;
};

/* ── n1b-67 · Concepto de función y dominio ── */
type S67 = { iv: Interval; checked: boolean };
export function F67Dominio() {
  return (
    <FnLesson<S67>
      id="n1b-67"
      title="Concepto de función y dominio"
      initial={{ iv: { a: 0, b: 1, ca: true, cb: true }, checked: false }}
      validate={(raw) => validateIv(raw)}
      check={(s) => checkDominio(s.iv)}
      theory={[
        {
          eyebrow: "Explicar; función",
          title: "A cada x, un solo y",
          say: "Una función asigna a cada valor de x, como mucho, un único valor de y.",
          doubt: ["¿Una circunferencia es una función?", "No: para casi todos los x hay dos valores de y."],
          text: [<p key="0">y = x² sí es función: cada x da un solo y.</p>, <p key="1">x² + y² = 9 no lo es: x = 0 da y = 3 e y = −3.</p>, <Note key="2" tone="blue">Prueba de la recta vertical: no debe cortar la gráfica dos veces.</Note>],
          draw: (beat) => <Graph label="Función y no función" fns={beat >= 1 ? [{ f: (x) => (Math.abs(x) <= 3 ? Math.sqrt(9 - x * x) : NaN) }, { f: (x) => (Math.abs(x) <= 3 ? -Math.sqrt(9 - x * x) : NaN) }] : [{ f: (x) => x * x - 3 }]} />,
        },
        {
          eyebrow: "Explicar; dominio",
          title: "Dominio: lo que no se puede hacer",
          say: "El dominio son los x para los que se puede calcular f(x). Se excluyen los que anulan un denominador o hacen negativo un radicando de índice par.",
          doubt: ["¿Y con logaritmos?", "Lo de dentro del logaritmo tiene que ser positivo."],
          text: [<Formula key="0" tex="f(x) = \dfrac{1}{x^2 - 4}" />, <p key="1">x² − 4 = 0 en x = ±2.</p>, <Formula key="2" tex="\operatorname{Dom} f = \mathbb{R} \setminus \{-2, 2\}" />],
          draw: (beat) => <Graph label="Gráfica de 1/(x² − 4)" fns={[{ f: safe((x) => 1 / (x * x - 4)) }]}>{(plot) => beat >= 1 && [-2, 2].map((v) => <line key={v} x1={plot.x(v)} x2={plot.x(v)} y1={plot.top} y2={plot.bottom} stroke={C.secant} strokeDasharray="5 4" pointerEvents="none" />)}</Graph>,
        },
        {
          eyebrow: "Explicar; raíces",
          title: "Dominio de una raíz",
          say: "Con raíz de índice par, el radicando tiene que ser mayor o igual que 0: se resuelve una inecuación.",
          doubt: ["¿Y la raíz cúbica?", "Existe para cualquier número: su dominio es ℝ."],
          text: [<Formula key="0" tex="f(x) = \sqrt{x + 3}" />, <Formula key="1" tex="x + 3 \geq 0 \;\Rightarrow\; x \geq -3" />, <Formula key="2" tex="\operatorname{Dom} f = [-3, +\infty)" />],
          draw: () => <Graph label="Gráfica de √(x + 3)" fns={[{ f: (x) => (x >= -3 ? Math.sqrt(x + 3) : NaN) }]} />,
        },
      ]}
      reto={{
        title: "dominio de √(6 − 2x)",
        say: "Construye en la recta el dominio de f(x) = √(6 − 2x): mueve los extremos y ábrelos o ciérralos.",
        hint: "6 − 2x ≥ 0.",
        lead: (
          <>
            Construye el <strong>dominio</strong> de f(x) = √(6 − 2x). Arrastra un extremo más allá del borde para llevarlo a ±∞ y toca su paréntesis para abrirlo o cerrarlo.
          </>
        ),
        draw: (s, set, ink) => (
          <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: dominio de una raíz">
            <IntervalLine iv={s.iv} y={150} color={ink} onChange={(iv) => set((st) => ({ ...st, iv }))} />
          </svg>
        ),
      }}
    />
  );
}

/* ── n1b-68 · Recorrido, simetrías y periodicidad ── */
type S68 = { left: number[]; checked: boolean };
export function F68Simetrias() {
  return (
    <FnLesson<S68>
      id="n1b-68"
      title="Recorrido, simetrías y periodicidad"
      initial={{ left: [0, 0, 0], checked: false }}
      validate={(raw) => {
        const s = (raw ?? {}) as Partial<S68>;
        return { left: [0, 1, 2].map((i) => Math.round(num(s.left?.[i], 0, -4, 4))), checked: s.checked === true };
      }}
      check={(s) => checkImpar(s.left)}
      theory={[
        {
          eyebrow: "Explicar; recorrido",
          title: "El recorrido",
          say: "El recorrido son los valores de y que alcanza la función: se leen en el eje vertical.",
          doubt: ["¿Cómo lo calculo?", "A menudo, dibujando la gráfica y mirando qué alturas toca."],
          text: [<p key="0">f(x) = x² − 2.</p>, <p key="1">Su valor más bajo es −2, en x = 0.</p>, <Formula key="2" tex="\operatorname{Im} f = [-2, +\infty)" />],
          draw: () => <Graph label="Gráfica de x² − 2" fns={[{ f: (x) => x * x - 2 }]} />,
        },
        {
          eyebrow: "Explicar; simetrías",
          title: "Funciones pares e impares",
          say: "Par: f(−x) = f(x), simétrica respecto al eje Y. Impar: f(−x) = −f(x), simétrica respecto al origen.",
          doubt: ["¿Tiene que ser una de las dos?", "No: la mayoría no es ni par ni impar."],
          text: [<p key="0">x² es par.</p>, <p key="1">x³ es impar.</p>, <p key="2">x² + x no es ni par ni impar.</p>],
          draw: (beat) => <Graph label="Función par e impar" fns={[{ f: [(x: number) => x * x - 2, (x: number) => (x * x * x) / 4, (x: number) => x * x + x - 2][Math.min(beat, 2)]! }]} />,
        },
        {
          eyebrow: "Explicar; periodicidad",
          title: "Funciones periódicas",
          say: "Una función es periódica de periodo T si se repite cada T unidades: f(x + T) = f(x).",
          doubt: ["¿Un ejemplo?", "sen x, con periodo 2π."],
          text: [<Formula key="0" tex="f(x + T) = f(x)" />, <p key="1">sen x tiene periodo 2π ≈ 6,28.</p>, <Note key="2" tone="green">Basta estudiarla en un periodo.</Note>],
          draw: () => <Graph label="Gráfica de 2 sen x" fns={[{ f: (x) => 2 * Math.sin(x) }]} />,
        },
      ]}
      reto={{
        title: "completa la función impar",
        say: "La mitad derecha está dibujada. Arrastra los tres puntos de la izquierda para que la función sea impar.",
        hint: "f(−x) = −f(x): refleja cada punto respecto al origen.",
        lead: (
          <>
            La parte derecha está fija. Sube o baja los <strong>tres puntos de la izquierda</strong> para que la función sea <strong>impar</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: función impar" x0={-4} x1={4} y0={-4} y1={4}>
            {(plot) => {
              const pts: [number, number][] = [...[3, 2, 1].map((k) => [-k, s.left[k - 1]!] as [number, number]), [0, 0], ...RIGHT68];
              return (
                <>
                  <polyline points={pts.map(([x, y]) => `${plot.x(x)},${plot.y(y)}`).join(" ")} fill="none" stroke={ink} strokeWidth={2} pointerEvents="none" />
                  {RIGHT68.map(([x, y]) => (
                    <circle key={x} cx={plot.x(x)} cy={plot.y(y)} r={5} fill={C.curve} pointerEvents="none" />
                  ))}
                  {[1, 2, 3].map((k) => (
                    <DraggablePoint
                      key={k}
                      x={plot.x(-k)}
                      y={plot.y(s.left[k - 1]!)}
                      label={`Punto en x = −${k}`}
                      color={ink}
                      step={unitY(plot)}
                      onMove={(_, my) => set((st) => ({ ...st, left: st.left.map((v, i) => (i === k - 1 ? Math.max(-4, Math.min(4, Math.round(plot.uny(my)))) : v)) }))}
                    />
                  ))}
                </>
              );
            }}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-69 · Cortes con los ejes y signo ── */
type S69 = { roots: number[]; signs: boolean[]; checked: boolean };
export function F69Signo() {
  return (
    <FnLesson<S69>
      id="n1b-69"
      title="Cortes con los ejes y signo"
      initial={{ roots: [-1, 1], signs: [false, false, false], checked: false }}
      validate={(raw) => {
        const s = (raw ?? {}) as Partial<S69>;
        return {
          roots: [-1, 1].map((fb, i) => Math.round(num(s.roots?.[i], fb, -5, 5))),
          signs: [0, 1, 2].map((i) => s.signs?.[i] === true),
          checked: s.checked === true,
        };
      }}
      check={(s) => checkSigno(s.roots, s.signs)}
      theory={[
        {
          eyebrow: "Explicar; cortes",
          title: "Dónde corta a los ejes",
          say: "Corte con el eje Y: el punto (0, f(0)). Cortes con el eje X: las soluciones de f(x) = 0.",
          doubt: ["¿Cuántos cortes con el eje Y?", "Como mucho uno: si hubiera dos, x = 0 tendría dos imágenes."],
          text: [<p key="0">f(x) = (x − 1)(x + 4)</p>, <p key="1">Eje Y: f(0) = −4, punto (0, −4).</p>, <p key="2">Eje X: x = 1 y x = −4.</p>],
          draw: (beat) => (
            <Graph label="Gráfica de (x − 1)(x + 4)" y0={-7} y1={5} fns={[{ f: (x) => (x - 1) * (x + 4) }]}>
              {(plot) => (
                <g pointerEvents="none">
                  {beat >= 1 && <circle cx={plot.x(0)} cy={plot.y(-4)} r={6} fill={C.point} />}
                  {beat >= 2 && [1, -4].map((v) => <circle key={v} cx={plot.x(v)} cy={plot.y(0)} r={6} fill={C.secant} />)}
                </g>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar; signo",
          title: "El signo entre cortes",
          say: "Entre dos cortes consecutivos con el eje X (y si la función es continua), el signo no cambia: basta probar un punto de cada tramo.",
          doubt: ["¿Y si toca sin cruzar?", "En una raíz doble la gráfica rebota: el signo no cambia."],
          text: [<p key="0">(x − 1)(x + 4): tramos (−∞, −4), (−4, 1) y (1, +∞).</p>, <p key="1">f(−5) = 6 &gt; 0; f(0) = −4 &lt; 0; f(2) = 6 &gt; 0.</p>, <Note key="2" tone="green">+, −, +.</Note>],
          draw: () => <Graph label="Signo por tramos" y0={-7} y1={5} fns={[{ f: (x) => (x - 1) * (x + 4) }]} />,
        },
        {
          eyebrow: "Explicar; tabla",
          title: "La tabla de signos",
          say: "Con los factores se hace una tabla: el signo del producto es el producto de los signos.",
          doubt: ["¿Para qué sirve?", "Para resolver inecuaciones y para dibujar la gráfica sin calcular muchos puntos."],
          text: [<p key="0">x − 1: −, −, +.</p>, <p key="1">x + 4: −, +, +.</p>, <p key="2">Producto: +, −, +.</p>],
          draw: () => <Graph label="Factores y producto" y0={-7} y1={5} fns={[{ f: (x) => x - 1, color: C.muted }, { f: (x) => x + 4, color: C.muted }, { f: (x) => (x - 1) * (x + 4) }]} />,
        },
      ]}
      reto={{
        title: "cortes y signo de x² − x − 6",
        say: "Coloca los dos cortes de x² − x − 6 con el eje X y marca el signo de cada tramo.",
        hint: "x² − x − 6 = (x + 2)(x − 3).",
        lead: (
          <>
            f(x) = <strong>x² − x − 6</strong>. Arrastra los dos <strong>cortes</strong> con el eje X y toca cada tramo para marcar su <strong>signo</strong>.
          </>
        ),
        draw: (s, set, ink, solved) => (
          <Graph label="Reto: cortes y signo" fns={solved ? [{ f: (x) => x * x - x - 6, color: C.tangent }] : []}>
            {(plot) => {
              const [r1, r2] = [...s.roots].sort((p, q) => p - q) as [number, number];
              const mids = [(-5 + r1) / 2, (r1 + r2) / 2, (r2 + 5) / 2];
              return (
                <>
                  {mids.map((m, i) => (
                    <Tap key={i} label={`Signo del tramo ${i + 1}`} pressed={s.signs[i]!} onTap={() => set((st) => ({ ...st, signs: st.signs.map((v, k) => (k === i ? !v : v)) }))}>
                      <rect x={plot.x(m) - 18} y={plot.y(2.6) - 18} width={36} height={36} rx={8} fill={s.signs[i] ? `${C.tangent}33` : `${C.secant}22`} stroke={s.signs[i] ? C.tangent : C.secant} strokeWidth={2} />
                      <text x={plot.x(m)} y={plot.y(2.6) + 7} textAnchor="middle" fontSize={22} fontWeight={700} fill={s.signs[i] ? C.tangent : C.secant}>
                        {s.signs[i] ? "+" : "−"}
                      </text>
                    </Tap>
                  ))}
                  {s.roots.map((r, i) => (
                    <DraggablePoint
                      key={i}
                      x={plot.x(r)}
                      y={plot.y(0)}
                      label={`Corte ${i + 1}`}
                      color={ink}
                      step={unitX(plot)}
                      onMove={(mx) => set((st) => ({ ...st, roots: st.roots.map((v, k) => (k === i ? Math.max(-5, Math.min(5, Math.round(plot.unx(mx)))) : v)) }))}
                    />
                  ))}
                </>
              );
            }}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-70 · Funciones racionales ── */
type S70 = { h: number; v: number; checked: boolean };
export function F70Racionales() {
  return (
    <FnLesson<S70>
      id="n1b-70"
      title="Funciones racionales"
      initial={{ h: -3, v: -2, checked: false }}
      validate={(raw) => {
        const s = (raw ?? {}) as Partial<S70>;
        return { h: Math.round(num(s.h, -3, -4, 4)), v: Math.round(num(s.v, -2, -4, 4)), checked: s.checked === true };
      }}
      check={(s) => checkAsintotas(s.h, s.v)}
      theory={[
        {
          eyebrow: "Explicar; hipérbola",
          title: "y = k/x",
          say: "La función y = k/x es una hipérbola con asíntotas en los ejes. Si k > 0, sus ramas están en el primer y el tercer cuadrante.",
          doubt: ["¿Por qué no corta los ejes?", "x = 0 no está en el dominio, y k/x nunca vale 0."],
          text: [<Formula key="0" tex="y = \dfrac{2}{x}" />, <p key="1">Asíntotas: x = 0 e y = 0.</p>, <Note key="2" tone="blue">Con k &lt; 0, las ramas pasan al segundo y cuarto cuadrante.</Note>],
          draw: (beat) => <Graph label="Gráfica de k/x" fns={[{ f: safe((x) => (beat >= 2 ? -2 : 2) / x) }]} />,
        },
        {
          eyebrow: "Explicar; traslación",
          title: "Trasladar: y = k/(x − h) + v",
          say: "Restar h a x desplaza la gráfica h unidades en horizontal; sumar v la sube v unidades. Las asíntotas pasan a x = h e y = v.",
          doubt: ["¿Por qué x − h va a la derecha?", "Porque el denominador se anula en x = h."],
          text: [<Formula key="0" tex="y = \dfrac{2}{x + 1} - 2" />, <p key="1">Asíntota vertical x = −1.</p>, <p key="2">Asíntota horizontal y = −2.</p>],
          draw: (beat) => (
            <Graph label="Hipérbola trasladada" fns={[{ f: safe((x) => 2 / (x + 1) - 2) }]}>
              {(plot) => (
                <g pointerEvents="none">
                  {beat >= 1 && <line x1={plot.x(-1)} x2={plot.x(-1)} y1={plot.top} y2={plot.bottom} stroke={C.secant} strokeDasharray="5 4" />}
                  {beat >= 2 && <line x1={plot.left} x2={plot.right} y1={plot.y(-2)} y2={plot.y(-2)} stroke={C.secant} strokeDasharray="5 4" />}
                </g>
              )}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar; reconocer",
          title: "Reconocer la hipérbola en (ax + b)/(cx + d)",
          say: "Dividiendo se escribe (ax + b)/(cx + d) como v + k/(x − h): así se leen las asíntotas.",
          doubt: ["¿Un atajo?", "Vertical: donde se anula el denominador. Horizontal: a/c."],
          text: [<Formula key="0" tex="\dfrac{x + 3}{x - 2}" />, <Formula key="1" tex="= 1 + \dfrac{5}{x - 2}" />, <p key="2">Asíntotas x = 2 e y = 1.</p>],
          draw: () => <Graph label="Gráfica de (x + 3)/(x − 2)" fns={[{ f: safe((x) => (x + 3) / (x - 2)) }]} />,
        },
      ]}
      reto={{
        title: "las asíntotas de (2x + 1)/(x − 1)",
        say: "Arrastra las dos rectas punteadas a las asíntotas de y = (2x + 1)/(x − 1). La gráfica aparecerá al acertar.",
        hint: "Divide: 2x + 1 = 2(x − 1) + 3.",
        lead: (
          <>
            Arrastra la recta <strong>vertical</strong> y la <strong>horizontal</strong> a las asíntotas de <strong>y = (2x + 1)/(x − 1)</strong>.
          </>
        ),
        draw: (s, set, ink, solved) => (
          <Graph label="Reto: asíntotas de una racional" fns={solved ? [{ f: safe((x) => (2 * x + 1) / (x - 1)), color: C.tangent }] : []}>
            {(plot) => (
              <>
                <line x1={plot.x(s.h)} x2={plot.x(s.h)} y1={plot.top} y2={plot.bottom} stroke={ink} strokeDasharray="6 4" strokeWidth={2} pointerEvents="none" />
                <line x1={plot.left} x2={plot.right} y1={plot.y(s.v)} y2={plot.y(s.v)} stroke={ink} strokeDasharray="6 4" strokeWidth={2} pointerEvents="none" />
                <DraggablePoint x={plot.x(s.h)} y={plot.y(-4.2)} label="Asíntota vertical" color={ink} step={unitX(plot)} onMove={(mx) => set((st) => ({ ...st, h: Math.max(-4, Math.min(4, Math.round(plot.unx(mx)))) }))} />
                <DraggablePoint x={plot.x(4.3)} y={plot.y(s.v)} label="Asíntota horizontal" color={ink} step={unitY(plot)} onMove={(_, my) => set((st) => ({ ...st, v: Math.max(-4, Math.min(4, Math.round(plot.uny(my)))) }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-71 · La función raíz ── */
type S71 = { x: number; y: number; checked: boolean };
export function F71Raiz() {
  return (
    <FnLesson<S71>
      id="n1b-71"
      title="La función raíz"
      initial={{ x: 0, y: 0, checked: false }}
      validate={(raw) => {
        const s = (raw ?? {}) as Partial<S71>;
        return { x: Math.round(num(s.x, 0, -4, 4)), y: Math.round(num(s.y, 0, -4, 4)), checked: s.checked === true };
      }}
      check={(s) => checkRaizTraslada(s.x, s.y)}
      theory={[
        {
          eyebrow: "Explicar; índice par",
          title: "Raíz de índice par",
          say: "f(x) = √x solo existe para x ≥ 0. Crece cada vez más despacio.",
          doubt: ["¿Por qué crece despacio?", "Para subir de 2 a 3 hay que pasar de x = 4 a x = 9."],
          text: [<Formula key="0" tex="f(x) = \sqrt x" />, <p key="1">Dominio [0, +∞), recorrido [0, +∞).</p>, <Note key="2" tone="blue">Es media parábola tumbada.</Note>],
          draw: () => <Graph label="Gráfica de √x" fns={[{ f: (x) => (x >= 0 ? Math.sqrt(x) : NaN) }]} />,
        },
        {
          eyebrow: "Explicar; índice impar",
          title: "Raíz de índice impar",
          say: "∛x existe para todo x, también para los negativos: ∛(−8) = −2.",
          doubt: ["¿Es impar?", "Sí: ∛(−x) = −∛x. Simétrica respecto al origen."],
          text: [<Formula key="0" tex="f(x) = \sqrt[3]{x}" />, <p key="1">Dominio y recorrido: ℝ.</p>, <Note key="2" tone="green">Es una función impar.</Note>],
          draw: () => <Graph label="Gráfica de la raíz cúbica" fns={[{ f: (x) => Math.cbrt(x) }]} />,
        },
        {
          eyebrow: "Explicar; traslación",
          title: "Dominio con traslación",
          say: "√(x − h) + k es √x desplazada h a la derecha y k hacia arriba: empieza en (h, k).",
          doubt: ["¿Y √(x + 3)?", "x + 3 = x − (−3): empieza en x = −3."],
          text: [<Formula key="0" tex="f(x) = \sqrt{x + 3} - 1" />, <p key="1">Empieza en (−3, −1).</p>, <p key="2">Dominio [−3, +∞), recorrido [−1, +∞).</p>],
          draw: () => <Graph label="Gráfica de √(x + 3) − 1" fns={[{ f: (x) => (x >= -3 ? Math.sqrt(x + 3) - 1 : NaN) }]} />,
        },
      ]}
      reto={{
        title: "y = √(x − 2) + 1",
        say: "Arrastra el punto donde empieza la curva hasta que sea la gráfica de y = √(x − 2) + 1.",
        hint: "Empieza donde lo de dentro de la raíz vale 0.",
        lead: (
          <>
            Arrastra el <strong>punto de inicio</strong> de la curva hasta que sea la gráfica de <strong>y = √(x − 2) + 1</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: trasladar la raíz" fns={[{ f: (x) => (x >= s.x ? Math.sqrt(x - s.x) + s.y : NaN), color: ink }]}>
            {(plot) => (
              <DraggablePoint
                x={plot.x(s.x)}
                y={plot.y(s.y)}
                label="Inicio de la curva"
                color={ink}
                step={Math.min(unitX(plot), unitY(plot))}
                onMove={(mx, my) => set((st) => ({ ...st, x: Math.max(-4, Math.min(4, Math.round(plot.unx(mx)))), y: Math.max(-4, Math.min(4, Math.round(plot.uny(my)))) }))}
              />
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-72 · Funciones exponencial y logarítmica ── */
type S72 = { i: number; checked: boolean };
export function F72Exponencial() {
  return (
    <FnLesson<S72>
      id="n1b-72"
      title="Funciones exponencial y logarítmica"
      initial={{ i: 1, checked: false }}
      validate={(raw) => {
        const s = (raw ?? {}) as Partial<S72>;
        return { i: Math.round(num(s.i, 1, 0, BASES.length - 1)), checked: s.checked === true };
      }}
      check={(s) => checkBase(BASES[s.i]!)}
      theory={[
        {
          eyebrow: "Explicar; exponencial",
          title: "La función exponencial y = aˣ",
          say: "Con a > 1 crece; con 0 < a < 1 decrece. Siempre pasa por (0, 1) y es positiva.",
          doubt: ["¿Por qué a ≠ 1?", "1ˣ = 1 siempre: sería una recta horizontal."],
          text: [<p key="0">y = 2ˣ: crece.</p>, <p key="1">y = (1/2)ˣ: decrece.</p>, <Note key="2" tone="blue">Las dos pasan por (0, 1) y tienen asíntota y = 0.</Note>],
          draw: (beat) => <Graph label="Exponenciales" y0={-1} y1={9} fns={[{ f: (x) => 2 ** x }, ...(beat >= 1 ? [{ f: (x: number) => 0.5 ** x, color: C.secant }] : [])]} />,
        },
        {
          eyebrow: "Explicar; logaritmo",
          title: "La función logarítmica y = logₐ x",
          say: "logₐ x es la inversa de aˣ: su gráfica es la reflejada respecto a y = x. Pasa por (1, 0).",
          doubt: ["¿Por qué solo x > 0?", "Porque aʸ siempre es positivo."],
          text: [<p key="0">y = log₂ x pasa por (1, 0), (2, 1) y (4, 2).</p>, <p key="1">Es la gráfica de 2ˣ reflejada en y = x.</p>, <Note key="2" tone="green">Asíntota vertical x = 0.</Note>],
          draw: () => <Graph label="2ˣ y log₂ x" y0={-5} y1={5} fns={[{ f: (x) => 2 ** x, color: C.muted }, { f: (x) => (x > 0.03 ? Math.log2(x) : NaN) }, { f: (x) => x, color: C.muted, dashed: true }]} />,
        },
        {
          eyebrow: "Explicar; resumen",
          title: "Dominio y recorrido",
          say: "aˣ: dominio ℝ, recorrido (0, +∞). logₐ x: dominio (0, +∞), recorrido ℝ. Se intercambian, como en toda inversa.",
          doubt: ["¿Y con traslaciones?", "Se mueven igual que cualquier gráfica: log₂(x − 1) empieza en x = 1."],
          text: [<p key="0">aˣ: Dom ℝ, Im (0, +∞).</p>, <p key="1">logₐ x: Dom (0, +∞), Im ℝ.</p>, <Note key="2" tone="blue">Dominio y recorrido se intercambian.</Note>],
          draw: () => <Graph label="log₂(x − 1)" fns={[{ f: (x) => (x > 1.03 ? Math.log2(x - 1) : NaN) }]} />,
        },
      ]}
      reto={{
        title: "por el punto (2, 9)",
        say: "Toca la base para cambiarla hasta que y = aˣ pase por el punto (2, 9).",
        hint: "a² = 9.",
        lead: (
          <>
            Toca la ficha de la <strong>base</strong> hasta que y = aˣ pase por el punto <strong>(2, 9)</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const a = BASES[s.i]!;
          return (
            <Graph label="Reto: base de la exponencial" y0={-1} y1={10} x0={-3} x1={4} fns={[{ f: (x) => a ** x, color: ink }]}>
              {(plot) => (
                <>
                  <circle cx={plot.x(2)} cy={plot.y(9)} r={7} fill="none" stroke={C.secant} strokeWidth={2.4} pointerEvents="none" />
                  <text x={plot.x(2) + 10} y={plot.y(9) + 4} fontSize={12} fontWeight={700} fill={C.secant} pointerEvents="none">
                    (2, 9)
                  </text>
                  <Tap label={`Base a = ${es(a)}`} pressed={false} onTap={() => set((st) => ({ ...st, i: (st.i + 1) % BASES.length }))}>
                    <rect x={plot.x(-2.8)} y={plot.y(9.6)} width={80} height={40} rx={10} fill="#fff" stroke={ink} strokeWidth={2.4} />
                    <text x={plot.x(-2.8) + 40} y={plot.y(9.6) + 26} textAnchor="middle" fontSize={17} fontWeight={700} fill={ink}>
                      {`a = ${es(a)}`}
                    </text>
                  </Tap>
                </>
              )}
            </Graph>
          );
        },
      }}
    />
  );
}
