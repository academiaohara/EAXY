"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Wave } from "../fq2/luz";
import { plainRelation } from "../format";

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
        doubts: [{ id: "espacio", label: "¿Por qué vemos las estrellas pero no las oímos?", message: "La luz se propaga por el vacío y el sonido no: en el espacio no hay medio que vibre." }],
      },
    },
    {
      title: "El espectro electromagnético",
      beats: 2,
      tutor: {
        say: ["Todas las ondas electromagnéticas van a c = 3 · 10⁸ m/s en el vacío. Las distingue su frecuencia."],
        doubts: [{ id: "ionizante", label: "¿Cuáles son peligrosas?", message: "Las de más frecuencia, ultravioleta, rayos X y gamma, son ionizantes: pueden dañar el ADN." }],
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
    <Notebook lessonId="fq4-52" title="Ondas mecánicas y electromagnéticas" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · con medio o sin medio">Mecánicas y electromagnéticas</PageHeading>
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
                    <rect x={170} y={60} width={140} height={200} fill="#1f2a3a18" stroke={C.muted} strokeDasharray="5 5" />
                    <text x={240} y={50} textAnchor="middle" fontSize={12} fill={C.muted}>
                      vacío
                    </text>
                    {[0, 1, 2].map((i) => (
                      <path key={i} d={`M${100 + i * 20},90 q10,20 0,40`} fill="none" stroke={C.secant} strokeWidth={2} />
                    ))}
                    {beat >= 1 && <Wave x0={60} x1={420} y={200} lambda={40} amp={14} color={C.derivative} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · c = λ f">El espectro electromagnético</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="c = \lambda \cdot f = 3 \cdot 10^8\ \text{m/s}" />
                    <p>Más frecuencia, menos longitud de onda y más energía.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La luz visible es una franja estrecha: de unos 750 nm (rojo) a 380 nm (violeta).</p>
                    <Note tone="blue">Radio y wifi, microondas, infrarrojo de los mandos, rayos X de las radiografías.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Bandas del espectro electromagnético">
                    {BANDS.map((b, i) => (
                      <g key={b}>
                        <rect x={30 + i * 60} y={170} width={60} height={30} fill={i === 3 ? "#f5c54288" : `${C.curve}${(20 + i * 12).toString(16)}`} stroke={C.ink} />
                        <text x={60 + i * 60} y={i % 2 ? 222 : 160} textAnchor="middle" fontSize={11} fill={C.ink}>
                          {b}
                        </text>
                      </g>
                    ))}
                    <Wave x0={30} x1={450} y={100} lambda={beat >= 1 ? 20 : 120} amp={20} color={C.derivative} />
                    <text x={240} y={270} textAnchor="middle" fontSize={12} fill={C.muted}>
                      → más frecuencia, menos λ
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Sintoniza la emisora</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una emisora de FM emite a 100 MHz (10⁸ Hz). ¿Qué longitud de onda tiene su señal? (c = 3 · 10⁸ m/s)</p>
                <p className="nb-caption">Arrastra el punto de la escala de λ; la onda se estira o se encoge sobre la regla.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: longitud de onda de una emisora">
                  <path d="M50,230 l14,-130 l14,130 M54,190 h20 M58,150 h12" fill="none" stroke={C.ink} strokeWidth={2} />
                  <Wave x0={80} x1={80 + 5 * PX} y={140} lambda={state.lambda * PX} amp={34} color={solved ? C.tangent : C.curve} />
                  <line x1={80} x2={80 + 5 * PX} y1={230} y2={230} stroke={C.ink} />
                  {[0, 1, 2, 3, 4, 5].map((m) => (
                    <g key={m}>
                      <line x1={80 + m * PX} x2={80 + m * PX} y1={224} y2={236} stroke={C.ink} />
                      <text x={80 + m * PX} y={252} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {`${m} m`}
                      </text>
                    </g>
                  ))}
                  <Scale x0={110} y={292} width={240} min={0.5} max={5} step={0.5} value={state.lambda} label="λ" unit="m" color={C.point} onChange={(lambda) => setState((s) => (s.lambda === lambda ? s : { lambda, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
