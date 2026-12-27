"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Block } from "./control";
import { Flecha } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, SpecRow, n } from "./piezas";

/** Tecnología 3.º ESO · 05 Control y automatización · 2. Lazo abierto y lazo cerrado. */

export const RANGE = [18, 23] as const;
export const MAX_STARTS = 20;
export const SETPOINTS = [16, 20, 21, 24] as const;
export const MARGINS = [0.1, 0.5, 1, 3] as const;
/** Minutos encendido de cada 30, sin mirar la temperatura. */
export const TIMERS = [10, 15, 20] as const;
const HOURS = 6;
const DT = 0.25;

export type Heating = { closed: boolean; timer: number; set: number; margin: number };
export type HeatRun = { temps: number[]; starts: number; min: number; max: number };

/** Habitación a 15 °C; fuera hay 8 °C y, a las 3 horas, 0 °C. La primera hora sirve para calentar y no cuenta. */
export function simulateHeating(h: Heating): HeatRun {
  let temp = 15;
  let on = false;
  let starts = 0;
  let min = Infinity;
  let max = -Infinity;
  const temps: number[] = [];
  const steps = (HOURS * 60) / DT;
  for (let k = 0; k <= steps; k += 1) {
    const minute = k * DT;
    if (k % (5 / DT) === 0) temps.push(Math.round(temp * 100) / 100);
    if (minute >= 60) {
      min = Math.min(min, temp);
      max = Math.max(max, temp);
    }
    const was = on;
    if (!h.closed) on = minute % 30 < TIMERS[h.timer];
    else if (temp <= SETPOINTS[h.set] - MARGINS[h.margin]) on = true;
    else if (temp >= SETPOINTS[h.set] + MARGINS[h.margin]) on = false;
    else if (k === 0) on = temp < SETPOINTS[h.set];
    if (on && !was) starts += 1;
    const outside = minute < 180 ? 8 : 0;
    temp += DT * ((on ? 0.25 : 0) - (temp - outside) / 120);
  }
  return { temps, starts, min: Math.round(min * 10) / 10, max: Math.round(max * 10) / 10 };
}

export function checkHeating(h: Heating) {
  const r = simulateHeating(h);
  const cold = r.min < RANGE[0];
  const hot = r.max > RANGE[1];
  if (!h.closed) return { ok: false, message: `Con el reloj, la habitación pasa de ${n(r.max, 1)} a ${n(r.min, 1)} °C cuando fuera hiela. El reloj no se entera: no mide el resultado.` };
  if (cold || hot) return { ok: false, message: `La temperatura ${cold ? `baja hasta ${n(r.min, 1)}` : `sube hasta ${n(r.max, 1)}`} °C. ${MARGINS[h.margin] === 3 ? "El margen es demasiado amplio." : "Cambia la consigna."}` };
  if (r.starts > MAX_STARTS) return { ok: false, message: `La temperatura es buena, pero la caldera arranca ${r.starts} veces y se estropea. Con más margen descansa.` };
  return { ok: true, message: `Se mantiene entre ${n(r.min, 1)} y ${n(r.max, 1)} °C con ${r.starts} arranques, aunque fuera hiele.` };
}

type State = Heating & { checked: boolean };
const INITIAL: State = { closed: false, timer: 1, set: 0, margin: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { closed: s.closed === true, timer: index(s.timer, 3, 1), set: index(s.set, 4, 0), margin: index(s.margin, 4, 0), checked: s.checked === true };
};

function OpenScene({ beat }: { beat: number }) {
  const bread = (x: number, y: number, c: string) => <path d={`M${x - 26},${y + 24} V${y - 6} q-10,-20 12,-20 h28 q22,0 12,20 V${y + 24} Z`} fill={c} stroke={TPAL.woodStroke} strokeWidth={2} strokeLinejoin="round" />;
  const row = (y: number, frozen: boolean) => (
    <g>
      <Block x={76} y={y} w={116} h={52} title="temporizador" sub="2 minutos" color={TPAL.accent} />
      <Flecha x1={138} y1={y} x2={166} y2={y} width={2.2} />
      <Block x={226} y={y} w={112} h={52} title="tostadora" sub="calienta" color={TPAL.warn} />
      <Flecha x1={286} y1={y} x2={318} y2={y} width={2.2} />
      {bread(362, y, frozen ? "#fdf3dc" : "#d9a55b")}
      <T x={400} y={y + 5} size={14} bold anchor="start" color={frozen ? TPAL.warn : TPAL.ok}>
        {frozen ? "crudo" : "en su punto"}
      </T>
    </g>
  );
  return (
    <Lienzo label="Tostadora con temporizador: tuesta bien el pan normal y deja crudo el congelado">
      {() => (
        <>
          <T x={18} y={52} size={14.5} bold anchor="start" color={TPAL.muted}>
            pan normal
          </T>
          {row(98, false)}
          {beat >= 1 && (
            <g>
              <T x={18} y={178} size={14.5} bold anchor="start" color={TPAL.blueprint}>
                pan congelado
              </T>
              {row(224, true)}
            </g>
          )}
          {beat >= 1 && <Badge x={240} y={296} text="mismo tiempo; nadie mide el resultado" tone="warn" />}
        </>
      )}
    </Lienzo>
  );
}

function ClosedScene({ beat }: { beat: number }) {
  const y = 116;
  return (
    <Lienzo label="Lazo cerrado de una calefacción: consigna, comparación, controlador, caldera, habitación y sensor que devuelve la medida">
      {() => (
        <>
          <T x={42} y={y - 26} size={13.5} bold color={TPAL.accent}>
            consigna
          </T>
          <Flecha x1={14} y1={y} x2={62} y2={y} width={2.2} color={TPAL.accent} />
          <circle cx={78} cy={y} r={15} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2} />
          <path d={`M68,${y - 10} L88,${y + 10} M88,${y - 10} L68,${y + 10}`} stroke={TPAL.ink} strokeWidth={1.4} />
          <Flecha x1={93} y1={y} x2={114} y2={y} width={2.2} />
          <Block x={165} y={y} w={100} title="termostato" sub="decide" color={TPAL.accent} />
          <Flecha x1={216} y1={y} x2={238} y2={y} width={2.2} />
          <Block x={280} y={y} w={82} title="caldera" sub="calienta" color={TPAL.warn} />
          <Flecha x1={322} y1={y} x2={344} y2={y} width={2.2} />
          <Block x={396} y={y} w={102} title="habitación" sub="21 °C" color={TPAL.ok} />
          {beat >= 1 && (
            <g>
              <path d={`M396,${y + 23} V230 H282`} fill="none" stroke={TPAL.blueprint} strokeWidth={2.4} />
              <Block x={238} y={230} w={88} title="sensor" sub="mide" color={TPAL.blueprint} />
              <path d={`M194,230 H78 V${y + 24}`} fill="none" stroke={TPAL.blueprint} strokeWidth={2.4} />
              <Flecha x1={78} y1={y + 32} x2={78} y2={y + 16} width={2.4} color={TPAL.blueprint} />
              <T x={136} y={220} size={13.5} bold color={TPAL.blueprint}>
                medida
              </T>
            </g>
          )}
          {beat >= 2 && <Badge x={240} y={46} text="error = consigna − medida" tone="accent" />}
          {beat >= 1 && <Badge x={240} y={290} text="el resultado vuelve al principio" tone="blue" />}
        </>
      )}
    </Lienzo>
  );
}

function MarginScene({ beat }: { beat: number }) {
  const py = (t: number) => 190 - (t - 21) * 90;
  const px = (m: number) => 60 + m * 9;
  const amp = beat >= 1 ? 0.5 : 0.08;
  const half = beat >= 1 ? 10 : 1.6;
  const pts: string[] = [];
  let x = 0;
  let up = true;
  pts.push(`${q(px(0))},${q(py(21 - amp))}`);
  while (x + half <= 42) {
    x += half;
    pts.push(`${q(px(x))},${q(py(21 + (up ? amp : -amp)))}`);
    up = !up;
  }
  return (
    <Lienzo label="Temperatura alrededor de 21 grados: sin margen la caldera arranca sin parar; con medio grado de margen, pocas veces">
      {() => (
        <>
          <line x1={60} x2={60} y1={70} y2={270} stroke={TPAL.ink} strokeWidth={1.6} />
          <line x1={60} x2={446} y1={270} y2={270} stroke={TPAL.ink} strokeWidth={1.6} />
          {beat >= 1 && <rect x={60} y={q(py(21.5))} width={386} height={q(py(20.5) - py(21.5))} fill={TPAL.okSoft} />}
          <line x1={60} x2={446} y1={q(py(21))} y2={q(py(21))} stroke={TPAL.accent} strokeWidth={1.6} strokeDasharray="6 5" />
          <T x={52} y={py(21) + 5} size={13.5} bold anchor="end" color={TPAL.accent}>
            21 °C
          </T>
          {beat >= 1 && (
            <g>
              <T x={52} y={py(21.5) + 5} size={13.5} anchor="end" color={TPAL.muted}>
                21,5
              </T>
              <T x={52} y={py(20.5) + 5} size={13.5} anchor="end" color={TPAL.muted}>
                20,5
              </T>
            </g>
          )}
          <polyline points={pts.join(" ")} fill="none" stroke={beat >= 1 ? TPAL.ok : TPAL.warn} strokeWidth={2.6} strokeLinejoin="round" />
          {beat >= 2 && (
            <g>
              <T x={px(20)} y={py(20.5) + 22} size={13.5} bold color={TPAL.warn}>
                se enciende
              </T>
              <T x={px(30)} y={py(21.5) - 10} size={13.5} bold color={TPAL.blueprint}>
                se apaga
              </T>
            </g>
          )}
          <T x={446} y={290} size={13} anchor="end" color={TPAL.muted}>
            tiempo
          </T>
          <Badge x={250} y={44} text={beat >= 1 ? "con margen; pocos arranques" : "sin margen; arranca sin parar"} tone={beat >= 1 ? "ok" : "warn"} />
        </>
      )}
    </Lienzo>
  );
}

function HeatingScene({ state, onChange }: { state: State; onChange: (h: Heating) => void }) {
  const tested = state.checked;
  const r = simulateHeating(state);
  const good = checkHeating(state).ok;
  const set = (d: Partial<Heating>) => onChange({ closed: state.closed, timer: state.timer, set: state.set, margin: state.margin, ...d });
  const px = (k: number) => 36 + (k / (r.temps.length - 1)) * 196;
  const py = (t: number) => 230 - (t - 8) * 9.5;
  const inRange = r.min >= RANGE[0] && r.max <= RANGE[1];
  const line = r.temps.map((t, k) => `${q(px(k))},${q(py(t))}`).join(" ");
  return (
    <Lienzo label={state.closed ? `Termostato a ${SETPOINTS[state.set]} °C con margen de ${n(MARGINS[state.margin], 1)}` : `Reloj que enciende ${TIMERS[state.timer]} de cada 30 minutos`}>
      {() => (
        <>
          <rect x={36} y={q(py(RANGE[1]))} width={196} height={q(py(RANGE[0]) - py(RANGE[1]))} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={0.8} strokeDasharray="4 3" />
          <rect x={q(36 + 98)} y={40} width={98} height={190} fill={TPAL.blueprint} fillOpacity={0.06} />
          <path d="M36,40 V230 H236" fill="none" stroke={TPAL.ink} strokeWidth={1.6} />
          {[10, 15, 18, 23].map((t) => (
            <T key={t} x={30} y={py(t) + 4} size={12} anchor="end" color={TPAL.muted}>
              {`${t}°`}
            </T>
          ))}
          {[0, 3, 6].map((h) => (
            <T key={h} x={36 + (h / HOURS) * 196} y={247} size={12} color={TPAL.muted}>
              {h === 6 ? "6 h" : String(h)}
            </T>
          ))}
          <T x={85} y={34} size={12.5} bold color={TPAL.blueprint}>
            fuera; 8 °C
          </T>
          <T x={183} y={34} size={12.5} bold color={TPAL.blueprint}>
            fuera; 0 °C
          </T>
          {tested ? (
            <polyline points={line} fill="none" stroke={good ? TPAL.ok : TPAL.warn} strokeWidth={2.4} strokeLinejoin="round" />
          ) : (
            <circle cx={36} cy={q(py(15))} r={4.5} fill={TPAL.warn} />
          )}
          {tested && <Badge x={134} y={280} text={!state.closed ? "el reloj no corrige" : !inRange ? "fuera del margen pedido" : good ? "estable todo el tiempo" : "la caldera no descansa"} tone={good ? "ok" : "warn"} />}

          <Caption x={256} y={26} text="Quién decide" />
          <Chip x={256} y={32} w={101} text="reloj" label="control: reloj" active={!state.closed} onPress={() => set({ closed: false })} />
          <Chip x={361} y={32} w={101} text="termostato" label="control: termostato" active={state.closed} onPress={() => set({ closed: true })} />
          {!state.closed ? (
            <g>
              <Caption x={256} y={88} text="Encendido de cada 30 minutos" />
              {TIMERS.map((v, k) => (
                <Chip key={v} x={256 + k * 70} y={94} w={66} text={`${v} min`} label={`encendido: ${v} min`} active={state.timer === k} onPress={() => set({ timer: k })} />
              ))}
            </g>
          ) : (
            <g>
              <Caption x={256} y={88} text="Consigna" />
              {SETPOINTS.map((v, k) => (
                <Chip key={v} x={256 + k * 53} y={94} w={49} text={`${v} °C`} label={`consigna: ${v} °C`} active={state.set === k} onPress={() => set({ set: k })} />
              ))}
              <Caption x={256} y={146} text="Margen" />
              {MARGINS.map((v, k) => (
                <Chip key={v} x={256 + k * 53} y={152} w={49} text={`± ${n(v, 1)}`} label={`margen: ${n(v, 1)} °C`} active={state.margin === k} onPress={() => set({ margin: k })} />
              ))}
            </g>
          )}
          <Caption x={256} y={208} text="Prueba" />
          <SpecRow x={256} y={214} w={208} label={`mínima ≥ ${RANGE[0]} °C`} value={tested ? `${n(r.min, 1)} °C` : "sin probar"} status={!tested ? "pending" : r.min >= RANGE[0] ? "ok" : "fail"} />
          <SpecRow x={256} y={242} w={208} label={`máxima ≤ ${RANGE[1]} °C`} value={tested ? `${n(r.max, 1)} °C` : "sin probar"} status={!tested ? "pending" : r.max <= RANGE[1] ? "ok" : "fail"} />
          <SpecRow x={256} y={270} w={208} label={`arranques ≤ ${MAX_STARTS}`} value={tested ? String(r.starts) : "sin probar"} status={!tested ? "pending" : r.starts <= MAX_STARTS ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L30Lazos() {
  const [state, setState] = useNotebookState("tec3-30", INITIAL, validate);
  const result = state.checked ? checkHeating(state) : null;
  const pages: NotebookPage[] = [
    { title: "Actuar sin mirar el resultado", beats: 2, tutor: { say: ["Un lazo abierto no está mal: es sencillo y barato. Falla cuando cambian las condiciones."] } },
    { title: "Medir y corregir", beats: 3, tutor: { say: ["Sigue la flecha azul: el resultado vuelve al punto de partida."], doubts: [{ id: "crucero", label: "¿Otro ejemplo?", message: "El control de crucero: mide la velocidad y da más gas en las cuestas." }] } },
    { title: "Un margen para que descanse", beats: 3, tutor: { say: ["Ese margen se llama histéresis."], doubts: [{ id: "grande", label: "¿Y con un margen muy grande?", message: "La caldera arranca pocas veces, pero se pasa frío y calor. Hay que encontrar un equilibrio." }] } },
    { title: "Mantén la casa templada", done: result?.ok === true, tutor: { say: ["A las tres horas empieza a helar fuera. Mira qué hace cada sistema."], doubts: [{ id: "pista", label: "Dame una pista", message: "La consigna debe quedar en el centro de la franja verde. El margen ha de caber en ella y no ser mínimo." }] } },
  ];
  return (
    <Notebook lessonId="tec3-30" title="Lazo abierto y lazo cerrado" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; lazo abierto"
              title="Actuar sin mirar el resultado"
              beat={beat}
              steps={[
                <p key="a">Una tostadora con temporizador calienta dos minutos y se para. Es un control en <strong>lazo abierto</strong>.</p>,
                <div key="b">
                  <p>Si el pan está congelado, calienta lo mismo y queda crudo. Como no mide el resultado, <strong>no puede corregir</strong>.</p>
                  <Note tone="blue">También son de lazo abierto un semáforo de tiempos fijos y un riego con reloj.</Note>
                </div>,
              ]}
            >
              <OpenScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; lazo cerrado"
              title="Medir y corregir"
              beat={beat}
              steps={[
                <p key="a">Un termostato recibe una consigna y maneja la caldera.</p>,
                <p key="b">Un sensor mide la habitación y devuelve el dato al principio. Eso es la <strong>realimentación</strong>, y el sistema trabaja en <strong>lazo cerrado</strong>.</p>,
                <p key="c">Con cada medida se calcula el error. Si se abre una ventana, el error crece y la caldera lo compensa.</p>,
              ]}
            >
              <ClosedScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; histéresis"
              title="Un margen para que descanse"
              beat={beat}
              steps={[
                <p key="a">Si la caldera se apaga justo en 21&nbsp;°C y se enciende un instante después, arranca sin parar y se estropea.</p>,
                <p key="b">Se deja un <strong>margen</strong> alrededor de la consigna, por ejemplo ±&nbsp;0,5&nbsp;°C.</p>,
                <p key="c">Se enciende al bajar de 20,5&nbsp;°C y no se apaga hasta 21,5&nbsp;°C. Entre los dos valores sigue como estaba.</p>,
              ]}
            >
              <MarginScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="ajustar un termostato"
            title="Mantén la casa templada"
            lead={<>Tras la primera hora, la casa debe estar entre {RANGE[0]} y {RANGE[1]}&nbsp;°C. La caldera admite {MAX_STARTS} arranques en 6 horas.</>}
            hint="Elige quién decide y ajusta sus valores. A las 3 horas, fuera baja de 8 a 0 °C."
            action="Probar seis horas"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <HeatingScene state={state} onChange={(h) => setState({ ...h, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
