"use client";

import { Formula, Note } from "../primitives";
import { Badge, ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Barras, Tabla } from "../tec1b/sostenible";
import { Chip, Lienzo, T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { EjesPlano, Linea, en, type Plano } from "./aleaciones";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 03 Materiales no férreos y ciclo de utilización · 7. Sostenibilidad de los materiales y análisis de ciclo de vida. */

/** Un mismo capó en cuatro materiales: masa, en kg, y emisiones al fabricar cada kg. Valores orientativos. */
export const BONNETS = [
  { name: "acero", row: "acero", mass: 15, make: 2 },
  { name: "Al nuevo", row: "aluminio nuevo", mass: 8, make: 16 },
  { name: "Al reciclado", row: "Al, 50 % reciclado", mass: 8, make: 8 },
  { name: "carbono", row: "fibra de carbono", mass: 5, make: 30 },
] as const;
export const CARS = [
  { id: "van", name: "furgoneta", km: 200 },
  { id: "old", name: "coche de colección", km: 10 },
] as const;
/** Cada kilo de pieza hace emitir 0,1 kg de CO₂ por cada 1000 km. */
const PER_KM = 0.1;
export type Choice = { van: number; old: number };
export function footprint(m: number, km: number) {
  const b = BONNETS[m];
  const make = b.mass * b.make;
  const use = Math.round(b.mass * km * PER_KM);
  return { make, use, total: make + use };
}
export const best = (km: number) => BONNETS.map((_, k) => k).sort((a, b) => footprint(a, km).total - footprint(b, km).total)[0];

export function checkChoice(s: Choice) {
  for (const c of CARS) {
    const f = footprint(s[c.id], c.km);
    const good = best(c.km);
    if (s[c.id] !== good) {
      const why = c.id === "van" ? (f.use > footprint(good, c.km).use ? "Hace tantos kilómetros que pesa más el uso que la fabricación." : "La pieza no pesa más, pero fabricarla emite demasiado.") : "Con tan pocos kilómetros, el combustible ahorrado no compensa lo que cuesta fabricar una pieza más ligera.";
      return { ok: false, message: `En ${c.id === "van" ? "la furgoneta" : "el coche de colección"}, este capó suma ${f.make} kg de CO₂ al fabricarlo y ${f.use} en uso: ${f.total} en total. Hay otro que emite menos. ${why}` };
    }
  }
  return { ok: true, message: "La misma pieza tiene dos respuestas. En la furgoneta manda el uso: 224 kg con aluminio reciclado frente a 330 con acero. En el coche que casi no circula manda la fabricación: 45 kg con acero." };
}

type State = Choice & { checked: boolean };
const INITIAL: State = { van: 1, old: 1, checked: false };

const STAGES = ["extraer", "fabricar", "transportar", "usar", "desechar"] as const;
function CycleScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Cinco etapas del ciclo de vida de un material" : "Comparar por unidad funcional"}>
      {() =>
        beat === 0 ? (
          STAGES.map((s, k) => {
            const a = ((k * 72 - 90) * Math.PI) / 180;
            const [x, y] = [240 + 158 * Math.cos(a), 160 + 104 * Math.sin(a)];
            const at = (d: number) => {
              const b = ((k * 72 - 90 + d) * Math.PI) / 180;
              return [240 + 158 * Math.cos(b), 160 + 104 * Math.sin(b)] as const;
            };
            const [p, r] = [at(k === 0 || k === 4 ? 30 : 28), at(k === 2 ? 40 : 46)];
            return (
              <g key={s}>
                {k < 4 && k !== 2 && <ForceArrow x1={p[0]} y1={p[1]} x2={r[0]} y2={r[1]} color={TPAL.steelStroke} width={3} />}
                {k === 2 && <ForceArrow x1={272} y1={y} x2={210} y2={y} color={TPAL.steelStroke} width={3} />}
                <rect x={q(x - 58)} y={q(y - 21)} width={116} height={42} rx={9} fill={s === "usar" ? TPAL.accentSoft : TPAL.blueprintSoft} stroke={s === "usar" ? TPAL.accent : TPAL.blueprint} strokeWidth={2.2} pointerEvents="none" />
                <T x={x} y={y + 7} size={19} bold color={s === "usar" ? TPAL.accent : TPAL.blueprint}>
                  {s}
                </T>
              </g>
            );
          })
        ) : (
          (
            [
              ["mal comparado", "una botella de vidrio", "una de plástico", TPAL.warn, TPAL.warnSoft],
              ["bien comparado", "llevar un litro al día durante un año", "lo mismo, con la otra botella", TPAL.ok, TPAL.okSoft],
            ] as const
          ).map(([name, a, b, color, fill], k) => (
            <g key={name}>
              <rect x={40} y={36 + k * 128} width={400} height={112} rx={10} fill={fill} stroke={color} strokeWidth={2} pointerEvents="none" />
              <T x={240} y={66 + k * 128} size={21} bold color={color}>
                {name}
              </T>
              <T x={240} y={99 + k * 128} size={21}>
                {a}
              </T>
              <T x={240} y={129 + k * 128} size={21}>
                {b}
              </T>
            </g>
          ))
        )
      }
    </Lienzo>
  );
}

const G: Plano = { x: 62, y: 252, w: 380, h: 200, x0: 0, x1: 40, y0: 0, y1: 4 };
function BreakEvenScene({ beat }: { beat: number }) {
  const [cx, cy] = en(G, 1 / 0.06, 0.08 / 0.06);
  return (
    <Lienzo label={beat === 0 ? "Emisiones de un vaso desechable y de uno reutilizable según los usos" : "Las dos rectas se cruzan en 17 usos"}>
      {() => (
        <>
          <EjesPlano p={G} xs={beat ? [0, 17, 40] : [0, 20, 40]} ys={[0, 1, 2, 3, 4]} xName="usos" yName="kg de CO₂" />
          <Linea p={G} pts={[[0, 0], [40, 3.2]]} color={TPAL.warn} />
          <Linea p={G} pts={[[0, 1], [40, 1.8]]} color={TPAL.ok} />
          <T x={en(G, 30, 0)[0] - 12} y={en(G, 0, 2.4)[1] - 12} size={20} bold color={TPAL.warn} anchor="end">
            desechable
          </T>
          <T x={en(G, 31, 0)[0]} y={en(G, 0, 1.62)[1] + 30} size={20} bold color={TPAL.ok}>
            reutilizable
          </T>
          {beat > 0 && (
            <g pointerEvents="none">
              <path d={`M${cx},${cy} V${G.y}`} stroke={TPAL.accent} strokeWidth={2} strokeDasharray="5 4" />
              <circle cx={cx} cy={cy} r={7} fill={TPAL.accent} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function CriteriaScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Energía para obtener aluminio del mineral y de chatarra" : "Criterios para elegir un material sostenible"}>
      {() =>
        beat === 0 ? (
          <>
            <T x={24} y={62} size={21} bold anchor="start">
              energía para 1 kg de aluminio
            </T>
            <Barras
              x={128}
              y={96}
              w={250}
              max={100}
              h={42}
              gap={78}
              size={22}
              rows={[
                ["del mineral", 100, "100 %", TPAL.warn],
                ["de chatarra", 5, "5 %", TPAL.ok],
              ]}
            />
          </>
        ) : (
          <Tabla
            x={14}
            y={34}
            cols={["mira", "pregunta"]}
            widths={[142, 310]}
            rowH={46}
            size={20}
            rows={[
              ["origen", "¿es reciclado o renovable?"],
              ["duración", "¿cuántos años sirve? ¿se repara?"],
              ["final", "¿se puede separar y reciclar?"],
              ["seguridad", "¿lleva sustancias tóxicas?"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function BonnetScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { checked } = state;
  const ok = checkChoice(state).ok;
  return (
    <Lienzo label={CARS.map((c) => `${c.name}: capó de ${BONNETS[state[c.id]].row}`).join("; ")}>
      {() => (
        <>
          <Tabla x={8} y={4} cols={["capó", "masa", "CO₂ al fabricar 1 kg"]} widths={[170, 104, 190]} rowH={24} size={16} rows={BONNETS.map((b) => [b.row, `${b.mass} kg`, `${b.make} kg`])} />
          {CARS.map((c, k) => {
            const x = 8 + k * 236;
            const at = state[c.id];
            const good = at === best(c.km);
            const f = footprint(at, c.km);
            const s = 204 / 340;
            return (
              <g key={c.id}>
                <rect x={x} y={134} width={228} height={154} rx={9} fill={!checked ? "#ffffff" : good ? TPAL.okSoft : TPAL.warnSoft} stroke={!checked ? TPAL.steelDark : good ? TPAL.ok : TPAL.warn} strokeWidth={2} pointerEvents="none" />
                <T x={x + 114} y={157} size={19} bold>
                  {c.name}
                </T>
                <T x={x + 114} y={177} size={16} color={TPAL.muted}>
                  {`${c.km} 000 km en total`}
                </T>
                {BONNETS.map((b, j) => (
                  <Chip key={b.name} x={x + 12 + (j % 2) * 104} y={186 + (j >> 1) * 28} w={100} text={b.name} label={`${c.name}: ${b.row}`} active={at === j} onPress={() => change({ [c.id]: j })} />
                ))}
                {checked ? (
                  <>
                    <rect x={x + 12} y={246} width={q(f.make * s)} height={14} fill={TPAL.copperMid} pointerEvents="none" />
                    <rect x={q(x + 12 + f.make * s)} y={246} width={q(f.use * s)} height={14} fill={TPAL.blueprint} pointerEvents="none" />
                    <T x={x + 114} y={279} size={16} bold color={good ? TPAL.ok : TPAL.warn}>
                      {`${f.make} + ${f.use} = ${n(f.total)} kg de CO₂`}
                    </T>
                  </>
                ) : (
                  <T x={x + 114} y={268} size={16} color={TPAL.muted}>
                    fabricar + usar = ?
                  </T>
                )}
              </g>
            );
          })}
          {checked && <Badge x={240} y={305} text={ok ? "lo que menos emite" : "se puede emitir menos"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "ciclo de vida",
    title: "Contar todas las etapas",
    say: "Un producto que parece limpio puede esconder su impacto en otra etapa.",
    doubt: ["¿Qué son los límites del estudio?", "Lo que se decide contar y lo que se deja fuera. Dos estudios con límites distintos no se pueden comparar."],
    steps: [
      <p key="a">El <strong>análisis de ciclo de vida</strong>, o ACV, suma la energía, las emisiones, el agua y los residuos de todas las etapas de un producto.</p>,
      <p key="b">No se comparan dos objetos, sino dos formas de prestar el mismo servicio. Ese servicio es la <strong>unidad funcional</strong>.</p>,
    ],
    scene: (beat) => <CycleScene beat={beat} />,
  },
  {
    eyebrow: "punto de equilibrio",
    title: "Cuándo compensa reutilizar",
    say: "Reutilizable no significa mejor: depende de cuántas veces se use de verdad.",
    steps: [
      <p key="a">Fabricar un vaso reutilizable emite 1&nbsp;kg de CO₂, y lavarlo, 0,02&nbsp;kg por uso. Cada vaso <strong>desechable</strong> emite 0,08&nbsp;kg.</p>,
      <div key="b">
        <p>En cada uso se ahorran 0,06&nbsp;kg. Hay que ver cuántos usos <strong>devuelven</strong> el kilo inicial.</p>
        <Formula tex="n=\frac{1}{0{,}08-0{,}02}\approx 16{,}7" />
        <Note tone="purple">Compensa a partir de 17 usos.</Note>
      </div>,
    ],
    scene: (beat) => <BreakEvenScene beat={beat} />,
  },
  {
    eyebrow: "elegir un material",
    title: "Cuatro preguntas",
    say: "El mismo metal cambia mucho según de dónde salga.",
    steps: [
      <p key="a">La <strong>energía incorporada</strong> es la que se gastó en obtener el material. Con chatarra de aluminio se ahorra cerca de un 95&nbsp;%.</p>,
      <p key="b">También cuentan la <strong>duración</strong>, si se puede reparar y qué pasa al final. Los materiales pegados que no se separan no se reciclan bien.</p>,
    ],
    scene: (beat) => <CriteriaScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "ciclo de vida de un capó",
  title: "Un capó para dos vidas",
  say: "No busques el material más limpio, sino el que menos emite en cada caso.",
  pista: "En la furgoneta, cada kilo de capó emite 20 kg de CO₂ en uso. En el coche de colección, solo 1.",
  lead: <>Elige el capó que menos CO₂ emite en cada vehículo, sumando fabricación y uso.</>,
  hint: "Cada kilo que lleva el vehículo emite 0,1 kg de CO₂ por cada 1000 km. El final de la vida no se cuenta. Valores orientativos.",
  action: "Sumar las emisiones",
  scene: (state, change) => <BonnetScene state={state} change={change} />,
};

export default function L30CicloVida() {
  return <Leccion2 id="tec2b-30" title="Sostenibilidad de los materiales y análisis de ciclo de vida" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { van: 4, old: 4 })} check={checkChoice} hojas={HOJAS} reto={RETO} />;
}
