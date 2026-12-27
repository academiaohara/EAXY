"use client";

import { useReducedMotion } from "@/lib/lesson/stage/use-reduced-motion";
import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, DimLine, ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "./hoja";
import { Press, SpecRow, TrayCard } from "./piezas";

/** Tecnología 3.º ESO · 02 Materiales y procesos · 4. Técnicas de unión. */

export const SEAM = 300;
/** Agujeros posibles cada 25 mm, de 25 a 275 mm. */
export const HOLES = Array.from({ length: 11 }, (_, k) => 25 * (k + 1));
export const FASTENERS = [
  { name: "remache", force: 1000, mass: 2 },
  { name: "tornillo", force: 1500, mass: 6 },
] as const;
export const LOAD = 6000;
export const MIN_GAP = 50;
export const MAX_GAP = 75;
export const EDGE = 50;
export const MAX_MASS = 30;

/** Costura: en cada agujero, −1 vacío, 0 remache o 1 tornillo. */
export type Seam = number[];

export const placed = (s: Seam) => HOLES.filter((_, k) => s[k] >= 0);
export const seamForce = (s: Seam) => s.reduce((t, f) => t + (f >= 0 ? FASTENERS[f].force : 0), 0);
export const seamMass = (s: Seam) => s.reduce((t, f) => t + (f >= 0 ? FASTENERS[f].mass : 0), 0);

/** Primer par de uniones demasiado juntas y primer hueco demasiado largo (también contra los bordes). */
export function seamGaps(s: Seam) {
  const at = placed(s);
  const pairs = at.slice(1).map((x, k) => [at[k], x] as const);
  const close = pairs.find(([a, b]) => b - a < MIN_GAP) ?? null;
  let open = pairs.find(([a, b]) => b - a > MAX_GAP) ?? null;
  if (at.length && at[0] > EDGE) open = [0, at[0]];
  else if (!open && at.length && SEAM - at[at.length - 1] > EDGE) open = [at[at.length - 1], SEAM];
  return { close, open };
}

export function checkSeam(s: Seam) {
  const count = placed(s).length;
  const force = seamForce(s);
  const mass = seamMass(s);
  const { close, open } = seamGaps(s);
  if (count === 0) return { ok: false, message: "Las chapas están sueltas. Coloca remaches o tornillos en los agujeros." };
  if (force < LOAD) return { ok: false, message: `La unión se corta a ${force} N y debe aguantar ${LOAD} N. Con más elementos, la fuerza se reparte más.` };
  if (close) return { ok: false, message: `La chapa se rasga entre los agujeros de ${close[0]} y ${close[1]} mm: están a menos de ${MIN_GAP} mm y queda poco material entre ellos.` };
  if (open) {
    const edge = open[0] === 0 || open[1] === SEAM;
    return { ok: false, message: edge ? `El borde se levanta: el extremo de la chapa queda a ${open[1] - open[0]} mm de la unión más cercana y el máximo es ${EDGE} mm.` : `Las chapas se separan entre ${open[0]} y ${open[1]} mm: ese hueco pasa de ${MAX_GAP} mm.` };
  }
  if (mass > MAX_MASS) return { ok: false, message: `Aguanta ${force} N, pero las uniones pesan ${mass} g y el límite es ${MAX_MASS} g.` };
  const screws = s.filter((f) => f === 1).length;
  const kind = screws === count ? "Con tornillos se podrá desmontar." : screws === 0 ? "Con remaches será permanente." : "Al mezclar los dos, los remaches la hacen permanente.";
  return { ok: true, message: `La costura aguanta ${force} N con ${count} uniones y ${mass} g. ${kind}` };
}

type State = { seam: Seam; tool: number; checked: boolean };
const EMPTY: Seam = HOLES.map(() => -1);
const INITIAL: State = { seam: EMPTY.map((v, k) => (k === 0 || k === 10 ? 0 : v)), tool: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const seam = Array.isArray(s.seam) && s.seam.length === HOLES.length ? s.seam.map((v) => index(v, 2, -1)) : INITIAL.seam;
  return { seam, tool: index(s.tool, 2, 0), checked: s.checked === true };
};

const PLATE_A = "#dbe4ee";
const PLATE_B = "#b9c7d8";

/** Tornillo con tuerca en sección, centrado en x; las chapas ocupan de y a y + 40. */
function BoltSection({ x, y }: { x: number; y: number }) {
  return (
    <g fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={1.2}>
      <rect x={x - 8} y={y - 2} width={16} height={62} />
      <path d={`M${x - 8},${y + 44} l16,3 M${x - 8},${y + 50} l16,3 M${x - 8},${y + 56} l16,3`} />
      <rect x={x - 17} y={y - 14} width={34} height={14} rx={2} />
      <rect x={x - 17} y={y + 40} width={34} height={13} rx={2} />
    </g>
  );
}

/** Remache cerrado en sección. */
function RivetSection({ x, y }: { x: number; y: number }) {
  return <path d={`M${x - 19},${y} Q${x - 15},${y - 17} ${x},${y - 17} Q${x + 15},${y - 17} ${x + 19},${y} H${x + 8} V${y + 40} H${x + 19} Q${x + 15},${y + 57} ${x},${y + 57} Q${x - 15},${y + 57} ${x - 19},${y + 40} H${x - 8} V${y} Z`} fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={1.2} />;
}

function Plates({ x, y, w }: { x: number; y: number; w: number }) {
  return (
    <>
      <rect x={x} y={y} width={w} height={20} fill={PLATE_A} stroke={TPAL.steelStroke} strokeWidth={1.2} />
      <rect x={x} y={y + 20} width={w} height={20} fill={PLATE_B} stroke={TPAL.steelStroke} strokeWidth={1.2} />
    </>
  );
}

function KindsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Unión desmontable con tornillo y unión permanente con remache, en sección">
      {() => (
        <>
          <T x={122} y={52} size={16} bold color={TPAL.ok}>
            Desmontable
          </T>
          <Plates x={44} y={124} w={156} />
          <BoltSection x={122} y={124} />
          <T x={122} y={218} size={12.5}>
            tornillo y tuerca
          </T>
          <T x={122} y={252} size={12} color={TPAL.muted}>
            también encajes y abrazaderas
          </T>
          {beat >= 1 && (
            <g>
              <T x={358} y={52} size={16} bold color={TPAL.warn}>
                Permanente
              </T>
              <Plates x={280} y={124} w={156} />
              <RivetSection x={358} y={124} />
              <T x={358} y={218} size={12.5}>
                remache
              </T>
              <T x={358} y={252} size={12} color={TPAL.muted}>
                también soldadura y adhesivo
              </T>
            </g>
          )}
          {beat >= 2 && <Badge x={240} y={290} text="¿habrá que abrirlo? Tornillo. ¿Nunca? Remache" tone="accent" />}
        </>
      )}
    </Lienzo>
  );
}

function ShearScene({ beat }: { beat: number }) {
  const cut = beat >= 1;
  return (
    <Lienzo label={cut ? "El remache se corta por el plano entre las dos chapas" : "Dos chapas unidas por un remache y estiradas en sentidos opuestos"}>
      {() => (
        <>
          <g transform={cut ? "translate(-12 0)" : undefined}>
            <rect x={110} y={82} width={170} height={22} fill={PLATE_A} stroke={TPAL.steelStroke} strokeWidth={1.2} />
            <path d="M221,82 Q225,64 240,64 Q255,64 259,82 H249 V104 H231 V82 Z" fill={TPAL.steelMid} stroke={cut ? TPAL.warn : TPAL.ink} strokeWidth={1.4} />
            <ForceArrow x1={104} y1={93} x2={58} y2={93} color={TPAL.warn} width={3} />
          </g>
          <g transform={cut ? "translate(12 0)" : undefined}>
            <rect x={200} y={104} width={170} height={22} fill={PLATE_B} stroke={TPAL.steelStroke} strokeWidth={1.2} />
            <path d="M231,104 H249 V126 H259 Q255,144 240,144 Q225,144 221,126 H231 Z" fill={TPAL.steelMid} stroke={cut ? TPAL.warn : TPAL.ink} strokeWidth={1.4} />
            <ForceArrow x1={376} y1={115} x2={422} y2={115} color={TPAL.warn} width={3} />
          </g>
          {cut && <Badge x={240} y={34} text="cortadura; se parte por la junta" tone="warn" />}
          {beat >= 2 && (
            <g>
              <rect x={60} y={206} width={360} height={30} fill={PLATE_A} stroke={TPAL.steelStroke} />
              {Array.from({ length: 6 }, (_, k) => (
                <g key={k}>
                  <circle cx={90 + k * 60} cy={221} r={8} fill={TPAL.steelMid} stroke={TPAL.ink} />
                  <ForceArrow x1={90 + k * 60} y1={234} x2={90 + k * 60} y2={262} color={TPAL.warn} width={2} />
                </g>
              ))}
              <Badge x={240} y={284} text="6000 N entre 6 remaches; 1000 N cada uno" tone="ok" />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function PitchScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Siete remaches en 300 mm separados 50 mm, y los fallos por poca o mucha separación">
      {() => (
        <>
          <rect x={46} y={58} width={388} height={34} fill={PLATE_A} stroke={TPAL.steelStroke} strokeWidth={1.2} />
          {Array.from({ length: 7 }, (_, k) => (
            <circle key={k} cx={66 + k * 58} cy={75} r={7} fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={1.2} />
          ))}
          <DimLine x1={66} y1={92} x2={124} y2={92} label="50" offset={20} />
          <T x={264} y={118} size={12.5} bold color={TPAL.blueprint}>
            6 espacios; 7 remaches
          </T>
          {beat >= 1 && (
            <g>
              <rect x={60} y={176} width={150} height={44} fill={PLATE_A} stroke={TPAL.steelStroke} />
              {[112, 136, 160].map((x) => (
                <circle key={x} cx={x} cy={198} r={8} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.2} />
              ))}
              <path d="M60,198 l12,-4 l10,7 l11,-6 l11,3 M120,198 h8 M144,198 h8 M168,198 l10,-5 l11,8 l10,-6 l11,3" fill="none" stroke={TPAL.warn} strokeWidth={2.4} />
              <Badge x={135} y={250} text="muy juntos; se rasga" tone="warn" />
            </g>
          )}
          {beat >= 2 && (
            <g>
              <path d="M270,206 H290 Q345,160 400,206 H420" fill="none" stroke={TPAL.steelStroke} strokeWidth={7} />
              <path d="M270,215 H420" fill="none" stroke={TPAL.steelDark} strokeWidth={7} />
              {[282, 408].map((x) => (
                <rect key={x} x={x - 4} y={196} width={8} height={26} rx={3} fill={TPAL.steelMid} stroke={TPAL.ink} />
              ))}
              <Badge x={345} y={250} text="muy separados; se abre" tone="warn" />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

const HEAT = [
  { name: "Adhesivo", temp: "sin calor", use: "vidrio; plástico", h: 14, c: TPAL.water },
  { name: "Blanda", temp: "unos 230 °C", use: "electrónica", h: 38, c: "#f59e0b" },
  { name: "Fuerte", temp: "más de 450 °C", use: "tubos de cobre", h: 76, c: "#ea580c" },
  { name: "Por arco", temp: "funde el acero", use: "estructuras", h: 150, c: "#b91c1c" },
] as const;

function HeatScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Adhesivo, soldadura blanda, fuerte y por arco, de menos a más temperatura">
      {() => (
        <>
          <line x1={24} x2={456} y1={224} y2={224} stroke={TPAL.ink} strokeWidth={1.4} />
          {HEAT.map((h, k) => (
            <g key={h.name} opacity={beat >= k ? 1 : 0.1}>
              <rect x={48 + k * 106} y={224 - h.h} width={66} height={h.h} rx={3} fill={h.c} fillOpacity={0.85} />
              <T x={81 + k * 106} y={214 - h.h} size={12.5} bold color={h.c}>
                {h.temp}
              </T>
              <T x={81 + k * 106} y={246} size={14} bold>
                {h.name}
              </T>
              <T x={81 + k * 106} y={266} size={12} color={TPAL.muted}>
                {h.use}
              </T>
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

const X0 = 45;
const S = 1.3;
const hx = (mm: number) => q(X0 + mm * S);

function SeamScene({ state, onChange }: { state: State; onChange: (s: Omit<State, "checked">) => void }) {
  const reduced = useReducedMotion();
  const { seam, tool } = state;
  const tested = state.checked;
  const force = seamForce(seam);
  const mass = seamMass(seam);
  const { close, open } = seamGaps(seam);
  const cut = tested && force < LOAD;
  const torn = tested && !cut && close;
  const gap = tested && !cut && !torn && open;
  const spaced = !close && !open && placed(seam).length > 0;
  const tap = (k: number) => onChange({ tool, seam: seam.map((v, j) => (j !== k ? v : v === tool ? -1 : tool)) });
  return (
    <Lienzo label={`Dos chapas solapadas de ${SEAM} mm con ${placed(seam).length} uniones`}>
      {() => (
        <>
          <g style={{ transform: `translateY(${cut ? 22 : 0}px)`, transition: reduced ? "none" : "transform 0.4s ease-in" }}>
            <rect x={X0} y={92} width={SEAM * S} height={70} fill={PLATE_B} stroke={cut ? TPAL.warn : TPAL.steelStroke} strokeWidth={1.3} />
            {[0.25, 0.5, 0.75].map((f) => (
              <ForceArrow key={f} x1={X0 + SEAM * S * f} y1={142} x2={X0 + SEAM * S * f} y2={176} color={TPAL.warn} />
            ))}
          </g>
          <rect x={X0} y={46} width={SEAM * S} height={76} fill={PLATE_A} fillOpacity={cut ? 0.75 : 0.96} stroke={cut ? TPAL.warn : TPAL.steelStroke} strokeWidth={1.3} />
          {[0.25, 0.5, 0.75].map((f) => (
            <ForceArrow key={f} x1={X0 + SEAM * S * f} y1={66} x2={X0 + SEAM * S * f} y2={28} color={TPAL.warn} />
          ))}
          <T x={X0} y={18} size={12} anchor="start" color={TPAL.muted}>
            {`costura de ${SEAM} mm`}
          </T>
          {gap && <path d={`M${hx(gap[0])},122 Q${q((hx(gap[0]) + hx(gap[1])) / 2)},154 ${hx(gap[1])},122 Z`} fill="#ffffff" stroke={TPAL.warn} strokeWidth={2} />}
          {HOLES.map((mm, k) => {
            const f = seam[k];
            const x = hx(mm);
            return (
              <Press key={mm} label={`agujero a ${mm} mm: ${f < 0 ? "vacío" : FASTENERS[f].name}`} onPress={() => tap(k)}>
                <rect x={x - 15} y={88} width={30} height={34} fill="transparent" />
                {f < 0 && <circle cx={x} cy={106} r={5} fill="#ffffff" stroke={TPAL.muted} strokeWidth={1.1} strokeDasharray="2.5 2" />}
                {f === 0 && <circle cx={x} cy={106} r={9} fill={TPAL.steelMid} stroke={cut ? TPAL.warn : TPAL.ink} strokeWidth={cut ? 2 : 1.3} />}
                {f === 1 && (
                  <g>
                    <polygon points={[0, 1, 2, 3, 4, 5].map((i) => `${q(x + 11 * Math.cos((i * Math.PI) / 3))},${q(106 + 11 * Math.sin((i * Math.PI) / 3))}`).join(" ")} fill="#fbbf24" stroke={cut ? TPAL.warn : TPAL.ink} strokeWidth={cut ? 2 : 1.3} />
                    <circle cx={x} cy={106} r={5} fill="none" stroke={TPAL.ink} />
                  </g>
                )}
              </Press>
            );
          })}
          {torn && <path d={`M${hx(torn[0]) + 9},106 l5,-5 l5,9 l${q(hx(torn[1]) - hx(torn[0]) - 28)},-4`} fill="none" stroke={TPAL.warn} strokeWidth={3} pointerEvents="none" />}
          {HOLES.map((mm, k) =>
            k % 2 ? (
              <T key={mm} x={hx(mm)} y={cut ? 204 : 190} size={11} color={TPAL.muted}>
                {String(mm)}
              </T>
            ) : null,
          )}

          <TrayCard x={X0} y={216} w={168} h={34} title="Remache" sub="1000 N; 2 g" swatch={TPAL.steelMid} active={tool === 0} label="poner remaches" onPress={() => onChange({ seam, tool: 0 })} />
          <TrayCard x={X0} y={256} w={168} h={34} title="Tornillo con tuerca" sub="1500 N; 6 g" swatch="#fbbf24" active={tool === 1} label="poner tornillos" onPress={() => onChange({ seam, tool: 1 })} />
          <SpecRow x={235} y={216} w={200} label={`aguanta ${LOAD} N`} value={tested ? `${force} N` : "sin probar"} status={!tested ? "pending" : cut ? "fail" : "ok"} />
          <SpecRow x={235} y={242} w={200} label={`separación ${MIN_GAP}–${MAX_GAP} mm`} value={tested ? (spaced ? "bien" : "mal") : "sin probar"} status={!tested ? "pending" : spaced ? "ok" : "fail"} />
          <SpecRow x={235} y={268} w={200} label={`masa ≤ ${MAX_MASS} g`} value={`${mass} g`} status={mass <= MAX_MASS ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L09Uniones() {
  const [state, setState] = useNotebookState("tec3-09", INITIAL, validate);
  const result = state.checked ? checkSeam(state.seam) : null;

  const pages: NotebookPage[] = [
    {
      title: "¿Se podrá desmontar?",
      beats: 3,
      tutor: {
        say: ["La primera pregunta al elegir una unión es si alguien tendrá que abrirla."],
        doubts: [{ id: "mueble", label: "¿Y un mueble en piezas?", message: "Lleva tornillos, tarugos y encajes: se monta en casa y se puede volver a desmontar." }],
      },
    },
    { title: "Así se rompe un remache", beats: 3, tutor: { say: ["Cada chapa tira hacia un lado y el remache se corta entre las dos."] } },
    {
      title: "Ni muy juntos ni muy separados",
      beats: 3,
      tutor: {
        say: ["Cuenta espacios, no remaches: siempre hay uno más que espacios."],
        doubts: [{ id: "borde", label: "¿Y junto al borde?", message: "Tampoco conviene dejar el extremo de la chapa lejos del primer remache, porque se levanta." }],
      },
    },
    {
      title: "Pegar y soldar",
      beats: 4,
      tutor: { say: ["Soldar exige gafas o pantalla, ventilación y supervisión."] },
    },
    {
      title: "Une las chapas y tira",
      done: result?.ok === true,
      tutor: {
        say: ["Elige remache o tornillo y pulsa los agujeros. Pulsar otra vez el mismo elemento lo quita."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Divide 6000 N entre lo que aguanta cada elemento: ese es el número mínimo. Después repártelos de borde a borde." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec3-09" title="Técnicas de unión: tornillos, remaches, soldadura y adhesivos" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; tipos de unión"
              title="¿Se podrá desmontar?"
              beat={beat}
              steps={[
                <p key="a">Una unión <strong>desmontable</strong> se abre y se cierra sin dañar las piezas.</p>,
                <p key="b">Una unión <strong>permanente</strong> solo se separa rompiendo algo. El remache se aplasta por los dos lados y ya no sale.</p>,
                <p key="c">La tapa de unas pilas lleva tornillos. El fuselaje de un avión lleva remaches.</p>,
              ]}
            >
              <KindsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; esfuerzo"
              title="Así se rompe un remache"
              beat={beat}
              steps={[
                <p key="a">Las dos chapas tiran en sentidos opuestos y el remache lo impide.</p>,
                <p key="b">Si la fuerza es excesiva, el remache se parte por la junta. Ese esfuerzo es la <strong>cortadura</strong>.</p>,
                <div key="c">
                  <p>Con varios remaches, la fuerza se reparte entre todos:</p>
                  <Formula tex={String.raw`\dfrac{6000\ \text{N}}{6} = 1000\ \text{N}`} />
                </div>,
              ]}
            >
              <ShearScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; separación"
              title="Ni muy juntos ni muy separados"
              beat={beat}
              steps={[
                <div key="a">
                  <p>En 300 mm, con un remache cada 50 mm y uno en cada extremo:</p>
                  <Formula tex={String.raw`\dfrac{300}{50} + 1 = 7`} />
                </div>,
                <p key="b">Si están demasiado juntos, queda poco material entre agujeros y la chapa se rasga por ahí.</p>,
                <p key="c">Si están demasiado separados, las chapas se abren entre uno y otro.</p>,
              ]}
            >
              <PitchScene beat={beat} />
            </TheorySheet>
          );
        if (page === 3)
          return (
            <TheorySheet
              eyebrow="Explicar; uniones permanentes"
              title="Pegar y soldar"
              beat={beat}
              steps={[
                <p key="a">El <strong>adhesivo</strong> reparte la fuerza en toda la superficie y une materiales distintos.</p>,
                <p key="b">La <strong>soldadura blanda</strong> funde estaño entre las piezas, que no llegan a fundirse.</p>,
                <p key="c">La <strong>fuerte</strong> hace lo mismo con latón o plata, a más temperatura.</p>,
                <Note key="d" tone="blue">El <strong>arco eléctrico</strong> sí funde los bordes: las dos piezas pasan a ser una. La soldadura por puntos hace lo mismo en las chapas de un coche.</Note>,
              ]}
            >
              <HeatScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="unir"
            title="Une las chapas y tira"
            lead={<>El costado de un remolque son dos chapas solapadas. La costura debe aguantar {LOAD} N con {MAX_MASS} g de uniones como máximo.</>}
            hint={<>Elige un elemento y pulsa los agujeros. Entre uniones, de {MIN_GAP} a {MAX_GAP} mm; hasta cada borde, {EDGE} mm como máximo.</>}
            action="Tirar"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <SeamScene state={state} onChange={(s) => setState({ ...s, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
