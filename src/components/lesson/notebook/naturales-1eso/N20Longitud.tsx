"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { readTable, UnitTable } from "./shared";

export const LENGTH = ["km", "hm", "dam", "m", "dm", "cm", "mm"];
/** Reto: 0,105 km (un campo de fútbol), con la coma tras los km. */
const FIELD: (string | null)[] = [null, "1", "0", "5", null, null, null];

type State = { comma: number; checked: boolean };
const INITIAL: State = { comma: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { comma: Math.round(num(s.comma, 0, 0, 6)), checked: s.checked === true };
};

/** Reto: escribir 0,105 km en centímetros moviendo la coma. */
export function checkField(comma: number) {
  const read = `${readTable(FIELD, comma)} ${LENGTH[comma]}`;
  if (comma === 5) return { ok: true, message: `Conseguido: 0,105 km = ${read}. Cinco saltos a la derecha: la coma avanza cinco lugares.` };
  return { ok: false, message: `Ahora se lee ${read}. Es la misma longitud, pero te piden centímetros.` };
}

export default function N20Longitud() {
  const [state, setState] = useNotebookState("n1e-20", INITIAL, validate);
  const result = state.checked ? checkField(state.comma) : null;

  const pages: NotebookPage[] = [
    {
      title: "Cambiar de unidad es mover la coma",
      beats: 3,
      tutor: {
        say: ["Se coloca la cantidad con la coma tras su unidad y se mueve la coma tantos lugares como saltos haya."],
        doubts: [
          {
            id: "sentido",
            label: "¿Hacia dónde muevo la coma?",
            message: "A una unidad menor, a la derecha: el número crece. A una mayor, a la izquierda: el número disminuye.",
          },
        ],
      },
    },
    {
      title: "Juntar: de compleja a incompleja",
      beats: 2,
      tutor: {
        say: ["En forma compleja se usan varias unidades. Para juntarlas, cada cifra va a su columna."],
        doubts: [
          {
            id: "huecos",
            label: "¿Y si falta una unidad?",
            message: "Su columna se rellena con 0: 2 m 3 cm = 2,03 m.",
          },
        ],
      },
    },
    {
      title: "Separar: de incompleja a compleja",
      beats: 2,
      tutor: {
        say: ["Se coloca la cantidad en la tabla y se lee columna a columna. Las que valen 0 no se escriben."],
        doubts: [
          {
            id: "grandes",
            label: "¿Hay unidades más allá del km y del mm?",
            message: "Sí: para lo muy pequeño, la micra (0,001 mm); para lo muy grande, el año luz, que es una distancia.",
          },
        ],
      },
    },
    {
      title: "Reto: el campo en centímetros",
      done: result?.ok === true,
      tutor: {
        say: ["Un campo de fútbol mide 0,105 km. Arrastra la coma para escribir esa longitud en centímetros."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "La coma tiene que quedar justo después de la columna de los centímetros.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-20"
      title="Medida de la longitud"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const digits: (string | null)[] = [null, null, null, "2", "4", "3", null];
          const comma = beat === 0 ? 5 : 3;
          return (
            <>
              <PageHeading eyebrow="Explicar · la tabla de longitud">Cambiar de unidad es mover la coma</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Un listón mide 243 cm. ¿Cuántos metros son?</p>
                  <Reveal at={0} beat={beat}>
                    <p>Se escribe en la tabla con la coma detrás de los centímetros.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>De cm a m hay dos saltos hacia la izquierda: la coma se mueve dos lugares.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="243\ \text{cm} = 2{,}43\ \text{m}" />
                    <Note tone="green">Unidad mayor: menos unidades, número más pequeño.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de longitud con 243 centímetros">
                    <UnitTable units={LENGTH} digits={digits} comma={comma} y={60} lit={[comma]} />
                    <text x={240} y={240} textAnchor="middle" fontSize={26} fontWeight={600} fill={C.ink}>
                      {readTable(digits, comma)} {LENGTH[comma]}
                    </text>
                  </svg>
                  <p className="nb-caption">Amarillo: la unidad en la que se lee. La coma roja va justo detrás.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          const digits: (string | null)[] = [null, null, null, "2", "5", "3", null];
          return (
            <>
              <PageHeading eyebrow="Explicar · una sola unidad">Juntar: de compleja a incompleja</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">2 m 5 dm 3 cm</p>
                  <Reveal at={0} beat={beat}>
                    <p>Cada parte en su columna: 2 en m, 5 en dm y 3 en cm. Coma tras los metros:</p>
                    <Formula tex="2\ \text{m}\ 5\ \text{dm}\ 3\ \text{cm} = 2{,}53\ \text{m}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con la coma tras los centímetros:</p>
                    <Formula tex="2\ \text{m}\ 5\ \text{dm}\ 3\ \text{cm} = 253\ \text{cm}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de longitud con 2 m 5 dm 3 cm">
                    <UnitTable units={LENGTH} digits={digits} comma={beat === 0 ? 3 : 5} y={60} lit={[3, 4, 5]} />
                    <text x={240} y={240} textAnchor="middle" fontSize={26} fontWeight={600} fill={C.ink}>
                      {beat === 0 ? "2,53 m" : "253 cm"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const digits: (string | null)[] = ["3", "0", "7", "5", null, null, null];
          return (
            <>
              <PageHeading eyebrow="Explicar · leer columna a columna">Separar: de incompleja a compleja</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">3,075 km</p>
                  <Reveal at={0} beat={beat}>
                    <p>En la tabla: 3 en km, 0 en hm, 7 en dam y 5 en m.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="3{,}075\ \text{km} = 3\ \text{km}\ 7\ \text{dam}\ 5\ \text{m}" />
                    <Note tone="green">Las columnas con 0 no se escriben.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de longitud con 3,075 km">
                    <UnitTable units={LENGTH} digits={digits} comma={0} y={60} lit={beat >= 1 ? [0, 2, 3] : []} />
                  </svg>
                  <p className="nb-caption">Amarillo: las columnas que se leen.</p>
                </div>
              </div>
            </>
          );
        }
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">El campo en centímetros</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Un campo de fútbol mide 0,105 km. Arrastra la coma por la tabla hasta que la longitud quede escrita en
                  centímetros.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: tabla de longitud con la coma móvil">
                  <UnitTable
                    units={LENGTH}
                    digits={FIELD}
                    comma={state.comma}
                    y={40}
                    lit={[state.comma]}
                    onComma={(k) => setState((s) => ({ ...s, comma: k, checked: false }))}
                  />
                  <text x={240} y={250} textAnchor="middle" fontSize={26} fontWeight={600} fill={solved ? C.tangent : C.ink}>
                    {readTable(FIELD, state.comma)} {LENGTH[state.comma]}
                  </text>
                </svg>
                <p className="nb-caption">Gris: ceros que aparecen al mover la coma.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
