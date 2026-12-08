"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";
import { SkeletalChain } from "./cadena";

/** Física y Química 1.º Bachillerato · 08 Química orgánica · 5. Isomería, reacciones y aplicaciones. */

/** Isómeros de cadena del C₅H₁₂ según la longitud de la cadena principal. */
export const ISOMERS: Record<number, { name: string; bp: number }> = {
  5: { name: "pentano", bp: 36 },
  4: { name: "2-metilbutano", bp: 28 },
  3: { name: "2,2-dimetilpropano", bp: 9.5 },
};
/** Reto: el isómero que ya es gas a 10 °C (hierve por debajo). */
export const LIMIT_C = 10;

type State = { n: number; checked: boolean };
const INITIAL: State = { n: 5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.n === "number" && s.n in ISOMERS ? { n: s.n, checked: s.checked === true } : INITIAL;
};

const celsius = (t: number) => `${String(t).replace(".", ",")} °C`;

export function checkIsomer(n: number) {
  const iso = ISOMERS[n];
  if (iso.bp < LIMIT_C) return { ok: true, message: `Conseguido: el ${iso.name} hierve a 9,5 °C. Es casi una esfera: tiene poca superficie de contacto y fuerzas de London más débiles.` };
  return { ok: false, message: `El ${iso.name} hierve a ${celsius(iso.bp)}: a 10 °C todavía es líquido. Cuanto más ramificada la molécula, menos superficie de contacto.` };
}

/** 2,2-dimetilpropano: carbono central con cuatro metilos. */
function Neopentane({ color }: { color: string }) {
  const c = { x: 240, y: 120 };
  const arms = [
    { x: 180, y: 120 },
    { x: 300, y: 120 },
    { x: 240, y: 62 },
    { x: 240, y: 178 },
  ];
  return (
    <g>
      {arms.map((a) => (
        <g key={`${a.x}-${a.y}`}>
          <line x1={c.x} y1={c.y} x2={a.x} y2={a.y} stroke={color} strokeWidth={2.5} />
          <circle cx={a.x} cy={a.y} r={4} fill={color} />
        </g>
      ))}
      <circle cx={c.x} cy={c.y} r={4} fill={color} />
    </g>
  );
}

const KINDS = [
  { k: "de cadena", ex: "butano y metilpropano" },
  { k: "de posición", ex: "propan-1-ol y propan-2-ol" },
  { k: "de función", ex: "etanol y dimetiléter (C₂H₆O)" },
  { k: "geométrica", ex: "cis- y trans-but-2-eno" },
];

const REACTIONS = [
  { k: "combustión", ex: "CH₄ + 2 O₂ → CO₂ + 2 H₂O" },
  { k: "sustitución", ex: "CH₄ + Cl₂ → CH₃Cl + HCl" },
  { k: "adición", ex: "CH₂=CH₂ + H₂O → CH₃CH₂OH" },
  { k: "eliminación", ex: "CH₃CH₂OH → CH₂=CH₂ + H₂O" },
  { k: "condensación", ex: "ácido + alcohol → éster + H₂O" },
];

export default function L35Isomeria() {
  const [state, setState] = useNotebookState("fq1b-35", INITIAL, validate);
  const result = state.checked ? checkIsomer(state.n) : null;
  const solved = result?.ok === true;
  const iso = ISOMERS[state.n];
  const Y = (t: number) => 250 - (t + 10) * 3.6;
  const color = solved ? C.tangent : C.ink;

  const pages: NotebookPage[] = [
    {
      title: "Tipos de isomería",
      beats: 4,
      tutor: {
        say: ["Isómeros: misma fórmula molecular, distinta estructura y, por tanto, distintas propiedades."],
        doubts: [{ id: "optica", label: "¿Existe también la isomería óptica?", message: "Sí: un carbono con cuatro sustituyentes distintos da dos moléculas que son imagen especular. Se verá en 2.º." }],
      },
    },
    {
      title: "Reacciones orgánicas",
      beats: 5,
      tutor: {
        say: ["Casi todas las reacciones orgánicas caben en cinco tipos."],
        doubts: [{ id: "doble", label: "¿Por qué los alquenos dan adición?", message: "El doble enlace tiene un enlace π débil que se rompe con facilidad y deja dos huecos donde unir átomos." }],
      },
    },
    {
      title: "Ramifica el pentano",
      done: solved,
      tutor: {
        say: ["Cambia la cadena principal del C₅H₁₂ hasta encontrar el isómero que a 10 °C ya es gas."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Las fuerzas de London crecen con la superficie de contacto. Una molécula compacta tiene menos." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-35" title="Isomería, reacciones y aplicaciones" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · misma fórmula, otra molécula">Tipos de isomería</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>De cadena: cambia el esqueleto.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>De posición: el mismo grupo en otro carbono.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>De función: otro grupo funcional.</p>
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <p>Geométrica: el doble enlace no gira y los sustituyentes quedan del mismo lado (cis) o de lados opuestos (trans).</p>
                    <Note tone="blue">El etanol hierve a 78 °C y el dimetiléter a −24 °C: misma fórmula, otro compuesto.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro tipos de isomería con un ejemplo de cada uno">
                    {KINDS.slice(0, beat + 1).map((t, i) => (
                      <g key={t.k}>
                        <text x={40} y={70 + i * 60} fontSize={16} fill={C.derivative}>
                          {t.k}
                        </text>
                        <text x={40} y={92 + i * 60} fontSize={13} fill={C.ink}>
                          {t.ex}
                        </text>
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
              <PageHeading eyebrow="Explicar · cinco tipos">Reacciones orgánicas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Combustión: libera energía; la de los alcanos mueve coches y centrales.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Sustitución: un átomo cambia por otro.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Adición: se rompe un enlace múltiple.</p>
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <p>Eliminación: se forma un enlace múltiple.</p>
                  </Reveal>
                  <Reveal at={4} beat={beat}>
                    <p>Condensación: dos moléculas se unen y sale una pequeña (agua). Así se forman ésteres, poliésteres y proteínas.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ejemplos de los cinco tipos de reacciones orgánicas">
                    {REACTIONS.slice(0, beat + 1).map((t, i) => (
                      <g key={t.k}>
                        <text x={150} y={60 + i * 52} textAnchor="end" fontSize={14} fill={C.derivative}>
                          {t.k}
                        </text>
                        <text x={164} y={60 + i * 52} fontSize={13} fill={C.ink}>
                          {t.ex}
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Ramifica el pentano</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El C₅H₁₂ tiene tres isómeros de cadena. Construye el que a 10 °C ya es gas.</p>
                <p className="nb-caption">Arrastra el punto del carril para acortar la cadena principal; los carbonos que sobran pasan a ser metilos. El termómetro marca su punto de ebullición.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: isómero del pentano que hierve por debajo de 10 grados">
                  <g transform="translate(-50 0)">
                    {state.n === 3 ? <Neopentane color={color} /> : <SkeletalChain n={state.n} groups={state.n === 4 ? [{ at: 2, label: "CH₃" }] : []} color={color} numbered={false} cy={120} />}
                  </g>
                  <text x={190} y={226} textAnchor="middle" fontSize={16} fill={solved ? C.tangent : C.derivative}>
                    {iso.name}
                  </text>
                  <rect x={404} y={Y(40)} width={16} height={250 - Y(40)} rx={8} fill="#fffef7" stroke={C.ink} />
                  <rect x={408} y={Y(iso.bp)} width={8} height={250 - Y(iso.bp)} fill={solved ? C.tangent : C.curve} />
                  <line x1={386} x2={420} y1={Y(LIMIT_C)} y2={Y(LIMIT_C)} stroke={C.ink} strokeDasharray="3 3" />
                  <text x={382} y={Y(LIMIT_C) + 4} textAnchor="end" fontSize={11} fill={C.ink}>
                    10 °C
                  </text>
                  <text x={412} y={Y(40) - 8} textAnchor="middle" fontSize={12} fill={C.ink}>
                    {celsius(iso.bp)}
                  </text>
                  <Rail x0={150} y={278} width={120} value={state.n} max={5} label="cadena principal" color={C.ink} onChange={(v) => setState((s) => { const n = Math.max(3, v); return s.n === n ? s : { n, checked: false }; })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
