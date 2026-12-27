"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, DimLine, ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, Turn, index } from "./hoja";
import { Caption, Press, n } from "./piezas";

/** Tecnología 3.º ESO · 02 Materiales y procesos · 3. Mecanizado: torno, fresadora y taladro. */

export const SPEEDS = [250, 350, 500, 700] as const;
export const STOCK = 60;
/** Diámetros del eje escalonado, del plato a la punta. */
export const TARGET = [60, 40, 20] as const;
/** Cada pasada reduce el diámetro 10 mm (5 mm de profundidad). */
export const DEPTH = 10;
export const VC_MIN = 40;
export const VC_MAX = 65;
export const MAX_PASSES = 6;

/** Una pasada: la herramienta entra por la punta y llega hasta el tramo `to`, con la marcha `rpm`. */
export type Pass = { to: number; rpm: number };

/** Velocidad de corte en m/min. */
export const cutSpeed = (d: number, rpm: number) => Math.round(((Math.PI * d * rpm) / 1000) * 10) / 10;

/** Ejecuta las pasadas: diámetro de cada tramo al acabar y velocidad de corte de cada una. */
export function turn(passes: Pass[]) {
  const dia: number[] = TARGET.map(() => STOCK);
  const log = passes.map((p) => {
    const from = dia[p.to];
    const d = Math.max(0, from - DEPTH);
    for (let j = p.to; j < dia.length; j += 1) dia[j] = Math.min(dia[j], d);
    return { from, to: d, rpm: SPEEDS[p.rpm], vc: cutSpeed(from, SPEEDS[p.rpm]) };
  });
  return { dia, log };
}

export function checkShaft(passes: Pass[]) {
  const { dia, log } = turn(passes);
  if (passes.length === 0) return { ok: false, message: "La barra sigue entera. Pulsa un tramo para dar la primera pasada." };
  const thin = dia.findIndex((d, k) => d < TARGET[k]);
  if (thin >= 0) return { ok: false, message: `El tramo ${thin + 1} ha quedado en ${dia[thin]} mm y debía medir ${TARGET[thin]} mm. El material arrancado no se recupera: deshaz esa pasada.` };
  const burnt = log.findIndex((l) => l.vc > VC_MAX);
  if (burnt >= 0) return { ok: false, message: `En la pasada ${burnt + 1} el borde de ${log[burnt].from} mm iba a ${n(log[burnt].vc, 1)} m/min: la herramienta se quema por encima de ${VC_MAX}. Con más diámetro hacen falta menos rpm.` };
  const rough = log.findIndex((l) => l.vc < VC_MIN);
  if (rough >= 0) return { ok: false, message: `La pasada ${rough + 1} iba a ${n(log[rough].vc, 1)} m/min y deja la superficie rugosa: no llega a ${VC_MIN}. Al bajar el diámetro hay que subir las rpm.` };
  const thick = dia.findIndex((d, k) => d > TARGET[k]);
  if (thick >= 0) return { ok: false, message: `Las pasadas van a buena velocidad, pero el tramo ${thick + 1} mide ${dia[thick]} mm y debe medir ${TARGET[thick]} mm.` };
  return { ok: true, message: `Eje terminado: ${TARGET.join("; ")} mm en ${passes.length} pasadas. Has subido las rpm al bajar el diámetro para mantener la velocidad de corte.` };
}

type State = { passes: Pass[]; rpm: number; checked: boolean };
const INITIAL: State = { passes: [], rpm: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const passes = Array.isArray(s.passes) ? s.passes.slice(0, MAX_PASSES).map((p) => ({ to: index(p?.to, 3, 2), rpm: index(p?.rpm, SPEEDS.length, 0) })) : [];
  return { passes, rpm: index(s.rpm, SPEEDS.length, 0), checked: s.checked === true };
};

function MachinesScene({ beat }: { beat: number }) {
  const rows = [
    { name: "Torno", turns: "gira la pieza", makes: "ejes; roscas; conos" },
    { name: "Fresadora", turns: "gira la herramienta", makes: "planos; ranuras; huecos" },
    { name: "Taladro", turns: "gira y baja la broca", makes: "agujeros" },
  ];
  return (
    <Lienzo label="Torno, fresadora y taladro: qué gira en cada máquina y qué formas consigue">
      {(id) => (
        <>
          {rows.map((r, k) => (
            <g key={r.name} opacity={beat >= k ? 1 : 0.12}>
              <T x={84 + k * 156} y={46} size={16} bold color={TPAL.blueprintDark}>
                {r.name}
              </T>
              <T x={84 + k * 156} y={252} size={12.5} bold color={TPAL.accent}>
                {r.turns}
              </T>
              <T x={84 + k * 156} y={274} size={12} color={TPAL.muted}>
                {r.makes}
              </T>
            </g>
          ))}
          <rect x={20} y={104} width={26} height={76} rx={2} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
          <rect x={46} y={122} width={50} height={40} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} />
          <rect x={96} y={130} width={42} height={24} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} />
          <path d="M92,190 L98,163 L108,190 Z" fill={TPAL.copperMid} stroke={TPAL.copperDark} />
          <Turn cx={72} cy={142} r={42} from={-130} to={-50} />
          <ForceArrow x1={112} y1={200} x2={78} y2={200} color={TPAL.blueprint} width={2} />
          {beat >= 1 && (
            <g>
              <rect x={229} y={76} width={22} height={34} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
              <path d="M224,110 h32 v34 h-32 Z M232,110 l-6,34 M242,110 l-6,34 M252,110 l-6,34" fill={TPAL.copperLight} stroke={TPAL.copperDark} />
              <path d="M176,132 H224 V144 H256 V132 H304 V186 H176 Z" fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} />
              <path d="M262,92 a26,8 0 0 1 -44,0" fill="none" stroke={TPAL.accent} strokeWidth={2} />
              <path d="M214,86 l1,10 l8,-5 Z" fill={TPAL.accent} />
              <ForceArrow x1={214} y1={204} x2={266} y2={204} color={TPAL.blueprint} width={2} />
            </g>
          )}
          {beat >= 2 && (
            <g>
              <rect x={384} y={66} width={24} height={24} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
              <path d="M389,90 H403 V154 L396,162 L389,154 Z M389,104 l14,-8 M389,120 l14,-8 M389,136 l14,-8 M389,152 l14,-8" fill={TPAL.steelLight} stroke={TPAL.steelStroke} />
              <path d="M340,140 H387 V156 L396,166 L405,156 V140 H452 V186 H340 Z" fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} />
              <ForceArrow x1={424} y1={88} x2={424} y2={126} color={TPAL.blueprint} width={2} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function CutSpeedScene({ beat }: { beat: number }) {
  const bars = [
    { d: 60, x: 132, r: 76 },
    { d: 30, x: 356, r: 38 },
  ];
  return (
    <Lienzo label="A las mismas revoluciones, el borde de una barra más gruesa va más deprisa">
      {(id) => (
        <>
          <Caption x={240} y={30} text="Los dos giran a 350 rpm" anchor="middle" />
          {bars.map((b, k) =>
            beat >= k ? (
              <g key={b.d}>
                <circle cx={b.x} cy={142} r={b.r} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.5} />
                <circle cx={b.x} cy={142} r={3} fill={TPAL.ink} />
                <line x1={b.x - b.r} x2={b.x + b.r} y1={142} y2={142} stroke={TPAL.blueprint} strokeDasharray="6 3" />
                <T x={b.x} y={142 + b.r + 16} size={13} bold color={TPAL.blueprint}>
                  {`D = ${b.d} mm`}
                </T>
                <ForceArrow x1={b.x} y1={142 - b.r} x2={b.x + b.r * 1.15} y2={142 - b.r} color={TPAL.warn} width={3} />
                <Badge x={b.x} y={256} text={`borde a ${n(cutSpeed(b.d, 350), 0)} m/min`} tone={k ? "blue" : "warn"} />
              </g>
            ) : null,
          )}
          {beat >= 2 && <Badge x={240} y={292} text="mitad de diámetro; doble de rpm para la misma velocidad" tone="accent" />}
        </>
      )}
    </Lienzo>
  );
}

function FeedScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Una pasada de 100 mm avanzando 0,2 mm en cada vuelta">
      {(id) => (
        <>
          <rect x={30} y={84} width={34} height={112} rx={3} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
          <rect x={64} y={106} width={150} height={68} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} />
          <rect x={214} y={114} width={200} height={52} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} />
          {Array.from({ length: 19 }, (_, k) => (
            <line key={k} x1={224 + k * 10} x2={220 + k * 10} y1={114} y2={166} stroke={TPAL.steelStroke} strokeWidth={0.8} strokeOpacity={0.6} />
          ))}
          <path d="M206,214 L214,167 L228,214 Z" fill={TPAL.copperMid} stroke={TPAL.copperDark} />
          <Turn cx={48} cy={140} r={74} from={-120} to={-60} />
          <ForceArrow x1={300} y1={206} x2={240} y2={206} color={TPAL.blueprint} />
          <T x={310} y={210} size={12} anchor="start" color={TPAL.blueprint}>
            avance; 0,2 mm por vuelta
          </T>
          <DimLine x1={214} y1={114} x2={414} y2={114} label="100 mm" offset={-26} />
          {beat >= 1 && <Badge x={240} y={262} text="500 vueltas × 0,2 mm = 100 mm; 1 minuto a 500 rpm" tone="ok" />}
        </>
      )}
    </Lienzo>
  );
}

function SafetyScene({ beat }: { beat: number }) {
  const notes = [
    { x: 92, y: 40, text: "llave fuera del plato" },
    { x: 354, y: 40, text: "gafas; pelo recogido; sin anillos" },
    { x: 340, y: 276, text: "refrigerante sobre el corte" },
  ];
  return (
    <Lienzo label="Torno preparado para trabajar con seguridad">
      {(id) => (
        <>
          <rect x={34} y={80} width={60} height={140} rx={4} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.4} />
          <rect x={94} y={100} width={30} height={100} rx={3} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
          <rect x={124} y={124} width={186} height={52} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} />
          <path d="M310,150 L334,138 H400 V162 H334 Z" fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
          <rect x={34} y={226} width={410} height={16} rx={2} fill={`url(#${id}-steel-dark)`} stroke={TPAL.steelStroke} />
          <path d="M212,226 L218,177 L232,226 Z" fill={TPAL.copperMid} stroke={TPAL.copperDark} />
          <g>
            <path d="M104,96 V70 M94,70 H114" stroke={TPAL.warn} strokeWidth={4} strokeLinecap="round" opacity={0.35} strokeDasharray="5 5" />
          </g>
          {beat >= 1 && (
            <g>
              <path d="M174,96 H262 V200 H174 Z" fill="#bae6fd" fillOpacity={0.35} stroke={TPAL.water} strokeWidth={1.4} />
              <T x={218} y={90} size={12} bold color={TPAL.water}>
                pantalla
              </T>
            </g>
          )}
          {beat >= 2 && <path d="M268,72 V104 Q268,150 236,172" fill="none" stroke={TPAL.water} strokeWidth={4} strokeLinecap="round" />}
          {notes.map((t, k) => (beat >= k ? <Badge key={t.text} x={t.x} y={t.y} text={t.text} tone={k === 2 ? "blue" : "accent"} /> : null))}
        </>
      )}
    </Lienzo>
  );
}

const SEG_X = [58, 126, 194] as const;
const SEG_W = 68;
const AXIS = 128;
const PXMM = 1.5;

function LatheScene({ state, onChange }: { state: State; onChange: (s: Omit<State, "checked">) => void }) {
  const { dia, log } = turn(state.passes);
  const tested = state.checked;
  const full = state.passes.length >= MAX_PASSES;
  const tip = Math.max(...TARGET) * PXMM;
  return (
    <Lienzo label={`Torno con una barra de tramos de ${dia.join(", ")} mm de diámetro`}>
      {(id) => (
        <>
          <rect x={18} y={AXIS - 62} width={40} height={124} rx={4} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
          <Turn cx={38} cy={AXIS} r={76} from={-112} to={-68} />
          {SEG_X.map((x, k) => {
            const h = dia[k] * PXMM;
            const bad = tested && dia[k] < TARGET[k];
            return (
              <Press key={k} label={`tramo ${k + 1}: ${dia[k]} mm; pasada hasta aquí`} disabled={full || dia[k] <= DEPTH} onPress={() => onChange({ passes: [...state.passes, { to: k, rpm: state.rpm }], rpm: state.rpm })}>
                <rect x={x} y={q(AXIS - tip / 2 - 6)} width={SEG_W} height={tip + 12} fill="transparent" />
                <rect x={x} y={q(AXIS - h / 2)} width={SEG_W} height={h} fill={`url(#${id}-steel)`} stroke={bad ? TPAL.warn : TPAL.steelStroke} strokeWidth={bad ? 2.2 : 1.3} />
                {tested && log.some((l, j) => l.vc < VC_MIN && state.passes[j].to <= k && l.to === dia[k]) && <path d={`M${x + 4},${q(AXIS - h / 2 + 3)} ${"l5,4 l5,-4 ".repeat(6)}`} fill="none" stroke={TPAL.warn} strokeWidth={1.2} />}
              </Press>
            );
          })}
          <line x1={10} x2={274} y1={AXIS} y2={AXIS} stroke={TPAL.muted} strokeWidth={0.8} strokeDasharray="12 3 2 3" pointerEvents="none" />
          <g pointerEvents="none" fill="none" stroke={TPAL.blueprint} strokeWidth={1.6} strokeDasharray="5 4">
            {TARGET.map((d, k) => (
              <rect key={k} x={SEG_X[k]} y={q(AXIS - (d * PXMM) / 2)} width={SEG_W} height={d * PXMM} />
            ))}
          </g>
          {TARGET.map((d, k) => (
            <T key={k} x={SEG_X[k] + SEG_W / 2} y={AXIS + 66} size={12} bold color={tested ? (dia[k] === d ? TPAL.ok : TPAL.warn) : TPAL.blueprint}>
              {tested ? `Ø ${dia[k]} mm` : `plano Ø ${d}`}
            </T>
          ))}
          <path d={`M266,${AXIS + 54} L262,${AXIS + 30} L276,${AXIS + 40} V${AXIS + 54} Z`} fill={tested && log.some((l) => l.vc > VC_MAX) ? "#ef4444" : TPAL.copperMid} stroke={TPAL.copperDark} />
          <ForceArrow x1={284} y1={26} x2={226} y2={26} color={TPAL.muted} width={1.8} />
          <T x={218} y={30} size={12} anchor="end" color={TPAL.muted}>
            la herramienta entra por la punta
          </T>

          <Caption x={18} y={224} text="Marcha del torno; rpm" />
          {SPEEDS.map((v, k) => (
            <Chip key={v} x={18 + k * 65} y={230} w={60} h={26} text={String(v)} label={`marcha: ${v} rpm`} active={state.rpm === k} onPress={() => onChange({ passes: state.passes, rpm: k })} />
          ))}
          <T x={18} y={282} size={12.5} bold anchor="start" color={TPAL.accent}>
            {`Herramienta para este acero; de ${VC_MIN} a ${VC_MAX} m/min`}
          </T>

          <Caption x={300} y={52} text="Pasadas; diámetros en mm" />
          {Array.from({ length: MAX_PASSES }, (_, k) => {
            const l = log[k];
            const bad = tested && l && (l.vc > VC_MAX || l.vc < VC_MIN);
            const color = !l ? TPAL.panelBorder : !tested ? TPAL.blueprint : bad ? TPAL.warn : TPAL.ok;
            return (
              <g key={k}>
                <rect x={300} y={58 + k * 27} width={164} height={23} rx={5} fill="#ffffff" stroke={color} strokeWidth={1.2} strokeDasharray={l ? undefined : "4 3"} />
                {l && (
                  <>
                    <T x={308} y={74 + k * 27} size={11.5} anchor="start">
                      {`${l.from} → ${l.to}; ${l.rpm} rpm`}
                    </T>
                    {tested && (
                      <T x={458} y={74 + k * 27} size={11.5} bold anchor="end" color={color}>
                        {`${n(l.vc, 0)} m/min`}
                      </T>
                    )}
                  </>
                )}
              </g>
            );
          })}
          <Press label="deshacer la última pasada" disabled={state.passes.length === 0} onPress={() => onChange({ passes: state.passes.slice(0, -1), rpm: state.rpm })}>
            <rect x={300} y={230} width={164} height={26} rx={6} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.3} />
            <T x={382} y={247} size={12} bold color={TPAL.accent}>
              deshacer la última
            </T>
          </Press>
        </>
      )}
    </Lienzo>
  );
}

export default function L08Mecanizado() {
  const [state, setState] = useNotebookState("tec3-08", INITIAL, validate);
  const result = state.checked ? checkShaft(state.passes) : null;

  const pages: NotebookPage[] = [
    {
      title: "Quién gira en cada máquina",
      beats: 3,
      tutor: {
        say: ["Para distinguirlas, mira qué gira: la pieza o la herramienta."],
        doubts: [{ id: "cnc", label: "¿Y las máquinas CNC?", message: "Son las mismas máquinas, pero siguen un programa con las coordenadas de cada movimiento. Las verás en la lección de fabricación digital." }],
      },
    },
    {
      title: "La velocidad de corte",
      beats: 3,
      tutor: {
        say: ["Lo que calienta la herramienta es la velocidad del borde, no las rpm."],
        doubts: [{ id: "mil", label: "¿Por qué se divide entre 1000?", message: "El diámetro está en milímetros y la velocidad se da en metros por minuto: 1 m son 1000 mm." }],
      },
    },
    { title: "Lo que tarda una pasada", beats: 2, tutor: { say: ["Un avance pequeño deja mejor acabado, pero tarda más."] } },
    { title: "Trabajar sin riesgos", beats: 3, tutor: { say: ["Las máquinas se usan con permiso y supervisión."] } },
    {
      title: "Tornea un eje escalonado",
      done: result?.ok === true,
      tutor: {
        say: ["Pulsa un tramo: la herramienta entra por la punta y rebaja 10 mm de diámetro hasta ese tramo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El tramo central baja de 60 a 40 y la punta de 60 a 20. Antes de cada pasada, calcula π · D · n / 1000 con el diámetro que vas a cortar." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec3-08" title="Mecanizado: torno, fresadora y taladro" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; arrancar viruta"
              title="Quién gira en cada máquina"
              beat={beat}
              steps={[
                <p key="a">En el <strong>torno</strong> gira la pieza y la herramienta se desplaza. Salen formas redondas.</p>,
                <p key="b">En la <strong>fresadora</strong> gira la herramienta y la pieza se mueve en la mesa. Salen caras planas y ranuras.</p>,
                <p key="c">En el <strong>taladro</strong> la broca gira y avanza a la vez.</p>,
              ]}
            >
              <MachinesScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; velocidad"
              title="La velocidad de corte"
              beat={beat}
              steps={[
                <div key="a">
                  <p>Es la velocidad con la que el borde pasa por el filo. Con D en mm y n en rpm, sale en m/min:</p>
                  <Formula tex={String.raw`V_c = \dfrac{\pi\, D\, n}{1000}`} />
                </div>,
                <p key="b">A las mismas rpm, el borde de una barra con la mitad de diámetro va a la mitad de velocidad.</p>,
                <div key="c">
                  <p>Cada material tiene su V<sub>c</sub>. Para taladrar acero a 60 m/min con una broca de 20 mm:</p>
                  <Formula tex={String.raw`n = \dfrac{1000 \cdot 60}{\pi \cdot 20} \approx 955\ \text{rpm}`} />
                </div>,
              ]}
            >
              <CutSpeedScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; avance"
              title="Lo que tarda una pasada"
              beat={beat}
              steps={[
                <p key="a">El <strong>avance</strong> f es lo que se desplaza la herramienta en cada vuelta de la pieza.</p>,
                <div key="b">
                  <p>El tiempo es la longitud entre lo que avanza por minuto:</p>
                  <Formula tex={String.raw`t = \dfrac{L}{f \cdot n} = \dfrac{100}{0{,}2 \cdot 500} = 1\ \text{min}`} />
                </div>,
              ]}
            >
              <FeedScene beat={beat} />
            </TheorySheet>
          );
        if (page === 3)
          return (
            <TheorySheet
              eyebrow="Explicar; seguridad"
              title="Trabajar sin riesgos"
              beat={beat}
              steps={[
                <p key="a">Antes de arrancar, la pieza queda bien sujeta y la <strong>llave se retira</strong> del plato: si gira con él, sale disparada.</p>,
                <p key="b">Gafas, pantalla y nada suelto que pueda engancharse. La viruta no se toca con la mano.</p>,
                <Note key="c" tone="blue">El refrigerante, o taladrina, enfría y lubrica: la herramienta dura más y el acabado mejora.</Note>,
              ]}
            >
              <SafetyScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="tornear"
            title="Tornea un eje escalonado"
            lead={<>Convierte una barra de {STOCK} mm en el eje del plano, con todas las pasadas entre {VC_MIN} y {VC_MAX} m/min.</>}
            hint="Elige la marcha y pulsa el tramo hasta el que llega la herramienta. Cada pasada baja 10 mm el diámetro."
            action="Medir el eje"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <LatheScene state={state} onChange={(s) => setState({ ...s, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
