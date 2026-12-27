"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { SYMBOLS_Z, sup } from "./nuclear";

/** Física 2.º Bachillerato · 10 Física nuclear y de partículas · 4. Fisión y fusión. */

/** Reto: ²³⁵U + n → ¹⁴¹Ba + ᴬ_ZX + 3 n. Conservación: A = 92 y Z = 36 (kriptón).
 *  Energía con masas atómicas: Δm ≈ 0,186 u → ≈ 173 MeV. */
export const LEFT = { a: 236, z: 92 };
export const BA = { a: 141, z: 56 };
export const NEUTRONS = 3;
export const A_MIN = 80;
export const A_MAX = 100;
export const Z_MIN = 30;
export const Z_MAX = 42;

type State = { a: number; z: number; checked: boolean };
const INITIAL: State = { a: A_MIN, z: Z_MIN, checked: false };
const intIn = (x: unknown, min: number, max: number) => typeof x === "number" && Number.isInteger(x) && x >= min && x <= max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: intIn(s.a, A_MIN, A_MAX) ? (s.a as number) : A_MIN, z: intIn(s.z, Z_MIN, Z_MAX) ? (s.z as number) : Z_MIN, checked: s.checked === true };
};

export const rightA = (a: number) => BA.a + a + NEUTRONS;
export const rightZ = (z: number) => BA.z + z;

export function checkFission(a: number, z: number) {
  const ra = rightA(a);
  const rz = rightZ(z);
  if (ra === LEFT.a && rz === LEFT.z)
    return { ok: true, message: "Conseguido: el fragmento es el ⁹²Kr (A = 92; Z = 36). Los productos pesan 0,186 u menos que el uranio y el neutrón: se liberan unos 173 MeV por fisión." };
  const parts: string[] = [];
  if (ra !== LEFT.a) parts.push(`A suma ${ra} a la derecha y ${LEFT.a} a la izquierda`);
  if (rz !== LEFT.z) parts.push(`Z suma ${rz} a la derecha y ${LEFT.z} a la izquierda`);
  return { ok: false, message: `No se conserva: ${parts.join("; ")}.` };
}

/** Carril de conservación: barra de la izquierda frente a barra de la derecha. */
function Lane({ y, label, left, right, max, color }: { y: number; label: string; left: number; right: number; max: number; color: string }) {
  const w = (v: number) => (v / max) * 300;
  const ok = left === right;
  return (
    <g>
      <text x={60} y={y - 8} fontSize={12} fill={C.ink}>{label}</text>
      <rect x={110} y={y - 20} width={w(left)} height={12} fill={`${C.muted}88`} />
      <rect x={110} y={y - 4} width={w(right)} height={12} fill={ok ? `${C.tangent}aa` : `${color}88`} />
      <line x1={110 + w(left)} y1={y - 26} x2={110 + w(left)} y2={y + 14} stroke={C.ink} strokeDasharray="3 3" />
      <text x={110 + w(Math.max(left, right)) + 8} y={y + 4} fontSize={11} fill={ok ? C.tangent : color}>{`${left} | ${right}`}</text>
    </g>
  );
}

export default function L50FisionFusion() {
  const [state, setState] = useNotebookState("fis2b-50", INITIAL, validate);
  const result = state.checked ? checkFission(state.a, state.z) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;
  const sym = SYMBOLS_Z[state.z] ?? "X";

  const pages: NotebookPage[] = [
    {
      title: "Fisión",
      beats: 3,
      tutor: {
        say: ["Un neutrón lento entra en un núcleo de uranio-235, que se deforma y se rompe en dos fragmentos medianos."],
        doubts: [{ id: "cadena", label: "¿Por qué no explota un reactor?", message: "Las barras de control absorben neutrones para que, de media, cada fisión provoque solo una más. En una bomba, cada fisión provoca varias." }],
      },
    },
    {
      title: "Fusión",
      beats: 3,
      tutor: {
        say: ["Al unir núcleos ligeros también se libera energía: así brillan las estrellas."],
        doubts: [{ id: "temperatura", label: "¿Por qué hacen falta millones de grados?", message: "Los núcleos tienen carga positiva y se repelen. Solo a temperaturas enormes van tan deprisa que se acercan lo bastante para que actúe la fuerza fuerte." }],
      },
    },
    {
      title: "Completa la fisión",
      done: solved,
      tutor: {
        say: ["Ajusta el número másico y el número atómico del fragmento que falta para que la reacción conserve A y Z."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "A la izquierda: A = 235 + 1 y Z = 92 + 0. A la derecha, el bario aporta 141 y 56, y los tres neutrones, 3 y 0." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-50" title="Fisión y fusión" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; reacción en cadena">Fisión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un neutrón rompe un núcleo pesado en dos fragmentos y libera 2 o 3 neutrones y unos 200 MeV.</p>
                    <Formula tex="{}^{235}_{92}\text{U} + {}^{1}_{0}n \to {}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + 3\,{}^{1}_{0}n" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los neutrones liberados pueden romper otros núcleos: una <strong>reacción en cadena</strong>.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En una central se controla con un moderador (frena los neutrones) y barras de control (absorben los que sobran).</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Neutrón que rompe un núcleo de uranio y libera más neutrones">
                    <circle cx={40} cy={160} r={6} fill={C.muted} />
                    <Arrow x1={48} y1={160} x2={110} y2={160} color={C.muted} width={2} />
                    <circle cx={150} cy={160} r={34} fill={`${C.curve}55`} stroke={C.ink} />
                    <text x={150} y={165} textAnchor="middle" fontSize={12} fill={C.ink}>²³⁵U</text>
                    <circle cx={260} cy={100} r={24} fill={`${C.secant}55`} stroke={C.ink} />
                    <text x={260} y={104} textAnchor="middle" fontSize={11} fill={C.ink}>Ba</text>
                    <circle cx={260} cy={220} r={20} fill={`${C.point}55`} stroke={C.ink} />
                    <text x={260} y={224} textAnchor="middle" fontSize={11} fill={C.ink}>Kr</text>
                    {[130, 160, 190].map((y) => (
                      <g key={y}>
                        <Arrow x1={190} y1={160} x2={290} y2={y} color={C.muted} width={1.5} />
                        <circle cx={296} cy={y} r={5} fill={C.muted} />
                      </g>
                    ))}
                    {beat >= 1 &&
                      [130, 160, 190].map((y) => (
                        <g key={y}>
                          <circle cx={380} cy={y * 1.4 - 64} r={16} fill={`${C.curve}33`} stroke={C.ink} />
                          <line x1={302} y1={y} x2={364} y2={y * 1.4 - 64} stroke={C.muted} strokeDasharray="3 3" />
                        </g>
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; la energía de las estrellas">Fusión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dos núcleos ligeros se unen en uno más estable:</p>
                    <Formula tex="{}^{2}_{1}\text{H} + {}^{3}_{1}\text{H} \to {}^{4}_{2}\text{He} + {}^{1}_{0}n + 17{,}6\ \text{MeV}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por nucleón libera más energía que la fisión, y sus productos no son radiactivos de larga vida.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Hace falta una temperatura de cientos de millones de grados para vencer la repulsión eléctrica.</p>
                    <Note tone="blue">El reactor experimental ITER, en Francia, intenta confinar ese plasma con campos magnéticos.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Deuterio y tritio que se fusionan en helio y un neutrón">
                    <circle cx={80} cy={120} r={16} fill={`${C.secant}55`} stroke={C.ink} />
                    <text x={80} y={124} textAnchor="middle" fontSize={11} fill={C.ink}>²H</text>
                    <circle cx={80} cy={200} r={20} fill={`${C.secant}55`} stroke={C.ink} />
                    <text x={80} y={204} textAnchor="middle" fontSize={11} fill={C.ink}>³H</text>
                    <Arrow x1={100} y1={128} x2={200} y2={155} color={C.muted} width={1.5} />
                    <Arrow x1={104} y1={194} x2={200} y2={168} color={C.muted} width={1.5} />
                    {beat >= 1 && (
                      <g>
                        <circle cx={250} cy={160} r={24} fill={`${C.curve}55`} stroke={C.ink} />
                        <text x={250} y={164} textAnchor="middle" fontSize={11} fill={C.ink}>⁴He</text>
                        <Arrow x1={276} y1={160} x2={400} y2={110} color={C.muted} width={1.5} />
                        <circle cx={408} cy={106} r={6} fill={C.muted} />
                        <text x={420} y={110} fontSize={11} fill={C.ink}>n</text>
                        <text x={340} y={210} textAnchor="middle" fontSize={12} fill={C.curve}>17,6 MeV</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Completa la fisión</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un neutrón rompe un núcleo de uranio-235 en bario-141, otro fragmento y tres neutrones. Ajusta A y Z del fragmento hasta que los dos carriles queden iguales a cada lado.</p>
                <p className="nb-caption">Arrastra los puntos de las escalas de A y de Z.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: número másico y atómico del fragmento de fisión">
                  <text x={250} y={46} textAnchor="middle" fontSize={17} fill={C.ink}>
                    {"²³⁵U + n → ¹⁴¹Ba + "}
                    <tspan fill={color}>{`${sup(state.a)}${sym}`}</tspan>
                    {" + 3 n"}
                  </text>
                  <text x={250} y={70} textAnchor="middle" fontSize={12} fill={color}>{`fragmento: A = ${state.a}; Z = ${state.z}`}</text>
                  <Lane y={120} label="A" left={LEFT.a} right={rightA(state.a)} max={260} color={C.point} />
                  <Lane y={180} label="Z" left={LEFT.z} right={rightZ(state.z)} max={110} color={C.point} />
                  <text x={110} y={214} fontSize={10} fill={C.muted}>gris: antes; color: después</text>
                  <Scale x0={180} y={262} width={180} min={A_MIN} max={A_MAX} step={1} value={state.a} label="A" unit="" color={C.point} onChange={(n) => setState((s) => (s.a === n ? s : { ...s, a: n, checked: false }))} />
                  <Scale x0={180} y={300} width={180} min={Z_MIN} max={Z_MAX} step={1} value={state.z} label="Z" unit="" color={C.secant} onChange={(n) => setState((s) => (s.z === n ? s : { ...s, z: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
