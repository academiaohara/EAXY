"use client";

import { Note } from "../primitives";
import { TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, Press, SpecRow, n } from "../tec3/piezas";
import { mark } from "./fila";
import { CodeFila, K, Leccion } from "./programacion";

/** Tecnología 4.º ESO · 05 Pensamiento computacional · 7. Tratamiento de datos. */

/** Doce lecturas de una nevera, una por hora. `null`: el sensor no contestó. */
export const READINGS: readonly (number | null)[] = [4.1, 4.3, 85, 4.2, 4.4, 6.8, 7.6, 6.1, 4.5, -127, 4.2, null];
const LIMIT = 5;
export const SUMMARY = ["sum(t) / len(t)", "max(t)", "sum(v > 5 for v in t)"] as const;
export type Fridge = { out: boolean[]; summary: number };
const faulty = (v: number | null) => v === null || v > 40 || v < -20;

export const keptOf = (f: Fridge) => READINGS.filter((_, k) => !f.out[k]);
/** Resultado del resumen con las lecturas que quedan; `null` si hay un hueco o no queda nada. */
export function summarize(f: Fridge): number | null {
  const kept = keptOf(f);
  if (kept.length === 0 || kept.some((v) => v === null)) return null;
  const t = kept as number[];
  return f.summary === 0 ? t.reduce((a, b) => a + b, 0) / t.length : f.summary === 1 ? Math.max(...t) : t.filter((v) => v > LIMIT).length;
}

export function checkFridge(f: Fridge) {
  const kept = keptOf(f);
  if (kept.length === 0) return { ok: false, message: "Has descartado todas las lecturas y no queda nada que resumir." };
  if (kept.some((v) => v === null)) return { ok: false, message: "El programa se detiene: en la hora 12 no hay ningún número con el que calcular. Descarta ese hueco." };
  const bad = READINGS.findIndex((v, k) => !f.out[k] && faulty(v));
  if (bad >= 0) return { ok: false, message: `Queda la lectura de ${n(READINGS[bad] as number)} °C de la hora ${bad + 1}. Una nevera no puede llegar a esa temperatura y volver en una hora: es un fallo del sensor.` };
  const lost = READINGS.findIndex((v, k) => f.out[k] && !faulty(v));
  if (lost >= 0) return { ok: false, message: `Has descartado los ${n(READINGS[lost] as number)} °C de la hora ${lost + 1}, y es una lectura posible. ${(READINGS[lost] as number) > LIMIT ? "La nevera se calentó de verdad, poco a poco, y eso es justo lo que hay que saber." : "Solo se quitan los fallos del sensor."}` };
  if (f.summary !== 2) return { ok: false, message: f.summary === 0 ? "La media sale 5,13 °C y no dice cuántas horas estuvo caliente." : "El máximo, 7,6 °C, dice cuánto se calentó, pero no durante cuántas horas." };
  return { ok: true, message: "La nevera pasó 3 horas por encima de 5 °C, de la 6 a la 8. Las otras tres lecturas raras eran fallos del sensor." };
}

const NONE = () => READINGS.map(() => false);
const INITIAL: Fridge = { out: NONE(), summary: 0 };
const read = (s: Partial<Fridge>): Fridge => ({ out: Array.isArray(s.out) && s.out.length === READINGS.length ? s.out.map((v) => v === true) : NONE(), summary: index(s.summary, 3, 0) });

function PipelineScene({ beat }: { beat: number }) {
  const steps = [
    ["recoger", "21, 22, 999, 26", TPAL.blueprint, TPAL.blueprintSoft],
    ["limpiar", "21, 22, 26", TPAL.warn, TPAL.warnSoft],
    ["resumir", "media: 23", TPAL.ok, TPAL.okSoft],
  ];
  return (
    <Lienzo label={["Se recogen cuatro lecturas y una es imposible", "La limpieza quita el 999", "La media de los datos limpios es 23"][beat]}>
      {() => (
        <>
          {steps.slice(0, beat + 1).map(([name, data, color, soft], k) => (
            <g key={name}>
              {k > 0 && <Flecha x1={120} y1={k * 88 + 6} x2={120} y2={k * 88 + 32} width={2.6} head={7} />}
              <rect x={40} y={34 + k * 88} width={160} height={56} rx={9} fill={soft} stroke={color} strokeWidth={2.4} />
              <T x={120} y={69 + k * 88} size={20} bold color={color}>
                {name}
              </T>
              <T x={330} y={69 + k * 88} size={22} bold color={color}>
                {data}
              </T>
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

const WEEK = [20, 22, 21, 23, 39];
function MeanScene({ beat }: { beat: number }) {
  const mean = 25;
  const y = (v: number) => 250 - v * 5;
  return (
    <Lienzo label={beat === 0 ? "Cinco consumos y su media, 25" : "Un solo valor alto, 39, sube la media por encima de los otros cuatro"}>
      {() => (
        <>
          {WEEK.map((v, k) => (
            <g key={k}>
              <rect x={56 + k * 66} y={y(v)} width={46} height={v * 5} rx={4} fill={beat === 1 && k === 4 ? TPAL.warnSoft : TPAL.blueprintSoft} stroke={beat === 1 && k === 4 ? TPAL.warn : TPAL.blueprint} strokeWidth={2.2} />
              <T x={79 + k * 66} y={242} size={18} bold color={beat === 1 && k === 4 ? TPAL.warn : TPAL.blueprintDark}>
                {String(v)}
              </T>
              <T x={79 + k * 66} y={272} size={17} color={TPAL.muted}>
                {["L", "M", "X", "J", "V"][k]}
              </T>
            </g>
          ))}
          <path d={`M44,${y(mean)} H392`} stroke={TPAL.accent} strokeWidth={2.6} strokeDasharray="7 5" />
          <T x={432} y={y(mean) - 4} size={17} bold color={TPAL.accent}>
            media
          </T>
          <T x={432} y={y(mean) + 18} size={18} bold color={TPAL.accent}>
            25
          </T>
          <T x={240} y={302} size={17} color={beat === 0 ? TPAL.muted : TPAL.warn}>
            {beat === 0 ? "consumo de luz; kWh al día" : "máximo; 39 el viernes"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function AxisScene({ beat }: { beat: number }) {
  const data = [96, 98];
  const chart = (x: number, from: number, title: string, color: string) => (
    <g>
      <path d={`M${x},76 V230 H${x + 160}`} fill="none" stroke={TPAL.ink} strokeWidth={2.2} />
      <T x={x - 10} y={235} size={16} anchor="end" color={TPAL.muted}>
        {String(from)}
      </T>
      <T x={x - 10} y={84} size={16} anchor="end" color={TPAL.muted}>
        100
      </T>
      {data.map((v, k) => {
        const h = ((v - from) / (100 - from)) * 150;
        return (
          <g key={v}>
            <rect x={x + 22 + k * 68} y={q(230 - h)} width={46} height={q(h)} fill={k ? TPAL.okSoft : TPAL.blueprintSoft} stroke={k ? TPAL.ok : TPAL.blueprint} strokeWidth={2.2} />
            <T x={x + 45 + k * 68} y={252} size={17} bold color={k ? TPAL.ok : TPAL.blueprint}>
              {`${v} %`}
            </T>
          </g>
        );
      })}
      <T x={x + 80} y={286} size={18} bold color={color}>
        {title}
      </T>
    </g>
  );
  return (
    <Lienzo label={beat === 0 ? "Un gráfico con el eje cortado exagera la diferencia entre 96 y 98" : "Con el eje desde cero, 96 y 98 casi son iguales"}>
      {() => (
        <>
          {chart(52, 95, "eje cortado", TPAL.warn)}
          {beat >= 1 && chart(292, 0, "eje desde 0", TPAL.ok)}
        </>
      )}
    </Lienzo>
  );
}

function FridgeScene({ state: f, tested, onChange }: { state: Fridge; tested: boolean; onChange: (f: Fridge) => void }) {
  const base = 176;
  const value = summarize(f);
  const res = checkFridge(f);
  const kept = keptOf(f);
  const clean = READINGS.every((v, k) => f.out[k] === faulty(v));
  return (
    <Lienzo label={`Lecturas de la nevera; quedan ${kept.length} de ${READINGS.length}`}>
      {() => (
        <>
          <Caption x={12} y={18} text="Temperatura de la nevera cada hora; °C" />
          <path d={`M12,${base - LIMIT * 14} H468`} stroke={TPAL.warn} strokeWidth={1.5} strokeDasharray="5 4" />
          <path d={`M12,${base} H468`} stroke={TPAL.steelStroke} strokeWidth={1.8} />
          {READINGS.map((v, k) => {
            const x = 14 + k * 38;
            const off = f.out[k];
            const h = v === null ? 0 : v > 40 ? 128 : v < 0 ? 24 : v * 14;
            const up = v === null || v >= 0;
            const color = off ? TPAL.steelMid : v !== null && v > LIMIT ? "#fb923c" : "#60a5fa";
            return (
              <Press key={k} label={`${off ? "recuperar" : "descartar"} la hora ${k + 1}: ${v === null ? "sin dato" : `${n(v)} grados`}`} pressed={off} onPress={() => onChange({ ...f, out: f.out.map((o, i) => (i === k ? !o : o)) })}>
                <rect x={x} y={28} width={35} height={198} rx={5} fill={off ? "#f1f5f9" : "#ffffff"} fillOpacity={off ? 1 : 0.01} stroke={off ? TPAL.steelDark : TPAL.blueprintGrid} strokeWidth={1.1} />
                {v !== null && <rect x={x + 7} y={q(up ? base - h : base)} width={21} height={q(h)} rx={2} fill={color} />}
                <T x={x + 17.5} y={!up ? base + 40 : v === null ? base - h - 6 : base - 6} size={13} bold color={off ? TPAL.steelDark : TPAL.ink}>
                  {v === null ? "—" : n(v)}
                </T>
                {off && <path d={`M${x + 6},${base - 60} l23,40 m0,-40 l-23,40`} stroke={TPAL.warn} strokeWidth={2.4} strokeLinecap="round" />}
                <T x={x + 17.5} y={221} size={12} color={TPAL.muted}>
                  {v !== null && v < 0 ? "" : String(k + 1)}
                </T>
              </Press>
            );
          })}
          <CodeFila x={12} y={242} w={456} title="Resumen de las lecturas que quedan" options={SUMMARY} active={f.summary} name="resumen" size={11.5} onPick={(summary) => onChange({ ...f, summary })} />
          <SpecRow x={12} y={288} w={222} label="solo lecturas posibles" value={tested ? (clean ? "sí" : "no") : "sin probar"} status={mark(tested, clean)} />
          <SpecRow x={246} y={288} w={222} label="horas por encima de 5 °C" value={!tested ? "sin probar" : value === null ? "error" : f.summary === 2 ? `${value} h` : `${n(value)} °C`} status={mark(tested, res.ok)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L36Datos() {
  return (
    <Leccion
      id="tec4-36"
      title="Tratamiento de datos"
      teoria={[
        {
          eyebrow: "proceso",
          title: "De los datos a la decisión",
          tutor: { say: ["Si no limpias antes, el error entra en todos los cálculos."], doubts: [{ id: "sinlimpiar", label: "¿Qué media saldría con el 999?", message: "Saldría 267 °C. Un solo dato imposible estropea el resumen entero." }] },
          scene: (beat) => <PipelineScene beat={beat} />,
          steps: [
            <p key="a">Un sensor mide la temperatura de una habitación. Tres lecturas son normales. El 999 no puede ser real: es un <strong>fallo del sensor</strong>.</p>,
            <p key="b"><strong>Limpiar</strong> es quitar los valores imposibles y los huecos.</p>,
            <p key="c">Con los datos limpios se <strong>resume</strong>: la media es 23&nbsp;°C. Ese número ya sirve para decidir.</p>,
          ],
        },
        {
          eyebrow: "resumen",
          title: "Cada resumen cuenta una cosa",
          tutor: { say: ["Primero piensa la pregunta; después, elige el resumen."] },
          scene: (beat) => <MeanScene beat={beat} />,
          steps: [
            <p key="a">La <strong>media</strong> reparte el total por igual: 125&nbsp;kWh entre 5 días son 25&nbsp;kWh. En Python, <K>sum(t) / len(t)</K>.</p>,
            <p key="b">Cuatro días están por debajo de la media. El viernes, con 39, la sube. Para verlo hacen falta el <strong>máximo</strong> o un <strong>recuento</strong> de los días que pasan de un límite.</p>,
          ],
        },
        {
          eyebrow: "gráficos y personas",
          title: "Datos que engañan",
          tutor: { say: ["Mira dónde empieza el eje antes de comparar barras."], doubts: [{ id: "sesgo", label: "¿Qué es un sesgo?", message: "Aparece cuando los datos no representan a todos. Una encuesta de transporte hecha solo a conductores está sesgada, aunque tenga miles de respuestas." }] },
          scene: (beat) => <AxisScene beat={beat} />,
          steps: [
            <p key="a">Dos baterías conservan el 96 y el 98&nbsp;% de su carga. Con el eje cortado en 95, una parece el triple de buena.</p>,
            <div key="b">
              <p>Con el eje desde cero se ve la diferencia real.</p>
              <Note tone="red">La ubicación o los hábitos de una persona son <strong>datos personales</strong>. Hay que pedir su consentimiento y guardar solo lo necesario.</Note>
            </div>,
          ],
        },
      ]}
      reto={{
        eyebrow: "una nevera",
        title: "Revisa las lecturas de una nevera",
        lead: <>Hay que saber cuántas horas pasó la nevera por encima de 5&nbsp;°C. El sensor ha fallado algunas veces.</>,
        hint: "Pulsa una lectura para descartarla o recuperarla. Elige después el resumen que responde a la pregunta.",
        action: "Analizar los datos",
        initial: INITIAL,
        read,
        check: checkFridge,
        scene: (s, tested, onChange) => <FridgeScene state={s} tested={tested} onChange={onChange} />,
        tutor: { say: ["Un dato raro no siempre es falso: compáralo con los de al lado."], doubts: [{ id: "pista", label: "Dame una pista", message: "Una nevera abierta se calienta poco a poco, en varias lecturas. Un fallo del sensor aparece en una sola y desaparece en la siguiente." }] },
      }}
    />
  );
}
