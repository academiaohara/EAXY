"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { ChallengeSheet, Lienzo, T, TheorySheet, Turn, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "./fila";
import { FourBar, pose, simulate, swing, type Bars } from "./mecanismos";

/** Tecnología 4.º ESO · 03 Sistemas mecánicos · 6. Diseño y simulación de mecanismos. */

export const CRANKS = [20, 30, 40] as const;
export const RODS = [70, 90, 100] as const;
export const LEVERS = [40, 50, 70] as const;
export const BASE = 100;
export const SWEEP: readonly [number, number] = [70, 100];
export const MIN_PUSH = 40;
export type Wiper = { crank: number; rod: number; lever: number };
export const barsOf = (w: Wiper): Bars => ({ a: CRANKS[w.crank], b: RODS[w.rod], c: LEVERS[w.lever], d: BASE });

export function checkWiper(w: Wiper) {
  const s = simulate(barsOf(w));
  if (!s.turns) return { ok: false, message: "La manivela no puede dar la vuelta: hay una postura en la que la biela y la palanca no llegan a unirse. El motor se bloquea." };
  if (s.push < MIN_PUSH) return { ok: false, message: `En la simulación gira, pero la biela llega a empujar a solo ${n(s.push, 0)}° de la palanca. Con el rozamiento real, el prototipo se atasca.` };
  if (s.sweep < SWEEP[0]) return { ok: false, message: `Gira bien, pero la escobilla solo barre ${n(s.sweep, 0)}° y deja sucio medio cristal.` };
  if (s.sweep > SWEEP[1]) return { ok: false, message: `La escobilla barre ${n(s.sweep, 0)}° y golpea el marco.` };
  return { ok: true, message: `La manivela da la vuelta entera y la escobilla barre ${n(s.sweep, 0)}°. El peor empuje es de ${n(s.push, 0)}°, así que no se atasca.` };
}

type State = Wiper & { checked: boolean };
const INITIAL: State = { crank: 2, rod: 0, lever: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { crank: index(s.crank, 3, 2), rod: index(s.rod, 3, 0), lever: index(s.lever, 3, 0), checked: s.checked === true };
};

function PartsScene({ beat }: { beat: number }) {
  const bars: Bars = { a: 30, b: 90, c: 50, d: 100 };
  const [x, y, k] = [120, 110, 2.2];
  const p = pose(bars, 1.2)!;
  const sim = simulate(bars);
  // La palanca cuelga: el ángulo se mide desde la vertical, positivo hacia la izquierda.
  const end = (s: number) => `${q(x + bars.d * k - 128 * Math.sin(s))},${q(y + 128 * Math.cos(s))}`;
  const half = (sim.sweep * Math.PI) / 360;
  return (
    <Lienzo label={beat === 0 ? "Manivela, biela y palanca unidas entre dos apoyos fijos" : "La manivela gira y la palanca oscila"}>
      {() => (
        <>
          <FourBar x={x} y={y} k={k} bars={bars} phi={1.2} />
          <T x={x - 24} y={y + 92} size={17} bold color={TPAL.steelStroke}>
            manivela
          </T>
          <T x={x + (p.px * 0.7 + p.qx * 0.3) * k} y={y + (p.py * 0.7 + p.qy * 0.3) * k - 14} size={17} bold color={TPAL.blueprint}>
            biela
          </T>
          <T x={x + bars.d * k + 16} y={y + 50} size={17} bold color={TPAL.accent} anchor="start">
            palanca
          </T>
          {beat >= 1 && (
            <g>
              <Turn cx={x} cy={y} r={84} from={-140} to={-40} color={TPAL.steelStroke} width={2.8} />
              <path d={`M${end(sim.mid + half)} A128,128 0 0 0 ${end(sim.mid - half)}`} fill="none" stroke={TPAL.accent} strokeWidth={2.4} strokeDasharray="6 4" />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function TurnScene({ beat }: { beat: number }) {
  const bars: Bars = beat === 0 ? { a: 40, b: 70, c: 40, d: 100 } : { a: 20, b: 90, c: 50, d: 100 };
  return (
    <Lienzo label={beat === 0 ? "Con esta manivela, la biela no llega y el mecanismo se bloquea" : "Con una manivela corta, da la vuelta completa"}>
      {() => (
        <>
          <FourBar x={130} y={120} k={2} bars={bars} phi={beat === 0 ? 1.63 : 0.6} bad={beat === 0} />
          <T x={240} y={264} size={19} bold color={beat === 0 ? TPAL.warn : TPAL.ok}>
            {beat === 0 ? "se bloquea" : "gira entera"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

/** Biela que empuja una palanca vertical con un ángulo `deg` entre ambas. */
function PushScene({ beat }: { beat: number }) {
  const deg = beat === 0 ? 80 : 20;
  const a = (deg * Math.PI) / 180;
  const [x, y] = [270, 90];
  const c = beat === 0 ? TPAL.ok : TPAL.warn;
  return (
    <Lienzo label={beat === 0 ? "La biela empuja la palanca casi de lado y la mueve bien" : "La biela empuja casi en la misma línea que la palanca y se atasca"}>
      {() => (
        <>
          <path d={`M${x},${y} V${y + 130}`} stroke={TPAL.accent} strokeWidth={12} strokeLinecap="round" />
          <path d={`M${x},${y} L${q(x - 150 * Math.sin(a))},${q(y + 150 * Math.cos(a))}`} stroke={c} strokeWidth={12} strokeLinecap="round" />
          <circle cx={x} cy={y} r={5} fill="#ffffff" />
          <circle cx={x} cy={y + 130} r={7} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2.4} />
          <path d={`M${x},${y + 60} A60,60 0 0 1 ${q(x - 60 * Math.sin(a))},${q(y + 60 * Math.cos(a))}`} fill="none" stroke={TPAL.ink} strokeWidth={2.2} />
          <T x={beat === 0 ? x - 62 : x + 22} y={beat === 0 ? y + 66 : y + 50} size={18} bold anchor={beat === 0 ? "middle" : "start"}>
            {`${deg}°`}
          </T>
          <T x={240} y={264} size={19} bold color={c}>
            {beat === 0 ? "empuja bien" : "se atasca"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function WiperScene({ state, onChange }: { state: State; onChange: (w: Wiper) => void }) {
  const tested = state.checked;
  const w: Wiper = { crank: state.crank, rod: state.rod, lever: state.lever };
  const bars = barsOf(w);
  const sim = simulate(bars);
  const res = checkWiper(w);
  const runs = tested && sim.turns && sim.push >= MIN_PUSH;
  const clock = useLiveClock(runs, 1);
  // Bloqueado: se dibuja la última postura posible al girar desde abajo.
  const steps = Array.from({ length: 360 }, (_, k) => Math.PI / 2 + (k * Math.PI) / 180);
  const stuck = steps.findIndex((f) => pose(bars, f) === null);
  const phi = tested && !sim.turns && stuck > 0 ? steps[stuck - 1] : Math.PI / 2 + clock * 2.4;
  const p = pose(bars, phi);
  const [x, y] = [58, 176];
  const X = x + BASE;
  const blade = p ? swing(p.t) - sim.mid : 0;
  const tip = (a: number, r: number) => `${q(X + r * Math.sin(a))},${q(y - r * Math.cos(a))}`;
  const half = (sim.sweep * Math.PI) / 360;
  const frame = (SWEEP[1] * Math.PI) / 360 + 0.03;
  return (
    <Lienzo label={`Limpiaparabrisas con manivela de ${bars.a}, biela de ${bars.b} y palanca de ${bars.c} milímetros`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Simulación" />
          <path d={`M${tip(-frame, 30)} L${tip(-frame, 110)} A110,110 0 0 1 ${tip(frame, 110)} L${tip(frame, 30)} A30,30 0 0 0 ${tip(-frame, 30)} Z`} fill={TPAL.waterSoft} stroke={TPAL.steelStroke} strokeWidth={2.4} strokeLinejoin="round" />
          {runs && <path d={`M${tip(-half, 40)} L${tip(-half, 100)} A100,100 0 0 1 ${tip(half, 100)} L${tip(half, 40)} A40,40 0 0 0 ${tip(-half, 40)} Z`} fill={res.ok ? TPAL.okSoft : TPAL.warnSoft} fillOpacity={0.85} />}
          <path d={`M${X},${y} L${tip(blade, 100)}`} stroke={TPAL.ink} strokeWidth={2.6} />
          <path d={`M${tip(blade, 42)} L${tip(blade, 100)}`} stroke={TPAL.ink} strokeWidth={6} strokeLinecap="round" />
          <FourBar x={x} y={y} bars={bars} phi={phi} bad={tested && !runs} />
          {tested && <Badge x={122} y={284} text={res.ok ? "limpia el cristal" : !sim.turns ? "se bloquea" : sim.push < MIN_PUSH ? "se atasca" : sim.sweep < SWEEP[0] ? "barre poco" : "golpea el marco"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={26} title="Manivela" options={CRANKS.map((v) => `${v} mm`)} active={w.crank} name="manivela" onPick={(crank) => onChange({ ...w, crank })} />
          <Fila y={76} title="Biela" options={RODS.map((v) => `${v} mm`)} active={w.rod} name="biela" onPick={(rod) => onChange({ ...w, rod })} />
          <Fila y={126} title="Palanca" options={LEVERS.map((v) => `${v} mm`)} active={w.lever} name="palanca" onPick={(lever) => onChange({ ...w, lever })} />
          <SpecRow x={256} y={182} w={208} label="da la vuelta entera" value={!tested ? "sin probar" : sim.turns ? "sí" : "no"} status={mark(tested, sim.turns)} />
          <SpecRow x={256} y={208} w={208} label={`peor empuje ≥ ${MIN_PUSH}°`} value={!tested ? "sin probar" : sim.turns ? `${n(sim.push, 0)}°` : "bloqueado"} status={mark(tested, sim.turns && sim.push >= MIN_PUSH)} />
          <SpecRow x={256} y={234} w={208} label="barre de 70° a 100°" value={!tested ? "sin probar" : sim.turns ? `${n(sim.sweep, 0)}°` : "bloqueado"} status={mark(tested, sim.turns && sim.sweep >= SWEEP[0] && sim.sweep <= SWEEP[1])} />
        </>
      )}
    </Lienzo>
  );
}

export default function L19Simulacion() {
  const [state, setState] = useNotebookState("tec4-19", INITIAL, validate);
  const result = state.checked ? checkWiper(state) : null;
  const pages: NotebookPage[] = [
    { title: "De giro a vaivén, con barras", beats: 2, tutor: { say: ["Es el mecanismo de un limpiaparabrisas: el motor gira siempre hacia el mismo lado."], doubts: [{ id: "cuatro", label: "¿Por qué lo llaman de cuatro barras?", message: "Porque la distancia entre los dos apoyos cuenta como otra barra, aunque no se mueva." }] } },
    { title: "Simular antes de fabricar", beats: 2, tutor: { say: ["Cambiar un número en el programa cuesta un segundo. Cambiar una pieza fabricada, bastante más."], doubts: [{ id: "regla", label: "¿Hay una regla para que gire?", message: "Sí. La barra más corta más la más larga no pueden sumar más que las otras dos juntas. La más corta es la manivela." }] } },
    { title: "Lo que la simulación no ve", beats: 2, tutor: { say: ["Una simulación sencilla supone piezas perfectas. Las reales rozan y tienen holguras."] } },
    { title: "Diseña un limpiaparabrisas", done: result?.ok === true, tutor: { say: ["Cambia una sola barra cada vez y fíjate en qué fila mejora."], doubts: [{ id: "pista", label: "Dame una pista", message: "Una manivela más larga barre más, y una palanca más larga barre menos. Busca el equilibrio con una biela que no sea corta." }] } },
  ];
  return (
    <Notebook lessonId="tec4-19" title="Diseñar y simular mecanismos" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; cuatro barras"
              title="De giro a vaivén, con barras"
              beat={beat}
              steps={[
                <p key="a">Se diseña a partir de lo que debe hacer la máquina. Aquí, un motor que gira tiene que mover una escobilla de lado a lado.</p>,
                <p key="b">La <strong>manivela</strong> da vueltas, la <strong>biela</strong> transmite el empuje y la <strong>palanca</strong> oscila.</p>,
              ]}
            >
              <PartsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; simulación"
              title="Simular antes de fabricar"
              beat={beat}
              steps={[
                <p key="a">La <strong>simulación</strong> mueve el modelo y descubre posturas imposibles. Aquí las barras no llegan y el motor se bloquea.</p>,
                <p key="b">Al cambiar las medidas, la manivela ya da la vuelta completa.</p>,
              ]}
            >
              <TurnScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; prototipo"
              title="Lo que la simulación no ve"
              beat={beat}
              steps={[
                <p key="a">Si la biela empuja la palanca casi de lado, la mueve con facilidad.</p>,
                <div key="b">
                  <p>Si empuja casi en su misma línea, el <strong>rozamiento</strong> basta para atascarla. En la pantalla se mueve; en el taller, no.</p>
                  <Note tone="blue">Por eso se fabrica un prototipo y se mide.</Note>
                </div>,
              ]}
            >
              <PushScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="simular un mecanismo"
            title="Diseña un limpiaparabrisas"
            lead="Consigue que la manivela gire sin atascarse y que la escobilla barra entre 70° y 100°."
            hint={<>Elige las tres barras. Los apoyos están a {BASE}&nbsp;mm y no se mueven.</>}
            action="Simular"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <WiperScene state={state} onChange={(w) => setState({ ...w, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
