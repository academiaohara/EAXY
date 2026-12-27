"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Gear } from "../tec1/mecanismos";
import { ChallengeSheet, Lienzo, T, TheorySheet, Turn, index } from "../tec3/hoja";
import { beltPath } from "../tec3/mecanica";
import { SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "./fila";
import { mesh } from "./mecanismos";

/** Tecnología 4.º ESO · 03 Sistemas mecánicos · 1. Relación de transmisión y velocidad angular. */

export const DRIVE = [10, 12, 16, 20] as const;
export const IDLE = [10, 20, 25] as const;
export const DRIVEN = [40, 48, 60, 64] as const;
/** Módulo de 2 mm: el radio de cada rueda en mm coincide con sus dientes. */
export const GAP = 100;
export const RPM = 120;
export const GOAL: readonly [number, number] = [3, 3.5];
export type Train = { drive: number; idle: number; count: number; driven: number };
export const spanOf = (t: Train) => DRIVE[t.drive] + 2 * IDLE[t.idle] * (t.count + 1) + DRIVEN[t.driven];
export const ratioOf = (t: Train) => DRIVEN[t.driven] / DRIVE[t.drive];
/** Velocidad angular de salida en rad/s. */
export const omegaOf = (t: Train) => ((2 * Math.PI * RPM) / 60) / ratioOf(t);
const inRange = (w: number) => w >= GOAL[0] && w <= GOAL[1];

export function checkTrain(t: Train) {
  const miss = GAP - spanOf(t);
  if (miss > 0) return { ok: false, message: `Quedan ${miss} mm de hueco entre las ruedas. Los dientes no se tocan y el plato no gira.` };
  if (miss < 0) return { ok: false, message: `Las ruedas necesitan ${spanOf(t)} mm y entre los ejes hay ${GAP}. Se pisan y no se pueden montar.` };
  const w = omegaOf(t);
  if (!inRange(w)) return { ok: false, message: `Engrana, pero el plato gira a ${n(w, 1)} rad/s. Con una relación de ${n(ratioOf(t))} va demasiado ${w > GOAL[1] ? "rápido" : "lento"}.` };
  if (t.count === 1) return { ok: false, message: "La velocidad es buena, pero el plato gira al revés. Cada rueda loca cambia el sentido una vez." };
  return { ok: true, message: `El plato gira a ${n(w, 1)} rad/s y en el mismo sentido que el motor. La rueda loca llena el hueco sin cambiar la relación, ${n(ratioOf(t))}.` };
}

type State = Train & { checked: boolean };
const INITIAL: State = { drive: 3, idle: 0, count: 0, driven: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { drive: index(s.drive, 4, 3), idle: index(s.idle, 3, 0), count: index(s.count, 2, 0), driven: index(s.driven, 4, 0), checked: s.checked === true };
};

function OmegaScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una vuelta completa son 2 pi radianes" : "120 vueltas por minuto son 2 vueltas por segundo, unos 12,6 radianes por segundo"}>
      {() => (
        <>
          <circle cx={240} cy={140} r={78} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={3} />
          <path d="M240,140 H318" stroke={TPAL.ink} strokeWidth={3} />
          <circle cx={318} cy={140} r={7} fill={TPAL.warn} />
          <circle cx={240} cy={140} r={5} fill={TPAL.ink} />
          <Turn cx={240} cy={140} r={98} from={12} to={345} color={TPAL.accent} width={3} />
          <T x={240} y={272} size={19} bold color={TPAL.accent}>
            {beat === 0 ? "1 vuelta; 2π rad" : "2 vueltas cada segundo"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function RatioScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una rueda de 12 dientes mueve otra de 36" : "La pequeña gira a 1500 vueltas por minuto y la grande a 500, en sentido contrario"}>
      {() => (
        <>
          <Gear cx={130} cy={150} z={12} m={5} color={TPAL.blueprint} />
          <Gear cx={250} cy={150} z={36} m={5} phase={mesh(12, 0, 36)} color={TPAL.accent} />
          <T x={130} y={218} size={17} bold color={TPAL.blueprint}>
            12 dientes
          </T>
          <T x={250} y={272} size={17} bold color={TPAL.accent}>
            36 dientes
          </T>
          {beat >= 1 && (
            <g>
              <Turn cx={130} cy={150} r={46} from={-150} to={-40} color={TPAL.blueprint} width={2.8} />
              <Turn cx={250} cy={150} r={106} from={-50} to={-100} color={TPAL.accent} width={2.8} />
              <T x={124} y={88} size={17} bold color={TPAL.blueprint}>
                1500 rpm
              </T>
              <T x={368} y={74} size={17} bold color={TPAL.accent} anchor="start">
                500 rpm
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function IdlerScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una rueda loca entre dos ruedas hace que giren en el mismo sentido" : "Con una correa, las dos poleas giran en el mismo sentido"}>
      {() =>
        beat === 0 ? (
          <>
            <Gear cx={90} cy={150} z={12} m={5} color={TPAL.blueprint} />
            <Gear cx={165} cy={150} z={18} m={5} phase={mesh(12, 0, 18)} color={TPAL.steelStroke} />
            <Gear cx={300} cy={150} z={36} m={5} phase={mesh(18, mesh(12, 0, 18), 36)} color={TPAL.accent} />
            <Turn cx={90} cy={150} r={46} from={-150} to={-40} color={TPAL.blueprint} width={2.8} />
            <Turn cx={300} cy={150} r={106} from={-115} to={-60} color={TPAL.accent} width={2.8} />
            <T x={165} y={230} size={17} bold color={TPAL.steelStroke}>
              rueda loca
            </T>
          </>
        ) : (
          <>
            <path d={beltPath({ x: 120, y: 150, r: 30 }, { x: 320, y: 150, r: 80 })} fill="none" stroke={TPAL.ink} strokeWidth={5} />
            <circle cx={120} cy={150} r={27} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.6} />
            <circle cx={320} cy={150} r={77} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.6} />
            <Turn cx={120} cy={150} r={16} from={-160} to={60} color={TPAL.blueprint} width={2.8} />
            <Turn cx={320} cy={150} r={48} from={-150} to={-30} color={TPAL.accent} width={2.8} />
            <T x={240} y={272} size={18} bold>
              correa; mismo sentido
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function TrainScene({ state, onChange }: { state: State; onChange: (t: Train) => void }) {
  const tested = state.checked;
  const t: Train = { drive: state.drive, idle: state.idle, count: state.count, driven: state.driven };
  const res = checkTrain(t);
  const miss = GAP - spanOf(t);
  const fits = miss === 0;
  const clock = useLiveClock(tested && fits, 1);
  const k = 1.24;
  const [z1, zl, z3] = [DRIVE[t.drive], IDLE[t.idle], DRIVEN[t.driven]];
  const x0 = 34;
  const y = 112;
  const X = x0 + GAP * k;
  const spin = clock * 1.6;
  const idlers = Array.from({ length: t.count + 1 }, (_, i) => z1 + zl * (2 * i + 1));
  const phases = idlers.reduce<number[]>((acc, _, i) => [...acc, mesh(i === 0 ? z1 : zl, acc[i], zl)], [spin]);
  const last = mesh(zl, phases[phases.length - 1], z3);
  const edge = x0 + (z1 + 2 * zl * (t.count + 1)) * k;
  const w = omegaOf(t);
  return (
    <Lienzo label={`Motriz de ${z1} dientes, ${t.count + 1} ruedas locas de ${zl} y plato de ${z3}`}>
      {() => (
        <>
          <Gear cx={X} cy={y} z={z3} m={2 * k} phase={last} color={TPAL.accent} />
          {idlers.map((d, i) => (
            <Gear key={i} cx={x0 + d * k} cy={y} z={zl} m={2 * k} phase={phases[i + 1]} color={TPAL.steelStroke} />
          ))}
          <Gear cx={x0} cy={y} z={z1} m={2 * k} phase={spin} color={TPAL.blueprint} />
          {!fits && <path d={`M${q(edge)},${y - 26} V${y + 26} M${q(X - z3 * k)},${y - 26} V${y + 26}`} stroke={TPAL.warn} strokeWidth={2} strokeDasharray="4 3" />}
          <path d={`M${x0},204 H${X} M${x0},198 v12 M${X},198 v12`} stroke={TPAL.muted} strokeWidth={1.6} />
          <T x={(x0 + X) / 2} y={222} size={12.5} bold color={TPAL.muted}>
            {`entre ejes; ${GAP} mm`}
          </T>
          {tested && fits && <Turn cx={x0} cy={y} r={z1 * k + 11} from={-150} to={-40} color={TPAL.blueprint} />}
          {tested && fits && <Turn cx={X} cy={y} r={14} from={t.count ? 200 : -20} to={t.count ? -20 : 200} color={t.count ? TPAL.warn : TPAL.ok} />}
          {tested && <Badge x={122} y={262} text={res.ok ? "el plato gira bien" : miss > 0 ? "no se tocan" : miss < 0 ? "se pisan" : !inRange(w) ? "mala velocidad" : "gira al revés"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={26} title="Rueda del motor; dientes" options={DRIVE.map(String)} active={t.drive} name="motor" onPick={(drive) => onChange({ ...t, drive })} />
          <Fila y={74} title="Rueda loca; dientes" options={IDLE.map(String)} active={t.idle} name="rueda loca" onPick={(idle) => onChange({ ...t, idle })} />
          <Fila y={122} title="Cuántas ruedas locas" options={["una", "dos"]} active={t.count} name="cantidad" onPick={(count) => onChange({ ...t, count })} />
          <Fila y={170} title="Rueda del plato; dientes" options={DRIVEN.map(String)} active={t.driven} name="plato" onPick={(driven) => onChange({ ...t, driven })} />
          <SpecRow x={256} y={216} w={208} label="engranan" value={!tested ? "sin probar" : fits ? "sí" : miss > 0 ? `faltan ${miss} mm` : `sobran ${-miss} mm`} status={mark(tested, fits)} />
          <SpecRow x={256} y={242} w={208} label="de 3 a 3,5 rad/s" value={!tested ? "sin probar" : fits ? n(w, 1) : "no gira"} status={mark(tested, fits && inRange(w))} />
          <SpecRow x={256} y={268} w={208} label="mismo sentido" value={!tested ? "sin probar" : !fits ? "no gira" : t.count ? "no" : "sí"} status={mark(tested, fits && t.count === 0)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L14Transmision() {
  const [state, setState] = useNotebookState("tec4-14", INITIAL, validate);
  const result = state.checked ? checkTrain(state) : null;
  const pages: NotebookPage[] = [
    { title: "La velocidad angular", beats: 2, tutor: { say: ["El radián mide ángulos. Una vuelta entera son 2π, algo más de 6 radianes."] } },
    { title: "La relación de transmisión", beats: 2, tutor: { say: ["Por el punto de contacto pasan los mismos dientes de una rueda que de la otra."], doubts: [{ id: "mul", label: "¿Y si la grande mueve a la pequeña?", message: "Entonces la relación es menor que 1 y la salida va más rápida. Es un multiplicador, como el plato grande de una bici." }] } },
    { title: "Cambiar o mantener el sentido", beats: 2, tutor: { say: ["Dos ruedas que engranan giran siempre al revés una de la otra."], doubts: [{ id: "loca", label: "¿Por qué la rueda loca no cuenta?", message: "Lo que gana la primera pareja lo pierde la segunda. Solo importan los dientes de la primera y la última." }] } },
    { title: "Mueve un plato giratorio", done: result?.ok === true, tutor: { say: ["Hay que cumplir tres cosas: que engranen, que vayan a buena velocidad y que giren hacia donde toca."], doubts: [{ id: "pista", label: "Dame una pista", message: "Pasa 120 rpm a rad/s y calcula qué relación necesitas. Luego busca la rueda loca que llena el hueco." }] } },
  ];
  return (
    <Notebook lessonId="tec4-14" title="Transmisión y velocidad angular" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; giro"
              title="La velocidad angular"
              beat={beat}
              steps={[
                <p key="a">La <strong>velocidad angular</strong>, ω, es el ángulo que gira un eje cada segundo. Se mide en radianes por segundo.</p>,
                <div key="b">
                  <p>Para un eje que gira a 120&nbsp;rpm:</p>
                  <Formula tex={String.raw`\omega = \dfrac{2\pi \cdot 120}{60} \approx 12{,}6\ \text{rad/s}`} />
                </div>,
              ]}
            >
              <OmegaScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; engranajes"
              title="La relación de transmisión"
              beat={beat}
              steps={[
                <div key="a">
                  <p>La <strong>relación de transmisión</strong> compara los dientes de la rueda conducida con los de la motriz:</p>
                  <Formula tex={String.raw`i = \dfrac{z_2}{z_1} = \dfrac{36}{12} = 3`} />
                </div>,
                <div key="b">
                  <p>La salida gira 3 veces más despacio:</p>
                  <Formula tex={String.raw`\dfrac{1500}{3} = 500\ \text{rpm}`} />
                </div>,
              ]}
            >
              <RatioScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; sentido"
              title="Cambiar o mantener el sentido"
              beat={beat}
              steps={[
                <p key="a">Una <strong>rueda loca</strong> entre las otras dos cambia el sentido de la salida, pero no la relación. También sirve para salvar distancia.</p>,
                <div key="b">
                  <p>Con correa o cadena, los dos ejes giran en el mismo sentido.</p>
                  <Note tone="blue">Una correa lisa puede resbalar un poco; una cadena, no.</Note>
                </div>,
              ]}
            >
              <IdlerScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="un tren de engranajes"
            title="Mueve un plato giratorio"
            lead={<>El motor gira a {RPM}&nbsp;rpm. Haz que el plato gire en su mismo sentido, entre 3 y 3,5&nbsp;rad/s.</>}
            hint="Elige las ruedas. Los ejes del motor y del plato no se pueden mover."
            action="Arrancar el motor"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <TrainScene state={state} onChange={(t) => setState({ ...t, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
