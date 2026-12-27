"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, q, useLiveClock, useTecId } from "./dibujo-tec";

/** Tecnología 1.º ESO · 10 Comunicación y difusión de ideas · 5. Aplicaciones sencillas e inteligencia artificial. */

/** Reto: elegir los ejemplos de entrenamiento de un clasificador de frutas por su longitud.
 *  El programa calcula la longitud media de cada grupo de ejemplos y pone la frontera a mitad de camino.
 *  Con todos los ejemplos, la frontera cae en 11,25 cm y el plátano de 11 cm sale como manzana. */
export const FRUITS = [
  { kind: "manzana", length: 6 },
  { kind: "manzana", length: 7 },
  { kind: "manzana", length: 8 },
  { kind: "manzana", length: 10 },
  { kind: "plátano", length: 11 },
  { kind: "plátano", length: 14 },
  { kind: "plátano", length: 16 },
  { kind: "plátano", length: 18 },
] as const;

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
/** Frontera aprendida a partir de los ejemplos marcados, o null si falta algún grupo. */
export function boundary(train: readonly boolean[]) {
  const apples = FRUITS.filter((f, i) => train[i] && f.kind === "manzana").map((f) => f.length);
  const bananas = FRUITS.filter((f, i) => train[i] && f.kind === "plátano").map((f) => f.length);
  if (apples.length === 0 || bananas.length === 0) return { apples, bananas, at: null };
  return { apples, bananas, at: (mean(apples) + mean(bananas)) / 2 };
}
/** Lo que responde el clasificador: hasta la frontera, manzana; si no hay frontera, el único grupo que conoce. */
export const predict = (length: number, at: number | null, only: "manzana" | "plátano") => (at === null ? only : length <= at ? "manzana" : "plátano");

type Train = [boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean];
type State = { train: Train; checked: boolean };
const INITIAL: State = { train: [true, true, true, false, false, false, false, false], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.train) && s.train.length === FRUITS.length && s.train.every((v) => typeof v === "boolean");
  return { train: ok ? (s.train as Train) : INITIAL.train, checked: s.checked === true };
};

const the = (f: (typeof FRUITS)[number]) => `${f.kind === "manzana" ? "la manzana" : "el plátano"} de ${f.length} cm`;

export function checkClassifier(train: readonly boolean[]) {
  const b = boundary(train);
  if (b.apples.length === 0 && b.bananas.length === 0) return { ok: false, message: "Sin ejemplos, el programa no ha aprendido nada." };
  if (b.at === null) {
    const only = b.apples.length > 0 ? "manzana" : "plátano";
    return { ok: false, message: `Solo hay ejemplos de ${only}: el programa lo llama todo ${only}. Los datos están sesgados.` };
  }
  const wrong = FRUITS.find((f) => predict(f.length, b.at, "manzana") !== f.kind);
  const line = `Medias ${num(mean(b.apples))} cm y ${num(mean(b.bananas))} cm, frontera en ${num(b.at)} cm`;
  if (wrong) return { ok: false, message: `${line}: ${the(wrong)} sale como ${wrong.kind === "manzana" ? "plátano" : "manzana"}.` };
  return { ok: true, message: `Conseguido. ${line}: acierta las ocho frutas.` };
}

/** Color de manzana y plátano. */
const APPLE = "#dc2626";
const BANANA = "#ca8a04";

/** Eje de longitudes: 4 a 20 cm. */
const AX = { x0: 42, x1: 438, min: 4, max: 20, y: 170 };
const xOf = (cm: number) => q(AX.x0 + ((cm - AX.min) / (AX.max - AX.min)) * (AX.x1 - AX.x0));

function FruitGlyph({
  x,
  y,
  kind,
  filled,
  wrong,
  halo = false,
}: {
  x: number;
  y: number;
  kind: "manzana" | "plátano";
  filled: boolean;
  wrong: boolean;
  halo?: boolean;
}) {
  if (kind === "manzana") {
    return (
      <g>
        {halo && filled && <circle cx={x} cy={y} r={16} fill={APPLE} fillOpacity={0.14} stroke={APPLE} strokeWidth={1} strokeDasharray="2 2" />}
        <path
          d={`M${x},${q(y - 7)} c-4,-4 -11,-1 -11,6 c0,7 5,11 11,9 c6,2 11,-2 11,-9 c0,-7 -7,-10 -11,-6 z`}
          fill={filled ? "#fca5a5" : "#ffffff"}
          stroke={APPLE}
          strokeWidth={1.7}
          strokeLinejoin="round"
        />
        <line x1={x} y1={q(y - 7)} x2={q(x + 1.5)} y2={q(y - 13)} stroke={TPAL.woodStroke} strokeWidth={1.6} strokeLinecap="round" />
        <ellipse cx={q(x + 4)} cy={q(y - 12)} rx={3.5} ry={1.8} fill={TPAL.ok} />
        {wrong && (
          <text x={x} y={q(y - 17)} textAnchor="middle" fontSize={13} fontWeight={700} fill={TPAL.warn}>
            ✗
          </text>
        )}
      </g>
    );
  }
  return (
    <g>
      {halo && filled && <ellipse cx={x} cy={q(y + 1)} rx={20} ry={13} fill={BANANA} fillOpacity={0.14} stroke={BANANA} strokeWidth={1} strokeDasharray="2 2" />}
      <path
        d={`M${q(x - 16)},${q(y - 6)} q16,25 32,0 q-15,9 -32,0 z`}
        fill={filled ? "#fde047" : "#ffffff"}
        stroke={BANANA}
        strokeWidth={1.7}
        strokeLinejoin="round"
      />
      <path d={`M${q(x - 9)},${q(y + 1)} q9,7 18,0`} fill="none" stroke="#ffffff" strokeWidth={1.1} strokeOpacity={filled ? 0.8 : 0} strokeLinecap="round" />
      {wrong && (
        <text x={x} y={q(y - 14)} textAnchor="middle" fontSize={13} fontWeight={700} fill={TPAL.warn}>
          ✗
        </text>
      )}
    </g>
  );
}

function EventsScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [taps, setTaps] = useState(0);
  const t = useLiveClock(beat >= 1, 1.3);
  const p1 = (t * 0.65) % 1;
  const count = (beat >= 2 ? 1 : 0) + taps;

  const fireTap = () => setTaps((n) => n + 1);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Al pulsar el botón, la app suma un punto y lo muestra">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Arquitectura de app · evento y acción" />

      {/* Teléfono / interfaz */}
      <rect x={36} y={38} width={144} height={246} rx={18} fill={TPAL.ink} stroke={TPAL.steelStroke} strokeWidth={1.4} />
      <rect x={44} y={50} width={128} height={222} rx={12} fill="#ffffff" />
      <rect x={86} y={54} width={44} height={5} rx={2.5} fill={TPAL.steelMid} />

      <text x={108} y={84} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
        MARCADOR
      </text>
      <rect x={68} y={92} width={80} height={50} rx={8} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.3} />
      <text x={108} y={128} textAnchor="middle" fontSize={28} fontWeight={700} fill={TPAL.ink}>
        {count}
      </text>

      {/* Botón interactivo real dentro del móvil */}
      <g
        role="button"
        tabIndex={0}
        aria-label="Probar botón de la app"
        data-notebook-interactive="true"
        style={{ cursor: "pointer" }}
        onClick={(e) => {
          e.stopPropagation();
          fireTap();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            e.stopPropagation();
            fireTap();
          }
        }}
      >
        <rect x={64} y={186} width={88} height={38} rx={9} fill={beat >= 1 || taps > 0 ? TPAL.blueprint : TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.6} />
        <text x={108} y={209} textAnchor="middle" fontSize={13} fontWeight={700} fill={beat >= 1 || taps > 0 ? "#ffffff" : TPAL.blueprint} pointerEvents="none">
          pulsar
        </text>
      </g>
      <text x={108} y={248} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
        pulsa para probar
      </text>

      {beat >= 1 && (
        <g>
          {/* Enlace evento */}
          <line x1={182} y1={205} x2={236} y2={205} stroke={TPAL.blueprint} strokeWidth={2} strokeDasharray="4 3" />
          <circle cx={q(182 + p1 * 54)} cy={205} r={4.2} fill={TPAL.blueprint} />
          <polygon points="238,205 230,201 230,209" fill={TPAL.blueprint} />

          <rect x={240} y={180} width={212} height={54} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.5} />
          <Badge x={286} y={198} text="EVENTO" tone="blue" w={72} />
          <text x={346} y={221} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ink}>
            al pulsar el botón
          </text>
        </g>
      )}

      {beat >= 2 && (
        <g>
          {/* Subida hacia acción */}
          <line x1={346} y1={178} x2={346} y2={146} stroke={TPAL.ok} strokeWidth={2} strokeDasharray="4 3" />
          <circle cx={346} cy={q(178 - p1 * 32)} r={4.2} fill={TPAL.ok} />
          <polygon points="346,144 342,152 350,152" fill={TPAL.ok} />

          <rect x={240} y={84} width={212} height={58} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.5} />
          <Badge x={286} y={102} text="ACCIÓN" tone="ok" w={72} />
          <text x={346} y={126} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ink}>
            puntos + 1, mostrar
          </text>

          {/* Retorno a la pantalla */}
          <line x1={238} y1={115} x2={182} y2={115} stroke={TPAL.ok} strokeWidth={2} strokeDasharray="4 3" />
          <circle cx={q(238 - p1 * 56)} cy={115} r={4.2} fill={TPAL.ok} />
          <polygon points="180,115 188,111 188,119" fill={TPAL.ok} />
        </g>
      )}
    </svg>
  );
}

function LearningScene({ beat }: { beat: number }) {
  const id = useTecId();

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Manzanas cortas y plátanos largos separados por una frontera">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Aprendizaje automático · frontera" />

      {/* Zonas sombreadas cuando ya está calculada la frontera (beat >= 1) */}
      {beat >= 1 && (
        <g>
          <rect x={AX.x0} y={66} width={q(xOf(11.5) - AX.x0)} height={140} fill={APPLE} fillOpacity={0.07} />
          <rect x={xOf(11.5)} y={66} width={q(AX.x1 - xOf(11.5))} height={140} fill={BANANA} fillOpacity={0.09} />
        </g>
      )}

      {/* Eje graduado */}
      <line x1={AX.x0} x2={AX.x1} y1={206} y2={206} stroke={TPAL.steelStroke} strokeWidth={1.6} />
      {[4, 6, 8, 10, 12, 14, 16, 18, 20].map((cm) => (
        <g key={cm}>
          <line x1={xOf(cm)} x2={xOf(cm)} y1={202} y2={210} stroke={TPAL.steelStroke} strokeWidth={1.1} />
          {cm % 4 === 0 && (
            <text x={xOf(cm)} y={226} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
              {`${cm} cm`}
            </text>
          )}
        </g>
      ))}

      {[6, 7, 8].map((cm) => (
        <FruitGlyph key={`m${cm}`} x={xOf(cm)} y={182} kind="manzana" filled wrong={false} />
      ))}
      {[14, 16, 18].map((cm) => (
        <FruitGlyph key={`p${cm}`} x={xOf(cm)} y={182} kind="plátano" filled wrong={false} />
      ))}

      {beat >= 1 && (
        <g>
          <line x1={xOf(11.5)} x2={xOf(11.5)} y1={72} y2={212} stroke={TPAL.ink} strokeDasharray="5 4" strokeWidth={1.8} />
          <Badge x={q(xOf(11.5) - 52)} y={84} text="manzana" tone="warn" w={76} />
          <Badge x={q(xOf(11.5) + 52)} y={84} text="plátano" tone="neutral" w={76} />

          <FruitGlyph x={xOf(9.5)} y={128} kind="manzana" filled={false} wrong={false} />
          <line x1={xOf(9.5)} x2={xOf(9.5)} y1={144} y2={170} stroke={TPAL.ok} strokeWidth={1.5} strokeDasharray="3 2" />
          <Badge x={xOf(9.5)} y={266} text="nueva: 9,5 cm → predicción: manzana" tone="ok" w={238} />
        </g>
      )}
    </svg>
  );
}

function ResponsibleScene({ beat }: { beat: number }) {
  const id = useTecId();

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Uso responsable de la inteligencia artificial">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="IA responsable · cuatro principios" />

      {/* 1. Sesgos */}
      <g>
        <rect x={28} y={38} width={202} height={116} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.3} />
        <Badge x={80} y={54} text="SESGOS" tone="warn" w={78} />
        <line x1={62} x2={114} y1={102} y2={88} stroke={TPAL.warn} strokeWidth={2.2} strokeLinecap="round" />
        <polygon points="88,102 82,118 94,118" fill={TPAL.steelStroke} />
        <circle cx={62} cy={102} r={4} fill={TPAL.warn} />
        <circle cx={114} cy={88} r={4} fill={TPAL.muted} />
        <text x={128} y={98} fontSize={11} fontWeight={700} fill={TPAL.ink}>
          datos parciales
        </text>
        <text x={128} y={114} fontSize={10} fill={TPAL.muted}>
          trata peor a unos
        </text>
      </g>

      {/* 2. Errores */}
      <g>
        <rect x={250} y={38} width={202} height={116} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.3} />
        <Badge x={306} y={54} text="ERRORES" tone="warn" w={84} />
        <circle cx={292} cy={98} r={14} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.5} />
        <line x1={302} y1={108} x2={312} y2={118} stroke={TPAL.warn} strokeWidth={2.4} strokeLinecap="round" />
        <text x={292} y={103} textAnchor="middle" fontSize={14} fontWeight={700} fill={TPAL.warn}>
          !
        </text>
        <text x={324} y={98} fontSize={11} fontWeight={700} fill={TPAL.ink}>
          puede inventar
        </text>
        <text x={324} y={114} fontSize={10} fill={TPAL.muted}>
          verifica siempre
        </text>
      </g>

      {beat >= 1 && (
        <>
          {/* 3. Privacidad */}
          <g>
            <rect x={28} y={172} width={202} height={118} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
            <Badge x={88} y={188} text="PRIVACIDAD" tone="blue" w={92} />
            <path d="M72,216 l14,-5 l14,5 v13 c0,10 -14,16 -14,16 s-14,-6 -14,-16 z" fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.4} />
            <rect x={81} y={224} width={10} height={8} rx={1.5} fill={TPAL.blueprint} />
            <text x={118} y={228} fontSize={11} fontWeight={700} fill={TPAL.ink}>
              protege datos
            </text>
            <text x={118} y={244} fontSize={10} fill={TPAL.muted}>
              lo enviado se guarda
            </text>
          </g>

          {/* 4. Trabajo propio */}
          <g>
            <rect x={250} y={172} width={202} height={118} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.3} />
            <Badge x={320} y={188} text="TRABAJO PROPIO" tone="ok" w={116} />
            <rect x={274} y={214} width={28} height={34} rx={3} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.3} />
            <path d="M282,232 l4,4 l9,-10" fill="none" stroke={TPAL.ok} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
            <text x={314} y={228} fontSize={11} fontWeight={700} fill={TPAL.ink}>
              autoría honesta
            </text>
            <text x={314} y={244} fontSize={10} fill={TPAL.muted}>
              no copies su texto
            </text>
          </g>
        </>
      )}
    </svg>
  );
}

function ClassifierChallengeScene({
  state,
  solved,
  onToggle,
}: {
  state: State;
  solved: boolean;
  onToggle: (index: number) => void;
}) {
  const id = useTecId();
  const b = boundary(state.train);
  const only = b.bananas.length > 0 ? "plátano" : "manzana";
  const okCount = FRUITS.filter((f) => predict(f.length, b.at, only) === f.kind).length;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ejemplos de entrenamiento de un clasificador de frutas">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Laboratorio de IA · clasificador" />

      <Badge x={402} y={24} text={`Aciertos: ${okCount}/8`} tone={okCount === 8 ? "ok" : "warn"} w={96} />

      {/* Zonas de decisión */}
      {b.at !== null ? (
        <g>
          <rect x={AX.x0} y={76} width={q(xOf(b.at) - AX.x0)} height={124} fill={APPLE} fillOpacity={0.07} />
          <rect x={xOf(b.at)} y={76} width={q(AX.x1 - xOf(b.at))} height={124} fill={BANANA} fillOpacity={0.09} />
          <line x1={xOf(b.at)} x2={xOf(b.at)} y1={72} y2={204} stroke={solved ? TPAL.ok : TPAL.ink} strokeDasharray="5 4" strokeWidth={1.8} />
          <Badge x={xOf(b.at)} y={60} text={`frontera: ${num(b.at)} cm`} tone={solved ? "ok" : "blue"} w={122} />
        </g>
      ) : (
        <g>
          <rect x={AX.x0} y={76} width={AX.x1 - AX.x0} height={124} fill={TPAL.warnSoft} fillOpacity={0.55} />
          <Badge x={240} y={60} text={b.apples.length + b.bananas.length === 0 ? "sin ejemplos" : `solo conoce ${only}: todo es ${only}`} tone="warn" w={218} />
        </g>
      )}

      {/* Eje graduado */}
      <line x1={AX.x0} x2={AX.x1} y1={200} y2={200} stroke={TPAL.steelStroke} strokeWidth={1.6} />
      {[4, 6, 8, 10, 12, 14, 16, 18, 20].map((cm) => (
        <g key={cm}>
          <line x1={xOf(cm)} x2={xOf(cm)} y1={196} y2={204} stroke={TPAL.steelStroke} strokeWidth={1.1} />
          {cm % 4 === 0 && (
            <text x={xOf(cm)} y={220} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
              {`${cm} cm`}
            </text>
          )}
        </g>
      ))}

      {/* Marcadores de medias */}
      {b.apples.length > 0 && (
        <g>
          <polygon points={`${xOf(mean(b.apples))},206 ${q(xOf(mean(b.apples)) - 5)},214 ${q(xOf(mean(b.apples)) + 5)},214`} fill={APPLE} />
        </g>
      )}
      {b.bananas.length > 0 && (
        <g>
          <polygon points={`${xOf(mean(b.bananas))},206 ${q(xOf(mean(b.bananas)) - 5)},214 ${q(xOf(mean(b.bananas)) + 5)},214`} fill={BANANA} />
        </g>
      )}

      {FRUITS.map((f, i) => {
        const x = xOf(f.length);
        const y = f.kind === "manzana" ? 130 : 172;
        const wrong = predict(f.length, b.at, only) !== f.kind;
        return (
          <g
            key={i}
            role="button"
            tabIndex={0}
            aria-label={`${f.kind} de ${f.length} cm: ${state.train[i] ? "ejemplo" : "no es ejemplo"}`}
            data-notebook-interactive="true"
            onClick={(e) => {
              e.stopPropagation();
              onToggle(i);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                e.stopPropagation();
                onToggle(i);
              }
            }}
            style={{ cursor: "pointer" }}
          >
            <rect x={q(x - 18)} y={q(y - 22)} width={36} height={38} fill="transparent" />
            <FruitGlyph x={x} y={y} kind={f.kind} filled={state.train[i]} wrong={wrong} halo />
          </g>
        );
      })}

      {/* Telemetría inferior */}
      <Badge x={136} y={262} text={b.apples.length ? `media manzanas: ${num(mean(b.apples))} cm` : "media manzanas: —"} tone="warn" w={172} />
      <Badge x={344} y={262} text={b.bananas.length ? `media plátanos: ${num(mean(b.bananas))} cm` : "media plátanos: —"} tone="neutral" w={172} />
      <text x={240} y={294} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
        rellena = ejemplo de entrenamiento · vacía = solo evaluación
      </text>
    </svg>
  );
}

export default function L70AppsIa() {
  const [state, setState] = useNotebookState("tec1-70", INITIAL, validate);
  const result = state.checked ? checkClassifier(state.train) : null;
  const solved = result?.ok === true;
  const toggle = (i: number) => setState((s) => ({ train: s.train.map((v, k) => (k === i ? !v : v)) as Train, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Eventos y acciones",
      beats: 3,
      tutor: {
        say: ["Una aplicación tiene una interfaz, lo que ves, y una lógica, lo que pasa cuando haces algo."],
        doubts: [{ id: "bloques", label: "¿Necesito saber programar?", message: "Para empezar no: con bloques, como en App Inventor o Scratch, se monta una app sin escribir código." }],
      },
    },
    {
      title: "Aprender de ejemplos",
      beats: 2,
      tutor: {
        say: ["La inteligencia artificial hace tareas que parecen requerir inteligencia: reconocer imágenes y voz, traducir o recomendar."],
        doubts: [{ id: "entiende", label: "¿La IA entiende lo que hace?", message: "No como una persona: encuentra patrones en los datos y calcula probabilidades." }],
      },
    },
    {
      title: "Uso responsable",
      beats: 2,
      tutor: {
        say: ["La IA es una herramienta: ayuda a pensar, no piensa por ti."],
        doubts: [{ id: "citar", label: "¿Puedo usarla en un trabajo?", message: "Para pedir ideas o entender algo, sí, comprobándolo después. Entregar su respuesta como tuya es copiar." }],
      },
    },
    {
      title: "Entrena el clasificador",
      done: solved,
      tutor: {
        say: ["El programa aprende de los ejemplos que le das: si son malos, aprende mal."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Hacen falta ejemplos de los dos grupos, y los de la zona dudosa, donde manzanas y plátanos casi se tocan, son los que más enseñan." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-70" title="Aplicaciones sencillas e inteligencia artificial" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; interfaz y lógica">Eventos y acciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una aplicación es un programa para una tarea concreta. Su interfaz son los botones y pantallas; su lógica, lo que ocurre cuando el usuario hace algo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La app espera un evento: un toque, un dato de un sensor o un temporizador.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Cuando llega, ejecuta las acciones asociadas: aquí, sumar un punto y mostrarlo en pantalla.</p>
                  </Reveal>
                </div>
                <div>
                  <EventsScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; patrones en los datos">Aprender de ejemplos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Muchos sistemas de IA no siguen reglas escritas por alguien: aprenden de muchos ejemplos ya clasificados y encuentran patrones.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un clasificador de frutas, por ejemplo, mide las manzanas y los plátanos de muestra y coloca una frontera entre las dos longitudes típicas. Una fruta nueva se clasifica según el lado en que cae.</p>
                  </Reveal>
                </div>
                <div>
                  <LearningScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; sesgos, errores y trabajo propio">Uso responsable</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si los datos de entrenamiento no representan a todos, el sistema trata peor a algunos: eso es un sesgo. Y la IA se equivoca, a veces inventa, así que hay que verificar lo que dice.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los datos que le das pueden guardarse. Y presentar su respuesta como trabajo propio es un engaño.</p>
                    <Note tone="blue">Úsala como ayuda para aprender, no como sustituto de pensar.</Note>
                  </Reveal>
                </div>
                <div>
                  <ResponsibleScene beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Entrena el clasificador</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El programa calcula la longitud media de las manzanas y de los plátanos de ejemplo y pone la frontera a mitad de camino. Elige los ejemplos para que acierte las ocho frutas.</p>
                <p className="nb-caption">Pulsa una fruta para usarla o no como ejemplo (rellena = ejemplo). Las que fallan se marcan con ✗.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <ClassifierChallengeScene state={state} solved={solved} onToggle={toggle} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
