"use client";

import { DraggablePoint, Formula, Note, type Plot } from "../primitives";
import { C } from "../kit";
import { num } from "../derivadas-1bach/shared";
import { Tap } from "../eso4a/probabilidad-dibujo";
import { FnLesson, Graph, safe, unitY } from "./FuncionesLessons";
import { B_VALUES, checkAbs, checkComposicion, checkInversa, checkMercado, checkSenoAB, es } from "./fun1b";

type P2 = [number, number];
const clampI = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, Math.round(v)));

/** Punto en coordenadas enteras: al arrastrar se redondea y cada flecha avanza una unidad en su eje. */
export function GridHandle2({ plot, p, label, color, box, onChange }: { plot: Plot; p: P2; label: string; color: string; box: [number, number, number, number]; onChange: (p: P2) => void }) {
  const [x0, x1, y0, y1] = box;
  return (
    <g
      onKeyDownCapture={(ev) => {
        const d: P2 | null = ev.key === "ArrowRight" ? [1, 0] : ev.key === "ArrowLeft" ? [-1, 0] : ev.key === "ArrowUp" ? [0, 1] : ev.key === "ArrowDown" ? [0, -1] : null;
        if (!d) return;
        ev.preventDefault();
        ev.stopPropagation();
        onChange([clampI(p[0] + d[0], x0, x1), clampI(p[1] + d[1], y0, y1)]);
      }}
    >
      <DraggablePoint x={plot.x(p[0])} y={plot.y(p[1])} label={label} color={color} step={8} onMove={(mx, my) => onChange([clampI(plot.unx(mx), x0, x1), clampI(plot.uny(my), y0, y1)])} />
    </g>
  );
}

/** Punto que solo sube o baja (valores enteros) en la abscisa `x`. */
export function VHandle({ plot, x, y, label, color, lo, hi, onChange }: { plot: Plot; x: number; y: number; label: string; color: string; lo: number; hi: number; onChange: (y: number) => void }) {
  return <DraggablePoint x={plot.x(x)} y={plot.y(y)} label={label} color={color} step={unitY(plot)} onMove={(_, my) => onChange(clampI(plot.uny(my), lo, hi))} />;
}

/* ── n1b-73 · Funciones trigonométricas ── */
type S73 = { A: number; bi: number; checked: boolean };
const TARGET73: P2[] = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => [(k * Math.PI) / 4, 2 * Math.sin((k * Math.PI) / 2)]);
export function F73Trigonometricas() {
  return (
    <FnLesson<S73>
      id="n1b-73"
      title="Funciones trigonométricas"
      initial={{ A: 1, bi: 1, checked: false }}
      validate={(raw) => {
        const s = (raw ?? {}) as Partial<S73>;
        return { A: clampI(num(s.A, 1, 1, 3), 1, 3), bi: clampI(num(s.bi, 1, 0, B_VALUES.length - 1), 0, B_VALUES.length - 1), checked: s.checked === true };
      }}
      check={(s) => checkSenoAB(s.A, B_VALUES[s.bi]!)}
      theory={[
        {
          eyebrow: "Explicar · gráficas",
          title: "Seno, coseno y tangente como funciones",
          say: "sen x y cos x oscilan entre −1 y 1 con periodo 2π. tg x tiene periodo π y asíntotas donde cos x = 0.",
          doubt: ["¿Por qué el coseno es el seno desplazado?", "cos x = sen(x + π/2): la misma onda, un cuarto de periodo antes."],
          text: [<p key="0">y = sen x: empieza en 0.</p>, <p key="1">y = cos x: empieza en 1.</p>, <Note key="2" tone="blue">Las dos tienen recorrido [−1, 1] y periodo 2π.</Note>],
          draw: (beat) => <Graph label="Seno y coseno" x0={0} x1={6.6} y0={-3.2} y1={3.2} fns={[{ f: Math.sin }, ...(beat >= 1 ? [{ f: Math.cos, color: C.secant }] : [])]} />,
        },
        {
          eyebrow: "Explicar · parámetros",
          title: "y = A·sen(Bx)",
          say: "A estira la gráfica en vertical: la amplitud es |A|. B la comprime en horizontal: el periodo es 2π/B.",
          doubt: ["¿Y con + C y + D?", "C la desplaza en horizontal y D en vertical."],
          text: [<p key="0">y = 3 sen x: amplitud 3.</p>, <p key="1">y = sen 2x: periodo 2π/2 = π.</p>, <Formula key="2" tex="T = \dfrac{2\pi}{B}" />],
          draw: (beat) => <Graph label="Amplitud y periodo" x0={0} x1={6.6} y0={-3.2} y1={3.2} fns={[{ f: Math.sin, color: C.muted }, { f: beat >= 1 ? (x: number) => Math.sin(2 * x) : (x: number) => 3 * Math.sin(x) }]} />,
        },
        {
          eyebrow: "Explicar · recorrido",
          title: "Amplitud, periodo y recorrido",
          say: "y = A sen(Bx) + D tiene recorrido [D − |A|, D + |A|].",
          doubt: ["¿Y la tangente?", "Su recorrido es todo ℝ: no está acotada."],
          text: [<p key="0">y = 2 sen x + 1.</p>, <p key="1">Oscila entre 1 − 2 = −1 y 1 + 2 = 3.</p>, <Formula key="2" tex="\operatorname{Im} = [-1, 3]" />],
          draw: () => <Graph label="Gráfica de 2 sen x + 1" x0={0} x1={6.6} y0={-3.2} y1={3.2} fns={[{ f: (x) => 2 * Math.sin(x) + 1 }]} />,
        },
      ]}
      reto={{
        title: "por los puntos marcados",
        say: "Sube o baja la cresta para cambiar la amplitud y toca la ficha para cambiar B, hasta que la curva pase por todos los puntos.",
        hint: "Los puntos llegan a 2 y se repiten cada π.",
        lead: (
          <>
            y = A·sen(Bx). Arrastra la <strong>cresta</strong> (amplitud) y toca <strong>B</strong> hasta que la curva pase por todos los puntos marcados.
          </>
        ),
        draw: (s, set, ink) => {
          const B = B_VALUES[s.bi]!;
          return (
            <Graph label="Reto: amplitud y periodo" x0={0} x1={6.6} y0={-3.2} y1={3.2} fns={[{ f: (x) => s.A * Math.sin(B * x), color: ink }]}>
              {(plot) => (
                <>
                  {TARGET73.map(([x, y]) => (
                    <circle key={x} cx={plot.x(x)} cy={plot.y(y)} r={6} fill="none" stroke={C.secant} strokeWidth={2} pointerEvents="none" />
                  ))}
                  <VHandle plot={plot} x={Math.PI / (2 * B)} y={s.A} label="Cresta de la onda" color={ink} lo={1} hi={3} onChange={(A) => set((st) => ({ ...st, A }))} />
                  <Tap label={`Valor de B = ${es(B)}`} pressed={false} onTap={() => set((st) => ({ ...st, bi: (st.bi + 1) % B_VALUES.length }))}>
                    <rect x={plot.right - 84} y={plot.top + 4} width={78} height={34} rx={9} fill="#fff" stroke={C.secant} strokeWidth={2.2} />
                    <text x={plot.right - 45} y={plot.top + 27} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.secant}>
                      {`B = ${es(B)}`}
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

/* ── n1b-74 · Funciones a trozos y valor absoluto ── */
type S74 = { v: P2; m: number; checked: boolean };
export function F74Trozos() {
  return (
    <FnLesson<S74>
      id="n1b-74"
      title="Funciones a trozos y valor absoluto"
      initial={{ v: [0, 0], m: 1, checked: false }}
      validate={(raw) => {
        const s = (raw ?? {}) as Partial<S74>;
        const v: P2 = Array.isArray(s.v) ? [clampI(num(s.v[0], 0, -4, 4), -4, 4), clampI(num(s.v[1], 0, -2, 4), -2, 4)] : [0, 0];
        return { v, m: clampI(num(s.m, 1, 1, 4), 1, 4), checked: s.checked === true };
      }}
      check={(s) => checkAbs(s.v[0], s.v[1], s.m)}
      theory={[
        {
          eyebrow: "Explicar · a trozos",
          title: "Una fórmula distinta en cada tramo",
          say: "Una función a trozos usa una expresión en cada intervalo. Para evaluarla, primero se mira en qué tramo está x.",
          doubt: ["¿Puede tener un salto?", "Sí, si los trozos no coinciden en el punto donde cambian."],
          text: [<Formula key="0" tex="f(x) = \begin{cases} x + 1 & x < 1 \\ 3 - x & x \geq 1 \end{cases}" />, <p key="1">f(0) = 1; f(1) = 2; f(4) = −1.</p>, <Note key="2" tone="blue">En x = 1 se usa el segundo trozo.</Note>],
          draw: () => <Graph label="Función a trozos" y0={-3} y1={5} fns={[{ f: (x) => (x < 1 ? x + 1 : NaN) }, { f: (x) => (x >= 1 ? 3 - x : NaN), color: C.secant }]} />,
        },
        {
          eyebrow: "Explicar · valor absoluto",
          title: "El valor absoluto de una función",
          say: "|f(x)| deja igual lo que está por encima del eje y refleja hacia arriba lo que está por debajo.",
          doubt: ["¿Puede ser negativa?", "No: |f(x)| ≥ 0 siempre."],
          text: [<p key="0">f(x) = x² − 4.</p>, <p key="1">|x² − 4|: el trozo entre −2 y 2 se refleja.</p>, <Note key="2" tone="green">Aparecen dos picos en x = ±2.</Note>],
          draw: (beat) => <Graph label="x² − 4 y su valor absoluto" y0={-4} y1={6} fns={[{ f: (x) => x * x - 4, color: beat >= 1 ? C.muted : C.curve }, ...(beat >= 1 ? [{ f: (x: number) => Math.abs(x * x - 4), color: C.point }] : [])]} />,
        },
        {
          eyebrow: "Explicar · a trozos",
          title: "Escribir |f| a trozos",
          say: "Se busca dónde f cambia de signo: allí cambia la fórmula.",
          doubt: ["¿Y |2x − 4|?", "2x − 4 ≥ 0 si x ≥ 2: vale 2x − 4 a la derecha y 4 − 2x a la izquierda."],
          text: [<Formula key="0" tex="|x - 2| = \begin{cases} 2 - x & x < 2 \\ x - 2 & x \geq 2 \end{cases}" />, <p key="1">Vértice en (2, 0).</p>, <Note key="2" tone="blue">Forma de V, con pendientes −1 y 1.</Note>],
          draw: () => <Graph label="Gráfica de |x − 2|" y0={-2} y1={6} fns={[{ f: (x) => Math.abs(x - 2) }]} />,
        },
      ]}
      reto={{
        title: "y = |2x − 4|",
        say: "Arrastra el vértice y el brazo derecho de la V hasta construir y = |2x − 4|.",
        hint: "|2x − 4| = 2|x − 2|.",
        lead: (
          <>
            Arrastra el <strong>vértice</strong> y la punta del <strong>brazo derecho</strong> hasta que la gráfica sea <strong>y = |2x − 4|</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: valor absoluto" y0={-2} y1={6} fns={[{ f: (x) => s.m * Math.abs(x - s.v[0]) + s.v[1], color: ink }]}>
            {(plot) => (
              <>
                <GridHandle2 plot={plot} p={s.v} label="Vértice" color={ink} box={[-4, 4, -2, 4]} onChange={(v) => set((st) => ({ ...st, v }))} />
                <VHandle plot={plot} x={s.v[0] + 1} y={s.v[1] + s.m} label="Brazo derecho" color={C.secant} lo={s.v[1] + 1} hi={s.v[1] + 4} onChange={(y) => set((st) => ({ ...st, m: y - st.v[1] }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-75 · Funciones de oferta y demanda ── */
type S75 = { d0: number; d5: number; e: P2; checked: boolean };
export function F75Mercado() {
  return (
    <FnLesson<S75>
      id="n1b-75"
      title="Funciones de oferta y demanda"
      initial={{ d0: 10, d5: 10, e: [2, 2], checked: false }}
      validate={(raw) => {
        const s = (raw ?? {}) as Partial<S75>;
        const e: P2 = Array.isArray(s.e) ? [clampI(num(s.e[0], 2, 0, 8), 0, 8), clampI(num(s.e[1], 2, 0, 16), 0, 16)] : [2, 2];
        return { d0: clampI(num(s.d0, 10, 0, 16), 0, 16), d5: clampI(num(s.d5, 10, 0, 16), 0, 16), e, checked: s.checked === true };
      }}
      check={(s) => checkMercado(s.d0, s.d5, s.e)}
      theory={[
        {
          eyebrow: "Explicar · oferta y demanda",
          title: "Oferta creciente, demanda decreciente",
          say: "Al subir el precio, los vendedores quieren vender más (oferta creciente) y los compradores, comprar menos (demanda decreciente).",
          doubt: ["¿Por qué el precio va en el eje vertical?", "Es la costumbre en economía: p en vertical y la cantidad q en horizontal."],
          text: [<p key="0">Oferta: p = 2q + 2.</p>, <p key="1">Demanda: p = 20 − 3q.</p>, <Note key="2" tone="blue">Una sube y la otra baja: se cortan una vez.</Note>],
          draw: (beat) => <Graph label="Oferta y demanda" x0={0} x1={8} y0={0} y1={22} xLabel="q" yLabel="p" fns={[{ f: (q) => 2 * q + 2 }, ...(beat >= 1 ? [{ f: (q: number) => 20 - 3 * q, color: C.secant }] : [])]} />,
        },
        {
          eyebrow: "Explicar · equilibrio",
          title: "Punto de equilibrio",
          say: "El equilibrio es el corte: al precio de equilibrio se ofrece exactamente lo que se demanda.",
          doubt: ["¿Y si el precio es mayor?", "Se ofrece más de lo que se compra: sobra producto y el precio tiende a bajar."],
          text: [<Formula key="0" tex="2q + 2 = 20 - 3q" />, <Formula key="1" tex="q = 3{,}6" />, <Formula key="2" tex="p = 9{,}2" />],
          draw: (beat) => (
            <Graph label="Equilibrio" x0={0} x1={8} y0={0} y1={22} xLabel="q" yLabel="p" fns={[{ f: (q) => 2 * q + 2 }, { f: (q) => 20 - 3 * q, color: C.secant }]}>
              {(plot) => beat >= 2 && <circle cx={plot.x(3.6)} cy={plot.y(9.2)} r={7} fill={C.point} pointerEvents="none" />}
            </Graph>
          ),
        },
        {
          eyebrow: "Explicar · interpretar",
          title: "Leer la gráfica",
          say: "Por encima del precio de equilibrio hay exceso de oferta; por debajo, exceso de demanda.",
          doubt: ["¿Qué es un precio máximo?", "El precio al que la demanda se hace 0: donde la recta de demanda corta el eje p."],
          text: [<p key="0">A p = 14: oferta q = 6, demanda q = 2. Sobra producto.</p>, <p key="1">A p = 5: oferta q = 1,5, demanda q = 5. Falta producto.</p>, <Note key="2" tone="green">El precio empuja hacia el equilibrio.</Note>],
          draw: () => (
            <Graph label="Excesos de oferta y de demanda" x0={0} x1={8} y0={0} y1={22} xLabel="q" yLabel="p" fns={[{ f: (q) => 2 * q + 2 }, { f: (q) => 20 - 3 * q, color: C.secant }]}>
              {(plot) => <line x1={plot.left} x2={plot.right} y1={plot.y(14)} y2={plot.y(14)} stroke={C.muted} strokeDasharray="5 4" pointerEvents="none" />}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "el equilibrio del mercado",
        say: "La oferta es p = q + 2. Dibuja la demanda (precio máximo 14, baja 2 por unidad) y coloca el punto de equilibrio.",
        hint: "Demanda p = 14 − 2q. Iguala con q + 2.",
        lead: (
          <>
            Oferta p = q + 2 (azul). Arrastra los dos puntos de la <strong>demanda</strong>: precio 14 cuando q = 0 y baja 2 por unidad. Después coloca el <strong>equilibrio</strong> E.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: oferta, demanda y equilibrio" x0={0} x1={8} y0={0} y1={16} xLabel="q" yLabel="p" fns={[{ f: (q) => q + 2 }, { f: (q) => s.d0 + ((s.d5 - s.d0) / 5) * q, color: C.secant }]}>
            {(plot) => (
              <>
                <VHandle plot={plot} x={0} y={s.d0} label="Demanda en q = 0" color={C.secant} lo={0} hi={16} onChange={(d0) => set((st) => ({ ...st, d0 }))} />
                <VHandle plot={plot} x={5} y={s.d5} label="Demanda en q = 5" color={C.secant} lo={0} hi={16} onChange={(d5) => set((st) => ({ ...st, d5 }))} />
                <GridHandle2 plot={plot} p={s.e} label="Equilibrio E" color={ink} box={[0, 8, 0, 16]} onChange={(e) => set((st) => ({ ...st, e }))} />
              </>
            )}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-76 · Operaciones y composición ── */
type S76 = { v: P2; checked: boolean };
export function F76Composicion() {
  return (
    <FnLesson<S76>
      id="n1b-76"
      title="Operaciones y composición de funciones"
      initial={{ v: [2, 3], checked: false }}
      validate={(raw) => {
        const s = (raw ?? {}) as Partial<S76>;
        return { v: Array.isArray(s.v) ? [clampI(num(s.v[0], 2, -4, 4), -4, 4), clampI(num(s.v[1], 3, -2, 5), -2, 5)] : [2, 3], checked: s.checked === true };
      }}
      check={(s) => checkComposicion(s.v)}
      theory={[
        {
          eyebrow: "Explicar · operaciones",
          title: "Suma, resta, producto y cociente",
          say: "Con dos funciones se opera punto a punto: (f + g)(x) = f(x) + g(x). El dominio es el común (y en el cociente, sin los ceros de g).",
          doubt: ["¿Y el dominio de f/g?", "El común, quitando los x en los que g(x) = 0."],
          text: [<p key="0">f(x) = x², g(x) = x − 1.</p>, <Formula key="1" tex="(f + g)(x) = x^2 + x - 1" />, <Formula key="2" tex="\left(\tfrac{f}{g}\right)(x) = \dfrac{x^2}{x - 1},\; x \neq 1" />],
          draw: (beat) => <Graph label="Suma de funciones" y0={-3} y1={7} fns={[{ f: (x) => x * x, color: C.muted }, { f: (x) => x - 1, color: C.muted }, ...(beat >= 1 ? [{ f: (x: number) => x * x + x - 1 }] : [])]} />,
        },
        {
          eyebrow: "Explicar · composición",
          title: "Composición: f∘g",
          say: "(f∘g)(x) = f(g(x)): primero se aplica g y al resultado se le aplica f.",
          doubt: ["¿Por qué se lee al revés?", "Porque g es la que actúa primero sobre x: está más cerca de x."],
          text: [<p key="0">f(x) = x², g(x) = x + 2.</p>, <p key="1">(f∘g)(1) = f(g(1)) = f(3) = 9.</p>, <Formula key="2" tex="(f \circ g)(x) = (x + 2)^2" />],
          draw: () => <Graph label="Gráfica de (x + 2)²" y0={-2} y1={8} fns={[{ f: (x) => x * x, color: C.muted }, { f: (x) => (x + 2) ** 2 }]} />,
        },
        {
          eyebrow: "Explicar · orden",
          title: "No es conmutativa",
          say: "En general f∘g ≠ g∘f: el orden cambia el resultado.",
          doubt: ["¿Nunca coinciden?", "A veces sí, por ejemplo con funciones inversas, pero no en general."],
          text: [<Formula key="0" tex="(g \circ f)(x) = x^2 + 2" />, <p key="1">(g∘f)(1) = g(1) = 3, mientras que (f∘g)(1) = 9.</p>, <Note key="2" tone="blue">Una parábola trasladada en horizontal y otra en vertical.</Note>],
          draw: () => <Graph label="f∘g y g∘f" y0={-2} y1={8} fns={[{ f: (x) => (x + 2) ** 2 }, { f: (x) => x * x + 2, color: C.secant }]} />,
        },
      ]}
      reto={{
        title: "la gráfica de f∘g",
        say: "f(x) = x² y g(x) = x + 2. Arrastra el vértice de la parábola hasta que sea la gráfica de f∘g.",
        hint: "(f∘g)(x) = f(x + 2).",
        lead: (
          <>
            f(x) = x² (gris) y g(x) = x + 2. Arrastra el <strong>vértice</strong> hasta que la parábola sea la gráfica de <strong>f∘g</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Graph label="Reto: composición" y0={-2} y1={8} fns={[{ f: (x) => x * x, color: C.muted }, { f: (x) => (x - s.v[0]) ** 2 + s.v[1], color: ink }]}>
            {(plot) => <GridHandle2 plot={plot} p={s.v} label="Vértice" color={ink} box={[-4, 4, -2, 5]} onChange={(v) => set((st) => ({ ...st, v }))} />}
          </Graph>
        ),
      }}
    />
  );
}

/* ── n1b-77 · La función inversa ── */
type S77 = { P: P2; Q: P2; checked: boolean };
export function F77Inversa() {
  return (
    <FnLesson<S77>
      id="n1b-77"
      title="La función inversa"
      initial={{ P: [0, 0], Q: [2, 2], checked: false }}
      validate={(raw) => {
        const s = (raw ?? {}) as Partial<S77>;
        const v = (x: unknown, fb: P2): P2 => (Array.isArray(x) ? [clampI(num(x[0], fb[0], -5, 5), -5, 5), clampI(num(x[1], fb[1], -5, 5), -5, 5)] : fb);
        return { P: v(s.P, [0, 0]), Q: v(s.Q, [2, 2]), checked: s.checked === true };
      }}
      check={(s) => checkInversa(s.P, s.Q)}
      theory={[
        {
          eyebrow: "Explicar · deshacer",
          title: "Deshacer lo que hizo f",
          say: "La inversa f⁻¹ deshace lo que hace f: si f(a) = b, entonces f⁻¹(b) = a.",
          doubt: ["¿Es 1/f?", "No: f⁻¹ no es el inverso de f(x), sino la función que deshace f."],
          text: [<p key="0">f(x) = 2x + 3: multiplica por 2 y suma 3.</p>, <p key="1">f⁻¹: resta 3 y divide entre 2.</p>, <Note key="2" tone="blue">f(1) = 5 y f⁻¹(5) = 1.</Note>],
          draw: () => <Graph label="f y su inversa" fns={[{ f: (x) => 2 * x + 3 }, { f: (x) => (x - 3) / 2, color: C.point }, { f: (x) => x, color: C.muted, dashed: true }]} />,
        },
        {
          eyebrow: "Explicar · cálculo",
          title: "Cómo se calcula",
          say: "Se escribe y = f(x), se despeja x y se intercambian los nombres de x e y.",
          doubt: ["¿Por qué intercambiar?", "Para escribir la inversa con x como variable, como cualquier función."],
          text: [<Formula key="0" tex="y = 2x + 3" />, <Formula key="1" tex="x = \dfrac{y - 3}{2}" />, <Formula key="2" tex="f^{-1}(x) = \dfrac{x - 3}{2}" />],
          draw: () => <Graph label="Gráfica de f" fns={[{ f: (x) => 2 * x + 3 }]} />,
        },
        {
          eyebrow: "Explicar · simetría",
          title: "Simetría respecto a y = x",
          say: "La gráfica de f⁻¹ es la de f reflejada en la recta y = x: el punto (a, b) pasa a (b, a).",
          doubt: ["¿Toda función tiene inversa?", "Solo si no repite valores (inyectiva). x² no la tiene en todo ℝ."],
          text: [<p key="0">(0, 3) está en f.</p>, <p key="1">(3, 0) está en f⁻¹.</p>, <Note key="2" tone="green">Se intercambian las coordenadas.</Note>],
          draw: () => (
            <Graph label="Reflejo en y = x" fns={[{ f: (x) => 2 * x + 3 }, { f: (x) => x, color: C.muted, dashed: true }]}>
              {(plot) => (
                <g pointerEvents="none">
                  <circle cx={plot.x(0)} cy={plot.y(3)} r={6} fill={C.curve} />
                  <circle cx={plot.x(3)} cy={plot.y(0)} r={6} fill={C.point} />
                </g>
              )}
            </Graph>
          ),
        },
      ]}
      reto={{
        title: "dos puntos de f⁻¹",
        say: "f(x) = 2x + 3. Coloca dos puntos distintos (coordenadas enteras) de la gráfica de su inversa.",
        hint: "Toma puntos de f y cambia el orden de las coordenadas: (0, 3) → (3, 0).",
        lead: (
          <>
            f(x) = 2x + 3 (azul). Arrastra <strong>P</strong> y <strong>Q</strong> a dos puntos de la gráfica de <strong>f⁻¹</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const both = s.P[0] !== s.Q[0];
          const m = both ? (s.Q[1] - s.P[1]) / (s.Q[0] - s.P[0]) : 0;
          return (
            <Graph label="Reto: puntos de la inversa" fns={[{ f: (x) => 2 * x + 3 }, { f: (x) => x, color: C.muted, dashed: true }, ...(both ? [{ f: safe((x: number) => s.P[1] + m * (x - s.P[0])), color: ink, dashed: true }] : [])]}>
              {(plot) => (
                <>
                  {[s.P, s.Q].map((p, i) => (
                    <circle key={i} cx={plot.x(p[0])} cy={plot.y(p[1])} r={4} fill={ink} pointerEvents="none" />
                  ))}
                  <GridHandle2 plot={plot} p={s.P} label="Punto P" color={ink} box={[-5, 5, -5, 5]} onChange={(P) => set((st) => ({ ...st, P }))} />
                  <GridHandle2 plot={plot} p={s.Q} label="Punto Q" color={ink} box={[-5, 5, -5, 5]} onChange={(Q) => set((st) => ({ ...st, Q }))} />
                </>
              )}
            </Graph>
          );
        },
      }}
    />
  );
}
