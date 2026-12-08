"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { dec } from "./shared";
import { Dot } from "./geo";

const RU = 26,
  CX = 240,
  CY = 160,
  R_OUT = 5;

type State = { r: number; checked: boolean };
const INITIAL: State = { r: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { r: Math.round(num(s.r, 1, 0.5, 4.5) * 2) / 2, checked: s.checked === true };
};

const fmt = (v: number) => dec(v, Number.isInteger(v) ? 0 : Number.isInteger(v * 10) ? 1 : 2);

/** Reto: radio interior para que la corona de radio exterior 5 mida 16π cm². */
export function checkCorona(r: number) {
  const k = R_OUT * R_OUT - r * r;
  if (k === 16) return { ok: true, message: "Conseguido: r = 3. 25π − 9π = 16π cm², unos 50,27 cm²." };
  return { ok: false, message: `Con r = ${fmt(r)}, la corona mide 25π − ${fmt(r * r)}π = ${fmt(k)}π cm².` };
}

const r2 = (v: number) => Math.round(v * 100) / 100;

/** Sector de ángulo `deg` con vértice en (x, y): si `up`, el arco queda abajo. */
function sectorStrip(x: number, y: number, rr: number, deg: number, up: boolean) {
  const half = (deg * Math.PI) / 360;
  const dx = r2(rr * Math.sin(half)),
    dy = r2(rr * Math.cos(half));
  const s = up ? 1 : -1;
  return `M${x},${y} L${r2(x - dx)},${r2(y + s * dy)} A${rr},${rr} 0 0 ${up ? 0 : 1} ${r2(x + dx)},${r2(y + s * dy)} Z`;
}

export default function N60AreaCirculo() {
  const [state, setState] = useNotebookState("n1e-60", INITIAL, validate);
  const result = state.checked ? checkCorona(state.r) : null;

  const pages: NotebookPage[] = [
    {
      title: "El número π",
      beats: 3,
      tutor: {
        say: ["La circunferencia, estirada, mide algo más de tres diámetros. Ese número es π."],
        doubts: [
          {
            id: "historia",
            label: "¿Quién lo calculó?",
            message: "Los egipcios usaban 3,16 y los babilonios 3,125. Arquímedes lo acotó cerca de 3,141.",
          },
        ],
      },
    },
    {
      title: "Área del círculo",
      beats: 3,
      tutor: {
        say: ["Si se corta el círculo en sectores muy finos y se colocan alternados, sale casi un paralelogramo."],
        doubts: [
          {
            id: "casi",
            label: "¿Por qué casi?",
            message: "Las bases son arcos. Con sectores cada vez más finos, la figura se parece cada vez más a un paralelogramo.",
          },
        ],
      },
    },
    {
      title: "Doble radio",
      beats: 2,
      tutor: {
        say: ["Si el radio se duplica, la longitud se duplica, pero el área se multiplica por cuatro."],
        doubts: [
          {
            id: "pizza",
            label: "¿Un ejemplo?",
            message: "Una pizza de 40 cm de diámetro tiene cuatro veces más superficie que una de 20 cm.",
          },
        ],
      },
    },
    {
      title: "Corona circular",
      beats: 2,
      tutor: {
        say: ["La corona es lo que queda entre dos circunferencias con el mismo centro."],
        doubts: [
          {
            id: "restar",
            label: "¿Puedo restar los radios?",
            message: "No: se restan las áreas. π · (5 − 3)² = 4π no es la corona.",
          },
        ],
      },
    },
    {
      title: "Reto: corona de 16π",
      done: result?.ok === true,
      tutor: {
        say: ["El radio exterior mide 5 cm. Arrastra el borde interior para que la corona mida 16π cm²."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "El círculo grande mide 25π. Al pequeño le corresponde 25π − 16π.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-60"
      title="Medidas en el círculo"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const rr = 45,
            d = 2 * rr,
            x0 = 60,
            yl = 250;
          const L = r2(Math.PI * d);
          return (
            <>
              <PageHeading eyebrow="Explicar · longitud de la circunferencia">El número π</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Una circunferencia de <strong>diámetro</strong> d.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Estirada, mide tres diámetros y un poco más.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="L = \pi \cdot d = 2\pi r \qquad \pi \approx 3{,}14" />
                    <Note tone="green">π es la longitud dividida entre el diámetro, igual en todas las circunferencias.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Circunferencia estirada: algo más de tres diámetros">
                    <circle cx={x0 + rr} cy={110} r={rr} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={2.6} />
                    <line x1={x0} x2={x0 + d} y1={110} y2={110} stroke={C.secant} strokeWidth={2.4} />
                    <text x={x0 + rr} y={102} textAnchor="middle" fontSize={15} fill={C.secant}>
                      d
                    </text>
                    {beat >= 1 && (
                      <>
                        <line x1={x0} x2={x0 + L} y1={yl} y2={yl} stroke={C.curve} strokeWidth={4} />
                        {[0, 1, 2].map((k) => (
                          <g key={k}>
                            <line x1={x0 + k * d} x2={x0 + (k + 1) * d} y1={yl + 14} y2={yl + 14} stroke={C.secant} strokeWidth={3} />
                            <line x1={x0 + (k + 1) * d} x2={x0 + (k + 1) * d} y1={yl + 6} y2={yl + 22} stroke={C.secant} strokeWidth={1.5} />
                            <text x={x0 + k * d + rr} y={yl + 36} textAnchor="middle" fontSize={14} fill={C.secant}>
                              d
                            </text>
                          </g>
                        ))}
                        <text x={x0 + L / 2} y={yl - 12} textAnchor="middle" fontSize={15} fill={C.curve}>
                          L
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          const rr = 70,
            cx = 110,
            cy = 150,
            n = 12,
            deg = 360 / n;
          const s = r2(2 * Math.PI * rr / n);
          const x0 = 225,
            yt = 160;
          const sectors = Array.from({ length: n }, (_, k) => {
            const a0 = (k * deg * Math.PI) / 180,
              a1 = ((k + 1) * deg * Math.PI) / 180;
            return `M${cx},${cy} L${r2(cx + rr * Math.cos(a0))},${r2(cy + rr * Math.sin(a0))} A${rr},${rr} 0 0 1 ${r2(cx + rr * Math.cos(a1))},${r2(cy + rr * Math.sin(a1))} Z`;
          });
          return (
            <>
              <PageHeading eyebrow="Explicar · cortar en sectores">Área del círculo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se corta el círculo en sectores iguales.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Colocados alternados forman casi un paralelogramo: de altura, el radio r; de base, media circunferencia, π · r.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="A = \pi r \cdot r = \pi r^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Círculo cortado en sectores y colocado como un paralelogramo">
                    {sectors.map((d, k) => (
                      <path key={k} d={d} fill={k % 2 ? `${C.secant}44` : `${C.curve}44`} stroke={k % 2 ? C.secant : C.curve} strokeWidth={1.4} />
                    ))}
                    {beat >= 1 && (
                      <>
                        {Array.from({ length: n / 2 }, (_, k) => (
                          <path key={`u${k}`} d={sectorStrip(r2(x0 + (k + 0.5) * s), yt, rr, deg, true)} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={1.4} />
                        ))}
                        {Array.from({ length: n / 2 }, (_, k) => (
                          <path key={`d${k}`} d={sectorStrip(r2(x0 + (k + 1) * s), r2(yt + rr * Math.cos(Math.PI / n)), rr, deg, false)} fill={`${C.secant}44`} stroke={C.secant} strokeWidth={1.4} />
                        ))}
                        <text x={x0 + 3.25 * s} y={yt + rr + 30} textAnchor="middle" fontSize={15} fill={C.ink}>
                          π · r
                        </text>
                        <text x={x0 - 10} y={yt + rr / 2 + 5} textAnchor="end" fontSize={15} fill={C.ink}>
                          r
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const u = 50;
          const sq = (cx: number, cy: number, k: number) =>
            Array.from({ length: k * k }, (_, i) => (
              <rect key={i} x={cx + (i % k) * u} y={cy - (Math.floor(i / k) + 1) * u} width={u} height={u} fill={`${C.secant}33`} stroke={C.secant} strokeWidth={1.4} />
            ));
          return (
            <>
              <PageHeading eyebrow="Explicar · longitud y área">Doble radio</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con el doble de radio, la longitud es el doble: 2π · (2r) = 2 · (2πr).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El área es cuatro veces mayor: en el radio caben 2 × 2 cuadrados de lado r.</p>
                    <Formula tex="\pi (2r)^2 = 4 \pi r^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Círculo de radio r y círculo de radio 2r">
                    <circle cx={90} cy={190} r={u} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2.4} />
                    <circle cx={330} cy={170} r={2 * u} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2.4} />
                    {beat >= 1 && (
                      <>
                        {sq(90, 190, 1)}
                        {sq(330, 170, 2)}
                      </>
                    )}
                    <text x={90} y={270} textAnchor="middle" fontSize={15} fill={C.ink}>
                      radio r
                    </text>
                    <text x={330} y={300} textAnchor="middle" fontSize={15} fill={C.ink}>
                      radio 2r
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 3) {
          const k = 26;
          return (
            <>
              <PageHeading eyebrow="Explicar · restar áreas">Corona circular</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Dos circunferencias <strong>concéntricas</strong>, de radios R = 5 cm y r = 3 cm, limitan una <strong>corona circular</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Su área es la del círculo grande menos la del pequeño.</p>
                    <Formula tex="A = \pi (R^2 - r^2) = 25\pi - 9\pi = 16\pi \approx 50{,}27\ \text{cm}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Corona circular de radios 5 y 3">
                    <path
                      d={`M${CX - 5 * k},${CY} A${5 * k},${5 * k} 0 1 0 ${CX + 5 * k},${CY} A${5 * k},${5 * k} 0 1 0 ${CX - 5 * k},${CY} Z M${CX - 3 * k},${CY} A${3 * k},${3 * k} 0 1 1 ${CX + 3 * k},${CY} A${3 * k},${3 * k} 0 1 1 ${CX - 3 * k},${CY} Z`}
                      fill={beat >= 1 ? `${C.secant}55` : "none"}
                      fillRule="evenodd"
                      stroke={C.curve}
                      strokeWidth={2.4}
                    />
                    <line x1={CX} x2={CX + 5 * k} y1={CY} y2={CY} stroke={C.ink} strokeWidth={1.8} />
                    <line x1={CX} x2={CX} y1={CY} y2={CY - 3 * k} stroke={C.ink} strokeWidth={1.8} />
                    <text x={CX + 2.5 * k} y={CY - 8} textAnchor="middle" fontSize={15} fill={C.ink}>
                      R
                    </text>
                    <text x={CX - 10} y={CY - 1.5 * k} textAnchor="end" fontSize={15} fill={C.ink}>
                      r
                    </text>
                    <Dot x={CX} y={CY} />
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const r = state.r;
        const solved = result?.ok === true;
        const Ro = R_OUT * RU,
          ri = r * RU;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Corona de 16π</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El radio exterior mide 5 cm. Arrastra el borde interior para que la corona mida 16π cm².</p>
                <p className="nb-caption">La regla marca los centímetros desde el centro; el borde se mueve de medio en medio.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: corona circular con radio interior móvil">
                  <path
                    d={`M${CX - Ro},${CY} A${Ro},${Ro} 0 1 0 ${CX + Ro},${CY} A${Ro},${Ro} 0 1 0 ${CX - Ro},${CY} Z M${CX - ri},${CY} A${ri},${ri} 0 1 1 ${CX + ri},${CY} A${ri},${ri} 0 1 1 ${CX - ri},${CY} Z`}
                    fill={`${solved ? C.tangent : C.secant}55`}
                    fillRule="evenodd"
                    stroke={solved ? C.tangent : C.curve}
                    strokeWidth={2.4}
                    pointerEvents="none"
                  />
                  <line x1={CX} x2={CX + Ro} y1={CY} y2={CY} stroke={C.ink} strokeWidth={1.6} pointerEvents="none" />
                  {Array.from({ length: R_OUT + 1 }, (_, i) => (
                    <g key={i} pointerEvents="none">
                      <line x1={CX + i * RU} x2={CX + i * RU} y1={CY - 6} y2={CY + 6} stroke={C.ink} strokeWidth={1.4} />
                      <text x={CX + i * RU} y={CY + 22} textAnchor="middle" fontSize={12} fill={C.muted}>
                        {i}
                      </text>
                    </g>
                  ))}
                  <Dot x={CX} y={CY} />
                  <DraggablePoint
                    x={CX + ri}
                    y={CY}
                    label="r"
                    color={C.point}
                    step={RU / 2}
                    onMove={(mx) => setState((s) => ({ ...s, r: Math.max(0.5, Math.min(4.5, Math.round(((mx - CX) / RU) * 2) / 2)), checked: false }))}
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
