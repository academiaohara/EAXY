"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Card, Link } from "./piezas";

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

/** Color de los plátanos. */
const BANANA = "#c99a06";

/** Eje de longitudes del reto: 4 a 20 cm. */
const AX = { x0: 40, x1: 440, min: 4, max: 20, y: 170 };
const xOf = (cm: number) => AX.x0 + ((cm - AX.min) / (AX.max - AX.min)) * (AX.x1 - AX.x0);

function Fruit({ x, y, kind, filled, wrong }: { x: number; y: number; kind: "manzana" | "plátano"; filled: boolean; wrong: boolean }) {
  const color = kind === "manzana" ? C.derivative : BANANA;
  return (
    <g>
      {kind === "manzana" ? (
        <circle cx={x} cy={y} r={11} fill={filled ? `${color}66` : "#fffef7"} stroke={color} strokeWidth={1.8} />
      ) : (
        <path d={`M${x - 16},${y - 7} q16,26 32,0 q-16,11 -32,0 z`} fill={filled ? `${color}88` : "#fffef7"} stroke={color} strokeWidth={1.8} />
      )}
      {wrong && (
        <text x={x} y={y - 16} textAnchor="middle" fontSize={14} fill={C.derivative}>
          ✗
        </text>
      )}
    </g>
  );
}

export default function L70AppsIa() {
  const [state, setState] = useNotebookState("tec1-70", INITIAL, validate);
  const result = state.checked ? checkClassifier(state.train) : null;
  const solved = result?.ok === true;
  const b = boundary(state.train);
  const only = b.bananas.length > 0 ? "plátano" : "manzana";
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
    <Notebook lessonId="tec1-70" title="Aplicaciones sencillas e inteligencia artificial" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · interfaz y lógica">Eventos y acciones</PageHeading>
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
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Al pulsar el botón, la app suma un punto y lo muestra">
                    <rect x={40} y={40} width={130} height={240} rx={18} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
                    <text x={105} y={110} textAnchor="middle" fontSize={28} fill={C.ink}>
                      {beat >= 2 ? "1" : "0"}
                    </text>
                    <rect x={65} y={190} width={80} height={36} rx={8} fill={beat >= 1 ? `${C.curve}55` : `${C.curve}22`} stroke={C.curve} />
                    <text x={105} y={213} textAnchor="middle" fontSize={13} fill={C.curve}>
                      pulsar
                    </text>
                    {beat >= 1 && (
                      <>
                        <Link x1={170} y1={208} x2={230} y2={208} color={C.curve} />
                        <Card x={330} y={208} w={190} h={44} label="evento: al pulsar" color={C.curve} />
                      </>
                    )}
                    {beat >= 2 && (
                      <>
                        <Link x1={330} y1={186} x2={330} y2={140} color={C.tangent} />
                        <Card x={330} y={110} w={190} h={52} label="acción" sub="puntos + 1, mostrar" color={C.tangent} />
                        <Link x1={235} y1={106} x2={172} y2={106} color={C.tangent} />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · patrones en los datos">Aprender de ejemplos</PageHeading>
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
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Manzanas cortas y plátanos largos separados por una frontera">
                    <line x1={AX.x0} x2={AX.x1} y1={200} y2={200} stroke={C.muted} />
                    {[4, 8, 12, 16, 20].map((cm) => (
                      <text key={cm} x={xOf(cm)} y={220} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {`${cm} cm`}
                      </text>
                    ))}
                    {[6, 7, 8].map((cm) => (
                      <Fruit key={`m${cm}`} x={xOf(cm)} y={180} kind="manzana" filled wrong={false} />
                    ))}
                    {[14, 16, 18].map((cm) => (
                      <Fruit key={`p${cm}`} x={xOf(cm)} y={180} kind="plátano" filled wrong={false} />
                    ))}
                    {beat >= 1 && (
                      <>
                        <line x1={xOf(11.5)} x2={xOf(11.5)} y1={110} y2={206} stroke={C.ink} strokeDasharray="5 4" />
                        <text x={xOf(11.5) - 10} y={124} textAnchor="end" fontSize={12} fill={C.derivative}>
                          manzana
                        </text>
                        <text x={xOf(11.5) + 10} y={124} fontSize={12} fill={BANANA}>
                          plátano
                        </text>
                        <Fruit x={xOf(9.5)} y={80} kind="manzana" filled={false} wrong={false} />
                        <text x={xOf(9.5)} y={58} textAnchor="middle" fontSize={11} fill={C.muted}>
                          nueva: 9,5 cm
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · sesgos, errores y trabajo propio">Uso responsable</PageHeading>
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
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Riesgos de la inteligencia artificial">
                    <Card x={130} y={90} w={190} h={56} label="sesgos" sub="datos que no representan" color={C.derivative} />
                    <Card x={350} y={90} w={190} h={56} label="errores" sub="verifica lo que dice" color={C.derivative} />
                    {beat >= 1 && <Card x={130} y={210} w={190} h={56} label="privacidad" sub="cuidado con tus datos" color={C.secant} />}
                    {beat >= 1 && <Card x={350} y={210} w={190} h={56} label="trabajo propio" sub="no copiar" color={C.secant} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Entrena el clasificador</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El programa calcula la longitud media de las manzanas y de los plátanos de ejemplo y pone la frontera a mitad de camino. Elige los ejemplos para que acierte las ocho frutas.</p>
                <p className="nb-caption">Pulsa una fruta para usarla o no como ejemplo (rellena = ejemplo). Las que fallan se marcan con ✗.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ejemplos de entrenamiento de un clasificador de frutas">
                  <line x1={AX.x0} x2={AX.x1} y1={AX.y + 26} y2={AX.y + 26} stroke={C.muted} />
                  {[4, 8, 12, 16, 20].map((cm) => (
                    <text key={cm} x={xOf(cm)} y={AX.y + 44} textAnchor="middle" fontSize={11} fill={C.muted}>
                      {`${cm} cm`}
                    </text>
                  ))}
                  {b.at !== null ? (
                    <>
                      <line x1={xOf(b.at)} x2={xOf(b.at)} y1={80} y2={AX.y + 30} stroke={solved ? C.tangent : C.ink} strokeDasharray="5 4" strokeWidth={1.6} />
                      <text x={xOf(b.at)} y={70} textAnchor="middle" fontSize={12} fill={C.ink}>
                        {`frontera: ${num(b.at)} cm`}
                      </text>
                    </>
                  ) : (
                    <text x={240} y={70} textAnchor="middle" fontSize={12} fill={C.derivative}>
                      {b.apples.length + b.bananas.length === 0 ? "sin ejemplos" : `solo conoce ${only}: todo es ${only}`}
                    </text>
                  )}
                  {FRUITS.map((f, i) => {
                    const x = xOf(f.length);
                    const y = f.kind === "manzana" ? AX.y - 40 : AX.y;
                    const wrong = predict(f.length, b.at, only) !== f.kind;
                    return (
                      <g
                        key={i}
                        role="button"
                        tabIndex={0}
                        aria-label={`${f.kind} de ${f.length} cm: ${state.train[i] ? "ejemplo" : "no es ejemplo"}`}
                        onClick={() => toggle(i)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            toggle(i);
                          }
                        }}
                        style={{ cursor: "pointer" }}
                      >
                        <rect x={x - 17} y={y - 22} width={34} height={36} fill="transparent" />
                        <Fruit x={x} y={y} kind={f.kind} filled={state.train[i]} wrong={wrong} />
                      </g>
                    );
                  })}
                  <text x={AX.x0} y={270} fontSize={12} fill={C.derivative}>
                    {b.apples.length ? `media manzanas: ${num(mean(b.apples))} cm` : "media manzanas: —"}
                  </text>
                  <text x={AX.x1} y={270} textAnchor="end" fontSize={12} fill={BANANA}>
                    {b.bananas.length ? `media plátanos: ${num(mean(b.bananas))} cm` : "media plátanos: —"}
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
