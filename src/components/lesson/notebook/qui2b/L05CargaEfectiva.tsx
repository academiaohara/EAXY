"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";

/** Química 2.º Bachillerato · 2 Sistema periódico · 1. Carga nuclear efectiva y radio atómico. */

/** Periodo 3, del Na (Z = 11) al Ar (Z = 18). */
export const PERIOD3 = ["Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar"];
export const symbolOf = (z: number) => PERIOD3[z - 11];

/** Reglas de Slater para un electrón 3s o 3p: 1s² apantalla 1,00 cada uno, 2s² 2p⁶ 0,85 y los del mismo nivel 0,35. */
export const shielding = (z: number) => 2 * 1 + 8 * 0.85 + (z - 11) * 0.35;
export const zef = (z: number) => Math.round((z - shielding(z)) * 100) / 100;
/** Radio orientativo del modelo hidrogenoide: r = a₀ · n² / Z_ef, con n = 3 y a₀ = 52,9 pm. */
export const radiusPm = (z: number) => Math.round((52.9 * 9) / zef(z));

/** Reto: el primer átomo del periodo 3 cuyo electrón externo siente más del doble de Z_ef que el del sodio → P (4,80 > 4,40). */
export const TARGET_Z = 15;

type State = { z: number; checked: boolean };
const INITIAL: State = { z: 11, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.z === "number" && Number.isInteger(s.z) && s.z >= 11 && s.z <= 18;
  return { z: ok ? (s.z as number) : 11, checked: s.checked === true };
};

export function checkZef(z: number) {
  const twice = 2 * zef(11);
  if (zef(z) <= twice) return { ok: false, message: `${symbolOf(z)}: carga efectiva = ${num(zef(z), 2)}, que no pasa del doble de la del sodio (${num(twice, 2)}). Avanza por el periodo.` };
  if (zef(z - 1) > twice) return { ok: false, message: `${symbolOf(z)} supera el doble, pero no es el primero: ${symbolOf(z - 1)} ya lo hacía.` };
  return { ok: true, message: `Conseguido: el fósforo, con carga efectiva = ${num(zef(z), 2)}. Cada protón nuevo solo queda apantallado en 0,35 por el electrón que llega a su mismo nivel, así que la carga efectiva sube 0,65 por casilla y el átomo encoge: ${radiusPm(11)} pm en el Na, ${radiusPm(z)} pm en el P.` };
}

const PX = 0.42;

/** Átomo esquemático: núcleo con su carga, capa interna y electrón externo a la distancia del radio. */
function Atom({ x, y, z, color }: { x: number; y: number; z: number; color: string }) {
  const r = radiusPm(z) * PX;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={`${color}10`} stroke={color} strokeWidth={1.6} strokeDasharray="5 4" />
      <circle cx={x} cy={y} r={26} fill={`${C.muted}22`} stroke={C.muted} />
      <circle cx={x} cy={y} r={11} fill={`${C.curve}55`} stroke={C.ink} />
      <text x={x} y={y + 4} textAnchor="middle" fontSize={10} fill={C.ink}>{`+${z}`}</text>
      <circle cx={x + r} cy={y} r={6} fill={color} />
      <text x={x + r} y={y - 12} textAnchor="middle" fontSize={11} fill={color}>e⁻</text>
    </g>
  );
}

export default function L05CargaEfectiva() {
  const [state, setState] = useNotebookState("qui2b-05", INITIAL, validate);
  const result = state.checked ? checkZef(state.z) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;

  const pages: NotebookPage[] = [
    {
      title: "El apantallamiento",
      beats: 3,
      tutor: {
        say: ["El electrón externo no siente toda la carga del núcleo: los electrones de dentro la tapan en parte."],
        doubts: [{ id: "slater", label: "¿De dónde salen 0,85 y 0,35?", message: "De las reglas de Slater, una receta empírica. Los electrones de niveles interiores apantallan mucho; los del mismo nivel, poco, porque no están «entre» el núcleo y el electrón." }],
      },
    },
    {
      title: "Radio en la tabla",
      beats: 3,
      tutor: {
        say: ["Dos efectos compiten: el número de capas y la carga efectiva."],
        doubts: [{ id: "iones", label: "¿Y el radio de los iones?", message: "Un catión pierde electrones y encoge; un anión los gana, se repelen más y crece. En una serie isoelectrónica, como O²⁻, F⁻, Na⁺ y Mg²⁺, manda la carga del núcleo." }],
      },
    },
    {
      title: "Más del doble que el sodio",
      done: solved,
      tutor: {
        say: ["Recorre el periodo 3 y busca el primer átomo cuyo electrón externo siente más del doble de carga efectiva que el del sodio."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La carga efectiva del sodio es 2,20, así que buscas el primero por encima de 4,40. Cada casilla suma 0,65." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-05" title="Carga nuclear efectiva y radio atómico" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; la carga que se ve desde fuera">El apantallamiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En el sodio, el electrón 3s tiene entre él y el núcleo (+11) a diez electrones interiores.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Esos electrones restan carga: el electrón externo siente una <strong>carga nuclear efectiva</strong> menor.</p>
                    <Formula tex="Z_{ef} = Z - S" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="Z_{ef}(\text{Na}) = 11 - (2 \cdot 1 + 8 \cdot 0{,}85) = 2{,}20" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Átomo de sodio: núcleo, capa interna y electrón externo">
                    <Atom x={200} y={160} z={11} color={C.point} />
                    {beat >= 1 && (
                      <g>
                        <text x={200} y={124} textAnchor="middle" fontSize={11} fill={C.muted}>10 e⁻ interiores</text>
                        <text x={300} y={196} textAnchor="middle" fontSize={13} fill={C.point}>siente ≈ +2,2</text>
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
              <PageHeading eyebrow="Comparar; periodo y grupo">Radio en la tabla</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>En un periodo</strong>, el número de capas no cambia y Z<sub>ef</sub> crece: el radio disminuye hacia la derecha.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>En un grupo</strong>, cada periodo añade una capa: el radio aumenta hacia abajo, aunque Z<sub>ef</sub> apenas cambie.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">El modelo r ≈ a₀ n² / Z<sub>ef</sub> da la tendencia, no el valor exacto: los radios medidos dependen del enlace.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Radio de los átomos del periodo 3 de sodio a argón">
                    {PERIOD3.map((sym, i) => {
                      const z = 11 + i;
                      const r = Math.max(6, radiusPm(z) * 0.14);
                      return (
                        <g key={sym}>
                          <circle cx={50 + i * 54} cy={120} r={r} fill={`${C.point}22`} stroke={C.point} />
                          <text x={50 + i * 54} y={186} textAnchor="middle" fontSize={12} fill={C.ink}>{sym}</text>
                        </g>
                      );
                    })}
                    <text x={240} y={40} textAnchor="middle" fontSize={11} fill={C.muted}>periodo 3: el radio disminuye →</text>
                    {beat >= 1 &&
                      [1, 2, 3].map((n, i) => (
                        <g key={n}>
                          <circle cx={130 + i * 110} cy={262} r={12 + n * 6} fill={`${C.secant}22`} stroke={C.secant} />
                          <text x={130 + i * 110 + 22 + n * 6} y={266} fontSize={12} fill={C.ink}>{["Li", "Na", "K"][i]}</text>
                        </g>
                      ))}
                    {beat >= 1 && <text x={240} y={222} textAnchor="middle" fontSize={11} fill={C.muted}>grupo 1: crece al bajar</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Más del doble que el sodio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Recorre el periodo 3. Encuentra el primer átomo cuyo electrón externo siente una carga nuclear efectiva de más del doble que la del sodio.</p>
                <p className="nb-caption">Arrastra el punto de la escala de Z.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: carga nuclear efectiva en el periodo 3">
                  <Atom x={130} y={130} z={state.z} color={color} />
                  <text x={130} y={250} textAnchor="middle" fontSize={14} fill={color}>{`${symbolOf(state.z)}; r ≈ ${radiusPm(state.z)} pm`}</text>
                  <line x1={300} y1={240} x2={460} y2={240} stroke={C.muted} />
                  {PERIOD3.map((sym, i) => {
                    const z = 11 + i;
                    const h = zef(z) * 26;
                    return (
                      <g key={sym}>
                        <rect x={302 + i * 20} y={240 - h} width={14} height={h} fill={z === state.z ? color : `${C.muted}55`} />
                        <text x={309 + i * 20} y={256} textAnchor="middle" fontSize={9} fill={C.ink}>{sym}</text>
                      </g>
                    );
                  })}
                  <line x1={298} y1={240 - 2 * zef(11) * 26} x2={464} y2={240 - 2 * zef(11) * 26} stroke={C.curve} strokeDasharray="4 3" />
                  <text x={292} y={244 - 2 * zef(11) * 26} textAnchor="end" fontSize={10} fill={C.curve}>{hsub("2 · Z_ef(Na)")}</text>
                  <text x={380} y={40} textAnchor="middle" fontSize={13} fill={color}>{hsub(`Z_ef = ${num(zef(state.z), 2)}`)}</text>
                  <Scale x0={200} y={296} width={140} min={11} max={18} step={1} value={state.z} label="Z" unit="" color={C.point} onChange={(z) => setState((s) => (s.z === z ? s : { z, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
