"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { Card } from "./piezas";

/** Tecnología 1.º ESO · 08 Tecnología sostenible · 6. Seguridad, salud y accesibilidad en el diseño. */

/** Reto: la rampa más corta que salva 40 cm con una pendiente de 8 % o menos (5 m). */
export const RISE_CM = 40;
export const MAX_SLOPE = 8;
export const slope = (lengthM: number) => RISE_CM / lengthM;

type State = { length: number; checked: boolean };
const INITIAL: State = { length: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const length = typeof s.length === "number" && s.length >= 1 && s.length <= 8 && Number.isInteger(s.length * 2) ? s.length : INITIAL.length;
  return { length, checked: s.checked === true };
};

export function checkRamp(length: number) {
  const p = slope(length);
  const calc = `0,40 ÷ ${num(length)} · 100 ${plainRelation(p, 1)} %`;
  if (p > MAX_SLOPE + 1e-9) return { ok: false, message: `Pendiente = ${calc}, más del 8 %: en silla de ruedas cuesta demasiado subirla. Alárgala.` };
  if (p < MAX_SLOPE - 1e-9) return { ok: false, message: `Pendiente = ${calc}: cumple, pero ocupa más sitio del necesario. Busca la rampa más corta que cumpla.` };
  return { ok: true, message: `Conseguido: pendiente = ${calc}. Es la rampa más corta que cumple el 8 %.` };
}

const PX = 45;

export default function L57Accesibilidad() {
  const [state, setState] = useNotebookState("tec1-57", INITIAL, validate);
  const result = state.checked ? checkRamp(state.length) : null;
  const solved = result?.ok === true;
  const p = slope(state.length);
  const x1 = 40 + state.length * PX;
  const color = solved ? C.tangent : p > MAX_SLOPE ? C.derivative : C.curve;

  const pages: NotebookPage[] = [
    {
      title: "Diseñar para todas las personas",
      beats: 3,
      tutor: {
        say: ["Un buen diseño funciona, no hace daño y lo puede usar cualquiera."],
        doubts: [{ id: "universal", label: "¿Qué es el diseño universal?", message: "Diseñar para que lo use todo el mundo sin adaptaciones: una puerta ancha sirve a una silla de ruedas, a un carrito y a quien lleva una maleta." }],
      },
    },
    {
      title: "Ergonomía en tu mesa de trabajo",
      beats: 2,
      tutor: {
        say: ["La ergonomía adapta los objetos al cuerpo para evitar dolores y cansancio."],
        doubts: [{ id: "movil", label: "¿Y con el móvil?", message: "Súbelo a la altura de los ojos en vez de bajar la cabeza: el cuello lo agradece." }],
      },
    },
    {
      title: "Una rampa accesible",
      done: solved,
      tutor: {
        say: ["La pendiente es el desnivel dividido entre la longitud, en porcentaje."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Con un 8 %, por cada metro de rampa se sube 8 cm. ¿Cuántos metros hacen falta para 40 cm?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-57" title="Seguridad, salud y accesibilidad en el diseño" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · seguro, saludable y accesible">Diseñar para todas las personas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Seguridad: evitar accidentes con esquinas redondeadas, materiales no tóxicos y aislamiento eléctrico.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Salud y ergonomía: adaptar el objeto al cuerpo, como la altura de una silla o la forma de un mango.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Accesibilidad: que lo puedan usar personas con movilidad reducida, con discapacidad visual o auditiva, niños y mayores.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Seguridad, salud y accesibilidad">
                    <Card x={240} y={60} w={320} h={50} label="seguridad" sub="esquinas redondeadas, aislamiento" color={C.derivative} />
                    {beat >= 1 && <Card x={240} y={150} w={320} h={50} label="salud y ergonomía" sub="adaptado al cuerpo" color={C.tangent} />}
                    {beat >= 2 && <Card x={240} y={240} w={320} h={50} label="accesibilidad" sub="rampas, braille, avisos sonoros" color={C.curve} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · silla, espalda y pantalla">Ergonomía en tu mesa de trabajo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Pies apoyados en el suelo, rodillas a unos 90° y la espalda recta contra el respaldo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La pantalla, a la altura de los ojos y a un brazo de distancia. Cada hora, un descanso para estirarse y mirar a lo lejos.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Postura correcta frente al ordenador">
                    <line x1={20} x2={460} y1={270} y2={270} stroke={C.muted} />
                    <path d="M110,120 L110,205 L180,205 M120,205 L120,270 M175,205 L175,270" fill="none" stroke={C.muted} strokeWidth={3} />
                    <circle cx={140} cy={92} r={15} fill="none" stroke={C.ink} strokeWidth={2} />
                    <path d="M140,107 L140,198 L230,198 L230,268 L250,268 M140,130 L200,165 L262,165" fill="none" stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
                    <path d="M218,198 L218,186 L230,186" fill="none" stroke={C.tangent} strokeWidth={1.5} />
                    <text x={246} y={214} fontSize={11} fill={C.tangent}>
                      90°
                    </text>
                    <line x1={250} x2={420} y1={172} y2={172} stroke={C.secant} strokeWidth={3} />
                    <line x1={400} x2={400} y1={172} y2={270} stroke={C.secant} strokeWidth={3} />
                    {beat >= 1 && <rect x={370} y={66} width={12} height={62} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />}
                    {beat >= 1 && <line x1={376} x2={376} y1={128} y2={172} stroke={C.curve} strokeWidth={2} />}
                    {beat >= 1 && <line x1={156} x2={368} y1={92} y2={92} stroke={C.curve} strokeDasharray="5 4" />}
                    {beat >= 1 && (
                      <text x={262} y={84} textAnchor="middle" fontSize={11} fill={C.curve}>
                        a la altura de los ojos
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Una rampa accesible</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La entrada de un local tiene un escalón de 40 cm. Diseña la rampa más corta que lo salve con una pendiente del 8 % como máximo.</p>
                <p className="nb-caption">Mueve la escala de longitud. El desnivel del dibujo está exagerado para que se vea.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: longitud de una rampa que salva 40 cm">
                  <line x1={20} x2={460} y1={200} y2={200} stroke={C.muted} />
                  <rect x={x1} y={140} width={460 - x1} height={60} fill={`${C.muted}22`} stroke={C.muted} />
                  <polygon points={`40,200 ${x1},200 ${x1},140`} fill={`${color}33`} stroke={color} strokeWidth={2} />
                  <text x={x1 + 8} y={174} fontSize={11} fill={C.ink}>
                    40 cm
                  </text>
                  <line x1={40} x2={x1} y1={214} y2={214} stroke={C.ink} />
                  <text x={(40 + x1) / 2} y={230} textAnchor="middle" fontSize={11} fill={C.ink}>
                    {`${num(state.length)} m`}
                  </text>
                  <text x={40} y={60} fontSize={13} fill={color}>
                    {`pendiente = 0,40 ÷ ${num(state.length)} · 100 ${plainRelation(p, 1)} %`}
                  </text>
                  <text x={40} y={82} fontSize={11} fill={C.muted}>
                    máximo: 8 %
                  </text>
                  <Scale x0={130} y={284} width={260} min={1} max={8} step={0.5} value={state.length} label="longitud" unit="m" color={C.point} onChange={(length) => setState((s) => (s.length === length ? s : { length, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
