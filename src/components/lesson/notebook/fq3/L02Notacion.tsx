"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, curvedArrow } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { pow10 } from "./ciencia";
import { Atomo, Persona, Tierra } from "./instrumentos";
import { hsub } from "../svg-sub";

/** Física y Química 3.º ESO · 01 El trabajo científico · 2. Notación científica y órdenes de magnitud. */

/** Reto: colocar en la escala de potencias de 10 un átomo (10⁻¹⁰ m) y el diámetro de la Tierra (≈ 1,27 · 10⁷ m). */
export const ATOM = -10;
export const EARTH = 7;

type State = { atom: number; earth: number; checked: boolean };
const INITIAL: State = { atom: -3, earth: 2, checked: false };
const inRange = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v) && v >= -10 && v <= 10;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { atom: inRange(s.atom) ? s.atom : INITIAL.atom, earth: inRange(s.earth) ? s.earth : INITIAL.earth, checked: s.checked === true };
};

/** Mantisa y exponente de un número positivo en notación científica. */
export function scientific(value: number) {
  const exp = Math.floor(Math.log10(value) + 1e-12);
  return { mant: Math.round((value / 10 ** exp) * 1000) / 1000, exp };
}

export function checkScale(atom: number, earth: number) {
  if (atom === ATOM && earth === EARTH)
    return { ok: true, message: `Conseguido: el átomo está en ${pow10(-10)} m y la Tierra en ${pow10(7)} m. Entre los dos hay 17 órdenes de magnitud.` };
  const notes = [
    atom !== ATOM && `El átomo no está en ${pow10(atom)} m: cuenta cuántos lugares hay que mover la coma de 0,000 000 000 1 para que quede un 1 delante.`,
    earth !== EARTH && `La Tierra no está en ${pow10(earth)} m: en 12 700 000, cuenta las cifras que quedan detrás del 1.`,
  ].filter(Boolean);
  return { ok: false, message: notes.join(" ") };
}

/** Eje de potencias de 10, de 10⁻¹⁰ a 10¹⁰ m. */
const AX = (e: number) => 50 + (e + 10) * 19;
const AY = 165;

const BIG_DIGITS = ["3", "0", "0", "0", "0", "0", "0", "0", "0"];
const SMALL_DIGITS = ["0", "0", "0", "0", "0", "0", "4"];

export default function L02Notacion() {
  const [state, setState] = useNotebookState("fq3-02", INITIAL, validate);
  const result = state.checked ? checkScale(state.atom, state.earth) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Números muy grandes y muy pequeños",
      beats: 2,
      tutor: {
        say: ["La notación científica escribe un número como a · 10ⁿ, con a entre 1 y 10."],
        doubts: [{ id: "orden", label: "¿Qué es el orden de magnitud?", message: "La potencia de 10 del número. Cada unidad más en el exponente es un número diez veces mayor." }],
      },
    },
    {
      title: "Operar con potencias de 10",
      beats: 3,
      tutor: {
        say: ["Para multiplicar se suman los exponentes; para dividir, se restan."],
        doubts: [{ id: "por-que", label: "¿Por qué se suman?", message: "10⁴ · 10³ son cuatro dieces por tres dieces: siete dieces en total, 10⁷." }],
      },
    },
    {
      title: "Del átomo a la Tierra",
      done: solved,
      tutor: {
        say: ["Coloca en la escala de tamaños un átomo y el diámetro de la Tierra, cada uno en su orden de magnitud."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Escribe los dos tamaños en notación científica. El exponente de 10 es su posición en la escala." }],
      },
    },
  ];

  const bigArrow = curvedArrow(352, 86, 212, 134, 71, 86, { size: 7.5 });
  const smallArrow = curvedArrow(71, 236, 178, 284, 285, 236, { size: 7.5 });
  const normTopArrow = curvedArrow(170, 250, 200, 234, 234, 250, { size: 6.5 });
  const normBotArrow = curvedArrow(258, 286, 290, 302, 322, 286, { size: 6.5 });

  const txEarth = Math.max(84, Math.min(396, AX(state.earth)));
  const txAtom = Math.max(84, Math.min(396, AX(state.atom)));

  return (
    <Notebook lessonId="fq3-02" title="Notación científica y órdenes de magnitud" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; a; 10ⁿ">Números muy grandes y muy pequeños</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si el número es grande, n es positivo: la coma se mueve a la izquierda.</p>
                    <Formula tex="300\,000\,000 = 3 \cdot 10^{8}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si es pequeño, n es negativo: la coma se mueve a la derecha.</p>
                    <Formula tex="0{,}000\,004 = 4 \cdot 10^{-6}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La coma se mueve tantos lugares como indica el exponente">
                    {/* Número grande */}
                    <g pointerEvents="none">
                      <text x={36} y={24} fontSize={12.5} fill={C.curve}>
                        Número grande: coma hacia la izquierda
                      </text>
                      {BIG_DIGITS.map((d, i) => (
                        <g key={`b${i}`}>
                          <rect x={36 + i * 35} y={34} width={32} height={38} rx={5} fill={i === 0 ? `${C.curve}1c` : "#fffef7"} stroke={C.curve} strokeOpacity={i === 0 ? 0.9 : 0.4} />
                          <text x={52 + i * 35} y={60} textAnchor="middle" fontSize={19} fontWeight={i === 0 ? 700 : 500} fill={C.ink}>
                            {d}
                          </text>
                        </g>
                      ))}
                      <text x={352} y={76} textAnchor="middle" fontSize={22} fill={C.muted} opacity={0.55}>
                        ,
                      </text>
                      <text x={69.5} y={77} textAnchor="middle" fontSize={26} fontWeight={700} fill={C.derivative}>
                        ,
                      </text>
                      <path d={bigArrow.arc} fill="none" stroke={C.curve} strokeWidth={1.8} />
                      <path d={bigArrow.head} fill={C.curve} />
                      <text x={212} y={136} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.curve}>
                        {hsub("8 lugares → 3 · 10⁸")}
                      </text>
                      <Tierra x={420} y={56} w={50} />
                    </g>

                    {/* Número pequeño */}
                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <line x1={32} y1={154} x2={448} y2={154} stroke="#e3e5f3" strokeWidth={1.3} />
                        <text x={36} y={176} fontSize={12.5} fill={C.derivative}>
                          Número pequeño: coma hacia la derecha
                        </text>
                        {SMALL_DIGITS.map((d, i) => (
                          <g key={`s${i}`}>
                            <rect x={36 + i * 35} y={186} width={32} height={38} rx={5} fill={i === 6 ? `${C.derivative}1c` : "#fffef7"} stroke={C.derivative} strokeOpacity={i === 6 ? 0.9 : 0.4} />
                            <text x={52 + i * 35} y={212} textAnchor="middle" fontSize={19} fontWeight={i === 6 ? 700 : 500} fill={C.ink}>
                              {d}
                            </text>
                          </g>
                        ))}
                        <text x={69.5} y={228} textAnchor="middle" fontSize={22} fill={C.muted} opacity={0.55}>
                          ,
                        </text>
                        <text x={281} y={229} textAnchor="middle" fontSize={26} fontWeight={700} fill={C.derivative}>
                          ,
                        </text>
                        <path d={smallArrow.arc} fill="none" stroke={C.derivative} strokeWidth={1.8} />
                        <path d={smallArrow.head} fill={C.derivative} />
                        <text x={178} y={292} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.derivative}>
                          {hsub("6 lugares → 4 · 10⁻⁶")}
                        </text>
                        <Atomo x={420} y={208} w={50} />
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
              <PageHeading eyebrow="Explicar; sumar y restar exponentes">Operar con potencias de 10</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="(3 \cdot 10^{4}) \cdot (2 \cdot 10^{3}) = 6 \cdot 10^{7}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="(8 \cdot 10^{6}) : (4 \cdot 10^{2}) = 2 \cdot 10^{4}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si la mantisa pasa de 10, se ajusta:</p>
                    <Formula tex="12 \cdot 10^{5} = 1{,}2 \cdot 10^{6}" />
                    <Note tone="blue">La mantisa siempre queda entre 1 y 10.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Exponentes que se suman y se restan">
                    {/* Producto */}
                    <g pointerEvents="none">
                      <rect x={24} y={16} width={432} height={86} rx={10} fill={`${C.curve}0e`} stroke={C.curve} strokeOpacity={0.45} strokeWidth={1.4} />
                      <text x={40} y={38} fontSize={12} fontWeight={600} fill={C.muted}>
                        Multiplicar: mantisas y exponentes por separado
                      </text>
                      <rect x={40} y={50} width={104} height={36} rx={7} fill="#fffef7" stroke={C.curve} strokeOpacity={0.35} />
                      <text x={92} y={73} textAnchor="middle" fontSize={15.5} fontWeight={600} fill={C.ink}>
                        3 · 2 = 6
                      </text>
                      <rect x={156} y={50} width={166} height={36} rx={7} fill="#fffef7" stroke={C.curve} strokeOpacity={0.35} />
                      <text x={239} y={73} textAnchor="middle" fontSize={15.5} fontWeight={600} fill={C.curve}>
                        {hsub("10⁴ · 10³ = 10⁴⁺³ = 10⁷")}
                      </text>
                      <rect x={338} y={50} width={102} height={36} rx={18} fill={`${C.curve}1f`} stroke={C.curve} strokeWidth={1.4} />
                      <text x={389} y={73} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.curve}>
                        {hsub("6 · 10⁷")}
                      </text>
                    </g>

                    {/* Cociente */}
                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <rect x={24} y={114} width={432} height={86} rx={10} fill={`${C.derivative}0e`} stroke={C.derivative} strokeOpacity={0.45} strokeWidth={1.4} />
                        <text x={40} y={136} fontSize={12} fontWeight={600} fill={C.muted}>
                          Dividir: se dividen las mantisas y se restan exponentes
                        </text>
                        <rect x={40} y={148} width={104} height={36} rx={7} fill="#fffef7" stroke={C.derivative} strokeOpacity={0.35} />
                        <text x={92} y={171} textAnchor="middle" fontSize={15.5} fontWeight={600} fill={C.ink}>
                          8 : 4 = 2
                        </text>
                        <rect x={156} y={148} width={166} height={36} rx={7} fill="#fffef7" stroke={C.derivative} strokeOpacity={0.35} />
                        <text x={239} y={171} textAnchor="middle" fontSize={15.5} fontWeight={600} fill={C.derivative}>
                          {hsub("10⁶ : 10² = 10⁶⁻² = 10⁴")}
                        </text>
                        <rect x={338} y={148} width={102} height={36} rx={18} fill={`${C.derivative}1f`} stroke={C.derivative} strokeWidth={1.4} />
                        <text x={389} y={171} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.derivative}>
                          {hsub("2 · 10⁴")}
                        </text>
                      </g>
                    )}

                    {/* Ajuste de mantisa */}
                    {beat >= 2 && (
                      <g pointerEvents="none">
                        <rect x={24} y={212} width={432} height={92} rx={10} fill={`${C.tangent}0e`} stroke={C.tangent} strokeOpacity={0.5} strokeWidth={1.4} />
                        <text x={40} y={234} fontSize={12} fontWeight={600} fill={C.muted}>
                          Normalizar: compensar la mantisa y el exponente
                        </text>
                        <text x={82} y={272} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.ink}>
                          {hsub("12 · 10⁵")}
                        </text>
                        <text x={132} y={272} textAnchor="middle" fontSize={17} fill={C.muted}>
                          =
                        </text>
                        <text x={164} y={272} textAnchor="middle" fontSize={16.5} fontWeight={600} fill={C.ink}>
                          12
                        </text>
                        <path d={normTopArrow.arc} fill="none" stroke={C.curve} strokeWidth={1.5} />
                        <path d={normTopArrow.head} fill={C.curve} />
                        <text x={202} y={236} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.curve}>
                          ÷ 10
                        </text>
                        <text x={246} y={272} textAnchor="middle" fontSize={16.5} fontWeight={700} fill={C.tangent}>
                          1,2
                        </text>
                        <text x={268} y={272} textAnchor="middle" fontSize={16.5} fill={C.ink}>
                          ·
                        </text>
                        <text x={294} y={272} textAnchor="middle" fontSize={16.5} fontWeight={600} fill={C.ink}>
                          {hsub("10⁵")}
                        </text>
                        <path d={normBotArrow.arc} fill="none" stroke={C.tangent} strokeWidth={1.5} />
                        <path d={normBotArrow.head} fill={C.tangent} />
                        <text x={290} y={299} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.tangent}>
                          × 10
                        </text>
                        <rect x={338} y={248} width={102} height={36} rx={18} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={1.5} />
                        <text x={389} y={271} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.tangent}>
                          {hsub("1,2 · 10⁶")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Del átomo a la Tierra</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un átomo mide unos 0,000 000 000 1 m. La Tierra tiene un diámetro de unos 12 700 000 m. Coloca cada uno en su orden de magnitud.</p>
                <p className="nb-caption">Arrastra la Tierra y el átomo hasta su marca. Cada salto a la derecha multiplica el tamaño por diez.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: escala de tamaños en potencias de 10">
                  <g pointerEvents="none">
                    <rect x={36} y={148} width={204} height={34} rx={6} fill={C.derivative} fillOpacity={0.06} />
                    <rect x={240} y={148} width={204} height={34} rx={6} fill={C.curve} fillOpacity={0.06} />
                    <text x={44} y={142} fontSize={10.5} fill={C.muted}>
                      microscópico
                    </text>
                    <text x={436} y={142} textAnchor="end" fontSize={10.5} fill={C.muted}>
                      astronómico
                    </text>
                  </g>

                  <line x1={AX(-10)} x2={AX(10)} y1={AY} y2={AY} stroke={C.ink} strokeWidth={1.6} pointerEvents="none" />
                  {Array.from({ length: 21 }, (_, i) => i - 10).map((e) => (
                    <g key={e} pointerEvents="none">
                      <line x1={AX(e)} x2={AX(e)} y1={AY - (e % 5 === 0 ? 8 : 4)} y2={AY + (e % 5 === 0 ? 8 : 4)} stroke={C.ink} />
                      {e % 5 === 0 && (
                        <text x={AX(e)} y={AY + 24} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                          {hsub(e === 0 ? "1 m" : `${pow10(e)} m`)}
                        </text>
                      )}
                    </g>
                  ))}

                  <Persona x={AX(0)} y={136} w={26} h={34} />
                  <circle cx={AX(0)} cy={AY} r={4.5} fill={C.muted} pointerEvents="none" />


                  <line x1={AX(state.earth)} x2={AX(state.earth)} y1={AY} y2={92} stroke={solved ? C.tangent : C.curve} strokeDasharray="4 4" pointerEvents="none" />
                  <Tierra x={AX(state.earth)} y={52} w={46} />
                  <text x={txEarth} y={22} textAnchor="middle" fontSize={13} fontWeight={600} fill={solved ? C.tangent : C.curve} pointerEvents="none">
                    {hsub(`Tierra · ${pow10(state.earth)} m`)}
                  </text>

                  <line x1={AX(state.atom)} x2={AX(state.atom)} y1={AY} y2={228} stroke={solved ? C.tangent : C.derivative} strokeDasharray="4 4" pointerEvents="none" />
                  <Atomo x={AX(state.atom)} y={268} w={46} />
                  <text x={txAtom} y={308} textAnchor="middle" fontSize={13} fontWeight={600} fill={solved ? C.tangent : C.derivative} pointerEvents="none">
                    {hsub(`átomo · ${pow10(state.atom)} m`)}
                  </text>

                  <DraggablePoint
                    x={AX(state.earth)}
                    y={92}
                    hitArea={{ x: AX(state.earth) - 25, y: 28, width: 50, height: 66 }}
                    label={`Tierra en ${pow10(state.earth)} m`}
                    color={C.curve}
                    step={19}
                    onMove={(mx) => {
                      const earth = Math.max(-10, Math.min(10, Math.round((mx - AX(-10)) / 19) - 10));
                      setState((s) => (s.earth === earth ? s : { ...s, earth, checked: false }));
                    }}
                  />
                  <DraggablePoint
                    x={AX(state.atom)}
                    y={228}
                    hitArea={{ x: AX(state.atom) - 25, y: 226, width: 50, height: 66 }}
                    label={`Átomo en ${pow10(state.atom)} m`}
                    color={C.derivative}
                    step={19}
                    onMove={(mx) => {
                      const atom = Math.max(-10, Math.min(10, Math.round((mx - AX(-10)) / 19) - 10));
                      setState((s) => (s.atom === atom ? s : { ...s, atom, checked: false }));
                    }}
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
