"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";

/** Química 2.º Bachillerato · 3 Enlace químico · 5. Fuerzas intermoleculares y solubilidad. */

/** Alcoholes lineales de 1 a 6 carbonos: nombre y solubilidad en agua a 20 °C (g/100 mL; Infinity = miscible). */
export const ALCOHOLS = [
  { n: 1, name: "metanol", sol: Infinity },
  { n: 2, name: "etanol", sol: Infinity },
  { n: 3, name: "propan-1-ol", sol: Infinity },
  { n: 4, name: "butan-1-ol", sol: 7.7 },
  { n: 5, name: "pentan-1-ol", sol: 2.2 },
  { n: 6, name: "hexan-1-ol", sol: 0.59 },
];

/** Reto: el alcohol lineal más largo que se mezcla con el agua en cualquier proporción → propan-1-ol (3 C). */
export const TARGET = 3;

type State = { n: number; checked: boolean };
const INITIAL: State = { n: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.n === "number" && Number.isInteger(s.n) && s.n >= 1 && s.n <= 6;
  return { n: ok ? (s.n as number) : 1, checked: s.checked === true };
};

export const solText = (n: number) => {
  const s = ALCOHOLS[n - 1].sol;
  return Number.isFinite(s) ? `${num(s, 2)} g por 100 mL` : "miscible";
};

export function checkAlcohol(n: number) {
  const a = ALCOHOLS[n - 1];
  if (n === TARGET)
    return { ok: true, message: "Conseguido: el propan-1-ol. Su grupo –OH forma puentes de hidrógeno con el agua y la cadena de tres carbonos todavía es corta. A partir del butanol, la parte apolar pesa más: solo se disuelven 7,7 g por 100 mL." };
  if (n < TARGET) return { ok: false, message: `El ${a.name} se mezcla con el agua en cualquier proporción, pero hay alcoholes más largos que también.` };
  return { ok: false, message: `Del ${a.name} solo se disuelven ${solText(n)}: la cadena apolar ya es demasiado larga.` };
}

/** Alcohol en zigzag: OH a la izquierda en (x, y) y n carbonos hacia la derecha. */
function Alcohol({ x, y, n, color, water }: { x: number; y: number; n: number; color: string; water: boolean }) {
  const pts = Array.from({ length: n }, (_, i) => ({ px: x + 40 + i * 36, py: y + (i % 2 ? -14 : 14) }));
  return (
    <g>
      <rect x={x + 26} y={y - 34} width={n * 36 + 8} height={68} rx={30} fill={`${C.muted}18`} stroke={C.muted} strokeDasharray="4 4" />
      <polyline points={[`${x},${y}`, ...pts.map((p) => `${p.px},${p.py}`)].join(" ")} fill="none" stroke={color} strokeWidth={3} />
      {pts.map((p, i) => (
        <circle key={i} cx={p.px} cy={p.py} r={5} fill={color} />
      ))}
      <circle cx={x} cy={y} r={15} fill={`${C.secant}33`} stroke={C.secant} strokeWidth={1.6} />
      <text x={x} y={y + 4} textAnchor="middle" fontSize={11} fill={C.ink}>OH</text>
      {water &&
        [130, 200, 250].map((a) => {
          const r = (a * Math.PI) / 180;
          const wx = x + 58 * Math.cos(r);
          const wy = y - 58 * Math.sin(r);
          return (
            <g key={a}>
              <line x1={x + 16 * Math.cos(r)} y1={y - 16 * Math.sin(r)} x2={wx - 14 * Math.cos(r)} y2={wy + 14 * Math.sin(r)} stroke={C.secant} strokeDasharray="3 3" />
              <circle cx={wx} cy={wy} r={13} fill="#fffef7" stroke={C.secant} />
              <text x={wx} y={wy + 4} textAnchor="middle" fontSize={9} fill={C.ink}>{hsub("H₂O")}</text>
            </g>
          );
        })}
    </g>
  );
}

export default function L13Intermoleculares() {
  const [state, setState] = useNotebookState("qui2b-13", INITIAL, validate);
  const result = state.checked ? checkAlcohol(state.n) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;
  const a = ALCOHOLS[state.n - 1];

  const pages: NotebookPage[] = [
    {
      title: "Tres fuerzas entre moléculas",
      beats: 3,
      tutor: {
        say: ["Las fuerzas intermoleculares son mucho más débiles que los enlaces, pero deciden si una sustancia es gas, líquido o sólido."],
        doubts: [{ id: "london", label: "¿Por qué hay fuerzas entre moléculas apolares?", message: "Sus electrones se mueven: en cada instante la nube está algo descompensada y forma un dipolo momentáneo que induce otro en la molécula vecina. Son las fuerzas de London, mayores cuanto más grande es la molécula." }],
      },
    },
    {
      title: "Semejante disuelve a semejante",
      beats: 3,
      tutor: {
        say: ["Una sustancia se disuelve bien si puede formar con el disolvente interacciones tan buenas como las que rompe."],
        doubts: [{ id: "jabon", label: "¿Y el jabón?", message: "Tiene una cabeza iónica que se rodea de agua y una cola larga apolar que se mete en la grasa: hace de puente entre las dos." }],
      },
    },
    {
      title: "Alcoholes en agua",
      done: solved,
      tutor: {
        say: ["Alarga la cadena del alcohol y encuentra el más largo que todavía se mezcla con el agua en cualquier proporción."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Mira el dato de solubilidad: mientras ponga «miscible», el agua acepta cualquier cantidad." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-13" title="Fuerzas intermoleculares y solubilidad" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; London, dipolo y puente de hidrógeno">Tres fuerzas entre moléculas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Fuerzas de London</strong>: entre todas las moléculas, por dipolos instantáneos. Crecen con el tamaño.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Dipolo-dipolo</strong>: entre moléculas polares, el extremo δ+ de una atrae al δ− de otra.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Puente de hidrógeno</strong>: un H unido a F, O o N se acerca a un par libre de otro F, O o N. Es la más intensa.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fuerzas de London, dipolo-dipolo y puente de hidrógeno">
                    {[0, 1].map((i) => (
                      <ellipse key={i} cx={170 + i * 120} cy={70} rx={46} ry={22} fill={`${C.muted}22`} stroke={C.muted} />
                    ))}
                    <text x={230} y={112} textAnchor="middle" fontSize={11} fill={C.ink}>{hsub("London; Cl₂, CH₄")}</text>
                    {beat >= 1 && (
                      <g>
                        {[0, 1].map((i) => (
                          <g key={i}>
                            <ellipse cx={170 + i * 120} cy={160} rx={46} ry={20} fill={`${C.point}18`} stroke={C.point} />
                            <text x={140 + i * 120} y={164} textAnchor="middle" fontSize={12} fill={C.ink}>δ+</text>
                            <text x={200 + i * 120} y={164} textAnchor="middle" fontSize={12} fill={C.ink}>δ−</text>
                          </g>
                        ))}
                        <text x={230} y={200} textAnchor="middle" fontSize={11} fill={C.ink}>dipolo-dipolo; HCl</text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <text x={160} y={256} textAnchor="middle" fontSize={14} fill={C.ink}>H–O</text>
                        <line x1={182} y1={252} x2={256} y2={252} stroke={C.secant} strokeWidth={2} strokeDasharray="4 3" />
                        <text x={290} y={256} textAnchor="middle" fontSize={14} fill={C.ink}>:O–H</text>
                        <text x={230} y={290} textAnchor="middle" fontSize={11} fill={C.ink}>{hsub("puente de hidrógeno; H₂O")}</text>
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
              <PageHeading eyebrow="Comparar; agua y aceite">Semejante disuelve a semejante</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El agua es polar y forma puentes de hidrógeno. El aceite es apolar: solo tiene fuerzas de London.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para mezclarlos habría que romper puentes de hidrógeno del agua a cambio de interacciones débiles: no compensa, y se separan en dos capas.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Las sustancias polares se disuelven en disolventes polares; las apolares, en apolares.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Vaso con aceite flotando sobre el agua">
                    <path d="M170,50 V270 Q170,290 190,290 H290 Q310,290 310,270 V50" fill="none" stroke={C.ink} strokeWidth={2} />
                    <rect x={172} y={beat >= 1 ? 160 : 100} width={136} height={beat >= 1 ? 128 : 188} fill={`${C.secant}22`} />
                    <text x={240} y={240} textAnchor="middle" fontSize={12} fill={C.secant}>agua</text>
                    {beat >= 1 && (
                      <g>
                        <rect x={172} y={110} width={136} height={50} fill={`${C.point}33`} />
                        <text x={240} y={140} textAnchor="middle" fontSize={12} fill={C.point}>aceite</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Alcoholes en agua</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El grupo –OH de un alcohol se une al agua por puentes de hidrógeno; su cadena de carbonos, no. Alarga la cadena y encuentra el alcohol lineal más largo que todavía se mezcla con el agua en cualquier proporción.</p>
                <p className="nb-caption">Arrastra el punto de la escala de carbonos. La zona discontinua es la parte apolar.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: el alcohol más largo miscible con el agua">
                  <Alcohol x={110} y={140} n={state.n} color={color} water />
                  <text x={240} y={232} textAnchor="middle" fontSize={14} fill={color}>{`${a.name}: ${solText(state.n)}`}</text>
                  <Scale x0={200} y={286} width={150} min={1} max={6} step={1} value={state.n} label="carbonos" unit="" color={C.point} onChange={(n) => setState((s) => (s.n === n ? s : { n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
