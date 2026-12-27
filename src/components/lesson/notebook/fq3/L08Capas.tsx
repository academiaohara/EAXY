"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, curvedArrow } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Pieza } from "./instrumentos";
import { shells } from "../fq2/atomo";
import { GloboHelio, SalCristal } from "./materiales";
import { hsub } from "../svg-sub";

/** Física y Química 3.º ESO · 02 El átomo y el sistema periódico · 4. Distribución electrónica. */

/** Reto: colocar por capas los 15 electrones del fósforo (2 – 8 – 5). */
export const Z_P = 15;
export const CAPS = [2, 8, 8];

const r2 = (n: number) => Math.round(n * 100) / 100;

const fillSlots = (counts: number[]) => CAPS.map((cap, i) => Array.from({ length: cap }, (_, j) => j < counts[i]));
type State = { slots: boolean[][]; checked: boolean };
const INITIAL: State = { slots: fillSlots([2, 3, 0]), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State> & { k?: number[] };
  if (Array.isArray(s.slots) && s.slots.length === 3 && s.slots.every((row, i) =>
    Array.isArray(row) && row.length === CAPS[i] && row.every(v => typeof v === "boolean")))
    return { slots: s.slots, checked: s.checked === true };
  if (Array.isArray(s.k) && s.k.length === 3 && s.k.every((v, i) => Number.isInteger(v) && v >= 0 && v <= CAPS[i]))
    return { slots: fillSlots(s.k), checked: s.checked === true };
  return INITIAL;
};

/** «2 – 8 – 5»: capas ocupadas separadas por rayas. */
export const layout = (k: number[]) => k.filter((v, i) => v > 0 || k.slice(i + 1).some((w) => w > 0)).join(" – ") || "0";

export function checkShells(k: number[]) {
  const total = k.reduce((a, b) => a + b, 0);
  if (total !== Z_P) return { ok: false, message: `Has colocado ${total} electrones; el fósforo neutro tiene 15.` };
  if (k[0] < 2 || (k[2] > 0 && k[1] < 8))
    return { ok: false, message: "Están los 15, pero una capa interior no está llena. Los electrones ocupan primero la capa más cercana al núcleo: 2 en la 1.ª y 8 en la 2.ª." };
  return { ok: true, message: "Conseguido: 2 – 8 – 5. El fósforo tiene 5 electrones de valencia: tiende a ganar 3 para completar el octeto." };
}

/** Átomo con los electrones repartidos a mano por capas, destacando la última capa ocupada. */
function ShellAtom({
  cx,
  cy,
  k,
  label,
  scale = 1,
  valenceColor = C.point,
}: {
  cx: number;
  cy: number;
  k: number[];
  label: string;
  scale?: number;
  valenceColor?: string;
}) {
  let lastShell = -1;
  k.forEach((n, i) => {
    if (n > 0) lastShell = i;
  });
  return (
    <g pointerEvents="none">
      <circle cx={cx} cy={cy} r={r2(21 * scale)} fill={`${C.derivative}14`} />
      <circle cx={cx} cy={cy} r={r2(16 * scale)} fill={`${C.derivative}38`} stroke={C.derivative} strokeWidth={1.6} />
      <text x={cx} y={cy + 5} textAnchor="middle" fontSize={r2(14 * scale)} fontWeight={700} fill={C.ink}>
        {hsub(label)}
      </text>
      {k.map((n, s) => {
        const r = r2((40 + s * 30) * scale);
        const isVal = s === lastShell;
        const col = isVal ? valenceColor : C.curve;
        return (
          <g key={s}>
            <circle cx={cx} cy={cy} r={r} fill="none" stroke={isVal ? col : C.muted} strokeOpacity={isVal ? 0.65 : 0.75} strokeWidth={isVal ? 1.5 : 1.1} strokeDasharray="4 4" />
            {Array.from({ length: n }, (_, i) => {
              const a = (2 * Math.PI * i) / n - Math.PI / 2;
              const ex = r2(cx + r * Math.cos(a));
              const ey = r2(cy + r * Math.sin(a));
              return (
                <g key={i}>
                  <circle cx={ex} cy={ey} r={r2(5.2 * scale)} fill={col} stroke="#fffef7" strokeWidth={r2(1.1 * scale)} />
                  <circle cx={r2(ex - 1.5 * scale)} cy={r2(ey - 1.5 * scale)} r={r2(1.4 * scale)} fill="#ffffff" opacity={0.55} />
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
}

export default function L08Capas() {
  const [state, setState] = useNotebookState("fq3-08", INITIAL, validate);
  const k = state.slots.map(row => row.filter(Boolean).length);
  const result = state.checked ? checkShells(k) : null;
  const solved = result?.ok === true;
  const toggle = (layer: number, pos: number) => setState(s => ({
    slots: s.slots.map((row, i) => i !== layer ? row : row.map((v, j) => j === pos ? !v : v)),
    checked: false,
  }));

  const pages: NotebookPage[] = [
    {
      title: "Los electrones por capas",
      beats: 2,
      tutor: {
        say: ["Los electrones se colocan en capas alrededor del núcleo, empezando por la más cercana."],
        doubts: [{ id: "cuarta", label: "¿La 3.ª capa solo admite 8?", message: "Admite más, pero en los 20 primeros elementos, tras 8 electrones en la 3.ª se empieza la 4.ª." }],
      },
    },
    {
      title: "La regla del octeto",
      beats: 2,
      tutor: {
        say: ["Los gases nobles tienen la última capa completa y casi no reaccionan. Los demás átomos tienden a conseguirlo."],
        doubts: [{ id: "valencia", label: "¿Qué son los electrones de valencia?", message: "Los de la última capa. Son los que intervienen en las reacciones y los enlaces." }],
      },
    },
    {
      title: "Llena las capas del fósforo",
      done: solved,
      tutor: {
        say: ["El fósforo tiene Z = 15. Reparte sus electrones por capas."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Llena la 1.ª (2) y la 2.ª (8) antes de pasar a la 3.ª. Los que sobren de 15 van a la 3.ª." }],
      },
    },
  ];

  const valCallout = curvedArrow(326, 86, 286, 70, 248, 80, { size: 6.5 });
  const loseArrow = curvedArrow(176, 134, 198, 114, 212, 134, { size: 6.5 });
  const gainArrow = curvedArrow(268, 134, 282, 114, 304, 134, { size: 6.5 });
  const total = k.reduce((a, b) => a + b, 0);

  return (
    <Notebook lessonId="fq3-08" title="Distribución electrónica" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; de dentro afuera">Los electrones por capas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En los 20 primeros elementos se ocupan hasta 2 lugares en la primera capa, 8 en la segunda y 8 en la tercera antes de empezar la cuarta.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El sodio (Z = 11) queda 2 – 8 – 1; el cloro (Z = 17), 2 – 8 – 7.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Capas de electrones del sodio y del cloro">
                    {/* Banda de capacidades máximas */}
                    <g pointerEvents="none">
                      {[
                        { x: 42, txt: "1.ª capa: máx. 2" },
                        { x: 178, txt: "2.ª capa: máx. 8" },
                        { x: 314, txt: "3.ª capa: máx. 8" },
                      ].map((b) => (
                        <g key={b.txt}>
                          <rect x={b.x} y={14} width={124} height={26} rx={13} fill={`${C.curve}12`} stroke={C.curve} strokeOpacity={0.35} />
                          <text x={b.x + 62} y={31} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.curve}>
                            {b.txt}
                          </text>
                        </g>
                      ))}
                    </g>

                    {beat === 0 ? (
                      <>
                        <ShellAtom cx={240} cy={162} k={shells(11)} label="Na" scale={0.85} />
                        <g pointerEvents="none">
                          <path d={valCallout.arc} fill="none" stroke={C.point} strokeWidth={1.6} />
                          <path d={valCallout.head} fill={C.point} />
                          <text x={332} y={90} fontSize={12.5} fontWeight={600} fill={C.point}>
                            {hsub("1 e⁻ de valencia")}
                          </text>
                          <rect x={160} y={272} width={160} height={30} rx={15} fill={`${C.ink}0d`} stroke="#264e8238" />
                          <text x={240} y={292} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                            Na · 2 – 8 – 1
                          </text>
                        </g>
                      </>
                    ) : (
                      <>
                        <ShellAtom cx={125} cy={160} k={shells(11)} label="Na" scale={0.82} />
                        <ShellAtom cx={355} cy={160} k={shells(17)} label="Cl" scale={0.82} />
                        <g pointerEvents="none">
                          <rect x={42} y={272} width={166} height={30} rx={15} fill={`${C.point}14`} stroke={C.point} strokeOpacity={0.45} />
                          <text x={125} y={292} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                            2 – 8 – 1 (1 val.)
                          </text>
                          <rect x={272} y={272} width={166} height={30} rx={15} fill={`${C.point}14`} stroke={C.point} strokeOpacity={0.45} />
                          <text x={355} y={292} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                            2 – 8 – 7 (7 val.)
                          </text>
                        </g>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; ganar o perder hasta 8">La regla del octeto</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Muchos metales tienen 1, 2 o 3 electrones de valencia. Al <strong>perderlos</strong> forman cationes. El sodio pierde uno.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Algunos no metales con 5, 6 o 7 electrones de valencia pueden <strong>ganar</strong> los que les faltan hasta 8 y formar aniones. El cloro gana uno.</p>
                    <Note tone="green">Na⁺ y Cl⁻ quedan con 2 – 8 y 2 – 8 – 8, como los gases nobles neón y argón.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El sodio pierde un electrón y el cloro gana uno">
                    <g pointerEvents="none">
                      <rect x={14} y={22} width={202} height={276} rx={11} fill="#fffef7" stroke={C.derivative} strokeOpacity={0.4} strokeWidth={1.3} />
                      <ShellAtom cx={115} cy={146} k={shells(10)} label="Na⁺" scale={0.78} valenceColor={C.tangent} />
                      <path d={loseArrow.arc} fill="none" stroke={C.derivative} strokeWidth={1.6} />
                      <path d={loseArrow.head} fill={C.derivative} />
                      <text x={188} y={108} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                        {hsub("−1 e⁻")}
                      </text>
                      <rect x={30} y={254} width={170} height={30} rx={15} fill={`${C.derivative}14`} />
                      <text x={115} y={274} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.derivative}>
                        pierde 1 → 2 – 8 (Ne)
                      </text>
                    </g>

                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <GloboHelio x={240} y={56} w={32} h={42} />
                        <SalCristal x={240} y={248} w={40} />
                        <rect x={264} y={22} width={202} height={276} rx={11} fill="#fffef7" stroke={C.curve} strokeOpacity={0.4} strokeWidth={1.3} />
                        <ShellAtom cx={365} cy={146} k={shells(18)} label="Cl⁻" scale={0.78} valenceColor={C.tangent} />
                        <path d={gainArrow.arc} fill="none" stroke={C.curve} strokeWidth={1.6} />
                        <path d={gainArrow.head} fill={C.curve} />
                        <text x={290} y={108} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.curve}>
                          {hsub("+1 e⁻")}
                        </text>
                        <rect x={280} y={254} width={170} height={30} rx={15} fill={`${C.curve}14`} />
                        <text x={365} y={274} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.curve}>
                          gana 1 → 2 – 8 – 8 (Ar)
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const col = solved ? C.tangent : C.ink;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Llena las capas del fósforo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El fósforo tiene Z = 15. Reparte sus 15 electrones entre las tres primeras capas.</p>
                <p className="nb-caption">Pulsa un hueco de la capa para colocar un electrón. Pulsa un electrón para retirarlo. Las tres capas deben sumar 15.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: distribución electrónica del fósforo">
                  <circle cx={155} cy={160} r={25} fill="#ffead5" stroke={C.derivative} strokeWidth={2} />
                  <text x={155} y={167} fontSize={21} textAnchor="middle" fontWeight={700} fill={C.ink}>P</text>
                  {state.slots.map((row, i) => {
                    const r = 51 + i * 38;
                    const color = i === 2 ? (solved ? C.tangent : C.point) : C.curve;
                    return (
                      <g key={i}>
                        <circle cx={155} cy={160} r={r} fill="none" stroke={color} strokeOpacity={0.55} strokeWidth={1.6} />
                        {row.map((occupied, j) => {
                          const angle = 2 * Math.PI * j / row.length - Math.PI / 2;
                          return (
                            <g key={j} transform={`translate(${r2(155+r*Math.cos(angle))} ${r2(160+r*Math.sin(angle))})`}>
                              <Pieza label={`Capa ${i+1}, posición ${j+1}`} pressed={occupied} onPress={() => toggle(i,j)}>
                                <circle r={18} fill="transparent" />
                                <circle r={12} fill={occupied ? color : "white"} stroke={color} strokeWidth={1.7} strokeDasharray={occupied ? undefined : "3 3"} />
                                {occupied && <path d="M-5 0 H5" stroke="white" strokeWidth={2.5} strokeLinecap="round" />}
                              </Pieza>
                            </g>
                          );
                        })}
                      </g>
                    );
                  })}
                  <g transform="translate(316 48)">
                    <rect width={152} height={224} rx={14} fill="#f3f8fc" stroke="#bccfdf" />
                    <text x={76} y={35} textAnchor="middle" fontSize={21} fontWeight={700} fill={col}>{layout(k)}</text>
                    {k.map((n,i) => (
                      <g key={i} transform={`translate(14 ${62 + 39*i})`}>
                        <text y={9} fontSize={13} fill={C.ink}>{i+1}.ª capa</text>
                        <text x={124} y={9} textAnchor="end" fontSize={14} fontWeight={700} fill={C.ink}>{n} / {CAPS[i]}</text>
                        <path d="M0 21 H124" stroke="#cadbe9" />
                      </g>
                    ))}
                    <text x={76} y={202} textAnchor="middle" fill={total === Z_P ? C.tangent : C.ink} fontSize={14}>{total} de 15 electrones</text>
                  </g>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
