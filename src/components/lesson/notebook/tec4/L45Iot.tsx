"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Caja } from "./control";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 06 Automatización y robótica · 8. Comunicaciones, IoT y proyecto de sistema automatizado. */

/** Alcance en km y gasto de cada envío en mAh. */
export const RADIOS = [
  { name: "Bluetooth", km: 0.05, send: 0.005 },
  { name: "Wi-Fi", km: 0.1, send: 0.2 },
  { name: "LoRa", km: 8, send: 0.05 },
  { name: "móvil", km: 20, send: 0.6 },
] as const;
/** Minutos entre dos medidas enviadas. */
export const EVERY = [1, 5, 10, 60] as const;
export const DECIDERS = ["el servidor", "el nodo"] as const;
export const KEYS = ["la de fábrica", "propia y cifrada"] as const;
export const DISTANCE = 4;
export const MAX_WAIT = 10;
export const BATTERY = 6000;
export const SLEEP_DAY = 0.5;
export const MIN_DAYS = 365;
export type Node = { radio: number; every: number; decider: number; key: number };
export const perDay = (s: Node) => (1440 / EVERY[s.every]) * RADIOS[s.radio].send + SLEEP_DAY;
export const daysOf = (s: Node) => BATTERY / perDay(s);
const reaches = (s: Node) => RADIOS[s.radio].km >= DISTANCE;
const lasts = (s: Node) => daysOf(s) >= MIN_DAYS;

export function checkNode(s: Node) {
  const r = RADIOS[s.radio];
  if (!reaches(s)) return { ok: false, message: `El pueblo está a ${DISTANCE} km y ${r.name} alcanza unos ${n(r.km * 1000, 0)} m. El aviso no llega nunca.` };
  if (EVERY[s.every] > MAX_WAIT) return { ok: false, message: `Con un dato cada ${EVERY[s.every]} minutos, la crecida puede llegar antes que el aviso.` };
  if (!lasts(s)) return { ok: false, message: `La batería se agota en ${n(daysOf(s), 0)} días: cada día gasta ${n(perDay(s), 1)} mAh. Envía menos o con una radio que gaste menos.` };
  if (s.decider === 0) return { ok: false, message: "La tormenta corta la red, el servidor no contesta y la barrera se queda subida. Lo urgente se decide donde está el sensor." };
  if (s.key === 0) return { ok: false, message: "Alguien entra con la contraseña de fábrica, que está publicada, y sube la barrera durante la crecida." };
  return { ok: true, message: `Avisa cada ${EVERY[s.every]} minutos y la batería dura ${n(daysOf(s), 0)} días. Aunque caiga la red, la barrera baja.` };
}

type State = Node & { checked: boolean };
const INITIAL: State = { radio: 1, every: 3, decider: 0, key: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { radio: index(s.radio, 4, 1), every: index(s.every, 4, 3), decider: index(s.decider, 2, 0), key: index(s.key, 2, 0), checked: s.checked === true };
};

function Tower({ x, y, color = TPAL.blueprint }: { x: number; y: number; color?: string }) {
  return (
    <g pointerEvents="none">
      <path d={`M${x - 12},${y} L${x},${y - 46} L${x + 12},${y} M${x - 8},${y - 15} H${x + 8} M${x - 4},${y - 30} H${x + 4}`} fill="none" stroke={color} strokeWidth={2.2} strokeLinejoin="round" />
      <path d={`M${x - 10},${y - 40} a14,14 0 0 1 0,-16 M${x + 10},${y - 40} a14,14 0 0 0 0,-16`} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </g>
  );
}

function NodeScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un nodo lleva sensor, microcontrolador, radio y batería" : "Los datos viajan del nodo al servidor y se ven en un panel"}>
      {() => (
        <>
          <rect x={24} y={46} width={188} height={190} rx={12} fill={TPAL.panel} stroke={TPAL.steelStroke} strokeWidth={2.2} />
          <T x={118} y={34} size={18} bold color={TPAL.steelStroke}>
            nodo
          </T>
          <Caja x={118} y={78} w={150} h={34} size={16} text="sensor" color={TPAL.ok} fill={TPAL.okSoft} />
          <Caja x={118} y={120} w={150} h={34} size={16} text="microcontrolador" color={TPAL.accent} fill={TPAL.accentSoft} />
          <Caja x={118} y={162} w={150} h={34} size={16} text="radio" />
          <Caja x={118} y={204} w={150} h={34} size={16} text="batería" color={TPAL.copperDark} fill={TPAL.copperLight} />
          {beat >= 1 && (
            <g>
              <Flecha x1={220} y1={162} x2={306} y2={162} color={TPAL.blueprint} width={2.6} head={8} />
              <Caja x={372} y={162} w={124} h={42} size={17} text="servidor" />
              <Flecha x1={372} y1={138} x2={372} y2={112} color={TPAL.blueprint} width={2.6} head={8} />
              <rect x={318} y={46} width={108} height={62} rx={6} fill="#1e293b" />
              <path d="M330,94 L350,80 L368,86 L388,64 L414,70" fill="none" stroke="#86efac" strokeWidth={2.6} strokeLinejoin="round" />
              <T x={372} y={34} size={17} bold color={TPAL.muted}>
                panel
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function RangeScene({ beat }: { beat: number }) {
  const rows = [
    { name: "Bluetooth", w: 34, text: "decenas de metros", send: "gasta muy poco" },
    { name: "Wi-Fi", w: 60, text: "una casa", send: "gasta mucho" },
    { name: "LoRa", w: 210, text: "varios kilómetros", send: "gasta poco" },
    { name: "móvil", w: 270, text: "donde haya cobertura", send: "gasta mucho" },
  ];
  return (
    <Lienzo label={beat === 0 ? "Alcance de Bluetooth, wifi, LoRa y red móvil" : "Alcance y gasto de cada radio"}>
      {() => (
        <>
          {rows.map((r, k) => {
            const y = 34 + k * 66;
            const good = beat >= 1 && k === 2;
            return (
              <g key={r.name}>
                <T x={106} y={y + 20} size={18} bold anchor="end" color={good ? TPAL.ok : TPAL.blueprint}>
                  {r.name}
                </T>
                <rect x={120} y={y + 4} width={r.w} height={22} rx={4} fill={good ? TPAL.ok : TPAL.blueprint} fillOpacity={0.75} />
                <T x={122} y={y + 46} size={15} anchor="start" color={beat >= 1 ? (r.send.includes("mucho") ? TPAL.warn : TPAL.ok) : TPAL.muted}>
                  {beat >= 1 ? r.send : r.text}
                </T>
              </g>
            );
          })}
        </>
      )}
    </Lienzo>
  );
}

function EdgeScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Si se corta la red, la orden del servidor no llega" : "Si decide el propio nodo, actúa sin red"}>
      {() => (
        <>
          <Caja x={84} y={210} w={110} text="sensor" size={17} color={TPAL.ok} fill={TPAL.okSoft} />
          <Caja x={240} y={210} w={100} text="nodo" size={17} color={TPAL.accent} fill={TPAL.accentSoft} />
          <Caja x={400} y={210} w={116} text="barrera" size={17} color={TPAL.warn} fill={TPAL.warnSoft} />
          <Flecha x1={140} y1={210} x2={188} y2={210} width={2.4} head={7} />
          <Caja x={320} y={70} w={120} text="servidor" size={17} />
          <path d="M244,186 L284,94 M358,94 L396,186" stroke={beat === 0 ? TPAL.warn : TPAL.steelDark} strokeWidth={2.4} strokeDasharray="7 6" />
          <path d="M255,131 l18,18 M273,131 l-18,18" stroke={TPAL.warn} strokeWidth={4} strokeLinecap="round" />
          <T x={240} y={146} size={17} bold anchor="end" color={TPAL.warn}>
            red caída
          </T>
          {beat >= 1 && (
            <g>
              <Flecha x1={292} y1={210} x2={340} y2={210} color={TPAL.ok} width={3.4} head={8} />
              <T x={240} y={262} size={18} bold color={TPAL.ok}>
                decide aquí
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function RiverScene({ state, onChange }: { state: State; onChange: (s: Node) => void }) {
  const s: Node = { radio: state.radio, every: state.every, decider: state.decider, key: state.key };
  const tested = state.checked;
  const res = checkNode(s);
  const t = useLiveClock(tested, 1);
  const linked = reaches(s);
  const down = tested && res.ok;
  const reach = Math.min(1, RADIOS[s.radio].km / DISTANCE);
  const u = t > 0 ? (t % 1.6) / 1.6 : 0.5;
  return (
    <Lienzo label={`Nodo de aviso de crecidas con ${RADIOS[s.radio].name}, un dato cada ${EVERY[s.every]} minutos; decide ${DECIDERS[s.decider]}`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Vado inundable" />
          <Tower x={40} y={110} color={TPAL.accent} />
          <path d="M184,110 V84 H224 V110 M178,86 L204,64 L230,86" fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2.2} strokeLinejoin="round" />
          <T x={40} y={128} size={12.5} bold color={TPAL.accent}>
            nodo
          </T>
          <T x={204} y={128} size={12.5} bold color={TPAL.steelStroke}>
            pueblo
          </T>
          <path d="M60,60 H172" stroke={TPAL.steelDark} strokeWidth={1.6} strokeDasharray="4 5" />
          {tested && <path d={`M60,60 H${q(60 + 112 * reach)}`} stroke={linked ? TPAL.ok : TPAL.warn} strokeWidth={3.4} strokeLinecap="round" />}
          {tested && linked && <circle cx={q(60 + 112 * u)} cy={60} r={5} fill={TPAL.ok} />}
          <T x={116} y={48} size={13} bold color={TPAL.muted}>
            4 km
          </T>
          <path d="M14,196 H70 L92,226 H158 L180,196 H236" fill="none" stroke={TPAL.stoneStroke} strokeWidth={3} strokeLinejoin="round" />
          <path d={tested ? "M58,190 H192 L180,196 L158,226 H92 L70,196 Z" : "M84,214 H166 L158,226 H92 Z"} fill={TPAL.water} fillOpacity={0.4} />
          <rect x={22} y={170} width={7} height={26} fill={TPAL.ink} />
          <g transform={`rotate(${down ? 0 : -45} 26 172)`}>
            <rect x={26} y={169} width={48} height={6} fill="#ffffff" stroke="#dc2626" strokeWidth={2} />
            <path d="M38,172 H46 M56,172 H64" stroke="#dc2626" strokeWidth={5} />
          </g>
          <T x={92} y={164} size={12.5} bold anchor="start" color={TPAL.muted}>
            {tested ? "crecida" : "nivel normal"}
          </T>
          <T x={125} y={248} size={12} color={TPAL.muted}>
            {down ? "la barrera corta el paso" : tested ? "el vado sigue abierto" : "la barrera está subida"}
          </T>
          {tested && <Badge x={125} y={280} text={res.ok ? "vado seguro" : !linked ? "sin alcance" : EVERY[s.every] > MAX_WAIT ? "aviso tardío" : !lasts(s) ? "batería agotada" : s.decider === 0 ? "nadie da la orden" : "sistema pirateado"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={20} w={214} title="Radio" options={RADIOS.map((r) => r.name)} active={s.radio} name="radio" onPick={(radio) => onChange({ ...s, radio })} />
          <Fila y={68} title="Un dato cada" options={EVERY.map((v) => `${v} min`)} active={s.every} name="cada" onPick={(every) => onChange({ ...s, every })} />
          <Fila y={116} title="Quién baja la barrera" options={DECIDERS} active={s.decider} name="decide" onPick={(decider) => onChange({ ...s, decider })} />
          <Fila y={164} title="Contraseña" options={KEYS} active={s.key} name="contraseña" onPick={(key) => onChange({ ...s, key })} />
          <SpecRow x={256} y={204} w={208} label="alcance ≥ 4 km" value={tested ? `${n(RADIOS[s.radio].km)} km` : "sin probar"} status={mark(tested, linked)} />
          <SpecRow x={256} y={230} w={208} label="aviso en ≤ 10 min" value={`${EVERY[s.every]} min`} status={mark(tested, EVERY[s.every] <= MAX_WAIT)} />
          <SpecRow x={256} y={256} w={208} label="batería ≥ 365 días" value={tested ? `${n(daysOf(s), 0)} días` : "sin probar"} status={mark(tested, lasts(s))} />
          <SpecRow x={256} y={282} w={208} label="baja sin red y sin intrusos" value={!tested ? undefined : s.decider === 1 && s.key === 1 ? "sí" : "no"} status={mark(tested, s.decider === 1 && s.key === 1)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L45Iot() {
  const [state, setState] = useNotebookState("tec4-45", INITIAL, validate);
  const result = state.checked ? checkNode(state) : null;
  const pages: NotebookPage[] = [
    { title: "Un nodo en la red", beats: 2, tutor: { say: ["El nodo mide y envía; el servidor guarda y muestra."], doubts: [{ id: "protocolo", label: "¿Cómo se entienden?", message: "Con un protocolo común. En IoT se usa mucho MQTT, pensado para mensajes cortos." }] } },
    { title: "Alcance o consumo", beats: 2, tutor: { say: ["Piensa primero en la distancia y después en la batería."] } },
    { title: "Si se cae la red", beats: 2, tutor: { say: ["Pregúntate siempre qué hará el sistema cuando algo falle."], doubts: [{ id: "fases", label: "¿Qué pasos sigue el proyecto?", message: "Especificar, elegir las piezas, diseñar el control, simular, montar, probar y documentar. Las pruebas incluyen quitar la red y la batería." }] } },
    { title: "Avisa de una crecida", done: result?.ok === true, tutor: { say: ["Un sistema de seguridad se diseña para el peor día."], doubts: [{ id: "pista", label: "Dame una pista", message: "Para durar 365 días, el nodo puede gastar unos 16 mAh al día. Cuenta cuántos envíos hace." }] } },
  ];
  return (
    <Notebook lessonId="tec4-45" title="Un sistema conectado" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; internet de las cosas"
              title="Un nodo en la red"
              beat={beat}
              steps={[
                <p key="a">El <strong>internet de las cosas</strong> (IoT) conecta sensores y actuadores a la red. Cada aparato es un <strong>nodo</strong> con cuatro partes.</p>,
                <p key="b">Los datos llegan a un <strong>servidor</strong>, que los guarda y los muestra en un panel.</p>,
              ]}
            >
              <NodeScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; comunicaciones"
              title="Alcance o consumo"
              beat={beat}
              steps={[
                <p key="a">Cada radio llega a una distancia distinta. Una pulsera usa <strong>Bluetooth</strong>; un sensor en el campo necesita <strong>LoRa</strong> o red móvil.</p>,
                <div key="b">
                  <p>Con batería, importa lo que gasta cada envío. Un dato cada 10 minutos son 144 al día. Con LoRa, a 0,05&nbsp;mAh cada uno:</p>
                  <Formula tex={String.raw`144 \cdot 0{,}05 = 7{,}2\ \text{mAh}`} />
                  <p>LoRa llega lejos y gasta poco, pero solo sirve para mensajes cortos.</p>
                </div>,
              ]}
            >
              <RangeScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; proyecto seguro"
              title="Si se cae la red"
              beat={beat}
              steps={[
                <p key="a">Si la decisión se toma en el servidor y la red se cae, la barrera no recibe la orden.</p>,
                <div key="b">
                  <p>Lo urgente lo decide el propio nodo. La red sirve para avisar y guardar datos.</p>
                  <Note tone="red">Cambia la contraseña de fábrica, cifra los mensajes y actualiza los aparatos.</Note>
                </div>,
              ]}
            >
              <EdgeScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="un vado inundable"
            title="Avisa de una crecida"
            lead={<>Si el río crece, el sistema debe avisar en {MAX_WAIT}&nbsp;minutos y cortar el paso, aunque se caiga la red. La batería debe durar un año.</>}
            hint="Elige las cuatro opciones y simula la crecida. El pueblo está a 4 km y la batería es de 6000 mAh."
            action="Simular una crecida"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <RiverScene state={state} onChange={(v) => setState({ ...v, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
