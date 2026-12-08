"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { dec, Jump, Mark, NumberLine } from "./shared";

/** Cinta del reto: 3,6 m = 360 cm, en 8 trozos iguales. */
const TOTAL = 360,
  PIECES = 8;

type State = { cm: number; checked: boolean };
const INITIAL: State = { cm: 30, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { cm: Math.round(num(s.cm, 30, 5, 100) / 5) * 5, checked: s.checked === true };
};

/** Reto: longitud de cada trozo para que 3,6 m salgan en 8 trozos iguales: 3,6 : 8 = 0,45. */
export function checkPiece(cm: number) {
  const full = Math.floor(TOTAL / cm);
  const rest = TOTAL - full * cm;
  const L = dec(cm / 100, 2);
  if (full === PIECES && rest === 0)
    return { ok: true, message: "Conseguido: 3,6 : 8 = 0,45. Comprobación: 8 · 0,45 = 3,6." };
  if (rest === 0)
    return { ok: false, message: `Con trozos de ${L} m salen ${full} trozos exactos, no ${PIECES}.` };
  return {
    ok: false,
    message: `Con trozos de ${L} m salen ${full} y sobran ${dec(rest / 100, 2)} m. Tienen que salir ${PIECES} sin que sobre nada.`,
  };
}

export default function N18DivisionDecimales() {
  const [state, setState] = useNotebookState("n1e-18", INITIAL, validate);
  const result = state.checked ? checkPiece(state.cm) : null;

  const pages: NotebookPage[] = [
    {
      title: "Dividir entre un natural",
      beats: 3,
      tutor: {
        say: ["Al dividir, cuando se pasa a las décimas en el dividendo, se pone la coma en el cociente."],
        doubts: [
          {
            id: "natural",
            label: "¿Y si el dividendo no tiene decimales?",
            message: "Se le añade una coma y ceros: 35 = 35,00. Se sigue dividiendo.",
          },
        ],
      },
    },
    {
      title: "Cuando la división no termina",
      beats: 2,
      tutor: {
        say: ["Si el resto se repite, la división no acaba: el cociente es periódico y se redondea."],
        doubts: [
          {
            id: "igual",
            label: "¿Por qué ≈ y no =?",
            message: "Porque 2,43 no es el valor exacto: 3 · 2,43 = 7,29, no 7,3.",
          },
        ],
      },
    },
    {
      title: "Divisor decimal",
      beats: 3,
      tutor: {
        say: ["Si el divisor tiene decimales, se multiplican los dos números por 10, 100… hasta que el divisor sea natural."],
        doubts: [
          {
            id: "porque",
            label: "¿Por qué no cambia el cociente?",
            message: "Contar cuántos trozos de 0,25 m caben en 7,5 m es lo mismo en centímetros: 25 cm en 750 cm.",
          },
        ],
      },
    },
    {
      title: "Entre 10, 100, 1 000",
      beats: 2,
      tutor: {
        say: ["Dividir entre 10 mueve la coma un lugar a la izquierda; entre 100, dos."],
        doubts: [
          {
            id: "ceros",
            label: "¿Y si se acaban las cifras?",
            message: "Se rellenan con ceros: 3,7 : 100 = 0,037.",
          },
        ],
      },
    },
    {
      title: "Reto: corta la cinta",
      done: result?.ok === true,
      tutor: {
        say: ["Ajusta la longitud de cada trozo para que la cinta de 3,6 m dé exactamente 8 trozos iguales."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Cada trozo mide 3,6 : 8. Si te ayuda, piénsalo en centímetros: 360 : 8.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-18"
      title="División de números decimales"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · la coma sube al cociente">Dividir entre un natural</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Cuatro hermanos se reparten 35 €.</p>
                  <Reveal at={0} beat={beat}>
                    <p>35 : 4 = 8 y sobran 3 €. Los 3 € se pasan a décimas: 30 décimas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>30 décimas : 4 = 7 décimas y sobran 2; 20 centésimas : 4 = 5 centésimas.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="35 : 4 = 8{,}75" />
                    <Note tone="green">Comprobación: 4 · 8,75 = 35.</Note>
                  </Reveal>
                </div>
                <div>
                  <NumberLine label="Cuatro saltos iguales de 0 a 35" min={0} max={36} tick={1} every={5}>
                    {(line) => (
                      <>
                        {[0, 1, 2, 3].map((k) => (
                          <Jump key={k} line={line} from={k * 8.75} to={(k + 1) * 8.75} label={beat >= 2 ? "8,75" : undefined} color={C.curve} />
                        ))}
                        <Mark line={line} at={35} color={C.ink} />
                      </>
                    )}
                  </NumberLine>
                  <p className="nb-caption">Cuatro saltos iguales llegan a 35.</p>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · cociente periódico">Cuando la división no termina</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">De 7,3 m de tela salen 3 vestidos iguales.</p>
                  <Reveal at={0} beat={beat}>
                    <p>7,3 : 3 = 2,4333… El resto 1 se repite sin fin: el 3 se repite siempre.</p>
                    <Formula tex="7{,}3 : 3 = 2{,}4\overline{3}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se corta en las centésimas y se redondea:</p>
                    <Formula tex="7{,}3 : 3 \approx 2{,}43" />
                    <Note tone="red">Es aproximado: 3 · 2,43 = 7,29, que no es 7,3.</Note>
                  </Reveal>
                </div>
                <div>
                  <NumberLine label="Tres trozos de 7,3 m" min={0} max={7.5} tick={0.1} every={10} fmt={(v) => dec(v, 0)}>
                    {(line) => (
                      <>
                        {[0, 1, 2].map((k) => (
                          <Jump key={k} line={line} from={(k * 7.3) / 3} to={((k + 1) * 7.3) / 3} label="2,43…" color={C.curve} />
                        ))}
                        <Mark line={line} at={7.3} label="7,3" above={false} />
                      </>
                    )}
                  </NumberLine>
                  <p className="nb-caption">Tres trozos iguales de 2,43… m cubren los 7,3 m.</p>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · cambiar de unidad">Divisor decimal</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Una cinta de 7,5 m se corta en trozos de 0,25 m.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="7{,}5 : 0{,}25" />
                    <p className="nb-caption">El divisor tiene dos decimales.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En centímetros: 750 cm en trozos de 25 cm. Es multiplicar los dos por 100.</p>
                    <Formula tex="7{,}5 : 0{,}25 = 750 : 25" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="750 : 25 = 30" />
                    <Note tone="green">Salen 30 trozos. La coma se mueve en los dos números los mismos lugares.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cinta de 7,5 m cortada en 30 trozos de 0,25 m">
                    <rect x={30} y={120} width={420} height={40} fill="#1d5bbf1c" stroke={C.curve} />
                    {beat >= 1 &&
                      Array.from({ length: 29 }, (_, k) => (
                        <line key={k} x1={30 + ((k + 1) * 420) / 30} x2={30 + ((k + 1) * 420) / 30} y1={120} y2={160} stroke={C.curve} strokeOpacity={0.6} />
                      ))}
                    <text x={240} y={100} textAnchor="middle" fontSize={16} fill={C.muted}>
                      {beat === 0 ? "7,5 m" : "750 cm"}
                    </text>
                    {beat >= 1 && (
                      <text x={37} y={190} textAnchor="middle" fontSize={13} fill={C.curve}>
                        25 cm
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={240} y={230} textAnchor="middle" fontSize={22} fontWeight={600} fill={C.tangent}>
                        30 trozos
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 3) {
          const shift = beat; // 0: 15,3   1: 15,3 : 100
          const orders = ["D", "U", "d", "c", "m"];
          const digits = ["1", "5", "3"];
          return (
            <>
              <PageHeading eyebrow="Explicar · la coma hacia la izquierda">Entre 10, 100, 1 000</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>15,3: un 1 en las decenas, un 5 en las unidades y un 3 en las décimas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Entre 100, cada cifra baja dos columnas a la derecha. Hace falta un 0 delante.</p>
                    <Formula tex="15{,}3 : 100 = 0{,}153" />
                    <Note tone="green">Multiplicar: la coma a la derecha. Dividir: a la izquierda.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Las cifras de 15,3 se desplazan al dividir entre 100">
                    {orders.map((o, i) => (
                      <g key={o}>
                        <rect x={40 + i * 82} y={70} width={76} height={30} fill="#264e8210" />
                        <text x={78 + i * 82} y={91} textAnchor="middle" fontSize={15} fill={C.muted}>
                          {o}
                        </text>
                        <rect x={40 + i * 82} y={104} width={76} height={70} fill="#fffef7" stroke="#264e8233" />
                      </g>
                    ))}
                    <line x1={40 + 2 * 82 - 3} x2={40 + 2 * 82 - 3} y1={64} y2={180} stroke={C.derivative} strokeWidth={3} />
                    {digits.map((d, i) => (
                      <text key={i} x={78 + (i + shift * 2) * 82} y={152} textAnchor="middle" fontSize={36} fill={C.curve}>
                        {d}
                      </text>
                    ))}
                    {shift === 1 && (
                      <text x={78 + 82} y={152} textAnchor="middle" fontSize={36} fill={C.muted}>
                        0
                      </text>
                    )}
                    <text x={240} y={240} textAnchor="middle" fontSize={26} fontWeight={600} fill={C.ink}>
                      {shift === 0 ? "15,3" : "15,3 : 100 = 0,153"}
                    </text>
                  </svg>
                  <p className="nb-caption">La línea roja es la coma. Gris: el cero que se añade.</p>
                </div>
              </div>
            </>
          );
        }
        const cm = state.cm;
        const u = 1.15; // px por cm
        const r2 = (v: number) => Math.round(v * 100) / 100;
        const x0 = 40,
          y0 = 140;
        const full = Math.floor(TOTAL / cm);
        const rest = TOTAL - full * cm;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Corta la cinta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Una cinta de 3,6 m. Arrastra M para elegir la longitud de cada trozo: tienen que salir 8 trozos iguales sin
                  que sobre nada.
                </p>
                <p className="nb-caption">M se mueve de 5 cm en 5 cm.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: cinta de 3,6 m">
                  {Array.from({ length: full }, (_, k) => (
                    <rect key={k} x={r2(x0 + k * cm * u)} y={y0} width={r2(cm * u)} height={36} fill={k % 2 ? (solved ? "#167a3f44" : "#1d5bbf33") : solved ? "#167a3f22" : "#1d5bbf1c"} stroke={solved ? C.tangent : C.curve} />
                  ))}
                  {rest > 0 && (
                    <rect x={r2(x0 + full * cm * u)} y={y0} width={r2(rest * u)} height={36} fill="#b34e4930" stroke={C.derivative} strokeDasharray="4 3" />
                  )}
                  <text x={r2(x0 + (TOTAL * u) / 2)} y={y0 - 50} textAnchor="middle" fontSize={15} fill={C.muted}>
                    3,6 m
                  </text>
                  <text x={r2(x0 + cm * u)} y={y0 - 24} textAnchor="middle" fontSize={15} fontWeight={600} fill={solved ? C.tangent : C.point}>
                    {dec(cm / 100, 2)} m
                  </text>
                  <text x={r2(x0 + (TOTAL * u) / 2)} y={y0 + 70} textAnchor="middle" fontSize={16} fill={C.ink}>
                    {full} trozos{rest > 0 ? ` y sobran ${dec(rest / 100, 2)} m` : ""}
                  </text>
                  <DraggablePoint
                    x={r2(x0 + cm * u)}
                    y={y0 - 6}
                    label="M"
                    color={C.point}
                    step={5 * u}
                    onMove={(px) => {
                      const v = Math.max(5, Math.min(100, Math.round((px - x0) / u / 5) * 5));
                      setState((s) => ({ ...s, cm: v, checked: false }));
                    }}
                  />
                </svg>
                <p className="nb-caption">Rojo discontinuo: lo que sobra al final.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
