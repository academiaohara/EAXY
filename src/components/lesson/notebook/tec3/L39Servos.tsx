"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Motor } from "../tec1/circuitos";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Block } from "./control";
import { Flecha } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, SpecRow, n } from "./piezas";
import { CodeSlot, ControlBoard, useTrialTime } from "./robotica";

/** Tecnología 3.º ESO · 06 Programación y robótica · 4. Motores y servos con PWM. */

export const ORDERS = [
  { name: "vacío" },
  { name: "1 ms", ms: 1 },
  { name: "1,25 ms", ms: 1.25 },
  { name: "1,5 ms", ms: 1.5 },
  { name: "1,75 ms", ms: 1.75 },
  { name: "2 ms", ms: 2 },
  { name: "cerrar" },
  { name: "abrir" },
] as readonly { name: string; ms?: number }[];
/** Ángulo del servo: 1 ms son 0° y 2 ms, 180°. */
export const angleOf = (ms: number) => (ms - 1) * 180;
export const PIECE = 45;
export const BOXES = [135, 180] as const;

export type Frame = { angle: number; closed: boolean; holding: boolean; piece: number };
export function runArm(prog: readonly number[]) {
  const frames: Frame[] = [{ angle: 0, closed: false, holding: false, piece: PIECE }];
  let missed: number | null = null;
  for (const o of prog) {
    const f = { ...frames[frames.length - 1] };
    const ms = ORDERS[o].ms;
    if (ms !== undefined) {
      f.angle = angleOf(ms);
      if (f.holding) f.piece = f.angle;
    } else if (o === 6) {
      if (!f.closed && f.angle === f.piece) f.holding = true;
      else if (!f.holding && missed === null) missed = f.angle;
      f.closed = true;
    } else if (o === 7) {
      f.closed = false;
      f.holding = false;
    } else continue;
    frames.push(f);
  }
  return { frames, end: frames[frames.length - 1], missed };
}

export function checkArm(prog: readonly number[]) {
  const { end, missed } = runArm(prog);
  if (end.holding) return { ok: false, message: `El brazo lleva la pieza a ${n(end.angle)}°, pero no abre la pinza para soltarla.` };
  if (end.piece === PIECE) return { ok: false, message: missed !== null ? `La pinza se cierra a ${n(missed)}°, y la pieza está a ${PIECE}°. Agarra el aire.` : "La pieza sigue en su sitio: la pinza no la ha agarrado." };
  if (!BOXES.some((b) => b === end.piece)) return { ok: false, message: `La pieza cae a ${n(end.piece)}°, y las cajas están a ${BOXES.join("° y ")}°.` };
  return { ok: true, message: `Agarra la pieza a ${PIECE}° y la deja en la caja de ${n(end.piece)}°. Cada pulso lleva el servo a un ángulo concreto.` };
}

type State = { prog: number[]; sel: number; checked: boolean };
const INITIAL: State = { prog: [0, 0, 0, 0], sel: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const p = Array.isArray(s.prog) ? s.prog : [];
  return { prog: [0, 1, 2, 3].map((k) => index(p[k], ORDERS.length, 0)), sel: index(s.sel, 4, 0), checked: s.checked === true };
};

const at = (cx: number, cy: number, r: number, deg: number) => [q(cx + r * Math.cos((deg * Math.PI) / 180)), q(cy - r * Math.sin((deg * Math.PI) / 180))] as const;

function PwmNumberScene({ beat }: { beat: number }) {
  const v = [0, 128, 204][beat] ?? 204;
  const duty = v / 255;
  const t = useLiveClock(duty > 0, 1);
  const P = 80;
  let d = "M60,150";
  for (let k = 0; k < 4; k += 1) {
    const x = 60 + k * P;
    d += duty > 0 ? ` V60 H${q(x + P * duty)} V150 H${x + P}` : ` H${x + P}`;
  }
  return (
    <Lienzo label={`Salida PWM con el número ${v}: encendida el ${Math.round(duty * 100)} por ciento del tiempo`}>
      {() => (
        <>
          <path d={d} fill="none" stroke={TPAL.blueprint} strokeWidth={2.6} strokeLinejoin="round" />
          <T x={50} y={65} size={13.5} anchor="end" color={TPAL.muted}>
            5 V
          </T>
          <T x={50} y={155} size={13.5} anchor="end" color={TPAL.muted}>
            0 V
          </T>
          <Block x={90} y={228} w={110} h={58} title={String(v)} sub="número" color={TPAL.accent} />
          <Flecha x1={150} y1={228} x2={186} y2={228} width={2.4} />
          <Block x={246} y={228} w={114} h={58} title={`${duty === 0 ? "0" : beat === 1 ? "≈ 50" : "80"} %`} sub="encendida" color={TPAL.blueprint} />
          <Flecha x1={308} y1={228} x2={344} y2={228} width={2.4} />
          <g transform="translate(386 228) scale(1.7)">
            <Motor x={0} y={0} on={duty > 0} angle={t * 12 * duty} />
          </g>
          <T x={386} y={282} size={14.5} bold>
            {duty === 0 ? "parado" : beat === 1 ? "media velocidad" : "deprisa"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function DriverScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="El pin de la placa da 20 miliamperios; un driver toma de la pila los 300 que necesita el motor">
      {() => (
        <>
          <ControlBoard x={74} y={130} w={104} h={130} title="placa" sub="20 mA" />
          {beat === 0 && (
            <g>
              <Flecha x1={130} y1={130} x2={348} y2={130} width={2} color={TPAL.warn} />
              <path d="M228,118 l24,24 M252,118 l-24,24" stroke={TPAL.warn} strokeWidth={3.4} strokeLinecap="round" />
              <Badge x={240} y={238} text="el pin no puede mover el motor" tone="warn" />
            </g>
          )}
          {beat >= 1 && (
            <g>
              <Flecha x1={130} y1={130} x2={184} y2={130} width={2} color={TPAL.accent} />
              <T x={157} y={118} size={13.5} bold color={TPAL.accent}>
                orden
              </T>
              <Block x={240} y={130} w={108} h={62} title="driver" sub="transistores" color={TPAL.accent} />
              <Flecha x1={296} y1={130} x2={348} y2={130} width={5} color={TPAL.ok} head={8} />
              <Block x={240} y={244} w={108} h={48} title="pila" color={TPAL.warn} />
              <Flecha x1={240} y1={218} x2={240} y2={164} width={5} color={TPAL.ok} head={8} />
              <T x={254} y={196} size={13.5} bold anchor="start" color={TPAL.ok}>
                energía
              </T>
            </g>
          )}
          <g transform="translate(392 130) scale(2)">
            <Motor x={0} y={0} on={beat >= 1} />
          </g>
          <T x={392} y={184} size={14.5} bold>
            300 mA
          </T>
        </>
      )}
    </Lienzo>
  );
}

function ServoScene({ beat }: { beat: number }) {
  const deg = [0, 180, 90][beat] ?? 90;
  const ms = 1 + deg / 180;
  const [hx, hy] = at(340, 190, 96, deg);
  return (
    <Lienzo label={`Pulso de ${n(ms)} milisegundos y servo a ${deg} grados`}>
      {() => (
        <>
          <T x={60 + ms * 23} y={78} size={14.5} bold color={TPAL.blueprint}>
            pulso
          </T>
          <path d={`M30,190 H60 V110 H${q(60 + ms * 46)} V190 H186`} fill="none" stroke={TPAL.blueprint} strokeWidth={2.8} strokeLinejoin="round" />
          <T x={60 + ms * 23} y={101} size={15} bold color={TPAL.blueprint}>
            {`${n(ms)} ms`}
          </T>
          <path d="M244,190 A96,96 0 0 1 436,190" fill="none" stroke={TPAL.steelDark} strokeWidth={1.6} strokeDasharray="5 5" />
          <rect x={304} y={176} width={72} height={52} rx={6} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2} />
          <line x1={340} y1={190} x2={hx} y2={hy} stroke={TPAL.accent} strokeWidth={9} strokeLinecap="round" />
          <circle cx={340} cy={190} r={8} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2} />
          <T x={452} y={214} size={14.5} bold color={beat === 0 ? TPAL.accent : TPAL.muted}>
            0°
          </T>
          {beat >= 1 && (
            <T x={238} y={214} size={14.5} bold color={beat === 1 ? TPAL.accent : TPAL.muted}>
              180°
            </T>
          )}
          {beat >= 2 && (
            <T x={340} y={78} size={14.5} bold color={TPAL.accent}>
              90°
            </T>
          )}
          <T x={340} y={250} size={14.5} bold color={TPAL.blueprint}>
            servo
          </T>
        </>
      )}
    </Lienzo>
  );
}

function ArmScene({ state, onChange }: { state: State; onChange: (prog: number[], sel: number) => void }) {
  const tested = state.checked;
  const run = runArm(state.prog);
  const res = checkArm(state.prog);
  const time = useTrialTime(tested);
  const f = !tested ? run.frames[0] : time === Infinity ? run.end : run.frames[Math.min(run.frames.length - 1, Math.floor(time))];
  const CX = 122;
  const CY = 170;
  const R = 92;
  const [hx, hy] = at(CX, CY, R - 18, f.angle);
  const [px, py] = at(CX, CY, R, f.piece);
  const boxed = BOXES.some((b) => b === run.end.piece) && !run.end.holding;
  const gap = f.closed ? 5 : 10;
  return (
    <Lienzo label={`Programa del brazo: ${state.prog.map((o) => ORDERS[o].name).join(", ")}`}>
      {() => (
        <>
          <path d={`M${CX - R},${CY} A${R},${R} 0 0 1 ${CX + R},${CY}`} fill="none" stroke={TPAL.steelDark} strokeWidth={1.4} strokeDasharray="4 5" />
          {[0, 45, 90, 135, 180].map((d) => {
            const [x, y] = at(CX, CY, d === 135 ? R + 32 : R + 23, d);
            return (
              <T key={d} x={d === 180 ? x + 9 : x} y={d === 0 || d === 180 ? CY + 30 : y + 4} size={12.5} color={TPAL.muted}>
                {`${d}°`}
              </T>
            );
          })}
          {BOXES.map((b) => {
            const [x, y] = at(CX, CY, R, b);
            return <path key={b} d={`M${x - 13},${y - 9} V${y + 13} H${x + 13} V${y - 9}`} fill={TPAL.woodLight} fillOpacity={0.6} stroke={TPAL.woodStroke} strokeWidth={2.2} strokeLinejoin="round" />;
          })}
          <rect x={px - 7} y={py - 7} width={14} height={14} rx={2} fill="#f97316" stroke={TPAL.ink} strokeWidth={1.4} />
          <rect x={CX - 24} y={CY - 8} width={48} height={34} rx={5} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.8} />
          <line x1={CX} y1={CY} x2={hx} y2={hy} stroke={TPAL.accent} strokeWidth={7} strokeLinecap="round" />
          <circle cx={CX} cy={CY} r={6} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.8} />
          <g transform={`translate(${hx} ${hy}) rotate(${-f.angle})`}>
            <path d={`M0,0 L6,${-gap - 3} L26,${-gap} M0,0 L6,${gap + 3} L26,${gap}`} fill="none" stroke={TPAL.ink} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {state.prog.map((o, k) => (
            <g key={k}>
              <CodeSlot x={8 + k * 58} y={216} w={54} h={28} text={ORDERS[o].name} empty={o === 0} active={state.sel === k} label={`paso ${k + 1}: ${ORDERS[o].name}`} onPress={() => onChange(state.prog, k)} />
              <T x={35 + k * 58} y={260} size={12.5} color={TPAL.muted}>
                {String(k + 1)}
              </T>
            </g>
          ))}
          {tested && <Badge x={122} y={290} text={res.ok ? "pieza en la caja" : run.end.holding ? "no suelta la pieza" : run.end.piece === PIECE ? "no ha agarrado nada" : "cae fuera de la caja"} tone={res.ok ? "ok" : "warn"} />}

          <Caption x={256} y={20} text={`Orden para el paso ${state.sel + 1}`} />
          {ORDERS.map((o, k) => (
            <Chip key={o.name} x={256 + (k % 2) * 105} y={26 + Math.floor(k / 2) * 29} w={101} text={k > 0 && k < 6 ? `pulso; ${o.name}` : k > 5 ? `${o.name} la pinza` : o.name} label={k > 0 && k < 6 ? `poner pulso de ${o.name}` : k > 5 ? `poner ${o.name} la pinza` : "poner vacío"} active={state.prog[state.sel] === k} onPress={() => onChange(state.prog.map((v, i) => (i === state.sel ? k : v)), state.sel)} />
          ))}
          <Caption x={256} y={168} text="Prueba" />
          <SpecRow x={256} y={174} w={208} label="agarra la pieza" value={tested ? (run.end.piece !== PIECE || run.end.holding ? "sí" : "no") : "sin probar"} status={!tested ? "pending" : run.end.piece !== PIECE || run.end.holding ? "ok" : "fail"} />
          <SpecRow x={256} y={202} w={208} label="la deja en una caja" value={tested ? (boxed ? "sí" : "no") : "sin probar"} status={!tested ? "pending" : boxed ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L39Servos() {
  const [state, setState] = useNotebookState("tec3-39", INITIAL, validate);
  const result = state.checked ? checkArm(state.prog) : null;
  const pages: NotebookPage[] = [
    { title: "Un número de 0 a 255", beats: 3, tutor: { say: ["Es el PWM que ya conoces, ahora escrito como lo pide la placa."], doubts: [{ id: "255", label: "¿Por qué 255?", message: "La salida PWM usa 8 bits, que dan 256 valores: de 0 a 255." }] } },
    { title: "El pin ordena, el driver empuja", beats: 2, tutor: { say: ["Un motor conectado directamente al pin puede estropear la placa."] } },
    { title: "El servo va a un ángulo", beats: 3, tutor: { say: ["Un motor corriente gira sin parar. Un servo va a una posición y se queda en ella."], doubts: [{ id: "pasos", label: "¿Y los motores paso a paso?", message: "Avanzan un ángulo fijo con cada impulso. Se usan donde hace falta contar pasos exactos, como en una impresora 3D." }] } },
    { title: "Mueve la pieza a una caja", done: result?.ok === true, tutor: { say: ["Piensa primero en ángulos y pásalos después a milisegundos."], doubts: [{ id: "pista", label: "Dame una pista", message: "De 1 a 2 ms hay 180°, así que cada 0,25 ms son 45°. El orden es ir, cerrar, ir y abrir." }] } },
  ];
  return (
    <Notebook lessonId="tec3-39" title="Motores y servos" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; velocidad"
              title="Un número de 0 a 255"
              beat={beat}
              steps={[
                <p key="a">La velocidad de un motor se regula con <strong>PWM</strong>. El programa escribe un número: con 0, la salida está siempre apagada.</p>,
                <p key="b">Con 255 está siempre encendida, y con 128, la mitad del tiempo.</p>,
                <div key="c">
                  <p>Con 204, la tensión media es:</p>
                  <Formula tex={String.raw`\dfrac{204}{255}\cdot 5 = 0{,}8\cdot 5 = 4\ \text{V}`} />
                </div>,
              ]}
            >
              <PwmNumberScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; potencia"
              title="El pin ordena, el driver empuja"
              beat={beat}
              steps={[
                <p key="a">Un pin da unos 20&nbsp;mA y un motor pequeño puede necesitar 300&nbsp;mA. No se pueden conectar directamente.</p>,
                <p key="b">Entre los dos se pone un <strong>driver</strong>, hecho con transistores. Recibe la orden del pin y deja pasar la corriente de la pila.</p>,
              ]}
            >
              <DriverScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; posición"
              title="El servo va a un ángulo"
              beat={beat}
              steps={[
                <p key="a">Un <strong>servo</strong> se coloca según lo que dura el pulso que recibe. Con 1&nbsp;ms va a 0°.</p>,
                <p key="b">Con 2&nbsp;ms va a 180°.</p>,
                <div key="c">
                  <p>Los demás ángulos se reparten en proporción. Con 1,5&nbsp;ms:</p>
                  <Formula tex={String.raw`(1{,}5 - 1)\cdot 180 = 90^\circ`} />
                  <Note tone="blue">Sirve para brazos de robot, barreras y timones.</Note>
                </div>,
              ]}
            >
              <ServoScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="programar un brazo"
            title="Mueve la pieza a una caja"
            lead={<>El brazo debe agarrar la pieza naranja, que está a {PIECE}°, y dejarla en una de las dos cajas.</>}
            hint="Pulsa un paso del programa y elige su orden. El brazo empieza a 0° con la pinza abierta."
            action="Mover el brazo"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <ArmScene state={state} onChange={(prog, sel) => setState((s) => ({ prog, sel, checked: s.checked && prog === s.prog }))} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
