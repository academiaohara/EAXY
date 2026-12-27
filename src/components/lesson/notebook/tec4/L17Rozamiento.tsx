"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 03 Sistemas mecánicos · 4. Rozamiento, pérdidas y lubricación. */

export const SLOPES = [10, 20, 30, 40] as const;
export const FLOORS = [
  { name: "goma", mu: 0.7, fill: "#475569" },
  { name: "chapa", mu: 0.42, fill: "#94a3b8" },
  { name: "cera", mu: 0.15, fill: "#fde68a" },
  { name: "rodillos", mu: 0.03, fill: "#ffffff" },
] as const;
export const MASSES = [2, 20] as const;
export const G = 9.8;
export const LONG = 3;
export const MIN_DROP = 1.4;
export const MAX_SPEED = 3;
export type Slide = { slope: number; floor: number; mass: number };
const rad = (s: Slide) => (SLOPES[s.slope] * Math.PI) / 180;
export const dropOf = (s: Slide) => LONG * Math.sin(rad(s));
/** Aceleración por el tobogán; si no es positiva, el paquete no se mueve. */
export const accel = (s: Slide) => G * (Math.sin(rad(s)) - FLOORS[s.floor].mu * Math.cos(rad(s)));
export const speedOf = (s: Slide) => Math.sqrt(Math.max(0, 2 * LONG * accel(s)));
/** Energía que el rozamiento convierte en calor durante la bajada, en J. */
export const heatOf = (s: Slide) => (accel(s) > 0 ? FLOORS[s.floor].mu * MASSES[s.mass] * G * Math.cos(rad(s)) * LONG : 0);

export function checkSlide(s: Slide) {
  const a = SLOPES[s.slope];
  const f = FLOORS[s.floor];
  if (accel(s) <= 0) return { ok: false, message: `El paquete se queda arriba. Con ${a}° de inclinación, el rozamiento de la superficie, μ = ${n(f.mu)}, puede más que la pendiente.` };
  if (dropOf(s) < MIN_DROP) return { ok: false, message: `Con ${a}°, el tobogán solo baja ${n(dropOf(s), 1)} m y no llega al piso de abajo, que está a ${n(MIN_DROP)} m.` };
  if (speedOf(s) > MAX_SPEED) return { ok: false, message: `El paquete llega a ${n(speedOf(s), 1)} m/s y se golpea. Hace falta más rozamiento o menos pendiente.` };
  return { ok: true, message: `El paquete baja solo y llega a ${n(speedOf(s), 1)} m/s. El rozamiento frena la caída y convierte ${n(heatOf(s), 0)} J en calor.` };
}

type State = Slide & { checked: boolean };
const INITIAL: State = { slope: 0, floor: 1, mass: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { slope: index(s.slope, 4, 0), floor: index(s.floor, 4, 1), mass: index(s.mass, 2, 0), checked: s.checked === true };
};

function ForceScene({ beat }: { beat: number }) {
  const [w, h] = beat === 0 ? [130, 70] : [70, 130];
  return (
    <Lienzo label={beat === 0 ? "Un bloque de 10 kilos arrastrado: la normal mide 98 newtons y el rozamiento 29,4" : "Apoyado por la cara pequeña, el rozamiento es el mismo"}>
      {() => (
        <>
          <path d="M50,214 H430" stroke={TPAL.ink} strokeWidth={3} />
          <rect x={240 - w / 2} y={214 - h} width={w} height={h} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={2.4} />
          <T x={240} y={214 - h / 2 + 6} size={17} bold>
            10 kg
          </T>
          <Flecha x1={240} y1={210 - h} x2={240} y2={150 - h} color={TPAL.blueprint} width={3.6} head={9} />
          <T x={254} y={168 - h} size={17} bold color={TPAL.blueprint} anchor="start">
            N = 98 N
          </T>
          <Flecha x1={240 - w / 2 - 4} y1={206} x2={240 - w / 2 - 64} y2={206} color={TPAL.warn} width={3.6} head={9} />
          <T x={240 - w / 2 - 34} y={192} size={17} bold color={TPAL.warn}>
            29,4 N
          </T>
          <Flecha x1={240 + w / 2 + 4} y1={206} x2={240 + w / 2 + 64} y2={206} color={TPAL.ok} width={3.6} head={9} />
          <T x={240 + w / 2 + 38} y={192} size={17} bold color={TPAL.ok}>
            se tira
          </T>
        </>
      )}
    </Lienzo>
  );
}

/** Rampa que baja hacia la derecha; (x, y) es su pie y `len`, su largo en px. */
function Ramp({ x, y, len, deg, at, fill = TPAL.steelMid, box = TPAL.woodMid, size = 26 }: { x: number; y: number; len: number; deg: number; at: number; fill?: string; box?: string; size?: number }) {
  const w = len * Math.cos((deg * Math.PI) / 180);
  const h = len * Math.sin((deg * Math.PI) / 180);
  const d = size / 2 + 4 + at * (len - size - 8);
  return (
    <g pointerEvents="none">
      <path d={`M${x},${y} L${q(x - w)},${q(y - h)} V${y} Z`} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={1.8} strokeLinejoin="round" />
      <g transform={`translate(${q(x - w)} ${q(y - h)}) rotate(${deg})`}>
        <rect x={0} y={-5} width={len} height={7} fill={fill} stroke={TPAL.steelStroke} strokeWidth={1.4} />
        <rect x={q(d - size / 2)} y={-5 - size} width={size} height={size} rx={2} fill={box} stroke={TPAL.woodStroke} strokeWidth={2} />
      </g>
    </g>
  );
}

function SlopeScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Con poca pendiente el bloque no se mueve" : "Con más pendiente el bloque resbala"}>
      {() => (
        <>
          <Ramp x={beat === 0 ? 350 : 222} y={210} len={beat === 0 ? 230 : 180} deg={12} at={0.1} />
          <T x={beat === 0 ? 240 : 130} y={244} size={18} bold color={TPAL.warn}>
            se queda quieto
          </T>
          {beat >= 1 && (
            <g>
              <Ramp x={430} y={210} len={180} deg={35} at={0.72} />
              <T x={356} y={244} size={18} bold color={TPAL.ok}>
                resbala
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function LubeScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una película de aceite separa las dos piezas" : "En un rodamiento, las bolas ruedan en vez de rozar"}>
      {() =>
        beat === 0 ? (
          <>
            <path d="M90,84 H390 V136 l-15,-6 l-15,6 l-15,-6 l-15,6 l-15,-6 l-15,6 l-15,-6 l-15,6 l-15,-6 l-15,6 l-15,-6 l-15,6 l-15,-6 l-15,6 l-15,-6 l-15,6 l-15,-6 l-15,6 l-15,-6 l-15,6 Z" fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round" />
            <rect x={90} y={138} width={300} height={16} fill="#fcd34d" />
            <path d="M90,208 H390 V156 l-15,6 l-15,-6 l-15,6 l-15,-6 l-15,6 l-15,-6 l-15,6 l-15,-6 l-15,6 l-15,-6 l-15,6 l-15,-6 l-15,6 l-15,-6 l-15,6 l-15,-6 l-15,6 l-15,-6 l-15,6 l-15,-6 Z" fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round" />
            <T x={240} y={244} size={18} bold color={TPAL.copperMid}>
              película de aceite
            </T>
          </>
        ) : (
          <>
            <circle cx={240} cy={140} r={92} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.4} />
            <circle cx={240} cy={140} r={72} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2} />
            <circle cx={240} cy={140} r={44} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
            <circle cx={240} cy={140} r={28} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.4} />
            {Array.from({ length: 8 }, (_, k) => (
              <circle key={k} cx={q(240 + 58 * Math.cos((k * Math.PI) / 4))} cy={q(140 + 58 * Math.sin((k * Math.PI) / 4))} r={13} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.2} />
            ))}
            <T x={240} y={146} size={16} bold color={TPAL.accent}>
              eje
            </T>
            <T x={240} y={264} size={18} bold color={TPAL.blueprint}>
              rodamiento de bolas
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function SlideScene({ state, onChange }: { state: State; onChange: (s: Slide) => void }) {
  const tested = state.checked;
  const s: Slide = { slope: state.slope, floor: state.floor, mass: state.mass };
  const res = checkSlide(s);
  const goes = tested && accel(s) > 0;
  const deg = SLOPES[s.slope];
  const f = FLOORS[s.floor];
  const yLow = 200;
  const yHigh = yLow - 65 * MIN_DROP;
  return (
    <Lienzo label={`Tobogán de ${LONG} metros a ${deg} grados, superficie ${f.name}, paquete de ${MASSES[s.mass]} kilos`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Tobogán de 3 metros" />
          <path d={`M12,${q(yHigh)} H232`} stroke={TPAL.muted} strokeWidth={1.4} strokeDasharray="5 4" />
          <T x={232} y={yHigh - 6} size={12} bold color={TPAL.muted} anchor="end">
            piso de arriba
          </T>
          <path d={`M12,${yLow} H232`} stroke={TPAL.ink} strokeWidth={2} />
          <Ramp x={212} y={yLow} len={195} deg={deg} at={goes ? 1 : 0} fill={f.fill} size={s.mass ? 26 : 17} />
          {goes && (
            <g>
              <Flecha x1={150} y1={222} x2={206} y2={222} color={speedOf(s) <= MAX_SPEED ? TPAL.ok : TPAL.warn} width={3} head={8} />
              <T x={142} y={227} size={13} bold color={speedOf(s) <= MAX_SPEED ? TPAL.ok : TPAL.warn} anchor="end">
                {`${n(speedOf(s), 1)} m/s`}
              </T>
            </g>
          )}
          {tested && <Badge x={122} y={262} text={res.ok ? "llega con suavidad" : !goes ? "no resbala" : dropOf(s) < MIN_DROP ? "no llega al piso" : "llega muy rápido"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={26} title="Inclinación" options={SLOPES.map((v) => `${v}°`)} active={s.slope} name="inclinación" onPick={(slope) => onChange({ ...s, slope })} />
          <Fila y={76} title="Superficie" options={FLOORS.map((v) => v.name)} active={s.floor} name="superficie" onPick={(floor) => onChange({ ...s, floor })} />
          <T x={359} y={126} size={12} bold color={TPAL.accent}>
            {`μ = ${n(f.mu)}`}
          </T>
          <Fila y={148} title="Paquete de prueba" options={MASSES.map((v) => `${v} kg`)} active={s.mass} name="paquete" onPick={(mass) => onChange({ ...s, mass })} />
          <SpecRow x={256} y={200} w={208} label="baja solo" value={!tested ? "sin probar" : goes ? "sí" : "no"} status={mark(tested, accel(s) > 0)} />
          <SpecRow x={256} y={226} w={208} label={`desnivel ≥ ${n(MIN_DROP)} m`} value={!tested ? "sin probar" : `${n(dropOf(s), 1)} m`} status={mark(tested, dropOf(s) >= MIN_DROP)} />
          <SpecRow x={256} y={252} w={208} label={`llegada ≤ ${MAX_SPEED} m/s`} value={!tested ? "sin probar" : goes ? `${n(speedOf(s), 1)} m/s` : "no llega"} status={mark(tested, goes && speedOf(s) <= MAX_SPEED)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L17Rozamiento() {
  const [state, setState] = useNotebookState("tec4-17", INITIAL, validate);
  const result = state.checked ? checkSlide(state) : null;
  const pages: NotebookPage[] = [
    { title: "La fuerza de rozamiento", beats: 2, tutor: { say: ["La normal es la fuerza con la que el suelo sostiene el bloque. En horizontal, vale lo mismo que el peso."] } },
    { title: "En una pendiente", beats: 2, tutor: { say: ["El rozamiento también ayuda: sin él no agarrarían los neumáticos ni frenaría una bici."], doubts: [{ id: "tan", label: "¿A partir de qué ángulo resbala?", message: "Cuando la tangente del ángulo es mayor que μ. La masa no aparece: da igual que el bloque sea ligero o pesado." }] } },
    { title: "Rozar menos", beats: 2, tutor: { say: ["Si una máquina hace un ruido nuevo o se calienta más de lo normal, revisa la lubricación."], doubts: [{ id: "espeso", label: "¿Cuanto más espeso, mejor?", message: "No. Un aceite muy espeso frena la máquina y uno muy fluido no separa las piezas. Se usa el que indica el fabricante." }] } },
    { title: "Un tobogán de paquetes", done: result?.ok === true, tutor: { say: ["Prueba el mismo tobogán con los dos paquetes y compara a qué velocidad llegan."], doubts: [{ id: "pista", label: "Dame una pista", message: "Primero busca una inclinación que baje un piso entero. Después elige una superficie que frene, pero que no pare el paquete." }] } },
  ];
  return (
    <Notebook lessonId="tec4-17" title="Rozamiento y lubricación" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; rozamiento"
              title="La fuerza de rozamiento"
              beat={beat}
              steps={[
                <div key="a">
                  <p>El <strong>rozamiento</strong> se opone al deslizamiento. Depende de los materiales, con el coeficiente μ, y de la fuerza normal, N:</p>
                  <Formula tex={String.raw`F_r = \mu \cdot N = 0{,}3 \cdot 98 = 29{,}4\ \text{N}`} />
                </div>,
                <p key="b">No depende del área de apoyo. De pie o tumbado, el bloque roza lo mismo.</p>,
              ]}
            >
              <ForceScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; pendiente"
              title="En una pendiente"
              beat={beat}
              steps={[
                <p key="a">Con poca pendiente, el rozamiento sujeta el bloque.</p>,
                <p key="b">Al inclinar más, crece la parte del peso que tira hacia abajo y el bloque resbala. La energía que se pierde rozando se convierte en <strong>calor</strong>.</p>,
              ]}
            >
              <SlopeScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; mantenimiento"
              title="Rozar menos"
              beat={beat}
              steps={[
                <p key="a">Un <strong>lubricante</strong> forma una película entre las piezas. Se tocan menos, se calientan menos y duran más.</p>,
                <div key="b">
                  <p>Un <strong>rodamiento</strong> cambia el deslizamiento por rodadura, que pierde mucha menos energía.</p>
                  <Note tone="blue">Lubricar a tiempo es más barato que reparar.</Note>
                </div>,
              ]}
            >
              <LubeScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="rozamiento que ayuda"
            title="Un tobogán de paquetes"
            lead={<>Los paquetes tienen que bajar solos un piso, {n(MIN_DROP)}&nbsp;m o más, y llegar a {MAX_SPEED}&nbsp;m/s como máximo.</>}
            hint="Elige la inclinación, la superficie y el paquete de prueba."
            action="Soltar el paquete"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <SlideScene state={state} onChange={(s) => setState({ ...s, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
