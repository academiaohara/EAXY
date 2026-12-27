"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { ChallengeSheet, Lienzo, T, TheorySheet, Turn, index } from "./hoja";
import { Caption, Press, SpecRow, TrayCard, n } from "./piezas";

/** Tecnología 3.º ESO · 02 Materiales y procesos · 2. Conformado: fundición, forja y laminado. */

/** Longitud del modelo en mm. La pieza final debe medir 100 mm. */
export const MODELS = [100, 101.5, 103] as const;
/** Contracción lineal del bronce al enfriarse. */
export const SHRINK = 0.015;
export const TOL = 0.5;
export const CRUCIBLE = 800;
const PART_MASS = 540;
export const SLOTS = [
  { name: "vacío", mass: 0 },
  { name: "bebedero", mass: 60 },
  { name: "mazarota", mass: 120 },
  { name: "respiradero", mass: 10 },
] as const;
const ZONES = ["sobre la zona gruesa", "en el centro", "en el extremo fino"] as const;

export type Mold = { model: number; slots: number[] };

export const partLength = (m: Mold) => Math.round((MODELS[m.model] / (1 + SHRINK)) * 10) / 10;
export const metal = (m: Mold) => PART_MASS + m.slots.reduce((t, s) => t + SLOTS[s].mass, 0);

/** Qué ocurre al colar: por dónde entra el metal, si el aire puede salir y si la zona gruesa tiene reserva. */
export function pour(m: Mold) {
  const poured = m.slots.includes(1);
  const enough = metal(m) <= CRUCIBLE;
  const airLeft = poured && m.slots[0] === 0;
  const airRight = poured && m.slots[2] === 0;
  const cavity = poured && m.slots[0] !== 2;
  return { poured, enough, airLeft, airRight, cavity, length: partLength(m) };
}

export function checkMold(m: Mold) {
  const r = pour(m);
  if (!r.poured) return { ok: false, message: "El metal no tiene por dónde entrar: falta un bebedero." };
  if (!r.enough) return { ok: false, message: `El crisol tiene ${CRUCIBLE} g y este molde necesita ${metal(m)} g: se queda a medias. Quita algún conducto que no haga falta.` };
  if (r.airRight) return { ok: false, message: "El aire queda atrapado en el extremo fino y el metal no llega hasta el final. Dale una salida." };
  if (r.airLeft) return { ok: false, message: "El aire queda atrapado sobre la zona gruesa. Esa zona, además, necesita una reserva de metal." };
  if (r.cavity) return { ok: false, message: "Aparece un rechupe: la zona gruesa se enfría la última, el metal se contrae y no hay reserva que rellene el hueco. Ahí hace falta una mazarota." };
  if (Math.abs(r.length - 100) > TOL) {
    const small = r.length < 100;
    return { ok: false, message: `La pieza sale sana, pero mide ${n(r.length, 1)} mm: el bronce se contrae un 1,5 % al enfriarse. El modelo debe ser ${small ? "mayor" : "menor"}.` };
  }
  return { ok: true, message: `Pieza sana de ${n(r.length, 1)} mm con ${metal(m)} g de bronce. El modelo de ${n(MODELS[m.model], 1)} mm compensa la contracción y la mazarota alimenta la zona gruesa.` };
}

type State = Mold & { checked: boolean };
const INITIAL: State = { model: 0, slots: [0, 1, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const slots = Array.isArray(s.slots) && s.slots.length === 3 ? s.slots.map((v) => index(v, SLOTS.length, 0)) : INITIAL.slots;
  return { model: index(s.model, MODELS.length, 0), slots, checked: s.checked === true };
};

const BRONZE = "#c98a3c";
const HOT = "#f97316";
const SAND = "#ead9b5";
const SAND_STROKE = "#b59a62";

function WaysScene({ beat }: { beat: number }) {
  const heads = ["Fundir", "Deformar", "Mecanizar"];
  const foot = ["metal líquido en un molde", "se aplasta; nada se pierde", "se arranca viruta"];
  return (
    <Lienzo label="Tres formas de dar forma a un metal: fundir, deformar y mecanizar">
      {(id) => (
        <>
          {heads.map((h, k) => (
            <g key={h} opacity={beat >= k ? 1 : 0.12}>
              <T x={84 + k * 156} y={56} size={16} bold color={TPAL.blueprintDark}>
                {h}
              </T>
              <T x={84 + k * 156} y={264} size={12} color={TPAL.muted}>
                {foot[k]}
              </T>
            </g>
          ))}
          <path d="M50,84 H112 L104,116 H58 Z" fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} transform="rotate(28 84 100)" />
          <path d="M100,124 Q92,140 90,166" fill="none" stroke={HOT} strokeWidth={6} strokeLinecap="round" />
          <rect x={34} y={166} width={100} height={64} rx={3} fill={SAND} stroke={SAND_STROKE} />
          <path d="M82,166 V184 H56 V214 H112 V184 H96 V166 Z" fill={HOT} stroke={TPAL.copperDark} />
          {beat >= 1 && (
            <g>
              <rect x={216} y={84} width={48} height={44} rx={3} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
              <rect x={236} y={72} width={8} height={12} fill={TPAL.steelMid} stroke={TPAL.steelStroke} />
              <ForceArrow x1={284} y1={86} x2={284} y2={128} color={TPAL.warn} />
              <path d="M190,186 Q186,164 206,164 H274 Q294,164 290,186 Q290,196 276,196 H204 Q190,196 190,186 Z" fill={HOT} stroke={TPAL.copperDark} />
              <rect x={196} y={196} width={88} height={34} rx={3} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} />
            </g>
          )}
          {beat >= 2 && (
            <g>
              <rect x={344} y={142} width={42} height={56} fill={BRONZE} stroke={TPAL.copperDark} />
              <rect x={386} y={152} width={56} height={36} fill={BRONZE} stroke={TPAL.copperDark} />
              <path d="M380,220 L386,199 L398,220 Z" fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
              <path d="M386,197 q10,-4 8,8 q-2,10 8,8 q10,-3 8,8" fill="none" stroke={TPAL.copperMid} strokeWidth={2.4} />
              <Turn cx={394} cy={170} r={50} from={-140} to={-50} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function SandStepsScene({ beat }: { beat: number }) {
  const captions = ["1; se aprieta arena alrededor del modelo", "2; se saca el modelo y queda el hueco", "3; se vierte el metal líquido", "4; se rompe la arena y se corta el sobrante"];
  const cavity = "M150,170 H210 V186 H330 V214 H210 V230 H150 Z";
  return (
    <Lienzo label={`Fundición en molde de arena, paso ${beat + 1}`}>
      {(id) => (
        <>
          {beat < 3 && (
            <g>
              <rect x={100} y={96} width={280} height={164} rx={4} fill={SAND} stroke={TPAL.woodStroke} strokeWidth={3} />
              <line x1={100} x2={380} y1={200} y2={200} stroke={SAND_STROKE} strokeDasharray="6 4" />
              <path d={cavity} fill={beat === 0 ? `url(#${id}-wood)` : beat === 1 ? "#ffffff" : HOT} stroke={TPAL.woodStroke} strokeWidth={1.3} />
              {beat >= 1 && (
                <g fill={beat === 1 ? "#ffffff" : HOT} stroke={TPAL.woodStroke} strokeWidth={1.3}>
                  <path d="M168,170 V96 H194 V170" />
                  <path d="M312,186 V96 H322 V186" />
                </g>
              )}
              {beat === 2 && (
                <g>
                  <path d="M206,34 H264 L256,66 H214 Z" fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} transform="rotate(-32 234 50)" />
                  <path d="M206,64 Q184,70 181,98" fill="none" stroke={HOT} strokeWidth={6} strokeLinecap="round" />
                  <ForceArrow x1={317} y1={90} x2={317} y2={64} color={TPAL.muted} width={1.8} />
                  <T x={336} y={74} anchor="start" size={12} color={TPAL.muted}>
                    sale el aire
                  </T>
                </g>
              )}
              {beat === 0 && (
                <T x={240} y={156} size={12} bold color={TPAL.woodStroke}>
                  modelo de madera
                </T>
              )}
            </g>
          )}
          {beat >= 3 && (
            <g>
              <path d={cavity} fill={BRONZE} stroke={TPAL.copperDark} strokeWidth={1.5} />
              <g opacity={0.4} fill={BRONZE} stroke={TPAL.copperDark} strokeDasharray="4 3">
                <path d="M168,160 V96 H194 V160 Z" />
                <path d="M312,176 V96 H322 V176 Z" />
              </g>
              <T x={250} y={130} size={12} color={TPAL.muted}>
                se corta
              </T>
              <T x={240} y={254} size={12} bold color={TPAL.copperDark}>
                pieza
              </T>
            </g>
          )}
          <Badge x={240} y={294} text={captions[Math.min(beat, 3)]} tone="blue" />
        </>
      )}
    </Lienzo>
  );
}

function ShrinkScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="El modelo se hace mayor que la pieza y la mazarota rellena el hueco de la contracción">
      {(id) => (
        <>
          <T x={26} y={52} size={12.5} bold anchor="start" color={TPAL.woodStroke}>
            modelo
          </T>
          <rect x={100} y={36} width={304} height={26} fill={`url(#${id}-wood)`} stroke={TPAL.woodStroke} />
          <T x={414} y={54} size={12.5} bold anchor="start" color={TPAL.woodStroke}>
            101,5 mm
          </T>
          <T x={26} y={92} size={12.5} bold anchor="start" color={TPAL.copperDark}>
            pieza fría
          </T>
          <rect x={100} y={76} width={290} height={26} fill={BRONZE} stroke={TPAL.copperDark} />
          <T x={414} y={94} size={12.5} bold anchor="start" color={TPAL.copperDark}>
            100 mm
          </T>
          {beat >= 1 && (
            <g>
              <rect x={60} y={176} width={110} height={70} fill={BRONZE} stroke={TPAL.copperDark} />
              <path d="M96,190 q18,-12 36,0 q8,14 -8,20 q-10,10 -20,-2 q-16,-4 -8,-18 Z" fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.6} />
              <Badge x={115} y={272} text="rechupe" tone="warn" />
            </g>
          )}
          {beat >= 2 && (
            <g>
              <rect x={290} y={176} width={110} height={70} fill={BRONZE} stroke={TPAL.copperDark} />
              <path d="M322,176 V126 Q345,152 368,126 V176 Z" fill={BRONZE} stroke={TPAL.copperDark} />
              <ForceArrow x1={345} y1={152} x2={345} y2={194} color="#ffffff" />
              <T x={380} y={148} size={12.5} bold anchor="start" color={TPAL.copperDark}>
                mazarota
              </T>
              <Badge x={345} y={272} text="el hueco queda fuera" tone="ok" />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function DeformScene({ beat }: { beat: number }) {
  const names = ["Forja", "Laminado", "Extrusión", "Embutición"];
  const uses = ["llaves; cigüeñales", "chapas; carriles", "perfiles; tuberías", "latas; carrocerías"];
  return (
    <Lienzo label="Cuatro procesos de deformación: forja, laminado, extrusión y embutición">
      {(id) => (
        <>
          {names.map((name, k) => {
            const x = 122 + (k % 2) * 236;
            const y = k < 2 ? 0 : 156;
            return (
              <g key={name} opacity={beat >= k ? 1 : 0.1}>
                <T x={x} y={y + 30} size={15} bold color={TPAL.blueprintDark}>
                  {name}
                </T>
                <T x={x} y={y + 146} size={12} color={TPAL.muted}>
                  {uses[k]}
                </T>
              </g>
            );
          })}
          <rect x={98} y={42} width={48} height={30} rx={3} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
          <ForceArrow x1={166} y1={42} x2={166} y2={76} color={TPAL.warn} />
          <rect x={72} y={86} width={100} height={18} rx={8} fill={HOT} stroke={TPAL.copperDark} />
          <rect x={84} y={104} width={76} height={24} rx={2} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} />
          {beat >= 1 && (
            <g>
              <path d="M264,70 H342 L364,79 H450 V95 H364 L342,104 H264 Z" fill={HOT} stroke={TPAL.copperDark} />
              <circle cx={358} cy={62} r={17} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.4} />
              <circle cx={358} cy={112} r={17} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.4} />
              <Turn cx={358} cy={62} r={10} from={150} to={20} width={1.6} />
              <Turn cx={358} cy={112} r={10} from={-150} to={-20} width={1.6} />
              <ForceArrow x1={410} y1={87} x2={442} y2={87} color="#ffffff" width={2} />
            </g>
          )}
          {beat >= 2 && (
            <g>
              <path d="M72,206 H138 V227 H216 V243 H138 V262 H72 Z" fill={HOT} stroke={TPAL.copperDark} />
              {[198, 262].map((y) => (
                <rect key={y} x={52} y={y} width={86} height={8} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} />
              ))}
              {[198, 243].map((y) => (
                <rect key={y} x={138} y={y} width={14} height={y === 198 ? 29 : 27} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
              ))}
              <rect x={44} y={206} width={28} height={56} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
              <T x={158} y={216} size={11.5} anchor="start" color={TPAL.muted}>
                matriz
              </T>
              <ForceArrow x1={14} y1={235} x2={40} y2={235} color={TPAL.warn} />
            </g>
          )}
          {beat >= 3 && (
            <g>
              <rect x={334} y={196} width={48} height={46} rx={3} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
              <path d="M288,222 H324 Q330,222 330,228 V250 H386 V228 Q386,222 392,222 H428" fill="none" stroke={TPAL.steelStroke} strokeWidth={5} strokeLinejoin="round" />
              <path d="M288,228 H322 V270 H288 Z M394,228 H428 V270 H394 Z" fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} />
              <ForceArrow x1={400} y1={192} x2={400} y2={216} color={TPAL.warn} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

/** Conductos del reto: centro y techo de la cavidad bajo cada uno. */
const SLOT_X = [84, 170, 256] as const;
const SLOT_BOTTOM = [156, 182, 182] as const;
const SAND_TOP = 92;

function MoldScene({ state, onChange }: { state: State; onChange: (m: Mold) => void }) {
  const r = pour(state);
  const tested = state.checked;
  const filled = tested && r.poured;
  const low = filled && !r.enough;
  const metalFill = filled ? BRONZE : "#ffffff";
  const cycle = (k: number) => onChange({ model: state.model, slots: state.slots.map((s, j) => (j === k ? (s + 1) % SLOTS.length : s)) });
  const lengthOk = Math.abs(r.length - 100) <= TOL;
  const sound = r.poured && r.enough && !r.airLeft && !r.airRight;
  return (
    <Lienzo label={`Molde de arena con ${state.slots.map((s, k) => `${SLOTS[s].name} ${ZONES[k]}`).join(", ")}`}>
      {() => (
        <>
          <rect x={22} y={SAND_TOP} width={280} height={160} rx={4} fill={SAND} stroke={TPAL.woodStroke} strokeWidth={3} />
          <path d="M50,156 H118 V182 H276 V204 H118 V230 H50 Z" fill={metalFill} stroke={TPAL.copperDark} strokeWidth={1.4} />
          {low && <path d="M50,156 H118 V182 H276 V192 H50 Z" fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.3} />}
          {state.slots.map((s, k) => {
            const x = SLOT_X[k];
            const w = s === 2 ? 34 : s === 1 ? 16 : 6;
            const full = filled && !low;
            return (
              <Press key={k} label={`conducto ${ZONES[k]}: ${SLOTS[s].name}; cambiar`} onPress={() => cycle(k)}>
                <rect x={x - 38} y={34} width={76} height={26} rx={6} fill="#ffffff" stroke={s ? TPAL.accent : TPAL.muted} strokeWidth={1.3} strokeDasharray={s ? undefined : "4 3"} />
                <T x={x} y={51} size={12} bold color={s ? TPAL.accent : TPAL.muted}>
                  {s ? SLOTS[s].name : "vacío; +"}
                </T>
                <rect x={x - 38} y={60} width={76} height={q(SLOT_BOTTOM[k] - 62)} fill="transparent" />
                {s === 0 ? (
                  <path d={`M${x},64 V${SAND_TOP - 6}`} stroke={TPAL.muted} strokeDasharray="3 3" />
                ) : (
                  <path
                    d={s === 1 ? `M${x - 16},${SAND_TOP - 16} H${x + 16} L${x + 8},${SAND_TOP + 4} V${SLOT_BOTTOM[k]} H${x - 8} V${SAND_TOP + 4} Z` : `M${x - w / 2},${SAND_TOP - 1} H${x + w / 2} V${SLOT_BOTTOM[k]} H${x - w / 2} Z`}
                    fill={full ? BRONZE : "#ffffff"}
                    stroke={TPAL.copperDark}
                    strokeWidth={1.3}
                  />
                )}
              </Press>
            );
          })}
          {tested && r.poured && !low && r.airRight && <path d="M248,182 H276 V204 H256 Q240,194 248,182 Z" fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.8} />}
          {tested && r.poured && !low && r.airLeft && <path d="M50,156 H118 Q112,174 84,172 Q56,174 50,156 Z" fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.8} />}
          {tested && !low && r.cavity && !r.airLeft && <path d="M68,176 q18,-12 34,0 q8,14 -8,20 q-10,10 -20,-2 q-14,-4 -6,-18 Z" fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.8} />}
          {tested && <Badge x={162} y={272} text={!r.poured ? "no entra metal" : low ? "falta metal" : r.airRight || r.airLeft ? "aire atrapado" : r.cavity ? "rechupe" : lengthOk ? "pieza sana" : `mide ${n(r.length, 1)} mm`} tone={sound && !r.cavity && lengthOk ? "ok" : "warn"} />}
          {!tested && (
            <T x={162} y={272} size={12} color={TPAL.muted}>
              la zona gruesa se enfría la última
            </T>
          )}

          <Caption x={322} y={42} text="Modelo de madera" />
          {MODELS.map((len, k) => (
            <TrayCard key={len} x={322} y={50 + k * 32} w={142} h={27} title={`${n(len, 1)} mm`} swatch={TPAL.woodMid} active={state.model === k} label={`modelo: ${n(len, 1)} mm`} onPress={() => onChange({ model: k, slots: state.slots })} />
          ))}
          <Caption x={322} y={168} text="Control de la pieza" />
          <SpecRow x={322} y={176} w={142} label={`metal ≤ ${CRUCIBLE} g`} value={`${metal(state)} g`} status={metal(state) <= CRUCIBLE ? "ok" : "fail"} />
          <SpecRow x={322} y={203} w={142} label="molde lleno" status={!tested ? "pending" : sound ? "ok" : "fail"} />
          <SpecRow x={322} y={230} w={142} label="sin rechupe" status={!tested ? "pending" : r.poured && !r.cavity ? "ok" : "fail"} />
          <SpecRow x={322} y={257} w={142} label="100 ± 0,5 mm" value={tested ? n(r.length, 1) : undefined} status={!tested ? "pending" : lengthOk ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L07Conformado() {
  const [state, setState] = useNotebookState("tec3-07", INITIAL, validate);
  const result = state.checked ? checkMold(state) : null;

  const pages: NotebookPage[] = [
    { title: "Fundir, deformar o mecanizar", beats: 3, tutor: { say: ["Las tres vías se combinan: muchas piezas se funden y después se mecanizan donde hace falta precisión."] } },
    {
      title: "Una pieza en molde de arena",
      beats: 4,
      tutor: {
        say: ["El modelo deja en la arena el hueco que ocupará el metal."],
        doubts: [{ id: "arena", label: "¿Por qué arena?", message: "Aguanta la temperatura del metal líquido, deja salir los gases y se reutiliza después de romper el molde." }],
      },
    },
    {
      title: "El metal encoge al enfriarse",
      beats: 3,
      tutor: { say: ["La contracción obliga a dos cosas: un modelo mayor y una reserva de metal."] },
    },
    { title: "Deformar sin arrancar material", beats: 4, tutor: { say: ["En caliente el metal cede con menos fuerza; en frío queda más preciso y más duro."] } },
    {
      title: "Prepara el molde y cuela",
      done: result?.ok === true,
      tutor: {
        say: ["Pulsa cada conducto para cambiarlo. Colar llena el molde y enfría la pieza."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Sigue el camino del aire: el metal lo empuja hacia los dos extremos. Y pregúntate de dónde sale el metal que rellena la zona gruesa al encoger." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec3-07" title="Conformado: fundición, forja y laminado" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; dar forma"
              title="Fundir, deformar o mecanizar"
              beat={beat}
              steps={[
                <p key="a"><strong>Fundir</strong>: el metal líquido copia el hueco de un molde. Permite formas complejas.</p>,
                <p key="b"><strong>Deformar</strong>: el metal sólido cambia de forma con golpes o presión, sin perder material.</p>,
                <p key="c"><strong>Mecanizar</strong>: una herramienta arranca viruta hasta dejar la medida exacta.</p>,
              ]}
            >
              <WaysScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; fundición"
              title="Una pieza en molde de arena"
              beat={beat}
              steps={[
                <p key="a">Un <strong>modelo</strong> con la forma de la pieza se cubre de arena apretada.</p>,
                <p key="b">El molde se abre, se saca el modelo y se dejan dos conductos.</p>,
                <p key="c">Por el <strong>bebedero</strong> entra el metal; por el <strong>respiradero</strong> sale el aire.</p>,
                <p key="d">Ya fría, la pieza se desmoldea y se corta el metal de los conductos, que se vuelve a fundir.</p>,
              ]}
            >
              <SandStepsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; contracción"
              title="El metal encoge al enfriarse"
              beat={beat}
              steps={[
                <div key="a">
                  <p>El bronce se contrae un 1,5 %. Para una pieza de 100 mm, el modelo mide:</p>
                  <Formula tex={String.raw`100 \cdot 1{,}015 = 101{,}5\ \text{mm}`} />
                </div>,
                <p key="b">La zona más gruesa se enfría la última. Al encoger sin metal de repuesto, queda un hueco: el <strong>rechupe</strong>.</p>,
                <div key="c">
                  <p>La <strong>mazarota</strong> es una reserva de metal encima de esa zona. Los conductos suman metal: si la pieza tiene 200 cm³ de aluminio y se añade un 30 %, hay que fundir</p>
                  <Formula tex={String.raw`200 \cdot 2{,}7 \cdot 1{,}3 = 702\ \text{g}`} />
                </div>,
              ]}
            >
              <ShrinkScene beat={beat} />
            </TheorySheet>
          );
        if (page === 3)
          return (
            <TheorySheet
              eyebrow="Explicar; deformación"
              title="Deformar sin arrancar material"
              beat={beat}
              steps={[
                <p key="a"><strong>Forja</strong>: se golpea o prensa el metal caliente. La pieza queda muy resistente.</p>,
                <p key="b"><strong>Laminado</strong>: dos rodillos reducen el espesor en varias pasadas.</p>,
                <p key="c"><strong>Extrusión</strong>: el material sale por un orificio con la forma del perfil.</p>,
                <p key="d"><strong>Embutición</strong>: un punzón hunde una chapa en una matriz.</p>,
              ]}
            >
              <DeformScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="fundir"
            title="Prepara el molde y cuela"
            lead={<>Consigue una palanca de bronce de 100 mm, llena y sin huecos, con los {CRUCIBLE} g de metal del crisol.</>}
            hint="Pulsa cada conducto para cambiarlo (bebedero, mazarota, respiradero o vacío) y elige el modelo. Colar llena el molde."
            action="Colar"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <MoldScene state={state} onChange={(m) => setState({ ...m, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
