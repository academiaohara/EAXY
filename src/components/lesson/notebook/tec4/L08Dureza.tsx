"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 02 Materiales y fabricación · 2. Dureza y tenacidad: Brinell y Charpy. */

/** Muestras sin nombre: dureza Brinell y energía absorbida al romperse (J). */
export const SAMPLES = [
  { tag: "A", name: "acero blando", hb: 120, k: 110 },
  { tag: "B", name: "acero templado", hb: 500, k: 8 },
  { tag: "C", name: "acero templado y revenido", hb: 300, k: 45 },
  { tag: "D", name: "fundición", hb: 200, k: 4 },
  { tag: "E", name: "acero aleado", hb: 260, k: 60 },
] as const;
export const LOADS = [500, 1500, 3000] as const;
export const HAMMERS = [3, 22] as const;
export const DROP = 1.4;
export const BALL = 10;
export const MIN_HB = 250;
export const MIN_K = 40;
/** Huella que se mide bien: entre 2,4 y 6 mm con bola de 10 mm. */
export const MARK: readonly [number, number] = [2.4, 6];
export type Test = { sample: number; load: number; hammer: number };
/** Diámetro de la huella (mm) que deja la bola. */
export const markOf = (t: Test) => {
  const deep = (2 * LOADS[t.load]) / (Math.PI * BALL * SAMPLES[t.sample].hb);
  return Math.sqrt(BALL ** 2 - (BALL - deep) ** 2);
};
export const readable = (t: Test) => markOf(t) >= MARK[0] && markOf(t) <= MARK[1];
export const energy = (t: Test) => HAMMERS[t.hammer] * 9.81 * DROP;
export const snaps = (t: Test) => energy(t) > SAMPLES[t.sample].k;
/** Altura a la que sube el péndulo después de romper la probeta. */
export const riseOf = (t: Test) => (snaps(t) ? DROP - SAMPLES[t.sample].k / (HAMMERS[t.hammer] * 9.81) : 0);

export function checkTest(t: Test) {
  const s = SAMPLES[t.sample];
  if (!readable(t)) return { ok: false, message: `La huella mide ${n(markOf(t), 1)} mm y es demasiado pequeña para medirla bien. Hace falta más carga.` };
  if (!snaps(t)) return { ok: false, message: `El péndulo lleva ${n(energy(t), 0)} J y se para sin romper la probeta. Usa uno más pesado para saber cuánto absorbe.` };
  if (s.hb < MIN_HB && s.k < MIN_K) return { ok: false, message: `La muestra ${s.tag} es ${s.name}: ni es bastante dura ni absorbe el golpe.` };
  if (s.hb < MIN_HB) return { ok: false, message: `La muestra ${s.tag} es ${s.name}. Aguanta los golpes, pero con ${s.hb} HB el filo se aplasta.` };
  if (s.k < MIN_K) return { ok: false, message: `La muestra ${s.tag} es ${s.name}. Es muy dura, pero solo absorbe ${s.k} J: el cincel saltaría al primer martillazo.` };
  return { ok: true, message: `La muestra ${s.tag} es ${s.name}: ${s.hb} HB y ${s.k} J. Corta sin aplastarse y no se parte.` };
}

type State = Test & { checked: boolean };
const INITIAL: State = { sample: 0, load: 0, hammer: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { sample: index(s.sample, 5, 0), load: index(s.load, 3, 0), hammer: index(s.hammer, 2, 0), checked: s.checked === true };
};

/** Bola apretada contra una pieza; `r` es el radio de la huella en px. */
function BallPress({ x, y, r, label }: { x: number; y: number; r: number; label?: string }) {
  const R = 34;
  const cy = y - Math.sqrt(R * R - r * r);
  return (
    <g pointerEvents="none">
      <path d={`M${x - 66},${y} H${q(x - r)} A${R},${R} 0 0 0 ${q(x + r)},${y} H${x + 66} V${y + 48} H${x - 66} Z`} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round" />
      <circle cx={x} cy={q(cy)} r={R - 1.5} fill="#e2e8f0" stroke={TPAL.ink} strokeWidth={2} />
      <Flecha x1={x} y1={cy - 72} x2={x} y2={cy - 40} color={TPAL.warn} width={3} />
      {label && (
        <T x={x} y={y + 74} size={17} bold>
          {label}
        </T>
      )}
    </g>
  );
}

/** Péndulo de Charpy: brazo desde (x, y) con `deg` grados desde la vertical. */
function Hammer({ x, y, len, deg, soft = false, r = 14 }: { x: number; y: number; len: number; deg: number; soft?: boolean; r?: number }) {
  const a = (deg * Math.PI) / 180;
  const px = x + len * Math.sin(a);
  const py = y + len * Math.cos(a);
  return (
    <g opacity={soft ? 0.35 : 1} pointerEvents="none">
      <path d={`M${x},${y} L${q(px)},${q(py)}`} stroke={TPAL.steelStroke} strokeWidth={3} strokeLinecap="round" />
      <circle cx={q(px)} cy={q(py)} r={r} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
      <circle cx={x} cy={y} r={4} fill={TPAL.ink} />
    </g>
  );
}

/** Probeta apoyada en y; rota, en dos trozos separados. */
function Probe({ x, y, w, h, broken }: { x: number; y: number; w: number; h: number; broken: boolean }) {
  return broken ? (
    <path d={`M${x - w * 1.3},${y} v${-h} h${w * 0.7} l${-w * 0.25},${h * 0.5} l${w * 0.2},${h * 0.5} Z M${x + w * 1.3},${y} v${-h} h${-w * 0.7} l${w * 0.25},${h * 0.5} l${-w * 0.2},${h * 0.5} Z`} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.8} strokeLinejoin="round" pointerEvents="none" />
  ) : (
    <rect x={x - w / 2} y={y - h} width={w} height={h} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={1.8} pointerEvents="none" />
  );
}

function BrinellScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una bola de acero aprieta la pieza y deja una huella" : "Con la misma carga, el material duro queda con una huella menor"}>
      {() => (
        <>
          <BallPress x={beat === 0 ? 240 : 130} y={190} r={28} label={beat === 0 ? undefined : "blando"} />
          {beat === 0 ? (
            <T x={240} y={264} size={17} bold color={TPAL.warn}>
              se mide la huella
            </T>
          ) : (
            <BallPress x={350} y={190} r={14} label="duro" />
          )}
        </>
      )}
    </Lienzo>
  );
}

function CharpyScene({ beat }: { beat: number }) {
  const [x, y, len] = [240, 60, 150];
  const drop = (h: number) => (Math.acos(1 - h / 1.6) * 180) / Math.PI;
  const yOf = (h: number) => y + len * Math.cos((drop(h) * Math.PI) / 180);
  return (
    <Lienzo label={beat === 0 ? "El péndulo cae desde 1,4 metros" : "Tras romper la probeta sube solo a 0,9 metros"}>
      {() => (
        <>
          <path d="M60,226 H420" stroke={TPAL.ink} strokeWidth={2.2} />
          <Probe x={240} y={225} w={16} h={16} broken={beat >= 1} />
          <Hammer x={x} y={y} len={len} deg={-drop(1.4)} soft={beat >= 1} />
          <T x={62} y={yOf(1.4) + 30} size={16} bold color={TPAL.blueprint}>
            1,4 m
          </T>
          {beat >= 1 && (
            <g>
              <Hammer x={x} y={y} len={len} deg={drop(0.9)} />
              <T x={418} y={yOf(0.9) + 5} size={16} bold color={TPAL.accent}>
                0,9 m
              </T>
            </g>
          )}
          <T x={240} y={252} size={16} bold color={TPAL.warn}>
            {beat === 0 ? "probeta" : "probeta rota"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function MapScene({ beat }: { beat: number }) {
  const dots = [
    { x: 330, y: 220, t: "vidrio", c: TPAL.warn },
    { x: 130, y: 90, t: "cobre", c: TPAL.blueprint },
    { x: 340, y: 100, t: "acero revenido", c: TPAL.ok },
  ];
  return (
    <Lienzo label={beat === 0 ? "El vidrio es duro y frágil; el cobre, blando y tenaz" : "Un acero revenido es duro y tenaz a la vez"}>
      {() => (
        <>
          <path d="M70,34 V256 H440" fill="none" stroke={TPAL.ink} strokeWidth={2.2} />
          <T x={82} y={42} size={15} anchor="start">
            tenacidad
          </T>
          <T x={412} y={280} size={15}>
            dureza
          </T>
          {dots.slice(0, beat + 2).map((d) => (
            <g key={d.t}>
              <circle cx={d.x} cy={d.y} r={9} fill={d.c} />
              <T x={d.x} y={d.y - 17} size={17} bold color={d.c}>
                {d.t}
              </T>
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function LabScene({ state, onChange }: { state: State; onChange: (t: Test) => void }) {
  const tested = state.checked;
  const t: Test = { sample: state.sample, load: state.load, hammer: state.hammer };
  const s = SAMPLES[t.sample];
  const res = checkTest(t);
  const d = markOf(t);
  const sees = tested && readable(t);
  const broke = tested && snaps(t);
  const deg = (h: number) => (Math.acos(1 - h / 1.6) * 180) / Math.PI;
  const [px, py, len] = [122, 172, 84];
  return (
    <Lienzo label={`Muestra ${s.tag}; carga de ${LOADS[t.load]} kp; péndulo de ${HAMMERS[t.hammer]} kg`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Huella vista de cerca" />
          <rect x={12} y={28} width={220} height={96} rx={6} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.8} />
          <T x={28} y={48} size={16} bold anchor="start">
            {s.tag}
          </T>
          {tested && (
            <g pointerEvents="none">
              <circle cx={122} cy={70} r={q(d * 6)} fill="#64748b" stroke={TPAL.ink} strokeWidth={1.6} />
              <path d={`M${q(122 - d * 6)},112 H${q(122 + d * 6)} M${q(122 - d * 6)},107 v10 M${q(122 + d * 6)},107 v10`} stroke={sees ? TPAL.ok : TPAL.warn} strokeWidth={1.8} />
              <T x={122 + d * 6 + 8} y={116} size={12} bold color={sees ? TPAL.ok : TPAL.warn} anchor="start">
                {`${n(d, 1)} mm`}
              </T>
            </g>
          )}
          <Caption x={12} y={146} text="Péndulo" />
          <path d="M20,278 H226" stroke={TPAL.ink} strokeWidth={1.8} />
          <Hammer x={px} y={py} len={len} deg={-deg(DROP)} r={t.hammer ? 13 : 8} soft={tested} />
          {tested && <Hammer x={px} y={py} len={len} deg={broke ? deg(riseOf(t)) : -5} r={t.hammer ? 13 : 8} />}
          <Probe x={122} y={277} w={12} h={12} broken={broke} />
          {tested && <Badge x={122} y={302} text={res.ok ? "sirve para el cincel" : !readable(t) ? "huella ilegible" : !snaps(t) ? "no la rompe" : s.k < MIN_K ? "se partiría" : "se aplastaría"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={26} title="Muestra" options={SAMPLES.map((x) => x.tag)} active={t.sample} name="muestra" onPick={(sample) => onChange({ ...t, sample })} />
          <Fila y={76} title="Carga sobre la bola" options={LOADS.map((x) => `${x} kp`)} active={t.load} name="carga" onPick={(load) => onChange({ ...t, load })} />
          <Fila y={126} title="Péndulo" options={HAMMERS.map((x) => `${x} kg`)} active={t.hammer} name="péndulo" onPick={(hammer) => onChange({ ...t, hammer })} />
          <SpecRow x={256} y={184} w={208} label="huella ≥ 2,4 mm" value={tested ? `${n(d, 1)} mm` : "sin probar"} status={mark(tested, readable(t))} />
          <SpecRow x={256} y={210} w={208} label={`dureza ≥ ${MIN_HB} HB`} value={!tested ? "sin probar" : sees ? `${s.hb} HB` : "no se sabe"} status={mark(tested, sees && s.hb >= MIN_HB)} />
          <SpecRow x={256} y={236} w={208} label="rompe la probeta" value={!tested ? "sin probar" : broke ? "sí" : "no"} status={mark(tested, snaps(t))} />
          <SpecRow x={256} y={262} w={208} label={`absorbe ≥ ${MIN_K} J`} value={!tested ? "sin probar" : broke ? `${s.k} J` : "no se sabe"} status={mark(tested, broke && s.k >= MIN_K)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L08Dureza() {
  const [state, setState] = useNotebookState("tec4-08", INITIAL, validate);
  const result = state.checked ? checkTest(state) : null;
  const pages: NotebookPage[] = [
    { title: "La dureza", beats: 2, tutor: { say: ["Se comparan huellas hechas con la misma bola y la misma carga."], doubts: [{ id: "otros", label: "¿Hay otros ensayos de dureza?", message: "Sí. Rockwell usa un cono o una bola y se lee directamente. Vickers usa una pirámide de diamante." }] } },
    { title: "La tenacidad", beats: 2, tutor: { say: ["Cuanto menos sube el péndulo, más energía se ha quedado la probeta."], doubts: [{ id: "frio", label: "¿Influye la temperatura?", message: "Mucho. Bastantes aceros se vuelven frágiles con el frío, y por eso se ensayan a la temperatura a la que van a trabajar." }] } },
    { title: "Duro no es tenaz", beats: 2, tutor: { say: ["Una broca necesita dureza. Una viga necesita avisar antes de romperse."] } },
    { title: "Elige el acero del cincel", done: result?.ok === true, tutor: { say: ["Las muestras no llevan nombre: solo lo sabrás al ensayarlas."], doubts: [{ id: "pista", label: "Dame una pista", message: "Prepara primero los ensayos para que den un dato fiable: huella bien visible y péndulo que rompa la probeta. Luego cambia de muestra." }] } },
  ];
  return (
    <Notebook lessonId="tec4-08" title="Dureza y tenacidad" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; Brinell"
              title="La dureza"
              beat={beat}
              steps={[
                <p key="a">La <strong>dureza</strong> es la resistencia a ser rayado o penetrado. El ensayo <strong>Brinell</strong> aprieta una bola contra la pieza.</p>,
                <p key="b">Cuanto más pequeña es la huella, más duro es el material.</p>,
              ]}
            >
              <BrinellScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; Charpy"
              title="La tenacidad"
              beat={beat}
              steps={[
                <p key="a">La <strong>tenacidad</strong> es la energía que absorbe un material al romperse. En el ensayo <strong>Charpy</strong>, un péndulo golpea la probeta.</p>,
                <div key="b">
                  <p>Lo que deja de subir es lo que ha absorbido. Con un péndulo de 22&nbsp;kg:</p>
                  <Formula tex={String.raw`22 \cdot 9{,}81 \cdot (1{,}4 - 0{,}9) \approx 108\ \text{J}`} />
                </div>,
              ]}
            >
              <CharpyScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; comparar"
              title="Duro no es tenaz"
              beat={beat}
              steps={[
                <p key="a">El vidrio es duro y <strong>frágil</strong>: no se raya, pero un golpe lo rompe. El cobre es blando y tenaz.</p>,
                <div key="b">
                  <p>Algunos aceros reúnen las dos cosas en buena medida.</p>
                  <Note tone="blue">Un material frágil se rompe sin avisar.</Note>
                </div>,
              ]}
            >
              <MapScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="ensayar muestras"
            title="Elige el acero del cincel"
            lead={<>Encuentra una muestra que corte metal, con {MIN_HB}&nbsp;HB o más, y que aguante los martillazos, con {MIN_K}&nbsp;J o más.</>}
            hint="Elige la muestra, la carga de la bola y el péndulo, y haz los dos ensayos."
            action="Ensayar"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <LabScene state={state} onChange={(t) => setState({ ...t, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
