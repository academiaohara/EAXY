"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet } from "./hoja";
import { Caption, SpecRow } from "./piezas";
import { useTrialTime } from "./robotica";

/** Tecnología 3.º ESO · 08 Tecnología sostenible · 6. Transporte y movilidad sostenible. */

/** Velocidad media (km/h), espera (min) y gramos de CO₂ por persona y kilómetro. */
export const MODES = [
  { name: "a pie", speed: 5, wait: 0, co2: 0, color: TPAL.ok },
  { name: "bici", speed: 15, wait: 0, co2: 0, color: TPAL.water },
  { name: "bus", speed: 20, wait: 5, co2: 80, color: TPAL.accent },
  { name: "tren", speed: 60, wait: 5, co2: 30, color: TPAL.blueprint },
  { name: "coche", speed: 30, wait: 0, co2: 170, color: TPAL.warn },
] as const;
export const CAR = 4;
/** Minutos que se tarda en aparcar. */
export const PARKING = 10;
/** Tramos del viaje y medios que hay en cada uno. */
export const LEGS = [
  { name: "de casa a la estación", km: 2, modes: [0, 1, 2, 4] },
  { name: "de la estación al centro", km: 10, modes: [0, 1, 2, 3, 4] },
  { name: "del centro al instituto", km: 1, modes: [0, 1, 2, 4] },
] as const;
export const MAX_MIN = 45;
export const MAX_CO2 = 400;
export type Trip = readonly number[];
export const legTime = (leg: number, mode: number) => (LEGS[leg].km / MODES[mode].speed) * 60 + MODES[mode].wait;
export const minutes = (t: Trip) => t.reduce<number>((s, m, k) => s + legTime(k, m), 0) + (t.includes(CAR) ? PARKING : 0);
export const grams = (t: Trip) => t.reduce<number>((s, m, k) => s + LEGS[k].km * MODES[m].co2, 0);
/** Tramo en el que se pide el coche sin haberlo traído de casa, o −1. */
export const lostCar = (t: Trip) => t.findIndex((m, k) => m === CAR && t.slice(0, k).some((o) => o !== CAR));

export function checkTrip(t: Trip) {
  const gone = lostCar(t);
  if (gone >= 0) return { ok: false, message: `Para ir ${LEGS[gone].name} en coche, el coche tendría que estar allí. Se quedó en ${gone === 2 && t[0] === CAR ? "la estación" : "casa"}.` };
  const g = Math.round(grams(t));
  const m = Math.round(minutes(t));
  if (m > MAX_MIN) {
    const slow = [0, 1, 2].reduce((a, k) => (legTime(k, t[k]) > legTime(a, t[a]) ? k : a), 0);
    return { ok: false, message: `Llegas tarde: el viaje dura ${m} minutos. El tramo más lento es el que va ${LEGS[slow].name}, con ${Math.round(legTime(slow, t[slow]))}.` };
  }
  if (g > MAX_CO2) {
    const dirty = [0, 1, 2].reduce((a, k) => (LEGS[k].km * MODES[t[k]].co2 > LEGS[a].km * MODES[t[a]].co2 ? k : a), 0);
    return { ok: false, message: `Llegas a tiempo, pero emites ${g} g de CO₂. El tramo ${LEGS[dirty].name} aporta ${LEGS[dirty].km * MODES[t[dirty]].co2}.` };
  }
  return { ok: true, message: `Llegas en ${m} minutos y emites ${g} g de CO₂. En coche habrían sido 2210.` };
}

type State = { trip: number[]; checked: boolean };
const INITIAL: State = { trip: [4, 4, 4], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const t = Array.isArray(s.trip) ? s.trip : [];
  return { trip: LEGS.map((l, k) => ((l.modes as readonly number[]).includes(t[k]) ? t[k] : CAR)), checked: s.checked === true };
};

function GramsScene({ beat }: { beat: number }) {
  const rows = [
    { t: "bici", v: 0 },
    { t: "tren", v: 30 },
    { t: "bus", v: 80 },
    { t: "coche, 1 persona", v: 170 },
  ];
  return (
    <Lienzo label="Gramos de dióxido de carbono por persona y kilómetro">
      {() => (
        <>
          <T x={240} y={36} size={15} color={TPAL.muted}>
            gramos de CO₂ por persona y kilómetro
          </T>
          {rows.map((r, k) => (
            <g key={r.t}>
              <T x={152} y={78 + k * 46} size={16} bold anchor="end">
                {r.t}
              </T>
              <rect x={164} y={60 + k * 46} width={Math.max(3, r.v * 1.4)} height={26} rx={3} fill={r.v > 100 ? TPAL.warnSoft : TPAL.okSoft} stroke={r.v > 100 ? TPAL.warn : TPAL.ok} strokeWidth={2} />
              <T x={176 + r.v * 1.4} y={79 + k * 46} size={16.5} bold anchor="start" color={r.v > 100 ? TPAL.warn : TPAL.ok}>
                {String(r.v)}
              </T>
            </g>
          ))}
          {beat >= 1 && (
            <g>
              <T x={152} y={262} size={16} bold anchor="end">
                coche, 4 personas
              </T>
              <rect x={164} y={244} width={59.5} height={26} rx={3} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2} />
              <T x={236} y={263} size={16.5} bold anchor="start" color={TPAL.ok}>
                42,5
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function MotorScene({ beat }: { beat: number }) {
  const row = (y: number, name: string, used: number, c: string, soft: string) => (
    <g>
      <T x={50} y={y - 14} size={16.5} bold anchor="start">
        {name}
      </T>
      <rect x={50} y={y} width={380} height={48} rx={5} fill={TPAL.stoneLight} stroke={TPAL.stoneStroke} strokeWidth={2} />
      <rect x={50} y={y} width={used * 3.8} height={48} rx={5} fill={soft} stroke={c} strokeWidth={2.2} />
      <T x={50 + used * 1.9} y={y + 30} size={16} bold color={c}>
        {used > 50 ? `${used} % mueve el coche` : `${used} %`}
      </T>
      <T x={50 + used * 1.9 + 190} y={y + 30} size={15} color={TPAL.stoneStroke}>
        {used > 50 ? "" : "calor perdido"}
      </T>
    </g>
  );
  return (
    <Lienzo label={beat === 0 ? "Un motor de gasolina aprovecha el 30 por ciento" : "Uno eléctrico aprovecha el 85 por ciento"}>
      {() => (
        <>
          {row(82, "motor de gasolina", 30, TPAL.warn, TPAL.warnSoft)}
          {beat >= 1 && row(196, "motor eléctrico", 85, TPAL.ok, TPAL.okSoft)}
        </>
      )}
    </Lienzo>
  );
}

function CombineScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "En bici hasta la estación" : "En bici hasta la estación y en tren hasta la ciudad"}>
      {() => (
        <>
          <circle cx={56} cy={160} r={13} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2.4} />
          <T x={56} y={200} size={16} bold>
            casa
          </T>
          <Flecha x1={76} y1={160} x2={158} y2={160} width={4} color={TPAL.water} head={9} />
          <T x={116} y={140} size={16} bold color={TPAL.water}>
            bici
          </T>
          <circle cx={180} cy={160} r={13} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2.4} />
          <T x={180} y={200} size={16} bold>
            estación
          </T>
          {beat >= 1 && (
            <g>
              <Flecha x1={200} y1={160} x2={398} y2={160} width={4} color={TPAL.blueprint} head={9} />
              <T x={300} y={140} size={16} bold color={TPAL.blueprint}>
                tren
              </T>
              <circle cx={420} cy={160} r={13} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2.4} />
              <T x={420} y={200} size={16} bold>
                ciudad
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

/** Paradas del plano. */
const STOPS = [
  { name: "casa", x: 34, y: 216 },
  { name: "estación", x: 70, y: 154 },
  { name: "centro", x: 186, y: 96 },
  { name: "instituto", x: 208, y: 52 },
] as const;

function MapScene({ state, onChange }: { state: State; onChange: (trip: number[]) => void }) {
  const tested = state.checked;
  const res = checkTrip(state.trip);
  const gone = lostCar(state.trip);
  const m = Math.round(minutes(state.trip));
  const g = Math.round(grams(state.trip));
  const time = useTrialTime(tested);
  // El viajero avanza a 15 minutos por segundo y se para donde falta el coche.
  let left = time * 15;
  let leg = 0;
  const last = gone >= 0 ? gone : LEGS.length;
  while (leg < last && left >= legTime(leg, state.trip[leg])) {
    left -= legTime(leg, state.trip[leg]);
    leg += 1;
  }
  const f = leg < last ? left / legTime(leg, state.trip[leg]) : 0;
  const a = STOPS[leg];
  const b = STOPS[Math.min(leg + 1, 3)];
  return (
    <Lienzo label={LEGS.map((l, k) => `${l.name}, ${MODES[state.trip[k]].name}`).join("; ")}>
      {() => (
        <>
          {LEGS.map((l, k) => {
            const p = STOPS[k];
            const r = STOPS[k + 1];
            const mode = MODES[state.trip[k]];
            const lost = tested && gone === k;
            return (
              <g key={l.name} pointerEvents="none">
                <line x1={p.x} y1={p.y} x2={r.x} y2={r.y} stroke={lost ? TPAL.steelDark : mode.color} strokeWidth={5} strokeDasharray={lost ? "3 8" : undefined} strokeLinecap="round" />
                <T x={(p.x + r.x) / 2 + (k === 1 ? 16 : 14)} y={(p.y + r.y) / 2 + (k === 1 ? 24 : 9)} size={13} bold anchor="start" color={mode.color}>
                  {k === 2 ? mode.name : `${mode.name}; ${l.km} km`}
                </T>
              </g>
            );
          })}
          <T x={182} y={78} size={13} bold anchor="end" color={TPAL.muted}>
            1 km
          </T>
          {STOPS.map((s, k) => (
            <g key={s.name} pointerEvents="none">
              <circle cx={s.x} cy={s.y} r={8} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2.2} />
              <T x={k === 0 ? s.x : k === 3 ? s.x - 2 : s.x - 14} y={k === 0 ? s.y + 23 : k === 3 ? s.y - 15 : s.y + (k === 1 ? -10 : 3)} size={13} bold anchor={k === 0 || k === 3 ? "middle" : "end"}>
                {s.name}
              </T>
            </g>
          ))}
          {tested && <circle cx={q(a.x + (b.x - a.x) * f)} cy={q(a.y + (b.y - a.y) * f)} r={6} fill={res.ok ? TPAL.ok : TPAL.warn} stroke="#ffffff" strokeWidth={1.8} pointerEvents="none" />}
          {tested && <Badge x={122} y={274} text={res.ok ? "a tiempo y con poco CO₂" : gone >= 0 ? "aquí no hay coche" : m > MAX_MIN ? "llegas tarde" : "demasiado CO₂"} tone={res.ok ? "ok" : "warn"} />}

          {LEGS.map((l, k) => (
            <g key={l.name}>
              <Caption x={256} y={36 + k * 52} text={l.name.replace(/^(de|del) /, "")} />
              {l.modes.map((v, i) => {
                const w = l.modes.length === 5 ? 39 : 49;
                return <Chip key={v} x={256 + i * (w + (l.modes.length === 5 ? 3 : 4))} y={42 + k * 52} w={w} text={MODES[v].name} label={`${l.name}: ${MODES[v].name}`} active={state.trip[k] === v} onPress={() => onChange(state.trip.map((o, j) => (j === k ? v : o)))} />;
              })}
            </g>
          ))}
          <Caption x={256} y={196} text="Prueba" />
          <SpecRow x={256} y={202} w={208} label="viaje posible" value={tested ? (gone >= 0 ? "no" : "sí") : "sin probar"} status={!tested ? "pending" : gone >= 0 ? "fail" : "ok"} />
          <SpecRow x={256} y={229} w={208} label={`tarda ≤ ${MAX_MIN} min`} value={tested && gone < 0 ? `${m} min` : "sin probar"} status={!tested || gone >= 0 ? "pending" : m <= MAX_MIN ? "ok" : "fail"} />
          <SpecRow x={256} y={256} w={208} label={`emite ≤ ${MAX_CO2} g`} value={tested && gone < 0 ? `${g} g` : "sin probar"} status={!tested || gone >= 0 ? "pending" : g <= MAX_CO2 ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L56Transporte() {
  const [state, setState] = useNotebookState("tec3-56", INITIAL, validate);
  const result = state.checked ? checkTrip(state.trip) : null;
  const pages: NotebookPage[] = [
    { title: "Cuánto emite cada viaje", beats: 2, tutor: { say: ["Son valores medios. Un autobús lleno emite mucho menos por persona que uno vacío."], doubts: [{ id: "tren", label: "¿Por qué el tren emite tan poco?", message: "Porque lleva a muchas personas a la vez, sus ruedas de acero rozan poco y suele funcionar con electricidad." }] } },
    { title: "Gasolina o electricidad", beats: 2, tutor: { say: ["Fabricar la batería también emite. El eléctrico lo compensa con los kilómetros."], doubts: [{ id: "limpio", label: "¿Un coche eléctrico no contamina?", message: "No echa humo por donde pasa. Sus emisiones dependen de cómo se produzca la electricidad con que se carga." }] } },
    { title: "Combinar medios", beats: 2, tutor: { say: ["En Asturias, el tren de cercanías une muchos pueblos con las ciudades."] } },
    { title: "Planea el viaje al instituto", done: result?.ok === true, tutor: { say: ["Empieza por el tramo largo: es el que más pesa."], doubts: [{ id: "pista", label: "Dame una pista", message: "En 10 km, el tren es el más rápido y emite poco. Después, mira qué te deja llegar a la estación a tiempo." }] } },
  ];
  return (
    <Notebook lessonId="tec3-56" title="Movilidad sostenible" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; emisiones"
              title="Cuánto emite cada viaje"
              beat={beat}
              steps={[
                <p key="a">Las emisiones de un viaje se comparan por persona y kilómetro.</p>,
                <div key="b">
                  <p>Al compartir coche, se reparten entre los ocupantes:</p>
                  <Formula tex={String.raw`\dfrac{170}{4} = 42{,}5\ \text{g}`} />
                </div>,
              ]}
            >
              <GramsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; motores"
              title="Gasolina o electricidad"
              beat={beat}
              steps={[
                <p key="a">Un motor de gasolina aprovecha alrededor del 30&nbsp;% de la energía. El resto se pierde en calor.</p>,
                <p key="b">Uno <strong>eléctrico</strong> aprovecha en torno al 85&nbsp;% y no emite gases al circular.</p>,
              ]}
            >
              <MotorScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; intermodalidad"
              title="Combinar medios"
              beat={beat}
              steps={[
                <p key="a">Para distancias cortas, caminar o ir en bici no emite nada.</p>,
                <div key="b">
                  <p>Para las largas se combinan con el transporte público. Es la <strong>intermodalidad</strong>.</p>
                  <Note tone="blue">Cada medio se usa en el tramo que mejor resuelve.</Note>
                </div>,
              ]}
            >
              <CombineScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="combinar medios"
            title="Planea el viaje al instituto"
            lead={<>Llega en {MAX_MIN}&nbsp;minutos como máximo, sin emitir más de {MAX_CO2}&nbsp;g de CO₂.</>}
            hint="Elige cómo viajas en cada tramo. Hay bicis públicas en todas las paradas; el coche sale de casa y aparcar lleva 10 minutos."
            action="Hacer el viaje"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <MapScene state={state} onChange={(trip) => setState({ trip, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
