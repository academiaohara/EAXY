"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Gear } from "../tec1/mecanismos";
import { Flecha } from "../tec3/electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet, Turn, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "./fila";
import { CrankSlider, sliderAt } from "./mecanismos";

/** Tecnología 4.º ESO · 03 Sistemas mecánicos · 3. Transformar el movimiento. */

export const CRANKS = [30, 35, 40, 50] as const;
export const RODS = [40, 110, 150, 200] as const;
export const SPEEDS = [90, 120, 180, 240] as const;
export const MIN_STROKE = 70;
/** Largo máximo del mecanismo estirado, en mm. */
export const ROOM = 200;
/** Velocidad media de corte, en m/s. */
export const CUT: readonly [number, number] = [0.3, 0.45];
export type Saw = { crank: number; rod: number; speed: number };
export const strokeOf = (s: Saw) => 2 * CRANKS[s.crank];
/** En cada vuelta, la hoja va y vuelve: dos carreras. */
export const cutOf = (s: Saw) => (2 * strokeOf(s) * SPEEDS[s.speed]) / 60000;
export const reachOf = (s: Saw) => CRANKS[s.crank] + RODS[s.rod];
const turns = (s: Saw) => RODS[s.rod] > CRANKS[s.crank];
const straight = (s: Saw) => RODS[s.rod] >= 3 * CRANKS[s.crank];
const cuts = (s: Saw) => cutOf(s) >= CUT[0] && cutOf(s) <= CUT[1];

export function checkSaw(s: Saw) {
  if (!turns(s)) return { ok: false, message: `La biela mide ${RODS[s.rod]} mm y la manivela, ${CRANKS[s.crank]}. No llega a la guía y la vuelta se bloquea.` };
  if (!straight(s)) return { ok: false, message: `La biela es corta para una manivela de ${CRANKS[s.crank]} mm. Se inclina mucho, aprieta la hoja contra la guía y se atasca.` };
  if (reachOf(s) > ROOM) return { ok: false, message: `Estirado mide ${reachOf(s)} mm y en la máquina caben ${ROOM}. La hoja choca con la carcasa.` };
  if (strokeOf(s) < MIN_STROKE) return { ok: false, message: `La carrera es de ${strokeOf(s)} mm y el listón pide ${MIN_STROKE}. El corte se queda a medias.` };
  if (!cuts(s)) return { ok: false, message: cutOf(s) < CUT[0] ? `La hoja va a ${n(cutOf(s))} m/s. Es tan lenta que apenas corta.` : `La hoja va a ${n(cutOf(s))} m/s. Se calienta y pierde el filo.` };
  return { ok: true, message: `Carrera de ${strokeOf(s)} mm a ${n(cutOf(s))} m/s. La sierra corta el listón y no fuerza la guía.` };
}

type State = Saw & { checked: boolean };
const INITIAL: State = { crank: 0, rod: 0, speed: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { crank: index(s.crank, 4, 0), rod: index(s.rod, 4, 0), speed: index(s.speed, 4, 0), checked: s.checked === true };
};

function StrokeScene({ beat }: { beat: number }) {
  const [x, y, r, l] = [110, 120, 48, 160];
  return (
    <Lienzo label={beat === 0 ? "La manivela estirada empuja el émbolo hasta el final" : "Media vuelta después, el émbolo ha retrocedido dos radios"}>
      {() => (
        <>
          <path d="M210,98 H440 M210,142 H440" stroke={TPAL.steelStroke} strokeWidth={3} />
          <CrankSlider x={x} y={y} r={r} l={l} a={beat === 0 ? 0 : Math.PI} />
          <Turn cx={x} cy={y} r={r + 22} from={-140} to={-50} color={TPAL.ink} width={2.6} />
          {beat >= 1 && (
            <g>
              <rect x={x + r + l - 15} y={y - 13} width={30} height={26} rx={3} fill="none" stroke={TPAL.accent} strokeWidth={1.8} strokeDasharray="5 4" />
              <path d={`M${x - r + l},176 H${x + r + l} M${x - r + l},168 v16 M${x + r + l},168 v16`} stroke={TPAL.warn} strokeWidth={2.6} />
              <T x={x + l} y={208} size={18} bold color={TPAL.warn}>
                carrera; 2 radios
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function LinearScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un piñón rueda sobre una cremallera y avanza su perímetro en cada vuelta" : "Un tornillo avanza un paso en cada vuelta"}>
      {() =>
        beat === 0 ? (
          <>
            <Gear cx={185.4} cy={133} z={16} m={7} phase={Math.PI / 2} color={TPAL.blueprint} />
            <path d={`M50,196 ${Array.from({ length: 17 }, (_, k) => `L${q(58 + k * 22 - 0.6)},196 l4,-14 h6 l4,14`).join(" ")} H430 V214 H50 Z`} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2} strokeLinejoin="round" />
            <Turn cx={185.4} cy={133} r={78} from={-140} to={-50} color={TPAL.blueprint} width={2.8} />
            <Flecha x1={300} y1={244} x2={390} y2={244} color={TPAL.accent} width={3.4} head={9} />
            <T x={190} y={250} size={18} bold color={TPAL.accent}>
              piñón y cremallera
            </T>
          </>
        ) : (
          <>
            <rect x={70} y={116} width={330} height={36} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
            {Array.from({ length: 13 }, (_, k) => (
              <path key={k} d={`M${76 + k * 25},116 l12,36`} stroke={TPAL.steelStroke} strokeWidth={3} />
            ))}
            <rect x={200} y={94} width={64} height={80} rx={4} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.6} />
            <Flecha x1={274} y1={80} x2={344} y2={80} color={TPAL.accent} width={3.4} head={9} />
            <path d="M301,170 V190 M326,170 V190 M301,182 H326" stroke={TPAL.warn} strokeWidth={2.4} />
            <T x={314} y={212} size={18} bold color={TPAL.warn}>
              paso
            </T>
            <T x={232} y={250} size={18} bold color={TPAL.accent}>
              tornillo y tuerca
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function RodScene({ beat }: { beat: number }) {
  const a = -Math.PI / 2;
  const l = beat === 0 ? 70 : 170;
  return (
    <Lienzo label={beat === 0 ? "Con una biela corta, el empuje va muy inclinado hacia la guía" : "Con una biela larga, el empuje va casi recto"}>
      {() => (
        <>
          <path d="M130,176 H420" stroke={TPAL.steelStroke} strokeWidth={4} />
          <CrankSlider x={110} y={160} r={50} l={l} a={a} bad={beat === 0} />
          <T x={250} y={226} size={18} bold color={beat === 0 ? TPAL.warn : TPAL.ok}>
            {beat === 0 ? "empuja contra la guía" : "empuja hacia delante"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function SawScene({ state, onChange }: { state: State; onChange: (s: Saw) => void }) {
  const tested = state.checked;
  const s: Saw = { crank: state.crank, rod: state.rod, speed: state.speed };
  const res = checkSaw(s);
  const runs = tested && turns(s) && straight(s);
  const clock = useLiveClock(runs, 1);
  const k = 0.6;
  const [x, y] = [48, 110];
  const r = CRANKS[s.crank] * k;
  const l = RODS[s.rod] * k;
  const a = -0.7 + clock * (SPEEDS[s.speed] / 30);
  const x1 = x + (sliderAt(r, l, a) ?? r + l);
  const wall = x + ROOM * k + 40;
  return (
    <Lienzo label={`Manivela de ${CRANKS[s.crank]} mm, biela de ${RODS[s.rod]} mm y ${SPEEDS[s.speed]} rpm`}>
      {() => (
        <>
          <Caption x={12} y={26} text="Sierra vista por dentro" />
          <path d={`M88,127 H${wall}`} stroke={TPAL.steelStroke} strokeWidth={3} />
          <path d={`M${wall},70 V150`} stroke={reachOf(s) > ROOM && tested ? TPAL.warn : TPAL.ink} strokeWidth={4} strokeLinecap="round" />
          <CrankSlider x={x} y={y} r={r} l={l} a={a} bad={tested && (!turns(s) || !straight(s))} />
          <path d={`M${q(x1 + 15)},104 h22 v10 l-3,-4 l-3,4 l-3,-4 l-3,4 l-3,-4 l-3,4 l-4,-4 Z`} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.4} strokeLinejoin="round" />
          {tested && turns(s) && (
            <g>
              <path d={`M${q(x + l - r)},168 H${q(x + l + r)} M${q(x + l - r)},162 v12 M${q(x + l + r)},162 v12`} stroke={strokeOf(s) >= MIN_STROKE ? TPAL.ok : TPAL.warn} strokeWidth={2} />
              <T x={x + l} y={188} size={12.5} bold color={strokeOf(s) >= MIN_STROKE ? TPAL.ok : TPAL.warn}>
                {`carrera; ${strokeOf(s)} mm`}
              </T>
            </g>
          )}
          <T x={12} y={216} size={12.5} bold color={TPAL.muted} anchor="start">
            {`estirado; ${reachOf(s)} de ${ROOM} mm`}
          </T>
          {tested && <Badge x={122} y={256} text={res.ok ? "corta el listón" : !turns(s) ? "se bloquea" : !straight(s) ? "se atasca" : reachOf(s) > ROOM ? "no cabe" : strokeOf(s) < MIN_STROKE ? "corte a medias" : "mala velocidad"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={26} title="Radio de la manivela" options={CRANKS.map((v) => `${v} mm`)} active={s.crank} name="manivela" onPick={(crank) => onChange({ ...s, crank })} />
          <Fila y={76} title="Largo de la biela" options={RODS.map((v) => `${v} mm`)} active={s.rod} name="biela" onPick={(rod) => onChange({ ...s, rod })} />
          <Fila y={126} title="Vueltas por minuto" options={SPEEDS.map(String)} active={s.speed} name="velocidad" onPick={(speed) => onChange({ ...s, speed })} />
          <SpecRow x={256} y={180} w={208} label="gira sin forzar" value={!tested ? "sin probar" : runs ? "sí" : "no"} status={mark(tested, turns(s) && straight(s))} />
          <SpecRow x={256} y={206} w={208} label={`cabe en ${ROOM} mm`} value={!tested ? "sin probar" : `${reachOf(s)} mm`} status={mark(tested, reachOf(s) <= ROOM)} />
          <SpecRow x={256} y={232} w={208} label={`carrera ≥ ${MIN_STROKE} mm`} value={!tested ? "sin probar" : `${strokeOf(s)} mm`} status={mark(tested, strokeOf(s) >= MIN_STROKE)} />
          <SpecRow x={256} y={258} w={208} label="0,3 a 0,45 m/s" value={!tested ? "sin probar" : runs ? `${n(cutOf(s))} m/s` : "parada"} status={mark(tested, runs && cuts(s))} />
        </>
      )}
    </Lienzo>
  );
}

export default function L16Biela() {
  const [state, setState] = useNotebookState("tec4-16", INITIAL, validate);
  const result = state.checked ? checkSaw(state) : null;
  const pages: NotebookPage[] = [
    { title: "Biela y manivela", beats: 2, tutor: { say: ["En los dos extremos el émbolo se para un instante, porque cambia de sentido."], doubts: [{ id: "reves", label: "¿Funciona al revés?", message: "Sí. En un motor de gasolina, el émbolo empuja la biela y hace girar la manivela." }] } },
    { title: "Avanzar en línea recta", beats: 2, tutor: { say: ["La cremallera avanza rápido. El tornillo, despacio y con mucha fuerza."], doubts: [{ id: "leva", label: "¿Y las levas?", message: "Una leva empuja un seguidor según su perfil. Se usa cuando el movimiento tiene que seguir una forma concreta, como en las válvulas de un motor." }] } },
    { title: "La biela no puede ser corta", beats: 2, tutor: { say: ["Como regla práctica, la biela mide al menos tres veces el radio de la manivela."] } },
    { title: "Ajusta una sierra", done: result?.ok === true, tutor: { say: ["Cambiar la manivela afecta a la carrera, al largo y a la velocidad de la hoja."], doubts: [{ id: "pista", label: "Dame una pista", message: "Empieza por la carrera, que es dos veces el radio. Luego busca una biela de tres radios o más que quepa, y deja las vueltas para el final." }] } },
  ];
  return (
    <Notebook lessonId="tec4-16" title="Transformar el movimiento" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; vaivén"
              title="Biela y manivela"
              beat={beat}
              steps={[
                <p key="a">La <strong>manivela</strong> gira y la <strong>biela</strong> empuja el émbolo, que solo puede ir y venir.</p>,
                <div key="b">
                  <p>La <strong>carrera</strong> es el recorrido entre los extremos. Con un radio de 30&nbsp;mm:</p>
                  <Formula tex={String.raw`2 \cdot 30 = 60\ \text{mm}`} />
                </div>,
              ]}
            >
              <StrokeScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; avance"
              title="Avanzar en línea recta"
              beat={beat}
              steps={[
                <div key="a">
                  <p>En cada vuelta, la <strong>cremallera</strong> avanza el perímetro del piñón. Con 20&nbsp;mm de diámetro y 3 vueltas:</p>
                  <Formula tex={String.raw`\pi \cdot 20 \cdot 3 \approx 188\ \text{mm}`} />
                </div>,
                <div key="b">
                  <p>En cada vuelta, la <strong>tuerca</strong> avanza un paso. Con un paso de 2&nbsp;mm y 15 vueltas:</p>
                  <Formula tex={String.raw`2 \cdot 15 = 30\ \text{mm}`} />
                </div>,
              ]}
            >
              <LinearScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; medidas"
              title="La biela no puede ser corta"
              beat={beat}
              steps={[
                <p key="a">Con una biela corta, la fuerza va muy inclinada. El émbolo aprieta la guía, roza y se puede atascar.</p>,
                <div key="b">
                  <p>Con una biela larga, casi toda la fuerza va hacia delante.</p>
                  <Note tone="blue">A cambio, el mecanismo ocupa más.</Note>
                </div>,
              ]}
            >
              <RodScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="biela y manivela"
            title="Ajusta una sierra"
            lead={<>La hoja debe recorrer {MIN_STROKE}&nbsp;mm o más, a una velocidad media de 0,3 a 0,45&nbsp;m/s, sin atascarse ni chocar con la carcasa.</>}
            hint="Elige la manivela, la biela y las vueltas del motor."
            action="Encender la sierra"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <SawScene state={state} onChange={(s) => setState({ ...s, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
