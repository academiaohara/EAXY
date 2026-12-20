"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Round, Solid } from "../naturales-1eso/solidos";

import { hsub } from "../svg-sub";
const VASO_CONICO_SRC = "/lesson/notebook/volumen-2eso/vaso-conico.png";

function VasoConicoFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <polygon points={`${x - 22},${y - 26} ${x + 22},${y - 26} ${x},${y + 30}`} fill="#fef3c7" stroke={C.ink} strokeWidth={1.7} />
      <ellipse cx={x} cy={y - 26} rx={22} ry={6} fill="#fde68a" stroke={C.ink} strokeWidth={1.6} />
    </g>
  );
}

type State = { h: number; coneVol: number; checked: boolean };
const INITIAL: State = { h: 4, coneVol: 300, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    h: Math.round(num(s.h, INITIAL.h, 1, 12)),
    coneVol: Math.round(num(s.coneVol, INITIAL.coneVol, 0, 600) / 50) * 50,
    checked: s.checked === true,
  };
};

/**
 * Reto:
 * 1) Pirámide cuadrangular de lado 6 cm (A_base = 36 cm²) y altura h tal que V = 96 cm³ (h = 8 cm).
 * 2) Nivel de líquido que ocupa un cono con la misma base y altura que un cilindro de 600 cm³ (200 cm³).
 */
export function checkPyramidAndCone(h: number, coneVol: number) {
  const pyrVol = 12 * h; // (1/3) * 36 * h
  if (pyrVol !== 96) {
    return {
      ok: false,
      message: `La pirámide tiene altura ${h} cm, así que V = 1/3 · 36 · ${h} = ${pyrVol} cm³ (debe valer 96 cm³).`,
    };
  }
  if (coneVol !== 200) {
    return {
      ok: false,
      message: `La pirámide ya mide 96 cm³, pero has llenado ${coneVol} cm³ en el cilindro de 600 cm³. Un cono de igual base y altura ocupa la tercera parte.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: con h = 8 cm la pirámide vale 1/3 · 36 · 8 = 96 cm³, y el cono ocupa 600 : 3 = 200 cm³.",
  };
}

const PYR_BASE_Y = 264;
const PYR_SCALE = 15; // 1 cm = 15 px
const CYL_TOP = 84;
const CYL_BOT = 264;

export default function E57VolumenPiramidesConos() {
  const [state, setState] = useNotebookState("n2e-57", INITIAL, validate);
  const result = state.checked ? checkPyramidAndCone(state.h, state.coneVol) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Un tercio del prisma y del cilindro",
      beats: 3,
      tutor: {
        say: ["Hacen falta tres pirámides iguales para llenar un prisma con la misma base y altura, y tres conos para un cilindro."],
        doubts: [
          {
            id: "tercio",
            label: "¿Siempre se divide entre 3?",
            message: "Sí, tanto para cualquier pirámide como para cualquier cono: V = (1/3) · A_base · h.",
          },
        ],
      },
    },
    {
      title: "Pirámide de base triangular",
      beats: 3,
      tutor: {
        say: ["Si falta un cateto en la base, aplica primero Pitágoras y después V = 1/3 · A_base · h."],
        doubts: [
          {
            id: "pitagoras",
            label: "¿Por qué restar en Pitágoras?",
            message: "Porque nos dan la hipotenusa (10 cm) y un cateto (6 cm): c = √(10² − 6²) = 8 cm.",
          },
        ],
      },
    },
    {
      title: "El cono: todo en la misma unidad",
      beats: 3,
      tutor: {
        say: ["Con un cono pasa igual: pasa radio y altura a la misma unidad y aplica (1/3) · π · r² · h."],
        doubts: [
          {
            id: "keops",
            label: "¿Y una pirámide gigante como Keops?",
            message: "Base cuadrada de 230 m y altura 146 m: V = 1/3 · 230² · 146 ≈ 2 574 467 m³ ≈ 2,57 hm³.",
          },
        ],
      },
    },
    {
      title: "Reto: pirámide y cono",
      done: solved,
      tutor: {
        say: ["Ajusta la altura de la pirámide (base 6 × 6 cm) para que mida 96 cm³ y llena el cilindro con lo que cabe en el cono."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "La pirámide mide 1/3 · 36 · h = 12 · h cm³: busca la h que da 96. Un cono ocupa la tercera parte del cilindro de su misma base y altura.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-57"
      title="Volumen de la pirámide y del cono"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; relación de 1 a 3">Un tercio del prisma y del cilindro</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si llenas de agua una pirámide y la viertes en un prisma con la <strong>misma base y altura</strong>, solo llenas un tercio.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="V_{\text{pirámide}} = \dfrac{1}{3} A_{\text{base}} \cdot h" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Lo mismo ocurre entre un cono y un cilindro de igual base y altura:</p>
                    <Formula tex="V_{\text{cono}} = \dfrac{1}{3}\pi r^2 \cdot h" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pirámide ocupando un tercio del prisma y cono ocupando un tercio del cilindro">
                    <Solid kind="piramide" n={4} cx={98} cy={240} r={54} h={144} color={C.secant} />
                    <text x={156} y={176} fontSize={20} fill={C.ink}>
                      →
                    </text>
                    <Solid kind="prisma" n={4} cx={216} cy={240} r={54} h={144} color={C.curve} />
                    {beat >= 1 && (
                      <g>
                        {/* El agua de la pirámide llena un tercio de la altura del prisma: 144 / 3 = 48 */}
                        <Solid kind="prisma" n={4} cx={216} cy={240} r={54} h={48} color={C.secant} />
                        <text x={156} y={282} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.secant}>
                          3 pirámides = 1 prisma
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <Round kind="cono" cx={332} cy={240} r={42} h={144} color={C.tangent} />
                        <Round kind="cilindro" cx={422} cy={240} r={42} h={144} color={C.curve} />
                        <Round kind="cilindro" cx={422} cy={240} r={42} h={48} color={C.tangent} />
                        <text x={378} y={282} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                          3 conos = 1 cilindro
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar; ejemplo resuelto">Pirámide de base triangular</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Altura: <strong>20 cm</strong>. Base: triángulo rectángulo de hipotenusa 10 cm y un cateto de 6 cm.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>Falta el otro cateto (Pitágoras) para tener el área de la base:</p>
                    <Formula tex="c = \sqrt{10^2 - 6^2} = 8\,\text{cm} \;\Rightarrow\; A_{\text{base}} = \dfrac{6 \cdot 8}{2} = 24\,\text{cm}^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="V = \dfrac{1}{3} \cdot 24 \cdot 20 = 160\,\text{cm}^3" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pirámide de base triángulo rectángulo y su base vista desde arriba">
                    {/* Pirámide: base A (ángulo recto), B delante y C detrás; vértice P */}
                    <g pointerEvents="none">
                      {beat >= 1 && <polygon points="60,252 200,252 97,215" fill={`${C.secant}44`} />}
                      <g stroke={C.curve} strokeWidth={1.2} strokeDasharray="5 4" strokeOpacity={0.6}>
                        <line x1={60} y1={252} x2={97} y2={215} />
                        <line x1={200} y1={252} x2={97} y2={215} />
                        <line x1={119} y1={70} x2={97} y2={215} />
                      </g>
                      <polygon points="60,252 200,252 119,70" fill={`${C.curve}1c`} stroke={C.curve} strokeWidth={2.2} strokeLinejoin="round" />
                      <line x1={119} y1={70} x2={119} y2={240} stroke={C.point} strokeWidth={1.6} strokeDasharray="4 3" />
                      <g stroke={C.ink} strokeWidth={1.4}>
                        <line x1={240} y1={70} x2={240} y2={240} />
                        <line x1={234} y1={70} x2={246} y2={70} />
                        <line x1={234} y1={240} x2={246} y2={240} />
                      </g>
                      <text x={250} y={124} fontSize={14} fill={C.ink}>
                        h = 20 cm
                      </text>
                    </g>
                    {/* La base, vista desde arriba */}
                    <g pointerEvents="none">
                      <polygon points="330,224 446,224 330,136" fill={`${C.secant}24`} stroke={C.secant} strokeWidth={2} />
                      <rect x={330} y={212} width={12} height={12} fill="none" stroke={C.secant} strokeWidth={1.4} />
                      <text x={322} y={184} textAnchor="end" fontSize={14} fill={C.ink}>
                        6 cm
                      </text>
                      <text x={402} y={170} fontSize={14} fill={C.ink}>
                        10 cm
                      </text>
                      <text x={388} y={244} textAnchor="middle" fontSize={14} fontWeight={600} fill={beat >= 1 ? C.tangent : C.muted}>
                        {beat >= 1 ? "c = 8 cm" : "c = ?"}
                      </text>
                      {beat >= 1 && (
                        <text x={388} y={268} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.secant}>
                          {hsub("24 cm²")}
                        </text>
                      )}
                    </g>
                    {beat >= 2 && (
                      <text x={130} y={290} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                        {hsub("V = 160 cm³")}
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar; misma unidad">El cono: todo en la misma unidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Un vaso cónico de 4 dm de altura y 20 cm de radio:</p>
                  <Reveal at={1} beat={beat}>
                    <p>Pasa el radio a dm y calcula la base:</p>
                    <Formula tex="r = 20\,\text{cm} = 2\,\text{dm} \;\Rightarrow\; A_{\text{base}} = 3{,}14 \cdot 2^2 = 12{,}56\,\text{dm}^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="V = \dfrac{1}{3} \cdot 12{,}56 \cdot 4 \approx 16{,}75\,\text{dm}^3 = 16{,}75\,\text{l}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Vaso cónico y esquema geométrico del cono">
                    <Sketch
                      src={VASO_CONICO_SRC}
                      x={110}
                      y={156}
                      w={84}
                      h={112}
                      fallback={
                        <g transform="translate(110 156) scale(1.6) translate(-110 -156)">
                          <VasoConicoFallback x={110} y={156} />
                        </g>
                      }
                    />
                    <g pointerEvents="none">
                      {beat >= 1 && <ellipse cx={300} cy={230} rx={76} ry={28.9} fill={`${C.secant}44`} />}
                      <Round kind="cono" cx={300} cy={230} r={76} h={150} color={C.curve} />
                      <line x1={300} y1={230} x2={376} y2={230} stroke={C.secant} strokeWidth={2} />
                      <line x1={300} y1={80} x2={300} y2={230} stroke={C.curve} strokeWidth={1.6} strokeDasharray="4 3" />
                      <text x={338} y={280} textAnchor="middle" fontSize={13} fontWeight={beat >= 1 ? 600 : 400} fill={C.secant}>
                        {beat >= 1 ? "r = 2 dm" : "r = 20 cm"}
                      </text>
                      <g stroke={C.ink} strokeWidth={1.4}>
                        <line x1={400} y1={80} x2={400} y2={230} />
                        <line x1={394} y1={80} x2={406} y2={80} />
                        <line x1={394} y1={230} x2={406} y2={230} />
                      </g>
                      <text x={410} y={160} fontSize={13} fill={C.curve}>
                        h = 4 dm
                      </text>
                      {beat >= 2 && (
                        <text x={300} y={308} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                          {hsub("V ≈ 16,75 dm³ = 16,75 l")}
                        </text>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const apexY = PYR_BASE_Y - state.h * PYR_SCALE;
        const fillH = (state.coneVol / 600) * (CYL_BOT - CYL_TOP);
        const levelY = CYL_BOT - fillH;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Pirámide y cono</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  1. La pirámide tiene base cuadrada de <strong>6 cm</strong> de lado (A<sub>base</sub> = 36 cm²). Arrastra su vértice para que su volumen sea{" "}
                  <strong>96 cm³</strong>.
                </p>
                <p>
                  2. Dentro del cilindro de <strong>600 cm³</strong> está, a trazos, un cono de su misma base y altura. Sube el nivel del agua hasta el volumen que cabe en ese cono.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: altura de pirámide y nivel del cono en el cilindro">
                  {/* Izquierda: pirámide cuadrangular */}
                  <g pointerEvents="none">
                    <text x={125} y={32} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                      Pirámide (base 6 × 6 cm)
                    </text>
                    <line x1={38} y1={PYR_BASE_Y} x2={38} y2={PYR_BASE_Y - 12 * PYR_SCALE} stroke="#cbd5e1" strokeWidth={1.5} />
                    {[0, 4, 8, 12].map((cm) => (
                      <g key={`p${cm}`}>
                        <line x1={33} y1={PYR_BASE_Y - cm * PYR_SCALE} x2={43} y2={PYR_BASE_Y - cm * PYR_SCALE} stroke={C.muted} strokeWidth={1.2} />
                        <text x={29} y={PYR_BASE_Y - cm * PYR_SCALE + 4} textAnchor="end" fontSize={11} fill={C.muted}>
                          {cm}
                        </text>
                      </g>
                    ))}
                    <Solid kind="piramide" n={4} cx={125} cy={PYR_BASE_Y} r={54} h={state.h * PYR_SCALE} color={solved ? C.tangent : C.curve} />
                    <line x1={125} y1={PYR_BASE_Y} x2={125} y2={apexY} stroke={C.point} strokeWidth={1.8} strokeDasharray="4 3" />
                    <text x={125} y={298} textAnchor="middle" fontSize={13} fill={C.point}>
                      h = {state.h} cm
                    </text>
                  </g>
                  <DraggablePoint
                    x={125}
                    y={apexY}
                    label="Altura de la pirámide"
                    color={C.point}
                    step={PYR_SCALE}
                    onMove={(_, my) => {
                      const nextH = Math.max(1, Math.min(12, Math.round((PYR_BASE_Y - my) / PYR_SCALE)));
                      setState((s) => ({ ...s, h: nextH, checked: false }));
                    }}
                  />

                  {/* Derecha: cilindro de 600 cm³ */}
                  <g pointerEvents="none">
                    <text x={355} y={32} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.secant}>
                      {hsub("Cilindro de 600 cm³")}
                    </text>
                    <rect
                      x={310}
                      y={levelY}
                      width={90}
                      height={fillH}
                      fill={solved ? `${C.tangent}40` : `${C.secant}33`}
                    />
                    <path d={`M310,${CYL_TOP} V${CYL_BOT} H400 V${CYL_TOP}`} fill="none" stroke={C.ink} strokeWidth={2} />
                    <path
                      d={`M310,${CYL_BOT} L355,${CYL_TOP} L400,${CYL_BOT}`}
                      fill="none"
                      stroke={C.point}
                      strokeWidth={1.5}
                      strokeDasharray="5 4"
                    />
                    <ellipse cx={355} cy={CYL_TOP} rx={45} ry={10} fill="none" stroke={C.ink} strokeWidth={1.6} />
                    {[0, 100, 200, 300, 400, 500, 600].map((v) => {
                      const yy = CYL_BOT - (v / 600) * (CYL_BOT - CYL_TOP);
                      return (
                        <g key={`c${v}`}>
                          <line x1={310} x2={320} y1={yy} y2={yy} stroke={C.ink} strokeWidth={1.2} />
                          {(v === 0 || v === 600) && (
                            <text x={304} y={yy + 4} textAnchor="end" fontSize={11} fill={C.muted}>
                              {v}
                            </text>
                          )}
                        </g>
                      );
                    })}
                    <line x1={310} y1={levelY} x2={416} y2={levelY} stroke={C.secant} strokeWidth={2} />
                  </g>
                  <DraggablePoint
                    x={416}
                    y={levelY}
                    label="Volumen del cono en el cilindro"
                    color={C.secant}
                    step={(50 / 600) * (CYL_BOT - CYL_TOP)}
                    onMove={(_, my) => {
                      const raw = ((CYL_BOT - my) / (CYL_BOT - CYL_TOP)) * 600;
                      const nextV = Math.max(0, Math.min(600, Math.round(raw / 50) * 50));
                      setState((s) => ({ ...s, coneVol: nextV, checked: false }));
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
