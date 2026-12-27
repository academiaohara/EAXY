"use client";

import type { ReactNode } from "react";
import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, Press, SpecRow, n } from "../tec3/piezas";
import { Caja } from "./control";
import { Fila, mark } from "./fila";
import { Leccion } from "./programacion";

/** Tecnología 4.º ESO · 07 Tecnología sostenible · 3. Ahorro energético en edificios y certificado. */

/** Superficie (m²), transmitancia antes y después (W/m²·°C) y precio de la mejora. */
export const SHELL = [
  { name: "tejado", area: 80, before: 2, after: 0.3, cost: 4000 },
  { name: "muros", area: 100, before: 1.4, after: 0.35, cost: 7000 },
  { name: "ventanas", area: 15, before: 5, after: 1.4, cost: 6000 },
  { name: "suelo", area: 80, before: 0.8, after: 0.3, cost: 3500 },
] as const;
export const SYSTEMS = [
  { name: "la de ahora", eff: 0.75, cost: 0, max: 20 },
  { name: "condensación", eff: 0.95, cost: 2500, max: 20 },
  { name: "bomba calor", eff: 3.5, cost: 7000, max: 6 },
] as const;
const AIR = 40;
export const FLOOR = 80;
/** Miles de °C·h de un invierno: la diferencia media por las horas de calefacción. */
export const WINTER = 40;
/** Diferencia de temperatura del día más frío. */
export const COLD = 20;
export const BUDGET = 18_000;
export const GOAL = 42;
export type House = { better: boolean[]; system: number };
/** Vatios que se escapan por cada grado de diferencia. */
export const lossOf = (s: House) => AIR + SHELL.reduce((sum, p, k) => sum + p.area * (s.better[k] ? p.after : p.before), 0);
export const demandOf = (s: House) => (lossOf(s) * WINTER) / FLOOR;
export const finalOf = (s: House) => demandOf(s) / SYSTEMS[s.system].eff;
export const peakOf = (s: House) => (lossOf(s) * COLD) / 1000;
export const costOf = (s: House) => SYSTEMS[s.system].cost + SHELL.reduce((sum, p, k) => sum + (s.better[k] ? p.cost : 0), 0);

/** Separa los millares a partir de cinco cifras. */
const miles = (v: number) => (v < 10_000 ? String(v) : `${Math.floor(v / 1000)}\u00a0${String(v % 1000).padStart(3, "0")}`);

export function checkHouse(s: House) {
  const sys = SYSTEMS[s.system];
  const cost = costOf(s);
  if (peakOf(s) > sys.max) return { ok: false, message: `El día más frío se escapan ${n(peakOf(s), 1)}\u00a0kW y la bomba de calor da ${sys.max}. La casa se enfría: hay que tapar más fugas.` };
  if (cost > BUDGET) return { ok: false, message: `La obra cuesta ${miles(cost)}\u00a0€ y hay ${miles(BUDGET)}. Deja sin tocar la parte por la que menos calor se ahorra.` };
  if (finalOf(s) > GOAL) {
    if (!s.better.some(Boolean)) return { ok: false, message: `Gasta ${n(finalOf(s), 0)}\u00a0kWh por metro cuadrado. Ninguna caldera arregla una casa que pierde tanto calor.` };
    return { ok: false, message: `Gasta ${n(finalOf(s), 0)}\u00a0kWh por metro cuadrado y el objetivo es ${GOAL}. ${s.system < 2 ? "Quemar gas da, como mucho, un kWh de calor por cada kWh." : "Todavía se escapa demasiado calor."}` };
  }
  return { ok: true, message: `Gasta ${n(finalOf(s), 0)}\u00a0kWh por metro cuadrado y la obra cuesta ${miles(cost)}\u00a0€. Al perder menos calor, basta una bomba de calor pequeña.` };
}

const INITIAL: House = { better: [false, false, false, false], system: 0 };
const read = (s: Partial<House>): House => ({ better: SHELL.map((_, k) => Array.isArray(s.better) && s.better[k] === true), system: index(s.system, 3, 0) });

function WallScene({ beat }: { beat: number }) {
  const thick = beat >= 1;
  return (
    <Lienzo label={thick ? "Con aislante se escapan 90 vatios" : "Por el muro se escapan 450 vatios"}>
      {() => (
        <>
          <rect x={20} y={50} width={170} height={190} fill="#ffedd5" />
          <rect x={290} y={50} width={170} height={190} fill={TPAL.blueprintSoft} />
          <rect x={190} y={50} width={thick ? 60 : 100} height={190} fill="#d6a184" stroke={TPAL.stoneStroke} strokeWidth={2} />
          {thick && <rect x={250} y={50} width={40} height={190} fill="#fde68a" stroke={TPAL.stoneStroke} strokeWidth={2} />}
          <T x={96} y={86} size={20} bold color={TPAL.warn}>
            20 °C
          </T>
          <T x={384} y={86} size={20} bold color={TPAL.blueprint}>
            5 °C
          </T>
          {(thick ? [160] : [130, 160, 190]).map((y) => (
            <Flecha key={y} x1={120} y1={y} x2={thick ? 340 : 370} y2={y} color={TPAL.warn} width={thick ? 2.4 : 5} head={thick ? 7 : 10} />
          ))}
          <T x={384} y={thick ? 196 : 226} size={21} bold color={thick ? TPAL.ok : TPAL.warn}>
            {thick ? "90 W" : "450 W"}
          </T>
          <T x={thick ? 220 : 240} y={36} size={17} bold color={TPAL.stoneStroke}>
            muro
          </T>
          {thick && (
            <T x={284} y={264} size={17} bold color="#a16207">
              aislante
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function PumpScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una resistencia da 1 kilovatio hora de calor por cada uno eléctrico" : "Una bomba de calor da 3,5: 1 eléctrico y 2,5 del aire"}>
      {() => (
        <>
          <Caja x={190} y={70} w={130} h={48} size={17} text="resistencia" color={TPAL.steelStroke} fill={TPAL.steelLight} />
          <T x={66} y={56} size={17} bold color={TPAL.blueprint}>
            1 kWh
          </T>
          <Flecha x1={30} y1={70} x2={118} y2={70} color={TPAL.blueprint} width={3} head={8} />
          <Flecha x1={262} y1={70} x2={330} y2={70} color={TPAL.warn} width={3} head={8} />
          <T x={394} y={77} size={20} bold color={TPAL.warn}>
            1 kWh
          </T>
          {beat >= 1 && (
            <g>
              <Caja x={190} y={196} w={146} h={64} size={16.5} text="bomba de calor" color={TPAL.ok} fill={TPAL.okSoft} />
              <T x={66} y={166} size={17} bold color={TPAL.blueprint}>
                1 kWh
              </T>
              <Flecha x1={30} y1={180} x2={110} y2={180} color={TPAL.blueprint} width={3} head={8} />
              <Flecha x1={30} y1={212} x2={110} y2={212} color={TPAL.water} width={6} head={10} />
              <T x={62} y={242} size={16} bold color={TPAL.water}>
                2,5 del aire
              </T>
              <Flecha x1={272} y1={196} x2={330} y2={196} color={TPAL.warn} width={8} head={11} />
              <T x={398} y={203} size={21} bold color={TPAL.warn}>
                3,5 kWh
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

const GRADES = ["#15803d", "#4d9f2f", "#a3b91c", "#eab308", "#f59e0b", "#ea580c", "#dc2626"];

function LabelScene({ beat }: { beat: number }) {
  const at = [6, 3, 0][beat];
  const text = ["gasta mucho", "aislada", "aislada y con bomba"][beat];
  return (
    <Lienzo label={`Escala de la A a la G; ${text}`}>
      {() => (
        <>
          {[..."ABCDEFG"].map((l, k) => (
            <g key={l}>
              <path d={`M40,${34 + k * 36} H${112 + k * 22} l14,14 l-14,14 H40 Z`} fill={GRADES[k]} />
              <T x={58} y={54 + k * 36} size={18} bold color="#ffffff">
                {l}
              </T>
            </g>
          ))}
          <path d={`M276,${48 + at * 36} l18,-16 H470 v32 H294 Z`} fill={TPAL.ink} />
          <T x={381} y={54 + at * 36} size={16} bold color="#ffffff">
            {text}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function HouseScene({ state: s, tested, onChange }: { state: House; tested: boolean; onChange: (s: House) => void }) {
  const res = checkHouse(s);
  const flip = (k: number) => onChange({ ...s, better: s.better.map((v, i) => (i === k ? !v : v)) });
  const watts = SHELL.map((p, k) => p.area * (s.better[k] ? p.after : p.before));
  const tint = (k: number) => (s.better[k] ? "#86efac" : "#fdba74");
  const part = (k: number, shape: ReactNode) => (
    <Press key={k} label={`aislar: ${SHELL[k].name}`} pressed={s.better[k]} onPress={() => flip(k)}>
      {shape}
    </Press>
  );
  const stroke = { stroke: TPAL.ink, strokeWidth: 1.8, strokeLinejoin: "round" } as const;
  return (
    <Lienzo label={`Casa con mejoras en: ${SHELL.filter((_, k) => s.better[k]).map((p) => p.name).join(", ") || "nada"}; calefacción ${SYSTEMS[s.system].name}`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Pulsa una parte y aíslala" />
          {part(0, <path d="M24,96 L125,38 L226,96 Z" fill={tint(0)} {...stroke} />)}
          {part(1, <path d="M40,96 H210 V180 H40 Z" fill={tint(1)} {...stroke} />)}
          {part(
            2,
            <g>
              {[104, 160].map((x) => (
                <path key={x} d={`M${x},116 h28 v36 h-28 Z M${x + 14},116 v36`} fill={tint(2)} {...stroke} />
              ))}
            </g>,
          )}
          {part(3, <path d="M30,180 H220 V200 H30 Z" fill={tint(3)} {...stroke} />)}
          <T x={125} y={84} size={13.5} bold>
            tejado
          </T>
          <T x={70} y={138} size={13.5} bold>
            muros
          </T>
          <T x={146} y={171} size={13.5} bold>
            ventanas
          </T>
          <T x={125} y={195} size={13.5} bold>
            suelo
          </T>
          <Caption x={12} y={224} text="Calor perdido por grado; precio" />
          {SHELL.map((p, k) => (
            <g key={p.name}>
              <T x={66} y={241 + k * 15} size={12.5} bold anchor="end" color={TPAL.muted}>
                {p.name}
              </T>
              <rect x={72} y={232 + k * 15} width={q(watts[k] * 0.5)} height={10} rx={2} fill={s.better[k] ? TPAL.ok : TPAL.warn} fillOpacity={0.75} />
              <T x={78 + watts[k] * 0.5} y={241 + k * 15} size={12} bold anchor="start" color={s.better[k] ? TPAL.ok : TPAL.warn}>
                {`${n(watts[k], 0)} W; ${p.cost} €`}
              </T>
            </g>
          ))}
          {tested && <Badge x={360} y={232} text={res.ok ? "casa eficiente" : peakOf(s) > SYSTEMS[s.system].max ? "no calienta" : costOf(s) > BUDGET ? "demasiado cara" : "gasta demasiado"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={20} title="Calefacción" options={SYSTEMS.map((v) => v.name)} active={s.system} name="calefacción" w={214} onPick={(system) => onChange({ ...s, system })} />
          {["condensación; 2500 €", "bomba de calor; 7000 €"].map((text, k) => (
            <T key={text} x={258} y={68 + k * 18} size={12.5} anchor="start" color={TPAL.ink}>
              {text}
            </T>
          ))}
          <SpecRow x={256} y={104} w={208} label="obra ≤ 18 000 €" value={`${miles(costOf(s)).replace("\u00a0", " ")} €`} status={mark(tested, costOf(s) <= BUDGET)} />
          <SpecRow x={256} y={132} w={208} label="≤ 42 kWh/m² al año" value={tested ? n(finalOf(s), 0) : "sin probar"} status={mark(tested, finalOf(s) <= GOAL)} />
          <SpecRow x={256} y={160} w={208} label={`día frío; da ${SYSTEMS[s.system].max} kW`} value={tested ? `pide ${n(peakOf(s), 1)}` : "sin probar"} status={mark(tested, peakOf(s) <= SYSTEMS[s.system].max)} />
          <T x={258} y={204} size={12.5} anchor="start" color={TPAL.muted}>
            naranja, sin aislar; verde, aislado
          </T>
        </>
      )}
    </Lienzo>
  );
}

export default function L48Edificio() {
  return (
    <Leccion
      id="tec4-48"
      title="Edificios que gastan menos"
      teoria={[
        {
          eyebrow: "aislamiento",
          title: "Por dónde se escapa el calor",
          tutor: { say: ["Primero se tapa la fuga; después se piensa en la calefacción."], doubts: [{ id: "u", label: "¿Qué mide la U?", message: "Los vatios que atraviesan un metro cuadrado por cada grado de diferencia. Cuanto más baja, mejor aísla." }] },
          scene: (beat) => <WallScene beat={beat} />,
          steps: [
            <div key="a">
              <p>El calor atraviesa el muro hacia el frío. Depende de la superficie, de la diferencia de temperatura y de su <strong>transmitancia</strong> U:</p>
              <Formula tex={String.raw`P = U \cdot S \cdot \Delta T`} />
              <Formula tex={String.raw`1{,}5 \cdot 20 \cdot 15 = 450\ \text{W}`} />
            </div>,
            <div key="b">
              <p>Con <strong>aislante</strong>, U baja a 0,3:</p>
              <Formula tex={String.raw`0{,}3 \cdot 20 \cdot 15 = 90\ \text{W}`} />
            </div>,
          ],
        },
        {
          eyebrow: "bomba de calor",
          title: "Mover calor cuesta menos",
          tutor: { say: ["No crea energía: la mayor parte la toma del aire de la calle."], doubts: [{ id: "frio", label: "¿Funciona si fuera hace frío?", message: "Sí, el aire frío también tiene energía. Pero el rendimiento baja cuanto mayor es la diferencia con el interior." }] },
          scene: (beat) => <PumpScene beat={beat} />,
          steps: [
            <p key="a">Una estufa eléctrica convierte 1&nbsp;kWh de electricidad en 1&nbsp;kWh de calor.</p>,
            <div key="b">
              <p>Una <strong>bomba de calor</strong> además mete calor de fuera. Su <strong>COP</strong> es el calor que da entre lo que gasta:</p>
              <Formula tex={String.raw`\text{COP} = \frac{3{,}5}{1} = 3{,}5`} />
            </div>,
          ],
        },
        {
          eyebrow: "certificado energético",
          title: "De la G a la A",
          tutor: { say: ["El orden importa: primero la demanda y después el sistema."] },
          scene: (beat) => <LabelScene beat={beat} />,
          steps: [
            <p key="a">El <strong>certificado energético</strong> puntúa un edificio de la A a la G. Hace falta para vender o alquilar una vivienda. Esta necesita 150&nbsp;kWh por metro cuadrado al año.</p>,
            <div key="b">
              <p>Con aislamiento se reduce la <strong>demanda</strong> un 40&nbsp;%:</p>
              <Formula tex={String.raw`150 \cdot 0{,}6 = 90`} />
            </div>,
            <div key="c">
              <p>Y con una bomba de calor, el <strong>consumo</strong>:</p>
              <Formula tex={String.raw`\frac{90}{3{,}5} \approx 26`} />
              <Note tone="blue">Las letras del dibujo son un ejemplo. Los límites cambian con el clima de cada zona.</Note>
            </div>,
          ],
        },
      ]}
      reto={{
        eyebrow: "una casa antigua",
        title: "Rehabilita una casa",
        lead: <>Hay 18&nbsp;000&nbsp;€ para que la casa gaste 42&nbsp;kWh por metro cuadrado al año o menos y esté caliente el día más frío.</>,
        hint: "Pulsa las partes de la casa que quieras aislar y elige la calefacción. Las barras muestran por dónde se va el calor.",
        action: "Pasar un invierno",
        initial: INITIAL,
        read,
        check: checkHouse,
        scene: (s, tested, onChange) => <HouseScene state={s} tested={tested} onChange={onChange} />,
        tutor: { say: ["Compara cuánto se acorta cada barra con lo que cuesta."], doubts: [{ id: "pista", label: "Dame una pista", message: "La bomba de calor se lleva 7000 €. Con los 11 000 que quedan, tapa las dos fugas que más ahorren." }] },
      }}
    />
  );
}
