"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { Card, Link } from "./piezas";

/** Tecnología 1.º ESO · 08 Tecnología sostenible · 1. Impacto ambiental de los productos. */

/** Reto: un móvil con 70 kg de CO₂ de huella; cuántos años usarlo para que pese 14 kg al año (5 años). */
export const FOOTPRINT = 70;
export const TARGET = 14;
export const MAX_YEARS = 8;
export const perYear = (years: number) => FOOTPRINT / years;

type State = { years: number; checked: boolean };
const INITIAL: State = { years: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const years = typeof s.years === "number" && Number.isInteger(s.years) && s.years >= 1 && s.years <= MAX_YEARS ? s.years : INITIAL.years;
  return { years, checked: s.checked === true };
};

export function checkLifespan(years: number) {
  const v = perYear(years);
  if (Math.abs(v - TARGET) < 1e-9) return { ok: true, message: `Conseguido: 70 ÷ ${years} = 14 kg de CO₂ al año. La misma huella repartida en más años pesa menos cada año.` };
  const tip = v > TARGET ? "Úsalo más tiempo." : "Así pesa aún menos, pero el reto pide exactamente 14 kg al año.";
  return { ok: false, message: `Con ${years} ${years === 1 ? "año" : "años"}, la huella por año es 70 ÷ ${years} ${plainRelation(v, 1)} kg de CO₂. ${tip}` };
}

const STAGES = ["extracción", "fabricación", "transporte", "uso", "fin de vida"];
const STAGE_COLORS = [C.secant, C.derivative, C.curve, C.tangent, C.point];

export default function L52Impacto() {
  const [state, setState] = useNotebookState("tec1-52", INITIAL, validate);
  const result = state.checked ? checkLifespan(state.years) : null;
  const solved = result?.ok === true;
  const n = state.years;
  const slice = 360 / n;

  const pages: NotebookPage[] = [
    {
      title: "Todo producto deja huella",
      beats: 3,
      tutor: {
        say: ["El impacto ambiental es lo que un producto le cuesta al entorno: recursos, emisiones y residuos."],
        doubts: [{ id: "co2", label: "¿Por qué se mide en kg de CO₂?", message: "Es una forma de sumar en una sola cifra todos los gases que calientan el planeta." }],
      },
    },
    {
      title: "El ciclo de vida de un producto",
      beats: 2,
      tutor: {
        say: ["El impacto empieza antes de comprar el producto y sigue después de tirarlo."],
        doubts: [{ id: "uso", label: "¿Y el cargador del móvil?", message: "La electricidad de cargarlo pesa mucho menos que fabricarlo: casi toda su huella está antes de usarlo." }],
      },
    },
    {
      title: "Reparte la huella",
      done: solved,
      tutor: {
        say: ["La huella de fabricar el móvil ya está hecha; lo que cambia es entre cuántos años se reparte."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "¿Entre qué número hay que dividir 70 para que salga 14?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-52" title="Impacto ambiental de los productos tecnológicos" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · recursos, emisiones y residuos">Todo producto deja huella</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Fabricar un producto consume recursos: materias primas, energía y agua.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Fabricarlo, moverlo y usarlo produce emisiones: gases que contaminan o aumentan el efecto invernadero, como el CO₂.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Y al final queda un residuo. Todo eso junto es su impacto ambiental.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un producto consume recursos, emite gases y deja residuos">
                    <Card x={240} y={160} w={130} h={50} label="producto" color={C.ink} />
                    <Card x={100} y={60} w={150} h={46} label="recursos" sub="materia, energía, agua" color={C.secant} />
                    <Link x1={140} y1={84} x2={200} y2={134} />
                    {beat >= 1 && <Card x={380} y={60} w={150} h={46} label="emisiones" sub="CO₂ y otros gases" color={C.derivative} />}
                    {beat >= 1 && <Link x1={280} y1={134} x2={340} y2={84} />}
                    {beat >= 2 && <Card x={240} y={270} w={150} h={46} label="residuos" sub="al final de su vida" color={C.muted} />}
                    {beat >= 2 && <Link x1={240} y1={186} x2={240} y2={246} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · de la mina al vertedero">El ciclo de vida de un producto</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Antes de llegar a la tienda, el producto ya ha dejado huella: se extraen los materiales, se fabrica y se transporta.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Después se usa y, al final, se tira. En un móvil, la mayor parte de la huella está en la extracción y la fabricación.</p>
                    <Note tone="blue">Por eso alargar la vida de un producto reduce tanto su impacto.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ciclo de vida: extracción, fabricación, transporte, uso y fin de vida">
                    {STAGES.map((s, k) => {
                      const x = 60 + k * 90;
                      const show = k < 3 || beat >= 1;
                      return show ? (
                        <g key={s}>
                          <Card x={x} y={90} w={82} h={40} label={s} color={STAGE_COLORS[k]} />
                          {k > 0 && <Link x1={x - 90 + 41} y1={90} x2={x - 41} y2={90} />}
                        </g>
                      ) : null;
                    })}
                    {beat >= 1 && (
                      <g>
                        <text x={240} y={170} textAnchor="middle" fontSize={12} fill={C.ink}>
                          huella de un móvil por fases
                        </text>
                        {[
                          [0, 0.2],
                          [1, 0.6],
                          [2, 0.05],
                          [3, 0.12],
                          [4, 0.03],
                        ].map(([k, f]) => (
                          <rect key={k} x={60 + k * 90 - 20} y={290 - f * 160} width={40} height={f * 160} fill={`${STAGE_COLORS[k]}55`} stroke={STAGE_COLORS[k]} />
                        ))}
                        <line x1={20} x2={460} y1={290} y2={290} stroke={C.muted} />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reparte la huella</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Fabricar un móvil deja 70 kg de CO₂. Elige cuántos años se usa para que su huella sea de 14 kg al año.</p>
                <p className="nb-caption">Mueve la escala de años. La barra se reparte en tantos trozos como años.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: huella de 70 kg repartida entre los años de uso">
                  <text x={60} y={60} fontSize={12} fill={C.ink}>
                    huella total: 70 kg de CO₂
                  </text>
                  {Array.from({ length: n }, (_, k) => (
                    <rect key={k} x={60 + k * slice} y={72} width={slice} height={50} fill={k === 0 ? `${solved ? C.tangent : C.derivative}44` : `${C.muted}22`} stroke={C.ink} strokeWidth={1} />
                  ))}
                  {Array.from({ length: n }, (_, k) => (
                    <text key={k} x={60 + (k + 0.5) * slice} y={140} textAnchor="middle" fontSize={10} fill={C.muted}>
                      {`año ${k + 1}`}
                    </text>
                  ))}
                  <text x={60} y={186} fontSize={12} fill={C.ink}>
                    {`huella de un año: 70 ÷ ${n} ${plainRelation(perYear(n), 1)} kg`}
                  </text>
                  <rect x={60} y={196} width={(perYear(n) / FOOTPRINT) * 360} height={30} fill={`${solved ? C.tangent : C.derivative}44`} stroke={solved ? C.tangent : C.derivative} />
                  <line x1={60 + (TARGET / FOOTPRINT) * 360} x2={60 + (TARGET / FOOTPRINT) * 360} y1={190} y2={232} stroke={C.tangent} strokeDasharray="4 3" />
                  <text x={60 + (TARGET / FOOTPRINT) * 360} y={244} textAnchor="middle" fontSize={10} fill={C.tangent}>
                    14 kg
                  </text>
                  <Scale x0={130} y={284} width={260} min={1} max={MAX_YEARS} step={1} value={n} label="años de uso" unit="" color={C.point} onChange={(years) => setState((s) => (s.years === years ? s : { years, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
