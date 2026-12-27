"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Motor } from "../tec1/circuitos";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Block, Radiator, Thermo } from "./control";
import { Flecha } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, SpecRow, TrayCard } from "./piezas";

/** Tecnología 3.º ESO · 05 Control y automatización · 1. Entrada, proceso y salida. */

export const HOT = 25;
export const MOMENTS = [
  { name: "mañana", when: "Por la mañana", temp: 8, sun: true, wet: true, sky: "#bae6fd" },
  { name: "mediodía", when: "A mediodía", temp: 34, sun: true, wet: false, sky: "#7dd3fc" },
  { name: "tarde", when: "Por la tarde", temp: 32, sun: false, wet: true, sky: "#cbd5e1" },
  { name: "noche", when: "De noche", temp: 12, sun: false, wet: false, sky: "#1e3a5f" },
] as const;
export const SENSORS = [
  { name: "LDR", sub: "sube con la luz", c: "#facc15" },
  { name: "Sensor de humedad", sub: "sube con el suelo mojado", c: "#38bdf8" },
  { name: "Sensor de temperatura", sub: "sube con el calor", c: "#ef4444" },
] as const;
export const RULES = ["baja del umbral", "supera el umbral"] as const;
export const OUTPUTS = ["zumbador", "lámpara", "ventana", "ventilador"] as const;

export type Greenhouse = { sensor: number; rule: number; out: number };

/** Lo que hace el sistema en cada momento: true si activa la salida. */
export const acts = (g: Greenhouse) =>
  MOMENTS.map((m) => {
    const high = [m.sun, m.wet, m.temp > HOT][g.sensor];
    return high === (g.rule === 1);
  });

export function checkGreenhouse(g: Greenhouse) {
  const on = acts(g);
  if (g.sensor !== 2) {
    const bad = MOMENTS.findIndex((m, k) => on[k] !== m.temp > HOT);
    const m = MOMENTS[bad];
    return { ok: false, message: `${m.when} hay ${m.temp} °C y el sistema ${on[bad] ? "actúa" : "no hace nada"}: ${g.sensor === 0 ? "la LDR mide la luz" : "ese sensor mide el agua del suelo"}, no el calor.` };
  }
  if (g.rule === 0) return { ok: false, message: "La salida se activa con frío y se para con calor. La regla está al revés." };
  if (g.out < 2) return { ok: false, message: `El sistema detecta bien el calor, pero ${g.out === 0 ? "un zumbador solo avisa" : "una lámpara da todavía más calor"}. Hace falta un actuador que refresque.` };
  return { ok: true, message: `Con más de ${HOT} °C ${g.out === 2 ? "se abre la ventana" : "gira el ventilador"}; con frío, no. Nadie tiene que vigilarlo.` };
}

type State = Greenhouse & { checked: boolean };
const INITIAL: State = { sensor: 0, rule: 0, out: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { sensor: index(s.sensor, 3, 0), rule: index(s.rule, 2, 0), out: index(s.out, 4, 0), checked: s.checked === true };
};

function ManualScene({ beat }: { beat: number }) {
  const row = (y: number, auto: boolean) => {
    const c = auto ? TPAL.ok : TPAL.blueprint;
    return (
      <g>
        <T x={20} y={y - 48} size={15} bold anchor="start" color={c}>
          {auto ? "automático" : "manual"}
        </T>
        <Block x={76} y={y} w={112} h={52} title={auto ? "sensor" : "persona"} sub={auto ? "mide 18 °C" : "nota frío"} color={c} />
        <Flecha x1={136} y1={y} x2={164} y2={y} width={2.2} />
        <Block x={226} y={y} w={120} h={52} title={auto ? "termostato" : "persona"} sub={auto ? "compara y decide" : "abre la llave"} color={c} />
        <Flecha x1={290} y1={y} x2={330} y2={y} width={2.2} />
        <Radiator x={350} y={y - 24} on />
      </g>
    );
  };
  return (
    <Lienzo label="Calefacción manual, en la que decide una persona, y automática, en la que decide un termostato">
      {() => (
        <>
          {row(92, false)}
          {beat >= 1 && row(232, true)}
        </>
      )}
    </Lienzo>
  );
}

function IpsScene({ beat }: { beat: number }) {
  const cols = [
    { name: "entrada", c: TPAL.blueprint, items: ["sensores", "pulsadores", "mandos"], job: "informa" },
    { name: "proceso", c: TPAL.accent, items: ["circuito", "placa", "autómata"], job: "decide" },
    { name: "salida", c: TPAL.ok, items: ["motor", "lámpara", "zumbador"], job: "actúa" },
  ];
  return (
    <Lienzo label="Los tres bloques de un sistema de control: la entrada informa, el proceso decide y la salida actúa">
      {() =>
        cols.map((b, k) => (
          <g key={b.name} opacity={beat >= k ? 1 : 0.12}>
            <rect x={14 + k * 158} y={56} width={136} height={200} rx={9} fill="#ffffff" stroke={b.c} strokeWidth={2} />
            <T x={82 + k * 158} y={88} size={18} bold color={b.c}>
              {b.name}
            </T>
            <T x={82 + k * 158} y={110} size={14} color={TPAL.muted}>
              {b.job}
            </T>
            {b.items.map((t, i) => (
              <T key={t} x={82 + k * 158} y={152 + i * 34} size={15} bold>
                {t}
              </T>
            ))}
            {k < 2 && <Flecha x1={151 + k * 158} y1={156} x2={171 + k * 158} y2={156} width={2.4} />}
          </g>
        ))
      }
    </Lienzo>
  );
}

function ErrorScene({ beat }: { beat: number }) {
  const temp = beat >= 2 ? 21 : 18;
  const y = (t: number) => 252 - ((t - 10) / 20) * 84 * 1.7;
  return (
    <Lienzo label={`Termómetro a ${temp} grados con la consigna en 21`}>
      {() => (
        <>
          <g transform="translate(120 272) scale(1.7) translate(-120 -272)">
            <Thermo x={120} y={272} temp={temp} />
          </g>
          <line x1={96} x2={300} y1={q(y(21))} y2={q(y(21))} stroke={TPAL.accent} strokeWidth={2.2} strokeDasharray="7 5" />
          <T x={186} y={y(21) - 9} size={15} bold anchor="start" color={TPAL.accent}>
            consigna; 21 °C
          </T>
          {beat < 2 && (
            <T x={150} y={y(18) + 20} size={15} bold anchor="start" color={TPAL.warn}>
              medida; 18 °C
            </T>
          )}
          {beat === 1 && (
            <g>
              <Flecha x1={196} y1={y(18)} x2={196} y2={y(21) + 2} color={TPAL.ink} width={2.2} />
              <T x={208} y={y(19.5) + 6} size={15} bold anchor="start">
                error; 3 °C
              </T>
            </g>
          )}
          <Radiator x={340} y={226} on={beat < 2} />
          <Badge x={374} y={300} text={beat >= 2 ? "error cero; se apaga" : beat === 1 ? "hay que calentar" : "calefacción"} tone={beat >= 2 ? "ok" : beat === 1 ? "warn" : "blue"} />
        </>
      )}
    </Lienzo>
  );
}

function GreenhouseScene({ state, onChange }: { state: State; onChange: (g: Greenhouse) => void }) {
  const tested = state.checked;
  const on = acts(state);
  const result = checkGreenhouse(state);
  const working = tested && on[1];
  const t = useLiveClock(working && state.out === 3, 1);
  const set = (d: Partial<Greenhouse>) => onChange({ sensor: state.sensor, rule: state.rule, out: state.out, ...d });
  return (
    <Lienzo label={`Invernadero con ${SENSORS[state.sensor].name.toLowerCase()} y ${OUTPUTS[state.out]}; actúa si la señal ${RULES[state.rule]}`}>
      {() => (
        <>
          <path d="M22,196 V96 L122,42 L222,96 V196 Z" fill="#ecfeff" stroke={TPAL.steelStroke} strokeWidth={2.4} strokeLinejoin="round" />
          <path d="M22,96 H222 M88,96 V196 M156,96 V196" stroke={TPAL.steelDark} strokeWidth={1.4} />
          <g transform={`rotate(${state.out === 2 && working ? -28 : 0} 140 52)`}>
            <path d="M140,52 L194,81" stroke={state.out === 2 ? TPAL.accent : TPAL.steelStroke} strokeWidth={5} strokeLinecap="round" />
          </g>
          {[52, 122, 192].map((x) => (
            <path key={x} d={`M${x},196 V170 M${x},182 q-16,-2 -18,-16 q16,0 18,16 M${x},176 q14,-2 16,-16 q-15,1 -16,16`} fill="#86efac" stroke={TPAL.ok} strokeWidth={1.6} />
          ))}
          <path d="M8,196 H236" stroke={TPAL.woodStroke} strokeWidth={4} strokeLinecap="round" />
          <circle cx={56} cy={122} r={9} fill={SENSORS[state.sensor].c} stroke={TPAL.ink} strokeWidth={1.5} />
          <T x={56} y={148} size={12} bold>
            sensor
          </T>
          {state.out === 3 && <Motor x={122} y={120} on={working} angle={t * 8} />}
          {state.out < 2 && <circle cx={122} cy={120} r={12} fill={working ? (state.out === 1 ? "#fde047" : "#bfdbfe") : "#ffffff"} stroke={TPAL.ink} strokeWidth={1.8} />}
          {state.out !== 2 && (
            <T x={122} y={148} size={12} bold>
              {OUTPUTS[state.out]}
            </T>
          )}
          {MOMENTS.map((m, k) => {
            const ok = on[k] === m.temp > HOT;
            const light = k === 3 ? "#ffffff" : TPAL.ink;
            return (
              <g key={m.name}>
                <rect x={8 + k * 58} y={210} width={54} height={50} rx={5} fill={m.sky} stroke={!tested ? TPAL.steelStroke : ok ? TPAL.ok : TPAL.warn} strokeWidth={tested ? 2.6 : 1.2} />
                <T x={35 + k * 58} y={230} size={13.5} bold color={light}>
                  {`${m.temp} °C`}
                </T>
                <T x={35 + k * 58} y={249} size={11.5} color={light}>
                  {tested ? (on[k] ? "actúa" : "parado") : m.sun ? "sol" : k === 2 ? "nubes" : "oscuro"}
                </T>
                <T x={35 + k * 58} y={276} size={12} bold color={!tested ? TPAL.muted : ok ? TPAL.ok : TPAL.warn}>
                  {m.name}
                </T>
              </g>
            );
          })}
          {tested && <Badge x={122} y={302} text={result.ok ? "refresca solo con calor" : state.sensor === 2 && state.rule === 1 ? "no refresca" : "actúa cuando no debe"} tone={result.ok ? "ok" : "warn"} />}

          <Caption x={256} y={20} text="Entrada" />
          {SENSORS.map((s, k) => (
            <TrayCard key={s.name} x={256} y={26 + k * 34} w={208} h={31} title={s.name} sub={s.sub} swatch={s.c} active={state.sensor === k} label={`entrada: ${s.name}`} onPress={() => set({ sensor: k })} />
          ))}
          <Caption x={256} y={144} text="Proceso; actúa si la señal" />
          {RULES.map((r, k) => (
            <Chip key={r} x={256 + k * 105} y={150} w={101} text={r} label={`proceso: ${r}`} active={state.rule === k} onPress={() => set({ rule: k })} />
          ))}
          <Caption x={256} y={192} text="Salida" />
          {OUTPUTS.map((o, k) => (
            <Chip key={o} x={256 + (k % 2) * 105} y={198 + Math.floor(k / 2) * 28} w={101} text={o} label={`salida: ${o}`} active={state.out === k} onPress={() => set({ out: k })} />
          ))}
          <SpecRow x={256} y={262} w={208} label={`actúa con más de ${HOT} °C`} value={tested ? (on[1] && on[2] ? "sí" : "no") : "sin probar"} status={!tested ? "pending" : on[1] && on[2] ? "ok" : "fail"} />
          <SpecRow x={256} y={288} w={208} label="con frío, parado" value={tested ? (!on[0] && !on[3] ? "sí" : "no") : "sin probar"} status={!tested ? "pending" : !on[0] && !on[3] ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L29SistemaControl() {
  const [state, setState] = useNotebookState("tec3-29", INITIAL, validate);
  const result = state.checked ? checkGreenhouse(state) : null;
  const pages: NotebookPage[] = [
    { title: "Máquinas que deciden", beats: 2, tutor: { say: ["Fíjate en quién decide: la persona o el propio sistema."] } },
    { title: "Entrada, proceso y salida", beats: 3, tutor: { say: ["Casi cualquier automatismo cabe en estos tres bloques."], doubts: [{ id: "pulsador", label: "¿Un pulsador es una entrada?", message: "Sí. No mide nada del entorno, pero informa al sistema de lo que quiere la persona." }] } },
    { title: "La consigna y el error", beats: 3, tutor: { say: ["El sistema no busca calentar: busca que el error sea cero."], doubts: [{ id: "neg", label: "¿Y si el error es negativo?", message: "La medida supera la consigna. Un sistema con aire acondicionado enfriaría; uno que solo calienta se queda apagado." }] } },
    { title: "Ventila un invernadero", done: result?.ok === true, tutor: { say: ["Elige un componente para cada bloque y prueba el día completo."], doubts: [{ id: "pista", label: "Dame una pista", message: "Por la mañana hay sol y hace frío. ¿Qué sensor distingue ese momento del mediodía?" }] } },
  ];
  return (
    <Notebook lessonId="tec3-29" title="Entrada, proceso y salida" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; control"
              title="Máquinas que deciden"
              beat={beat}
              steps={[
                <p key="a">Un <strong>sistema de control</strong> gobierna una máquina para que haga lo que queremos. En el <strong>manual</strong> decide una persona, que debe estar pendiente.</p>,
                <p key="b">En el <strong>automático</strong>, el sistema mide, decide y actúa solo. La persona únicamente elige la temperatura.</p>,
              ]}
            >
              <ManualScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; bloques"
              title="Entrada, proceso y salida"
              beat={beat}
              steps={[
                <p key="a">La <strong>entrada</strong> informa de lo que ocurre: temperatura, luz o una orden.</p>,
                <p key="b">El <strong>proceso</strong> compara esa información y decide. Lo hace un circuito, una placa programable o un autómata.</p>,
                <p key="c">La <strong>salida</strong> actúa sobre la realidad: mueve, ilumina, calienta o avisa. Sus componentes se llaman <strong>actuadores</strong>.</p>,
              ]}
            >
              <IpsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; decisión"
              title="La consigna y el error"
              beat={beat}
              steps={[
                <p key="a">La <strong>consigna</strong> es el valor que se desea. El sensor da el valor real, la <strong>medida</strong>.</p>,
                <div key="b">
                  <p>Su diferencia es el <strong>error</strong>:</p>
                  <Formula tex={String.raw`e = 21 - 18 = 3\ ^\circ\text{C}`} />
                </div>,
                <div key="c">
                  <p>Cuando el error llega a cero, la calefacción se para.</p>
                  <Note tone="blue">Si la habitación se enfría, el error reaparece y el sistema vuelve a actuar.</Note>
                </div>,
              ]}
            >
              <ErrorScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="montar un sistema"
            title="Ventila un invernadero"
            lead={<>El invernadero debe refrescarse solo cuando pase de {HOT}&nbsp;°C. Con frío, todo debe quedar parado.</>}
            hint="Elige la entrada, la regla del proceso y la salida. La prueba recorre cuatro momentos del día."
            action="Probar un día entero"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <GreenhouseScene state={state} onChange={(g) => setState({ ...g, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
