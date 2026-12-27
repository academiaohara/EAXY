"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, Press, SpecRow, n } from "../tec3/piezas";
import { Caja, Grafica, clamp, heat, thin } from "./control";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 06 Automatización y robótica · 1. Arquitectura de un sistema de control. */

export const SENSORS = ["ninguno", "tubo", "depósito"] as const;
/** Caudal máximo de cada bomba, en L/min. */
export const PUMPS = [15, 25, 40, 90] as const;
/** Lo que el pozo repone, en L/min. */
export const WELL = 50;
export const TARGET = 600;
export const RANGE: readonly [number, number] = [400, 800];
export const FULL = 1000;
export type Tank = { sensor: number; sign: number; pump: number };
/** Consumo del pueblo en L/min: dos horas punta por la mañana y dos por la noche. */
export const demand = (minute: number) => {
  const h = minute / 60;
  return (h >= 7 && h < 9) || (h >= 19 && h < 21) ? 30 : 10;
};

/** Un día minuto a minuto; la bomba da todo su caudal con 100 L de error. */
export function runTank(s: Tank) {
  const levels: number[] = [TARGET];
  let flow = 0;
  for (let m = 0; m < 1440; m += 1) {
    const seen = s.sensor === 2 ? levels[m] : flow;
    const error = s.sign === 0 ? TARGET - seen : seen - TARGET;
    const order = s.sensor === 0 ? 0.5 : clamp(error / 100, 0, 1);
    flow = PUMPS[s.pump] * order;
    levels.push(clamp(levels[m] + flow - demand(m), 0, FULL));
  }
  return { levels, min: Math.min(...levels), max: Math.max(...levels) };
}
const fits = (s: Tank) => PUMPS[s.pump] <= WELL;

export function checkTank(s: Tank) {
  const { min, max } = runTank(s);
  if (!fits(s)) return { ok: false, message: `La bomba pide ${PUMPS[s.pump]} L/min y el pozo repone ${WELL}. Se queda sin agua y se quema.` };
  if (s.sensor === 0) return { ok: false, message: "Sin sensor, la bomba trabaja siempre igual, haya mucho consumo o poco. Es un lazo abierto y el nivel se escapa." };
  if (s.sensor === 1) return { ok: false, message: "El sensor del tubo mide lo que echa la bomba, no el agua que hay. Mide la magnitud que quieres controlar." };
  if (s.sign === 1) return { ok: false, message: "Con la resta al revés, cuanto más baja el nivel, menos trabaja la bomba. El depósito se vacía." };
  if (min < RANGE[0]) return { ok: false, message: `El lazo está bien, pero en la hora punta salen 30 L/min y la bomba da ${PUMPS[s.pump]} como mucho. El nivel baja a ${n(min, 0)} L.` };
  return { ok: true, message: `El nivel se mantiene entre ${n(min, 0)} y ${n(max, 0)} L todo el día. En las horas punta, el lazo mide la bajada y la bomba sube.` };
}

type State = Tank & { checked: boolean };
const INITIAL: State = { sensor: 0, sign: 1, pump: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { sensor: index(s.sensor, 3, 0), sign: index(s.sign, 2, 1), pump: index(s.pump, 4, 0), checked: s.checked === true };
};

const DAY = (s: number) => (s > 4 * 3600 ? 0 : 12);
const OPEN = thin(heat({ law: { kind: "fija", u: 0.4 }, power: 50, target: 22, start: 22, ambient: DAY, hours: 12 }).temps);
const CLOSED = thin(heat({ law: { kind: "p", kp: 1 }, power: 100, target: 22, start: 22, ambient: DAY, hours: 12 }).temps);

function LoopScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Lazo abierto: controlador, actuador y proceso" : "Lazo cerrado: el sensor devuelve la medida al comparador"}>
      {() => (
        <>
          <T x={30} y={92} size={17} bold anchor="start" color={TPAL.accent}>
            consigna
          </T>
          <Flecha x1={30} y1={130} x2={beat >= 1 ? 74 : 128} y2={130} width={2.2} head={6} />
          <Caja x={178} y={130} w={98} text="controlador" color={TPAL.accent} fill={TPAL.accentSoft} />
          <Flecha x1={228} y1={130} x2={258} y2={130} width={2.2} head={6} />
          <Caja x={300} y={130} w={82} text="actuador" color={TPAL.warn} fill={TPAL.warnSoft} />
          <Flecha x1={342} y1={130} x2={372} y2={130} width={2.2} head={6} />
          <Caja x={414} y={130} w={82} text="proceso" />
          {beat >= 1 && (
            <g>
              <circle cx={92} cy={130} r={16} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2.2} />
              <T x={92} y={136} size={18} bold>
                −
              </T>
              <Flecha x1={109} y1={130} x2={128} y2={130} width={2.2} head={6} />
              <path d="M414,154 V236 H300 M218,236 H92 V160" fill="none" stroke={TPAL.ok} strokeWidth={2.4} />
              <Flecha x1={92} y1={176} x2={92} y2={148} color={TPAL.ok} width={2.4} head={7} />
              <Caja x={259} y={236} w={82} text="sensor" color={TPAL.ok} fill={TPAL.okSoft} />
              <T x={106} y={226} size={16} bold anchor="start" color={TPAL.ok}>
                medida
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ErrorScene({ beat }: { beat: number }) {
  const y = (v: number) => q(270 - (v - 18) * 40);
  return (
    <Lienzo label={beat === 0 ? "La consigna es 22 grados y la medida, 19,5" : "El error es de 2,5 grados"}>
      {() => (
        <>
          <rect x={150} y={60} width={44} height={210} rx={10} fill={TPAL.panel} stroke={TPAL.steelStroke} strokeWidth={2} />
          <rect x={154} y={y(19.5)} width={36} height={q(266 - y(19.5))} rx={6} fill={TPAL.warn} fillOpacity={0.75} />
          <path d={`M136,${y(22)} H270`} stroke={TPAL.accent} strokeWidth={2.6} strokeDasharray="7 5" />
          <T x={126} y={y(22) + 6} size={18} bold anchor="end" color={TPAL.accent}>
            22 °C
          </T>
          <T x={126} y={y(19.5) + 6} size={18} bold anchor="end" color={TPAL.warn}>
            19,5 °C
          </T>
          {beat >= 1 && (
            <g>
              <path d={`M206,${y(22)} h12 V${y(19.5)} h-12`} fill="none" stroke={TPAL.ok} strokeWidth={2.4} />
              <T x={232} y={q((y(22) + y(19.5)) / 2 + 6)} size={20} bold anchor="start" color={TPAL.ok}>
                error; 2,5 °C
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function DisturbScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Con lazo abierto, la habitación se enfría cuando refresca fuera" : "Con lazo cerrado, la temperatura casi no cambia"}>
      {(id) => (
        <>
          <Grafica id={`${id}-d`} x={70} y={60} w={380} h={170} min={8} max={26} target={22} cols={6} series={[{ pts: OPEN, color: TPAL.warn }, ...(beat >= 1 ? [{ pts: CLOSED, color: TPAL.ok }] : [])]}>
            <path d="M196.7,60 V230" stroke={TPAL.muted} strokeWidth={1.6} strokeDasharray="4 4" />
          </Grafica>
          <T x={62} y={104} size={16} bold anchor="end" color={TPAL.accent}>
            22 °C
          </T>
          <T x={197} y={48} size={16} bold color={TPAL.muted}>
            refresca en la calle
          </T>
          <T x={150} y={262} size={17} bold color={TPAL.warn}>
            lazo abierto
          </T>
          {beat >= 1 && (
            <T x={350} y={262} size={17} bold color={TPAL.ok}>
              lazo cerrado
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function TankScene({ state, onChange }: { state: State; onChange: (s: Tank) => void }) {
  const s: Tank = { sensor: state.sensor, sign: state.sign, pump: state.pump };
  const tested = state.checked;
  const res = checkTank(s);
  const run = runTank(s);
  const level = tested ? run.levels[1440] : TARGET;
  const spots = [
    { x: 34, y: 62, name: "reloj, sin sensor" },
    { x: 112, y: 48, name: "tubo" },
    { x: 214, y: 126, name: "depósito" },
  ];
  return (
    <Lienzo label={`Depósito de un pueblo; medida: ${SENSORS[s.sensor]}; bomba de ${PUMPS[s.pump]} litros por minuto`}>
      {(id) => (
        <>
          <Caption x={12} y={20} text="Depósito de un pueblo" />
          <path d="M60,128 V48 H170 V62" fill="none" stroke={TPAL.water} strokeWidth={5} strokeLinejoin="round" />
          <rect x={150} y={62} width={84} height={90} rx={3} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2} />
          <rect x={152} y={q(150 - level * 0.084)} width={80} height={q(level * 0.084)} fill={TPAL.water} fillOpacity={0.35} />
          <circle cx={60} cy={134} r={16} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2.2} />
          <T x={60} y={139} size={13} bold color={TPAL.warn}>
            B
          </T>
          <T x={84} y={139} size={12} bold anchor="start" color={TPAL.warn}>
            bomba
          </T>
          {spots.map((p, k) => (
            <Press key={p.name} label={`medir en: ${p.name}`} onPress={() => onChange({ ...s, sensor: k })} pressed={s.sensor === k}>
              <circle cx={p.x} cy={p.y} r={13} fill={s.sensor === k ? TPAL.ok : "#ffffff"} stroke={TPAL.ok} strokeWidth={2} strokeDasharray={s.sensor === k ? undefined : "4 3"} />
              {k === 0 ? (
                <path d={`M${p.x},${p.y - 7} V${p.y} L${p.x + 5},${p.y + 3}`} fill="none" stroke={s.sensor === k ? "#ffffff" : TPAL.ok} strokeWidth={2} strokeLinecap="round" />
              ) : (
                <T x={p.x} y={p.y + 5} size={13} bold color={s.sensor === k ? "#ffffff" : TPAL.ok}>
                  S
                </T>
              )}
            </Press>
          ))}
          <Grafica id={`${id}-n`} x={42} y={176} w={194} h={86} min={0} max={1000} target={TARGET} band={RANGE} cols={6} series={tested ? [{ pts: thin(run.levels), color: res.ok ? TPAL.ok : TPAL.warn, width: 2.4 }] : []} />
          <T x={36} y={186} size={11.5} anchor="end" color={TPAL.muted}>
            1000
          </T>
          <T x={36} y={260} size={11.5} anchor="end" color={TPAL.muted}>
            0 L
          </T>
          <T x={139} y={277} size={12} color={TPAL.muted}>
            nivel durante 24 horas
          </T>
          {tested && <Badge x={139} y={299} text={res.ok ? "nivel controlado" : !fits(s) ? "bomba quemada" : run.min < RANGE[0] ? "falta agua" : "se desborda"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={20} title="El comparador resta" options={["consigna − medida", "medida − consigna"]} active={s.sign} name="error" onPick={(sign) => onChange({ ...s, sign })} />
          <Fila y={74} title="Bomba; litros por minuto" options={PUMPS.map(String)} active={s.pump} name="bomba" onPick={(pump) => onChange({ ...s, pump })} />
          <SpecRow x={256} y={140} w={208} label={`pozo; ${WELL} L/min`} value={`${PUMPS[s.pump]} L/min`} status={mark(tested, fits(s))} />
          <SpecRow x={256} y={168} w={208} label="mínimo; 400 L" value={tested ? `${n(run.min, 0)} L` : "sin probar"} status={mark(tested, run.min >= RANGE[0])} />
          <SpecRow x={256} y={196} w={208} label="máximo; 800 L" value={tested ? `${n(run.max, 0)} L` : "sin probar"} status={mark(tested, run.max <= RANGE[1])} />
          <T x={258} y={246} size={13} anchor="start" color={TPAL.muted}>
            consumo normal; 10 L/min
          </T>
          <T x={258} y={264} size={13} anchor="start" color={TPAL.muted}>
            hora punta; 30 L/min
          </T>
        </>
      )}
    </Lienzo>
  );
}

export default function L38Lazo() {
  const [state, setState] = useNotebookState("tec4-38", INITIAL, validate);
  const result = state.checked ? checkTank(state) : null;
  const pages: NotebookPage[] = [
    { title: "De lazo abierto a lazo cerrado", beats: 2, tutor: { say: ["Para saber si un lazo es cerrado, busca el sensor que mide el resultado."], doubts: [{ id: "tostadora", label: "¿Una tostadora es lazo cerrado?", message: "No. Cuenta el tiempo, pero no mide cómo está el pan." }] } },
    { title: "El error decide la orden", beats: 2, tutor: { say: ["Si el error es negativo, la medida ha superado la consigna."] } },
    { title: "Qué pasa si algo cambia", beats: 2, tutor: { say: ["El lazo cerrado no evita la perturbación: la mide y la compensa."], doubts: [{ id: "inconveniente", label: "¿Por qué no se usa siempre?", message: "Necesita un sensor y un ajuste. Si no hay perturbaciones importantes, el lazo abierto es más sencillo y barato." }] } },
    { title: "Controla el nivel de un depósito", done: result?.ok === true, tutor: { say: ["Primero cierra el lazo; después comprueba si el actuador tiene fuerza suficiente."], doubts: [{ id: "pista", label: "Dame una pista", message: "Si falta agua, el error tiene que salir positivo para que la bomba trabaje. Y en la hora punta la bomba debe dar más de lo que sale." }] } },
  ];
  return (
    <Notebook lessonId="tec4-38" title="El lazo de control" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; arquitectura"
              title="De lazo abierto a lazo cerrado"
              beat={beat}
              steps={[
                <p key="a">En un <strong>lazo abierto</strong>, el controlador da la orden sin mirar el resultado. Una tostadora con temporizador funciona así.</p>,
                <div key="b">
                  <p>En un <strong>lazo cerrado</strong>, un sensor mide la salida. El <strong>comparador</strong> la resta de la <strong>consigna</strong>, que es el valor deseado.</p>
                  <Note tone="blue">Un termostato y el control de crucero de un coche son lazos cerrados.</Note>
                </div>,
              ]}
            >
              <LoopScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; comparador"
              title="El error decide la orden"
              beat={beat}
              steps={[
                <p key="a">La consigna de una habitación es 22&nbsp;°C y el sensor mide 19,5&nbsp;°C.</p>,
                <div key="b">
                  <p>El <strong>error</strong> es la diferencia:</p>
                  <Formula tex={String.raw`e = 22 - 19{,}5 = 2{,}5\ ^{\circ}\text{C}`} />
                  <p>Es positivo: falta calor. El controlador ordena calentar y el actuador, un radiador, lo hace.</p>
                </div>,
              ]}
            >
              <ErrorScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; perturbaciones"
              title="Qué pasa si algo cambia"
              beat={beat}
              steps={[
                <p key="a">Una <strong>perturbación</strong> es un cambio externo. Si refresca en la calle y el radiador sigue igual, la habitación se enfría.</p>,
                <p key="b">Con lazo cerrado, el sensor nota la bajada y el radiador da más calor. La temperatura casi no se mueve.</p>,
              ]}
            >
              <DisturbScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="un lazo de nivel"
            title="Controla el nivel de un depósito"
            lead={<>El depósito de un pueblo debe tener siempre entre {RANGE[0]} y {RANGE[1]}&nbsp;L. La consigna es {TARGET}&nbsp;L.</>}
            hint="Pulsa un círculo verde para elegir dónde se mide. El reloj hace funcionar la bomba siempre a la mitad."
            action="Poner en marcha 24 horas"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <TankScene state={state} onChange={(v) => setState({ ...v, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
