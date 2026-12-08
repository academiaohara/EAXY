"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";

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
  if (k === 0) return { ok: true, message: "Conseguido: Sol, Tierra y Luna alineados con la Tierra en medio. Desde la Tierra se ve entera la cara iluminada." };
  if (k === 4) return { ok: false, message: "Ahí la Luna está entre el Sol y la Tierra: vemos su cara oscura. Es luna nueva." };
  return { ok: false, message: `En esa posición se ve ${phaseAt(k) === "cuarto" ? "un cuarto" : `una fase ${phaseAt(k)}`}: solo vemos parte de la cara iluminada.` };
}

/** Luna con la mitad iluminada hacia el Sol (izquierda). */
function Moon({ x, y, r = 14, color = C.ink }: { x: number; y: number; r?: number; color?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#3b3b3b" stroke={color} />
      <path d={`M${x},${y - r} A${r},${r} 0 0 0 ${x},${y + r} Z`} fill="#f7f1d8" />
    </g>
  );
}

/** Sol a la izquierda, Tierra en (cx, cy) y la Luna en la posición k de su órbita. */
function System({ k, color, orbit = 100, cx = 260, cy = 150 }: { k: number; color: string; orbit?: number; cx?: number; cy?: number }) {
  const a = (k * Math.PI) / 4;
  const mx = cx + orbit * Math.cos(a);
  const my = cy - orbit * Math.sin(a);
  return (
    <g>
      <circle cx={-10} cy={cy} r={50} fill="#f5c54255" stroke="#e0a400" />
      {[-60, -30, 0, 30, 60].map((dy) => (
        <line key={dy} x1={50} x2={110} y1={cy + dy} y2={cy + dy} stroke="#e0a400" strokeDasharray="6 6" />
      ))}
      <circle cx={cx} cy={cy} r={orbit} fill="none" stroke={C.muted} strokeDasharray="4 5" />
      <circle cx={cx} cy={cy} r={22} fill={`${C.curve}55`} stroke={C.curve} />
      <path d={`M${cx},${cy - 22} A22,22 0 0 1 ${cx},${cy + 22} Z`} fill="#1f2a3a55" />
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
        doubts: [{ id: "sombra", label: "¿Las fases son la sombra de la Tierra?", message: "No: eso es un eclipse. Las fases dependen solo del ángulo desde el que miramos la mitad iluminada." }],
      },
    },
    {
      title: "Eclipses y mareas",
      beats: 2,
      tutor: {
        say: ["Cuando el Sol, la Tierra y la Luna se alinean, puede haber eclipses, y las mareas son más intensas."],
        doubts: [{ id: "cada-mes", label: "¿Por qué no hay eclipse cada mes?", message: "Porque la órbita de la Luna está inclinada unos 5° respecto a la de la Tierra: casi siempre pasa por encima o por debajo de la sombra." }],
      },
    },
    {
      title: "Pon la Luna llena",
      done: solved,
      tutor: {
        say: ["Mueve la Luna por su órbita hasta la posición en que desde la Tierra se ve llena."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Tenemos que ver de frente su mitad iluminada: el Sol tiene que quedar a nuestra espalda." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-41" title="Fenómenos astronómicos" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · media Luna siempre iluminada">Las fases de la Luna</PageHeading>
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
                    <System k={beat >= 1 ? 4 : 2} color={C.ink} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · alineaciones">Eclipses y mareas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Eclipse de Sol: la Luna tapa el Sol (en luna nueva). Eclipse de Luna: la Luna entra en la sombra de la Tierra (en luna llena).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las mareas las produce sobre todo la atracción de la Luna. Con el Sol alineado (luna nueva o llena) son más altas: mareas vivas.</p>
                    <Note tone="blue">En cuarto creciente o menguante se compensan en parte: mareas muertas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Alineación del Sol, la Tierra y la Luna">
                    <System k={beat >= 1 ? 0 : 4} color={C.derivative} />
                    {beat >= 1 && <ellipse cx={260} cy={150} rx={34} ry={24} fill="none" stroke={C.curve} strokeDasharray="3 3" />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Pon la Luna llena</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El Sol ilumina desde la izquierda. ¿En qué punto de su órbita tiene que estar la Luna para que desde la Tierra se vea llena?</p>
                <p className="nb-caption">Arrastra el punto del carril para mover la Luna por su órbita.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: posición de la Luna llena">
                  <System k={state.k} color={solved ? C.tangent : C.ink} orbit={90} cy={135} />
                  <Rail x0={150} y={290} width={210} value={state.k} max={POSITIONS - 1} label="órbita" color={C.point} onChange={(k) => setState((s) => (s.k === k ? s : { k, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
