"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { dec, readTable, UnitTable } from "./shared";

export const CAPACITY = ["kl", "hl", "dal", "l", "dl", "cl", "ml"];

type State = { cl: number; checked: boolean };
const INITIAL: State = { cl: 50, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { cl: Math.round(num(s.cl, 50, 0, 200) / 5) * 5, checked: s.checked === true };
};

/** Lee una cantidad en centilitros en forma compleja: 1 l 3 dl 5 cl. */
export const complexCl = (cl: number) => {
  const l = Math.floor(cl / 100),
    d = Math.floor((cl % 100) / 10),
    c = cl % 10;
  return [l ? `${l} l` : "", d ? `${d} dl` : "", c ? `${c} cl` : ""].filter(Boolean).join(" ") || "0 l";
};

/** Reto: llenar la probeta hasta 1 l 3 dl 5 cl = 1,35 l. */
export function checkLevel(cl: number) {
  if (cl === 135) return { ok: true, message: "Conseguido: 1 l 3 dl 5 cl = 1,35 l = 135 cl." };
  return { ok: false, message: `La probeta marca ${complexCl(cl)} (${dec(cl / 100, cl % 10 === 0 ? (cl % 100 === 0 ? 0 : 1) : 2)} l). ${cl < 135 ? "Falta líquido." : "Sobra líquido."}` };
}

export default function N21Capacidad() {
  const [state, setState] = useNotebookState("n1e-21", INITIAL, validate);
  const result = state.checked ? checkLevel(state.cl) : null;

  const pages: NotebookPage[] = [
    {
      title: "El litro",
      beats: 2,
      tutor: {
        say: ["El litro es lo que cabe en un cubo de 1 dm de arista. Sus unidades van de 10 en 10, como las del metro."],
        doubts: [
          {
            id: "ml",
            label: "¿Cuántos ml tiene un litro?",
            message: "1 000: de l a ml hay tres saltos.",
          },
        ],
      },
    },
    {
      title: "Cambios de unidad",
      beats: 2,
      tutor: {
        say: ["Igual que con la longitud: la coma se mueve un lugar por salto."],
        doubts: [
          {
            id: "botella",
            label: "¿Cuántos litros son 750 ml?",
            message: "Tres saltos a la izquierda: 0,75 l.",
          },
        ],
      },
    },
    {
      title: "Forma compleja e incompleja",
      beats: 2,
      tutor: {
        say: ["Cada parte va a su columna; las columnas vacías llevan 0."],
        doubts: [
          {
            id: "leer",
            label: "¿Cómo separo 807,4 l?",
            message: "8 en hl, 0 en dal, 7 en l y 4 en dl: 8 hl 7 l 4 dl.",
          },
        ],
      },
    },
    {
      title: "Reto: llena la probeta",
      done: result?.ok === true,
      tutor: {
        say: ["Sube o baja el nivel hasta 1 l 3 dl 5 cl."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "1 l 3 dl 5 cl = 1,35 l. Entre 1 l y 1,5 l, la marca de 1,35 está a 3 dl y medio del 1.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-21"
      title="Medida de la capacidad"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · la unidad de capacidad">El litro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un <strong>litro</strong> (l) es lo que cabe en un cubo de 1 dm de arista.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Múltiplos: kl, hl, dal. Submúltiplos: dl, cl, ml. Van de 10 en 10.</p>
                    <Formula tex="1\ \text{l} = 10\ \text{dl} = 100\ \text{cl} = 1\,000\ \text{ml}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cubo de un litro vertiendo agua en una botella y tabla de capacidad">
                    <image href="/lesson/notebook/cubo-litro.png" x={115} y={4} width={250} height={184} preserveAspectRatio="xMidYMid meet" />
                    <text x={112} y={96} textAnchor="end" fontSize={14} fontWeight={600} fill={C.curve}>
                      1 dm³
                    </text>
                    <text x={358} y={96} fontSize={16} fontWeight={600} fill={C.curve}>
                      = 1 l
                    </text>
                    {beat >= 1 && <UnitTable units={CAPACITY} digits={CAPACITY.map(() => null)} comma={3} y={200} lit={[3]} commaColor="transparent" />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const a: (string | null)[] = ["2", "7", "3", null, null, null, null];
          const b: (string | null)[] = [null, null, null, null, "7", "5", "0"];
          return (
            <>
              <PageHeading eyebrow="Explicar · mover la coma">Cambios de unidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un camión cisterna lleva 2,73 kl. De kl a l, tres saltos a la derecha:</p>
                    <Formula tex="2{,}73\ \text{kl} = 2\,730\ \text{l}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Una botella tiene 750 ml. De ml a l, tres saltos a la izquierda:</p>
                    <Formula tex="750\ \text{ml} = 0{,}75\ \text{l}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de capacidad con dos cambios de unidad">
                    <UnitTable units={CAPACITY} digits={beat === 0 ? a : b} comma={3} y={50} lit={[3]} />
                    <text x={240} y={220} textAnchor="middle" fontSize={26} fontWeight={600} fill={C.ink}>
                      {readTable(beat === 0 ? a : b, 3)} l
                    </text>
                  </svg>
                  <p className="nb-caption">La coma queda tras los litros; los huecos se rellenan con ceros.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const d: (string | null)[] = [null, "8", "0", "7", "4", null, null];
          return (
            <>
              <PageHeading eyebrow="Explicar · juntar y separar">Forma compleja e incompleja</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">807,4 l</p>
                  <Reveal at={0} beat={beat}>
                    <p>En la tabla: 8 en hl, 0 en dal, 7 en l y 4 en dl.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="807{,}4\ \text{l} = 8\ \text{hl}\ 7\ \text{l}\ 4\ \text{dl}" />
                    <Note tone="green">Al revés, para juntar: cada parte a su columna y la coma tras la unidad pedida.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de capacidad con 807,4 l">
                    <UnitTable units={CAPACITY} digits={d} comma={3} y={60} lit={beat >= 1 ? [1, 3, 4] : []} />
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const cl = state.cl;
        const solved = result?.ok === true;
        const top = 30,
          bottom = 290,
          x = 200,
          w = 90;
        const yOf = (v: number) => bottom - (v / 200) * (bottom - top);
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Llena la probeta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Arrastra N para que la probeta tenga 1 l 3 dl 5 cl.</p>
                <p className="nb-caption">Marcas: grandes cada medio litro, medianas cada decilitro, pequeñas cada 5 cl.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: probeta graduada de 2 litros">
                  <rect x={x} y={yOf(cl)} width={w} height={bottom - yOf(cl)} fill={solved ? "#167a3f44" : "#1d5bbf33"} />
                  <path d={`M${x},${top - 10} V${bottom} H${x + w} V${top - 10}`} fill="none" stroke={C.ink} strokeWidth={2} />
                  {Array.from({ length: 41 }, (_, k) => {
                    const v = k * 5;
                    const big = v % 50 === 0;
                    const mid = v % 10 === 0;
                    return (
                      <g key={k}>
                        <line x1={x} x2={x + (big ? 30 : mid ? 18 : 9)} y1={yOf(v)} y2={yOf(v)} stroke={C.ink} strokeWidth={big ? 1.6 : 0.9} />
                        {big && (
                          <text x={x - 10} y={yOf(v) + 5} textAnchor="end" fontSize={14} fill={C.muted}>
                            {dec(v / 100, v % 100 === 0 ? 0 : 1)} l
                          </text>
                        )}
                      </g>
                    );
                  })}
                  <line x1={x} x2={x + w + 20} y1={yOf(cl)} y2={yOf(cl)} stroke={C.point} strokeWidth={2} />
                  <text x={x + w + 48} y={yOf(cl) + 5} fontSize={15} fontWeight={600} fill={C.point}>
                    N
                  </text>
                  <DraggablePoint
                    x={x + w + 24}
                    y={yOf(cl)}
                    label="N"
                    color={C.point}
                    step={(5 / 200) * (bottom - top)}
                    onMove={(_, py) => {
                      const v = Math.round((((bottom - py) / (bottom - top)) * 200) / 5) * 5;
                      setState((s) => ({ ...s, cl: Math.max(0, Math.min(200, v)), checked: false }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
