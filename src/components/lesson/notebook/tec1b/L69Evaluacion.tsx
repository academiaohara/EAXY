"use client";

import { Formula, Note } from "../primitives";
import { TPAL } from "../tec1/dibujo-tec";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { leer } from "./automatica";
import { Ejes, at, type Marco } from "./electrico";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Mandos, Tabla } from "./sostenible";

/** Tecnología e Ingeniería I · 07 Tecnología sostenible · 10. Evaluación comparativa de soluciones. */

export const FIELDS = ["natural", "artificial", "híbrido"] as const;
/** Notas de 0 a 10: agua, horas de uso, coste de compra y coste de veinte años. */
export const MARKS = [
  { water: 1, hours: 3, buy: 9, life: 6 },
  { water: 9, hours: 9, buy: 1, life: 3 },
  { water: 6, hours: 7, buy: 5, life: 8 },
] as const;
export const FLOOR = 4;
export type Choice = { cost: number; weight: number; pick: number };

export function score(c: Choice, k: number) {
  const m = MARKS[k];
  const w = c.weight ? 2 : 1;
  const money = c.cost ? m.life : m.buy;
  return { money, total: (m.water * w + m.hours + money) / (w + 2), low: Math.min(m.water, m.hours, money) };
}

export function checkField(c: Choice) {
  const s = score(c, c.pick);
  if (c.cost === 0) return { ok: false, message: "Solo cuentas la compra. El césped natural parece barato y luego hay que segarlo y abonarlo durante veinte años." };
  if (c.weight === 0) return { ok: false, message: "El pueblo tiene cortes de agua cada verano y pidió que contara el doble. Los pesos salen de la necesidad, no de la comodidad." };
  if (c.pick === 0) return { ok: false, message: `El césped natural saca un ${n(s.total)}. Con un 1 en agua, en un pueblo con sequía no es viable.` };
  if (c.pick === 1) return { ok: false, message: `Tiene la media más alta, ${n(s.total)}, pero un 3 en coste. El ayuntamiento no puede pagarlo, y una buena media no lo arregla.` };
  return { ok: true, message: `El híbrido saca un ${n(s.total)} y no baja de 6 en nada. No es el primero en la media, pero es el que se puede mantener.` };
}

type State = Choice & { checked: boolean };
const INITIAL: State = { cost: 0, weight: 0, pick: 0, checked: false };

function CriteriaScene({ beat }: { beat: number }) {
  const rows = [
    ["es ecológico", "kg de CO₂ por viaje"],
    ["es barato", "€ en veinte años"],
    ["es para todos", "paradas con rampa"],
  ];
  return (
    <Lienzo label={beat === 0 ? "Criterios que no se pueden medir" : "Los mismos criterios convertidos en indicadores"}>
      {() => (
        <>
          <T x={118} y={62} size={22} bold color={TPAL.warn}>
            opinión
          </T>
          {beat >= 1 && (
            <T x={356} y={62} size={22} bold color={TPAL.ok}>
              indicador
            </T>
          )}
          {rows.map(([a, b], k) => (
            <g key={a}>
              <T x={118} y={118 + k * 58} size={21}>
                {a}
              </T>
              {beat >= 1 && <path d={`M206,${111 + k * 58} h44 m-9,-6 l9,6 l-9,6`} fill="none" stroke={TPAL.ink} strokeWidth={2.2} pointerEvents="none" />}
              {beat >= 1 && (
                <T x={356} y={118 + k * 58} size={21}>
                  {b}
                </T>
              )}
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function WeightScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Con pesos iguales, autobús y tranvía empatan" : "Si el CO₂ pesa el doble, gana el tranvía"}>
      {() => (
        <Tabla
          x={40}
          y={70}
          cols={["", beat ? "CO₂ (2)" : "CO₂ (1)", "coste (1)", "total"]}
          widths={[112, 96, 96, 96]}
          rowH={56}
          size={21}
          hot={beat ? 1 : undefined}
          rows={[
            ["autobús", "6", "8", beat ? "6,7" : "7"],
            ["tranvía", "9", "5", beat ? "7,7" : "7"],
          ]}
        />
      )}
    </Lienzo>
  );
}

const M: Marco = { x: 86, y: 246, w: 340, h: 180, xMax: 12, yMax: 400 };
function LifeScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "La farola barata cuesta la mitad al comprarla" : "A los cuatro años la farola barata ya sale más cara"}>
      {() => (
        <>
          <Ejes m={M} xs={beat ? [0, 4, 10] : [0, 10]} ys={[0, 60, 120, 400]} xName="años" yName="€ gastados" size={16} />
          <g pointerEvents="none">
            {beat === 0 ? (
              <>
                <circle cx={M.x + 8} cy={at(M, 0, 60)[1]} r={7} fill={TPAL.warn} />
                <circle cx={M.x + 8} cy={at(M, 0, 120)[1]} r={7} fill={TPAL.ok} />
              </>
            ) : (
              <>
                <path d={`M${at(M, 0, 60).join(",")} L${at(M, 11, 390).join(",")}`} stroke={TPAL.warn} strokeWidth={3.4} />
                <path d={`M${at(M, 0, 120).join(",")} L${at(M, 11, 285).join(",")}`} stroke={TPAL.ok} strokeWidth={3.4} />
                <circle cx={at(M, 4, 180)[0]} cy={at(M, 4, 180)[1]} r={6.5} fill={TPAL.ink} />
              </>
            )}
          </g>
          <T x={beat ? at(M, 9, 0)[0] - 8 : M.x + 24} y={beat ? at(M, 0, 345)[1] : at(M, 0, 60)[1] + 6} size={19} bold color={TPAL.warn} anchor={beat ? "end" : "start"}>
            barata
          </T>
          <T x={beat ? at(M, 9.4, 0)[0] : M.x + 24} y={beat ? at(M, 0, 205)[1] : at(M, 0, 120)[1] + 6} size={19} bold color={TPAL.ok} anchor="start">
            eficiente
          </T>
        </>
      )}
    </Lienzo>
  );
}

function FieldScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { cost, weight, pick, checked } = state;
  const s = score(state, pick);
  const ok = checkField(state).ok;
  const grass = ["#4ade80", "#22c55e", "#86efac"][pick];
  return (
    <Lienzo label={`Campo ${FIELDS[pick]}, con ${cost ? "el coste de veinte años" : "el coste de compra"} y el agua con peso ${weight ? 2 : 1}`}>
      {() => (
        <>
          <Caption x={14} y={20} text="El campo de fútbol del pueblo" />
          <g pointerEvents="none">
            <rect x={26} y={34} width={204} height={96} fill={grass} stroke={TPAL.ok} strokeWidth={2.4} />
            {pick !== 0 && [0, 1, 2, 3].map((k) => <rect key={k} x={26 + k * 51} y={34} width={25.5} height={96} fill="#ffffff" fillOpacity={pick === 1 ? 0.22 : 0.12} />)}
            <path d="M128,34 V130 M26,58 h26 v48 h-26 M230,58 h-26 v48 h26" fill="none" stroke="#ffffff" strokeWidth={2.4} />
            <circle cx={128} cy={82} r={18} fill="none" stroke="#ffffff" strokeWidth={2.4} />
          </g>
          <Tabla
            x={12}
            y={144}
            cols={["", weight ? "agua ×2" : "agua", "horas", "coste", "nota"]}
            widths={[60, 56, 42, 36, 38]}
            rowH={28}
            size={14}
            hot={pick}
            rows={FIELDS.map((f, k) => {
              const v = score(state, k);
              return [f, String(MARKS[k].water), String(MARKS[k].hours), String(v.money), checked ? n(v.total) : "?"];
            })}
          />
          <T x={128} y={280} size={14} color={TPAL.muted}>
            notas de 0 a 10; más es mejor
          </T>
          <Mandos
            filas={[
              ["El coste cuenta", "coste", ["la compra", "20 años"], cost, (k) => change({ cost: k })],
              ["El agua pesa", "agua", ["igual", "el doble"], weight, (k) => change({ weight: k })],
              ["Se elige el césped", "césped", FIELDS, pick, (k) => change({ pick: k })],
            ]}
            title="Pleno del ayuntamiento"
            rows={[
              ["coste de toda la vida", checked ? (cost ? "sí" : "no") : "sin probar", mark(checked, cost === 1)],
              ["pesos acordados", checked ? (weight ? "sí" : "no") : "sin probar", mark(checked, weight === 1)],
              ["ninguna nota bajo 4", checked ? `mínima: ${s.low}` : "sin probar", mark(checked, s.low >= FLOOR)],
            ]}
            badge={checked ? (ok ? "propuesta aprobada" : "propuesta rechazada") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "indicadores",
    title: "De la opinión al dato",
    say: "Si dos personas no pueden medirlo y obtener lo mismo, todavía no es un indicador.",
    steps: [
      <p key="a">Con estas frases no se puede comparar nada. Cada persona entiende una cosa distinta.</p>,
      <p key="b">Un <strong>indicador</strong> tiene unidad y se mide igual en todas las opciones. Hacen falta ambientales, sociales y económicos.</p>,
    ],
    scene: (beat) => <CriteriaScene beat={beat} />,
  },
  {
    eyebrow: "matriz de decisión",
    title: "Los pesos también deciden",
    say: "Cambiar los pesos hasta que gane tu favorita no es evaluar.",
    doubt: ["¿Y si un cambio pequeño cambia el ganador?", "La decisión es sensible a los pesos. Hay que decirlo y explicar por qué se eligieron esos."],
    steps: [
      <p key="a">Cada opción recibe una nota de 0 a 10 en cada criterio. Con pesos iguales, estas dos empatan.</p>,
      <div key="b">
        <p>El <strong>peso</strong> dice cuánto importa cada criterio. Se acuerda antes de poner las notas.</p>
        <Formula tex={String.raw`\frac{9 \cdot 2 + 5 \cdot 1}{2 + 1} \approx 7{,}7`} />
      </div>,
    ],
    scene: (beat) => <WeightScene beat={beat} />,
  },
  {
    eyebrow: "coste total",
    title: "El precio no es el coste",
    say: "En la etiqueta solo aparece el primer punto de la recta.",
    steps: [
      <p key="a">Una farola cuesta 60&nbsp;€ y la otra, 120. Pero la primera gasta 30&nbsp;€ de luz al año y la segunda, 15.</p>,
      <div key="b">
        <p>A los 4 años han costado lo mismo. A los 10:</p>
        <Formula tex={String.raw`60 + 30 \cdot 10 = 360\ \text{€}`} />
        <Formula tex={String.raw`120 + 15 \cdot 10 = 270\ \text{€}`} />
        <Note tone="purple">Es el coste del ciclo de vida.</Note>
      </div>,
    ],
    scene: (beat) => <LifeScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "un ayuntamiento",
  title: "La mejor media no siempre gana",
  say: "Primero arregla la evaluación. Elegir viene después.",
  pista: "Con los pesos acordados, mira las notas una a una. ¿Qué césped no tiene ninguna por debajo de 4?",
  lead: <>Elige el césped de un pueblo con sequía. El agua debe contar el doble y ninguna nota puede bajar de 4.</>,
  hint: "Decide qué coste se cuenta, cuánto pesa el agua y qué césped se propone.",
  action: "Llevarlo al pleno",
  scene: (state, change) => <FieldScene state={state} change={change} />,
};

export default function L69Evaluacion() {
  return <Leccion id="tec1b-69" title="Evaluación de soluciones sostenibles" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { cost: 2, weight: 2, pick: 3 })} check={checkField} hojas={HOJAS} reto={RETO} />;
}
