"use client";

import type { ReactNode } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { C } from "../kit";
import { FnLesson } from "./FuncionesLessons";
import { BLUE, RED, Svg, T, clamp } from "./ProbabilidadLessons";
import { Phi, binom, checkAproxima, checkCampana, checkCola, checkCritico, checkDensidad, checkSistematico, checkTipifica, es } from "./dist1b";

const X0 = 50,
  X1 = 450,
  BASE = 250;
/** Redondeo para que el SVG del servidor y el del navegador coincidan (evita avisos de hidratación). */
const r2 = (v: number) => Math.round(v * 100) / 100;
export const dens = (x: number, mu: number, s: number) => Math.exp(-(((x - mu) / s) ** 2) / 2) / (s * Math.sqrt(2 * Math.PI));

type Sc = { x: (v: number) => number; y: (d: number) => number; unx: (px: number) => number };
/** Campana N(μ, σ) dibujada entre xmin y xmax; `k` son píxeles por unidad de densidad. */
export function Normal({ mu, s, xmin, xmax, k, lo, hi, color = BLUE, ticks, fmt = (v: number) => es(v), dashed = false, axis = true, children }: { mu: number; s: number; xmin: number; xmax: number; k: number; lo?: number; hi?: number; color?: string; ticks?: number[]; fmt?: (v: number) => string; dashed?: boolean; axis?: boolean; children?: (sc: Sc) => ReactNode }) {
  const sc: Sc = { x: (v) => r2(X0 + ((v - xmin) / (xmax - xmin)) * (X1 - X0)), y: (d) => r2(BASE - d * k), unx: (px) => xmin + ((px - X0) / (X1 - X0)) * (xmax - xmin) };
  const N = 160;
  const pts = Array.from({ length: N + 1 }, (_, i) => xmin + ((xmax - xmin) * i) / N);
  const a = lo ?? xmin;
  const b = hi ?? xmax;
  const fill = lo !== undefined || hi !== undefined ? pts.filter((v) => v >= a && v <= b) : [];
  return (
    <g>
      <g pointerEvents="none">
        {fill.length > 1 && <path d={`M${sc.x(fill[0]!)},${BASE} ${fill.map((v) => `L${sc.x(v)},${sc.y(dens(v, mu, s))}`).join(" ")} L${sc.x(fill[fill.length - 1]!)},${BASE} Z`} fill={`${color}33`} />}
        <path d={pts.map((v, i) => `${i ? "L" : "M"}${sc.x(v)},${sc.y(dens(v, mu, s))}`).join(" ")} fill="none" stroke={color} strokeWidth={2.6} strokeDasharray={dashed ? "6 5" : undefined} />
        {axis && (
          <>
            <line x1={X0} x2={X1} y1={BASE} y2={BASE} stroke={C.muted} strokeWidth={1.6} />
            {(ticks ?? []).map((t) => (
              <g key={t}>
                <line x1={sc.x(t)} x2={sc.x(t)} y1={BASE - 4} y2={BASE + 4} stroke={C.muted} />
                <T x={sc.x(t)} y={BASE + 18} size={11} color={C.muted}>
                  {fmt(t)}
                </T>
              </g>
            ))}
          </>
        )}
      </g>
      {children?.(sc)}
    </g>
  );
}

/* ── n1b-136 · Variables continuas y función de densidad ── */
type S136 = { h: number; checked: boolean };
const UX136 = (v: number) => 80 + v * 80;
const UY136 = (d: number) => 250 - d * 400;
export function N136Densidad() {
  return (
    <FnLesson<S136>
      id="n1b-136"
      title="Variables continuas y función de densidad"
      initial={{ h: 2, checked: false }}
      validate={(raw) => ({ h: clamp((raw as Partial<S136>)?.h, 2, 1, 10), checked: (raw as Partial<S136>)?.checked === true })}
      check={(s) => checkDensidad(s.h)}
      theory={[
        {
          eyebrow: "Explicar · continua",
          title: "Cuando los valores forman un continuo",
          say: "La estatura o un tiempo de espera pueden tomar cualquier valor de un intervalo. Se describen con una función de densidad: la probabilidad es un área.",
          doubt: ["¿Qué condiciones cumple?", "f(x) ≥ 0 y el área total bajo la curva vale 1."],
          text: [<p key="0">f(x) ≥ 0.</p>, <p key="1">Área total = 1.</p>, <p key="2">P(a ≤ X ≤ b) = área entre a y b.</p>],
          draw: (beat) => (
            <Svg label="Densidad y área entre dos valores">
              <Normal mu={0} s={1} xmin={-3.5} xmax={3.5} k={420} lo={beat >= 2 ? -0.5 : undefined} hi={beat >= 2 ? 1.2 : undefined} ticks={[-3, -2, -1, 0, 1, 2, 3]} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · uniforme",
          title: "El autobús que no llega",
          say: "Si la espera es igual de probable en todo [0, 10], la densidad es constante: 0,1. Una probabilidad es el área de un rectángulo.",
          doubt: ["¿Por qué 0,1?", "Base 10 por altura h tiene que dar 1."],
          text: [<p key="0">f(x) = 0,1 en [0, 10].</p>, <Formula key="1" tex="P(2 \le X \le 5) = 3 \cdot 0{,}1 = 0{,}3" />, <Note key="2" tone="blue">Área = base · altura.</Note>],
          draw: (beat) => (
            <Svg label="Densidad uniforme del autobús">
              <g pointerEvents="none">
                <line x1={40} x2={450} y1={250} y2={250} stroke={C.muted} />
                <rect x={40} y={150} width={400} height={100} fill={`${BLUE}22`} stroke={BLUE} strokeWidth={2} />
                {beat >= 1 && <rect x={120} y={150} width={120} height={100} fill={`${C.point}55`} stroke={C.point} strokeWidth={2} />}
                {[0, 2, 5, 10].map((t) => (
                  <T key={t} x={40 + t * 40} y={268} size={11} color={C.muted}>{t}</T>
                ))}
                <T x={30} y={154} anchor="end" size={11} color={C.muted}>0,1</T>
              </g>
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · un punto",
          title: "Un punto no tiene área",
          say: "En una variable continua, P(X = a) = 0: un segmento no tiene área. Por eso da igual poner ≤ o <.",
          doubt: ["¿Entonces no puede pasar?", "Puede pasar; su probabilidad es 0 porque hay infinitos valores posibles."],
          text: [<Formula key="0" tex="P(X = 3) = 0" />, <Formula key="1" tex="P(2 \le X \le 5) = P(2 < X < 5)" />, <p key="2">Solo los intervalos tienen probabilidad.</p>],
          draw: () => (
            <Svg label="Un valor concreto en la densidad uniforme">
              <g pointerEvents="none">
                <line x1={40} x2={450} y1={250} y2={250} stroke={C.muted} />
                <rect x={40} y={150} width={400} height={100} fill={`${BLUE}22`} stroke={BLUE} strokeWidth={2} />
                <line x1={160} x2={160} y1={150} y2={250} stroke={RED} strokeWidth={3} />
                <T x={160} y={140} bold color={RED}>X = 3</T>
              </g>
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "una densidad válida en [0, 4]",
        say: "La variable toma valores en [0, 4] con densidad constante. Sube o baja la altura hasta que sea una función de densidad.",
        hint: "El área total, base por altura, tiene que ser 1.",
        lead: (
          <>
            Densidad constante en <strong>[0, 4]</strong>. Arrastra la <strong>altura</strong> hasta que sea una función de densidad.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: densidad uniforme" group>
            <g pointerEvents="none">
              <line x1={40} x2={440} y1={250} y2={250} stroke={C.muted} />
              <line x1={80} x2={80} y1={40} y2={250} stroke={C.muted} />
              {[0.1, 0.2, 0.3, 0.4, 0.5].map((v) => (
                <g key={v}>
                  <line x1={80} x2={420} y1={UY136(v)} y2={UY136(v)} stroke="#e3e9f2" />
                  <T x={74} y={UY136(v) + 4} anchor="end" size={11} color={C.muted}>{es(v)}</T>
                </g>
              ))}
              {[0, 1, 2, 3, 4].map((t) => (
                <T key={t} x={UX136(t)} y={268} size={11} color={C.muted}>{t}</T>
              ))}
              <rect x={UX136(0)} y={UY136(s.h / 20)} width={UX136(4) - UX136(0)} height={250 - UY136(s.h / 20)} fill={`${ink}33`} stroke={ink} strokeWidth={2} />
              <T x={240} y={30} bold color={ink}>{`h = ${es(s.h / 20)} · área = 4 · ${es(s.h / 20)} = ${es((4 * s.h) / 20)}`}</T>
            </g>
            <DraggablePoint x={UX136(2)} y={UY136(s.h / 20)} label="Altura de la densidad" color={ink} step={20} onMove={(_, my) => set((q) => ({ ...q, h: clamp((250 - my) / 20, q.h, 1, 10) }))} />
          </Svg>
        ),
      }}
    />
  );
}

/* ── n1b-137 · La distribución normal ── */
type S137 = { mu: number; s2: number; checked: boolean };
export function N137Normal() {
  return (
    <FnLesson<S137>
      id="n1b-137"
      title="La distribución normal"
      initial={{ mu: -2, s2: 2, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S137>;
        return { mu: clamp(r.mu, -2, -4, 4), s2: clamp(r.s2, 2, 1, 6), checked: r.checked === true };
      }}
      check={(s) => checkCampana(s.mu, s.s2)}
      theory={[
        {
          eyebrow: "Explicar · campana",
          title: "La campana de Gauss",
          say: "X ~ N(μ, σ) tiene densidad en forma de campana: simétrica respecto de μ, con los puntos de inflexión en μ ± σ.",
          doubt: ["¿Media, mediana y moda?", "Coinciden las tres en μ."],
          text: [<p key="0">Eje de simetría y máximo: x = μ.</p>, <p key="1">Puntos de inflexión: μ ± σ.</p>, <p key="2">Área total: 1.</p>],
          draw: (beat) => (
            <Svg label="Campana de Gauss">
              <Normal mu={0} s={1} xmin={-4} xmax={4} k={420} ticks={[-3, -2, -1, 0, 1, 2, 3]}>
                {(sc) => (
                  <g pointerEvents="none">
                    {beat >= 1 && <line x1={sc.x(0)} x2={sc.x(0)} y1={sc.y(dens(0, 0, 1))} y2={BASE} stroke={C.point} strokeDasharray="5 4" strokeWidth={2} />}
                    {beat >= 2 &&
                      [-1, 1].map((v) => <circle key={v} cx={sc.x(v)} cy={sc.y(dens(v, 0, 1))} r={6} fill={C.secant} />)}
                  </g>
                )}
              </Normal>
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · parámetros",
          title: "Efecto de μ y σ",
          say: "μ desplaza la campana; σ la ensancha. Como el área es siempre 1, una campana más ancha es también más baja.",
          doubt: ["¿Y si σ es pequeña?", "Los valores se concentran cerca de μ: campana estrecha y alta."],
          text: [<p key="0">N(0, 1).</p>, <p key="1">N(0, 2): más ancha y baja.</p>, <p key="2">N(2, 0,7): desplazada y estrecha.</p>],
          draw: (beat) => (
            <Svg label="Campanas con distinta media y desviación">
              <Normal mu={0} s={1} xmin={-5} xmax={5} k={320} ticks={[-4, -2, 0, 2, 4]} />
              {beat >= 1 && <Normal mu={0} s={2} xmin={-5} xmax={5} k={320} color={RED} axis={false} />}
              {beat >= 2 && <Normal mu={2} s={0.7} xmin={-5} xmax={5} k={320} color={C.tangent} axis={false} />}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · 68-95-99,7",
          title: "La regla 68-95-99,7",
          say: "En cualquier normal, a una σ de la media está el 68 % de los valores; a dos, el 95 %; a tres, el 99,7 %.",
          doubt: ["¿Y P(X < μ)?", "0,5: la campana es simétrica."],
          text: [<p key="0">μ ± σ: 68 %.</p>, <p key="1">μ ± 2σ: 95 %.</p>, <p key="2">μ ± 3σ: 99,7 %.</p>],
          draw: (beat) => (
            <Svg label="Regla 68-95-99,7">
              <Normal mu={0} s={1} xmin={-4} xmax={4} k={420} lo={-(beat + 1)} hi={beat + 1} color={C.point} ticks={[-3, -2, -1, 0, 1, 2, 3]} />
              <T x={250} y={40} bold color={C.point}>{["68 %", "95 %", "99,7 %"][Math.min(beat, 2)]}</T>
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "copiar una campana",
        say: "La campana gris es una normal. Mueve el máximo (μ) y el punto de inflexión de la derecha (μ + σ) hasta que tu campana coincida con ella.",
        hint: "El punto de inflexión es donde la curva pasa de cóncava a convexa; está a σ del eje.",
        lead: (
          <>
            Mueve el <strong>máximo</strong> y el <strong>punto de inflexión</strong> hasta que tu campana coincida con la <strong>gris</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const sd = s.s2 / 2;
          return (
            <Svg label="Reto: parámetros de la normal" group>
              <Normal mu={1} s={1.5} xmin={-6} xmax={6} k={200} color={C.muted} dashed ticks={[-6, -4, -2, 0, 2, 4, 6]} />
              <Normal mu={s.mu} s={sd} xmin={-6} xmax={6} k={200} color={ink} axis={false}>
                {(sc) => (
                  <>
                    <T x={240} y={34} bold color={ink}>{`N(${es(s.mu)}; ${es(sd)})`}</T>
                    <DraggablePoint x={sc.x(s.mu)} y={sc.y(dens(s.mu, s.mu, sd))} label="Máximo de la campana" color={ink} step={sc.x(1) - sc.x(0)} onMove={(mx) => set((q) => ({ ...q, mu: clamp(Math.round(sc.unx(mx)), q.mu, -4, 4) }))} />
                    <DraggablePoint x={sc.x(s.mu + sd)} y={sc.y(dens(s.mu + sd, s.mu, sd))} label="Punto de inflexión" color={C.secant} step={(sc.x(1) - sc.x(0)) / 2} onMove={(mx) => set((q) => ({ ...q, s2: clamp(Math.round(2 * (sc.unx(mx) - q.mu)), q.s2, 1, 6) }))} />
                  </>
                )}
              </Normal>
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n1b-138 · La normal estándar y su tabla ── */
type S138 = { z: number; checked: boolean };
const TABLE = [0, 0.5, 1, 1.5, 2].map((z) => [z, Phi(z)] as const);
export function N138Tabla() {
  return (
    <FnLesson<S138>
      id="n1b-138"
      title="La normal estándar y su tabla"
      initial={{ z: 0, checked: false }}
      validate={(raw) => ({ z: clamp((raw as Partial<S138>)?.z, 0, -30, 30), checked: (raw as Partial<S138>)?.checked === true })}
      check={(s) => checkCola(s.z)}
      theory={[
        {
          eyebrow: "Explicar · tabla",
          title: "N(0, 1): la normal tabulada",
          say: "El área bajo la campana no tiene fórmula sencilla. Se tabula una sola normal, la estándar Z ~ N(0, 1): la tabla da Φ(z) = P(Z ≤ z).",
          doubt: ["¿Cómo se lee?", "Fila con las unidades y décimas de z, columna con las centésimas."],
          text: [<Formula key="0" tex="\Phi(z) = P(Z \le z)" />, <p key="1">z = 1,46: fila 1,4 y columna 0,06.</p>, <Formula key="2" tex="\Phi(1) = 0{,}8413" />],
          draw: (beat) => (
            <Svg label="Área a la izquierda de z">
              <Normal mu={0} s={1} xmin={-3.5} xmax={3.5} k={420} hi={beat >= 2 ? 1 : 0} ticks={[-3, -2, -1, 0, 1, 2, 3]} />
              <g pointerEvents="none">
                {TABLE.map(([z, p], i) => (
                  <T key={z} x={370} y={40 + i * 18} size={11} anchor="start" color={C.muted}>{`Φ(${es(z)}) = ${es(p, 4)}`}</T>
                ))}
              </g>
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · colas",
          title: "Cola derecha y valores negativos",
          say: "P(Z > z) = 1 − Φ(z). Por simetría, P(Z < −z) = P(Z > z): la tabla solo trae valores positivos.",
          doubt: ["¿P(Z < −1,24)?", "1 − Φ(1,24) = 1 − 0,8925 = 0,1075."],
          text: [<Formula key="0" tex="P(Z > 1) = 1 - 0{,}8413 = 0{,}1587" />, <Formula key="1" tex="P(Z < -1) = P(Z > 1)" />, <Note key="2" tone="blue">Las dos colas son iguales.</Note>],
          draw: (beat) => (
            <Svg label="Las dos colas de la normal estándar">
              <Normal mu={0} s={1} xmin={-3.5} xmax={3.5} k={420} lo={1} color={C.point} ticks={[-3, -2, -1, 0, 1, 2, 3]} />
              {beat >= 1 && <Normal mu={0} s={1} xmin={-3.5} xmax={3.5} k={420} hi={-1} color={C.secant} axis={false} />}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · intervalos",
          title: "Entre dos valores",
          say: "P(a < Z < b) = Φ(b) − Φ(a): el área hasta b menos el área hasta a.",
          doubt: ["¿Y un intervalo simétrico?", "P(−k < Z < k) = 2Φ(k) − 1."],
          text: [<Formula key="0" tex="P(0{,}5 < Z < 1{,}5)" />, <Formula key="1" tex="= 0{,}9332 - 0{,}6915" />, <Formula key="2" tex="= 0{,}2417" />],
          draw: () => (
            <Svg label="Área entre 0,5 y 1,5">
              <Normal mu={0} s={1} xmin={-3.5} xmax={3.5} k={420} lo={0.5} hi={1.5} color={C.point} ticks={[-3, -2, -1, 0, 1, 2, 3]} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "una cola de 0,1587",
        say: "Mueve z hasta que el área sombreada, P(Z > z), sea 0,1587.",
        hint: "P(Z > z) = 1 − Φ(z): busca en la tabla Φ(z) = 0,8413.",
        lead: (
          <>
            Arrastra <strong>z</strong> hasta que la cola derecha <strong>P(Z &gt; z) = 0,1587</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: cola de la normal estándar" group>
            <Normal mu={0} s={1} xmin={-3.5} xmax={3.5} k={420} lo={s.z / 10} color={ink} ticks={[-3, -2, -1, 0, 1, 2, 3]}>
              {(sc) => (
                <>
                  <T x={240} y={34} bold color={ink}>{`z = ${es(s.z / 10)} · P(Z > z) ≈ ${es(1 - Phi(s.z / 10), 4)}`}</T>
                  <DraggablePoint x={sc.x(s.z / 10)} y={BASE} label="Valor de z" color={ink} step={(sc.x(1) - sc.x(0)) / 10} onMove={(mx) => set((q) => ({ ...q, z: clamp(Math.round(sc.unx(mx) * 10), q.z, -30, 30) }))} />
                </>
              )}
            </Normal>
          </Svg>
        ),
      }}
    />
  );
}

/* ── n1b-139 · Tipificación ── */
type S139 = { x: number; checked: boolean };
export function N139Tipificacion() {
  return (
    <FnLesson<S139>
      id="n1b-139"
      title="Tipificación: probabilidades en cualquier normal"
      initial={{ x: 100, checked: false }}
      validate={(raw) => ({ x: clamp((raw as Partial<S139>)?.x, 100, 70, 130), checked: (raw as Partial<S139>)?.checked === true })}
      check={(s) => checkTipifica(s.x)}
      theory={[
        {
          eyebrow: "Explicar · tipificar",
          title: "De N(μ, σ) a N(0, 1)",
          say: "Z = (X − μ)/σ traslada y reescala la campana sin cambiar las áreas. Así cualquier normal se calcula con la tabla de la N(0, 1).",
          doubt: ["¿Qué mide z?", "Cuántas desviaciones típicas está x por encima o por debajo de la media."],
          text: [<Formula key="0" tex="Z = \dfrac{X - \mu}{\sigma}" />, <p key="1">Estaturas N(180, 15): x = 190.</p>, <Formula key="2" tex="z = \tfrac{190 - 180}{15} \approx 0{,}67" />],
          draw: (beat) => (
            <Svg label="Dos escalas: X y Z">
              <Normal mu={180} s={15} xmin={135} xmax={225} k={6300} lo={beat >= 1 ? 190 : undefined} color={C.point} ticks={[150, 165, 180, 195, 210]} />
              {beat >= 2 && (
                <g pointerEvents="none">
                  {[-2, -1, 0, 1, 2].map((z) => (
                    <T key={z} x={X0 + ((180 + 15 * z - 135) / 90) * 400} y={292} size={11} bold color={C.point}>{`z = ${z}`}</T>
                  ))}
                </g>
              )}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · calcular",
          title: "Una probabilidad en cualquier normal",
          say: "Se tipifica cada extremo y se usa la tabla. Más de 190 cm en N(180, 15) es la cola de z = 0,67.",
          doubt: ["¿Y un intervalo?", "Se tipifican los dos extremos: P(5 < X < 6) en N(5,7; 1,1) es P(−0,64 < Z < 0,27)."],
          text: [<Formula key="0" tex="P(X > 190) = P(Z > 0{,}67)" />, <Formula key="1" tex="= 1 - 0{,}7486" />, <p key="2">≈ 0,2514: uno de cada cuatro.</p>],
          draw: () => (
            <Svg label="Cola de las estaturas">
              <Normal mu={180} s={15} xmin={135} xmax={225} k={6300} lo={190} color={C.point} ticks={[150, 165, 180, 195, 210]} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · problema inverso",
          title: "De la probabilidad al valor",
          say: "Si se conoce la probabilidad, se busca z en el interior de la tabla y se deshace la tipificación: x = μ + z σ.",
          doubt: ["¿Y si no está exacta?", "Se toma la más cercana, o se interpola."],
          text: [<p key="0">N(100, 10); aprueba el 20 % mejor.</p>, <p key="1">Φ(z₀) = 0,80 → z₀ ≈ 0,84.</p>, <Formula key="2" tex="x = 100 + 0{,}84 \cdot 10 \approx 108" />],
          draw: () => (
            <Svg label="El 20 por ciento mejor">
              <Normal mu={100} s={10} xmin={70} xmax={130} k={4200} lo={108.4} color={C.point} ticks={[70, 80, 90, 100, 110, 120, 130]} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "la nota del 15,87 % mejor",
        say: "Las notas siguen una N(100, 10). Mueve la nota de corte hasta que por encima quede el 15,87 % de los opositores.",
        hint: "0,1587 = P(Z > 1). Después, x = μ + zσ.",
        lead: (
          <>
            Notas: <strong>N(100, 10)</strong>. Arrastra la <strong>nota de corte</strong> hasta que por encima quede el <strong>15,87 %</strong>.
          </>
        ),
        draw: (s, set, ink) => (
          <Svg label="Reto: tipificación" group>
            <Normal mu={100} s={10} xmin={70} xmax={130} k={4200} lo={s.x} color={ink} ticks={[70, 80, 90, 100, 110, 120, 130]}>
              {(sc) => (
                <>
                  <T x={240} y={34} bold color={ink}>{`x = ${s.x} · z = ${es((s.x - 100) / 10)} · por encima ≈ ${es((1 - Phi((s.x - 100) / 10)) * 100, 2)} %`}</T>
                  <DraggablePoint x={sc.x(s.x)} y={BASE} label="Nota de corte" color={ink} step={sc.x(1) - sc.x(0)} onMove={(mx) => set((q) => ({ ...q, x: clamp(Math.round(sc.unx(mx)), q.x, 70, 130) }))} />
                </>
              )}
            </Normal>
          </Svg>
        ),
      }}
    />
  );
}

/* ── n1b-140 · Aproximación de la binomial por la normal ── */
type S140 = { mu: number; s2: number; checked: boolean };
const B36 = Array.from({ length: 37 }, (_, k) => binom(36, k) / 2 ** 36);
export function N140Aproximacion() {
  const hist = (sc: Sc, probs: number[], from: number, to: number, color: string) => (
    <g pointerEvents="none">
      {probs.map((q, k) =>
        k >= from && k <= to ? <rect key={k} x={sc.x(k - 0.5)} y={sc.y(q)} width={sc.x(1) - sc.x(0)} height={BASE - sc.y(q)} fill={`${color}33`} stroke={color} strokeWidth={1} /> : null,
      )}
    </g>
  );
  const pmf = (n: number, p: number) => Array.from({ length: n + 1 }, (_, k) => binom(n, k) * p ** k * (1 - p) ** (n - k));
  return (
    <FnLesson<S140>
      id="n1b-140"
      title="Aproximación de la binomial por la normal"
      initial={{ mu: 12, s2: 10, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S140>;
        return { mu: clamp(r.mu, 12, 8, 28), s2: clamp(r.s2, 10, 5, 12), checked: r.checked === true };
      }}
      check={(s) => checkAproxima(s.mu, s.s2)}
      theory={[
        {
          eyebrow: "Explicar · campana",
          title: "De las barras a la campana",
          say: "Si n es grande, el histograma de una B(n, p) tiene forma de campana. Se aproxima por la normal con su misma media y desviación.",
          doubt: ["¿Cuándo es fiable?", "Cuando npq ≥ 9."],
          text: [<Formula key="0" tex="B(n, p) \approx N\left(np,\ \sqrt{npq}\right)" />, <p key="1">Condición: npq ≥ 9.</p>, <p key="2">B(36; 0,5): npq = 9.</p>],
          draw: (beat) => (
            <Svg label="Binomial y normal">
              <Normal mu={18} s={3} xmin={6} xmax={30} k={1300} color={beat >= 1 ? RED : "transparent"} ticks={[6, 12, 18, 24, 30]}>
                {(sc) => hist(sc, B36, 6, 30, BLUE)}
              </Normal>
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · continuidad",
          title: "Corrección de continuidad",
          say: "Cada valor entero de la binomial es una barra de anchura 1: en la normal se amplía 0,5 por cada lado.",
          doubt: ["¿P(X ≤ 49)?", "Se aproxima por P(X' < 49,5)."],
          text: [<Formula key="0" tex="P(a \le X \le b) \approx P(a - 0{,}5 < X' < b + 0{,}5)" />, <p key="1">Una barra va de k − 0,5 a k + 0,5.</p>, <Note key="2" tone="blue">Sin la corrección se pierde media barra en cada extremo.</Note>],
          draw: () => (
            <Svg label="Corrección de continuidad">
              <Normal mu={18} s={3} xmin={6} xmax={30} k={1300} lo={19.5} hi={22.5} color={RED} ticks={[6, 12, 18, 24, 30]}>
                {(sc) => hist(sc, B36, 20, 22, C.point)}
              </Normal>
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · overbooking",
          title: "Un ejemplo: overbooking",
          say: "Se venden 270 billetes para 260 plazas y el 5 % no se presenta. Los que llegan siguen B(270; 0,95) ≈ N(256,5; 3,58).",
          doubt: ["¿Qué probabilidad hay de que sobren pasajeros?", "P(X > 260,5) = P(Z > 1,12) ≈ 0,13."],
          text: [<p key="0">npq ≈ 12,8 ≥ 9.</p>, <Formula key="1" tex="P(X > 260{,}5) = P(Z > 1{,}12)" />, <p key="2">≈ 13 % de los vuelos.</p>],
          draw: () => (
            <Svg label="Pasajeros que se presentan">
              <Normal mu={256.5} s={3.58} xmin={244} xmax={270} k={1100} lo={260.5} color={RED} ticks={[245, 250, 255, 260, 265, 270]}>
                {(sc) => hist(sc, pmf(270, 0.95), 244, 270, BLUE)}
              </Normal>
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "la normal que aproxima B(36; 0,5)",
        say: "Las barras son la B(36; 0,5). Mueve el máximo y el punto de inflexión de la campana hasta que la aproxime: misma media y misma desviación.",
        hint: "μ = np y σ = √(npq).",
        lead: (
          <>
            Barras: <strong>B(36; 0,5)</strong>. Mueve el <strong>máximo</strong> y el <strong>punto de inflexión</strong> de la campana hasta <strong>N(np, √npq)</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const sd = s.s2 / 2;
          return (
            <Svg label="Reto: aproximar la binomial" group>
              <Normal mu={s.mu} s={sd} xmin={6} xmax={30} k={1300} color={ink} ticks={[6, 12, 18, 24, 30]}>
                {(sc) => (
                  <>
                    {hist(sc, B36, 6, 30, BLUE)}
                    <T x={240} y={34} bold color={ink}>{`N(${s.mu}; ${es(sd)})`}</T>
                    <DraggablePoint x={sc.x(s.mu)} y={Math.max(40, sc.y(dens(s.mu, s.mu, sd)))} label="Máximo de la campana" color={ink} step={sc.x(1) - sc.x(0)} onMove={(mx) => set((q) => ({ ...q, mu: clamp(Math.round(sc.unx(mx)), q.mu, 8, 28) }))} />
                    <DraggablePoint x={sc.x(s.mu + sd)} y={Math.max(40, sc.y(dens(s.mu + sd, s.mu, sd)))} label="Punto de inflexión" color={C.secant} step={(sc.x(1) - sc.x(0)) / 2} onMove={(mx) => set((q) => ({ ...q, s2: clamp(Math.round(2 * (sc.unx(mx) - q.mu)), q.s2, 5, 12) }))} />
                  </>
                )}
              </Normal>
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n1b-141 · Intervalos de confianza ── */
type S141 = { k: number; checked: boolean };
export function N141Confianza() {
  return (
    <FnLesson<S141>
      id="n1b-141"
      title="Intervalos de confianza"
      initial={{ k: 50, checked: false }}
      validate={(raw) => ({ k: clamp((raw as Partial<S141>)?.k, 50, 10, 150), checked: (raw as Partial<S141>)?.checked === true })}
      check={(s) => checkCritico(s.k)}
      theory={[
        {
          eyebrow: "Explicar · intervalo",
          title: "Un intervalo con probabilidad dada",
          say: "Ahora se hace al revés: se fija la probabilidad y se busca el intervalo simétrico respecto de la media que la contiene.",
          doubt: ["¿Qué es el valor crítico?", "El z que deja la probabilidad pedida en el centro: 1,645 (90 %), 1,96 (95 %), 2,58 (99 %)."],
          text: [<p key="0">B(200; 0,44) ≈ N(88; 7,02).</p>, <p key="1">Con probabilidad 0,99: (k + 0,5)/7,02 = 2,58.</p>, <p key="2">k ≈ 18: entre 70 y 106.</p>],
          draw: (beat) => (
            <Svg label="Intervalo central de la normal">
              <Normal mu={0} s={1} xmin={-3.5} xmax={3.5} k={420} lo={-[1.645, 1.96, 2.58][Math.min(beat, 2)]!} hi={[1.645, 1.96, 2.58][Math.min(beat, 2)]!} color={C.point} ticks={[-3, -2, -1, 0, 1, 2, 3]} />
              <T x={250} y={40} bold color={C.point}>{["90 %", "95 %", "99 %"][Math.min(beat, 2)]}</T>
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · proporción",
          title: "Estimar una proporción",
          say: "Con una muestra de tamaño n y proporción p̂, el intervalo de confianza es p̂ ± z·√(p̂(1 − p̂)/n). El sumando es el error máximo.",
          doubt: ["¿Cómo se reduce el error?", "Aumentando n, o aceptando menos confianza."],
          text: [<p key="0">700 de 2 000 votarán a un partido: p̂ = 0,35.</p>, <Formula key="1" tex="E = 1{,}96\sqrt{\tfrac{0{,}35\cdot 0{,}65}{2\,000}} \approx 0{,}021" />, <p key="2">Entre el 33 % y el 37 %.</p>],
          draw: () => (
            <Svg label="Intervalo para la proporción">
              <g pointerEvents="none">
                <line x1={60} x2={420} y1={160} y2={160} stroke={C.muted} />
                <rect x={60 + (0.329 - 0.3) * 3600} y={146} width={0.042 * 3600} height={28} fill={`${C.point}33`} stroke={C.point} strokeWidth={2} />
                <circle cx={60 + 0.05 * 3600} cy={160} r={6} fill={C.point} />
                {[0.3, 0.32, 0.34, 0.36, 0.38, 0.4].map((v) => (
                  <T key={v} x={60 + (v - 0.3) * 3600} y={196} size={11} color={C.muted}>{es(v)}</T>
                ))}
                <T x={240} y={130} bold color={C.point}>p̂ = 0,35 ± 0,021</T>
              </g>
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · confianza",
          title: "Confianza, tamaño y error",
          say: "Un 95 % de confianza significa que, si se repitiera el muestreo muchas veces, unos 95 de cada 100 intervalos contendrían el valor real.",
          doubt: ["¿Por qué no pedir el 100 %?", "El intervalo tendría que ser todo: no diría nada."],
          text: [<p key="0">Más confianza: intervalo más ancho.</p>, <p key="1">Más muestra: intervalo más estrecho.</p>, <Note key="2" tone="red">Algunos intervalos fallan: ese es el riesgo aceptado.</Note>],
          draw: (beat) => (
            <Svg label="Veinte intervalos de confianza">
              <g pointerEvents="none">
                <line x1={240} x2={240} y1={30} y2={290} stroke={C.ink} strokeDasharray="5 4" />
                {Array.from({ length: 20 }, (_, i) => {
                  const c = 240 + [12, -30, 5, 44, -8, 70, -20, 2, 25, -46, 9, -14, 33, -2, 16, -38, 81, 6, -25, 14][i]!;
                  const miss = Math.abs(c - 240) > 60;
                  return <line key={i} x1={c - 60} x2={c + 60} y1={36 + i * 12.5} y2={36 + i * 12.5} stroke={beat >= 1 && miss ? RED : BLUE} strokeWidth={3} />;
                })}
              </g>
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el valor crítico del 95 %",
        say: "Abre el intervalo simétrico [−z, z] de la N(0, 1) hasta que contenga el 95 % central.",
        hint: "Queda un 2,5 % en cada cola: Φ(z) = 0,975.",
        lead: (
          <>
            Arrastra <strong>z</strong> hasta que entre <strong>−z</strong> y <strong>z</strong> quede el <strong>95 %</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const z = s.k * 0.02;
          return (
            <Svg label="Reto: valor crítico" group>
              <Normal mu={0} s={1} xmin={-3.5} xmax={3.5} k={420} lo={-z} hi={z} color={ink} ticks={[-3, -2, -1, 0, 1, 2, 3]}>
                {(sc) => (
                  <>
                    <T x={240} y={34} bold color={ink}>{`z = ${es(z)} · centro ≈ ${es((2 * Phi(z) - 1) * 100, 2)} %`}</T>
                    <DraggablePoint x={sc.x(z)} y={BASE} label="Valor crítico z" color={ink} step={(sc.x(1) - sc.x(0)) * 0.02} onMove={(mx) => set((q) => ({ ...q, k: clamp(Math.round(sc.unx(mx) / 0.02), q.k, 10, 150) }))} />
                  </>
                )}
              </Normal>
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n1b-142 · Muestreo y estimación puntual ── */
type S142 = { k: number; start: number; checked: boolean };
const DOT = (i: number) => [52 + (i % 10) * 42, 70 + Math.floor(i / 10) * 44] as const;
export function N142Muestreo() {
  return (
    <FnLesson<S142>
      id="n1b-142"
      title="Muestreo y estimación puntual"
      initial={{ k: 2, start: 1, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S142>;
        return { k: clamp(r.k, 2, 1, 10), start: clamp(r.start, 1, 1, 10), checked: r.checked === true };
      }}
      check={(s) => checkSistematico(s.k, s.start)}
      theory={[
        {
          eyebrow: "Explicar · estimar",
          title: "De la muestra a la población",
          say: "Casi nunca se estudia la población entera. Se toma una muestra y con ella se estima el parámetro desconocido.",
          doubt: ["¿Qué falta en una estimación puntual?", "Cuánto se puede equivocar: por eso se acompaña de un intervalo de confianza."],
          text: [<Formula key="0" tex="\hat p = \dfrac{x}{n} \to p" />, <Formula key="1" tex="\bar x = \dfrac{\sum x_i}{n} \to \mu" />, <p key="2">12 de 40 encuestados: p̂ = 0,3.</p>],
          draw: (beat) => (
            <Svg label="Población y muestra">
              {Array.from({ length: 40 }, (_, i) => {
                const [x, y] = DOT(i);
                const inS = i % 4 === 1;
                return <circle key={i} cx={x} cy={y} r={11} fill={beat >= 1 && inS ? (i % 12 < 4 ? `${RED}aa` : `${C.point}55`) : `${BLUE}33`} stroke={beat >= 1 && inS ? C.point : BLUE} pointerEvents="none" />;
              })}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · técnicas",
          title: "Técnicas de muestreo",
          say: "Aleatorio simple: todos con la misma probabilidad. Estratificado: se sortea dentro de cada grupo, en proporción a su tamaño. Sistemático: un arranque al azar y después uno de cada k.",
          doubt: ["¿Y una encuesta en internet?", "Solo contesta quien quiere: la muestra está sesgada."],
          text: [<p key="0">Aleatorio simple: sorteo.</p>, <p key="1">Estratificado: por grupos.</p>, <p key="2">Sistemático: uno de cada k.</p>],
          draw: (beat) => (
            <Svg label="Tres técnicas de muestreo">
              {Array.from({ length: 40 }, (_, i) => {
                const [x, y] = DOT(i);
                const on = beat === 0 ? [3, 8, 14, 21, 26, 30, 35, 39].includes(i) : beat === 1 ? (i < 20 ? i % 5 === 2 : i % 7 === 3) : i % 5 === 2;
                return <circle key={i} cx={x} cy={y} r={11} fill={on ? `${C.point}66` : beat === 1 && i >= 20 ? `${RED}22` : `${BLUE}22`} stroke={on ? C.point : beat === 1 && i >= 20 ? RED : BLUE} pointerEvents="none" />;
              })}
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · sesgo",
          title: "Muestras sesgadas",
          say: "Si la muestra no se elige al azar, puede no representar a la población: las conclusiones salen sesgadas.",
          doubt: ["¿Ejemplo?", "Preguntar solo a los primeros que salen del instituto."],
          text: [<p key="0">Voluntarios: sesgo.</p>, <p key="1">Los más fáciles de encontrar: sesgo.</p>, <Note key="2" tone="red">El azar protege del sesgo.</Note>],
          draw: () => (
            <Svg label="Una muestra sesgada">
              {Array.from({ length: 40 }, (_, i) => {
                const [x, y] = DOT(i);
                return <circle key={i} cx={x} cy={y} r={11} fill={i < 8 ? `${RED}88` : `${BLUE}22`} stroke={i < 8 ? RED : BLUE} pointerEvents="none" />;
              })}
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "un muestreo sistemático de 10",
        say: "La lista tiene 40 personas. Elige el salto k y el arranque para sacar una muestra sistemática de 10 que recorra toda la lista.",
        hint: "40 personas entre 10 de muestra: k = 40/10. El arranque, entre 1 y k.",
        lead: (
          <>
            Lista de <strong>40</strong>. Ajusta el <strong>salto k</strong> y el <strong>arranque</strong> para una muestra sistemática de <strong>10</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const sel = Array.from({ length: 40 }, (_, i) => i + 1).filter((n) => n >= s.start && (n - s.start) % s.k === 0);
          const slider = (y: number, v: number, label: string, f: (n: number) => void, text: string) => (
            <g>
              <g pointerEvents="none">
                <line x1={130} x2={400} y1={y} y2={y} stroke={C.muted} strokeWidth={4} strokeLinecap="round" />
                <T x={120} y={y + 4} anchor="end" size={12} bold color={ink}>{text}</T>
              </g>
              <DraggablePoint x={130 + (v - 1) * 30} y={y} label={label} color={ink} step={30} onMove={(mx) => f(clamp(1 + Math.round((mx - 130) / 30), v, 1, 10))} />
            </g>
          );
          return (
            <Svg label="Reto: muestreo sistemático" group>
              {Array.from({ length: 40 }, (_, i) => {
                const [x, y] = DOT(i);
                const on = sel.includes(i + 1);
                return (
                  <g key={i} pointerEvents="none">
                    <circle cx={x} cy={y - 20} r={13} fill={on ? `${ink}55` : `${BLUE}18`} stroke={on ? ink : "#c9d3e0"} strokeWidth={on ? 2.2 : 1} />
                    <T x={x} y={y - 16} size={10}>{i + 1}</T>
                  </g>
                );
              })}
              <T x={240} y={228} bold color={ink}>{`Muestra: ${sel.length} personas`}</T>
              {slider(256, s.k, "Salto k", (k) => set((q) => ({ ...q, k })), `k = ${s.k}`)}
              {slider(292, s.start, "Arranque", (start) => set((q) => ({ ...q, start })), `arranque ${s.start}`)}
            </Svg>
          );
        },
      }}
    />
  );
}
