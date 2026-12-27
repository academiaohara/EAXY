"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { SvgToggle } from "../fis2b/ondas";
import { num } from "../fq2/movimiento";
import { hund } from "../fq4/L04Configuracion";
import { BoxRow, type BoxState } from "./cajas";

/** Química 2.º Bachillerato · 2 Sistema periódico · 3. Afinidad electrónica y electronegatividad. */

/** Periodo 2: energía desprendida al captar un electrón (kJ/mol; negativa si hay que aportarla), electronegatividad de Pauling y electrones 2s/2p. */
export const PERIOD2 = [
  { sym: "Li", ae: 60, en: 0.98, s: 1, p: 0, metal: true },
  { sym: "Be", ae: -48, en: 1.57, s: 2, p: 0, metal: true },
  { sym: "B", ae: 27, en: 2.04, s: 2, p: 1, metal: false },
  { sym: "C", ae: 122, en: 2.55, s: 2, p: 2, metal: false },
  { sym: "N", ae: -7, en: 3.04, s: 2, p: 3, metal: false },
  { sym: "O", ae: 141, en: 3.44, s: 2, p: 4, metal: false },
  { sym: "F", ae: 328, en: 3.98, s: 2, p: 5, metal: false },
] as const;

/** Reto: el no metal del periodo 2 que no desprende energía al captar un electrón → N (2p³ semilleno). */
export const TARGET = 4;

type State = { i: number; checked: boolean };
const INITIAL: State = { i: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.i === "number" && Number.isInteger(s.i) && s.i >= 0 && s.i < PERIOD2.length;
  return { i: ok ? (s.i as number) : 0, checked: s.checked === true };
};

export function checkAffinity(i: number) {
  const e = PERIOD2[i];
  if (i === TARGET)
    return { ok: true, message: "Conseguido: el nitrógeno. Su 2p³ está semilleno, con un electrón en cada orbital; el nuevo tendría que emparejarse y la repulsión se come la atracción del núcleo. El carbono, en cambio, gana un 2p³ estable y desprende 122 kJ/mol." };
  if (e.ae <= 0) return { ok: false, message: `El ${e.sym} tampoco desprende energía (su 2s está lleno), pero es un metal. Busca el no metal.` };
  return { ok: false, message: `El ${e.sym} desprende ${e.ae} kJ/mol al captar el electrón: no es el que buscas.` };
}

const toBoxes = (n: number, orbitals: number) => hund(n, orbitals).map((k) => (k === 2 ? 3 : k === 1 ? 1 : 0)) as BoxState[];

export default function L07Afinidad() {
  const [state, setState] = useNotebookState("qui2b-07", INITIAL, validate);
  const result = state.checked ? checkAffinity(state.i) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;
  const el = PERIOD2[state.i];
  const s2 = el.s < 2 ? el.s + 1 : 2;
  const p2 = el.s < 2 ? el.p : el.p + 1;

  const pages: NotebookPage[] = [
    {
      title: "Afinidad electrónica",
      beats: 3,
      tutor: {
        say: ["La afinidad electrónica es la energía que se desprende cuando un átomo gaseoso capta un electrón."],
        doubts: [{ id: "signo", label: "¿Por qué unos libros la dan negativa?", message: "Depende del convenio. Como variación de energía del átomo, captar un electrón y desprender energía es ΔH < 0. Aquí se representa la energía desprendida, para que «más alto» signifique «capta con más gusto»." }],
      },
    },
    {
      title: "Electronegatividad",
      beats: 3,
      tutor: {
        say: ["La electronegatividad no es una energía: mide cuánto atrae un átomo los electrones de un enlace."],
        doubts: [{ id: "mulliken", label: "¿Cómo se relaciona con lo anterior?", message: "Mulliken la definió como la media de la energía de ionización y la afinidad electrónica: un átomo que retiene bien sus electrones y capta con facilidad otros atrae mucho los del enlace." }],
      },
    },
    {
      title: "El que no quiere el electrón",
      done: solved,
      tutor: {
        say: ["Pasa por los elementos del periodo 2 y encuentra el no metal que no desprende energía al captar un electrón."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Fíjate en las cajas 2p: busca el caso en que el electrón nuevo tiene que emparejarse en una subcapa que estaba semillena." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-07" title="Afinidad electrónica y electronegatividad" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; captar un electrón">Afinidad electrónica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="X(g) + e^- \to X^-(g)" />
                    <p>Si se desprende mucha energía, el anión es estable: el átomo «quiere» el electrón.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Crece hacia la derecha del periodo, hasta los halógenos: al flúor le falta un electrón para cerrar su capa.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La tendencia tiene huecos: el Be y el N no desprenden energía.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Energía desprendida al captar un electrón en el periodo 2">
                    <line x1={50} y1={210} x2={450} y2={210} stroke={C.muted} />
                    {PERIOD2.map((e, i) => {
                      const h = e.ae * 0.5;
                      const odd = e.ae <= 0;
                      return (
                        <g key={e.sym}>
                          <rect x={72 + i * 54} y={h >= 0 ? 210 - h : 210} width={30} height={Math.abs(h)} fill={beat >= 2 && odd ? C.curve : beat >= 1 && i === 6 ? C.tangent : `${C.point}aa`} />
                          <text x={87 + i * 54} y={h >= 0 ? 204 - h : 230 - h} textAnchor="middle" fontSize={10} fill={C.ink}>{e.ae}</text>
                          <text x={87 + i * 54} y={270} textAnchor="middle" fontSize={13} fill={C.ink}>{e.sym}</text>
                        </g>
                      );
                    })}
                    <text x={50} y={30} fontSize={10} fill={C.muted}>energía desprendida (kJ/mol)</text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explorar; escala de Pauling">Electronegatividad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Pauling fijó el flúor en 3,98, el más electronegativo. Aumenta hacia la derecha y hacia arriba de la tabla.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La diferencia de electronegatividad de dos átomos predice el tipo de enlace:</p>
                    <Formula tex="\Delta EN \gtrsim 1{,}7 \Rightarrow \text{iónico};\quad 0{,}4 < \Delta EN < 1{,}7 \Rightarrow \text{covalente polar}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">El LiF (ΔEN = 3,0) es iónico; el enlace C–O (0,89), covalente polar; el C–C, apolar.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Electronegatividad de los elementos del periodo 2">
                    <line x1={50} y1={250} x2={450} y2={250} stroke={C.muted} />
                    {PERIOD2.map((e, i) => {
                      const h = e.en * 50;
                      return (
                        <g key={e.sym}>
                          <rect x={72 + i * 54} y={250 - h} width={30} height={h} fill={`${C.secant}aa`} />
                          <text x={87 + i * 54} y={244 - h} textAnchor="middle" fontSize={10} fill={C.ink}>{num(e.en, 2)}</text>
                          <text x={87 + i * 54} y={270} textAnchor="middle" fontSize={13} fill={C.ink}>{e.sym}</text>
                        </g>
                      );
                    })}
                    {beat >= 2 && (
                      <g>
                        <line x1={87} y1={250 - 0.98 * 50} x2={87 + 6 * 54} y2={250 - 0.98 * 50} stroke={C.curve} strokeDasharray="4 3" />
                        <path d={`M${87 + 6 * 54 + 22},${250 - 0.98 * 50} V${250 - 3.98 * 50}`} stroke={C.curve} strokeWidth={1.5} />
                        <text x={440} y={250 - 3.98 * 50 - 22} textAnchor="end" fontSize={11} fill={C.curve}>ΔEN(LiF) = 3,0</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">El que no quiere el electrón</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Recorre el periodo 2. Encuentra el no metal que, al captar un electrón, no desprende energía.</p>
                <p className="nb-caption">Pulsa el botón del dibujo para cambiar de elemento; el subnivel que recibe el electrón nuevo se resalta.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: afinidad electrónica en el periodo 2">
                  <text x={100} y={50} textAnchor="middle" fontSize={15} fill={C.ink}>{el.sym}</text>
                  <BoxRow x={100} y={110} boxes={toBoxes(el.s, 1)} label="2s" color={C.muted} />
                  <BoxRow x={100} y={190} boxes={toBoxes(el.p, 3)} label="2p" color={C.muted} />
                  <text x={240} y={154} textAnchor="middle" fontSize={20} fill={C.ink}>→</text>
                  <text x={340} y={50} textAnchor="middle" fontSize={15} fill={C.ink}>{hsub(`${el.sym}⁻`)}</text>
                  <BoxRow x={340} y={110} boxes={toBoxes(s2, 1)} label="2s" color={s2 !== el.s ? C.curve : C.muted} />
                  <BoxRow x={340} y={190} boxes={toBoxes(p2, 3)} label="2p" color={p2 !== el.p ? C.curve : C.muted} />
                  <text x={240} y={250} textAnchor="middle" fontSize={14} fill={color}>
                    {el.ae > 0 ? `desprende ${el.ae} kJ/mol` : `hay que aportar ${-el.ae} kJ/mol`}
                  </text>
                  <SvgToggle x={240} y={290} label="elemento" value={el.sym} text="siguiente →" color={C.point} onToggle={() => setState((s) => ({ i: (s.i + 1) % PERIOD2.length, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
