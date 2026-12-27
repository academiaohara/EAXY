"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CurrentFlow, TechBattery, TechLamp } from "../tec1/circuitos";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Res } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, SpecRow, TrayCard, n } from "./piezas";

/** Tecnología 3.º ESO · 04 Electricidad y electrónica · 1. La resistencia de un conductor. */

/** Distancia de la batería a la lámpara; el cable va y vuelve. */
export const DISTANCE = 25;
export const BATTERY = 12;
/** Corriente que pide la lámpara, en A. */
export const LAMP_CURRENT = 2;
export const MIN_VOLTS = 11;
export const MAX_MASS = 1200;
/** Resistividad en Ω·mm²/m y densidad en g/cm³. */
export const METALS = [
  { name: "Cobre", rho: 0.017, density: 8.96, color: "#d97706" },
  { name: "Aluminio", rho: 0.028, density: 2.7, color: "#94a3b8" },
  { name: "Hierro", rho: 0.1, density: 7.87, color: "#475569" },
] as const;
export const SECTIONS = [1, 1.5, 2.5, 4, 6] as const;

export type Line = { metal: number; section: number };

const round = (v: number, d = 2) => Math.round(v * 10 ** d) / 10 ** d;
export const lineOhms = (l: Line) => round((METALS[l.metal].rho * 2 * DISTANCE) / SECTIONS[l.section]);
export const lampVolts = (l: Line) => round(BATTERY - (LAMP_CURRENT * METALS[l.metal].rho * 2 * DISTANCE) / SECTIONS[l.section]);
/** Masa de los dos conductores, en g (1 mm² × 1 m = 1 cm³). */
export const lineMass = (l: Line) => Math.round(METALS[l.metal].density * SECTIONS[l.section] * 2 * DISTANCE);

export function checkLine(l: Line) {
  const v = lampVolts(l);
  const g = lineMass(l);
  if (v < MIN_VOLTS) return { ok: false, message: `El cable tiene ${n(lineOhms(l))} Ω y se queda ${n(round(BATTERY - v))} V: a la lámpara solo llegan ${n(v)} V. Hace falta más sección o un metal con menos resistividad.` };
  if (g > MAX_MASS) return { ok: false, message: `Llegan ${n(v)} V, pero el cable pesa ${g} g y dobla los postes. Quita sección o busca un metal más ligero.` };
  return { ok: true, message: `A la lámpara llegan ${n(v)} V y el cable pesa ${g} g: luce bien y los postes aguantan.` };
}

type State = Line & { checked: boolean };
const INITIAL: State = { metal: 2, section: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { metal: index(s.metal, 3, 2), section: index(s.section, 5, 1), checked: s.checked === true };
};

function WiresScene({ beat }: { beat: number }) {
  const rows = [
    { text: "cobre; 10 m; 1 mm²", r: "0,17 Ω", len: 130, h: 10, c: "#d97706", why: "" },
    { text: "cobre; 20 m; 1 mm²", r: "0,34 Ω", len: 260, h: 10, c: "#d97706", why: "doble de largo, el doble" },
    { text: "cobre; 10 m; 2 mm²", r: "0,085 Ω", len: 130, h: 15, c: "#d97706", why: "doble de grueso, la mitad" },
    { text: "constantán; 10 m; 1 mm²", r: "5 Ω", len: 130, h: 10, c: "#64748b", why: "otro material, 29 veces más" },
  ];
  return (
    <Lienzo label="Cuatro hilos: al doblar la longitud se dobla la resistencia y al doblar la sección se reduce a la mitad">
      {() =>
        rows.map((r, k) =>
          beat >= k ? (
            <g key={r.text}>
              <T x={24} y={34 + k * 74} size={14} bold anchor="start">
                {r.text}
              </T>
              {r.why && (
                <T x={456} y={34 + k * 74} size={13} anchor="end" color={TPAL.muted}>
                  {r.why}
                </T>
              )}
              <rect x={24} y={q(56 + k * 74 - r.h / 2)} width={r.len} height={r.h} rx={2} fill={r.c} stroke={TPAL.ink} strokeWidth={1.2} />
              <ellipse cx={24 + r.len} cy={56 + k * 74} rx={3.5} ry={q(r.h / 2)} fill={PAL_CUT[r.c]} stroke={TPAL.ink} strokeWidth={1.2} />
              <Badge x={410} y={56 + k * 74} text={r.r} tone={k === 0 ? "blue" : k === 2 ? "ok" : "accent"} />
            </g>
          ) : null,
        )
      }
    </Lienzo>
  );
}
const PAL_CUT: Record<string, string> = { "#d97706": "#fde2b8", "#64748b": "#cbd5e1" };

function FormulaScene({ beat }: { beat: number }) {
  const t = useLiveClock(beat >= 2, 1);
  return (
    <Lienzo label="Hilo de constantán de 10 metros enrollado, con sus medidas y conectado a 10 voltios">
      {() => (
        <>
          <CurrentFlow points={[[60, 150], [60, 90], [120, 90]]} active={beat >= 2} phase={t} />
          <CurrentFlow points={[[360, 90], [420, 90], [420, 240], [60, 240], [60, 164]]} active={beat >= 2} phase={t} />
          <rect x={120} y={64} width={240} height={52} rx={6} fill="#f1f5f9" stroke={TPAL.steelStroke} strokeWidth={1.4} />
          {Array.from({ length: beat >= 1 ? 9 : 17 }, (_, k) => {
            const step = beat >= 1 ? 26 : 13.4;
            return <path key={k} d={`M${q(130 + k * step)},118 q-5,-28 4,-56`} fill="none" stroke="#64748b" strokeWidth={beat >= 1 ? 6 : 3.4} strokeLinecap="round" />;
          })}
          <T x={240} y={42} size={15} bold>
            constantán; 10 m
          </T>
          <T x={240} y={144} size={14} bold color={TPAL.accent}>
            {beat >= 1 ? "sección; 1 mm²" : "sección; 0,5 mm²"}
          </T>
          <Badge x={240} y={176} text={beat >= 1 ? "5 Ω" : "10 Ω"} tone={beat >= 1 ? "ok" : "accent"} />
          <TechBattery x={60} y={157} label="" />
          <T x={92} y={182} size={13} bold anchor="start">
            10 V
          </T>
          {beat >= 2 && <Badge x={240} y={240} text="circulan 2 A" tone="blue" />}
        </>
      )}
    </Lienzo>
  );
}

function DropScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  return (
    <Lienzo label="Una batería de 12 voltios alimenta una lámpara lejana; cada conductor se queda 0,85 voltios">
      {() => (
        <>
          <CurrentFlow points={[[60, 140], [60, 80], [420, 80], [420, 140]]} active phase={t} color={TPAL.copperDark} />
          <CurrentFlow points={[[420, 176], [420, 230], [60, 230], [60, 160]]} active phase={t} color={TPAL.copperDark} />
          <TechBattery x={60} y={150} />
          <T x={92} y={176} size={14} bold anchor="start">
            12 V
          </T>
          <TechLamp x={420} y={158} glow={0.55} />
          {beat >= 1 && (
            <g>
              <Res x={240} y={80} fill="#fde2b8" color={TPAL.copperDark} />
              <Res x={240} y={230} fill="#fde2b8" color={TPAL.copperDark} />
              <T x={240} y={58} size={14} bold color={TPAL.warn}>
                ida; pierde 0,85 V
              </T>
              <T x={240} y={262} size={14} bold color={TPAL.warn}>
                vuelta; pierde 0,85 V
              </T>
            </g>
          )}
          {beat >= 2 && <Badge x={300} y={158} text="a la lámpara llegan 10,3 V" tone="accent" />}
          <T x={240} y={300} size={13} color={TPAL.muted}>
            cobre de 1 mm²; 25 m hasta la lámpara; 2 A
          </T>
        </>
      )}
    </Lienzo>
  );
}

function MetalsScene({ beat }: { beat: number }) {
  const rows = [
    { name: "Cobre", why: "conduce muy bien; cables de casa", c: "#d97706" },
    { name: "Aluminio", why: "pesa tres veces menos; líneas aéreas", c: "#94a3b8" },
    { name: "Nicrom", why: "resiste mucho; se pone al rojo", c: "#ef4444" },
  ];
  return (
    <Lienzo label="Cobre para cables de casa, aluminio para líneas aéreas y nicrom para tostadores">
      {() => (
        <>
          {rows.map((r, k) => (
            <g key={r.name} opacity={beat >= k ? 1 : 0.12}>
              <rect x={16} y={16 + k * 98} width={448} height={86} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
              <T x={178} y={54 + k * 98} size={16} bold anchor="start">
                {r.name}
              </T>
              <T x={178} y={80 + k * 98} size={13.5} anchor="start" color={TPAL.muted}>
                {r.why}
              </T>
              {k === 0 && (
                <g>
                  {["#2563eb", "#8b4a1f", "#16a34a"].map((c, j) => (
                    <g key={c}>
                      <rect x={34} y={36 + j * 17} width={76} height={11} rx={3} fill={c} />
                      <rect x={110} y={39 + j * 17} width={28} height={5} rx={1.5} fill={r.c} />
                    </g>
                  ))}
                </g>
              )}
              {k === 1 && (
                <g fill="none" stroke={TPAL.steelStroke} strokeWidth={2}>
                  <path d="M62,192 L76,124 H84 L98,192 M56,140 H104 M66,172 L92,152 M94,172 L68,152" />
                  <path d="M28,132 Q42,146 58,144 M102,144 Q124,150 146,132" stroke={r.c} strokeWidth={2.6} />
                </g>
              )}
              {k === 2 && (
                <g>
                  <rect x={40} y={232} width={96} height={48} rx={9} fill="#e2e8f0" stroke={TPAL.steelStroke} strokeWidth={1.6} />
                  <path d="M52,244 h72 v8 h-72 v8 h72 v8 h-72" fill="none" stroke={r.c} strokeWidth={2.6} strokeLinejoin="round" />
                </g>
              )}
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function GardenScene({ state, onChange }: { state: State; onChange: (l: Line) => void }) {
  const tested = state.checked;
  const v = lampVolts(state);
  const g = lineMass(state);
  const metal = METALS[state.metal];
  const heavy = g > MAX_MASS;
  const lean = tested && heavy ? 9 : 0;
  const sag = 8 + Math.min(34, g / 70);
  const width = 1.4 + SECTIONS[state.section] * 0.65;
  const t = useLiveClock(tested, 1);
  const set = (d: Partial<Line>) => onChange({ metal: state.metal, section: state.section, ...d });
  const wire = (dy: number) => `M44,${120 + dy} Q${q(80 + lean / 2)},${q(112 + dy + sag * 0.6)} ${118 + lean},${104 + dy} Q${q(158)},${q(110 + dy + sag)} ${198 - lean},${104 + dy}`;
  return (
    <Lienzo label={`Cable de ${metal.name.toLowerCase()} de ${n(SECTIONS[state.section])} mm² entre la caseta y la lámpara del jardín`}>
      {(id) => (
        <>
          <path d="M8,232 H232" stroke={TPAL.ok} strokeWidth={3} strokeLinecap="round" />
          <path d="M12,232 V128 L36,104 L60,128 V232 Z" fill={`url(#${id}-wood)`} stroke={TPAL.woodStroke} strokeWidth={1.4} />
          <rect x={16} y={176} width={40} height={26} rx={3} fill="#1e293b" />
          <T x={36} y={194} size={12} bold color="#ffffff">
            {`${BATTERY} V`}
          </T>
          {[118 + lean, 198 - lean].map((x, k) => (
            <line key={k} x1={x} y1={94} x2={k === 0 ? 118 : 198} y2={232} stroke={tested && heavy ? TPAL.warn : TPAL.woodStroke} strokeWidth={6} strokeLinecap="round" />
          ))}
          <path d={wire(0)} fill="none" stroke={metal.color} strokeWidth={q(width)} strokeLinecap="round" />
          <path d={wire(16)} fill="none" stroke={metal.color} strokeWidth={q(width)} strokeLinecap="round" />
          {tested && <path d={wire(0)} fill="none" stroke="#38bdf8" strokeWidth={2} strokeDasharray="4 14" strokeDashoffset={q(-t * 40)} strokeLinecap="round" />}
          <TechLamp x={214} y={150} glow={tested ? Math.max(0.08, Math.min(1, (v - 3) / 8.5)) : 0} />
          <path d={`M${198 - lean},120 L206,138`} stroke={metal.color} strokeWidth={2} />
          <T x={118} y={256} size={12.5} color={TPAL.muted}>
            {`${DISTANCE} m; ida y vuelta, ${2 * DISTANCE} m de cable`}
          </T>
          {tested && <Badge x={118} y={290} text={v < MIN_VOLTS ? "la lámpara luce poco" : heavy ? "los postes se doblan" : "luce y aguanta"} tone={v >= MIN_VOLTS && !heavy ? "ok" : "warn"} />}
          <T x={118} y={62} size={13} bold color={metal.color}>
            {`${metal.name}; ${n(SECTIONS[state.section])} mm²`}
          </T>

          <Caption x={248} y={22} text="Metal del cable" />
          {METALS.map((m, k) => (
            <TrayCard key={m.name} x={248} y={28 + k * 36} w={216} h={32} title={m.name} sub={`ρ = ${n(m.rho, 3)} Ω·mm²/m; ${n(m.density)} g/cm³`} swatch={m.color} active={state.metal === k} label={`metal: ${m.name}`} onPress={() => set({ metal: k })} />
          ))}
          <Caption x={248} y={156} text="Sección en milímetros cuadrados" />
          {SECTIONS.map((s, k) => (
            <Chip key={s} x={248 + k * 44} y={162} w={40} text={n(s)} label={`sección: ${n(s)} mm²`} active={state.section === k} onPress={() => set({ section: k })} />
          ))}
          <Caption x={248} y={210} text="Prueba" />
          <SpecRow x={248} y={216} w={216} label="resistencia del cable" value={tested ? `${n(lineOhms(state))} Ω` : "sin probar"} status={!tested ? "pending" : v >= MIN_VOLTS ? "ok" : "fail"} />
          <SpecRow x={248} y={244} w={216} label={`llegan ≥ ${MIN_VOLTS} V`} value={tested ? `${n(v)} V` : "sin probar"} status={!tested ? "pending" : v >= MIN_VOLTS ? "ok" : "fail"} />
          <SpecRow x={248} y={272} w={216} label={`pesa ≤ ${MAX_MASS} g`} value={tested ? `${g} g` : "sin probar"} status={!tested ? "pending" : heavy ? "fail" : "ok"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L20ResistenciaConductor() {
  const [state, setState] = useNotebookState("tec3-20", INITIAL, validate);
  const result = state.checked ? checkLine(state) : null;
  const pages: NotebookPage[] = [
    { title: "Largo, grosor y material", beats: 4, tutor: { say: ["Piensa en una tubería: cuanto más larga y estrecha, más cuesta que pase el agua."] } },
    {
      title: "La resistencia se calcula",
      beats: 3,
      tutor: { say: ["Si la longitud va en metros y la sección en mm², la resistencia sale directamente en ohmios."], doubts: [{ id: "rho", label: "¿Qué es ρ?", message: "La resistividad: la resistencia de un hilo de ese material de 1 m de largo y 1 mm² de sección." }] },
    },
    {
      title: "Un cable largo pierde tensión",
      beats: 3,
      tutor: { say: ["La corriente tiene que ir y volver, así que cuentan los dos conductores."], doubts: [{ id: "calor", label: "¿Dónde va esa tensión?", message: "Se convierte en calor a lo largo del cable. Por eso un cable demasiado fino se calienta." }] },
    },
    { title: "Cada metal en su sitio", beats: 3, tutor: { say: ["Unas veces conviene que el cable resista poco y otras, que se caliente mucho."] } },
    {
      title: "Lleva la luz al jardín",
      done: result?.ok === true,
      tutor: { say: ["Hay dos exigencias que tiran en sentidos contrarios: más sección pierde menos tensión, pero pesa más."], doubts: [{ id: "pista", label: "Dame una pista", message: "Con 2 A solo puedes perder 1 V, así que el cable debe tener 0,5 Ω como máximo." }] },
    },
  ];
  return (
    <Notebook lessonId="tec3-20" title="La resistencia de un conductor" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; conductores"
              title="Largo, grosor y material"
              beat={beat}
              steps={[
                <p key="a">Todo cable opone algo de <strong>resistencia</strong> al paso de la corriente, aunque sea poca.</p>,
                <p key="b">Con el doble de <strong>longitud</strong>, la resistencia se duplica.</p>,
                <p key="c">Con el doble de <strong>sección</strong>, la corriente tiene más sitio y la resistencia baja a la mitad.</p>,
                <p key="d">También cuenta el <strong>material</strong>: el constantán resiste casi treinta veces más que el cobre.</p>,
              ]}
            >
              <WiresScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; cálculo"
              title="La resistencia se calcula"
              beat={beat}
              steps={[
                <div key="a">
                  <p>Las tres cosas caben en una fórmula. ρ es la <strong>resistividad</strong> del material:</p>
                  <Formula tex={String.raw`R = \rho \cdot \dfrac{L}{S} = 0{,}5 \cdot \dfrac{10}{0{,}5} = 10\ \Omega`} />
                </div>,
                <div key="b">
                  <p>Con un hilo del doble de sección:</p>
                  <Formula tex={String.raw`R = 0{,}5 \cdot \dfrac{10}{1} = 5\ \Omega`} />
                </div>,
                <div key="c">
                  <p>Conocida la resistencia, la ley de Ohm da la corriente:</p>
                  <Formula tex={String.raw`I = \dfrac{V}{R} = \dfrac{10}{5} = 2\ \text{A}`} />
                </div>,
              ]}
            >
              <FormulaScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; caída de tensión"
              title="Un cable largo pierde tensión"
              beat={beat}
              steps={[
                <p key="a">Una batería alimenta una lámpara a 25 m. Hacen falta 50 m de cable: los de ida y los de vuelta.</p>,
                <div key="b">
                  <p>En cobre de 1 mm², esos 50 m tienen 0,85 Ω. Con 2 A se quedan:</p>
                  <Formula tex={String.raw`V = I \cdot R = 2 \cdot 0{,}85 = 1{,}7\ \text{V}`} />
                </div>,
                <div key="c">
                  <p>A la lámpara llegan 12 − 1,7 = 10,3 V y luce menos.</p>
                  <Note tone="blue">Por eso, a más distancia o más corriente, se usa más sección.</Note>
                </div>,
              ]}
            >
              <DropScene beat={beat} />
            </TheorySheet>
          );
        if (page === 3)
          return (
            <TheorySheet
              eyebrow="Explicar; materiales"
              title="Cada metal en su sitio"
              beat={beat}
              steps={[
                <p key="a">El <strong>cobre</strong> tiene muy poca resistividad. Es el metal habitual en los cables de casa.</p>,
                <p key="b">El <strong>aluminio</strong> conduce algo peor, pero pesa mucho menos. Se usa en las líneas de alta tensión.</p>,
                <p key="c">El <strong>nicrom</strong> resiste mucho. En un tostador interesa justo eso: que el hilo se caliente.</p>,
              ]}
            >
              <MetalsScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="elegir un cable"
            title="Lleva la luz al jardín"
            lead={<>La lámpara está a {DISTANCE} m y pide {LAMP_CURRENT} A. Deben llegarle {MIN_VOLTS} V como mínimo con un cable de {MAX_MASS} g como máximo.</>}
            hint="Elige el metal y la sección en el dibujo. Recuerda que el cable va y vuelve."
            action="Encender"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <GardenScene state={state} onChange={(l) => setState({ ...l, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
