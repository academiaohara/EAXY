"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Control } from "./laboratorio";
import { TierraSketch } from "./tema9-sketches";

/** Física y Química 4.º ESO · 09 Fuerzas gravitatorias · 4. Fenómenos astronómicos. */

/** La Luna en 8 posiciones alrededor de la Tierra; el Sol está a la izquierda. Posición k: ángulo k · 45° desde la derecha. */
export const POSITIONS = 8;
const PHASES = ["luna llena", "gibosa", "cuarto", "creciente o menguante", "luna nueva", "creciente o menguante", "cuarto", "gibosa"];

type State = { k: number; checked: boolean };
const INITIAL: State = { k: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.k === "number" && Number.isInteger(s.k) && s.k >= 0 && s.k < POSITIONS;
  return { k: ok ? (s.k as number) : 2, checked: s.checked === true };
};

/** Fase que se ve desde la Tierra con la Luna en la posición k. */
export const phaseAt = (k: number) => PHASES[k];

export function checkFullMoon(k: number) {
  if (k === 0)
    return { ok: true, message: "Conseguido: Sol, Tierra y Luna alineados con la Tierra en medio. Desde la Tierra se ve entera la cara iluminada." };
  if (k === 4) return { ok: false, message: "Ahí la Luna está entre el Sol y la Tierra: vemos su cara oscura. Es luna nueva." };
  return {
    ok: false,
    message: `En esa posición se ve ${phaseAt(k) === "cuarto" ? "un cuarto" : `una fase ${phaseAt(k)}`}: solo vemos parte de la cara iluminada.`,
  };
}

const r2 = (n: number) => Number(n.toFixed(2));

/** Luna con la mitad iluminada hacia el Sol (izquierda). */
function Moon({ x, y, r = 14, color = C.ink }: { x: number; y: number; r?: number; color?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#363b45" stroke={color} strokeWidth={1.8} />
      <path d={`M${x},${y - r} A${r},${r} 0 0 0 ${x},${y + r} Z`} fill="#f7f1d8" />
    </g>
  );
}

/** Sol a la izquierda, Tierra en (cx, cy) y la Luna en la posición k de su órbita. */
function Phase({ k }: { k: number }) {
  const projection = r2(32 * Math.cos((k * Math.PI) / 4));
  return (
    <g transform="translate(397 135)" pointerEvents="none">
      <rect x="-52" y="-75" width="104" height="140" rx="14" fill="#1e3753" />
      <text y="-50" textAnchor="middle" fill="white" fontSize="13">
        Desde la Tierra
      </text>
      <circle r="32" fill="#425870" stroke="#90a5bb" />
      <g transform={k > 4 ? "scale(-1 1)" : undefined}>
        {k !== 4 && <path d={`M0 -32A32 32 0 0 0 0 32 A${Math.abs(projection)} 32 0 0 ${projection > 0 ? 0 : 1} 0 -32Z`} fill="#fff3cd" />}
      </g>
      <text y="53" textAnchor="middle" fontSize="12" fill="#f3e7c4">
        {Math.round(50 * (1 + projection / 32))} % iluminado
      </text>
    </g>
  );
}

function System({ k, color, orbit = 100, cx = 260, cy = 150 }: { k: number; color: string; orbit?: number; cx?: number; cy?: number }) {
  const a = (k * Math.PI) / 4;
  const mx = r2(cx + orbit * Math.cos(a));
  const my = r2(cy - orbit * Math.sin(a));
  return (
    <g pointerEvents="none">
      <circle cx={-12} cy={cy} r={54} fill="#f5c54255" stroke="#e0a400" strokeWidth={2} />
      <text x={24} y={cy + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#9a6b00">
        Sol
      </text>
      {[-54, -27, 0, 27, 54].map((dy) => (
        <line key={dy} x1={50} x2={106} y1={cy + dy} y2={cy + dy} stroke="#e0a400" strokeDasharray="5 5" strokeWidth={1.4} />
      ))}
      <circle cx={cx} cy={cy} r={orbit} fill="none" stroke={C.muted} strokeDasharray="4 5" strokeWidth={1.4} />
      {Array.from({ length: POSITIONS }, (_, idx) => {
        const ang = (idx * Math.PI) / 4;
        return (
          <circle key={idx} cx={r2(cx + orbit * Math.cos(ang))} cy={r2(cy - orbit * Math.sin(ang))} r={2.2} fill={idx === k ? color : "#cfc6b3"} />
        );
      })}
      <line x1={cx} y1={cy} x2={mx} y2={my} stroke={C.muted} strokeOpacity={0.45} strokeDasharray="3 3" />
      <TierraSketch x={cx} y={cy} w={44} />
      <path d={`M${cx},${cy - 22} A22,22 0 0 1 ${cx},${cy + 22} Z`} fill="#1f2a3a52" />
      <text x={cx} y={cy + 36} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={C.ink}>
        Tierra
      </text>
      <Moon x={mx} y={my} color={color} />
    </g>
  );
}

export default function L41Fenomenos() {
  const [state, setState] = useNotebookState("fq4-41", INITIAL, validate);
  const result = state.checked ? checkFullMoon(state.k) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Las fases de la Luna",
      beats: 2,
      tutor: {
        say: ["El Sol siempre ilumina media Luna. Según dónde esté en su órbita, desde la Tierra vemos más o menos de esa mitad."],
        doubts: [
          {
            id: "sombra",
            label: "¿Las fases son la sombra de la Tierra?",
            message: "No: eso es un eclipse. Las fases dependen solo del ángulo desde el que miramos la mitad iluminada.",
          },
        ],
      },
    },
    {
      title: "Eclipses y mareas",
      beats: 2,
      tutor: {
        say: ["Cuando el Sol, la Tierra y la Luna se alinean, puede haber eclipses, y las mareas son más intensas."],
        doubts: [
          {
            id: "cada-mes",
            label: "¿Por qué no hay eclipse cada mes?",
            message:
              "Porque la órbita de la Luna está inclinada unos 5° respecto a la de la Tierra: casi siempre pasa por encima o por debajo de la sombra.",
          },
        ],
      },
    },
    {
      title: "Pon la Luna llena",
      done: solved,
      tutor: {
        say: ["Mueve la Luna por su órbita hasta la posición en que desde la Tierra se ve llena."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Tenemos que ver de frente su mitad iluminada: el Sol tiene que quedar a nuestra espalda.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-41" title="Fenómenos astronómicos" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; media Luna siempre iluminada">Las fases de la Luna</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La Luna tarda unos 29,5 días en completar el ciclo de fases: nueva, creciente, cuarto creciente, llena, cuarto menguante…</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En luna nueva está entre el Sol y la Tierra; en luna llena, al otro lado de la Tierra.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La Luna en su órbita alrededor de la Tierra">
                    <rect x={20} y={14} width={440} height={288} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} pointerEvents="none" />
                    <Phase k={beat >= 1 ? 4 : 2} />
                    <System k={beat >= 1 ? 4 : 2} cx={222} color={C.ink} />
                    <rect x={122} y={268} width={236} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} pointerEvents="none" />
                    <text x={240} y={284} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink} pointerEvents="none">
                      {beat >= 1 ? "Luna nueva · vemos su cara oscura" : "Cuarto · vemos media cara iluminada"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; alineaciones">Eclipses y mareas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Eclipse de Sol: la Luna tapa el Sol (en luna nueva). Eclipse de Luna: la Luna entra en la sombra de la Tierra (en luna llena).
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Las mareas las produce sobre todo la atracción de la Luna. Con el Sol alineado (luna nueva o llena) son más altas: mareas vivas.
                    </p>
                    <Note tone="blue">En cuarto creciente o menguante se compensan en parte: mareas muertas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Alineación del Sol, la Tierra y la Luna">
                    <rect x={20} y={14} width={440} height={288} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} pointerEvents="none" />
                    <System k={beat >= 1 ? 0 : 4} color={C.derivative} />
                    {beat >= 1 && (
                      <ellipse
                        cx={260}
                        cy={150}
                        rx={36}
                        ry={25}
                        fill="none"
                        stroke={C.curve}
                        strokeDasharray="3 3"
                        strokeWidth={1.8}
                        pointerEvents="none"
                      />
                    )}
                    <rect x={118} y={268} width={244} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} pointerEvents="none" />
                    <text
                      x={240}
                      y={284}
                      textAnchor="middle"
                      fontSize={11.5}
                      fontWeight={600}
                      fill={beat >= 1 ? C.curve : C.derivative}
                      pointerEvents="none"
                    >
                      {beat >= 1 ? "Mareas vivas · Sol y Luna alineados" : "Luna nueva alineada entre el Sol y la Tierra"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Pon la Luna llena</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  El Sol ilumina desde la izquierda. ¿En qué punto de su órbita tiene que estar la Luna para que desde la Tierra se vea llena?
                </p>
                <p className="nb-caption">
                  Pulsa una posición de la órbita. Compara la mitad que ilumina el Sol con la parte que vemos desde la Tierra.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: posición de la Luna llena">
                  <rect x={20} y={8} width={440} height={298} rx={15} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} pointerEvents="none" />
                  <rect x={312} y={18} width={132} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} pointerEvents="none" />
                  <text x={378} y={33} textAnchor="middle" fontSize={11} fontWeight={600} fill="#9a6b00" pointerEvents="none">
                    luz del Sol desde izq. →
                  </text>
                  <System k={state.k} color={solved ? C.tangent : C.ink} orbit={91} cx={218} cy={151} />
                  <Phase k={state.k} />
                  {Array.from({ length: POSITIONS }, (_, k) => {
                    const angle = (k * Math.PI) / 4;
                    const x = r2(218 + 91 * Math.cos(angle)),
                      y = r2(151 - 91 * Math.sin(angle));
                    return (
                      <Control key={k} label={`Luna en posición ${k + 1} de 8`} act={() => setState({ k, checked: false })}>
                        <circle cx={x} cy={y} r={20} fill="transparent" />
                        <circle
                          cx={x}
                          cy={y}
                          r={state.k === k ? 18 : 9}
                          fill={state.k === k ? "none" : "#e6eff8"}
                          stroke={state.k === k ? C.tangent : C.curve}
                          strokeWidth="1.5"
                        />
                      </Control>
                    );
                  })}
                  <text x="240" y="286" textAnchor="middle" fontSize="15" fill={C.ink}>
                    {
                      [
                        "Luna llena",
                        "Gibosa menguante",
                        "Cuarto menguante",
                        "Luna menguante",
                        "Luna nueva",
                        "Luna creciente",
                        "Cuarto creciente",
                        "Gibosa creciente",
                      ][state.k]
                    }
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
