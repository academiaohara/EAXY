"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Grafica, heat, thin } from "./control";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 06 Automatización y robótica · 2. Regulación todo o nada y proporcional. */

export const KINDS = ["todo o nada", "proporcional"] as const;
/** Media histéresis, en °C. */
export const HYST = [0.1, 0.3, 1] as const;
/** Ganancia proporcional, por °C. */
export const GAINS = [0.2, 1, 3] as const;
export const POWERS = [40, 80, 300] as const;
export const TARGET = 37.5;
export const RANGE: readonly [number, number] = [37, 38];
/** Arranques del relé admitidos por hora. */
export const MAX_STARTS = 6;
export type Incubator = { kind: number; tune: number; power: number };
const HOURS = 12;

/** Doce horas; en la segunda mitad, la sala baja de 20 a 14 °C y se juzga el resultado. */
export function runIncubator(s: Incubator) {
  const sim = heat({ law: s.kind === 0 ? { kind: "todo-nada", h: HYST[s.tune] } : { kind: "p", kp: GAINS[s.tune] }, power: POWERS[s.power], target: TARGET, start: 32, ambient: (t) => (t < 5 * 3600 ? 20 : 14), hours: HOURS });
  const late = sim.temps.slice(Math.floor(sim.temps.length / 2));
  return { temps: sim.temps, min: Math.min(...late), max: Math.max(...late), perHour: sim.starts / (HOURS / 2) };
}
const inside = (r: { min: number; max: number }) => r.min >= RANGE[0] && r.max <= RANGE[1];

export function checkIncubator(s: Incubator) {
  const r = runIncubator(s);
  if (POWERS[s.power] < 47) return { ok: false, message: `Con la sala a 14 °C se escapan 47 W y la resistencia da ${POWERS[s.power]}. La incubadora baja a ${n(r.min, 1)} °C aunque no se apague nunca.` };
  if (!inside(r) && s.kind === 1 && r.max <= RANGE[1]) return { ok: false, message: `La temperatura se queda en ${n(r.min, 1)} °C: es el error permanente. Con más ganancia sería menor.` };
  if (!inside(r)) return { ok: false, message: `La temperatura oscila entre ${n(r.min, 1)} y ${n(r.max, 1)} °C. ${HYST[s.tune] === 1 && s.kind === 0 ? "La histéresis es demasiado ancha." : "La resistencia es tan potente que se pasa antes de que el sensor lo note."}` };
  if (r.perHour > MAX_STARTS) return { ok: false, message: `La temperatura es buena, pero el relé arranca ${n(r.perHour, 1)} veces por hora y se desgastará. Dale más histéresis.` };
  return { ok: true, message: s.kind === 0 ? `Oscila entre ${n(r.min, 1)} y ${n(r.max, 1)} °C, con ${n(r.perHour, 1)} arranques por hora. A los huevos les basta.` : `Se mantiene ${n(r.min, 1) === n(r.max, 1) ? `en ${n(r.min, 1)}` : `entre ${n(r.min, 1)} y ${n(r.max, 1)}`} °C, sin relé que se desgaste.` };
}

type State = Incubator & { checked: boolean };
const INITIAL: State = { kind: 0, tune: 2, power: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { kind: index(s.kind, 2, 0), tune: index(s.tune, 3, 2), power: index(s.power, 3, 0), checked: s.checked === true };
};

const room = () => 14;
const demo = (law: Parameters<typeof heat>[0]["law"], hours = 6) => heat({ law, power: 80, target: TARGET, start: 34, ambient: room, hours });
const WIDE = demo({ kind: "todo-nada", h: 1 });
const NARROW = demo({ kind: "todo-nada", h: 0.3 });
const WEAK = thin(demo({ kind: "p", kp: 0.2 }).temps);
const STRONG = thin(demo({ kind: "p", kp: 1 }).temps);

function OnOffScene({ beat }: { beat: number }) {
  const sim = beat >= 1 ? NARROW : WIDE;
  const h = beat >= 1 ? 0.3 : 1;
  return (
    <Lienzo label={`Regulador todo o nada con histéresis de ${n(h)} grados arriba y abajo`}>
      {(id) => (
        <>
          <Grafica id={`${id}-t`} x={92} y={40} w={360} h={140} min={34} max={39} target={TARGET} band={[TARGET - h, TARGET + h]} cols={6} series={[{ pts: thin(sim.temps), color: TPAL.warn }]} />
          <T x={84} y={88} size={16} bold anchor="end" color={TPAL.accent}>
            37,5 °C
          </T>
          <Grafica id={`${id}-u`} x={92} y={204} w={360} h={46} min={0} max={1} cols={6} series={[{ pts: thin(sim.orders, 720), color: TPAL.blueprint, width: 2 }]} />
          <T x={84} y={232} size={15} bold anchor="end" color={TPAL.blueprint}>
            resistencia
          </T>
          <T x={272} y={282} size={17} bold color={TPAL.muted}>
            {beat >= 1 ? "± 0,3 °C; más arranques" : "± 1 °C; pocos arranques"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function LineScene({ beat }: { beat: number }) {
  const px = (e: number) => 90 + e * 60;
  const py = (u: number) => 240 - u * 160;
  const pts: [number, number, string][] = beat >= 1 ? [[2, 0.6, "60 %"], [5, 1, "100 %"]] : [[2, 0.6, "60 %"]];
  return (
    <Lienzo label={beat === 0 ? "Con 2 grados de error, la orden es del 60 por ciento" : "Con 5 grados de error, la orden se queda en el 100 por ciento"}>
      {() => (
        <>
          <path d="M90,56 V240 H440" fill="none" stroke={TPAL.ink} strokeWidth={2.2} strokeLinecap="round" />
          <path d={`M90,240 L${px(10 / 3)},${py(1)}${beat >= 1 ? " H430" : ""}`} fill="none" stroke={TPAL.blueprint} strokeWidth={3.2} strokeLinejoin="round" />
          {pts.map(([e, u, text]) => (
            <g key={text}>
              <path d={`M${px(e)},240 V${q(py(u))} H90`} fill="none" stroke={TPAL.warn} strokeWidth={1.8} strokeDasharray="5 5" />
              <circle cx={px(e)} cy={q(py(u))} r={6} fill={TPAL.warn} />
              <T x={80} y={q(py(u) + 6)} size={17} bold anchor="end" color={TPAL.warn}>
                {text}
              </T>
              <T x={px(e)} y={262} size={17} bold color={TPAL.warn}>
                {`${e} °C`}
              </T>
            </g>
          ))}
          <T x={90} y={40} size={16} bold color={TPAL.muted}>
            potencia
          </T>
          <T x={440} y={290} size={16} bold anchor="end" color={TPAL.muted}>
            error
          </T>
        </>
      )}
    </Lienzo>
  );
}

function OffsetScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Con poca ganancia, la temperatura se queda lejos de la consigna" : "Con más ganancia, el error permanente es menor"}>
      {(id) => (
        <>
          <Grafica id={`${id}-p`} x={92} y={50} w={360} h={170} min={33.5} max={38.5} target={TARGET} cols={6} series={[{ pts: WEAK, color: TPAL.warn }, ...(beat >= 1 ? [{ pts: STRONG, color: TPAL.ok }] : [])]} />
          <T x={84} y={88} size={16} bold anchor="end" color={TPAL.accent}>
            37,5 °C
          </T>
          <T x={180} y={254} size={17} bold color={TPAL.warn}>
            Kp = 0,2
          </T>
          {beat >= 1 && (
            <T x={350} y={254} size={17} bold color={TPAL.ok}>
              Kp = 1
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function IncubatorScene({ state, onChange }: { state: State; onChange: (s: Incubator) => void }) {
  const s: Incubator = { kind: state.kind, tune: state.tune, power: state.power };
  const tested = state.checked;
  const res = checkIncubator(s);
  const r = runIncubator(s);
  return (
    <Lienzo label={`Incubadora con regulador ${KINDS[s.kind]} y resistencia de ${POWERS[s.power]} vatios`}>
      {(id) => (
        <>
          <Caption x={12} y={20} text="Incubadora de huevos" />
          <rect x={30} y={34} width={190} height={92} rx={10} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2} />
          <rect x={42} y={46} width={166} height={68} rx={6} fill={tested && res.ok ? "#ffedd5" : "#ffffff"} stroke={TPAL.steelDark} strokeWidth={1.4} />
          {[72, 108, 144, 180].map((x) => (
            <path key={x} d={`M${x},94 c-12,0 -12,-12 -9,-20 c3,-8 6,-12 9,-12 c3,0 6,4 9,12 c3,8 3,20 -9,20 Z`} fill="#fdf0dc" stroke={TPAL.woodStroke} strokeWidth={1.5} />
          ))}
          <path d="M56,105 q7,-7 14,0 t14,0 t14,0 t14,0 t14,0 t14,0 t14,0 t14,0 t14,0 t14,0" fill="none" stroke={tested ? "#ea580c" : TPAL.steelStroke} strokeWidth={2.4} strokeLinecap="round" />
          <Grafica id={`${id}-g`} x={42} y={148} w={194} h={104} min={35.5} max={39.5} target={TARGET} band={RANGE} cols={6} series={tested ? [{ pts: thin(r.temps, 480), color: res.ok ? TPAL.ok : TPAL.warn, width: 2 }] : []} />
          <T x={36} y={182} size={12} bold anchor="end" color={TPAL.muted}>
            38
          </T>
          <T x={36} y={215} size={12} bold anchor="end" color={TPAL.muted}>
            37
          </T>
          <T x={139} y={269} size={12} color={TPAL.muted}>
            12 horas; la sala baja a 14 °C a las 5
          </T>
          {tested && <Badge x={139} y={294} text={res.ok ? "buena temperatura" : POWERS[s.power] < 47 ? "falta potencia" : inside(r) ? "el relé se desgasta" : "fuera de margen"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={20} title="Regulador" options={KINDS} active={s.kind} name="regulador" onPick={(kind) => onChange({ ...s, kind })} />
          {s.kind === 0 ? (
            <Fila y={72} title="Histéresis" options={HYST.map((v) => `± ${n(v)} °C`)} active={s.tune} name="histéresis" onPick={(tune) => onChange({ ...s, tune })} />
          ) : (
            <Fila y={72} title="Ganancia por grado" options={GAINS.map((v) => n(v))} active={s.tune} name="ganancia" onPick={(tune) => onChange({ ...s, tune })} />
          )}
          <Fila y={124} title="Resistencia" options={POWERS.map((v) => `${v} W`)} active={s.power} name="resistencia" onPick={(power) => onChange({ ...s, power })} />
          <SpecRow x={256} y={180} w={208} label="mínima; 37 °C" value={tested ? `${n(r.min, 1)} °C` : "sin probar"} status={mark(tested, r.min >= RANGE[0])} />
          <SpecRow x={256} y={208} w={208} label="máxima; 38 °C" value={tested ? `${n(r.max, 1)} °C` : "sin probar"} status={mark(tested, r.max <= RANGE[1])} />
          <SpecRow x={256} y={236} w={208} label={`arranques/h ≤ ${MAX_STARTS}`} value={!tested ? "sin probar" : s.kind === 1 ? "sin relé" : n(r.perHour, 1)} status={mark(tested, r.perHour <= MAX_STARTS)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L39Regulacion() {
  const [state, setState] = useNotebookState("tec4-39", INITIAL, validate);
  const result = state.checked ? checkIncubator(state) : null;
  const pages: NotebookPage[] = [
    { title: "Encender o apagar", beats: 2, tutor: { say: ["La temperatura siempre oscila: el regulador solo sabe dar todo o nada."], doubts: [{ id: "nevera", label: "¿Dónde se usa?", message: "En neveras, termos y planchas. Es barato y a esos aparatos no les importa una pequeña oscilación." }] } },
    { title: "Tanta potencia como error", beats: 2, tutor: { say: ["Kp dice cuánta potencia se da por cada grado que falta."] } },
    { title: "El error que no se va", beats: 2, tutor: { say: ["Si el error fuera cero, la potencia también lo sería, y la incubadora se enfriaría."], doubts: [{ id: "masganancia", label: "¿Y con muchísima ganancia?", message: "El error casi desaparece, pero el regulador exagera cada cambio y la temperatura empieza a oscilar." }] } },
    { title: "Regula una incubadora", done: result?.ok === true, tutor: { say: ["Hay más de una solución: compara cómo queda la curva con cada regulador."], doubts: [{ id: "pista", label: "Dame una pista", message: "La sala fría se lleva 47 W. Con mucha más potencia de la necesaria, la temperatura se pasa antes de que el sensor lo note." }] } },
  ];
  return (
    <Notebook lessonId="tec4-39" title="Regulación todo o nada y proporcional" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; todo o nada"
              title="Encender o apagar"
              beat={beat}
              steps={[
                <p key="a">Un regulador <strong>todo o nada</strong> enciende cuando hace frío y apaga cuando hace calor. El margen entre los dos puntos es la <strong>histéresis</strong>.</p>,
                <p key="b">Con menos histéresis, la temperatura oscila menos, pero el relé arranca más veces y se desgasta.</p>,
              ]}
            >
              <OnOffScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; proporcional"
              title="Tanta potencia como error"
              beat={beat}
              steps={[
                <div key="a">
                  <p>El regulador <strong>proporcional</strong> gradúa la potencia. La <strong>ganancia</strong> Kp multiplica el error. Con Kp = 0,3 y 2&nbsp;°C:</p>
                  <Formula tex={String.raw`u = K_p \cdot e = 0{,}3 \cdot 2 = 0{,}6`} />
                </div>,
                <div key="b">
                  <p>Con 5&nbsp;°C saldría 1,5, pero la resistencia no puede dar más del 100&nbsp;%. Se <strong>satura</strong>.</p>
                  <Note tone="blue">Hace falta un actuador regulable, como un PWM o una válvula.</Note>
                </div>,
              ]}
            >
              <LineScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; error permanente"
              title="El error que no se va"
              beat={beat}
              steps={[
                <p key="a">Para mantener el calor hace falta algo de potencia, y sin error no la hay. Queda un <strong>error permanente</strong>.</p>,
                <p key="b">Con más ganancia, un error pequeño ya da la potencia necesaria.</p>,
              ]}
            >
              <OffsetScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="una incubadora"
            title="Regula una incubadora"
            lead={<>Los huevos necesitan entre {RANGE[0]} y {RANGE[1]}&nbsp;°C, también cuando la sala baje a 14&nbsp;°C. La consigna es 37,5&nbsp;°C.</>}
            hint="Elige el regulador, su ajuste y la resistencia. El relé del todo o nada admite 6 arranques por hora. Se juzgan las últimas seis horas."
            action="Incubar 12 horas"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <IncubatorScene state={state} onChange={(v) => setState({ ...v, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
