"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";

/** Química 2.º Bachillerato · 3 Enlace químico · 6. Enlace metálico y propiedades de las sustancias. */

/** Reto: el desplazamiento mínimo de la capa superior de un cristal iónico que enfrenta iones del mismo signo → 1 posición. */
export const TARGET = 1;
const COLS = 7;

type State = { shift: number; checked: boolean };
const INITIAL: State = { shift: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.shift === "number" && Number.isInteger(s.shift) && s.shift >= 0 && s.shift <= 3;
  return { shift: ok ? (s.shift as number) : 0, checked: s.checked === true };
};

/** ¿Quedan enfrentados iones del mismo signo tras desplazar `shift` posiciones? */
export const likeFacing = (shift: number) => shift % 2 === 1;

export function checkBrittle(shift: number) {
  if (shift === 0) return { ok: false, message: "Sin desplazar, cada ion tiene enfrente uno de carga opuesta: el cristal está en equilibrio." };
  if (shift === 2) return { ok: false, message: "Con dos posiciones vuelve a quedar + frente a −. Busca un desplazamiento más pequeño." };
  if (shift === TARGET)
    return { ok: true, message: "Conseguido: basta una posición. Los iones del mismo signo quedan enfrentados, se repelen y el cristal se parte: los sólidos iónicos son duros pero frágiles. El metal, en cambio, solo desliza sus cationes dentro del mar de electrones y se deforma sin romperse." };
  return { ok: false, message: "Así también se rompe, pero no es el desplazamiento mínimo." };
}

function IonicCrystal({ x, y, shift, color }: { x: number; y: number; shift: number; color: string }) {
  const broken = likeFacing(shift);
  return (
    <g>
      {[0, 1].map((row) =>
        Array.from({ length: COLS }, (_, i) => {
          const off = row === 0 ? shift : 0;
          const sign = (i + row) % 2 === 0 ? "+" : "−";
          const cx = x + (i + off) * 28;
          const cy = y + row * (broken ? 40 : 30);
          return (
            <g key={`${row}-${i}`}>
              <circle cx={cx} cy={cy} r={12} fill={sign === "+" ? `${C.curve}33` : `${C.secant}33`} stroke={sign === "+" ? C.curve : C.secant} />
              <text x={cx} y={cy + 4} textAnchor="middle" fontSize={12} fill={C.ink}>{sign}</text>
            </g>
          );
        }),
      )}
      {broken &&
        Array.from({ length: COLS - shift }, (_, i) => (
          <text key={i} x={x + (i + shift) * 28} y={y + 24} textAnchor="middle" fontSize={11} fill={C.curve}>↕</text>
        ))}
      <text x={x + 84} y={y + 70} textAnchor="middle" fontSize={12} fill={color}>{broken ? "iónico: se rompe" : "iónico: estable"}</text>
    </g>
  );
}

function Metal({ x, y, shift }: { x: number; y: number; shift: number }) {
  return (
    <g>
      <rect x={x - 18} y={y - 18} width={COLS * 28 + 8 + shift * 28} height={66} rx={10} fill={`${C.point}12`} stroke={C.point} strokeDasharray="4 3" />
      {[0, 1].map((row) =>
        Array.from({ length: COLS }, (_, i) => {
          const cx = x + (i + (row === 0 ? shift : 0)) * 28;
          const cy = y + row * 30;
          return (
            <g key={`${row}-${i}`}>
              <circle cx={cx} cy={cy} r={11} fill={`${C.curve}33`} stroke={C.curve} />
              <text x={cx} y={cy + 4} textAnchor="middle" fontSize={11} fill={C.ink}>+</text>
              <circle cx={cx + 14} cy={cy + 15} r={2} fill={C.point} />
            </g>
          );
        }),
      )}
      <text x={x + 84} y={y + 70} textAnchor="middle" fontSize={12} fill={C.point}>metal: se deforma</text>
    </g>
  );
}

const TYPES = [
  { t: "iónica", ex: "NaCl", p: ["dura y frágil", "conduce fundida o disuelta", "funde alto"] },
  { t: "covalente molecular", ex: "I₂, H₂O", p: ["blanda", "no conduce", "funde bajo"] },
  { t: "covalente reticular", ex: "diamante, SiO₂", p: ["durísima", "no conduce (salvo grafito)", "funde muy alto"] },
  { t: "metálica", ex: "Cu, Fe", p: ["dúctil y maleable", "conduce siempre", "funde variable"] },
];

export default function L14Metalico() {
  const [state, setState] = useNotebookState("qui2b-14", INITIAL, validate);
  const result = state.checked ? checkBrittle(state.shift) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;

  const pages: NotebookPage[] = [
    {
      title: "El mar de electrones",
      beats: 3,
      tutor: {
        say: ["En un metal, los átomos ceden sus electrones de valencia a todo el cristal."],
        doubts: [{ id: "bandas", label: "¿Y la teoría de bandas?", message: "Es la versión cuántica del mismo modelo: los orbitales de todos los átomos forman bandas de energía, y en un metal la banda de valencia está medio llena, así que los electrones se mueven con un empujón mínimo." }],
      },
    },
    {
      title: "Cuatro tipos de sustancias",
      beats: 3,
      tutor: {
        say: ["El tipo de enlace explica las propiedades de la sustancia."],
        doubts: [{ id: "grafito", label: "¿Por qué conduce el grafito?", message: "Cada carbono usa tres electrones en enlaces σ dentro de su capa; el cuarto queda deslocalizado por toda la capa y puede moverse." }],
      },
    },
    {
      title: "Golpe a un cristal",
      done: solved,
      tutor: {
        say: ["Desliza la capa superior de los dos cristales y busca el desplazamiento más pequeño que rompe el cristal iónico."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Fíjate en qué carga tiene enfrente cada ion de la capa superior." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-14" title="Enlace metálico y propiedades de las sustancias" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; cationes y electrones libres">El mar de electrones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los cationes metálicos ocupan una red ordenada y los electrones de valencia se mueven libremente entre ellos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con una diferencia de potencial, los electrones se desplazan en un sentido: el metal conduce la electricidad y el calor.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Las capas de cationes pueden deslizar sin romper el enlace: los metales son dúctiles y maleables.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Red de cationes metálicos en un mar de electrones">
                    <Metal x={150} y={110} shift={beat >= 2 ? 1 : 0} />
                    {beat >= 1 && (
                      <g>
                        <path d="M140,230 H340 m-8,-6 l8,6 l-8,6" fill="none" stroke={C.point} strokeWidth={2} />
                        <text x={240} y={252} textAnchor="middle" fontSize={11} fill={C.point}>los electrones fluyen</text>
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
              <PageHeading eyebrow="Resumir; enlace y propiedades">Cuatro tipos de sustancias</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Iónicas y metálicas: redes de iones. Moleculares: moléculas sueltas unidas por fuerzas intermoleculares.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Covalentes reticulares: todo el cristal es una sola red de enlaces covalentes; para fundirlas hay que romperlos.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Para identificar una sustancia desconocida basta mirar si conduce en estado sólido, si conduce fundida y su punto de fusión.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Propiedades de las sustancias iónicas, moleculares, reticulares y metálicas">
                    {TYPES.map((t, i) => {
                      const show = i === 0 || i === 1 || beat >= 1;
                      const bx = 20 + (i % 2) * 225;
                      const by = 30 + Math.floor(i / 2) * 140;
                      return show ? (
                        <g key={t.t}>
                          <rect x={bx} y={by} width={210} height={120} rx={8} fill="#fffef7" stroke={C.muted} />
                          <text x={bx + 12} y={by + 22} fontSize={13} fontWeight={600} fill={C.ink}>{t.t}</text>
                          <text x={bx + 12} y={by + 40} fontSize={11} fill={C.muted}>{t.ex}</text>
                          {t.p.map((p, k) => (
                            <text key={p} x={bx + 12} y={by + 64 + k * 18} fontSize={11} fill={C.ink}>{`· ${p}`}</text>
                          ))}
                        </g>
                      ) : null;
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Golpe a un cristal</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un golpe desliza la capa superior de un cristal. Encuentra el desplazamiento más pequeño que rompe el cristal iónico, y compara con lo que le pasa al metal.</p>
                <p className="nb-caption">Arrastra el punto de la escala del desplazamiento, en posiciones de la red.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: desplazamiento que rompe el cristal iónico">
                  <IonicCrystal x={60} y={50} shift={state.shift} color={likeFacing(state.shift) ? C.curve : color} />
                  <Metal x={60} y={172} shift={state.shift} />
                  <Scale x0={200} y={292} width={140} min={0} max={3} step={1} value={state.shift} label="desplazamiento" unit="" color={C.point} onChange={(v) => setState((s) => (s.shift === v ? s : { shift: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
