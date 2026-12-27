"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Gear } from "../tec1/mecanismos";
import { ChallengeSheet, Lienzo, T, TheorySheet, Turn, index } from "./hoja";
import { PowerFlow } from "./mecanica";
import { Caption, Press, SpecRow, TrayCard, n } from "./piezas";

/** Tecnología 3.º ESO · 03 Mecanismos y máquinas · 5. Potencia, par y rendimiento. */

export const INPUT = 1000;
export const INPUT_RPM = 1500;
export const GOAL_RPM = 25;
export const GOAL_WATTS = 800;
/** Par con el que la correa empieza a resbalar, en N·m. */
export const BELT_LIMIT = 60;
/** Etapas de la bandeja: relación y rendimiento orientativo. */
export const STAGES = [
  { name: "Engranajes 4:1", i: 4, eta: 0.95, color: "#93c5fd" },
  { name: "Engranajes 5:1", i: 5, eta: 0.95, color: "#60a5fa" },
  { name: "Cadena 3:1", i: 3, eta: 0.93, color: "#cbd5e1" },
  { name: "Correa 3:1", i: 3, eta: 0.9, color: "#fcd34d" },
  { name: "Sinfín 60:1", i: 60, eta: 0.5, color: "#fdba74" },
] as const;
const BELT = 3;

export const torqueOf = (watts: number, rpm: number) => (watts * 60) / (2 * Math.PI * rpm);

/** Potencia y velocidad tras cada puesto (−1 = vacío) y, si la correa resbala, el puesto y el par que recibe. */
export function runChain(slots: number[]) {
  const watts = [INPUT];
  const rpm = [INPUT_RPM];
  let slip: { slot: number; torque: number } | null = null;
  slots.forEach((s, k) => {
    const w = watts[watts.length - 1];
    const r = rpm[rpm.length - 1];
    if (s === BELT && !slip && torqueOf(w, r) > BELT_LIMIT) slip = { slot: k, torque: Math.round(torqueOf(w, r)) };
    watts.push(s < 0 ? w : Math.round(w * STAGES[s].eta * 10) / 10);
    rpm.push(s < 0 ? r : Math.round((r / STAGES[s].i) * 100) / 100);
  });
  return { watts, rpm, slip: slip as { slot: number; torque: number } | null, outW: Math.round(watts[watts.length - 1]), outRpm: rpm[rpm.length - 1] };
}

export function checkChain(slots: number[]) {
  const r = runChain(slots);
  if (slots.every((s) => s < 0)) return { ok: false, message: `El tambor va unido al motor y gira a ${INPUT_RPM} rpm: el hormigón sale despedido. Hay que reducir.` };
  if (r.slip) return { ok: false, message: `La correa del puesto ${r.slip.slot + 1} resbala: ahí el eje va lento y le llegan ${r.slip.torque} N·m; aguanta ${BELT_LIMIT}. Colócala más cerca del motor.` };
  if (Math.abs(r.outRpm - GOAL_RPM) > 0.5) return { ok: false, message: `El tambor gira a ${n(r.outRpm, 1)} rpm y debe hacerlo a ${GOAL_RPM}. La reducción total es ${n(INPUT_RPM / r.outRpm, 1)} y hace falta 60.` };
  if (r.outW < GOAL_WATTS) return { ok: false, message: `Gira a ${GOAL_RPM} rpm, pero solo llegan ${r.outW} W de ${INPUT}: el resto calienta el mecanismo. Busca etapas que pierdan menos.` };
  return { ok: true, message: `El tambor gira a ${GOAL_RPM} rpm y recibe ${r.outW} W: el rendimiento total es del ${n((r.outW / INPUT) * 100, 1)} %.` };
}

type State = { slots: number[]; tool: number; checked: boolean };
const INITIAL: State = { slots: [-1, -1, -1], tool: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const p = Array.isArray(s.slots) ? s.slots : [];
  return { slots: INITIAL.slots.map((_, k) => index(p[k], STAGES.length, -1)), tool: index(s.tool, STAGES.length, 0), checked: s.checked === true };
};

function PowerScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  const shafts = [
    { y: 84, r: 22, m: "2 N·m", v: "3000 rpm", w: t * 8, c: TPAL.blueprint },
    { y: 208, r: 50, m: "20 N·m", v: "300 rpm", w: t * 0.8, c: TPAL.accent },
  ];
  return (
    <Lienzo label="Dos ejes con la misma potencia: uno rápido con poco par y otro lento con mucho par">
      {() => (
        <>
          {shafts.map((s, k) =>
            beat >= k ? (
              <g key={s.y}>
                <Gear cx={96} cy={s.y} z={k ? 25 : 11} m={4} angle={s.w} color={s.c} />
                <Turn cx={96} cy={s.y} r={s.r + 12} from={-50} to={30} color={s.c} />
                <T x={200} y={s.y - 6} size={17} bold anchor="start" color={s.c}>
                  {s.m}
                </T>
                <T x={200} y={s.y + 18} size={15} anchor="start">
                  {s.v}
                </T>
                <Badge x={392} y={s.y} text="628 W" tone={k ? "accent" : "blue"} />
              </g>
            ) : null,
          )}
          {beat >= 2 && <Badge x={240} y={292} text="diez veces más par; diez veces más despacio" tone="ok" />}
        </>
      )}
    </Lienzo>
  );
}

function LossScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="De 1000 W que entran, 900 salen y 100 se pierden en calor">
      {() => (
        <>
          <PowerFlow x={100} y={90} w={280} h={110} watts={[1000, 900]} full={1000} shown={beat >= 1 ? 1 : 0} />
          {beat < 1 && <rect x={100} y={90} width={150} height={110} fill="#93c5fd" />}
          <T x={92} y={150} size={15} bold anchor="end" color={TPAL.blueprintDark}>
            1000 W
          </T>
          <T x={92} y={170} size={12.5} anchor="end" color={TPAL.muted}>
            entran
          </T>
          {beat >= 1 && (
            <g>
              <T x={388} y={138} size={15} bold anchor="start" color={TPAL.ok}>
                900 W
              </T>
              <T x={388} y={158} size={12.5} anchor="start" color={TPAL.muted}>
                útiles
              </T>
              <T x={262} y={252} size={14} bold color={TPAL.warn}>
                100 W en calor
              </T>
            </g>
          )}
          {beat >= 2 && <Badge x={240} y={290} text="rendimiento; 90 %" tone="ok" />}
        </>
      )}
    </Lienzo>
  );
}

function ProductScene({ beat }: { beat: number }) {
  const w = [1000, 900, 720, 684];
  const eta = ["90 %", "80 %", "95 %"];
  return (
    <Lienzo label="Tres etapas con rendimientos del 90, 80 y 95 por ciento dejan 684 de 1000 W">
      {() => (
        <>
          <PowerFlow x={60} y={96} w={360} h={110} watts={w} full={1000} shown={beat + 1} />
          {eta.map((e, k) =>
            beat >= k ? (
              <g key={e}>
                <T x={120 + k * 120} y={62} size={15} bold color={TPAL.accent}>
                  {e}
                </T>
                <T x={98 + k * 120} y={140} size={14} bold color={TPAL.blueprintDark}>
                  {`${w[k]} W`}
                </T>
                {k > 0 && <line x1={60 + k * 120} x2={60 + k * 120} y1={76} y2={210} stroke={TPAL.muted} strokeDasharray="4 4" />}
              </g>
            ) : null,
          )}
          {beat >= 2 && (
            <T x={426} y={140} size={15} bold anchor="start" color={TPAL.ok}>
              684 W
            </T>
          )}
          {beat >= 2 && <Badge x={240} y={276} text="rendimiento total; 68,4 %" tone="ok" />}
        </>
      )}
    </Lienzo>
  );
}

function ImproveScene({ beat }: { beat: number }) {
  const rows = [
    ["Engranajes rectos", 95],
    ["Cadena", 93],
    ["Correa", 90],
    ["Sinfín de una entrada", 50],
  ] as const;
  return (
    <Lienzo label="Rendimiento orientativo de cuatro transmisiones">
      {() => (
        <>
          {rows.map(([name, v], k) => (
            <g key={name}>
              <T x={176} y={62 + k * 48} size={14} bold anchor="end">
                {name}
              </T>
              <rect x={188} y={42 + k * 48} width={230} height={28} rx={4} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={0.9} />
              <rect x={188} y={42 + k * 48} width={q(v * 2.3)} height={28} rx={4} fill="#86efac" stroke={TPAL.ok} strokeWidth={1.1} />
              <T x={200} y={61 + k * 48} size={14} bold anchor="start" color={TPAL.ok}>
                {`${v} %`}
              </T>
            </g>
          ))}
          {beat >= 1 && <Badge x={130} y={262} text="menos etapas" tone="ok" />}
          {beat >= 1 && <Badge x={240} y={262} text="engrasar" tone="ok" />}
          {beat >= 1 && <Badge x={352} y={262} text="rodamientos" tone="ok" />}
        </>
      )}
    </Lienzo>
  );
}

const SX = (k: number) => 92 + k * 100;

function MixerScene({ state, onChange }: { state: State; onChange: (s: Omit<State, "checked">) => void }) {
  const { slots, tool, checked } = state;
  const r = runChain(slots);
  const empty = slots.every((s) => s < 0);
  const run = checked && !r.slip;
  const t = useLiveClock(run, 1);
  const drum = t * (Math.min(r.outRpm, 200) / 60) * 360;
  const rpmOk = Math.abs(r.outRpm - GOAL_RPM) <= 0.5;
  const tap = (k: number) => onChange({ tool, slots: slots.map((s, i) => (i !== k ? s : s === tool ? -1 : tool)) });
  const st = (ok: boolean) => (!checked ? "pending" : ok ? "ok" : "fail") as "pending" | "ok" | "fail";
  return (
    <Lienzo label="Hormigonera: motor de 1000 W, tres puestos de transmisión y tambor">
      {(id) => (
        <>
          <line x1={60} x2={410} y1={64} y2={64} stroke={TPAL.steelStroke} strokeWidth={6} />
          <rect x={14} y={42} width={56} height={44} rx={5} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
          <T x={42} y={69} size={13} bold color="#ffffff">
            motor
          </T>
          {slots.map((s, k) => {
            const bad = checked && r.slip?.slot === k;
            return (
              <Press key={k} label={`puesto ${k + 1}: ${s < 0 ? "vacío" : STAGES[s].name}`} onPress={() => tap(k)}>
                <rect x={SX(k)} y={36} width={88} height={56} rx={7} fill={s < 0 ? "#ffffff" : STAGES[s].color} stroke={bad ? TPAL.warn : s < 0 ? TPAL.muted : TPAL.ink} strokeWidth={bad ? 2.6 : 1.3} strokeDasharray={s < 0 ? "5 4" : undefined} />
                <T x={SX(k) + 44} y={s < 0 ? 68 : 60} size={12.5} bold color={s < 0 ? TPAL.muted : TPAL.ink}>
                  {s < 0 ? `puesto ${k + 1}` : STAGES[s].name.split(" ")[0]}
                </T>
                {s >= 0 && (
                  <T x={SX(k) + 44} y={78} size={13} bold>
                    {STAGES[s].name.split(" ")[1]}
                  </T>
                )}
              </Press>
            );
          })}
          <g transform={`rotate(${q(drum)} 430 64)`}>
            <circle cx={430} cy={64} r={34} fill={`url(#${id}-copper)`} stroke={TPAL.copperDark} strokeWidth={1.6} />
            {[0, 120, 240].map((a) => (
              <line key={a} x1={430} y1={64} x2={q(430 + 28 * Math.cos((a * Math.PI) / 180))} y2={q(64 + 28 * Math.sin((a * Math.PI) / 180))} stroke={TPAL.copperDark} strokeWidth={4} strokeLinecap="round" />
            ))}
          </g>
          {run && !empty && (
            <g>
              <PowerFlow x={86} y={112} w={300} h={34} watts={r.watts} full={INPUT} />
              <T x={78} y={134} size={12} bold anchor="end" color={TPAL.blueprintDark}>
                1000 W
              </T>
              <T x={394} y={134} size={12} bold anchor="start" color={r.outW >= GOAL_WATTS ? TPAL.ok : TPAL.warn}>
                {`${r.outW} W`}
              </T>
            </g>
          )}
          {checked && r.slip && <Badge x={SX(r.slip.slot) + 44} y={128} text="la correa resbala" tone="warn" />}
          {!checked && (
            <T x={240} y={132} size={12.5} color={TPAL.muted}>
              al arrancar verás cuánta potencia llega al tambor
            </T>
          )}

          <Caption x={14} y={194} text="Etapa que vas a colocar" />
          {STAGES.map((s, k) => (
            <TrayCard key={s.name} x={14 + (k % 2) * 124} y={200 + Math.floor(k / 2) * 36} w={120} h={33} title={s.name} sub={`rendimiento ${Math.round(s.eta * 100)} %`} swatch={s.color} active={tool === k} label={`etapa: ${s.name}`} onPress={() => onChange({ slots, tool: k })} />
          ))}
          <SpecRow x={270} y={200} w={196} label={`tambor a ${GOAL_RPM} rpm`} value={checked ? (r.slip ? "parado" : `${n(r.outRpm, 1)}`) : "sin probar"} status={st(!r.slip && rpmOk)} />
          <SpecRow x={270} y={228} w={196} label={`llegan ${GOAL_WATTS} W`} value={checked ? (r.slip ? "0 W" : `${r.outW} W`) : "sin probar"} status={st(!r.slip && r.outW >= GOAL_WATTS)} />
          <SpecRow x={270} y={256} w={196} label="nada resbala" value={checked ? (r.slip ? "correa" : "bien") : "sin probar"} status={st(!r.slip)} />
          <T x={368} y={298} size={12} color={TPAL.muted}>
            {`la correa aguanta ${BELT_LIMIT} N·m`}
          </T>
        </>
      )}
    </Lienzo>
  );
}

export default function L17PotenciaRendimiento() {
  const [state, setState] = useNotebookState("tec3-17", INITIAL, validate);
  const result = state.checked ? checkChain(state.slots) : null;
  const pages: NotebookPage[] = [
    {
      title: "Girar fuerte o girar rápido",
      beats: 3,
      tutor: { say: ["Dos ejes muy distintos pueden dar la misma potencia."], doubts: [{ id: "60", label: "¿De dónde salen 2π y 60?", message: "Una vuelta son 2π radianes y un minuto, 60 segundos. Así se pasan las rpm a radianes por segundo." }] },
    },
    {
      title: "Lo que entra y lo que sale",
      beats: 3,
      tutor: { say: ["La energía no desaparece: se va en calor, y un poco en ruido y vibraciones."], doubts: [{ id: "cien", label: "¿Puede pasar del 100 %?", message: "No. Ninguna máquina entrega más energía de la que recibe, y siempre hay algo de rozamiento." }] },
    },
    { title: "Los rendimientos se multiplican", beats: 3, tutor: { say: ["Cada etapa pierde una parte de lo que le llega, no de los 1000 W del principio."] } },
    { title: "Cómo perder menos", beats: 2, tutor: { say: ["Son valores orientativos: dependen de la calidad, del engrase y de la carga."] } },
    {
      title: "Transmite la potencia a la hormigonera",
      done: result?.ok === true,
      tutor: { say: ["Pulsa un puesto para colocar la etapa elegida. Si vuelves a pulsar, se quita."], doubts: [{ id: "pista", label: "Dame una pista", message: "Hay que reducir 60 veces: busca relaciones cuyo producto sea 60. Si usas correa, ponla donde el eje aún gira deprisa." }] },
    },
  ];
  return (
    <Notebook lessonId="tec3-17" title="Potencia, par y rendimiento mecánico" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; potencia"
              title="Girar fuerte o girar rápido"
              beat={beat}
              steps={[
                <div key="a">
                  <p>La <strong>potencia</strong> de un eje une el par M y la velocidad n, en rpm:</p>
                  <Formula tex={String.raw`P = M \cdot \dfrac{2\pi n}{60} = 2 \cdot \dfrac{2\pi \cdot 3000}{60} \approx 628\ \text{W}`} />
                </div>,
                <p key="b">Otro eje gira diez veces más despacio, pero con diez veces más par. Da los mismos 628 W.</p>,
                <p key="c">Por eso un reductor no crea potencia: cambia velocidad por par.</p>,
              ]}
            >
              <PowerScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; rendimiento"
              title="Lo que entra y lo que sale"
              beat={beat}
              steps={[
                <p key="a">A un mecanismo le llegan 1000 W.</p>,
                <p key="b">El rozamiento convierte 100 W en calor. Quedan 900 W útiles.</p>,
                <div key="c">
                  <p>El <strong>rendimiento</strong> η es la parte que se aprovecha:</p>
                  <Formula tex={String.raw`\eta = \dfrac{P_{\text{útil}}}{P_{\text{entrada}}} = \dfrac{900}{1000} = 0{,}9`} />
                </div>,
              ]}
            >
              <LossScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; varias etapas"
              title="Los rendimientos se multiplican"
              beat={beat}
              steps={[
                <p key="a">La primera etapa deja pasar el 90 %: quedan 900 W.</p>,
                <p key="b">La segunda deja pasar el 80 % de esos 900 W: quedan 720 W.</p>,
                <div key="c">
                  <p>Con la tercera, el total es:</p>
                  <Formula tex={String.raw`0{,}9 \cdot 0{,}8 \cdot 0{,}95 = 0{,}684`} />
                </div>,
              ]}
            >
              <ProductScene beat={beat} />
            </TheorySheet>
          );
        if (page === 3)
          return (
            <TheorySheet
              eyebrow="Explicar; mejorar"
              title="Cómo perder menos"
              beat={beat}
              steps={[
                <p key="a">No todas las transmisiones rozan igual. El sinfín resbala sobre los dientes y pierde mucho más que unos engranajes rectos.</p>,
                <Note key="b" tone="blue">Quita las etapas que no hagan falta, engrasa los contactos y apoya los ejes en rodamientos.</Note>,
              ]}
            >
              <ImproveScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="transmitir potencia"
            title="Transmite la potencia a la hormigonera"
            lead={<>El motor da {INPUT} W a {INPUT_RPM} rpm. El tambor debe girar a {GOAL_RPM} rpm y recibir {GOAL_WATTS} W como mínimo.</>}
            hint="Elige una etapa de la bandeja y pulsa un puesto. Puedes dejar puestos vacíos."
            action="Arrancar"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <MixerScene state={state} onChange={(s) => setState({ ...s, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
