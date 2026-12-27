"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Barras, Lista, Mandos, Tabla } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2 } from "./piezas";
import { CALIENTE, CALOR } from "./termicas";

/** Tecnología Industrial II · 06 Motores térmicos. Circuitos frigoríficos · 12. Eficiencia energética y cogeneración. */

export const FUEL = [500, 1000, 2000] as const;
export const PLACE = ["río", "piscina", "papelera"] as const;
/** Calor que puede aprovechar cada sitio, en kW. */
const DEMAND = [0, 150, 500] as const;
const [ELEC, HEAT, NEED, GOAL] = [0.35, 0.45, 300, 75];
export type Plant = { fuel: number; place: number };
export const electric = (s: Plant) => Math.round(FUEL[s.fuel] * ELEC);
export const warm = (s: Plant) => Math.min(Math.round(FUEL[s.fuel] * HEAT), DEMAND[s.place]);
export const total = (s: Plant) => Math.round(((electric(s) + warm(s)) / FUEL[s.fuel]) * 100);

export function checkPlant(s: Plant) {
  const made = Math.round(FUEL[s.fuel] * HEAT);
  if (s.place === 0) return { ok: false, message: `Los ${made} kW de calor se tiran al río. Solo se aprovecha la electricidad: el ${total(s)} %.` };
  if (electric(s) < NEED) return { ok: false, message: `Con ${FUEL[s.fuel]} kW de gas salen ${electric(s)} kW eléctricos, y hacen falta ${NEED} kW.` };
  if (total(s) < GOAL) return { ok: false, message: `Salen ${made} kW de calor y la ${PLACE[s.place]} solo usa ${warm(s)} kW. Se aprovecha el ${total(s)} % y se pide el ${GOAL} %.` };
  return { ok: true, message: `De 1000 kW de gas salen ${electric(s)} kW eléctricos y ${warm(s)} kW de calor útil: el ${total(s)} %. El calor sobrante tiene quien lo use.` };
}

type State = Plant & { checked: boolean };
const INITIAL: State = { fuel: 0, place: 0, checked: false };

function WaysScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "De 250 kWh de combustible salen 100 de electricidad" : "Tres maneras de gastar menos energía"}>
      {() =>
        beat === 0 ? (
          <Barras
            x={160}
            y={58}
            w={210}
            max={250}
            h={42}
            gap={74}
            size={21}
            rows={[
              ["combustible", 250, "250 kWh", CALOR],
              ["electricidad", 100, "100 kWh", TPAL.ok],
              ["calor perdido", 150, "150 kWh", TPAL.steelStroke],
            ]}
          />
        ) : (
          <Tabla
            x={44}
            y={72}
            cols={["camino", "por ejemplo"]}
            widths={[132, 260]}
            rowH={52}
            size={21}
            rows={[
              ["ahorrar", "apagar lo que no se usa"],
              ["mejorar", "cambiar la caldera"],
              ["recuperar", "usar el calor de escape"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

/** Reparto de 100 kWh en franjas cuyo ancho es proporcional a la energía. */
function Reparto() {
  const parts = [
    [35, "35 electricidad", TPAL.blueprint],
    [45, "45 calor útil", CALOR],
    [20, "20 perdido", TPAL.steelStroke],
  ] as const;
  const s = 1.9;
  return (
    <>
      <rect x={34} y={60} width={104} height={100 * s} fill={CALIENTE} stroke={TPAL.warn} strokeWidth={2} pointerEvents="none" />
      <T x={86} y={150} size={21} bold>
        100
      </T>
      <T x={86} y={176} size={19}>
        gas
      </T>
      {parts.map(([v, name, color], k) => {
        const from = 60 + parts.slice(0, k).reduce((a, p) => a + p[0], 0) * s;
        const to = from + (k - 1) * 14;
        return (
          <g key={name}>
            <path d={`M138,${q(from)} C190,${q(from)} 200,${q(to)} 252,${q(to)} v${q(v * s)} C200,${q(to + v * s)} 190,${q(from + v * s)} 138,${q(from + v * s)} Z`} fill={color} fillOpacity={0.55} pointerEvents="none" />
            <T x={264} y={to + (v * s) / 2 + 7} size={21} bold color={k === 1 ? TPAL.warn : color} anchor="start">
              {name}
            </T>
          </g>
        );
      })}
    </>
  );
}
function CogenScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "De 100 de gas salen 35 de electricidad y 45 de calor útil" : "Por separado harían falta 120 de combustible"}>
      {() =>
        beat === 0 ? (
          <Reparto />
        ) : (
          <>
            <T x={240} y={52} size={20} bold>
              para dar 35 y 45 de energía útil
            </T>
            <Barras
              x={150}
              y={88}
              w={230}
              max={120}
              h={46}
              gap={86}
              size={22}
              rows={[
                ["por separado", 120, "120", TPAL.steelStroke],
                ["juntas", 100, "100", TPAL.ok],
              ]}
            />
          </>
        )
      }
    </Lienzo>
  );
}

function AuditScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El calor debe usarse cerca y casi todo el año" : "Pasos de una auditoría energética"}>
      {() =>
        beat === 0 ? (
          <Tabla
            x={50}
            y={62}
            cols={["¿quién usa el calor?", "¿compensa?"]}
            widths={[234, 146]}
            rowH={50}
            size={21}
            rows={[
              ["hospital", "sí"],
              ["fábrica de papel", "sí"],
              ["pueblo a 20 km", "no"],
              ["solo en enero", "no"],
            ]}
          />
        ) : (
          <Lista x={70} y={70} gap={56} size={22} items={["medir lo que se gasta", "ver dónde se pierde", "calcular cada mejora", "comprobar el ahorro"]} />
        )
      }
    </Lienzo>
  );
}

function PlantScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { fuel, place, checked } = state;
  const ok = checkPlant(state).ok;
  const [f, e, used] = [FUEL[fuel], electric(state), warm(state)];
  const lost = f - e - used;
  const w = (v: number) => Math.max(1.6, v / 130);
  return (
    <Lienzo label={`Motor de ${f} kW de gas con el calor hacia: ${PLACE[place]}`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Motor de cogeneración" />
          <ForceArrow x1={12} y1={130} x2={56} y2={130} color={TPAL.warn} width={w(f) * 0.7} />
          <T x={36} y={104} size={16} bold color={TPAL.warn}>
            gas
          </T>
          <g pointerEvents="none">
            <rect x={60} y={96} width={76} height={68} rx={6} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={3} />
            <circle cx={98} cy={130} r={22} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.4} />
          </g>
          <T x={98} y={137} size={20} bold color={TPAL.blueprint}>
            G
          </T>
          <ForceArrow x1={140} y1={130} x2={188} y2={130} color={TPAL.ok} width={w(e)} />
          <T x={184} y={108} size={17} bold color={TPAL.ok}>
            {checked ? `${e} kW` : "eléctrica"}
          </T>
          <ForceArrow x1={98} y1={168} x2={98} y2={208} color={CALOR} width={w(f * HEAT)} />
          <T x={122} y={194} size={17} bold color={TPAL.warn} anchor="start">
            {`calor: ${Math.round(f * HEAT)} kW`}
          </T>
          <rect x={44} y={214} width={108} height={36} rx={5} fill={place === 0 ? TPAL.waterSoft : TPAL.accentSoft} stroke={place === 0 ? TPAL.water : TPAL.accent} strokeWidth={2.4} pointerEvents="none" />
          <T x={98} y={238} size={18} bold>
            {PLACE[place]}
          </T>
          {checked && (
            <T x={162} y={238} size={16} bold color={used >= f * HEAT ? TPAL.ok : TPAL.warn} anchor="start">
              {`usa ${used}`}
            </T>
          )}
          <path d="M112,96 V62 H126 V96" fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} pointerEvents="none" />
          <T x={122} y={292} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {checked ? `se pierden ${lost} kW` : "motor parado"}
          </T>
          <Mandos
            filas={[
              ["Gas que quema; kW", "gas", FUEL.map(String), fuel, (i) => change({ fuel: i })],
              ["El calor va a…", "calor", PLACE, place, (i) => change({ place: i })],
            ]}
            title="Planta"
            rows={[
              ["Electricidad: 300 kW", checked ? `${e} kW` : "sin probar", mark(checked, e >= NEED)],
              ["Aprovecha: 75 % o más", checked ? `${total(state)} %` : "sin probar", mark(checked, total(state) >= GOAL)],
            ]}
            badge={checked ? (ok ? "planta aprobada" : "planta descartada") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "eficiencia energética",
    title: "Lo mismo con menos",
    say: "La energía que no se gasta no hay que producirla, transportarla ni pagarla.",
    steps: [
      <div key="a">
        <p>Una central con un rendimiento del 40&nbsp;% quema <strong>250&nbsp;kWh</strong> para dar 100. El resto se va como calor.</p>
        <Formula tex="E_{\text{combustible}}=\frac{100}{0{,}4}=250\ \text{kWh}" />
      </div>,
      <p key="b">Hay tres caminos: <strong>ahorrar</strong> energía, usar equipos <strong>mejores</strong> y <strong>recuperar</strong> la que se pierde.</p>,
    ],
    scene: (beat) => <WaysScene beat={beat} />,
  },
  {
    eyebrow: "cogeneración",
    title: "Electricidad y calor a la vez",
    say: "El motor es el mismo. Cambia lo que se hace con el calor que sobra.",
    doubt: ["¿De dónde salen los 120?", "Con una central al 50 % y una caldera al 90 %: 35 / 0,5 = 70 para la electricidad y 45 / 0,9 = 50 para el calor."],
    steps: [
      <div key="a">
        <p>La <strong>cogeneración</strong> aprovecha el calor del escape y de la refrigeración. El total útil llega al 80&nbsp;%.</p>
        <Formula tex="\eta=\frac{35+45}{100}=0{,}8" />
      </div>,
      <div key="b">
        <p>Producir lo mismo <strong>por separado</strong> pide más combustible.</p>
        <Formula tex="\frac{120-100}{120}\approx 0{,}167" />
        <Note tone="purple">Se ahorra casi un 17&nbsp;%.</Note>
      </div>,
    ],
    scene: (beat) => <CogenScene beat={beat} />,
  },
  {
    eyebrow: "cuándo compensa",
    title: "Hace falta quien use el calor",
    say: "El calor viaja mal: en una tubería larga se pierde por el camino.",
    steps: [
      <p key="a">La cogeneración compensa si alguien necesita el calor <strong>cerca</strong> y <strong>casi todo el año</strong>. Si no, vuelve a tirarse.</p>,
      <p key="b">Una <strong>auditoría energética</strong> estudia un edificio o una fábrica y ordena las mejoras según lo que ahorran y lo que cuestan.</p>,
    ],
    scene: (beat) => <AuditScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "planta de cogeneración",
  title: "Que no sobre calor",
  say: "Un motor más grande da más electricidad, pero también más calor que colocar.",
  pista: "Compara el calor que sale con el que puede usar cada sitio.",
  lead: <>Elige el motor y el destino del calor para aprovechar el 75&nbsp;% del gas y dar 300&nbsp;kW eléctricos.</>,
  hint: "Del gas, el 35 % sale como electricidad y el 45 % como calor. La piscina usa hasta 150 kW y la papelera, 500 kW.",
  action: "Arrancar la planta",
  scene: (state, change) => <PlantScene state={state} change={change} />,
};

export default function L61Cogeneracion() {
  return <Leccion2 id="tec2b-61" title="Eficiencia energética y cogeneración" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { fuel: 3, place: 3 })} check={checkPlant} hojas={HOJAS} reto={RETO} />;
}
