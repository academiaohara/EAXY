"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";

/** Física y Química 4.º ESO · 03 Enlace químico · 4. Fuerzas intermoleculares. */

/** Tres sustancias de masa parecida con fuerzas intermoleculares distintas; punto de ebullición en °C. */
export const SUBSTANCES = [
  { name: "CH₄", force: "London", bp: -162, color: C.muted },
  { name: "HCl", force: "dipolo-dipolo", bp: -85, color: C.secant },
  { name: "H₂O", force: "enlace de hidrógeno", bp: 100, color: C.curve },
];

type State = { T: number; checked: boolean };
const INITIAL: State = { T: -180, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.T === "number" && Number.isInteger(s.T / 20) && s.T >= -200 && s.T <= 120;
  return { T: ok ? (s.T as number) : -180, checked: s.checked === true };
};

/** ¿Está en estado gaseoso a T °C (a 1 atm)? */
export const isGas = (bp: number, T: number) => T >= bp;

/** Temperatura con signo menos tipográfico. */
const deg = (T: number) => (T < 0 ? `−${-T}` : String(T));

export function checkBoiling(T: number) {
  const [ch4, hcl, h2o] = SUBSTANCES.map((s) => isGas(s.bp, T));
  if (ch4 && hcl && !h2o) return { ok: true, message: `Conseguido: a ${deg(T)} °C el metano (−162 °C) y el HCl (−85 °C) ya han hervido, pero el agua sigue líquida hasta 100 °C. Sus enlaces de hidrógeno son las fuerzas intermoleculares más fuertes.` };
  if (h2o) return { ok: false, message: `A ${deg(T)} °C también hierve el agua. Baja la temperatura.` };
  if (!ch4) return { ok: false, message: `A ${deg(T)} °C los tres siguen líquidos: ni siquiera ha hervido el metano. Sube la temperatura.` };
  return { ok: false, message: `A ${deg(T)} °C el metano ya es gas, pero el HCl sigue líquido: sus moléculas polares se atraen más. Sube la temperatura.` };
}

/** Matraz con las moléculas juntas (líquido) o repartidas (gas). */
function Flask({ x, gas, label, sub, color }: { x: number; gas: boolean; label: string; sub: string; color: string }) {
  const pts = Array.from({ length: 9 }, (_, i) => (gas ? { dx: -30 + ((i * 23) % 60), dy: -150 + ((i * 37) % 110) } : { dx: -26 + (i % 5) * 13, dy: -14 - Math.floor(i / 5) * 12 }));
  return (
    <g>
      <path d={`M${x - 14},${70} V${110} L${x - 45},${220} H${x + 45} L${x + 14},${110} V${70}`} fill={`${color}10`} stroke={C.ink} strokeWidth={1.6} />
      {!gas && <path d={`M${x - 40},${200} H${x + 40} L${x + 45},${220} H${x - 45} z`} fill={`${color}44`} />}
      {pts.map((p, i) => (
        <circle key={i} cx={x + p.dx} cy={220 + p.dy} r={4} fill={color} />
      ))}
      <text x={x} y={245} textAnchor="middle" fontSize={14} fill={C.ink}>
        {label}
      </text>
      <text x={x} y={262} textAnchor="middle" fontSize={10} fill={C.muted}>
        {sub}
      </text>
    </g>
  );
}

export default function L10Intermoleculares() {
  const [state, setState] = useNotebookState("fq4-10", INITIAL, validate);
  const result = state.checked ? checkBoiling(state.T) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Entre moléculas",
      beats: 2,
      tutor: {
        say: ["Las moléculas de una sustancia covalente se atraen entre sí con fuerzas intermoleculares, mucho más débiles que los enlaces."],
        doubts: [{ id: "hervir", label: "¿Al hervir el agua se rompen las moléculas?", message: "No: se vencen las fuerzas entre moléculas. El vapor sigue siendo H₂O." }],
      },
    },
    {
      title: "Tipos de fuerzas",
      beats: 3,
      tutor: {
        say: ["De más débil a más fuerte: London, dipolo-dipolo y enlace de hidrógeno."],
        doubts: [{ id: "hielo", label: "¿Por qué flota el hielo?", message: "En el sólido, los enlaces de hidrógeno forman una red abierta, menos densa que el agua líquida." }],
      },
    },
    {
      title: "Haz hervir dos de tres",
      done: solved,
      tutor: {
        say: ["Tres sustancias de masa parecida: CH₄, HCl y H₂O. Elige una temperatura a la que el metano y el HCl ya sean gases, pero el agua siga líquida."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cuanto más fuertes son las fuerzas intermoleculares, más alto es el punto de ebullición. El agua tiene enlaces de hidrógeno." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-10" title="Fuerzas intermoleculares" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · fuerzas débiles">Entre moléculas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dentro de cada molécula, los átomos están unidos por enlaces covalentes, fuertes. Entre una molécula y otra hay fuerzas mucho más débiles.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al fundir o hervir se vencen esas fuerzas intermoleculares. Cuanto más intensas, más altos son los puntos de fusión y ebullición.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Enlaces dentro de las moléculas y fuerzas entre ellas">
                    {[0, 1].map((k) => (
                      <g key={k}>
                        <circle cx={170 + k * 140} cy={160} r={22} fill={`${C.derivative}44`} stroke={C.derivative} />
                        <circle cx={140 + k * 140} cy={185} r={13} fill={`${C.muted}44`} stroke={C.muted} />
                        <circle cx={200 + k * 140} cy={185} r={13} fill={`${C.muted}44`} stroke={C.muted} />
                      </g>
                    ))}
                    {beat >= 1 && <line x1={213} x2={288} y1={185} y2={160} stroke={C.curve} strokeWidth={2} strokeDasharray="5 4" />}
                    {beat >= 1 && (
                      <text x={250} y={140} textAnchor="middle" fontSize={12} fill={C.curve}>
                        fuerza intermolecular
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · London, dipolos y puentes de H">Tipos de fuerzas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>London</strong>: en todas las moléculas, por dipolos instantáneos. Crecen con la masa y el tamaño.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Dipolo-dipolo</strong>: entre moléculas polares (HCl): el extremo δ+ de una atrae al δ− de otra.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Enlace de hidrógeno</strong>: un H unido a F, O o N atrae un par solitario de otra molécula. Es el más fuerte.</p>
                    <Note tone="blue">Sin él, el agua (masa 18) sería un gas, como el H₂S (masa 34), que hierve a −60 °C.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Intensidad de las tres fuerzas intermoleculares">
                    {SUBSTANCES.map((s, i) => (
                      <g key={s.name} opacity={beat >= i ? 1 : 0.15}>
                        <text x={150} y={94 + i * 70} textAnchor="end" fontSize={13} fill={C.ink}>
                          {s.force}
                        </text>
                        <rect x={160} y={80 + i * 70} width={[40, 110, 260][i]} height={20} fill={`${s.color}88`} />
                        <text x={166 + [40, 110, 260][i]} y={95 + i * 70} fontSize={12} fill={C.muted}>
                          {`${s.name}: hierve a ${s.bp < 0 ? `−${-s.bp}` : s.bp} °C`}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Haz hervir dos de tres</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El metano, el cloruro de hidrógeno y el agua tienen moléculas de masa parecida. Elige una temperatura a la que el metano y el HCl ya sean gases, pero el agua siga líquida.</p>
                <p className="nb-caption">Arrastra el punto de la escala de temperatura y mira cada matraz.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: temperatura a la que hierven el metano y el HCl pero no el agua">
                  {SUBSTANCES.map((s, i) => (
                    <Flask key={s.name} x={100 + i * 140} gas={isGas(s.bp, state.T)} label={s.name} sub={s.force} color={solved ? C.tangent : s.color} />
                  ))}
                  <Scale
                    x0={110}
                    y={295}
                    width={240}
                    min={-200}
                    max={120}
                    step={20}
                    value={state.T}
                    label="T"
                    unit="°C"
                    color={C.derivative}
                    onChange={(T) => setState((s) => (s.T === T ? s : { T, checked: false }))}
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
