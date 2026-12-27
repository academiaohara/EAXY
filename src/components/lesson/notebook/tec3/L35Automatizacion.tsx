"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Block } from "./control";
import { Flecha } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press, SpecRow, n } from "./piezas";

/** Tecnología 3.º ESO · 05 Control y automatización · 7. Automatización doméstica e industrial. */

/** Velocidad de la cinta (cm/s), distancia de la cámara al expulsor (cm) y espera antes de expulsar (s). */
export const SPEEDS = [20, 40, 80] as const;
export const PLACES = [20, 40, 60, 80] as const;
export const DELAYS = [0.5, 1, 1.5, 2] as const;
/** Separación entre botellas y tiempo que necesita la cámara para verlas. */
export const GAP = 20;
export const LOOK = 0.4;
export const NEED_RATE = 100;

export type Line = { speed: number; place: number; delay: number };
/** Botellas por minuto. */
export const rate = (l: Line) => (SPEEDS[l.speed] / GAP) * 60;
export const lookTime = (l: Line) => GAP / SPEEDS[l.speed];
/** Lo que avanza la botella durante la espera, en cm. */
export const travel = (l: Line) => SPEEDS[l.speed] * DELAYS[l.delay];
/** El expulsor alcanza alguna botella, sea o no la defectuosa; si no, cae en el hueco entre dos. */
export const hitsBottle = (l: Line) => (travel(l) - PLACES[l.place]) % GAP === 0;
export type LineOutcome = "borrosa" | "antes" | "despues" | "lenta" | "bien";

export function runLine(l: Line): LineOutcome {
  if (lookTime(l) < LOOK) return "borrosa";
  if (travel(l) < PLACES[l.place]) return "antes";
  if (travel(l) > PLACES[l.place]) return "despues";
  return rate(l) < NEED_RATE ? "lenta" : "bien";
}

export function checkBottles(l: Line) {
  const out = runLine(l);
  if (out === "borrosa") return { ok: false, message: `A ${SPEEDS[l.speed]} cm/s la cámara solo ve cada botella ${n(lookTime(l))} s y necesita ${n(LOOK)}. No distingue las defectuosas.` };
  if (out === "antes" || out === "despues") return { ok: false, message: `En ${n(DELAYS[l.delay])} s la botella avanza ${n(travel(l))} cm y el expulsor está a ${PLACES[l.place]}. ${out === "antes" ? "Se adelanta" : "Llega tarde"} y ${hitsBottle(l) ? "golpea una botella buena" : "empuja en el hueco entre dos botellas"}.` };
  if (out === "lenta") return { ok: false, message: `Acierta con la defectuosa, pero salen ${rate(l)} botellas por minuto y hacen falta ${NEED_RATE}. La cinta va lenta.` };
  return { ok: true, message: `La botella recorre ${PLACES[l.place]} cm en ${n(DELAYS[l.delay])} s y el expulsor la aparta justo entonces, con ${rate(l)} botellas por minuto.` };
}

type State = Line & { checked: boolean };
const INITIAL: State = { speed: 0, place: 2, delay: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { speed: index(s.speed, 3, 0), place: index(s.place, 4, 2), delay: index(s.delay, 4, 0), checked: s.checked === true };
};

/** Riego de una semana, en litros por día; llueve el miércoles. */
const DAYS = ["L", "M", "X", "J", "V", "S", "D"];
const CLOCK = [10, 10, 10, 10, 10, 10, 10];
const SENSOR = [10, 10, 0, 0, 0, 10, 10];
const total = (v: number[]) => v.reduce((a, b) => a + b, 0);

function IrrigationScene({ beat }: { beat: number }) {
  const row = (y: number, vals: number[], c: string, name: string) => (
    <g>
      <T x={20} y={y - 52} size={14.5} bold anchor="start" color={c}>
        {name}
      </T>
      <line x1={20} x2={376} y1={y} y2={y} stroke={TPAL.ink} strokeWidth={1.5} />
      {vals.map((v, k) => (v > 0 ? <rect key={k} x={28 + k * 50} y={y - v * 4} width={30} height={v * 4} rx={3} fill={c} fillOpacity={0.6} stroke={c} strokeWidth={1.4} /> : null))}
      <T x={426} y={y - 14} size={17} bold color={c}>
        {`${total(vals)} L`}
      </T>
    </g>
  );
  return (
    <Lienzo label="Agua gastada en una semana por un riego con reloj, 70 litros, y por otro con sensor de humedad, 40 litros">
      {() => (
        <>
          <rect x={121} y={36} width={44} height={beat >= 1 ? 216 : 118} rx={5} fill="#38bdf8" fillOpacity={0.14} />
          <T x={143} y={28} size={13} bold color={TPAL.water}>
            lluvia
          </T>
          {row(142, CLOCK, TPAL.warn, "con reloj")}
          {beat >= 1 && row(240, SENSOR, TPAL.ok, "con sensor")}
          {DAYS.map((d, k) => (
            <T key={d} x={43 + k * 50} y={beat >= 1 ? 260 : 162} size={13.5} color={TPAL.muted}>
              {d}
            </T>
          ))}
          {beat >= 2 && <Badge x={240} y={294} text={`ahorra ${total(CLOCK) - total(SENSOR)} L por semana`} tone="ok" />}
        </>
      )}
    </Lienzo>
  );
}

function FactoryScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Sensores, autómata y robot de una fábrica, con una pantalla que lo supervisa todo">
      {() => (
        <>
          <Block x={82} y={196} w={124} h={64} title="sensores" sub="cámara y topes" color={TPAL.blueprint} />
          <Flecha x1={146} y1={196} x2={178} y2={196} width={2.4} />
          <Block x={240} y={196} w={120} h={64} title="autómata" sub="PLC" color={TPAL.accent} />
          {beat >= 1 && (
            <g>
              <Flecha x1={302} y1={196} x2={334} y2={196} width={2.4} />
              <Block x={398} y={196} w={124} h={64} title="robot" sub="suelda y mueve" color={TPAL.ok} />
            </g>
          )}
          {beat >= 2 && (
            <g>
              <Flecha x1={240} y1={162} x2={240} y2={122} width={2.4} />
              <rect x={150} y={30} width={180} height={88} rx={7} fill="#1e293b" stroke={TPAL.ink} strokeWidth={2} />
              <T x={240} y={52} size={14} bold color="#ffffff">
                SCADA
              </T>
              <polyline points="166,100 188,84 210,92 232,72 254,80 276,66" fill="none" stroke="#86efac" strokeWidth={2.4} />
              <circle cx={304} cy={76} r={8} fill="#22c55e" />
              <circle cx={304} cy={98} r={8} fill="#64748b" />
            </g>
          )}
          <Badge x={240} y={274} text={beat === 0 ? "el autómata lee y decide" : beat === 1 ? "el robot ejecuta con precisión" : "una pantalla supervisa toda la planta"} tone={beat === 0 ? "accent" : beat === 1 ? "ok" : "blue"} />
        </>
      )}
    </Lienzo>
  );
}

function Bottle({ x, y, bad = false, tilt = 0 }: { x: number; y: number; bad?: boolean; tilt?: number }) {
  const level = bad ? 12 : 24;
  return (
    <g pointerEvents="none" transform={`translate(${q(x)} ${q(y)}) rotate(${tilt})`}>
      <rect x={-7} y={q(-level)} width={14} height={level} fill={bad ? "#fdba74" : "#7dd3fc"} />
      <path d="M-7,0 V-26 Q-7,-32 -3,-34 V-41 H3 V-34 Q7,-32 7,-26 V0 Z" fill="none" stroke={bad ? TPAL.warn : TPAL.blueprintDark} strokeWidth={1.7} strokeLinejoin="round" />
    </g>
  );
}

function Camera({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <path d={`M${x},${y + 24} L${x - 13},${y + 78} H${x + 13} Z`} fill="#fde047" fillOpacity={0.35} />
      <rect x={x - 16} y={y} width={32} height={18} rx={3} fill={TPAL.steelStroke} stroke={TPAL.ink} strokeWidth={1.4} />
      <rect x={x - 6} y={y + 18} width={12} height={7} fill={TPAL.ink} />
    </g>
  );
}

/** Cinta con rodillos; `y` es la superficie. */
function Belt({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x1} y={y} width={x2 - x1} height={18} rx={9} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.8} />
      {[x1 + 9, (x1 + x2) / 2, x2 - 9].map((x) => (
        <circle key={x} cx={q(x)} cy={y + 9} r={5} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={1.4} />
      ))}
    </g>
  );
}

function TimingScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="La cámara y el expulsor están separados 60 centímetros; a 30 centímetros por segundo la botella tarda 2 segundos">
      {() => (
        <>
          <Belt x1={30} x2={450} y={190} />
          <Camera x={110} y={88} />
          <Bottle x={110} y={190} bad />
          <T x={110} y={76} size={14} bold color={TPAL.blueprint}>
            cámara
          </T>
          <rect x={358} y={92} width={24} height={34} rx={3} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.8} />
          <rect x={366} y={126} width={8} height={beat >= 1 ? 20 : 8} fill={TPAL.accent} />
          <T x={370} y={76} size={14} bold color={TPAL.accent}>
            expulsor
          </T>
          {beat >= 1 && (
            <g opacity={0.55}>
              <Bottle x={370} y={190} bad />
            </g>
          )}
          <Flecha x1={136} y1={166} x2={beat >= 1 ? 344 : 190} y2={166} width={2.4} color={TPAL.ink} />
          <T x={240} y={154} size={14} bold>
            {beat >= 1 ? "2 s después" : "30 cm/s"}
          </T>
          <path d="M110,226 V248 M370,226 V248 M110,238 H370" stroke={TPAL.muted} strokeWidth={1.4} />
          <T x={240} y={258} size={14.5} bold color={TPAL.muted}>
            60 cm
          </T>
          {beat >= 1 && <Badge x={240} y={296} text="esperar 2 s y expulsar" tone="ok" />}
        </>
      )}
    </Lienzo>
  );
}

function BalanceScene({ beat }: { beat: number }) {
  const col = (x: number, title: string, c: string, items: string[]) => (
    <g>
      <rect x={x} y={34} width={214} height={232} rx={9} fill="#ffffff" stroke={c} strokeWidth={2} />
      <T x={x + 107} y={66} size={17} bold color={c}>
        {title}
      </T>
      {items.map((t, k) => (
        <g key={t}>
          <circle cx={x + 22} cy={104 + k * 42} r={5} fill={c} />
          <T x={x + 36} y={109 + k * 42} size={14.5} anchor="start">
            {t}
          </T>
        </g>
      ))}
    </g>
  );
  return (
    <Lienzo label="Ventajas y retos de la automatización">
      {() => (
        <>
          {col(18, "ventajas", TPAL.ok, ["precisión constante", "más producción", "tareas peligrosas, fuera", "ayuda a la autonomía"])}
          {beat >= 1 && col(248, "retos", TPAL.warn, ["cambian los empleos", "hace falta formación", "coste de instalación", "averías y seguridad"])}
        </>
      )}
    </Lienzo>
  );
}

function BottlingScene({ state, onChange }: { state: State; onChange: (l: Line) => void }) {
  const tested = state.checked;
  const out = runLine(state);
  const blurry = out === "borrosa";
  const wait = DELAYS[state.delay];
  const loop = wait + 1.4;
  const clock = useLiveClock(tested, 1);
  // Sin movimiento (o antes de probar) se enseña el instante en que actúa el expulsor.
  const t = !tested ? 0 : clock === 0 ? wait : Math.min(wait, clock % loop);
  const hit = tested && !blurry && t >= wait;
  const k = 2.2;
  const CAM = 36;
  const px = (cm: number) => CAM + cm * k;
  const moved = SPEEDS[state.speed] * t;
  const ejector = px(PLACES[state.place]);
  const set = (d: Partial<Line>) => onChange({ speed: state.speed, place: state.place, delay: state.delay, ...d });
  const bottles = Array.from({ length: 17 }, (_, i) => (i - 11) * GAP).map((start) => ({ start, x: px(start + moved) }));
  const miss = hitsBottle(state) ? "golpea una buena" : "no toca ninguna";
  const text = { borrosa: "la cámara no distingue", antes: miss, despues: miss, lenta: "acierta, pero va lenta", bien: "aparta la defectuosa" }[out];
  return (
    <Lienzo label={`Cinta a ${SPEEDS[state.speed]} cm/s con el expulsor a ${PLACES[state.place]} cm y espera de ${n(wait)} s`}>
      {() => (
        <>
          <Camera x={CAM} y={62} />
          <T x={CAM} y={52} size={12.5} bold color={TPAL.blueprint}>
            cámara
          </T>
          <Belt x1={8} x2={236} y={164} />
          {bottles.map((b) => {
            if (b.x < 14 || b.x > 230) return null;
            const struck = hit && Math.abs(b.x - ejector) < 2;
            return <Bottle key={b.start} x={b.x} y={struck ? 206 : 164} bad={b.start === 0} tilt={struck ? 78 : 0} />;
          })}
          {PLACES.map((p, i) => {
            const active = state.place === i;
            const x = px(p);
            return (
              <Press key={p} label={`expulsor a ${p} cm`} pressed={active} onPress={() => set({ place: i })}>
                <rect x={x - 17} y={64} width={34} height={36} rx={4} fill={active ? TPAL.accentSoft : "#ffffff"} stroke={active ? TPAL.accent : TPAL.steelDark} strokeWidth={active ? 2 : 1.3} strokeDasharray={active ? undefined : "4 4"} />
                <T x={x} y={87} size={13} bold color={active ? TPAL.accent : TPAL.muted}>
                  {String(p)}
                </T>
              </Press>
            );
          })}
          <rect x={q(ejector - 4)} y={100} width={8} height={hit ? 34 : 10} fill={TPAL.accent} />
          <T x={146} y={52} size={12.5} bold color={TPAL.accent}>
            expulsor; distancia en cm
          </T>
          <T x={122} y={246} size={12.5} color={TPAL.muted}>
            naranja, mal llena; una cada 20 cm
          </T>
          {tested && <Badge x={122} y={278} text={text} tone={out === "bien" ? "ok" : "warn"} />}

          <Caption x={256} y={26} text="Velocidad de la cinta" />
          {SPEEDS.map((v, i) => (
            <Chip key={v} x={256 + i * 70} y={32} w={66} text={`${v} cm/s`} label={`velocidad: ${v} cm/s`} active={state.speed === i} onPress={() => set({ speed: i })} />
          ))}
          <Caption x={256} y={86} text="Espera antes de expulsar" />
          {DELAYS.map((v, i) => (
            <Chip key={v} x={256 + i * 53} y={92} w={49} text={`${n(v)} s`} label={`espera: ${n(v)} s`} active={state.delay === i} onPress={() => set({ delay: i })} />
          ))}
          <Caption x={256} y={150} text="Prueba" />
          <SpecRow x={256} y={156} w={208} label={`cámara; ≥ ${n(LOOK)} s`} value={tested ? `${n(lookTime(state))} s` : "sin probar"} status={!tested ? "pending" : blurry ? "fail" : "ok"} />
          <SpecRow x={256} y={184} w={208} label="aparta la defectuosa" value={!tested || blurry ? "sin probar" : travel(state) === PLACES[state.place] ? "sí" : "no"} status={!tested || blurry ? "pending" : travel(state) === PLACES[state.place] ? "ok" : "fail"} />
          <SpecRow x={256} y={212} w={208} label={`botellas/min ≥ ${NEED_RATE}`} value={tested ? String(rate(state)) : "sin probar"} status={!tested ? "pending" : rate(state) >= NEED_RATE ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L35Automatizacion() {
  const [state, setState] = useNotebookState("tec3-35", INITIAL, validate);
  const result = state.checked ? checkBottles(state) : null;
  const pages: NotebookPage[] = [
    { title: "En casa: medir antes de regar", beats: 3, tutor: { say: ["Es la misma idea del lazo cerrado, aplicada al jardín."], doubts: [{ id: "otros", label: "¿Qué más se automatiza en casa?", message: "Persianas, luces con detector de presencia, alarmas y calefacción. A una persona con movilidad reducida le dan autonomía." }] } },
    { title: "En la fábrica: autómatas y robots", beats: 3, tutor: { say: ["Entrada, proceso y salida siguen ahí. Solo cambia el tamaño."], doubts: [{ id: "plc", label: "¿Qué es un PLC?", message: "Un autómata programable: un ordenador robusto, pensado para trabajar años entre polvo, calor y vibraciones." }] } },
    { title: "Actuar en el momento justo", beats: 2, tutor: { say: ["El sensor y el actuador casi nunca están en el mismo sitio."] } },
    { title: "Lo que se gana y lo que cambia", beats: 2, tutor: { say: ["Piensa en un trabajo que conozcas: ¿qué parte se podría automatizar y cuál no?"] } },
    { title: "Pon a punto la embotelladora", done: result?.ok === true, tutor: { say: ["Calcula cuánto avanza la botella durante la espera."], doubts: [{ id: "pista", label: "Dame una pista", message: "Distancia igual a velocidad por tiempo. Elige primero una velocidad que cumpla con la cámara y con la producción." }] } },
  ];
  return (
    <Notebook lessonId="tec3-35" title="Automatización en casa y en la industria" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; domótica"
              title="En casa: medir antes de regar"
              beat={beat}
              steps={[
                <p key="a">Un riego con reloj echa 10&nbsp;L cada día, también el miércoles, cuando llueve.</p>,
                <p key="b">Con un <strong>sensor de humedad</strong>, el sistema espera hasta que la tierra vuelve a estar seca.</p>,
                <div key="c">
                  <p>En esa semana se ahorra:</p>
                  <Formula tex={String.raw`70 - 40 = 30\ \text{L}`} />
                </div>,
              ]}
            >
              <IrrigationScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; industria"
              title="En la fábrica: autómatas y robots"
              beat={beat}
              steps={[
                <p key="a">En una línea de producción, el control suele hacerlo un <strong>autómata programable</strong>, o PLC. Lee los sensores y decide.</p>,
                <p key="b">Los <strong>robots industriales</strong> sueldan, pintan o mueven piezas y repiten el movimiento con mucha precisión.</p>,
                <p key="c">Un sistema <strong>SCADA</strong> reúne los datos en una pantalla para que una persona supervise la planta.</p>,
              ]}
            >
              <FactoryScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; sincronizar"
              title="Actuar en el momento justo"
              beat={beat}
              steps={[
                <p key="a">Una cámara detecta una botella mal llena, pero el expulsor está 60&nbsp;cm más adelante. La cinta avanza a 30&nbsp;cm/s.</p>,
                <div key="b">
                  <p>El autómata tiene que esperar lo que tarda en llegar:</p>
                  <Formula tex={String.raw`t = \dfrac{d}{v} = \dfrac{60}{30} = 2\ \text{s}`} />
                </div>,
              ]}
            >
              <TimingScene beat={beat} />
            </TheorySheet>
          );
        if (page === 3)
          return (
            <TheorySheet
              eyebrow="Explicar; valoración"
              title="Lo que se gana y lo que cambia"
              beat={beat}
              steps={[
                <p key="a">Automatizar mejora la <strong>precisión</strong> y la <strong>productividad</strong>, y aparta a las personas de tareas peligrosas o repetitivas.</p>,
                <p key="b">También transforma el <strong>empleo</strong>: desaparecen unos puestos y surgen otros, de programación y mantenimiento, que exigen formación.</p>,
              ]}
            >
              <BalanceScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="sincronizar una línea"
            title="Pon a punto la embotelladora"
            lead={<>El expulsor debe apartar solo la botella mal llena, con {NEED_RATE} botellas por minuto como mínimo.</>}
            hint={`Elige la velocidad, el sitio del expulsor y la espera. La cámara necesita ver cada botella ${n(LOOK)} s.`}
            action="Poner en marcha"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <BottlingScene state={state} onChange={(l) => setState({ ...l, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
