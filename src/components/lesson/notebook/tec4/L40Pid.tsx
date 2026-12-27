"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Grafica, clamp, thin } from "./control";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 06 Automatización y robótica · 3. El controlador PID. */

export const KP = [0.5, 2, 6] as const;
export const KI = [0, 0.4, 3] as const;
export const KD = [0, 1, 3] as const;
export const TARGET = 10;
export const MAX_ERROR = 0.1;
export const MAX_OVER = 1.2;
export const MAX_SETTLE = 10;
const SECONDS = 24;
const DT = 0.02;
export type Pid = { p: number; i: number; d: number };

/**
 * Dron que sube de 0 a 10 m con un paquete: aceleración = orden − 1 m/s², que es lo que el peso añadido le resta.
 * La orden va de −4 a 4 m/s² y la integral se detiene mientras está saturada.
 */
export function fly(kp: number, ki: number, kd: number) {
  let z = 0;
  let v = 0;
  let sum = 0;
  const path = [0];
  for (let k = 0; k < SECONDS / DT; k += 1) {
    const e = TARGET - z;
    const raw = kp * e + ki * sum - kd * v;
    const u = clamp(raw, -4, 4);
    if (raw === u) sum += e * DT;
    v += (u - 1) * DT;
    z += v * DT;
    if (z < 0) {
      z = 0;
      v = Math.max(0, v);
    }
    path.push(z);
  }
  const last = path.slice(-Math.round(4 / DT));
  let settle = path.length - 1;
  while (settle > 0 && Math.abs(path[settle] - TARGET) <= 0.5) settle -= 1;
  return { path, over: Math.max(0, Math.max(...path) - TARGET), error: Math.max(...last.map((x) => Math.abs(x - TARGET))), swing: Math.max(...last) - Math.min(...last), settle: settle * DT };
}
export const runPid = (s: Pid) => fly(KP[s.p], KI[s.i], KD[s.d]);

export function checkPid(s: Pid) {
  const r = runPid(s);
  if (r.swing > 0.5) return { ok: false, message: `El dron sube y baja sin parar: al final aún oscila ${n(r.swing, 1)} m. ${KD[s.d] === 0 ? "Le falta freno, la acción D." : "Sobra acción integral para tan poco freno."}` };
  if (r.over > MAX_OVER) return { ok: false, message: `Llega con demasiada velocidad y se pasa ${n(r.over, 1)} m. ${KI[s.i] === 3 ? "La acción integral ha acumulado demasiado." : "Necesita más freno, la acción D."}` };
  if (r.error > MAX_ERROR) return { ok: false, message: `Se queda a ${n(r.error)} m de la altura pedida. ${KI[s.i] === 0 ? "El peso del paquete deja un error permanente: falta la acción I." : "Todavía está corrigiendo: la respuesta es demasiado lenta."}` };
  if (r.settle > MAX_SETTLE) return { ok: false, message: `Acaba en su sitio, pero tarda ${n(r.settle, 1)} s. Prueba otro equilibrio entre empuje y freno.` };
  return { ok: true, message: `Se estabiliza en ${n(r.settle, 1)} s, se pasa ${n(r.over, 1)} m y termina a 10 m. Puede soltar el paquete.` };
}

type State = Pid & { checked: boolean };
const INITIAL: State = { p: 1, i: 0, d: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { p: index(s.p, 3, 1), i: index(s.i, 3, 0), d: index(s.d, 3, 0), checked: s.checked === true };
};

const P_ONLY = fly(2, 0, 0).path;
const PD = fly(2, 0, 3).path;
const PID = fly(2, 0.4, 3).path;

function SumScene({ beat }: { beat: number }) {
  const parts = [
    { name: "P", text: "error de ahora", value: 0.4, color: TPAL.blueprint },
    { name: "I", text: "error acumulado", value: 0.3, color: TPAL.accent },
    { name: "D", text: "rapidez del cambio", value: -0.1, color: TPAL.warn },
  ];
  return (
    <Lienzo label={beat === 0 ? "Las tres acciones: proporcional, integral y derivativa" : "La suma de las tres acciones es 0,6"}>
      {() => (
        <>
          <path d={`M250,40 V${beat >= 1 ? 282 : 220}`} stroke={TPAL.steelDark} strokeWidth={1.8} />
          {parts.map((p, k) => (
            <g key={p.name}>
              <T x={40} y={78 + k * 60} size={26} bold color={p.color}>
                {p.name}
              </T>
              <T x={62} y={76 + k * 60} size={16} bold anchor="start" color={TPAL.muted}>
                {p.text}
              </T>
              <rect x={p.value < 0 ? 250 + p.value * 260 : 250} y={54 + k * 60} width={Math.abs(p.value) * 260} height={30} rx={4} fill={p.color} fillOpacity={0.75} />
              <T x={p.value < 0 ? 264 : 262 + p.value * 260} y={75 + k * 60} size={17} bold anchor="start" color={p.color}>
                {n(p.value)}
              </T>
            </g>
          ))}
          {beat >= 1 && (
            <g>
              <T x={232} y={262} size={18} bold anchor="end" color={TPAL.ok}>
                orden
              </T>
              <rect x={250} y={240} width={156} height={32} rx={4} fill={TPAL.ok} fillOpacity={0.8} />
              <T x={418} y={262} size={18} bold anchor="start" color={TPAL.ok}>
                0,6
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function DroneCurve({ beat }: { beat: number }) {
  const b = Math.min(beat, 2);
  const series = [
    { pts: thin(P_ONLY), color: TPAL.warn },
    { pts: thin(PD), color: TPAL.blueprint },
    { pts: thin(PID), color: TPAL.ok },
  ];
  return (
    <Lienzo label={["Solo con acción P, el dron oscila", "Con P y D se frena, pero queda por debajo", "Con P, I y D llega a los 10 metros"][b]}>
      {(id) => (
        <>
          <Grafica id={`${id}-c`} x={80} y={40} w={370} h={200} min={0} max={20} target={TARGET} cols={6} series={series.slice(b === 0 ? 0 : 1, b + 1)} />
          <T x={72} y={146} size={17} bold anchor="end" color={TPAL.accent}>
            10 m
          </T>
          <T x={265} y={280} size={20} bold color={series[b].color}>
            {["solo P; oscila", "P y D; se queda corto", "P, I y D; llega"][b]}
          </T>
        </>
      )}
    </Lienzo>
  );
}

const SAMPLE = fly(2, 0.4, 1);
function JudgeScene({ beat }: { beat: number }) {
  const y = (z: number) => q(245 - (z / 16) * 190);
  const settleX = q(80 + (370 * SAMPLE.settle) / SECONDS);
  const peak = SAMPLE.path.indexOf(Math.max(...SAMPLE.path));
  const peakX = q(80 + (370 * peak) / (SAMPLE.path.length - 1));
  return (
    <Lienzo label={beat === 0 ? "La sobreoscilación es lo que se pasa de la consigna" : "El tiempo de establecimiento es lo que tarda en estabilizarse"}>
      {(id) => (
        <>
          <Grafica id={`${id}-j`} x={80} y={50} w={370} h={200} min={0} max={16} target={TARGET} band={beat >= 1 ? [9.5, 10.5] : undefined} cols={6} series={[{ pts: thin(SAMPLE.path), color: TPAL.blueprint }]}>
            {beat >= 1 && <path d={`M${settleX},50 V250`} stroke={TPAL.ok} strokeWidth={2.2} strokeDasharray="5 4" />}
          </Grafica>
          <T x={72} y={y(10) + 6} size={17} bold anchor="end" color={TPAL.accent}>
            10 m
          </T>
          <path d={`M${peakX},${y(10)} V${y(10 + SAMPLE.over)}`} stroke={TPAL.warn} strokeWidth={4} />
          <T x={peakX} y={38} size={17} bold color={TPAL.warn}>
            sobreoscilación
          </T>
          {beat >= 1 && (
            <T x={settleX} y={276} size={17} bold color={TPAL.ok}>
              ya está estable
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function DroneScene({ state, onChange }: { state: State; onChange: (s: Pid) => void }) {
  const s: Pid = { p: state.p, i: state.i, d: state.d };
  const tested = state.checked;
  const res = checkPid(s);
  const r = runPid(s);
  const t = useLiveClock(tested, 1.6);
  const time = t > 0 ? t % (SECONDS + 3) : SECONDS;
  const k = tested ? Math.min(r.path.length - 1, Math.round(time / DT)) : 0;
  const y = (z: number) => q(246 - Math.min(z, 21) * 9.6);
  return (
    <Lienzo label={`Dron con ganancias P ${n(KP[s.p])}, I ${n(KI[s.i])} y D ${n(KD[s.d])}`}>
      {(id) => (
        <>
          <Caption x={12} y={20} text="Dron de reparto" />
          <path d="M14,258 H64" stroke={TPAL.stoneStroke} strokeWidth={4} strokeLinecap="round" />
          <path d={`M14,${y(10)} H64`} stroke={TPAL.accent} strokeWidth={1.8} strokeDasharray="5 4" />
          <g transform={`translate(39 ${y(r.path[k])})`}>
            <path d="M-20,-5 H20 M-20,-5 v-5 M20,-5 v-5 M-28,-10 h16 M12,-10 h16" stroke={TPAL.ink} strokeWidth={2.2} strokeLinecap="round" />
            <rect x={-8} y={-8} width={16} height={8} rx={2} fill={TPAL.blueprint} />
            <rect x={-6} y={1} width={12} height={9} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={1.2} />
          </g>
          <Grafica id={`${id}-z`} x={76} y={40} w={160} h={212} min={0} max={21} target={TARGET} cols={4} series={tested ? [{ pts: thin(r.path), color: res.ok ? TPAL.ok : TPAL.warn, width: 2.4 }] : []}>
            {tested && <circle cx={q(76 + (160 * k) / (r.path.length - 1))} cy={q(247 - (r.path[k] / 21) * 202)} r={4} fill={TPAL.ink} />}
          </Grafica>
          <T x={156} y={270} size={12} color={TPAL.muted}>
            24 segundos; a trazos, 10 m
          </T>
          {tested && <Badge x={156} y={295} text={res.ok ? "vuelo estable" : r.swing > 0.5 ? "no para de oscilar" : r.over > MAX_OVER ? "se pasa" : r.error > MAX_ERROR ? "no llega" : "tarda mucho"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={20} title="Proporcional" options={KP.map((v) => n(v))} active={s.p} name="Kp" onPick={(p) => onChange({ ...s, p })} />
          <Fila y={70} title="Integral" options={KI.map((v) => n(v))} active={s.i} name="Ki" onPick={(i) => onChange({ ...s, i })} />
          <Fila y={120} title="Derivativa" options={KD.map((v) => n(v))} active={s.d} name="Kd" onPick={(d) => onChange({ ...s, d })} />
          <SpecRow x={256} y={176} w={208} label="error final ≤ 0,1 m" value={tested ? `${n(r.error)} m` : "sin probar"} status={mark(tested, r.error <= MAX_ERROR)} />
          <SpecRow x={256} y={204} w={208} label="se pasa ≤ 1,2 m" value={tested ? `${n(r.over, 1)} m` : "sin probar"} status={mark(tested, r.over <= MAX_OVER)} />
          <SpecRow x={256} y={232} w={208} label="estable en ≤ 10 s" value={!tested ? "sin probar" : r.settle > SECONDS - 0.1 ? "nunca" : `${n(r.settle, 1)} s`} status={mark(tested, r.settle <= MAX_SETTLE)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L40Pid() {
  const [state, setState] = useNotebookState("tec4-40", INITIAL, validate);
  const result = state.checked ? checkPid(state) : null;
  const pages: NotebookPage[] = [
    { title: "Tres acciones que se suman", beats: 2, tutor: { say: ["P mira el presente; I, el pasado; D, hacia dónde va."], doubts: [{ id: "uso", label: "¿Dónde hay un PID?", message: "En drones, impresoras 3D, hornos industriales y en el control de velocidad de muchos motores." }] } },
    { title: "Qué aporta cada una", beats: 3, tutor: { say: ["Cada acción corrige el defecto que dejan las otras."] } },
    { title: "Cómo se juzga una respuesta", beats: 2, tutor: { say: ["Ajustar un PID es buscar un equilibrio entre rapidez y calma."], doubts: [{ id: "orden", label: "¿Por dónde se empieza?", message: "Una forma habitual: primero P, después D hasta que deje de oscilar y, al final, algo de I." }] } },
    { title: "Ajusta el vuelo de un dron", done: result?.ok === true, tutor: { say: ["Cambia una sola ganancia cada vez y compara la curva."], doubts: [{ id: "pista", label: "Dame una pista", message: "Quita primero la oscilación con Kd. Cuando el dron se quede quieto por debajo de 10 m, añade un poco de Ki." }] } },
  ];
  return (
    <Notebook lessonId="tec4-40" title="El controlador PID" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; las tres acciones"
              title="Tres acciones que se suman"
              beat={beat}
              steps={[
                <p key="a">Un <strong>PID</strong> combina tres acciones. La <strong>proporcional</strong> responde al error actual; la <strong>integral</strong>, al que se ha acumulado; la <strong>derivativa</strong> frena si el cambio es rápido.</p>,
                <div key="b">
                  <p>La orden es la suma:</p>
                  <Formula tex={String.raw`0{,}4 + 0{,}3 - 0{,}1 = 0{,}6`} />
                </div>,
              ]}
            >
              <SumScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; un dron que sube"
              title="Qué aporta cada una"
              beat={beat}
              steps={[
                <p key="a">Un dron debe subir a 10&nbsp;m con un paquete. Solo con P, llega con mucha velocidad, se pasa y vuelve.</p>,
                <p key="b">La acción <strong>D</strong> lo frena al acercarse. Pero el peso del paquete lo deja un poco por debajo.</p>,
                <p key="c">La acción <strong>I</strong> acumula ese pequeño error hasta que lo elimina.</p>,
              ]}
            >
              <DroneCurve beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; ajuste"
              title="Cómo se juzga una respuesta"
              beat={beat}
              steps={[
                <p key="a">La <strong>sobreoscilación</strong> es lo que se pasa de la consigna. En un ascensor o en un dron puede ser peligrosa.</p>,
                <p key="b">El <strong>tiempo de establecimiento</strong> es lo que tarda en quedarse cerca del valor pedido. También se mira el error final.</p>,
              ]}
            >
              <JudgeScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="un dron de reparto"
            title="Ajusta el vuelo de un dron"
            lead={<>El dron debe subir a {TARGET}&nbsp;m con un paquete, estabilizarse en {MAX_SETTLE}&nbsp;s y no pasarse más de {n(MAX_OVER)}&nbsp;m.</>}
            hint="Elige las tres ganancias, Kp, Ki y Kd, y despega. Mira la curva: te dice qué acción falta o sobra."
            action="Despegar"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <DroneScene state={state} onChange={(v) => setState({ ...v, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
