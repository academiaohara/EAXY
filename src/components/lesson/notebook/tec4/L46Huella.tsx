"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Caja } from "./control";
import { Fila, mark } from "./fila";
import { Leccion } from "./programacion";
import { Apilada, Casa, Leyenda, Persona } from "./sostenible";

/** Tecnología 4.º ESO · 07 Tecnología sostenible · 1. Consumo energético y huella de carbono. */

export const HEATS = [19, 21, 23] as const;
/** Trayecto diario: kg de CO₂ al año y minutos al día. */
export const COMMUTES = [
  { name: "coche solo", kg: 2400, min: 50 },
  { name: "compartido", kg: 1200, min: 60 },
  { name: "tren", kg: 360, min: 110 },
] as const;
export const TRIPS = [
  { name: "avión", kg: 1800 },
  { name: "coche", kg: 320 },
  { name: "tren", kg: 144 },
] as const;
/** Consumo eléctrico anual en kWh. */
export const POWER = [3000, 2400] as const;
export const GRID = 0.2;
export const PEOPLE = 3;
export const GOAL = 1.3;
export const MIN_HOME = 20;
export const MAX_COMMUTE = 80;
export type Home = { heat: number; commute: number; trip: number; power: number };
/** kg de CO₂ al año de cada partida. La calefacción gasta 200 kg por cada grado por encima de 12. */
export const partsOf = (s: Home) => ({ heat: 200 * (HEATS[s.heat] - 12), commute: COMMUTES[s.commute].kg, trip: TRIPS[s.trip].kg, power: POWER[s.power] * GRID });
export const perPerson = (s: Home) => {
  const p = partsOf(s);
  return (p.heat + p.commute + p.trip + p.power) / PEOPLE / 1000;
};

const NAMES = { heat: "la calefacción", commute: "ir al trabajo", trip: "el viaje de vacaciones", power: "la electricidad" } as const;

export function checkHome(s: Home) {
  if (HEATS[s.heat] < MIN_HOME) return { ok: false, message: `Con la casa a ${HEATS[s.heat]}\u00a0°C se pasa frío: piden ${MIN_HOME} o más. Busca el ahorro en otra partida.` };
  const c = COMMUTES[s.commute];
  if (c.min > MAX_COMMUTE) return { ok: false, message: `En tren se tardan ${c.min} minutos al día y solo hay ${MAX_COMMUTE}. Hace falta otra forma de ir al trabajo.` };
  const t = perPerson(s);
  if (t > GOAL) {
    const parts = partsOf(s);
    const worst = (Object.keys(parts) as (keyof typeof parts)[]).reduce((a, b) => (parts[b] > parts[a] ? b : a));
    return { ok: false, message: `Salen ${n(t)}\u00a0t por persona. Lo que más pesa es ${NAMES[worst]}: ${parts[worst]}\u00a0kg al año.` };
  }
  return { ok: true, message: `Bajan a ${n(t)}\u00a0t por persona, con la casa a ${HEATS[s.heat]}\u00a0°C y ${c.min} minutos de trayecto. Han actuado donde más pesaba.` };
}

const INITIAL: Home = { heat: 2, commute: 0, trip: 0, power: 0 };
const read = (s: Partial<Home>): Home => ({ heat: index(s.heat, 3, 2), commute: index(s.commute, 3, 0), trip: index(s.trip, 3, 0), power: index(s.power, 2, 0) });
const COLORS = { heat: "#ea580c", commute: TPAL.blueprint, trip: TPAL.accent, power: "#ca8a04" } as const;

function FactorScene({ beat }: { beat: number }) {
  const rows = [
    { name: "electricidad", kwh: 3000, f: "× 0,2", kg: 600 },
    { name: "gas", kwh: 8000, f: "× 0,2", kg: 1600 },
  ];
  return (
    <Lienzo label={beat === 0 ? "3000 kilovatios hora de electricidad emiten 600 kilos" : "8000 kilovatios hora de gas emiten 1600 kilos"}>
      {() => (
        <>
          {rows.slice(0, beat + 1).map((r, k) => {
            const y = 96 + k * 130;
            return (
              <g key={r.name}>
                <T x={90} y={y - 38} size={18} bold color={k ? TPAL.copperDark : TPAL.blueprint}>
                  {r.name}
                </T>
                <Caja x={90} y={y} w={140} h={48} size={18} text={`${r.kwh} kWh`} color={k ? TPAL.copperDark : TPAL.blueprint} fill={k ? TPAL.copperLight : TPAL.blueprintSoft} />
                <Flecha x1={170} y1={y} x2={308} y2={y} width={2.6} head={8} />
                <T x={236} y={y - 14} size={18} bold color={TPAL.accent}>
                  {r.f}
                </T>
                <Caja x={388} y={y} w={140} h={48} size={18} text={`${r.kg} kg CO₂`} color={TPAL.warn} fill={TPAL.warnSoft} />
              </g>
            );
          })}
          <T x={240} y={296} size={16} color={TPAL.muted}>
            en un año
          </T>
        </>
      )}
    </Lienzo>
  );
}

function PeopleScene({ beat }: { beat: number }) {
  const bars = [
    { name: "coche", v: 2.4 },
    { name: "calefacción", v: 1.6 },
    { name: "avión", v: 1.4 },
    { name: "luz", v: 0.6 },
  ];
  return (
    <Lienzo label={beat === 0 ? "Huella de un hogar: coche 2,4, calefacción 1,6, avión 1,4 y luz 0,6 toneladas" : "6 toneladas entre 3 personas son 2 por persona"}>
      {() => (
        <>
          {bars.map((b, k) => (
            <g key={b.name}>
              <T x={126} y={48 + k * 42} size={17} bold anchor="end" color={k < 3 ? TPAL.warn : TPAL.muted}>
                {b.name}
              </T>
              <rect x={138} y={30 + k * 42} width={q(b.v * 100)} height={26} rx={4} fill={k < 3 ? TPAL.warn : TPAL.steelDark} fillOpacity={0.75} />
              <T x={148 + b.v * 100} y={49 + k * 42} size={17} bold anchor="start" color={k < 3 ? TPAL.warn : TPAL.muted}>
                {`${n(b.v)} t`}
              </T>
            </g>
          ))}
          {beat >= 1 && (
            <g>
              {[0, 1, 2].map((k) => (
                <Persona key={k} x={160 + k * 80} y={272} k={1.05} />
              ))}
              {[0, 1, 2].map((k) => (
                <T key={k} x={160 + k * 80} y={300} size={18} bold color={TPAL.blueprint}>
                  2 t
                </T>
              ))}
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function BillScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Factura: 12 euros de potencia contratada" : "Factura: 12 euros de potencia y 37,5 de energía"}>
      {() => (
        <>
          <rect x={90} y={24} width={300} height={232} rx={8} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2.2} />
          <T x={110} y={56} size={18} bold anchor="start" color={TPAL.muted}>
            factura de un mes
          </T>
          <path d="M90,72 H390" stroke={TPAL.steelMid} strokeWidth={1.6} />
          <T x={110} y={106} size={19} bold anchor="start" color={TPAL.accent}>
            potencia
          </T>
          <T x={110} y={130} size={16} anchor="start" color={TPAL.muted}>
            4 kW × 3 €
          </T>
          <T x={370} y={112} size={20} bold anchor="end" color={TPAL.accent}>
            12 €
          </T>
          {beat >= 1 && (
            <g>
              <T x={110} y={172} size={19} bold anchor="start" color={TPAL.blueprint}>
                energía
              </T>
              <T x={110} y={196} size={16} anchor="start" color={TPAL.muted}>
                250 kWh × 0,15 €
              </T>
              <T x={370} y={178} size={20} bold anchor="end" color={TPAL.blueprint}>
                37,50 €
              </T>
              <path d="M90,212 H390" stroke={TPAL.steelMid} strokeWidth={1.6} />
              <T x={370} y={241} size={20} bold anchor="end">
                49,50 €
              </T>
            </g>
          )}
          <T x={240} y={288} size={16} color={TPAL.muted}>
            sin impuestos
          </T>
        </>
      )}
    </Lienzo>
  );
}

function HomeScene({ state: s, tested, onChange }: { state: Home; tested: boolean; onChange: (s: Home) => void }) {
  const res = checkHome(s);
  const p = partsOf(s);
  const t = perPerson(s);
  const scale = 224 / 7000;
  const limit = q(12 + GOAL * PEOPLE * 1000 * scale);
  return (
    <Lienzo label={`Casa a ${HEATS[s.heat]} grados; trabajo en ${COMMUTES[s.commute].name}; vacaciones en ${TRIPS[s.trip].name}`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Hogar de tres personas" />
          <Casa x={30} y={128} w={84} h={54} roof={32} fill={HEATS[s.heat] < MIN_HOME ? TPAL.blueprintSoft : "#ffedd5"} />
          <T x={72} y={107} size={16} bold color={HEATS[s.heat] < MIN_HOME ? TPAL.blueprint : TPAL.warn}>
            {`${HEATS[s.heat]} °C`}
          </T>
          {[0, 1, 2].map((k) => (
            <Persona key={k} x={150 + k * 32} y={128} k={0.9} />
          ))}
          <Caption x={12} y={160} text="Emisiones de un año" />
          <Apilada x={12} y={170} scale={scale} parts={[{ v: p.heat, color: COLORS.heat }, { v: p.commute, color: COLORS.commute }, { v: p.trip, color: COLORS.trip }, { v: p.power, color: COLORS.power }]} />
          <path d={`M${limit},168 V202`} stroke={TPAL.ok} strokeWidth={2.4} strokeDasharray="4 3" />
          <T x={limit} y={216} size={12} bold color={TPAL.ok}>
            objetivo
          </T>
          <Leyenda x={12} y={240} color={COLORS.heat} text="calefacción" />
          <Leyenda x={128} y={240} color={COLORS.commute} text="trabajo" />
          <Leyenda x={12} y={260} color={COLORS.trip} text="vacaciones" />
          <Leyenda x={128} y={260} color={COLORS.power} text="electricidad" />
          {tested && <Badge x={125} y={292} text={res.ok ? "objetivo cumplido" : HEATS[s.heat] < MIN_HOME ? "casa fría" : COMMUTES[s.commute].min > MAX_COMMUTE ? "trayecto largo" : "demasiadas emisiones"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={20} title="Temperatura de la casa" options={HEATS.map((v) => `${v} °C`)} active={s.heat} name="casa" onPick={(heat) => onChange({ ...s, heat })} />
          <Fila y={68} title="Ir al trabajo" options={COMMUTES.map((c) => c.name)} active={s.commute} name="trabajo" onPick={(commute) => onChange({ ...s, commute })} />
          <Fila y={116} title="Viaje de vacaciones" options={TRIPS.map((c) => c.name)} active={s.trip} name="vacaciones" onPick={(trip) => onChange({ ...s, trip })} />
          <Fila y={164} title="Aparatos y luces" options={["los de ahora", "eficientes"]} active={s.power} name="aparatos" onPick={(power) => onChange({ ...s, power })} />
          <SpecRow x={256} y={210} w={208} label="≤ 1,3 t por persona" value={tested ? `${n(t)} t` : "sin probar"} status={mark(tested, t <= GOAL)} />
          <SpecRow x={256} y={238} w={208} label="casa a ≥ 20 °C" value={`${HEATS[s.heat]} °C`} status={mark(tested, HEATS[s.heat] >= MIN_HOME)} />
          <SpecRow x={256} y={266} w={208} label="trayecto ≤ 80 min" value={`${COMMUTES[s.commute].min} min`} status={mark(tested, COMMUTES[s.commute].min <= MAX_COMMUTE)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L46Huella() {
  return (
    <Leccion
      id="tec4-46"
      title="Consumo y huella de carbono"
      teoria={[
        {
          eyebrow: "huella de carbono",
          title: "Del consumo a las emisiones",
          tutor: { say: ["El factor de emisión traduce energía a kilos de CO₂."], doubts: [{ id: "eq", label: "¿Por qué se dice «equivalente»?", message: "Porque también se cuentan otros gases, como el metano. Cada uno se convierte en el CO₂ que calentaría lo mismo." }] },
          scene: (beat) => <FactorScene beat={beat} />,
          steps: [
            <div key="a">
              <p>La <strong>huella de carbono</strong> suma el CO₂ que emite una actividad. Se calcula con un <strong>factor de emisión</strong>, los kilos por cada kWh:</p>
              <Formula tex={String.raw`3000 \cdot 0{,}2 = 600\ \text{kg}`} />
            </div>,
            <div key="b">
              <p>Con el gas se hace igual:</p>
              <Formula tex={String.raw`8000 \cdot 0{,}2 = 1600\ \text{kg}`} />
              <p>El factor de la electricidad cambia cada año: baja cuando hay más renovables.</p>
            </div>,
          ],
        },
        {
          eyebrow: "comparar",
          title: "La huella por persona",
          tutor: { say: ["Antes de ahorrar, mira qué barra es la más larga."] },
          scene: (beat) => <PeopleScene beat={beat} />,
          steps: [
            <p key="a">En este hogar pesan más el <strong>transporte</strong> y la <strong>calefacción</strong> que la luz.</p>,
            <div key="b">
              <p>Suman 6&nbsp;t al año. Para comparar hogares se reparte entre quienes viven en él:</p>
              <Formula tex={String.raw`\frac{6}{3} = 2\ \text{t por persona}`} />
            </div>,
          ],
        },
        {
          eyebrow: "factura",
          title: "Potencia y energía se pagan aparte",
          tutor: { say: ["La potencia se paga aunque no enciendas nada."], doubts: [{ id: "salta", label: "¿Y si contrato poca potencia?", message: "Se corta la luz cuando conectas a la vez más kilovatios de los contratados." }] },
          scene: (beat) => <BillScene beat={beat} />,
          steps: [
            <p key="a">La <strong>potencia contratada</strong> es lo máximo que se puede usar a la vez. Se paga todos los meses, en kW.</p>,
            <div key="b">
              <p>La <strong>energía</strong> es lo que se ha gastado, en kWh.</p>
              <Note tone="blue">Gastar menos kWh baja la factura y la huella. Contratar menos kW solo baja la factura.</Note>
            </div>,
          ],
        },
      ]}
      reto={{
        eyebrow: "una familia",
        title: "Reduce la huella de un hogar",
        lead: <>La familia quiere bajar a 1,3&nbsp;t por persona, con la casa a 20&nbsp;°C o más y 80&nbsp;minutos diarios de trayecto como máximo.</>,
        hint: "Elige una opción en cada fila y calcula el año. Solo se cuentan la casa y los viajes.",
        action: "Calcular el año",
        initial: INITIAL,
        read,
        check: checkHome,
        scene: (s, tested, onChange) => <HomeScene state={s} tested={tested} onChange={onChange} />,
        tutor: { say: ["Un cambio en la partida más grande vale más que varios en la pequeña."], doubts: [{ id: "pista", label: "Dame una pista", message: "1,3 t por persona son 3900 kg entre los tres. Prueba primero con el tramo más largo de la barra." }] },
      }}
    />
  );
}
