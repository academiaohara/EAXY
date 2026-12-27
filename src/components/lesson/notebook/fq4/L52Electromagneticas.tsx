"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";

import { Wave } from "../fq2/luz";
import { plainRelation } from "../format";
import { TierraSketch } from "./tema12-sketches";

/** Física y Química 4.º ESO · 12 Ondas · 2. Ondas mecánicas y electromagnéticas. */

/** Reto: una emisora de FM emite a 100 MHz. ¿Qué longitud de onda tiene? λ = c / f = 3 · 10⁸ / 10⁸ = 3 m. */
export const LIGHT = 3e8;
export const FREQ = 1e8;

type State = { lambda: number; checked: boolean };
const INITIAL: State = { lambda: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.lambda === "number" && Number.isInteger(s.lambda * 2) && s.lambda >= 0.5 && s.lambda <= 5;
  return { lambda: ok ? (s.lambda as number) : 1, checked: s.checked === true };
};

/** Frecuencia (MHz) de una onda electromagnética de longitud λ (m), redondeada a milésimas. */
export const freqMHz = (lambda: number) => Math.round((LIGHT / lambda / 1e6) * 1000) / 1000;

export function checkRadio(lambda: number) {
  if (lambda * FREQ === LIGHT) return { ok: true, message: "Conseguido: λ = c / f = 3 · 10⁸ / 10⁸ = 3 m." };
  const f = freqMHz(lambda);
  return { ok: false, message: `Con λ = ${num(lambda)} m, f = 3 · 10⁸ / ${num(lambda)} ${plainRelation(f)} MHz. La emisora emite a 100 MHz.` };
}

const BANDS = ["radio", "microondas", "infrarrojo", "visible", "ultravioleta", "rayos X", "gamma"];

/** Escena del reto: 1 m = 70 px. */
const PX = 70;

export default function L52Electromagneticas() {
  const [state, setState] = useNotebookState("fq4-52", INITIAL, validate);
  const result = state.checked ? checkRadio(state.lambda) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Mecánicas y electromagnéticas",
      beats: 2,
      tutor: {
        say: ["Las ondas mecánicas necesitan un medio material; las electromagnéticas viajan también por el vacío."],
        doubts: [
          {
            id: "espacio",
            label: "¿Por qué vemos las estrellas pero no las oímos?",
            message: "La luz se propaga por el vacío y el sonido no: en el espacio no hay medio que vibre.",
          },
        ],
      },
    },
    {
      title: "El espectro electromagnético",
      beats: 2,
      tutor: {
        say: ["Todas las ondas electromagnéticas van a c = 3 · 10⁸ m/s en el vacío. Las distingue su frecuencia."],
        doubts: [
          {
            id: "ionizante",
            label: "¿Cuáles son peligrosas?",
            message: "Las de más frecuencia, ultravioleta, rayos X y gamma, son ionizantes: pueden dañar el ADN.",
          },
        ],
      },
    },
    {
      title: "Sintoniza la emisora",
      done: solved,
      tutor: {
        say: ["Una emisora de FM emite a 100 MHz. Ajusta la longitud de onda de su señal."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "c = λ · f, con c = 3 · 10⁸ m/s y f = 10⁸ Hz." }],
      },
    },
  ];

  return (
    <Notebook
      lessonId="fq4-52"
      title="Ondas mecánicas y electromagnéticas"
      level="Física y Química; 4.º ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; con medio o sin medio">Mecánicas y electromagnéticas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Mecánicas: sonido, olas, ondas sísmicas. Van más rápidas en sólidos que en líquidos, y en líquidos que en gases.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Electromagnéticas: un campo eléctrico y uno magnético que oscilan juntos. La luz del Sol tarda unos 8 minutos en llegar.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sonido que no cruza el vacío y luz que sí">
                    <g pointerEvents="none">
                      <rect x={20} y={14} width={440} height={288} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <rect
                        x={166}
                        y={56}
                        width={148}
                        height={206}
                        rx={10}
                        fill="#1f2a3a18"
                        stroke={C.muted}
                        strokeDasharray="5 5"
                        strokeWidth={1.4}
                      />
                      <rect x={206} y={32} width={68} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" strokeWidth={1} />
                      <text x={240} y={47} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
                        vacío
                      </text>
                      {[0, 1, 2].map((i) => (
                        <path key={i} d={`M${96 + i * 20},90 q10,20 0,40`} fill="none" stroke={C.secant} strokeWidth={2.2} strokeLinecap="round" />
                      ))}
                      <text x={112} y={148} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={C.secant}>
                        sonido (se detiene)
                      </text>
                      <TierraSketch x={410} y={200} w={52} />
                      {beat >= 1 && (
                        <>
                          <Wave x0={56} x1={374} y={200} lambda={38} amp={14} color={C.derivative} />
                          <rect
                            x={162}
                            y={228}
                            width={156}
                            height={22}
                            rx={11}
                            fill="#fffef7"
                            stroke={C.derivative}
                            strokeOpacity={0.5}
                            strokeWidth={1}
                          />
                          <text x={240} y={243} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={C.derivative}>
                            luz (cruza el vacío)
                          </text>
                        </>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; c = λ f">El espectro electromagnético</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="c = \lambda \cdot f = 3 \cdot 10^8\ \text{m/s}" />
                    <p>Más frecuencia, menos longitud de onda y más energía por fotón.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La luz visible es una franja estrecha: de unos 750 nm (rojo) a 380 nm (violeta).</p>
                    <Note tone="blue">Radio y wifi, microondas, infrarrojo de los mandos, rayos X de las radiografías.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Bandas del espectro electromagnético">
                    <g pointerEvents="none">
                      <rect x={16} y={16} width={448} height={286} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <rect x={26} y={34} width={428} height={248} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                      <Wave x0={34} x1={446} y={96} lambda={beat >= 1 ? 20 : 120} amp={20} color={C.derivative} />
                      {BANDS.map((b, i) => (
                        <g key={b}>
                          <rect
                            x={30 + i * 60}
                            y={166}
                            width={60}
                            height={32}
                            fill={i === 3 ? "#f5c54288" : `${C.curve}${(20 + i * 12).toString(16)}`}
                            stroke={C.ink}
                            strokeWidth={1.3}
                          />
                          {i === 3 &&
                            ["#d34844", "#ee8b3e", "#f7d146", "#63b76d", "#54afc8", "#5072bd", "#8d5fa8"].map((fill, j) => (
                              <rect key={fill} x={211 + j * 8.3} y="167" width="8.4" height="30" fill={fill} />
                            ))}
                          <text
                            x={60 + i * 60}
                            y={i % 2 ? 218 : 156}
                            textAnchor="middle"
                            fontSize={10.5}
                            fontWeight={i === 3 ? 700 : 500}
                            fill={C.ink}
                          >
                            {b}
                          </text>
                        </g>
                      ))}
                      <rect x={118} y={244} width={244} height={24} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1} />
                      <text x={240} y={260} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                        → más frecuencia, menos λ, más energía
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Sintoniza la emisora</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una emisora de FM emite a 100 MHz (10⁸ Hz). ¿Qué longitud de onda tiene su señal? (c = 3 · 10⁸ m/s)</p>
                <p className="nb-caption">
                  Arrastra la segunda cresta de la onda. La distancia entre las dos primeras crestas determina la frecuencia que indica el receptor.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: longitud de onda de una emisora">
                  <g pointerEvents="none">
                    <rect x={20} y={8} width={440} height={302} rx={15} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} />
                    <rect x={126} y={18} width={228} height={24} rx={12} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.1} />
                    <text x={240} y={34} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={solved ? C.tangent : C.ink}>
                      {`Objetivo · 100 MHz     /     λ = ${num(state.lambda)} m`}
                    </text>

                    <path
                      d="M50,226 l14,-126 l14,126 M54,186 h20 M58,146 h12"
                      fill="none"
                      stroke={C.ink}
                      strokeWidth={2.2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx={64} cy={98} r={4} fill={C.derivative} />
                    <path d="M55 90Q46 98 55 106M73 90Q82 98 73 106M49 85Q35 98 49 111" stroke={C.derivative} strokeWidth="2" fill="none" />
                    <path d="M80 140H430" stroke="#a2b3bb" strokeDasharray="4 4" />
                    <path
                      d={Array.from(
                        { length: 351 },
                        (_, i) => `${i ? "L" : "M"}${80 + i} ${(140 - 34 * Math.cos((2 * Math.PI * i) / (state.lambda * PX))).toFixed(2)}`,
                      ).join(" ")}
                      fill="none"
                      stroke={solved ? C.tangent : C.curve}
                      strokeWidth="3"
                    />
                    <path d={`M80 226V76H${80 + state.lambda * PX}V226`} stroke={C.point} fill="none" strokeDasharray="4 4" />
                    <text x={80 + (state.lambda * PX) / 2} y="67" textAnchor="middle" fill={C.point} fontSize="16">
                      λ
                    </text>
                    <circle cx="80" cy="106" r="4" fill={C.ink} />
                    <line x1={80} x2={80 + 5 * PX} y1={226} y2={226} stroke={C.ink} strokeWidth={1.6} />
                    {[0, 1, 2, 3, 4, 5].map((m) => (
                      <g key={m}>
                        <line x1={80 + m * PX} x2={80 + m * PX} y1={220} y2={232} stroke={C.ink} strokeWidth={1.4} />
                        <text x={80 + m * PX} y={248} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                          {`${m} m`}
                        </text>
                      </g>
                    ))}
                  </g>
                  <DraggablePoint
                    x={80 + state.lambda * PX}
                    y={106}
                    label={`Segunda cresta a ${num(state.lambda)} m`}
                    color={C.point}
                    step={PX / 2}
                    onMove={(x) => {
                      const lambda = Math.min(5, Math.max(0.5, Math.round(((x - 80) * 2) / PX) / 2));
                      if (lambda !== state.lambda) setState({ lambda, checked: false });
                    }}
                  />
                  <rect x="114" y="263" width="252" height="36" rx="9" fill="#213d54" />
                  <text x="240" y="286" textAnchor="middle" fill="#afffe4" fontSize="16">
                    FM · f {plainRelation(freqMHz(state.lambda))} MHz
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
