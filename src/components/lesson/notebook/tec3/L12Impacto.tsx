"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { ChallengeSheet, Lienzo, T, TheorySheet, Turn } from "./hoja";
import { Caption, SpecRow, TrayCard } from "./piezas";

/** Tecnología 3.º ESO · 02 Materiales y procesos · 7. Impacto ambiental y prevención de riesgos. */

/** Energía para obtener 1 kg, en MJ; valores orientativos. */
export const ENERGY = [
  { name: "Aluminio", virgin: 180, recycled: 15 },
  { name: "Plástico PET", virgin: 80, recycled: 30 },
  { name: "Acero", virgin: 30, recycled: 10 },
] as const;

/** Peligros del taladro con su probabilidad y su gravedad de partida, de 1 a 5. */
export const HAZARDS = [
  { name: "viruta en los ojos", p: 4, g: 4 },
  { name: "la pieza gira", p: 4, g: 3 },
  { name: "enganche con la broca", p: 3, g: 5 },
] as const;
export const MEASURES = [
  { name: "Resguardo", sub: "pantalla en la máquina; 40 €", cost: 40, fill: TPAL.water },
  { name: "Mordaza", sub: "sujeta la pieza; 15 €", cost: 15, fill: TPAL.steelDark },
  { name: "Velocidad correcta", sub: "norma de uso; 0 €", cost: 0, fill: "#a7f3d0" },
  { name: "Pelo y mangas recogidos", sub: "norma de uso; 0 €", cost: 0, fill: "#a7f3d0" },
  { name: "Gafas", sub: "protección personal; 5 €", cost: 5, fill: "#fde68a" },
  { name: "Guantes", sub: "protección personal; 5 €", cost: 5, fill: "#fde68a" },
] as const;
export const BUDGET = 55;
/** Un riesgo de hasta 6 se considera bajo. */
export const LOW = 6;

export type Setup = boolean[];

export const setupCost = (s: Setup) => MEASURES.reduce((t, m, k) => t + (s[k] ? m.cost : 0), 0);

/** Riesgo de cada peligro con las medidas puestas: probabilidad por gravedad. */
export function risks(s: Setup) {
  const [guard, clamp, speed, hair, glasses, gloves] = s;
  const level = HAZARDS.map((h) => ({ p: h.p as number, g: h.g as number }));
  if (guard) level[0].p = 1;
  else if (speed) level[0].p = 3;
  if (glasses) level[0].g = 2;
  if (clamp) level[1].p = 1;
  if (gloves) level[1].g = 2;
  if (hair) level[2].p = 1;
  if (gloves) level[2].p = Math.min(5, level[2].p + 2);
  return level.map((l) => ({ ...l, value: l.p * l.g }));
}

export const riskName = (v: number) => (v <= LOW ? "bajo" : v < 15 ? "medio" : "alto");

export function checkSetup(s: Setup) {
  const r = risks(s);
  const cost = setupCost(s);
  const worst = r.reduce((b, x, k) => (x.value > r[b].value ? k : b), 0);
  if (r[worst].value > LOW) {
    const { p, g, value } = r[worst];
    const tail =
      worst === 2 && s[5]
        ? "Los guantes empeoran este peligro: la broca los engancha y arrastra la mano."
        : worst === 0 && s[4]
          ? "Las gafas bajan la gravedad, pero las virutas siguen saltando: actúa también sobre la probabilidad."
          : worst === 0
            ? "Hay que evitar que la viruta salte o que llegue a los ojos."
            : worst === 1
              ? "Sujetar la pieza con la mano no basta cuando la broca se atasca."
              : "Nada suelto debe quedar cerca de la broca.";
    return { ok: false, message: `Riesgo ${riskName(value)} de «${HAZARDS[worst].name}»: ${p} × ${g} = ${value}, y debe quedar en ${LOW} o menos. ${tail}` };
  }
  if (cost > BUDGET) return { ok: false, message: `Los tres riesgos son bajos, pero las medidas cuestan ${cost} € y hay ${BUDGET} €. Alguna repite lo que ya hace otra.` };
  const byGuard = s[0] ? "La pantalla actúa en el origen y protege a cualquiera que use la máquina." : "Las gafas son la última barrera: solo protegen si te las pones siempre.";
  return { ok: true, message: `Puesto seguro por ${cost} €: riesgos de ${r.map((x) => x.value).join("; ")}. ${byGuard}` };
}

type State = { on: Setup; checked: boolean };
const INITIAL: State = { on: [false, false, false, false, true, true], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { on: Array.isArray(s.on) && s.on.length === MEASURES.length ? s.on.map((v) => v === true) : INITIAL.on, checked: s.checked === true };
};

function EnergyScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Energía para obtener un kilo de aluminio, PET y acero, nuevo y reciclado">
      {() => (
        <>
          <Caption x={24} y={34} text="Energía para 1 kg; MJ; valores orientativos" />
          {ENERGY.map((e, k) => {
            const y = 56 + k * 74;
            const w = (v: number) => q((v / 180) * 280);
            return (
              <g key={e.name}>
                <T x={106} y={y + 28} size={13.5} bold anchor="end">
                  {e.name}
                </T>
                <rect x={118} y={y} width={w(e.virgin)} height={22} rx={3} fill="#fb923c" stroke={TPAL.warn} />
                <T x={126 + w(e.virgin)} y={y + 16} size={13} bold anchor="start" color={TPAL.warn}>
                  {String(e.virgin)}
                </T>
                {beat >= 1 && (
                  <g>
                    <rect x={118} y={y + 26} width={w(e.recycled)} height={22} rx={3} fill="#4ade80" stroke={TPAL.ok} />
                    <T x={126 + w(e.recycled)} y={y + 42} size={13} bold anchor="start" color={TPAL.ok}>
                      {`${e.recycled}; reciclado`}
                    </T>
                  </g>
                )}
              </g>
            );
          })}
          {beat >= 2 && <Badge x={240} y={292} text="10 kg de aluminio reciclado ahorran 1650 MJ" tone="ok" />}
        </>
      )}
    </Lienzo>
  );
}

function EndOfLifeScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Una lámpara pegada con materiales mezclados y otra atornillada que se separa">
      {(id) => (
        <>
          <T x={122} y={44} size={15} bold color={TPAL.warn}>
            pegada
          </T>
          <g>
            <path d="M92,110 L108,74 H136 L152,110 Z" fill="#93c5fd" stroke={TPAL.ink} strokeWidth={1.2} />
            <rect x={117} y={110} width={10} height={62} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} />
            <rect x={84} y={172} width={76} height={18} rx={3} fill={`url(#${id}-wood)`} stroke={TPAL.woodStroke} />
            <path d="M108,110 q6,8 14,0 q8,8 14,0 M108,172 q6,-8 14,0 q8,-8 14,0" fill="#fde68a" stroke="#a16207" strokeWidth={1.4} />
          </g>
          {beat >= 1 && (
            <g>
              <ForceArrow x1={122} y1={200} x2={122} y2={232} color={TPAL.warn} />
              <Badge x={122} y={250} text="al vertedero; no se separa" tone="warn" />
            </g>
          )}
          {beat >= 2 && (
            <g>
              <T x={358} y={44} size={15} bold color={TPAL.ok}>
                atornillada
              </T>
              <path d="M328,96 L344,60 H372 L388,96 Z" fill="#93c5fd" stroke={TPAL.ink} strokeWidth={1.2} />
              <rect x={353} y={114} width={10} height={54} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} />
              <rect x={320} y={188} width={76} height={18} rx={3} fill={`url(#${id}-wood)`} stroke={TPAL.woodStroke} />
              <path d="M358,98 V112 M358,170 V186" stroke={TPAL.muted} strokeDasharray="3 3" strokeWidth={1.4} />
              {[
                ["plástico", 78],
                ["acero", 144],
                ["madera", 201],
              ].map(([t, y]) => (
                <T key={t} x={408} y={Number(y)} size={12.5} anchor="start" color={TPAL.ok}>
                  {String(t)}
                </T>
              ))}
              <Badge x={358} y={250} text="cada material, a su reciclaje" tone="ok" />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

const CELL = 36;
const MX = (p: number) => 120 + (p - 1) * CELL;
const MY = (g: number) => 238 - g * CELL;
const cellFill = (v: number) => (v <= LOW ? "#bbf7d0" : v < 15 ? "#fde68a" : "#fca5a5");

function RiskMatrixScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Matriz de riesgo: probabilidad por gravedad, de 1 a 5">
      {() => (
        <>
          {[1, 2, 3, 4, 5].flatMap((p) =>
            [1, 2, 3, 4, 5].map((g) => (
              <g key={`${p}-${g}`}>
                <rect x={MX(p)} y={MY(g)} width={CELL} height={CELL} fill={cellFill(p * g)} stroke="#ffffff" strokeWidth={1.6} />
                <T x={MX(p) + CELL / 2} y={MY(g) + 22} size={12} color={TPAL.ink}>
                  {String(p * g)}
                </T>
              </g>
            )),
          )}
          {[1, 2, 3, 4, 5].map((v) => (
            <g key={v}>
              <T x={MX(v) + CELL / 2} y={254} size={12} color={TPAL.muted}>
                {String(v)}
              </T>
              <T x={110} y={MY(v) + 22} size={12} anchor="end" color={TPAL.muted}>
                {String(v)}
              </T>
            </g>
          ))}
          <T x={MX(3) + CELL / 2} y={276} size={13} bold>
            probabilidad
          </T>
          <T x={90} y={152} size={13} bold anchor="end">
            gravedad
          </T>
          {[
            ["bajo; hasta 6", "#bbf7d0"],
            ["medio; de 7 a 14", "#fde68a"],
            ["alto; 15 o más", "#fca5a5"],
          ].map(([t, c], k) => (
            <g key={t}>
              <rect x={326} y={70 + k * 26} width={16} height={16} rx={3} fill={c} stroke={TPAL.ink} strokeWidth={0.6} />
              <T x={350} y={83 + k * 26} size={12.5} anchor="start">
                {t}
              </T>
            </g>
          ))}
          {beat >= 1 && <circle cx={MX(3) + CELL / 2} cy={MY(4) + CELL / 2} r={16} fill="none" stroke={TPAL.ink} strokeWidth={2.6} />}
          {beat >= 2 && (
            <g>
              <ForceArrow x1={MX(3) + CELL / 2 - 12} y1={MY(4) + CELL - 4} x2={MX(1) + CELL / 2 + 13} y2={MY(4) + CELL - 4} color={TPAL.blueprint} />
              <circle cx={MX(1) + CELL / 2} cy={MY(4) + CELL / 2} r={16} fill="none" stroke={TPAL.ok} strokeWidth={2.6} />
              <Badge x={396} y={190} text="de 12 a 4" tone="ok" />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

const LADDER = [
  { name: "Eliminar", ex: "comprar la pieza ya taladrada", c: TPAL.ok },
  { name: "Proteger el origen", ex: "pantalla en la máquina", c: TPAL.blueprint },
  { name: "Organizar", ex: "normas; formación; orden", c: TPAL.accent },
  { name: "Protección personal", ex: "gafas; mascarilla; calzado", c: TPAL.warn },
] as const;

function LadderScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Orden de las medidas de prevención, de la más eficaz a la última barrera">
      {() => (
        <>
          {LADDER.map((l, k) => (
            <g key={l.name} opacity={beat >= k ? 1 : 0.12}>
              <rect x={70 + k * 28} y={36 + k * 62} width={384 - k * 56} height={50} rx={6} fill="#ffffff" stroke={l.c} strokeWidth={1.8} />
              <T x={262} y={57 + k * 62} size={14.5} bold color={l.c}>
                {l.name}
              </T>
              <T x={262} y={76 + k * 62} size={12} color={TPAL.muted}>
                {l.ex}
              </T>
            </g>
          ))}
          <ForceArrow x1={36} y1={280} x2={36} y2={40} color={TPAL.ink} width={2} />
          <text x={24} y={164} fontSize={12.5} fill={TPAL.ink} textAnchor="middle" transform="rotate(-90 24 164)">
            más eficaz
          </text>
        </>
      )}
    </Lienzo>
  );
}

function DrillScene({ state, onChange }: { state: State; onChange: (s: Setup) => void }) {
  const { on, checked } = state;
  const [guard, clamp, speed, hair, glasses, gloves] = on;
  const r = risks(on);
  const cost = setupCost(on);
  const bad = (k: number) => checked && r[k].value > LOW;
  const toggle = (k: number) => onChange(on.map((v, j) => (j === k ? !v : v)));
  return (
    <Lienzo label={`Puesto de taladro con ${MEASURES.filter((_, k) => on[k]).map((m) => m.name.toLowerCase()).join(", ") || "ninguna medida"}`}>
      {(id) => (
        <>
          <rect x={26} y={40} width={16} height={196} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} />
          <rect x={16} y={226} width={150} height={14} rx={2} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
          <rect x={22} y={34} width={92} height={42} rx={6} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
          {speed && (
            <T x={64} y={60} size={11.5} bold color="#ffffff">
              vel. correcta
            </T>
          )}
          <rect x={86} y={76} width={20} height={18} fill={`url(#${id}-steel)`} stroke={TPAL.ink} />
          <path d="M91,94 H101 V160 L96,167 L91,160 Z M91,106 l10,-7 M91,120 l10,-7 M91,134 l10,-7 M91,148 l10,-7" fill={TPAL.steelLight} stroke={TPAL.steelStroke} />
          <rect x={36} y={180} width={122} height={10} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} />
          <g transform={bad(1) ? "rotate(-9 96 172)" : undefined}>
            <rect x={62} y={164} width={70} height={16} fill={`url(#${id}-wood)`} stroke={bad(1) ? TPAL.warn : TPAL.woodStroke} strokeWidth={bad(1) ? 2 : 1.2} />
          </g>
          {bad(1) && <Turn cx={96} cy={174} r={46} from={20} to={-50} color={TPAL.warn} />}
          {clamp && <path d="M46,158 H62 V180 H46 Z M132,158 H148 V180 H132 Z M148,169 H162" fill={TPAL.steelDark} stroke={TPAL.ink} strokeWidth={1.4} />}
          {guard && (
            <g>
              <path d="M74,86 H122 V160 H74 Z" fill="#7dd3fc" fillOpacity={0.4} stroke={TPAL.water} strokeWidth={1.8} />
            </g>
          )}
          {bad(0) && (
            <g stroke={TPAL.warn} strokeWidth={2.2} fill="none" strokeLinecap="round">
              <path d="M108,152 q8,-6 6,-14 M122,140 q10,-4 9,-13 M138,122 q10,-3 10,-11 M112,162 q12,0 16,-7" />
            </g>
          )}
          {/* persona de perfil, mirando a la máquina */}
          <path d="M184,240 V170 Q184,142 208,142 Q230,142 230,170 V240 Z" fill="#475569" stroke={TPAL.ink} strokeWidth={1.2} />
          <path d="M196,160 L162,186 L134,166" fill="none" stroke="#64748b" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={134} cy={165} r={8} fill={gloves ? "#f59e0b" : "#f3c9a5"} stroke={bad(2) && gloves ? TPAL.warn : TPAL.ink} strokeWidth={bad(2) && gloves ? 2.4 : 1.1} />
          <path d="M190,118 Q186,96 206,94 Q226,94 226,116 Q226,138 208,140 Q194,140 192,128 L186,124 Z" fill="#f3c9a5" stroke={TPAL.ink} strokeWidth={1.2} />
          {hair ? (
            <path d="M192,102 Q200,84 220,92 Q232,100 228,120 Q216,116 212,104 Q202,106 192,102 Z M226,98 a8,8 0 1 1 6,12 Z" fill="#5b3a29" stroke={TPAL.ink} />
          ) : (
            <path d="M192,102 Q200,84 220,92 Q236,102 234,132 Q236,156 226,164 Q222,140 212,104 Q202,106 192,102 Z M192,102 Q180,112 176,134 Q188,124 194,108 Z" fill="#5b3a29" stroke={bad(2) ? TPAL.warn : TPAL.ink} strokeWidth={bad(2) ? 2.2 : 1} />
          )}
          {glasses && <path d="M189,110 H202 V119 H190 Z M202,113 H222" fill="#bae6fd" stroke={TPAL.blueprintDark} strokeWidth={2} />}

          <Caption x={262} y={26} text="Medidas; pulsa para poner o quitar" />
          {MEASURES.map((m, k) => (
            <TrayCard key={m.name} x={262} y={32 + k * 31} w={202} h={28} title={m.name} sub={m.sub} swatch={m.fill} active={on[k]} label={`${m.name}: ${on[k] ? "puesta" : "sin poner"}`} onPress={() => toggle(k)} />
          ))}
          {HAZARDS.map((h, k) => (
            <SpecRow key={h.name} x={16} y={246 + k * 24} w={234} label={h.name} value={checked ? `${r[k].p} × ${r[k].g} = ${r[k].value}` : `al empezar ${h.p} × ${h.g}`} status={!checked ? "pending" : bad(k) ? "fail" : "ok"} />
          ))}
          <SpecRow x={262} y={246} w={202} label={`gasto ≤ ${BUDGET} €`} value={`${cost} €`} status={cost <= BUDGET ? "ok" : "fail"} />
          <T x={363} y={290} size={12} color={TPAL.muted}>
            {`riesgo bajo; ${LOW} o menos`}
          </T>
        </>
      )}
    </Lienzo>
  );
}

export default function L12Impacto() {
  const [state, setState] = useNotebookState("tec3-12", INITIAL, validate);
  const result = state.checked ? checkSetup(state.on) : null;

  const pages: NotebookPage[] = [
    {
      title: "La energía que cuesta un kilo",
      beats: 3,
      tutor: {
        say: ["Extraer aluminio del mineral necesita mucha electricidad. Volver a fundirlo, muy poca."],
        doubts: [{ id: "kwh", label: "¿Cuánto es 1650 MJ?", message: "Un kWh son 3,6 MJ, así que son unos 458 kWh: más de lo que gasta una vivienda media en un mes." }],
      },
    },
    { title: "Diseñar pensando en el final", beats: 3, tutor: { say: ["Lo que se puede separar se puede reciclar."] } },
    {
      title: "Medir un riesgo",
      beats: 3,
      tutor: { say: ["Hay dos formas de bajar un riesgo: que ocurra menos o que haga menos daño."] },
    },
    { title: "La última barrera es personal", beats: 4, tutor: { say: ["Las gafas no eliminan el peligro: solo reducen el daño si algo falla."] } },
    {
      title: "Prepara un puesto seguro",
      done: result?.ok === true,
      tutor: {
        say: ["Pon y quita medidas. Evaluar calcula probabilidad por gravedad de cada peligro."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "No toda protección ayuda en todas las máquinas. Mira qué cambia en el enganche con la broca al quitar los guantes." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec3-12" title="Impacto ambiental de los materiales y prevención de riesgos" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; impacto ambiental"
              title="La energía que cuesta un kilo"
              beat={beat}
              steps={[
                <p key="a">Antes de llegar al taller, cada material ya ha gastado energía: extraerlo, transformarlo y transportarlo.</p>,
                <p key="b">Con material <strong>reciclado</strong> se evita la parte más costosa.</p>,
                <div key="c">
                  <p>Para 10 kg de aluminio, el ahorro es:</p>
                  <Formula tex={String.raw`10 \cdot (180 - 15) = 1650\ \text{MJ}`} />
                </div>,
              ]}
            >
              <EnergyScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; fin de vida"
              title="Diseñar pensando en el final"
              beat={beat}
              steps={[
                <p key="a">Esta lámpara une plástico, acero y madera con adhesivo.</p>,
                <p key="b">Cuando se estropea, no hay forma de separar los materiales.</p>,
                <div key="c">
                  <p>Con tornillos, se repara o se desmonta y cada parte se recicla.</p>
                  <Note tone="blue">También ayuda usar menos material, menos tipos distintos y acabados sin sustancias tóxicas.</Note>
                </div>,
              ]}
            >
              <EndOfLifeScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; prevención"
              title="Medir un riesgo"
              beat={beat}
              steps={[
                <p key="a">El <strong>riesgo</strong> une dos preguntas: ¿es probable que pase? ¿Sería grave?</p>,
                <div key="b">
                  <p>Con probabilidad 3 y gravedad 4:</p>
                  <Formula tex={String.raw`3 \cdot 4 = 12`} />
                  <p>Es un riesgo medio: hay que actuar.</p>
                </div>,
                <p key="c">Una medida que baja la probabilidad a 1 deja el riesgo en 4, aunque la gravedad no cambie.</p>,
              ]}
            >
              <RiskMatrixScene beat={beat} />
            </TheorySheet>
          );
        if (page === 3)
          return (
            <TheorySheet
              eyebrow="Explicar; orden de las medidas"
              title="La última barrera es personal"
              beat={beat}
              steps={[
                <p key="a">Lo mejor es <strong>eliminar</strong> el peligro.</p>,
                <p key="b">Si no se puede, se <strong>protege en su origen</strong>: así protege a todos.</p>,
                <p key="c">Después se <strong>organiza</strong> el trabajo.</p>,
                <p key="d">Los <strong>equipos de protección individual</strong> (EPI) van al final: el peligro sigue ahí y dependen de que cada persona los use bien.</p>,
              ]}
            >
              <LadderScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="prevenir"
            title="Prepara un puesto seguro"
            lead={<>Deja los tres riesgos del taladro en {LOW} o menos, con {BUDGET} € como máximo.</>}
            hint="Alguien ha dejado puestos los guantes y las gafas. Pulsa las medidas para ponerlas o quitarlas y evalúa el puesto."
            action="Evaluar"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <DrillScene state={state} onChange={(on) => setState({ on, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
