"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { miles } from "./gravedad";

/** Física y Química 1.º Bachillerato · 12 Fuerzas gravitatorias · 2. Gravitación universal y campo gravitatorio. */

/** Reto: la Tierra tiene 81 veces la masa de la Luna y están a 384 000 km. ¿Dónde se anulan sus campos?
 *  81/x² = 1/(d − x)² → x = 0,9·d, el 90 % del camino. */
export const MASS_RATIO = 81;
export const D = 384000;
export const P_MIN = 50;
export const P_MAX = 95;

type State = { p: number; checked: boolean };
const INITIAL: State = { p: P_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.p === "number" && Number.isInteger(s.p) && s.p % 5 === 0 && s.p >= P_MIN && s.p <= P_MAX;
  return { p: ok ? (s.p as number) : P_MIN, checked: s.checked === true };
};

/** Campo de la Tierra y de la Luna a una fracción f del camino, en unidades de G·m_Luna/d². */
export const fields = (p: number) => {
  const f = p / 100;
  return { earth: Math.round((MASS_RATIO / (f * f)) * 1e6) / 1e6, moon: Math.round((1 / ((1 - f) * (1 - f))) * 1e6) / 1e6 };
};

export function checkNull(p: number) {
  const { earth, moon } = fields(p);
  if (earth === moon) return { ok: true, message: "Conseguido: al 90 % del camino, unos 345 600 km de la Tierra, 81 / 0,9² = 1 / 0,1² = 100. La Tierra está 9 veces más lejos y tiene 81 veces más masa." };
  return { ok: false, message: `Al ${p} % del camino tira más ${earth > moon ? "la Tierra: acércate a la Luna" : "la Luna: acércate a la Tierra"}.` };
}

/** Recta Tierra-Luna del reto. */
const XE = 60;
const XM = 420;
const YL = 150;
const arrowLen = (g: number) => Math.min(130, g * 0.6);

export default function L52Campo() {
  const [state, setState] = useNotebookState("fq1b-52", INITIAL, validate);
  const result = state.checked ? checkNull(state.p) : null;
  const solved = result?.ok === true;
  const { earth, moon } = fields(state.p);
  const xs = XE + ((XM - XE) * state.p) / 100;

  const pages: NotebookPage[] = [
    {
      title: "Gravitación universal",
      beats: 3,
      tutor: {
        say: ["Cualquier par de masas se atrae. La fuerza crece con las masas y baja con el cuadrado de la distancia."],
        doubts: [{ id: "g", label: "¿Por qué G es tan pequeña?", message: "Porque la gravedad es muy débil: entre dos personas a un metro es menos de una millonésima de newton. Solo se nota con masas del tamaño de un planeta." }],
      },
    },
    {
      title: "Campo gravitatorio",
      beats: 3,
      tutor: {
        say: ["El campo g es la fuerza por cada kilogramo que pondrías en ese punto. Apunta hacia la masa que lo crea."],
        doubts: [{ id: "altura", label: "¿Cuánto vale g en la Estación Espacial?", message: "A 400 km, g = 9,8 · (6370 / 6770)² ≈ 8,7 m/s². Los astronautas flotan porque caen, no porque falte gravedad." }],
      },
    },
    {
      title: "Punto de campo nulo",
      done: solved,
      tutor: {
        say: ["Coloca la nave donde el tirón de la Tierra y el de la Luna se anulan."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Los campos se igualan cuando M_T / x² = m_L / (d − x)². Con M_T = 81 m_L, x es 9 veces d − x." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-52" title="Gravitación universal y campo gravitatorio" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · F = G·M·m / r²">Gravitación universal</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dos masas se atraen con fuerzas iguales y opuestas, dirigidas de una a otra.</p>
                    <Formula tex="F = G\,\dfrac{M\,m}{r^2}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al doblar la distancia, la fuerza se divide entre cuatro.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>G es una constante universal, la misma para la manzana que cae y para la Luna.</p>
                    <Note tone="blue">G = 6,67 · 10⁻¹¹ N·m²/kg².</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos masas que se atraen">
                    <circle cx={120} cy={150} r={40} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />
                    <text x={120} y={155} textAnchor="middle" fontSize={14} fill={C.curve}>
                      M
                    </text>
                    <circle cx={beat >= 1 ? 420 : 270} cy={150} r={18} fill={`${C.derivative}33`} stroke={C.derivative} strokeWidth={2} />
                    <text x={beat >= 1 ? 420 : 270} y={155} textAnchor="middle" fontSize={13} fill={C.derivative}>
                      m
                    </text>
                    <Arrow x1={beat >= 1 ? 400 : 250} y1={150} x2={beat >= 1 ? 388 : 202} y2={150} color={C.ink} width={2.5} />
                    <Arrow x1={162} y1={150} x2={beat >= 1 ? 174 : 210} y2={150} color={C.ink} width={2.5} />
                    <text x={240} y={230} textAnchor="middle" fontSize={13} fill={C.muted}>
                      {beat >= 1 ? "distancia doble: fuerza entre 4" : "distancia r"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · g = G·M / r²">Campo gravitatorio</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una masa M crea a su alrededor un campo. Su intensidad es la fuerza sobre cada kilogramo.</p>
                    <Formula tex="g = \dfrac{F}{m} = G\,\dfrac{M}{r^2}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las flechas apuntan al centro y se acortan al alejarse: a dos radios del centro, g es la cuarta parte que en la superficie.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con varias masas, los campos se suman como vectores. Entre dos astros hay un punto donde se anulan.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Flechas del campo gravitatorio alrededor de un planeta">
                    <circle cx={160} cy={160} r={50} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />
                    {[0, 90, 180, 270].map((deg) => {
                      const t = (deg * Math.PI) / 180;
                      return <Arrow key={deg} x1={160 + 100 * Math.cos(t)} y1={160 + 100 * Math.sin(t)} x2={160 + 60 * Math.cos(t)} y2={160 + 60 * Math.sin(t)} color={C.derivative} width={2.5} />;
                    })}
                    {beat >= 1 && [45, 135, 225, 315].map((deg) => {
                      const t = (deg * Math.PI) / 180;
                      return <Arrow key={deg} x1={160 + 160 * Math.cos(t)} y1={160 + 160 * Math.sin(t)} x2={160 + 140 * Math.cos(t)} y2={160 + 140 * Math.sin(t)} color={C.derivative} width={2} />;
                    })}
                    {beat >= 2 && <circle cx={420} cy={160} r={14} fill={`${C.secant}55`} stroke={C.ink} />}
                    {beat >= 2 && <circle cx={360} cy={160} r={5} fill={C.point} />}
                    {beat >= 2 && (
                      <text x={360} y={190} textAnchor="middle" fontSize={12} fill={C.point}>
                        g = 0
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Punto de campo nulo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La Tierra tiene 81 veces la masa de la Luna, y las separan 384 000 km. Lleva la nave al punto donde los dos campos se anulan.</p>
                <p className="nb-caption">Arrastra el punto de la escala de posición. Las flechas son el campo de cada astro sobre la nave.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: posición de la nave donde se anulan los campos de la Tierra y la Luna">
                  <line x1={XE} x2={XM} y1={YL} y2={YL} stroke={C.muted} strokeDasharray="4 4" />
                  <circle cx={XE} cy={YL} r={30} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />
                  <text x={XE} y={YL + 50} textAnchor="middle" fontSize={12} fill={C.curve}>
                    Tierra
                  </text>
                  <circle cx={XM} cy={YL} r={10} fill={`${C.secant}55`} stroke={C.ink} />
                  <text x={XM} y={YL - 40} textAnchor="middle" fontSize={12} fill={C.ink}>
                    Luna
                  </text>
                  <Arrow x1={xs} y1={YL - 24} x2={xs - arrowLen(earth)} y2={YL - 24} color={C.curve} width={2.5} />
                  <Arrow x1={xs} y1={YL + 24} x2={xs + arrowLen(moon)} y2={YL + 24} color={C.derivative} width={2.5} />
                  <rect x={xs - 7} y={YL - 7} width={14} height={14} rx={3} fill={solved ? C.tangent : C.point} />
                  <text x={240} y={100} textAnchor="middle" fontSize={13} fill={C.curve}>
                    campo de la Tierra
                  </text>
                  <text x={240} y={210} textAnchor="middle" fontSize={13} fill={C.derivative}>
                    campo de la Luna
                  </text>
                  <text x={440} y={24} textAnchor="end" fontSize={12} fill={C.ink}>
                    {`${miles((D * state.p) / 100)} km de la Tierra`}
                  </text>
                  <Scale x0={200} y={300} width={180} min={P_MIN} max={P_MAX} step={5} value={state.p} label="posición de la nave" unit="%" color={C.point} onChange={(v) => setState((s) => (s.p === v ? s : { p: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
