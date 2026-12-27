"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { BoxRow } from "./cajas";

/** Química 2.º Bachillerato · 3 Enlace químico · 4. Teoría del enlace de valencia e hibridación. */

export const HYBRID = ["sin hibridar", "sp", "sp²", "sp³"];
export const ANGLE = [90, 180, 120, 109.5];

/** Reto: cada carbono del etino (H–C≡C–H) forma 2 enlaces σ y 2 π → mezcla el 2s con un 2p: sp, 180°. */
export const TARGET = 1;

type State = { k: number; checked: boolean };
const INITIAL: State = { k: 3, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.k === "number" && Number.isInteger(s.k) && s.k >= 0 && s.k <= 3;
  return { k: ok ? (s.k as number) : 3, checked: s.checked === true };
};

/** Con k orbitales p mezclados con el s: k + 1 híbridos (enlaces σ) y 3 − k orbitales p libres (enlaces π posibles). */
export const sigma = (k: number) => k + 1;
export const piFree = (k: number) => 3 - k;

export function checkEthyne(k: number) {
  if (k === TARGET)
    return { ok: true, message: "Conseguido: sp. Dos híbridos a 180° forman los enlaces σ con el H y con el otro C; los dos p que quedan sin mezclar se solapan de lado y dan los dos enlaces π del triple enlace. Por eso el etino es lineal." };
  if (k === 0) return { ok: false, message: "Sin hibridar, los enlaces saldrían de orbitales p a 90°. El etino es lineal." };
  if (k === 2) return { ok: false, message: "sp² deja un solo orbital p libre: un enlace π, como el doble enlace del eteno. El etino tiene triple enlace." };
  return { ok: false, message: "sp³ no deja ningún orbital p libre: solo enlaces sencillos, como en el etano." };
}

/** Lóbulo de un orbital híbrido desde (x, y) en el ángulo `a` (grados). */
function Lobe({ x, y, a, len, color, dashed = false }: { x: number; y: number; a: number; len: number; color: string; dashed?: boolean }) {
  const r = (a * Math.PI) / 180;
  const cx = x + (len / 2) * Math.cos(r);
  const cy = y - (len / 2) * Math.sin(r);
  return <ellipse cx={cx} cy={cy} rx={len / 2} ry={len / 5} transform={`rotate(${-a} ${cx} ${cy})`} fill={`${color}33`} stroke={color} strokeWidth={1.6} strokeDasharray={dashed ? "4 3" : undefined} />;
}

/** Orbital p sin hibridar: dos lóbulos en la dirección `a`. */
function POrbital({ x, y, a, len, color }: { x: number; y: number; a: number; len: number; color: string }) {
  return (
    <g>
      <Lobe x={x} y={y} a={a} len={len} color={color} dashed />
      <Lobe x={x} y={y} a={a + 180} len={len} color={color} dashed />
    </g>
  );
}

const DIRS: Record<number, number[]> = { 1: [180, 0], 2: [90, 210, 330], 3: [90, 200, 340, 270] };

export default function L12Hibridacion() {
  const [state, setState] = useNotebookState("qui2b-12", INITIAL, validate);
  const result = state.checked ? checkEthyne(state.k) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;
  const k = state.k;

  const pages: NotebookPage[] = [
    {
      title: "Enlaces σ y π",
      beats: 3,
      tutor: {
        say: ["Según la teoría del enlace de valencia, un enlace covalente se forma al solaparse dos orbitales con un electrón cada uno."],
        doubts: [{ id: "fuerza", label: "¿Cuál es más fuerte?", message: "El σ, porque el solapamiento frontal es mayor. Por eso un doble enlace no vale el doble que uno sencillo." }],
      },
    },
    {
      title: "Orbitales híbridos",
      beats: 3,
      tutor: {
        say: ["El carbono tiene dos electrones desapareados, pero forma cuatro enlaces iguales en el metano."],
        doubts: [{ id: "promocion", label: "¿No cuesta energía promocionar?", message: "Sí, pero formar dos enlaces más desprende mucha más. El balance final es favorable." }],
      },
    },
    {
      title: "Los carbonos del etino",
      done: solved,
      tutor: {
        say: ["Elige cuántos orbitales p mezcla cada carbono con su 2s para formar el etino, H–C≡C–H."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cada C forma dos enlaces σ (con el H y con el otro C) y necesita dos p sin mezclar para los dos π." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-12" title="Enlace de valencia e hibridación" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; solapamiento frontal y lateral">Enlaces σ y π</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Solapamiento <strong>frontal</strong>, a lo largo del eje que une los núcleos: enlace σ. Todo enlace sencillo es σ.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Solapamiento <strong>lateral</strong> de dos orbitales p paralelos: enlace π, por encima y por debajo del eje.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Un doble enlace es σ + π; uno triple, σ + 2π.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Solapamiento frontal sigma y lateral pi">
                    <Lobe x={150} y={90} a={0} len={90} color={C.point} />
                    <Lobe x={330} y={90} a={180} len={90} color={C.point} />
                    <circle cx={150} cy={90} r={4} fill={C.ink} />
                    <circle cx={330} cy={90} r={4} fill={C.ink} />
                    <text x={240} y={140} textAnchor="middle" fontSize={13} fill={C.point}>σ</text>
                    {beat >= 1 && (
                      <g>
                        <POrbital x={200} y={230} a={90} len={56} color={C.secant} />
                        <POrbital x={280} y={230} a={90} len={56} color={C.secant} />
                        <circle cx={200} cy={230} r={4} fill={C.ink} />
                        <circle cx={280} cy={230} r={4} fill={C.ink} />
                        <path d="M200,192 Q240,176 280,192 M200,268 Q240,284 280,268" fill="none" stroke={C.secant} strokeWidth={2} />
                        <text x={330} y={234} fontSize={13} fill={C.secant}>π</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Demostrar; el carbono del metano">Orbitales híbridos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un electrón 2s pasa al 2p vacío (promoción): cuatro electrones desapareados.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El 2s y los tres 2p se mezclan en cuatro orbitales iguales, sp³, dirigidos a los vértices de un tetraedro.</p>
                    <Formula tex="s + 3p \to 4\,sp^3;\quad s + 2p \to 3\,sp^2;\quad s + p \to 2\,sp" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Hibridación y RPECV dan la misma geometría: cuatro pares → sp³; tres → sp²; dos → sp.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Promoción e hibridación sp3 del carbono">
                    <BoxRow x={100} y={70} boxes={[3]} label="2s" color={C.muted} />
                    <BoxRow x={240} y={70} boxes={[1, 1, 0]} label="2p" color={C.muted} />
                    <text x={360} y={76} fontSize={11} fill={C.muted}>fundamental</text>
                    {(
                      <g>
                        <BoxRow x={100} y={150} boxes={[1]} label="2s" color={C.point} />
                        <BoxRow x={240} y={150} boxes={[1, 1, 1]} label="2p" color={C.point} />
                        <text x={360} y={156} fontSize={11} fill={C.point}>promoción</text>
                      </g>
                    )}
                    {beat >= 1 && (
                      <g>
                        <BoxRow x={190} y={240} boxes={[1, 1, 1, 1]} label="sp³" color={C.tangent} />
                        <text x={360} y={246} fontSize={11} fill={C.tangent}>hibridación</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Los carbonos del etino</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En el etino, H–C≡C–H, cada carbono forma un enlace con el H y un triple enlace con el otro C. Elige cuántos orbitales 2p mezcla con su 2s.</p>
                <p className="nb-caption">Arrastra el punto de la escala. Los lóbulos llenos son híbridos; los discontinuos, orbitales p sin mezclar.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: hibridación de los carbonos del etino">
                  {Array.from({ length: piFree(k) }, (_, i) => (
                    <POrbital key={`p${i}`} x={220} y={130} a={[90, 45, 135][i]} len={k === 0 ? 70 : 54} color={C.secant} />
                  ))}
                  {k > 0 && DIRS[k].map((a) => <Lobe key={a} x={220} y={130} a={a} len={88} color={color} />)}
                  <circle cx={220} cy={130} r={6} fill={C.ink} />
                  <text x={240} y={246} textAnchor="middle" fontSize={14} fill={color}>
                    {hsub(k ? `${HYBRID[k]}; ${sigma(k)} híbridos a ${String(ANGLE[k]).replace(".", ",")}° y ${piFree(k)} p libres` : "sin hibridar; tres 2p a 90°")}
                  </text>
                  <Scale x0={200} y={290} width={140} min={0} max={3} step={1} value={k} label="p mezclados" unit="" color={C.point} onChange={(v) => setState((s) => (s.k === v ? s : { k: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
