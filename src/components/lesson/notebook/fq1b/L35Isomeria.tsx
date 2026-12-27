"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";
import { SkeletalChain } from "./cadena";
import { hsub } from "../svg-sub";
import { CocheCombustionSketch } from "./tema8-sketches";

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
  const c = { x: 184, y: 124 };
  const arms = [
    { x: 132, y: 124 },
    { x: 236, y: 124 },
    { x: 184, y: 74 },
    { x: 184, y: 174 },
  ];
  return (
    <g>
      {arms.map((a) => (
        <g key={`${a.x}-${a.y}`}>
          <line x1={c.x} y1={c.y} x2={a.x} y2={a.y} stroke={color} strokeWidth={2.8} strokeLinecap="round" />
          <circle cx={a.x} cy={a.y} r={5} fill="#fffef7" stroke={color} strokeWidth={2} />
        </g>
      ))}
      <circle cx={c.x} cy={c.y} r={5.5} fill="#fffef7" stroke={color} strokeWidth={2.2} />
      <circle cx={c.x} cy={c.y} r={2} fill={color} />
    </g>
  );
}

function IsomerMini({ kind }: { kind: "cadena" | "posicion" | "funcion" | "geometrica" }) {
  if (kind === "cadena") {
    return (
      <g>
        <line x1={352} y1={18} x2={428} y2={18} stroke={C.ink} strokeWidth={2} />
        <line x1={356} y1={34} x2={414} y2={34} stroke={C.derivative} strokeWidth={2} />
        <line x1={385} y1={34} x2={385} y2={44} stroke={C.derivative} strokeWidth={2} />
      </g>
    );
  }
  if (kind === "posicion") {
    return (
      <g>
        <line x1={352} y1={22} x2={416} y2={22} stroke={C.ink} strokeWidth={2} />
        <circle cx={352} cy={22} r={4} fill={C.curve} />
        <line x1={352} y1={38} x2={416} y2={38} stroke={C.ink} strokeWidth={2} />
        <circle cx={384} cy={38} r={4} fill={C.curve} />
      </g>
    );
  }
  if (kind === "funcion") {
    return (
      <g>
        <rect x={346} y={14} width={44} height={22} rx={6} fill={`${C.tangent}1e`} stroke={C.tangent} />
        <text x={368} y={29} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.tangent}>
          –OH
        </text>
        <rect x={396} y={14} width={44} height={22} rx={6} fill={`${C.derivative}1e`} stroke={C.derivative} />
        <text x={418} y={29} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.derivative}>
          –O–
        </text>
      </g>
    );
  }
  return (
    <g>
      <line x1={358} y1={26} x2={422} y2={26} stroke={C.ink} strokeWidth={2.2} />
      <line x1={368} y1={26} x2={358} y2={14} stroke={C.curve} strokeWidth={2} />
      <line x1={412} y1={26} x2={422} y2={14} stroke={C.curve} strokeWidth={2} />
      <text x={390} y={44} textAnchor="middle" fontSize={9.5} fill={C.muted}>
        cis / trans
      </text>
    </g>
  );
}

const KINDS = [
  { kind: "cadena" as const, k: "de cadena", ex: "butano y metilpropano", tone: C.derivative },
  { kind: "posicion" as const, k: "de posición", ex: "propan-1-ol y propan-2-ol", tone: C.curve },
  { kind: "funcion" as const, k: "de función", ex: "etanol y dimetiléter (C₂H₆O)", tone: C.tangent },
  { kind: "geometrica" as const, k: "geométrica", ex: "cis- y trans-but-2-eno", tone: C.secant },
];

const REACTIONS = [
  { k: "combustión", ex: "CH₄ + 2 O₂ → CO₂ + 2 H₂O", tag: "+ calor", tone: C.curve },
  { k: "sustitución", ex: "CH₄ + Cl₂ → CH₃Cl + HCl", tag: "cambia átomo", tone: C.derivative },
  { k: "adición", ex: "CH₂=CH₂ + H₂O → CH₃CH₂OH", tag: "rompe π", tone: C.tangent },
  { k: "eliminación", ex: "CH₃CH₂OH → CH₂=CH₂ + H₂O", tag: "forma π", tone: C.secant },
  { k: "condensación", ex: "ácido + alcohol → éster + H₂O", tag: "polímeros", tone: C.point },
];

export default function L35Isomeria() {
  const [state, setState] = useNotebookState("fq1b-35", INITIAL, validate);
  const result = state.checked ? checkIsomer(state.n) : null;
  const solved = result?.ok === true;
  const iso = ISOMERS[state.n];
  const isGas = iso.bp < LIMIT_C;
  const Y = (t: number) => 210 - t * 3.4;
  const color = solved ? C.tangent : C.ink;
  const contour = state.n === 5 ? { rx: 146, ry: 42 } : state.n === 4 ? { rx: 118, ry: 48 } : { rx: 72, ry: 66 };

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
    <Notebook lessonId="fq1b-35" title="Isomería, reacciones y aplicaciones" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; misma fórmula, otra molécula">Tipos de isomería</PageHeading>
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
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={250} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={153} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Misma fórmula, distinta estructura
                    </text>
                    {KINDS.slice(0, beat + 1).map((t, i) => {
                      const y0 = 58 + i * 60;
                      return (
                        <g key={t.k} transform={`translate(0, ${y0})`}>
                          <rect x={26} y={0} width={428} height={52} rx={10} fill="#fffef7" stroke={`${t.tone}66`} />
                          <rect x={34} y={9} width={7} height={34} rx={3.5} fill={t.tone} />
                          <text x={50} y={23} fontSize={14} fontWeight={700} fill={t.tone}>
                            {t.k}
                          </text>
                          <text x={50} y={42} fontSize={12} fill={C.ink}>
                            {hsub(t.ex)}
                          </text>
                          <IsomerMini kind={t.kind} />
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cinco tipos">Reacciones orgánicas</PageHeading>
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
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={236} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={146} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Cinco reacciones clave
                    </text>
                    <CocheCombustionSketch x={428} y={38} w={44} />
                    {REACTIONS.slice(0, beat + 1).map((t, i) => {
                      const y0 = 56 + i * 48;
                      return (
                        <g key={t.k} transform={`translate(0, ${y0})`}>
                          <rect x={26} y={0} width={428} height={41} rx={9} fill="#fffef7" stroke={`${t.tone}66`} />
                          <rect x={33} y={7} width={104} height={27} rx={7} fill={`${t.tone}1c`} stroke={`${t.tone}55`} />
                          <text x={85} y={24.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={t.tone}>
                            {t.k}
                          </text>
                          <text x={148} y={25} fontSize={12} fill={C.ink}>
                            {hsub(t.ex)}
                          </text>
                          <rect x={384} y={9} width={64} height={22} rx={6} fill="#faf6ec" stroke="#ddd0b8" />
                          <text x={416} y={23.5} textAnchor="middle" fontSize={10} fontWeight={600} fill={C.muted}>
                            {t.tag}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ramifica el pentano</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El C₅H₁₂ tiene tres isómeros de cadena. Construye el que a 10 °C ya es gas.</p>
                <p className="nb-caption">Arrastra el punto del carril para acortar la cadena principal; los carbonos que sobran pasan a ser metilos. El termómetro marca su punto de ebullición.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: isómero del pentano que hierve por debajo de 10 grados">
                  <rect x={14} y={8} width={452} height={236} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                  <rect x={24} y={16} width={144} height={22} rx={8} fill="#efe6d2" stroke="#c8b896" />
                  <text x={96} y={31} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                    {hsub("Isómero de C₅H₁₂")}
                  </text>
                  <rect x={180} y={16} width={164} height={22} rx={8} fill={isGas ? `${C.tangent}22` : `${C.curve}18`} stroke={isGas ? C.tangent : C.curve} />
                  <text x={262} y={31} textAnchor="middle" fontSize={11} fontWeight={700} fill={isGas ? C.tangent : C.curve}>
                    {isGas ? "GAS a 10 °C" : "LÍQUIDO a 10 °C"}
                  </text>
                  <ellipse cx={184} cy={124} rx={contour.rx} ry={contour.ry} fill="#fffef7" stroke={solved ? C.tangent : C.muted} strokeDasharray="4 3" strokeWidth={1.5} />
                  {state.n === 3 ? (
                    <Neopentane color={color} />
                  ) : (
                    <SkeletalChain
                      n={state.n}
                      groups={state.n === 4 ? [{ at: 2, label: "CH₃" }] : []}
                      color={color}
                      numbered={false}
                      cx={184}
                      cy={124}
                      step={52}
                    />
                  )}
                  <rect x={30} y={200} width={308} height={36} rx={9} fill="#fffef7" stroke={solved ? C.tangent : `${C.derivative}66`} />
                  <text x={184} y={222} textAnchor="middle" fontSize={14} fontWeight={700} fill={solved ? C.tangent : C.derivative}>
                    {`${iso.name} · ${state.n === 3 ? "forma compacta" : state.n === 4 ? "contacto medio" : "mayor contacto"}`}
                  </text>

                  <rect x={354} y={16} width={102} height={220} rx={10} fill="#fffef7" stroke="#ddd0b8" />
                  {[0, 10, 20, 30, 40].map((t) => (
                    <g key={t}>
                      <line x1={398} x2={410} y1={Y(t)} y2={Y(t)} stroke={t === LIMIT_C ? C.ink : C.muted} strokeDasharray={t === LIMIT_C ? "3 2" : undefined} />
                      <text x={393} y={Y(t) + 3.5} textAnchor="end" fontSize={10} fontWeight={t === LIMIT_C ? 700 : 400} fill={t === LIMIT_C ? C.ink : C.muted}>
                        {`${t}°`}
                      </text>
                    </g>
                  ))}
                  <rect x={414} y={66} width={16} height={152} rx={8} fill="#faf6ec" stroke={C.ink} strokeWidth={1.5} />
                  <rect x={418} y={Y(iso.bp)} width={8} height={Math.max(4, 218 - Y(iso.bp))} rx={4} fill={solved ? C.tangent : C.curve} />
                  <circle cx={422} cy={220} r={10} fill={solved ? C.tangent : C.curve} stroke={C.ink} strokeWidth={1.5} />
                  <text x={405} y={48} textAnchor="middle" fontSize={13} fontWeight={700} fill={solved ? C.tangent : C.curve}>
                    {celsius(iso.bp)}
                  </text>

                  <Rail x0={150} y={280} width={120} value={state.n} max={5} label="cadena principal" color={C.ink} onChange={(v) => setState((s) => { const n = Math.max(3, v); return s.n === n ? s : { n, checked: false }; })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
