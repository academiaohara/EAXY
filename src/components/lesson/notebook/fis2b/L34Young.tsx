"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { round6 } from "./gravedad";
import { Ray, wavelengthColor } from "./optica";

/** Física 2.º Bachillerato · 7 Óptica · 3. Dispersión, interferencia y polarización. */

/** Reto (Young): λ = 600 nm, pantalla a 2 m; franjas cada 3 mm → d = λ·L / Δy = 0,4 mm = 400 µm. */
export const LAMBDA_NM = 600;
export const SCREEN_M = 2;
export const TARGET_MM = 3;
export const D_MIN = 100;
export const D_MAX = 1000;
export const D_STEP = 100;

type State = { d: number; checked: boolean };
const INITIAL: State = { d: D_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.d === "number" && Number.isInteger(s.d / D_STEP) && s.d >= D_MIN && s.d <= D_MAX;
  return { d: ok ? (s.d as number) : D_MIN, checked: s.checked === true };
};

/** Separación entre franjas brillantes (mm) para rendijas separadas d µm. */
export const fringeSpacing = (dUm: number) => round6((LAMBDA_NM * 1e-9 * SCREEN_M) / (dUm * 1e-6) * 1000);

export function checkYoung(dUm: number) {
  const s = fringeSpacing(dUm);
  if (s === TARGET_MM)
    return { ok: true, message: "Conseguido: d = λ·L / Δy = 600·10⁻⁹ · 2 / 3·10⁻³ = 4·10⁻⁴ m = 0,4 mm." };
  return { ok: false, message: `Con d = ${num(dUm)} µm, Δy ${plainRelation(s)} mm: ${s > TARGET_MM ? "franjas demasiado separadas; separa más las rendijas" : "franjas demasiado juntas; acerca las rendijas"}.` };
}

/** Pantalla del reto: 1 mm = 12 px, centrada en y = 140. */
const PXMM = 12;
const CY = 140;

export default function L34Young() {
  const [state, setState] = useNotebookState("fis2b-34", INITIAL, validate);
  const result = state.checked ? checkYoung(state.d) : null;
  const solved = result?.ok === true;
  const dy = fringeSpacing(state.d);
  const light = wavelengthColor(LAMBDA_NM);

  const pages: NotebookPage[] = [
    {
      title: "Dispersión",
      beats: 2,
      tutor: {
        say: ["El índice de refracción de un vidrio no es el mismo para todos los colores: depende de la longitud de onda."],
        doubts: [{ id: "arcoiris", label: "¿Así se forma el arcoíris?", message: "Sí: cada gota de lluvia refracta, refleja dentro y vuelve a refractar la luz del Sol, separando los colores." }],
      },
    },
    {
      title: "Interferencia y polarización",
      beats: 3,
      tutor: {
        say: ["Dos rendijas iluminadas por la misma luz se comportan como dos focos en fase: sobre la pantalla aparecen franjas."],
        doubts: [{ id: "gafas", label: "¿Cómo funcionan las gafas polarizadas?", message: "La luz reflejada en el agua o el asfalto sale casi polarizada en horizontal; un filtro vertical la bloquea y quita el reflejo." }],
      },
    },
    {
      title: "Franjas de 3 mm",
      done: solved,
      tutor: {
        say: ["Ajusta la separación de las rendijas para que las franjas brillantes estén cada 3 mm."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Δy = λ·L / d: si quieres las franjas más separadas, las rendijas tienen que estar más juntas." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-34" title="Dispersión, interferencia y polarización" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; n depende de λ">Dispersión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En el vidrio, la luz violeta va algo más despacio que la roja: su índice es mayor y se desvía más.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un prisma separa así la luz blanca en sus colores. Es la <strong>dispersión</strong>, que estudió Newton.</p>
                    <Note tone="blue">En el vacío todos los colores viajan a c: la dispersión solo aparece en los medios materiales.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Prisma que separa la luz blanca en colores">
                    <path d="M240,60 L330,240 L150,240 Z" fill={`${C.secant}22`} stroke={C.ink} strokeWidth={2} />
                    <Ray points={[[30, 190], [196, 150]]} color={C.ink} width={3} />
                    <text x={40} y={214} fontSize={12} fill={C.ink}>luz blanca</text>
                    {beat >= 1 &&
                      [700, 620, 580, 530, 470, 420].map((nm, i) => (
                        <Ray key={nm} points={[[196, 150], [282, 154 + i * 3], [450, 150 + i * 22]]} color={wavelengthColor(nm)} width={2.5} />
                      ))}
                    {beat >= 1 && <text x={456} y={154} fontSize={11} fill={wavelengthColor(700)}>rojo</text>}
                    {beat >= 1 && <text x={456} y={264} fontSize={11} fill={wavelengthColor(420)}>violeta</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; Δy = λ·L / d">Interferencia y polarización</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Experimento de Young: dos rendijas separadas d iluminan una pantalla a distancia L. Donde las ondas llegan en fase hay franja brillante.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las franjas brillantes están separadas:</p>
                    <Formula tex="\Delta y = \dfrac{\lambda\,L}{d}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Polarización</strong>: un filtro polarizador solo deja pasar la luz que vibra en una dirección. Solo las ondas transversales se pueden polarizar: la luz lo es.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Doble rendija y franjas en la pantalla">
                    <line x1={140} y1={40} x2={140} y2={140} stroke={C.ink} strokeWidth={4} />
                    <line x1={140} y1={150} x2={140} y2={170} stroke={C.ink} strokeWidth={4} />
                    <line x1={140} y1={180} x2={140} y2={280} stroke={C.ink} strokeWidth={4} />
                    {[0, 1, 2, 3].map((k) => (
                      <line key={k} x1={40 + k * 22} y1={60} x2={40 + k * 22} y2={260} stroke={light} strokeWidth={2} opacity={0.6} />
                    ))}
                    {beat >= 0 &&
                      [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((k) => (
                        <rect key={k} x={400} y={160 + k * 26 - 6} width={16} height={12} fill={light} opacity={1 - Math.abs(k) * 0.15} />
                      ))}
                    <line x1={400} y1={40} x2={400} y2={280} stroke={C.ink} />
                    {beat >= 1 && (
                      <g>
                        <line x1={430} y1={160} x2={430} y2={186} stroke={C.curve} strokeWidth={2} />
                        <text x={438} y={178} fontSize={12} fill={C.curve}>Δy</text>
                        <line x1={140} y1={300} x2={400} y2={300} stroke={C.muted} />
                        <text x={270} y={294} textAnchor="middle" fontSize={12} fill={C.muted}>L</text>
                        <text x={120} y={164} textAnchor="end" fontSize={12} fill={C.muted}>d</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Franjas de 3 mm</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un láser de 600 nm ilumina dos rendijas y la pantalla está a 2 m. Ajusta la separación de las rendijas para que las franjas brillantes queden cada 3 mm, en las marcas de la regla.</p>
                <p className="nb-caption">Arrastra el punto de la escala de separación.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: separación de las rendijas para franjas de 3 mm">
                  <rect x={60} y={CY - 110} width={150} height={220} fill="#1d1d24" />
                  {Array.from({ length: 221 }, (_, i) => {
                    const ymm = (i - 110) / PXMM;
                    const I = Math.cos((Math.PI * ymm) / dy) ** 2;
                    return <rect key={i} x={60} y={CY - 110 + i} width={150} height={1.2} fill={light} opacity={I} />;
                  })}
                  {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
                    <g key={k}>
                      <line x1={214} y1={CY + k * TARGET_MM * PXMM} x2={232} y2={CY + k * TARGET_MM * PXMM} stroke={solved ? C.tangent : C.ink} strokeWidth={1.5} />
                      <text x={238} y={CY + k * TARGET_MM * PXMM + 4} fontSize={10} fill={C.muted}>{`${k * TARGET_MM} mm`}</text>
                    </g>
                  ))}
                  <text x={135} y={CY + 130} textAnchor="middle" fontSize={11} fill={C.muted}>pantalla</text>
                  <text x={460} y={40} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>{`Δy ${plainRelation(dy)} mm`}</text>
                  <Scale x0={180} y={296} width={180} min={D_MIN} max={D_MAX} step={D_STEP} value={state.d} label="separación d" unit="µm" color={C.point} onChange={(n) => setState((s) => (s.d === n ? s : { d: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
