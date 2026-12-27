"use client";

import { TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, SpecRow } from "../tec3/piezas";
import { mark } from "./fila";
import { Cells, CodeFila, K, Leccion, Listing, Play, Var } from "./programacion";

/** Tecnología 4.º ESO · 05 Pensamiento computacional · 4. Condiciones y bucles. */

/** Temperaturas máximas de diez días. La ola de calor llega al tercer día seguido con 36 °C o más. */
export const DAYS = [39, 37, 33, 38, 36, 39, 40, 37, 34, 36];
const HOT = 36;
export const CMP = [">", ">=", "<"] as const;
export const ELSE = ["pass", "racha -= 1", "racha = 0"] as const;
export const WHEN = ["racha >= 3", "racha > 3", "racha == 3"] as const;
export const WHERE = ["fuera del for", "dentro del for"] as const;
export type Alarm = { cmp: number; other: number; when: number; where: number };

export const alarmCode = (a: Alarm) => {
  const pad = a.where === 1 ? "    " : "";
  return ["racha = 0", "for t in maximas:", `    if t ${CMP[a.cmp]} ${HOT}:`, "        racha += 1", "    else:", `        ${ELSE[a.other]}`, `${pad}if ${WHEN[a.when]}:`, `${pad}    avisar()`];
};

/** Racha tras cada día y avisos emitidos (índice del día; `DAYS.length` si el aviso sale al acabar el bucle). */
export function runAlarm(a: Alarm) {
  const fires = (r: number) => (a.when === 0 ? r >= 3 : a.when === 1 ? r > 3 : r === 3);
  let run = 0;
  const runs: number[] = [];
  const warns: number[] = [];
  DAYS.forEach((t, d) => {
    if (a.cmp === 0 ? t > HOT : a.cmp === 1 ? t >= HOT : t < HOT) run += 1;
    else run = a.other === 0 ? run : a.other === 1 ? run - 1 : 0;
    runs.push(run);
    if (a.where === 1 && fires(run)) warns.push(d);
  });
  if (a.where === 0 && fires(run)) warns.push(DAYS.length);
  return { runs, warns };
}
/** Días en los que debería avisar: solo el tercero de cada racha. */
export const DUE = DAYS.flatMap((_, d) => (d >= 2 && [0, 1, 2].every((k) => DAYS[d - k] >= HOT) && !(d >= 3 && DAYS[d - 3] >= HOT) ? [d] : []));

export function checkAlarm(a: Alarm) {
  const { warns } = runAlarm(a);
  if (warns.join() === DUE.join()) return { ok: true, message: "Un solo aviso, el día 6: es el tercero seguido con 36 °C o más. Los dos primeros días no formaron una racha de tres." };
  if (a.cmp === 2) return { ok: false, message: "La racha crece los días frescos. La comparación está al revés." };
  if (a.where === 0) return { ok: false, message: "La condición del aviso está fuera del bucle: solo se mira una vez, cuando los diez días ya han pasado." };
  if (a.cmp === 0) return { ok: false, message: "El día 5 tuvo 36 °C justos y no ha contado. El límite también entra." };
  if (a.other !== 2) return { ok: false, message: "El día 3 fue fresco y la racha no ha vuelto a cero. Un día fresco la rompe del todo." };
  if (a.when === 0) return { ok: false, message: `Hay ${warns.length} avisos para una sola ola de calor. Tiene que avisar solo al llegar a tres.` };
  return { ok: false, message: `El aviso sale el día ${warns[0] + 1}, un día tarde: el tercero seguido de calor fue el 6.` };
}

const INITIAL: Alarm = { cmp: 0, other: 0, when: 0, where: 0 };
const read = (s: Partial<Alarm>): Alarm => ({ cmp: index(s.cmp, 3, 0), other: index(s.other, 3, 0), when: index(s.when, 3, 0), where: index(s.where, 2, 0) });

function BranchScene({ beat }: { beat: number }) {
  const co2 = beat === 0 ? 950 : 1500;
  return (
    <Lienzo label={`Con ${co2} partes por millón, el programa elige una rama`}>
      {() => (
        <>
          <Listing x={16} y={34} w={270} lines={["if co2 > 1200:", '    luz = "roja"', "elif co2 > 800:", '    luz = "ámbar"', "else:", '    luz = "verde"']} active={beat === 0 ? [2, 3] : [0, 1]} size={16} row={32} />
          <Var x={334} y={62} w={106} name="co2" value={String(co2)} tone="on" />
          {["#ef4444", "#f59e0b", "#22c55e"].map((c, k) => (
            <circle key={c} cx={387} cy={150 + k * 42} r={17} fill={k === 1 - beat ? c : "#ffffff"} stroke={k === 1 - beat ? TPAL.ink : TPAL.steelMid} strokeWidth={2.2} />
          ))}
          <T x={150} y={276} size={17} color={TPAL.muted}>
            {beat === 0 ? "la línea 1 no se cumple; la 3, sí" : "se cumple la 1; no se mira la 3"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

const TEMPS = [12, 17, 9, 21, 14, 25];
function FilterScene({ beat }: { beat: number }) {
  const seen = beat === 0 ? 2 : 6;
  const kept = TEMPS.slice(0, seen).filter((t) => t > 15);
  return (
    <Lienzo label={`Filtro de temperaturas mayores que 15: ${kept.join(", ")}`}>
      {() => (
        <>
          <Listing x={90} y={18} w={300} lines={["altas = []", "for t in temps:", "    if t > 15:", "        altas.append(t)"]} active={beat === 0 ? [2, 3] : []} size={15} row={27} />
          <T x={54} y={176} size={17} bold color={TPAL.muted}>
            temps
          </T>
          <Cells x={96} y={150} w={60} h={42} values={TEMPS} size={20} indexes={false} tones={(k) => (k >= seen ? "off" : TEMPS[k] > 15 ? "ok" : "off")} />
          <Flecha x1={240} y1={202} x2={240} y2={236} color={TPAL.ok} width={2.6} head={7} />
          <T x={54} y={272} size={17} bold color={TPAL.ok}>
            altas
          </T>
          <Cells x={96} y={246} w={60} h={42} values={kept} size={20} indexes={false} tones={() => "ok"} />
        </>
      )}
    </Lienzo>
  );
}

function WhileScene({ beat }: { beat: number }) {
  const level = [50, 80, 50][beat];
  return (
    <Lienzo label={["La carga va por el 50 por ciento y el bucle sigue", "Con el 80 por ciento el bucle termina", "Sin la línea que sube la carga, el bucle no termina nunca"][beat]}>
      {() => (
        <>
          <Listing x={20} y={50} w={250} lines={beat === 2 ? ["carga = 50", "while carga < 80:", "    print(carga)"] : ["carga = 50", "while carga < 80:", "    carga += 10"]} active={beat === 0 ? [1, 2] : beat === 1 ? [1] : []} bad={beat === 2 ? 2 : -1} size={16} row={34} />
          <rect x={336} y={52} width={84} height={160} rx={10} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={3} />
          <rect x={362} y={42} width={32} height={10} rx={3} fill={TPAL.steelStroke} />
          <rect x={341} y={q(207 - level * 1.5)} width={74} height={q(level * 1.5)} rx={6} fill={beat === 1 ? "#4ade80" : beat === 2 ? "#fdba74" : "#93c5fd"} />
          <path d="M326,87 H430" stroke={TPAL.accent} strokeWidth={2.2} strokeDasharray="6 4" />
          <T x={436} y={93} size={16} bold anchor="start" color={TPAL.accent}>
            80
          </T>
          <T x={378} y={242} size={20} bold>
            {`${level} %`}
          </T>
          <T x={145} y={204} size={18} bold color={beat === 2 ? TPAL.warn : TPAL.blueprint}>
            {["50, 60, 70…", "80 < 80 es falso; sale", "50, 50, 50, 50…"][beat]}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function AlarmScene({ state: a, tested, onChange }: { state: Alarm; tested: boolean; onChange: (a: Alarm) => void }) {
  const { runs, warns } = runAlarm(a);
  const ok = checkAlarm(a).ok;
  const h = (t: number) => (t - 28) * 7;
  const base = 226;
  const bars = (k: number) => (
    <>
      {DAYS.map((t, d) => {
        const x = 262 + d * 20.6;
        const seen = tested && d <= k;
        return (
          <g key={d}>
            <rect x={q(x)} y={q(base - h(t))} width={16} height={h(t)} rx={2} fill={seen ? (t >= HOT ? "#fb923c" : "#7dd3fc") : TPAL.steelMid} />
            <T x={x + 8} y={base - 6} size={11.5} bold color={TPAL.ink}>
              {String(t)}
            </T>
            <T x={x + 8} y={base + 15} size={12} color={TPAL.muted}>
              {String(d + 1)}
            </T>
            {seen && (
              <T x={x + 8} y={base + 34} size={13} bold color={TPAL.accent}>
                {String(runs[d]).replace("-", "−")}
              </T>
            )}
            {seen && warns.includes(d) && <path d={`M${q(x + 8)},112 l7,12 h-14 Z`} fill={DUE.includes(d) ? TPAL.ok : TPAL.warn} />}
          </g>
        );
      })}
    </>
  );
  return (
    <Lienzo label={`Avisador de olas de calor: ${alarmCode(a).join("; ")}`}>
      {() => (
        <>
          <CodeFila x={12} y={16} w={222} title="Línea 3; comparar con 36" options={CMP} active={a.cmp} name="comparar" size={14} onPick={(cmp) => onChange({ ...a, cmp })} />
          <CodeFila x={246} y={16} w={222} title="Línea 6; día fresco" options={ELSE} active={a.other} name="si no" size={11} onPick={(other) => onChange({ ...a, other })} />
          <CodeFila x={12} y={60} w={222} title="Línea 7; condición del aviso" options={WHEN} active={a.when} name="aviso" size={11} onPick={(when) => onChange({ ...a, when })} />
          <CodeFila x={246} y={60} w={222} title="Líneas 7 y 8; sangría" options={WHERE} active={a.where} name="sangría" size={11} onPick={(where) => onChange({ ...a, where })} />
          <Listing x={12} y={102} w={222} lines={alarmCode(a)} size={12.5} row={20} />
          {tested ? <Play key={JSON.stringify(a)} total={DAYS.length} ms={350}>{bars}</Play> : bars(-1)}
          <path d={`M258,${base - h(HOT)} H468`} stroke={TPAL.warn} strokeWidth={1.4} strokeDasharray="4 3" />
          <Caption x={262} y={274} text={tested ? "Racha tras cada día" : "Máximas de diez días"} />
          <SpecRow x={12} y={288} w={222} label="avisa el día 6" value={!tested ? "sin probar" : warns.length === 0 ? "sin aviso" : warns[0] === DAYS.length ? "al final" : `día ${warns[0] + 1}`} status={mark(tested, warns[0] === DUE[0])} />
          <SpecRow x={246} y={288} w={222} label="un solo aviso" value={tested ? String(warns.length) : "sin probar"} status={mark(tested, ok || warns.length === 1)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L33Bucles() {
  return (
    <Leccion
      id="tec4-33"
      title="Condiciones y bucles"
      teoria={[
        {
          eyebrow: "decidir",
          title: "Elegir un solo camino",
          tutor: { say: ["Las condiciones se miran de arriba abajo; la primera que se cumple gana."], doubts: [{ id: "orden", label: "¿Importa el orden?", message: "Sí. Si la primera condición fuera co2 > 800, con 1500 se encendería la luz ámbar y la roja no se usaría nunca." }] },
          scene: (beat) => <BranchScene beat={beat} />,
          steps: [
            <p key="a">Un medidor de aire enciende una luz según el CO₂. <K>if</K>, <K>elif</K> y <K>else</K> separan los caminos. Con 950, se cumple la segunda condición.</p>,
            <p key="b">Con 1500 se cumple la primera y las demás ya no se miran. Solo se ejecuta <strong>una rama</strong>. La <strong>sangría</strong> indica qué líneas le pertenecen.</p>,
          ],
        },
        {
          eyebrow: "repetir",
          title: "Filtrar una lista",
          tutor: { say: ["El filtro no cambia la lista original: crea otra."] },
          scene: (beat) => <FilterScene beat={beat} />,
          steps: [
            <p key="a">Un <K>if</K> dentro de un <K>for</K> se pregunta una vez por cada dato. El 12 no pasa; el 17 se añade a <K>altas</K>.</p>,
            <p key="b">Al acabar, <K>altas</K> contiene solo los valores mayores que 15. Esto se llama <strong>filtrar</strong>.</p>,
          ],
        },
        {
          eyebrow: "repetir",
          title: "Repetir mientras haga falta",
          tutor: { say: ["Usa for si sabes cuántas vueltas son y while si depende de una condición."] },
          scene: (beat) => <WhileScene beat={beat} />,
          steps: [
            <p key="a"><K>while</K> repite mientras la condición sea cierta. Aquí, la carga de una batería sube de 10 en 10.</p>,
            <p key="b">Cuando llega a 80, la condición es falsa y el bucle termina.</p>,
            <p key="c">Si nada cambia dentro del bucle, la condición siempre es cierta. Es un <strong>bucle infinito</strong> y el programa se queda atascado.</p>,
          ],
        },
      ]}
      reto={{
        eyebrow: "un aviso de calor",
        title: "Avisa de una ola de calor",
        lead: <>El programa debe avisar una sola vez: el día en que se cumplen tres días seguidos con 36&nbsp;°C o más.</>,
        hint: "Completa las cuatro partes del programa y pásale las máximas de diez días. Bajo cada día aparece cuánto vale la racha.",
        action: "Pasar los diez días",
        initial: INITIAL,
        read,
        check: checkAlarm,
        scene: (s, tested, onChange) => <AlarmScene state={s} tested={tested} onChange={onChange} />,
        tutor: { say: ["Sigue la racha día a día y busca el primero en que no vale lo que esperas."], doubts: [{ id: "pista", label: "Dame una pista", message: "Un día por debajo de 36 °C obliga a empezar a contar desde cero. Y si la racha llega a cuatro, el aviso ya se había dado." }] },
      }}
    />
  );
}
