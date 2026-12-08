"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Card, Link } from "./piezas";

/** Tecnología 1.º ESO · 03 Materiales de uso técnico · 3. La madera y sus derivados. */

/** Reto: un contrachapado de cinco chapas. Cada chapa tiene la veta a lo largo (0) o a lo ancho (1).
 *  Las chapas vecinas deben cruzarse y las dos caras llevan la veta a lo largo: 0, 1, 0, 1, 0. */
export const LAYERS = 5;

type State = { dir: number[]; checked: boolean };
const INITIAL: State = { dir: Array.from({ length: LAYERS }, () => 0), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.dir) && s.dir.length === LAYERS && s.dir.every((d) => d === 0 || d === 1);
  return { dir: ok ? (s.dir as number[]) : INITIAL.dir, checked: s.checked === true };
};

export function checkPlywood(dir: number[]) {
  const same = dir.findIndex((d, i) => i > 0 && d === dir[i - 1]);
  if (same > 0) return { ok: false, message: `Las chapas ${same} y ${same + 1} tienen la veta en la misma dirección: por ahí el tablero se hincha y se curva como la madera maciza.` };
  if (dir[0] === 1) return { ok: false, message: "Las chapas se cruzan, pero las dos caras deben llevar la veta a lo largo del tablero." };
  return { ok: true, message: "Conseguido: cada chapa cruza a sus vecinas y las caras llevan la veta a lo largo. Lo que una chapa se hincha lo frena la siguiente." };
}

/** Chapas del reto en perspectiva: paralelogramos apilados con la veta dibujada. */
const LX = 150;
const LW = 220;
const SK = 50;
const LH = 26;
const LY = (i: number) => 40 + i * 44;

function Veneer({ i, dir, color }: { i: number; dir: number; color: string }) {
  const y = LY(i);
  const pts = `${LX + SK},${y} ${LX + SK + LW},${y} ${LX + LW},${y + LH} ${LX},${y + LH}`;
  const lines =
    dir === 0
      ? [0.25, 0.5, 0.75].map((t) => ({ x1: LX + SK * (1 - t) + 6, y1: y + LH * t, x2: LX + SK * (1 - t) + LW - 6, y2: y + LH * t }))
      : Array.from({ length: 9 }, (_, k) => {
          const x = LX + 22 + k * 24;
          return { x1: x + SK - 6, y1: y + 3, x2: x + 6, y2: y + LH - 3 };
        });
  return (
    <g>
      <polygon points={pts} fill={`${color}33`} stroke={C.ink} strokeWidth={1.5} />
      {lines.map((l) => (
        <line key={`${l.x1}-${l.y1}`} {...l} stroke={color} strokeWidth={1.2} />
      ))}
    </g>
  );
}

export default function L17Madera() {
  const [state, setState] = useNotebookState("tec1-17", INITIAL, validate);
  const result = state.checked ? checkPlywood(state.dir) : null;
  const solved = result?.ok === true;
  const flip = (i: number) => setState((s) => ({ dir: s.dir.map((d, j) => (j === i ? 1 - d : d)), checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Un material renovable",
      beats: 2,
      tutor: {
        say: ["La madera sale del tronco de los árboles y es renovable si se replanta lo que se tala."],
        doubts: [{ id: "humedad", label: "¿Por qué se deforma?", message: "Absorbe y pierde agua: se hincha y se encoge, sobre todo de través a la veta." }],
      },
    },
    {
      title: "Del bosque al taller",
      beats: 2,
      tutor: {
        say: ["Antes de llegar al taller, el tronco se tala, se descorteza, se asierra, se seca y se cepilla."],
        doubts: [{ id: "secado", label: "¿Por qué se seca?", message: "Si se trabaja húmeda, al secarse después en el mueble se encoge y se agrieta." }],
      },
    },
    {
      title: "Monta el contrachapado",
      done: solved,
      tutor: {
        say: ["Pulsa cada chapa para girar su veta y monta un contrachapado estable."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Alterna: a lo largo, a lo ancho, a lo largo… Con cinco chapas, las dos caras quedan iguales." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-17" title="La madera y sus derivados" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · blandas y duras">Un material renovable</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Maderas blandas, como el pino: crecen rápido, son ligeras y baratas. Maderas duras, como el roble: crecen despacio, son densas y caras.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Es ligera, aísla y se trabaja con facilidad. A cambio, absorbe humedad, arde y puede pudrirse.</p>
                    <Note tone="blue">Su punto débil: cambia de tamaño con la humedad.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Madera blanda y madera dura">
                    <Card x={130} y={120} w={180} h={56} label="blanda" sub="pino, abeto" color={C.secant} />
                    <Card x={350} y={120} w={180} h={56} label="dura" sub="roble, haya, nogal" color={C.derivative} />
                    {beat >= 1 && (
                      <g>
                        <rect x={160} y={210} width={160} height={40} fill={`${C.secant}33`} stroke={C.ink} />
                        <rect x={148} y={206} width={184} height={48} fill="none" stroke={C.curve} strokeDasharray="5 4" />
                        <text x={240} y={280} textAnchor="middle" fontSize={12} fill={C.curve}>
                          se hincha con la humedad
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · cinco pasos">Del bosque al taller</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Tala, descortezado y aserrado en tablones. Después, secado al aire o en horno, y cepillado.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los derivados aprovechan chapas, virutas o fibras pegadas: contrachapado, aglomerado y DM. Corrigen los defectos de la madera maciza.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pasos de la madera y tableros derivados">
                    {["tala", "descortezado", "aserrado", "secado", "cepillado"].map((t, i) => (
                      <g key={t}>
                        <Card x={50 + i * 95} y={80} w={90} h={36} label={t} color={C.secant} />
                        <text x={50 + i * 95} y={116} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {i + 1}
                        </text>
                      </g>
                    ))}
                    {beat >= 1 && <Card x={90} y={200} w={130} h={52} label="contrachapado" sub="chapas cruzadas" color={C.tangent} />}
                    {beat >= 1 && <Card x={240} y={200} w={130} h={52} label="aglomerado" sub="virutas y cola" color={C.curve} />}
                    {beat >= 1 && <Card x={390} y={200} w={130} h={52} label="DM" sub="fibras finas" color={C.point} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Monta el contrachapado</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un contrachapado se hace con cinco chapas finas de madera encoladas. Orienta la veta de cada una para que el tablero no se curve con la humedad y las dos caras queden con la veta a lo largo.</p>
                <p className="nb-caption">Pulsa una chapa para girar su veta.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: cinco chapas de un contrachapado">
                  {state.dir.map((d, i) => (
                    <g
                      key={i}
                      role="button"
                      tabIndex={0}
                      aria-label={`chapa ${i + 1}: veta ${d === 0 ? "a lo largo" : "a lo ancho"}`}
                      style={{ cursor: "pointer" }}
                      onClick={() => flip(i)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          flip(i);
                        }
                      }}
                    >
                      <Veneer i={i} dir={d} color={solved ? C.tangent : C.secant} />
                      <text x={LX - 12} y={LY(i) + 18} textAnchor="end" fontSize={12} fill={C.muted}>
                        {`chapa ${i + 1}`}
                      </text>
                    </g>
                  ))}
                  <Link x1={LX + SK + 20} y1={LY(4) + LH + 26} x2={LX + SK + 150} y2={LY(4) + LH + 26} color={C.muted} />
                  <text x={LX + SK + 160} y={LY(4) + LH + 30} fontSize={11} fill={C.muted}>
                    largo del tablero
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
