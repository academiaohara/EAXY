"use client";

import { Formula, Note, type Plot } from "../primitives";
import { C } from "../kit";
import { FnLesson, Graph } from "../bach1/FuncionesLessons";
import { GridHandle2 } from "../bach1/FuncionesLessons2";
import { ci } from "../bach1/LimitesLessons";
import { BLUE, Svg, T } from "../bach1/ProbabilidadLessons";
import { LEVEL, Slider } from "./MatricesLessons";
import { Table } from "./ProbabilidadLessons";
import { G, Line2, Poly, R150, Toggle } from "./ProgLinealLessons";
import { type Half, type P2, R155, V150, checkCompleto, checkDieta, checkInfinitas, checkProduccion, checkTransporte, checkTraducir, cost157, es, region, vmax } from "./pl2b";

const isBool = (v: unknown) => v === true;
const r2 = (v: number) => Math.round(v * 100) / 100;
const pt = (v: unknown, fb: P2, box: [number, number, number, number]): P2 => {
  const a = Array.isArray(v) ? v : [];
  return [ci(a[0], fb[0], box[0], box[1]), ci(a[1], fb[1], box[2], box[3])];
};
type View = { x0: number; x1: number; y0: number; y1: number };
/** Recta a·x + b·y = c en una ventana dada. */
function LineV({ plot, v, a, b, c, color = C.ink, dashed = false, width = 2.4 }: { plot: Plot; v: View; a: number; b: number; c: number; color?: string; dashed?: boolean; width?: number }) {
  const [p, q]: [P2, P2] = b !== 0 ? [[v.x0, (c - a * v.x0) / b], [v.x1, (c - a * v.x1) / b]] : [[c / a, v.y0], [c / a, v.y1]];
  return <line x1={r2(plot.x(p[0]))} y1={r2(plot.y(p[1]))} x2={r2(plot.x(q[0]))} y2={r2(plot.y(q[1]))} stroke={color} strokeWidth={width} strokeDasharray={dashed ? "6 4" : undefined} pointerEvents="none" />;
}

/* ── n2b-154 · Tipos de soluciones ── */
type SA = { a: number; checked: boolean };
export function Pl154Tipos() {
  return (
    <FnLesson<SA>
      id="n2b-154"
      level={LEVEL}
      title="Tipos de soluciones"
      initial={{ a: 3, checked: false }}
      validate={(raw) => ({ a: ci((raw as Partial<SA>)?.a, 3, 1, 6), checked: isBool((raw as Partial<SA>)?.checked) })}
      check={(s) => checkInfinitas(10 * s.a)}
      theory={[
        {
          eyebrow: "Explicar · casos",
          title: "Cuatro situaciones",
          say: "Solución única (un vértice), infinitas soluciones (todo un lado), no acotada (Z crece sin límite) o sin solución (región vacía).",
          doubt: ["¿Cuándo hay infinitas?", "Cuando la recta de nivel es paralela a un lado y el óptimo está en ese lado."],
          text: [<p key="0">Única: un vértice.</p>, <p key="1">Infinitas: un lado.</p>, <p key="2">No acotada o vacía.</p>],
          draw: () => (
            <G label="Solución única">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region(R150)} />
                  <Line2 plot={plot} a={30} b={20} c={140} color={C.point} />
                </>
              )}
            </G>
          ),
        },
        {
          eyebrow: "Explicar · infinitas",
          title: "Valor óptimo múltiple",
          say: "Si la recta de nivel es paralela a un lado, en el óptimo toca todo ese lado: cualquier punto del lado es solución.",
          doubt: ["¿Cómo se ve con los vértices?", "Dos vértices consecutivos dan el mismo valor de Z."],
          text: [<p key="0">Z(0, 6) = Z(2, 4).</p>, <p key="1">Todo el lado entre ellos.</p>, <Note key="2" tone="blue">Infinitas soluciones.</Note>],
          draw: () => (
            <G label="Infinitas soluciones">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region(R150)} />
                  <Line2 plot={plot} a={1} b={1} c={6} color={C.point} width={4} />
                </>
              )}
            </G>
          ),
        },
        {
          eyebrow: "Explicar · no acotada",
          title: "No acotada y vacía",
          say: "En x + y ≥ 2, y − x ≤ 2 el valor Z = x + y crece sin límite: no hay máximo, aunque sí mínimo. Con x + y ≤ 2 y x + y ≥ 5 no hay ningún punto factible.",
          doubt: ["¿Región no acotada = sin solución?", "No siempre: según Z, puede haber mínimo (o máximo)."],
          text: [<p key="0">No acotada: puede no haber óptimo.</p>, <p key="1">Vacía: sin solución.</p>, <Note key="2" tone="red">Mirar la región primero.</Note>],
          draw: () => (
            <G label="Región no acotada">
              {(plot) => <Poly plot={plot} pts={region([[-1, -1, -2], [-1, 1, 2], [-1, 0, 0], [0, -1, 0]])} />}
            </G>
          ),
        },
      ]}
      reto={{
        title: "infinitas soluciones",
        say: "Mesas y sillas: cada silla da 20 €. Ajusta el beneficio a de cada mesa (Z = a·x + 20y) hasta que el máximo se alcance en todo un lado de la región. Se dibuja la recta de nivel del máximo.",
        hint: "La recta de nivel tiene que ser paralela a un lado.",
        lead: (
          <>
            Z = <strong>a</strong>·x + 20y. Ajusta a hasta tener <strong>infinitas soluciones</strong> óptimas.
          </>
        ),
        draw: (s, set, ink) => {
          const a = 10 * s.a;
          return (
            <G label="Reto: tipos de soluciones">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region(R150)} />
                  <Line2 plot={plot} a={a} b={20} c={vmax(a, 20, V150)} color={ink} width={3} />
                  <Slider x0={plot.x(4.4)} w={plot.x(7.6) - plot.x(4.4)} y={plot.y(8.2)} min={1} max={6} value={s.a} label="Beneficio por mesa a" color={ink} text={`a = ${es(a)} €`} onChange={(v) => set((q) => ({ ...q, a: v }))} />
                </>
              )}
            </G>
          );
        },
      }}
    />
  );
}

/* ── n2b-155 · Problema de producción ── */
type SP = { p: P2; checked: boolean };
export function Pl155Produccion() {
  return (
    <FnLesson<SP>
      id="n2b-155"
      level={LEVEL}
      title="Problema de producción"
      initial={{ p: [1, 1], checked: false }}
      validate={(raw) => ({ p: pt((raw as Partial<SP>)?.p, [1, 1], [0, 7, 0, 8]), checked: isBool((raw as Partial<SP>)?.checked) })}
      check={(s) => checkProduccion(s.p)}
      theory={[
        {
          eyebrow: "Explicar · enunciado",
          title: "Dos productos y tres recursos",
          say: "Se fabrican x unidades de A (5 € cada una) e y de B (4 €). Hay 10 h de máquina (2 h por A, 1 h por B), 7 h de montaje (1 h cada una) y no se pueden hacer más de 4 de A.",
          doubt: ["¿Por qué x ≤ 4?", "Es una restricción de demanda o de material."],
          text: [<Formula key="0" tex="Z = 5x + 4y\ \ (\max)" />, <Formula key="1" tex="2x + y \le 10,\ \ x + y \le 7,\ \ x \le 4" />, <p key="2">x, y ≥ 0.</p>],
          draw: () => (
            <G label="Región de producción">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region(R155)} />
                  <Line2 plot={plot} a={2} b={1} c={10} />
                  <Line2 plot={plot} a={1} b={1} c={7} color={BLUE} />
                  <Line2 plot={plot} a={1} b={0} c={4} color={C.tangent} />
                </>
              )}
            </G>
          ),
        },
        {
          eyebrow: "Explicar · vértices",
          title: "Vértices",
          say: "(0, 0), (4, 0), (4, 2), (3, 4) y (0, 7). El (3, 4) sale de 2x + y = 10 y x + y = 7.",
          doubt: ["¿(4, 2)?", "x = 4 y 2x + y = 10: y = 2."],
          text: [<p key="0">(0, 0), (4, 0), (4, 2).</p>, <p key="1">(3, 4), (0, 7).</p>, <Note key="2" tone="blue">Cinco vértices.</Note>],
          draw: () => (
            <G label="Vértices de producción">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region(R155)} />
                  {([[0, 0], [4, 0], [4, 2], [3, 4], [0, 7]] as P2[]).map(([x, y]) => (
                    <circle key={`${x}-${y}`} cx={plot.x(x)} cy={plot.y(y)} r={6} fill={C.point} pointerEvents="none" />
                  ))}
                </>
              )}
            </G>
          ),
        },
        {
          eyebrow: "Explicar · decimales",
          title: "¿Y si sale un decimal?",
          say: "En este curso se admite que las variables tomen valores decimales. Si tuvieran que ser enteras, habría que revisar los puntos enteros cercanos.",
          doubt: ["¿Fabricar 1,5 unidades?", "Puede representar 1,5 toneladas o 1,5 horas: depende del problema."],
          text: [<p key="0">Variables continuas.</p>, <p key="1">Si son enteras: revisar cerca.</p>, <Note key="2" tone="green">Interpretar en contexto.</Note>],
          draw: () => (
            <G label="Región de producción">
              {(plot) => <Poly plot={plot} pts={region(R155)} />}
            </G>
          ),
        },
      ]}
      reto={{
        title: "el plan óptimo",
        say: "Z = 5x + 4y. Mueve el plan (x, y): la línea discontinua es la recta de nivel que pasa por él. El óptimo es el punto donde esa recta deja de cortar la región.",
        hint: "Si la recta deja región por encima, se puede ganar más.",
        lead: (
          <>
            Z = 5x + 4y. Mueve el plan hasta el <strong>máximo beneficio</strong>, guiándote por la recta de nivel.
          </>
        ),
        draw: (s, set, ink) => (
          <G label="Reto: problema de producción">
            {(plot) => (
              <>
                <Poly plot={plot} pts={region(R155)} />
                <Line2 plot={plot} a={5} b={4} c={5 * s.p[0] + 4 * s.p[1]} color={ink} dashed />
                <GridHandle2 plot={plot} p={s.p} label="Plan de producción" color={ink} box={[0, 7, 0, 8]} onChange={(p) => set((q) => ({ ...q, p }))} />
              </>
            )}
          </G>
        ),
      }}
    />
  );
}

/* ── n2b-156 · Problema de dietas ── */
type SK = { k: number; checked: boolean };
const V156: View = { x0: -1, x1: 12, y0: -1, y1: 10 };
const R156: Half[] = [
  [-2, -1, -8],
  [-1, -2, -10],
  [-1, 0, 0],
  [0, -1, 0],
];
const D156 = ({ label, children }: { label: string; children?: (plot: Plot) => React.ReactNode }) => (
  <Graph label={label} x0={V156.x0} x1={V156.x1} y0={V156.y0} y1={V156.y1}>
    {children}
  </Graph>
);
export function Pl156Dietas() {
  return (
    <FnLesson<SK>
      id="n2b-156"
      level={LEVEL}
      title="Problema de dietas"
      initial={{ k: 24, checked: false }}
      validate={(raw) => ({ k: ci((raw as Partial<SK>)?.k, 24, 8, 30), checked: isBool((raw as Partial<SK>)?.checked) })}
      check={(s) => checkDieta(s.k)}
      theory={[
        {
          eyebrow: "Explicar · mínimos",
          title: "Cubrir mínimos al menor coste",
          say: "Una dieta debe aportar al menos 8 de proteínas y 10 de calcio. X da 2 y 1 y cuesta 3 €; Y da 1 y 2 y cuesta 2 €.",
          doubt: ["¿Por qué ≥?", "«Al menos» fija un mínimo."],
          text: [<Formula key="0" tex="Z = 3x + 2y\ \ (\min)" />, <Formula key="1" tex="2x + y \ge 8,\ \ x + 2y \ge 10" />, <p key="2">x, y ≥ 0.</p>],
          draw: () => (
            <D156 label="Región de la dieta">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region(R156)} />
                  <LineV plot={plot} v={V156} a={2} b={1} c={8} />
                  <LineV plot={plot} v={V156} a={1} b={2} c={10} color={BLUE} />
                </>
              )}
            </D156>
          ),
        },
        {
          eyebrow: "Explicar · no acotada",
          title: "Región no acotada",
          say: "Con ≥ la región no está acotada por arriba, pero al minimizar un coste positivo sí hay mínimo: en un vértice.",
          doubt: ["¿Vértices?", "(0, 8), (2, 4) y (10, 0)."],
          text: [<p key="0">Z(0, 8) = 16.</p>, <p key="1">Z(2, 4) = 14.</p>, <p key="2">Z(10, 0) = 30.</p>],
          draw: () => (
            <D156 label="Vértices de la dieta">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region(R156)} />
                  {([[0, 8], [2, 4], [10, 0]] as P2[]).map(([x, y]) => (
                    <circle key={`${x}-${y}`} cx={plot.x(x)} cy={plot.y(y)} r={6} fill={C.point} pointerEvents="none" />
                  ))}
                </>
              )}
            </D156>
          ),
        },
        {
          eyebrow: "Explicar · mínimo",
          title: "Primer contacto",
          say: "Al minimizar, la recta de nivel se acerca desde fuera: el primer punto de la región que toca es el mínimo.",
          doubt: ["¿Y el máximo?", "No existe: el coste crece sin límite."],
          text: [<p key="0">Bajar Z hasta tocar.</p>, <p key="1">Mínimo: 14 € en (2, 4).</p>, <Note key="2" tone="green">2 raciones de X y 4 de Y.</Note>],
          draw: () => (
            <D156 label="Recta de coste mínimo">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region(R156)} />
                  <LineV plot={plot} v={V156} a={3} b={2} c={14} color={C.point} />
                </>
              )}
            </D156>
          ),
        },
      ]}
      reto={{
        title: "la dieta más barata",
        say: "Z = 3x + 2y es el coste. Baja la recta de coste hasta la última posición en la que todavía toca la región (las dietas válidas).",
        hint: "Al bajar Z la recta se acerca al origen.",
        lead: (
          <>
            Z = 3x + 2y. Baja la <strong>recta de coste</strong> hasta su último contacto con la región.
          </>
        ),
        draw: (s, set, ink) => (
          <D156 label="Reto: problema de dietas">
            {(plot) => (
              <>
                <Poly plot={plot} pts={region(R156)} />
                <LineV plot={plot} v={V156} a={3} b={2} c={s.k} color={ink} width={3} />
                <Slider x0={plot.x(5)} w={plot.x(11) - plot.x(5)} y={plot.y(9.2)} min={8} max={30} value={s.k} label="Coste Z" color={ink} text={`Z = ${es(s.k)} €`} onChange={(k) => set((q) => ({ ...q, k }))} />
              </>
            )}
          </D156>
        ),
      }}
    />
  );
}

/* ── n2b-157 · Problema de transporte ── */
type SXY = { x: number; y: number; checked: boolean };
export function Pl157Transporte() {
  return (
    <FnLesson<SXY>
      id="n2b-157"
      level={LEVEL}
      title="Problema de transporte"
      initial={{ x: 2, y: 6, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<SXY>;
        return { x: ci(r.x, 2, 0, 6), y: ci(r.y, 6, 0, 9), checked: isBool(r.checked) };
      }}
      check={(s) => checkTransporte(5 * s.x, 5 * s.y)}
      theory={[
        {
          eyebrow: "Explicar · reparto",
          title: "Reparto de mercancía",
          say: "El almacén A tiene 50 unidades y el B, 40. Las tiendas T₁ y T₂ piden 30 y 45. Costes por unidad: A → T₁ 3 €, A → T₂ 5 €, B → T₁ 4 €, B → T₂ 2 €.",
          doubt: ["¿Cuántas variables?", "Dos bastan: x = A → T₁ e y = A → T₂. Lo demás lo pone B."],
          text: [<p key="0">A → T₁: x; A → T₂: y.</p>, <p key="1">B → T₁: 30 − x; B → T₂: 45 − y.</p>, <Note key="2" tone="blue">Todas ≥ 0.</Note>],
          draw: () => (
            <Svg label="Tabla de reparto">
              <Table rows={["A", "B", "Pide"]} cols={["T₁", "T₂", "Tiene"]} cells={[[0, 0, 50], [0, 0, 40], [30, 45, 90]]} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · coste",
          title: "Función de coste",
          say: "Z = 3x + 5y + 4(30 − x) + 2(45 − y) = −x + 3y + 210.",
          doubt: ["¿Restricciones?", "x + y ≤ 50 (A), (30 − x) + (45 − y) ≤ 40 (B), y todas las cantidades ≥ 0."],
          text: [<Formula key="0" tex="Z = -x + 3y + 210\ \ (\min)" />, <p key="1">35 ≤ x + y ≤ 50.</p>, <p key="2">0 ≤ x ≤ 30, 0 ≤ y ≤ 45.</p>],
          draw: () => (
            <Svg label="Plan (30, 20)">
              <Table rows={["A", "B", "Pide"]} cols={["T₁", "T₂", "Tiene"]} cells={[[30, 20, 50], [0, 25, 25], [30, 45, 75]]} />
            </Svg>
          ),
        },
        {
          eyebrow: "Explicar · óptimo",
          title: "El reparto más barato",
          say: "El mínimo está en un vértice: (30, 5), con coste 195 €. A manda todo lo que pide T₁ y B cubre casi todo T₂, que es su envío barato.",
          doubt: ["¿Por qué tiene sentido?", "B → T₂ cuesta 2 €, lo más barato: conviene usarlo al máximo."],
          text: [<p key="0">x = 30, y = 5.</p>, <p key="1">B: 0 a T₁ y 40 a T₂.</p>, <p key="2">Coste 195 €.</p>],
          draw: () => (
            <Svg label="Plan óptimo">
              <Table rows={["A", "B", "Pide"]} cols={["T₁", "T₂", "Tiene"]} cells={[[30, 5, 35], [0, 40, 40], [30, 45, 75]]} />
            </Svg>
          ),
        },
      ]}
      reto={{
        title: "el reparto más barato",
        say: "Ajusta cuánto manda A a cada tienda; B completa los pedidos. La tabla y el coste se actualizan. Busca el reparto válido más barato.",
        hint: "El envío B → T₂ es el más barato.",
        lead: (
          <>
            Ajusta los envíos de <strong>A</strong>; B completa. Busca el reparto <strong>más barato</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const x = 5 * s.x;
          const y = 5 * s.y;
          return (
            <Svg label="Reto: problema de transporte" group>
              <Table rows={["A", "B", "Pide"]} cols={["T₁", "T₂", "Envía"]} cells={[[x, y, x + y], [30 - x, 45 - y, 75 - x - y], [30, 45, 75]]} hi={[0, 0]} />
              <T x={240} y={252} size={14} bold color={ink}>{`coste: ${es(cost157(x, y))} €   ·   A: ${es(x + y)}/50   ·   B: ${es(75 - x - y)}/40`}</T>
              <Slider x0={110} w={120} y={292} min={0} max={6} value={s.x} label="Envío de A a T₁" color={ink} text={`A→T₁ ${es(x)}`} onChange={(v) => set((q) => ({ ...q, x: v }))} />
              <Slider x0={330} w={120} y={292} min={0} max={9} value={s.y} label="Envío de A a T₂" color={ink} text={`A→T₂ ${es(y)}`} onChange={(v) => set((q) => ({ ...q, y: v }))} />
            </Svg>
          );
        },
      }}
    />
  );
}

/* ── n2b-158 · Traducir enunciados ── */
type S158 = { a: number; b: number; c: number; ge: boolean; checked: boolean };
export function Pl158Traducir() {
  return (
    <FnLesson<S158>
      id="n2b-158"
      level={LEVEL}
      title="Traducir enunciados a restricciones"
      initial={{ a: 1, b: 2, c: 6, ge: false, checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S158>;
        return { a: ci(r.a, 1, 1, 4), b: ci(r.b, 2, 1, 4), c: ci(r.c, 6, 4, 12), ge: isBool(r.ge), checked: isBool(r.checked) };
      }}
      check={(s) => checkTraducir(s.a, s.b, s.c, s.ge)}
      theory={[
        {
          eyebrow: "Explicar · palabras",
          title: "Del lenguaje a las desigualdades",
          say: "«Como máximo», «a lo sumo», «no más de» se traducen por ≤. «Al menos», «como mínimo», «no menos de», por ≥.",
          doubt: ["¿«Exactamente»?", "Es una igualdad: la región se reduce a un segmento."],
          text: [<p key="0">Como máximo, a lo sumo: ≤.</p>, <p key="1">Al menos, como mínimo: ≥.</p>, <Note key="2" tone="blue">Exactamente: =.</Note>],
          draw: () => (
            <G label="Semiplano ≥">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region([[-2, -1, -8], [-1, 0, 0], [0, -1, 0]])} />
                  <Line2 plot={plot} a={2} b={1} c={8} />
                </>
              )}
            </G>
          ),
        },
        {
          eyebrow: "Explicar · unidades",
          title: "Mismas unidades",
          say: "Cada restricción suma cantidades de lo mismo: horas con horas, kilos con kilos. Y siempre se añaden x ≥ 0, y ≥ 0.",
          doubt: ["¿Puedo mezclar horas y euros?", "No: cada fila es un recurso."],
          text: [<p key="0">Una restricción por recurso.</p>, <p key="1">Coeficiente: consumo por unidad.</p>, <p key="2">Término: lo disponible o lo exigido.</p>],
          draw: () => (
            <G label="Dos restricciones">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region(R150)} />
                  <Line2 plot={plot} a={1} b={1} c={6} />
                  <Line2 plot={plot} a={2} b={1} c={8} color={BLUE} />
                </>
              )}
            </G>
          ),
        },
        {
          eyebrow: "Explicar · comprobar",
          title: "Comprobar con un punto",
          say: "Para revisar una traducción se prueba un plan concreto: ¿cumple lo que dice el enunciado?",
          doubt: ["¿2 de X y 4 de Y dan 8 de proteínas?", "2 · 2 + 4 = 8: justo el mínimo."],
          text: [<p key="0">Probar un plan.</p>, <p key="1">¿Cumple el enunciado?</p>, <Note key="2" tone="green">Si no, revisar.</Note>],
          draw: () => (
            <G label="Un plan de prueba">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region([[-2, -1, -8], [-1, 0, 0], [0, -1, 0]])} />
                  <circle cx={plot.x(2)} cy={plot.y(4)} r={6} fill={C.point} pointerEvents="none" />
                </>
              )}
            </G>
          ),
        },
      ]}
      reto={{
        title: "al menos 8 de proteínas",
        say: "«La dieta debe aportar al menos 8 unidades de proteínas; cada ración de X da 2 y cada ración de Y da 1.» Ajusta a, b, c y el símbolo.",
        hint: "«Al menos» fija un mínimo.",
        lead: (
          <>
            «Al menos 8 de proteínas; X da 2 y Y da 1». Ajusta <strong>ax + by ? c</strong>.
          </>
        ),
        draw: (s, set, ink) => {
          const half: Half = s.ge ? [-s.a, -s.b, -s.c] : [s.a, s.b, s.c];
          return (
            <G label="Reto: traducir una restricción">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region([half, [-1, 0, 0], [0, -1, 0]])} color={ink} />
                  <Line2 plot={plot} a={s.a} b={s.b} c={s.c} color={ink} />
                  <T x={plot.x(5.4)} y={plot.y(8.3)} size={14} bold color={ink}>{`${s.a === 1 ? "" : es(s.a)}x + ${s.b === 1 ? "" : es(s.b)}y ${s.ge ? "≥" : "≤"} ${es(s.c)}`}</T>
                  <Slider x0={plot.x(4.6)} w={plot.x(7.6) - plot.x(4.6)} y={plot.y(7.2)} min={1} max={4} value={s.a} label="Coeficiente a" color={ink} text={`a = ${es(s.a)}`} onChange={(a) => set((q) => ({ ...q, a }))} />
                  <Slider x0={plot.x(4.6)} w={plot.x(7.6) - plot.x(4.6)} y={plot.y(6.2)} min={1} max={4} value={s.b} label="Coeficiente b" color={ink} text={`b = ${es(s.b)}`} onChange={(b) => set((q) => ({ ...q, b }))} />
                  <Slider x0={plot.x(4.6)} w={plot.x(7.6) - plot.x(4.6)} y={plot.y(5.2)} min={4} max={12} value={s.c} label="Término c" color={ink} text={`c = ${es(s.c)}`} onChange={(c) => set((q) => ({ ...q, c }))} />
                  <Toggle x={300} y={190} label="Cambiar el símbolo" on={s.ge} text={s.ge ? "símbolo ≥" : "símbolo ≤"} ink={ink} onTap={() => set((q) => ({ ...q, ge: !q.ge }))} />
                </>
              )}
            </G>
          );
        },
      }}
    />
  );
}

/* ── n2b-159 · Problema completo ── */
type S159 = { max: P2; min: P2; checked: boolean };
const R159: Half[] = [
  [2, 1, 10],
  [-1, 3, 9],
  [-1, 0, 0],
  [0, -1, 0],
];
export function Pl159Completo() {
  return (
    <FnLesson<S159>
      id="n2b-159"
      level={LEVEL}
      title="Resolver un problema completo"
      initial={{ max: [1, 1], min: [2, 2], checked: false }}
      validate={(raw) => {
        const r = (raw ?? {}) as Partial<S159>;
        return { max: pt(r.max, [1, 1], [0, 7, 0, 8]), min: pt(r.min, [2, 2], [0, 7, 0, 8]), checked: isBool(r.checked) };
      }}
      check={(s) => checkCompleto(s.max, s.min)}
      theory={[
        {
          eyebrow: "Explicar · método",
          title: "Método completo",
          say: "1) Variables. 2) Función objetivo. 3) Restricciones. 4) Región factible. 5) Vértices. 6) Evaluar Z o usar rectas de nivel. 7) Responder en el contexto.",
          doubt: ["¿Errores típicos?", "Evaluar Z en puntos que no son vértices, confundir máximo y mínimo o dar solo Z."],
          text: [<p key="0">Plantear.</p>, <p key="1">Dibujar y hallar vértices.</p>, <p key="2">Evaluar y responder.</p>],
          draw: () => (
            <G label="Región del problema">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region(R159)} />
                  <Line2 plot={plot} a={2} b={1} c={10} />
                  <Line2 plot={plot} a={-1} b={3} c={9} color={BLUE} />
                </>
              )}
            </G>
          ),
        },
        {
          eyebrow: "Explicar · evaluar",
          title: "Evaluar en los vértices",
          say: "Vértices (0, 0), (5, 0), (3, 4) y (0, 3). Con Z = 2x + 3y: 0, 10, 18 y 9.",
          doubt: ["¿Por qué no en el centro?", "Una función lineal tiene sus extremos en los vértices, nunca dentro."],
          text: [<p key="0">Z(0, 0) = 0, Z(5, 0) = 10.</p>, <p key="1">Z(3, 4) = 18, Z(0, 3) = 9.</p>, <Note key="2" tone="blue">Máximo 18, mínimo 0.</Note>],
          draw: () => (
            <G label="Valores en los vértices">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region(R159)} />
                  {([[0, 0], [5, 0], [3, 4], [0, 3]] as P2[]).map(([x, y]) => (
                    <T key={`${x}-${y}`} x={plot.x(x) + 20} y={plot.y(y) - 8} size={12} bold color={C.point}>
                      {es(2 * x + 3 * y)}
                    </T>
                  ))}
                </>
              )}
            </G>
          ),
        },
        {
          eyebrow: "Explicar · responder",
          title: "Interpretar",
          say: "La respuesta no es solo Z: hay que decir qué valores de las variables lo consiguen, con sus unidades.",
          doubt: ["¿Mesas y sillas?", "«2 mesas y 4 sillas, con un beneficio de 140 €»."],
          text: [<p key="0">Valores de x e y.</p>, <p key="1">Valor de Z.</p>, <Note key="2" tone="green">En el contexto.</Note>],
          draw: () => (
            <G label="Óptimo señalado">
              {(plot) => (
                <>
                  <Poly plot={plot} pts={region(R159)} />
                  <circle cx={plot.x(3)} cy={plot.y(4)} r={7} fill={C.point} pointerEvents="none" />
                </>
              )}
            </G>
          ),
        },
      ]}
      reto={{
        title: "máximo y mínimo",
        say: "Restricciones 2x + y ≤ 10, −x + 3y ≤ 9, x, y ≥ 0; Z = 2x + 3y. Coloca el punto del máximo y el del mínimo.",
        hint: "Halla los vértices y evalúa Z.",
        lead: (
          <>
            Z = 2x + 3y. Coloca el <strong>máximo</strong> y el <strong>mínimo</strong> en la región.
          </>
        ),
        draw: (s, set) => (
          <G label="Reto: problema completo">
            {(plot) => (
              <>
                <Poly plot={plot} pts={region(R159)} />
                <T x={plot.x(s.max[0]) + 18} y={plot.y(s.max[1]) - 10} size={12} bold color={C.point}>
                  máx
                </T>
                <T x={plot.x(s.min[0]) + 18} y={plot.y(s.min[1]) - 10} size={12} bold color={C.tangent}>
                  mín
                </T>
                <GridHandle2 plot={plot} p={s.max} label="Punto del máximo" color={C.point} box={[0, 7, 0, 8]} onChange={(p) => set((q) => ({ ...q, max: p }))} />
                <GridHandle2 plot={plot} p={s.min} label="Punto del mínimo" color={C.tangent} box={[0, 7, 0, 8]} onChange={(p) => set((q) => ({ ...q, min: p }))} />
              </>
            )}
          </G>
        ),
      }}
    />
  );
}
