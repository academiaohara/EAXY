"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, ForceArrow, TPAL } from "../tec1/dibujo-tec";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, TrayCard } from "./piezas";

/** Tecnología 3.º ESO · 02 Materiales y procesos · 5. Plásticos y materiales compuestos. */

/** Granza: temperatura a la que fluye, a la que cuelga por exceso de fluidez y a la que se degrada (°C); orientativas. */
export const PLASTICS = [
  { name: "Baquelita", kind: "termoestable", melt: null, sag: null, burn: 300, fill: "#5b3a29" },
  { name: "Polietileno", kind: "termoplástico", melt: 140, sag: 240, burn: 320, fill: "#93c5fd" },
  { name: "PET", kind: "termoplástico", melt: 250, sag: 290, burn: 320, fill: "#99f6e4" },
] as const;
export const TEMPS = [100, 200, 270, 350] as const;
export const NOZZLES = ["maciza", "anular"] as const;
export const AIR = [0, 1, 6] as const;

export type Blow = { mat: number; temp: number; nozzle: number; air: number };
export type Outcome = "duro" | "quemado" | "cuelga" | "macizo" | "tubo" | "medio" | "botella";

/** Qué sale de la máquina: manda el primer problema que encuentra el plástico en su recorrido. */
export function blow(b: Blow): Outcome {
  const p = PLASTICS[b.mat];
  const t = TEMPS[b.temp];
  if (t >= p.burn) return "quemado";
  if (p.melt === null || t < p.melt) return "duro";
  if (t >= p.sag) return "cuelga";
  if (b.nozzle === 0) return "macizo";
  if (AIR[b.air] === 0) return "tubo";
  if (AIR[b.air] < 6) return "medio";
  return "botella";
}

export function checkBottle(b: Blow) {
  const p = PLASTICS[b.mat];
  const t = TEMPS[b.temp];
  const out = blow(b);
  const messages: Record<Outcome, string> = {
    quemado: `A ${t} °C ${p.kind === "termoestable" ? "la baquelita no se funde: se carboniza" : `el ${p.name} se degrada y sale quemado`}.`,
    duro: p.melt === null ? "La baquelita es termoestable: una vez endurecida no vuelve a fundirse, así que no se puede soplar. Hace falta un termoplástico." : `A ${t} °C el ${p.name} sigue duro y no pasa por la boquilla. Necesita más temperatura.`,
    cuelga: `A ${t} °C el ${p.name} está demasiado líquido: el tubo se descuelga antes de cerrar el molde. Baja la temperatura.`,
    macizo: "La boquilla maciza saca una barra sin hueco y el aire no tiene dónde entrar. Hace falta un tubo.",
    tubo: "El tubo está bien, pero sin aire no se hincha y no toca las paredes del molde.",
    medio: "Con 1 bar el tubo se hincha a medias y no copia la forma del molde. Hace falta más presión.",
    botella: `Botella terminada: el tubo de ${p.name} sale blando a ${t} °C y ${AIR[b.air]} bar de aire lo pegan a las paredes del molde.`,
  };
  return { ok: out === "botella", message: messages[out] };
}

type State = Blow & { checked: boolean };
const INITIAL: State = { mat: 0, temp: 0, nozzle: 0, air: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { mat: index(s.mat, 3, 0), temp: index(s.temp, 4, 0), nozzle: index(s.nozzle, 2, 0), air: index(s.air, 3, 0), checked: s.checked === true };
};

const PLASTIC = "#60a5fa";
const PLASTIC_DARK = "#1d4ed8";

function ProcessesScene({ beat }: { beat: number }) {
  const names = ["Inyección", "Extrusión", "Soplado", "Termoconformado"];
  const uses = ["tapones; carcasas", "tubos; perfiles", "botellas; garrafas", "bandejas; vasos"];
  return (
    <Lienzo label="Cuatro procesos para dar forma al plástico: inyección, extrusión, soplado y termoconformado">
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
                <T x={x} y={y + 144} size={12} color={TPAL.muted}>
                  {uses[k]}
                </T>
              </g>
            );
          })}
          <rect x={24} y={74} width={92} height={24} rx={3} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} />
          <rect x={52} y={80} width={64} height={12} fill={PLASTIC} />
          <path d="M116,74 L132,82 V90 L116,98 Z" fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} />
          <ForceArrow x1={28} y1={86} x2={52} y2={86} color={TPAL.warn} />
          <rect x={132} y={46} width={88} height={80} rx={2} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
          <path d="M132,83 H156 V60 H200 V72 H170 V100 H200 V112 H156 V89 H132 Z" fill={PLASTIC} stroke={PLASTIC_DARK} />
          {beat >= 1 && (
            <g>
              <rect x={262} y={70} width={84} height={34} rx={3} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} />
              <rect x={284} y={78} width={62} height={18} fill={PLASTIC} />
              <path d="M346,66 H358 V82 H346 Z M346,92 H358 V108 H346 Z" fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
              <rect x={346} y={82} width={104} height={10} fill={PLASTIC} stroke={PLASTIC_DARK} />
              <ForceArrow x1={408} y1={112} x2={446} y2={112} color={TPAL.warn} />
            </g>
          )}
          {beat >= 2 && (
            <g>
              <path d="M66,196 H112 V206 Q92,212 92,226 V274 H66 Z M178,196 H132 V206 Q152,212 152,226 V274 H178 Z" fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
              <path d="M114,198 V208 Q94,214 94,228 V272 H150 V228 Q150,214 130,208 V198" fill="#dbeafe" stroke={PLASTIC} strokeWidth={4} />
              <ForceArrow x1={122} y1={196} x2={122} y2={226} color={TPAL.warn} />
              <ForceArrow x1={122} y1={246} x2={102} y2={246} color={TPAL.warn} width={2} />
              <ForceArrow x1={122} y1={246} x2={142} y2={246} color={TPAL.warn} width={2} />
            </g>
          )}
          {beat >= 3 && (
            <g>
              <path d="M280,236 H308 L320,264 H396 L408,236 H436 V274 H280 Z" fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
              <path d="M276,233 H310 L322,261 H394 L406,233 H440" fill="none" stroke={PLASTIC} strokeWidth={5} strokeLinejoin="round" />
              <path d="M276,212 H440" stroke={PLASTIC} strokeWidth={4} strokeDasharray="6 5" />
              <ForceArrow x1={358} y1={216} x2={358} y2={252} color={TPAL.warn} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function HeatScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Cadenas sueltas de un termoplástico y cadenas unidas por puentes de un termoestable">
      {() => (
        <>
          <T x={122} y={40} size={16} bold color={PLASTIC_DARK}>
            Termoplástico
          </T>
          {[0, 1, 2, 3].map((k) => (
            <path key={k} d={`M40,${74 + k * 28} q20,-16 41,0 t41,0 t41,0 t41,0`} fill="none" stroke={PLASTIC} strokeWidth={5} strokeLinecap="round" />
          ))}
          <T x={122} y={204} size={12.5}>
            cadenas sueltas
          </T>
          <Badge x={122} y={234} text="con calor se ablanda" tone="blue" />
          <T x={122} y={274} size={12.5} bold color={TPAL.ok}>
            se puede fundir otra vez
          </T>
          {beat >= 1 && (
            <g>
              <T x={358} y={40} size={16} bold color="#7c2d12">
                Termoestable
              </T>
              {[0, 1, 2, 3].map((k) => (
                <path key={k} d={`M276,${74 + k * 28} q20,-16 41,0 t41,0 t41,0 t41,0`} fill="none" stroke="#a16207" strokeWidth={5} strokeLinecap="round" />
              ))}
              {[0, 1, 2].flatMap((k) => [317, 399].map((x) => <line key={`${k}-${x}`} x1={x} x2={x} y1={74 + k * 28} y2={102 + k * 28} stroke="#7c2d12" strokeWidth={4} />))}
              <T x={358} y={204} size={12.5}>
                cadenas unidas por puentes
              </T>
              <Badge x={358} y={234} text="con calor no se ablanda" tone="warn" />
              <T x={358} y={274} size={12.5} bold color={TPAL.warn}>
                si se calienta mucho, se quema
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function CompositeScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un compuesto: fibras que resisten y resina que las une">
      {() => (
        <>
          <g transform="translate(60 70)">
            {[0, 1, 2].map((k) => (
              <g key={k} transform={`translate(0 ${k * 46})`}>
                <path d="M0,40 L60,0 H300 L240,40 Z" fill={beat >= 1 ? "#fde68a" : "#ffffff"} fillOpacity={0.85} stroke={beat >= 1 ? "#a16207" : TPAL.panelBorder} strokeWidth={1.3} />
                {k % 2 === 0
                  ? [0, 1, 2, 3].map((j) => <line key={j} x1={12 + j * 12 - 2} x2={252 + j * 12 - 2} y1={33 - j * 8} y2={33 - j * 8} stroke="#1f2937" strokeWidth={2.4} />)
                  : Array.from({ length: 10 }, (_, j) => <line key={j} x1={16 + j * 24} x2={64 + j * 24} y1={35} y2={3} stroke="#1f2937" strokeWidth={2.4} />)}
              </g>
            ))}
          </g>
          <T x={372} y={92} size={13} bold anchor="start">
            fibras;
          </T>
          <T x={372} y={110} size={12.5} anchor="start" color={TPAL.muted}>
            resisten
          </T>
          {beat >= 1 && (
            <g>
              <T x={372} y={140} size={13} bold anchor="start" color="#a16207">
                resina;
              </T>
              <T x={372} y={158} size={12.5} anchor="start" color={TPAL.muted}>
                las une y reparte
              </T>
            </g>
          )}
          {beat >= 2 && <Badge x={240} y={250} text="palas de aerogenerador; bicicletas; barcos" tone="ok" />}
          {beat >= 2 && <Badge x={240} y={284} text="caro y difícil de reciclar" tone="warn" />}
        </>
      )}
    </Lienzo>
  );
}

const MOLD_L = "M74,150 H126 V164 Q98,172 98,192 V270 H74 Z";
const MOLD_R = "M206,150 H154 V164 Q182,172 182,192 V270 H206 Z";

/** Máquina de soplado: tolva, husillo, boquilla y molde abierto en dos mitades con lo que haya salido. */
function BlowMachine({ id, mat, nozzle, out }: { id: string; mat: number; nozzle: number; out: Outcome | null }) {
  const p = PLASTICS[mat];
  const burnt = out === "quemado";
  const fill = burnt ? "#292524" : p.fill;
  return (
    <g>
          <path d="M34,30 H92 L74,62 H52 Z" fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.3} />
          {[44, 56, 68, 80].map((x, k) => (
            <circle key={x} cx={x} cy={26 + (k % 2) * 7} r={5} fill={p.fill} stroke={TPAL.ink} strokeWidth={0.8} />
          ))}
          <rect x={30} y={62} width={148} height={34} rx={4} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
          <rect x={40} y={70} width={128} height={18} fill={burnt ? "#292524" : out && out !== "duro" ? p.fill : TPAL.steelLight} stroke={TPAL.steelStroke} />
          <path d="M44,88 l10,-18 M62,88 l10,-18 M80,88 l10,-18 M98,88 l10,-18 M116,88 l10,-18" stroke={TPAL.steelStroke} strokeWidth={3} />
          <path d="M124,96 H156 V122 H124 Z" fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
          <rect x={132} y={112} width={16} height={10} fill="#ffffff" />
          {nozzle === 1 && <rect x={137} y={106} width={6} height={16} fill={TPAL.ink} />}
          <path d={MOLD_L} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.4} />
          <path d={MOLD_R} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.4} />
          {out === "duro" && <circle cx={140} cy={117} r={6} fill={p.fill} stroke={TPAL.warn} strokeWidth={1.6} />}
          {(out === "macizo" || burnt) && <rect x={132} y={122} width={16} height={burnt ? 70 : 138} rx={burnt ? 6 : 0} fill={fill} stroke={TPAL.warn} strokeWidth={1.4} />}
          {out === "cuelga" && <path d="M133,122 Q136,190 126,250 Q120,284 140,288 Q160,284 154,250 Q144,190 147,122 Z" fill={fill} stroke={TPAL.warn} strokeWidth={1.4} />}
          {out === "tubo" && <path d="M132,122 V262 H148 V122" fill="#ffffff" stroke={fill} strokeWidth={4} />}
          {out === "medio" && <path d="M132,122 V160 Q116,182 118,214 Q120,250 140,258 Q160,250 162,214 Q164,182 148,160 V122" fill="#ffffff" stroke={fill} strokeWidth={4} />}
          {out === "botella" && <path d="M130,122 V166 Q101,174 101,193 V267 H179 V193 Q179,174 150,166 V122" fill="#ffffff" fillOpacity={0.6} stroke={fill} strokeWidth={5} strokeLinejoin="round" />}
          {(out === "medio" || out === "botella") && <ForceArrow x1={140} y1={130} x2={140} y2={196} color={TPAL.warn} width={2} />}
          <T x={186} y={83} size={12} anchor="start" color={TPAL.muted}>
            husillo
          </T>
          <T x={66} y={222} size={12} anchor="end" color={TPAL.muted}>
            molde
          </T>
    </g>
  );
}

function BlowStepsScene({ beat }: { beat: number }) {
  const outs: Outcome[] = ["tubo", "tubo", "medio", "botella"];
  const text = ["sale un tubo de plástico blando", "el molde se cierra y pinza el fondo", "entra aire a presión", "el plástico copia el molde y se enfría"];
  const open = beat === 0 ? 34 : 0;
  return (
    <Lienzo label={`Soplado de una botella, paso ${beat + 1}`}>
      {(id) => (
        <g transform="translate(100 0)">
          <path d="M34,30 H92 L74,62 H52 Z" fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.3} />
          <rect x={30} y={62} width={148} height={34} rx={4} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
          <rect x={40} y={70} width={128} height={18} fill={PLASTIC} stroke={TPAL.steelStroke} />
          <path d="M124,96 H156 V122 H124 Z" fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
          <path d={MOLD_L} transform={`translate(${-open} 0)`} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.4} />
          <path d={MOLD_R} transform={`translate(${open} 0)`} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.4} />
          {outs[beat] === "tubo" && <path d={beat === 0 ? "M132,122 V262 M148,122 V262" : "M132,122 V262 H148 V122"} fill="none" stroke={PLASTIC} strokeWidth={4} />}
          {outs[beat] === "medio" && <path d="M132,122 V160 Q116,182 118,214 Q120,250 140,258 Q160,250 162,214 Q164,182 148,160 V122" fill="#dbeafe" stroke={PLASTIC} strokeWidth={4} />}
          {outs[beat] === "botella" && <path d="M130,122 V166 Q101,174 101,193 V267 H179 V193 Q179,174 150,166 V122" fill="#dbeafe" stroke={PLASTIC} strokeWidth={5} strokeLinejoin="round" />}
          {beat >= 2 && <ForceArrow x1={140} y1={130} x2={140} y2={196} color={TPAL.warn} width={2.2} />}
          {beat === 2 && (
            <g>
              <ForceArrow x1={140} y1={216} x2={122} y2={216} color={TPAL.warn} width={1.8} />
              <ForceArrow x1={140} y1={216} x2={158} y2={216} color={TPAL.warn} width={1.8} />
            </g>
          )}
          <Badge x={140} y={298} text={text[beat]} tone="blue" />
        </g>
      )}
    </Lienzo>
  );
}

const OUT_LABEL: Record<Outcome, string> = {
  duro: "no sale plástico",
  quemado: "plástico quemado",
  cuelga: "el tubo se descuelga",
  macizo: "barra maciza",
  tubo: "tubo sin hinchar",
  medio: "botella a medias",
  botella: "botella completa",
};

function BlowScene({ state, onChange }: { state: State; onChange: (b: Blow) => void }) {
  const { mat, temp, nozzle, air } = state;
  const cur: Blow = { mat, temp, nozzle, air };
  const out = state.checked ? blow(cur) : null;
  return (
    <Lienzo label={`Máquina de soplado con ${PLASTICS[mat].name}, ${TEMPS[temp]} °C, boquilla ${NOZZLES[nozzle]} y ${AIR[air]} bar`}>
      {(id) => (
        <>
          <BlowMachine id={id} mat={mat} nozzle={nozzle} out={out} />
          {out && <Badge x={140} y={302} text={OUT_LABEL[out]} tone={out === "botella" ? "ok" : "warn"} />}
          <Caption x={266} y={30} text="Granza" />
          {PLASTICS.map((p, k) => (
            <TrayCard key={p.name} x={266} y={36 + k * 32} w={196} h={28} title={p.name} sub={p.melt ? `${p.kind}; fluye a ${p.melt} °C` : p.kind} swatch={p.fill} active={mat === k} label={`granza: ${p.name}`} onPress={() => onChange({ ...cur, mat: k })} />
          ))}
          <Caption x={266} y={152} text="Temperatura; °C" />
          {TEMPS.map((t, k) => (
            <Chip key={t} x={266 + k * 50} y={158} w={46} text={String(t)} label={`temperatura: ${t} °C`} active={temp === k} onPress={() => onChange({ ...cur, temp: k })} />
          ))}
          <Caption x={266} y={206} text="Boquilla" />
          {NOZZLES.map((t, k) => (
            <Chip key={t} x={266 + k * 100} y={212} w={96} text={t} label={`boquilla ${t}`} active={nozzle === k} onPress={() => onChange({ ...cur, nozzle: k })} />
          ))}
          <Caption x={266} y={260} text="Aire a presión; bar" />
          {AIR.map((t, k) => (
            <Chip key={t} x={266 + k * 67} y={266} w={62} text={String(t)} label={`aire: ${t} bar`} active={air === k} onPress={() => onChange({ ...cur, air: k })} />
          ))}
        </>
      )}
    </Lienzo>
  );
}

export default function L10Plasticos() {
  const [state, setState] = useNotebookState("tec3-10", INITIAL, validate);
  const result = state.checked ? checkBottle(state) : null;

  const pages: NotebookPage[] = [
    {
      title: "Un proceso para cada forma",
      beats: 4,
      tutor: {
        say: ["La forma del producto delata su proceso: mira si es maciza, hueca o larga y constante."],
        doubts: [{ id: "serie", label: "¿Por qué un tapón es tan barato?", message: "El molde es caro, pero saca una pieza cada pocos segundos. A 30 s por pieza salen 120 en una hora, y el molde se reparte entre miles." }],
      },
    },
    { title: "Cómo se sopla una botella", beats: 4, tutor: { say: ["El aire empuja el plástico blando contra las paredes frías del molde."] } },
    { title: "El calor no los trata igual", beats: 2, tutor: { say: ["Los puentes entre cadenas impiden que un termoestable vuelva a fluir."] } },
    { title: "Fibra y resina, mejor juntas", beats: 3, tutor: { say: ["Las capas se colocan con las fibras cruzadas para resistir en varias direcciones."] } },
    {
      title: "Sopla una botella",
      done: result?.ok === true,
      tutor: {
        say: ["Prepara la máquina y sopla. El dibujo enseña en qué punto falla."],
        doubts: [
          { id: "pista", label: "Dame una pista", message: "Sigue el camino del plástico: primero debe fundirse sin quemarse, después salir como un tubo y al final hincharse." },
          { id: "pet", label: "¿Así se hacen las botellas de agua?", message: "Casi: las de PET suelen partir de una pieza inyectada, la preforma, que se calienta y se sopla. Las de detergente, de polietileno, sí nacen de un tubo." },
        ],
      },
    },
  ];

  return (
    <Notebook lessonId="tec3-10" title="Plásticos y materiales compuestos" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; transformar plásticos"
              title="Un proceso para cada forma"
              beat={beat}
              steps={[
                <p key="a"><strong>Inyección</strong>: el plástico fundido llena un molde a presión. Es muy rápida en series grandes.</p>,
                <p key="b"><strong>Extrusión</strong>: sale sin parar por una boquilla con la forma del perfil.</p>,
                <p key="c"><strong>Soplado</strong>: el aire hincha un tubo blando. Deja piezas huecas.</p>,
                <p key="d"><strong>Termoconformado</strong>: una lámina caliente se adapta al molde con vacío.</p>,
              ]}
            >
              <ProcessesScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; soplado"
              title="Cómo se sopla una botella"
              beat={beat}
              steps={[
                <p key="a">La granza se funde en el husillo y sale por una boquilla <strong>anular</strong>: un tubo hueco.</p>,
                <p key="b">Las dos mitades del molde se cierran y sellan el fondo.</p>,
                <p key="c">El aire a presión hincha el tubo desde dentro.</p>,
                <p key="d">El plástico toca las paredes, se enfría y conserva la forma.</p>,
              ]}
            >
              <BlowStepsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; estructura"
              title="El calor no los trata igual"
              beat={beat}
              steps={[
                <p key="a">En un <strong>termoplástico</strong> las cadenas están sueltas: con calor resbalan y el material se moldea. El PET, el PVC y el polietileno son así.</p>,
                <div key="b">
                  <p>En un <strong>termoestable</strong> las cadenas quedan unidas al fabricarlo. La baquelita y la resina epoxi ya no se ablandan.</p>
                  <Note tone="blue">Por eso el mango de una sartén es termoestable y una botella es termoplástica.</Note>
                </div>,
              ]}
            >
              <HeatScene beat={beat} />
            </TheorySheet>
          );
        if (page === 3)
          return (
            <TheorySheet
              eyebrow="Explicar; compuestos"
              title="Fibra y resina, mejor juntas"
              beat={beat}
              steps={[
                <p key="a">El <strong>refuerzo</strong> son fibras de vidrio o de carbono. Aguantan los tirones, pero sueltas no forman una pieza.</p>,
                <p key="b">La <strong>matriz</strong> es una resina que une las fibras, reparte la carga y da la forma. Al curar, se endurece.</p>,
                <p key="c">El resultado es ligero y muy resistente, aunque caro y difícil de separar al reciclar.</p>,
              ]}
            >
              <CompositeScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="soplar"
            title="Sopla una botella"
            lead="Prepara la máquina para que salga una botella hueca que copie todo el molde."
            hint="Elige granza, temperatura, boquilla y aire en el dibujo. Hay más de una combinación que funciona."
            action="Soplar"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <BlowScene state={state} onChange={(b) => setState({ ...b, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
