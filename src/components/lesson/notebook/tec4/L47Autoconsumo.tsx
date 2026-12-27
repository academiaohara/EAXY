"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Grafica } from "./control";
import { Fila, mark } from "./fila";
import { Leccion } from "./programacion";
import { Casa, Panel } from "./sostenible";

/** Tecnología 4.º ESO · 07 Tecnología sostenible · 2. Renovables, almacenamiento y autoconsumo. */

/** Producción relativa de cada hora entre las 7 y las 19; la suma del día vale 1. */
const RAW = Array.from({ length: 24 }, (_, h) => (h >= 7 && h < 19 ? Math.sin(((h + 0.5 - 7) / 12) * Math.PI) : 0));
const SUM = RAW.reduce((a, b) => a + b, 0);
export const SUN = RAW.map((v) => v / SUM);
/** kWh por kWp en un día despejado: 5 horas de sol pico con un rendimiento del 80 %. */
export const YIELD = 5 * 0.8;

export const PANELS = [1, 2, 3] as const;
export const BATTERIES = [3, 6, 9] as const;
/** Hora a la que arranca la bomba de agua, que gasta 1 kW durante dos horas. */
export const PUMPS = [6, 12, 20] as const;
/** Cielo de los tres días: despejado, nublado y despejado. */
export const DAYS = [1, 0.25, 1] as const;
export const BUDGET = 6000;
export type Refuge = { panel: number; battery: number; pump: number };
export const costOf = (s: Refuge) => PANELS[s.panel] * 1000 + BATTERIES[s.battery] * 400;

const drawAt = (h: number, pump: number) => 0.1 + (h >= 18 && h < 23 ? 0.4 : 0) + (h === pump || h === pump + 1 ? 1 : 0);

/** Balance hora a hora de tres días. La batería empieza a la mitad. */
export function runRefuge(s: Refuge) {
  const cap = BATTERIES[s.battery];
  const level = [cap / 2];
  let missing = 0;
  let darkHours = 0;
  let wasted = 0;
  for (const sky of DAYS)
    for (let h = 0; h < 24; h += 1) {
      const next = level[level.length - 1] + PANELS[s.panel] * YIELD * SUN[h] * sky - drawAt(h, PUMPS[s.pump]);
      if (next < -1e-9) {
        missing -= next;
        darkHours += 1;
      }
      wasted += Math.max(0, next - cap);
      level.push(Math.max(0, Math.min(cap, next)));
    }
  return { level, missing, darkHours, wasted };
}

export function checkRefuge(s: Refuge) {
  const r = runRefuge(s);
  const cost = costOf(s);
  if (r.darkHours > 0) {
    const daily = PANELS[s.panel] * YIELD;
    if (daily < 6.4) return { ok: false, message: `Se queda ${r.darkHours} horas sin luz. Los paneles dan ${n(daily)}\u00a0kWh en un día de sol y el refugio gasta 6,4: nunca se recupera.` };
    if (s.pump !== 1) return { ok: false, message: `Se queda ${r.darkHours} horas sin luz. La bomba gasta 2\u00a0kWh de la batería cuando no hay sol. Cámbiala de hora.` };
    return { ok: false, message: `Se queda ${r.darkHours} horas sin luz y con sol se pierden ${n(r.wasted, 1)}\u00a0kWh porque la batería está llena. Falta sitio donde guardar.` };
  }
  if (cost > BUDGET) return { ok: false, message: `Hay luz los tres días, pero cuesta ${cost}\u00a0€ y hay ${BUDGET}. Sobran paneles: con sol se pierden ${n(r.wasted, 1)}\u00a0kWh.` };
  return { ok: true, message: `Hay luz los tres días, también el nublado, y cuesta ${cost}\u00a0€. La bomba usa el sol en el momento en que sale.` };
}

const INITIAL: Refuge = { panel: 0, battery: 0, pump: 2 };
const read = (s: Partial<Refuge>): Refuge => ({ panel: index(s.panel, 3, 0), battery: index(s.battery, 3, 0), pump: index(s.pump, 3, 2) });

const HOME = Array.from({ length: 25 }, (_, h) => 0.35 + 0.9 * Math.exp(-((h - 8) ** 2) / 3) + 1.9 * Math.exp(-((h - 21) ** 2) / 5));
const SOLAR = Array.from({ length: 25 }, (_, h) => 12 * (SUN[h] ?? 0));

function DayScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Los paneles producen al mediodía" : "El consumo es mayor por la noche"}>
      {(id) => (
        <>
          <Grafica id={`${id}-d`} x={40} y={40} w={400} h={190} min={0} max={2.6} cols={8} series={[{ pts: SOLAR, color: "#ca8a04", width: 3.4 }, ...(beat >= 1 ? [{ pts: HOME, color: TPAL.blueprint, width: 3.4 }] : [])]} />
          {[0, 6, 12, 18, 24].map((h) => (
            <T key={h} x={40 + (h * 400) / 24} y={252} size={15} color={TPAL.muted}>
              {`${h} h`}
            </T>
          ))}
          <T x={220} y={28} size={18} bold color="#a16207">
            producción solar
          </T>
          {beat >= 1 && (
            <T x={390} y={28} size={18} bold color={TPAL.blueprint}>
              consumo
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function StoreScene({ beat }: { beat: number }) {
  const rows = [{ name: "sin batería", used: 7.2, text: "60 %" }, { name: "con batería", used: 11.2, text: "93 %" }].slice(0, beat + 1);
  return (
    <Lienzo label={beat === 0 ? "Sin batería se aprovechan 7,2 de 12 kilovatios hora" : "Con batería se aprovechan 11,2 de 12"}>
      {() => (
        <>
          {rows.map((r, k) => {
            const y = 60 + k * 126;
            return (
              <g key={r.name}>
                <T x={40} y={y - 14} size={18} bold anchor="start" color={k ? TPAL.ok : TPAL.warn}>
                  {r.name}
                </T>
                <rect x={40} y={y} width={336} height={44} rx={5} fill="#fef9c3" stroke="#ca8a04" strokeWidth={2} />
                <rect x={40} y={y} width={7.2 * 28} height={44} rx={5} fill={TPAL.blueprint} fillOpacity={0.75} />
                {k > 0 && <rect x={40 + 7.2 * 28} y={y} width={4 * 28} height={44} fill={TPAL.ok} fillOpacity={0.75} />}
                <T x={40 + 3.6 * 28} y={y + 29} size={18} bold color="#ffffff">
                  7,2 kWh
                </T>
                {k > 0 && (
                  <T x={40 + 9.2 * 28} y={y + 29} size={18} bold color="#ffffff">
                    4 kWh
                  </T>
                )}
                <T x={420} y={y + 30} size={21} bold color={k ? TPAL.ok : TPAL.warn}>
                  {r.text}
                </T>
                <T x={208} y={y + 66} size={15} color={TPAL.muted}>
                  {k ? "de día; guardado; vertido a la red" : "gastado al momento; el resto va a la red"}
                </T>
              </g>
            );
          })}
        </>
      )}
    </Lienzo>
  );
}

function SizeScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "3 kilovatios pico dan 12 kilovatios hora al día" : "En un día nublado dan 3 kilovatios hora"}>
      {() => (
        <>
          <circle cx={90} cy={72} r={24} fill="#fde047" stroke="#ca8a04" strokeWidth={2.4} />
          {beat >= 1 && <path d="M80,104 a16,16 0 0 1 4,-31 a22,22 0 0 1 42,4 a14,14 0 0 1 4,27 Z" fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.2} />}
          {[0, 1, 2].map((k) => (
            <Panel key={k} x={186 + k * 86} y={60} w={74} h={48} />
          ))}
          <T x={309} y={134} size={18} bold color={TPAL.blueprint}>
            3 kWp
          </T>
          <T x={150} y={194} size={18} bold anchor="end" color="#a16207">
            despejado
          </T>
          <rect x={164} y={174} width={216} height={30} rx={4} fill="#eab308" fillOpacity={0.8} />
          <T x={392} y={196} size={19} bold anchor="start" color="#a16207">
            12 kWh
          </T>
          {beat >= 1 && (
            <g>
              <T x={150} y={252} size={18} bold anchor="end" color={TPAL.steelStroke}>
                nublado
              </T>
              <rect x={164} y={232} width={54} height={30} rx={4} fill={TPAL.steelDark} />
              <T x={230} y={254} size={19} bold anchor="start" color={TPAL.steelStroke}>
                3 kWh
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function RefugeScene({ state: s, tested, onChange }: { state: Refuge; tested: boolean; onChange: (s: Refuge) => void }) {
  const r = runRefuge(s);
  const res = checkRefuge(s);
  const lit = tested && r.darkHours === 0;
  const cap = BATTERIES[s.battery];
  return (
    <Lienzo label={`Refugio con ${PANELS[s.panel]} kilovatios pico, batería de ${cap} kilovatios hora y bomba a las ${PUMPS[s.pump]}`}>
      {(id) => (
        <>
          <Caption x={12} y={20} text="Refugio sin red eléctrica" />
          <Casa x={24} y={128} w={78} h={48} roof={34} />
          <rect x={52} y={94} width={22} height={20} fill={lit ? "#fde047" : tested ? "#334155" : "#ffffff"} stroke={TPAL.steelStroke} strokeWidth={1.8} />
          {Array.from({ length: PANELS[s.panel] }, (_, k) => (
            <Panel key={k} x={124 + k * 38} y={42} w={34} h={24} />
          ))}
          <rect x={126} y={128 - (24 + s.battery * 9)} width={30} height={24 + s.battery * 9} rx={4} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2} />
          <T x={166} y={122} size={13} bold anchor="start" color={TPAL.ok}>
            {`${cap} kWh`}
          </T>
          <Caption x={12} y={158} text="Carga de la batería" />
          <Grafica id={`${id}-r`} x={34} y={166} w={204} h={78} min={0} max={cap} cols={3} series={tested ? [{ pts: r.level, color: res.ok || r.darkHours === 0 ? TPAL.ok : TPAL.warn, width: 2.4 }] : []} />
          <T x={29} y={176} size={11.5} bold anchor="end" color={TPAL.muted}>
            {String(cap)}
          </T>
          <T x={29} y={243} size={11.5} bold anchor="end" color={TPAL.muted}>
            0
          </T>
          {["sol", "nubes", "sol"].map((d, k) => (
            <T key={k} x={68 + k * 68} y={259} size={12} bold color={TPAL.muted}>
              {d}
            </T>
          ))}
          {tested && <Badge x={136} y={289} text={res.ok ? "tres días con luz" : r.darkHours > 0 ? "se queda a oscuras" : "demasiado caro"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={20} title="Paneles" options={PANELS.map((v) => `${v} kWp`)} active={s.panel} name="paneles" onPick={(panel) => onChange({ ...s, panel })} />
          <Fila y={68} title="Batería" options={BATTERIES.map((v) => `${v} kWh`)} active={s.battery} name="batería" onPick={(battery) => onChange({ ...s, battery })} />
          <Fila y={116} title="Hora de la bomba de agua" options={PUMPS.map((v) => `${v}:00`)} active={s.pump} name="bomba" onPick={(pump) => onChange({ ...s, pump })} />
          <SpecRow x={256} y={178} w={208} label="0 horas sin luz" value={tested ? String(r.darkHours) : "sin probar"} status={mark(tested, r.darkHours === 0)} />
          <SpecRow x={256} y={206} w={208} label="precio ≤ 6000 €" value={`${costOf(s)} €`} status={mark(tested, costOf(s) <= BUDGET)} />
          <T x={258} y={252} size={12.5} anchor="start" color={TPAL.muted}>
            un día gasta 6,4 kWh
          </T>
          <T x={258} y={270} size={12.5} anchor="start" color={TPAL.muted}>
            1 kWp; 1000 €; 4 kWh con sol
          </T>
          <T x={258} y={288} size={12.5} anchor="start" color={TPAL.muted}>
            1 kWh de batería; 400 €
          </T>
        </>
      )}
    </Lienzo>
  );
}

export default function L47Autoconsumo() {
  return (
    <Leccion
      id="tec4-47"
      title="Renovables y almacenamiento"
      teoria={[
        {
          eyebrow: "intermitencia",
          title: "El sol no espera",
          tutor: { say: ["Producir mucho no basta: hay que producir a tiempo."], doubts: [{ id: "red", label: "¿Cómo lo resuelve la red?", message: "Combina fuentes distintas, guarda energía y pide a algunos consumos que cambien de hora. Una red inteligente lo coordina con sensores." }] },
          scene: (beat) => <DayScene beat={beat} />,
          steps: [
            <p key="a">Un panel produce cuando hay sol. El viento tampoco avisa. Son fuentes <strong>intermitentes</strong>.</p>,
            <p key="b">En una casa se gasta más por la noche. Hay dos salidas: <strong>guardar</strong> energía o <strong>mover el consumo</strong> a las horas de sol.</p>,
          ],
        },
        {
          eyebrow: "almacenamiento",
          title: "Guardar lo que sobra",
          tutor: { say: ["Una batería no produce: cambia la hora."], doubts: [{ id: "otros", label: "¿Hay otras formas de guardar?", message: "Sí. El bombeo hidráulico sube agua a un embalse y la turbina después. También se puede fabricar hidrógeno." }] },
          scene: (beat) => <StoreScene beat={beat} />,
          steps: [
            <div key="a">
              <p>El <strong>autoconsumo</strong> usa la energía donde se produce. De 12&nbsp;kWh, esta casa gasta 7,2 al momento:</p>
              <Formula tex={String.raw`\frac{7{,}2}{12} = 60\ \%`} />
            </div>,
            <div key="b">
              <p>Con una batería guarda 4&nbsp;kWh para la noche:</p>
              <Formula tex={String.raw`\frac{7{,}2 + 4}{12} \approx 93\ \%`} />
            </div>,
          ],
        },
        {
          eyebrow: "dimensionar",
          title: "Cuánto dan los paneles",
          tutor: { say: ["Una instalación aislada se calcula con el día malo."] },
          scene: (beat) => <SizeScene beat={beat} />,
          steps: [
            <div key="a">
              <p>La potencia de un panel se da en <strong>kWp</strong>, los kW a pleno sol. Con 5&nbsp;horas de <strong>sol pico</strong> y un rendimiento del 80&nbsp;%:</p>
              <Formula tex={String.raw`3 \cdot 5 \cdot 0{,}8 = 12\ \text{kWh}`} />
            </div>,
            <div key="b">
              <p>Con nubes puede quedarse en la cuarta parte.</p>
              <Note tone="blue">En una casa con red, lo que falta se compra. Un refugio aislado depende de la batería.</Note>
            </div>,
          ],
        },
      ]}
      reto={{
        eyebrow: "un refugio de montaña",
        title: "Da luz a un refugio tres días",
        lead: <>El refugio no tiene red. Debe tener luz y agua tres días, con el segundo nublado, por 6000&nbsp;€ o menos.</>,
        hint: "Elige los paneles, la batería y la hora de la bomba, que gasta 2\u00a0kWh al día. La batería empieza a la mitad.",
        action: "Simular tres días",
        initial: INITIAL,
        read,
        check: checkRefuge,
        scene: (s, tested, onChange) => <RefugeScene state={s} tested={tested} onChange={onChange} />,
        tutor: { say: ["Mira en qué momento toca fondo la curva de la batería."], doubts: [{ id: "pista", label: "Dame una pista", message: "Cambiar la hora de la bomba no cuesta nada. Hazla coincidir con el sol y dedica el dinero a pasar el día nublado." }] },
      }}
    />
  );
}
