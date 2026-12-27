"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, curvedArrow } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { LinePoint, NotebookFigure, NumberLine, UnitTable } from "./shared";

import { hsub } from "../svg-sub";
type State = { p: number; checked: boolean };
const INITIAL: State = { p: 100, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { p: Math.round(num(s.p, 100, 0, 1000) / 10) * 10, checked: s.checked === true };
};

/** Lee una distancia en metros como hm y dam. */
const hmDam = (m: number) => {
  const hm = Math.floor(m / 100),
    dam = Math.round((m % 100) / 10);
  return [hm ? `${hm} hm` : "", dam ? `${dam} dam` : ""].filter(Boolean).join(" ") || "0 m";
};

/** Reto: marcar 0,35 km en una pista de 1 km. */
export function checkTrack(m: number) {
  if (m === 350) return { ok: true, message: "Conseguido: 0,35 km = 3 hm 5 dam = 350 m." };
  return {
    ok: false,
    message: `P está en ${hmDam(m)}. 0,35 km son 3 décimas de kilómetro (hm) y 5 centésimas (dam).`,
  };
}

const PREFIXES = ["k", "h", "da", "U", "d", "c", "m"];

export default function N19Magnitudes() {
  const [state, setState] = useNotebookState("n1e-19", INITIAL, validate);
  const result = state.checked ? checkTrack(state.p) : null;

  const pages: NotebookPage[] = [
    {
      title: "Medir es comparar con una unidad",
      beats: 3,
      tutor: {
        say: ["Medir es contar cuántas veces cabe la unidad. Si cada uno usa su unidad, los números no se entienden."],
        doubts: [
          {
            id: "magnitud",
            label: "¿Qué es una magnitud?",
            message: "Una propiedad que se puede medir con un número: longitud, peso, capacidad, superficie, temperatura…",
          },
          {
            id: "codo",
            label: "¿Cómo se medía antes?",
            message: "Con el cuerpo: codos, pies, palmos. Cada uno medía distinto. En 1792 se propuso un sistema común: el métrico decimal.",
          },
        ],
      },
    },
    {
      title: "Metro, litro y gramo",
      beats: 3,
      tutor: {
        say: ["Las tres unidades salen de la misma idea: el metro y el agua."],
        doubts: [
          {
            id: "kilo",
            label: "¿Por qué se usa tanto el kilo?",
            message: "El gramo es muy pequeño: un cubito de agua de 1 cm de lado. El kilogramo es más práctico.",
          },
        ],
      },
    },
    {
      title: "Los prefijos",
      beats: 2,
      tutor: {
        say: ["kilo, hecto, deca, deci, centi y mili significan lo mismo con el metro, el litro y el gramo."],
        doubts: [
          {
            id: "diez",
            label: "¿Cuánto vale cada salto?",
            message: "Cada unidad vale 10 veces la de su derecha.",
          },
        ],
      },
    },
    {
      title: "Reto: la marca de la pista",
      done: result?.ok === true,
      tutor: {
        say: ["La pista mide 1 km. Lleva P a 0,35 km de la salida."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "1 km = 10 hm = 100 dam. 0,35 km son 35 dam.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-19"
      title="Magnitudes y el Sistema Métrico Decimal"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const u = beat === 0 ? 70 : 35;
          return (
            <>
              <PageHeading eyebrow="Explicar; la unidad de medida">Medir es comparar con una unidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Medimos la misma mesa con dos palmos distintos.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Con el palmo de un adulto: 5 palmos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con el de un niño, más corto: 10 palmos. La mesa es la misma; el número, no.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">La unidad tiene que ser convencional: la misma para todos. Por eso existe el metro.</Note>
                  </Reveal>
                  <NotebookFigure src="/lesson/notebook/palmos-mesa.png" alt="Mesa medida con el palmo de un adulto y el palmo más corto de un niño" />
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Una mesa medida con dos unidades distintas">
                    <rect x={65} y={100} width={350} height={24} rx={4} fill="#b4530933" stroke={C.secant} />
                    <line x1={90} x2={90} y1={124} y2={220} stroke={C.secant} strokeWidth={6} />
                    <line x1={390} x2={390} y1={124} y2={220} stroke={C.secant} strokeWidth={6} />
                    {Array.from({ length: 350 / u }, (_, k) => (
                      <rect key={k} x={65 + k * u + 2} y={70} width={u - 4} height={20} rx={8} fill={beat === 0 ? `${C.curve}44` : `${C.point}44`} stroke={beat === 0 ? C.curve : C.point} />
                    ))}
                    <text x={240} y={56} textAnchor="middle" fontSize={17} fontWeight={600} fill={beat === 0 ? C.curve : C.point}>
                      {beat === 0 ? "5 palmos de adulto" : "10 palmos de niño"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; una referencia común">Metro, litro y gramo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El <strong>metro</strong> es la unidad de longitud. Un decímetro es su décima parte.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Un cubo de 1 dm de arista: lo que cabe dentro es un <strong>litro</strong>. Lleno de agua, pesa 1 kg.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Un cubito de 1 cm de arista lleno de agua pesa un <strong>gramo</strong>.
                    </p>
                    <Formula tex="1\ \text{l de agua} \to 1\ \text{kg} \qquad 1\ \text{cm}^3 \text{ de agua} \to 1\ \text{g}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cubo de un decímetro vertiendo agua en una botella de un litro y cubito de un centímetro">
                    <image href="/lesson/notebook/cubo-litro.png" x={76} y={10} width={328} height={240} preserveAspectRatio="xMidYMid meet" />
                    <line x1={40} x2={440} y1={288} y2={288} stroke={C.ink} strokeWidth={2} />
                    <line x1={40} x2={80} y1={288} y2={288} stroke={C.curve} strokeWidth={5} />
                    <text x={240} y={310} textAnchor="middle" fontSize={13} fill={C.muted}>
                      1 m = 10 dm (azul: 1 dm)
                    </text>
                    {beat >= 1 && (
                      <text x={150} y={266} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                        {hsub("1 dm³ = 1 l (1 kg de agua)")}
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={378} y={266} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.secant}>
                        {hsub("1 cm³ → 1 g")}
                      </text>
                    )}
                  </svg>
                  <p className="nb-caption">Un cubo de 1 dm de arista llena justo una botella de 1 l; el cubito de 1 cm pesa 1 g.</p>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; múltiplos y submúltiplos">Los prefijos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>A la izquierda de la unidad, los múltiplos: kilo (1{" "}000), hecto (100), deca (10).</p>
                    <p>A la derecha, los submúltiplos: deci (0,1), centi (0,01), mili (0,001).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="1\ \text{hm} = 100\ \text{m} \qquad 1\ \text{hl} = 100\ \text{l}" />
                    <Formula tex="1\ \text{hg} = 100\ \text{g}" />
                    <Note tone="green">Cada unidad vale 10 veces la de su derecha.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de prefijos con saltos de diez">
                    <UnitTable units={PREFIXES} digits={PREFIXES.map(() => null)} comma={3} y={84} lit={[3]} commaColor="transparent" />
                    {PREFIXES.slice(0, -1).map((_, i) => {
                      const W = 440 / PREFIXES.length;
                      const cx = (k: number) => Math.round((240 - (PREFIXES.length * W) / 2 + k * W + (W - 3) / 2) * 100) / 100;
                      const mid = Math.round(((cx(i) + cx(i + 1)) / 2) * 100) / 100;
                      const top = curvedArrow(cx(i) + 6, 76, mid, 44, cx(i + 1) - 8, 76, { size: 8 });
                      const bot = curvedArrow(cx(i + 1) - 6, 184, mid, 216, cx(i) + 8, 184, { size: 8 });
                      return (
                        <g key={i}>
                          <path d={top.arc} fill="none" stroke={C.secant} strokeWidth={1.6} />
                          <path d={top.head} fill={C.secant} />
                          <text x={mid} y={48} textAnchor="middle" fontSize={13} fill={C.secant}>
                            · 10
                          </text>
                          <path d={bot.arc} fill="none" stroke={C.curve} strokeWidth={1.6} />
                          <path d={bot.head} fill={C.curve} />
                          <text x={mid} y={222} textAnchor="middle" fontSize={13} fill={C.curve}>
                            : 10
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 1 && (
                      <text x={240} y={266} textAnchor="middle" fontSize={15} fill={C.muted}>
                        U = metro, litro o gramo
                      </text>
                    )}
                  </svg>
                  <p className="nb-caption">Hacia la derecha (unidad menor): · 10. Hacia la izquierda (unidad mayor): : 10.</p>
                </div>
              </div>
            </>
          );
        const p = state.p;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción; sin respuestas escritas">La marca de la pista</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La pista mide 1 km. Arrastra P hasta 0,35 km desde la salida.</p>
                <p className="nb-caption">Las marcas pequeñas van de decámetro en decámetro; las grandes, de hectómetro en hectómetro.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <NumberLine
                  label="Reto: pista de 1 km"
                  min={0}
                  max={1000}
                  tick={10}
                  every={10}
                  fmt={(v) => (v === 0 ? "0" : v === 1000 ? "1 km" : `${v / 100}`)}
                >
                  {(line) => (
                    <>
                      <text x={line.x(500)} y={line.y + 50} textAnchor="middle" fontSize={13} fill={C.muted}>
                        hectómetros
                      </text>
                      <text x={line.x(p)} y={line.y - 22} textAnchor="middle" fontSize={15} fontWeight={600} fill={solved ? C.tangent : C.point}>
                        P
                      </text>
                      <LinePoint line={line} at={p} name="P" step={10} onMove={(v) => setState((s) => ({ ...s, p: v, checked: false }))} />
                    </>
                  )}
                </NumberLine>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
