"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { miles } from "./gravedad";
import { hsub } from "../svg-sub";
import { LunaCrateresSketch, ReglaOrbitaSketch, TierraGravitacionSketch } from "./tema12-sketches";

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
const XE = 72;
const XM = 408;
const YL = 152;
const arrowLen = (g: number) => Math.min(84, g * 0.3);

export default function L52Campo() {
  const [state, setState] = useNotebookState("fq1b-52", INITIAL, validate);
  const result = state.checked ? checkNull(state.p) : null;
  const solved = result?.ok === true;
  const { earth, moon } = fields(state.p);
  const xs = XE + ((XM - XE) * state.p) / 100;
  const moonLen = Math.min(arrowLen(moon), XM - xs - 10);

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
    <Notebook lessonId="fq1b-52" title="Gravitación universal y campo gravitatorio" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; F = G·M·m / r²">Gravitación universal</PageHeading>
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
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Ley del inverso del cuadrado
                    </text>
                    <ReglaOrbitaSketch x={432} y={42} w={40} />
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <TierraGravitacionSketch x={118} y={156} w={70} />
                    <text x={118} y={208} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.curve}>
                      M
                    </text>
                    <circle cx={beat >= 1 ? 396 : 262} cy={156} r={18} fill={`${C.derivative}33`} stroke={C.derivative} strokeWidth={2} />
                    <text x={beat >= 1 ? 396 : 262} y={161} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                      m
                    </text>
                    <Arrow x1={beat >= 1 ? 376 : 242} y1={156} x2={beat >= 1 ? 360 : 196} y2={156} color={C.ink} width={2.5} />
                    <Arrow x1={156} y1={156} x2={beat >= 1 ? 172 : 202} y2={156} color={C.ink} width={2.5} />
                    <line x1={118} x2={beat >= 1 ? 396 : 262} y1={226} y2={226} stroke={C.muted} strokeDasharray="3 3" />
                    <rect x={128} y={244} width={224} height={26} rx={8} fill={`${C.curve}18`} stroke={`${C.curve}55`} />
                    <text x={240} y={261} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.ink}>
                      {beat >= 1 ? "distancia doble (2r): fuerza entre 4" : "distancia r"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; g = G·M / r²">Campo gravitatorio</PageHeading>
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
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Líneas de campo radial hacia el centro
                    </text>
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <TierraGravitacionSketch x={164} y={174} w={68} />
                    {[0, 90, 180, 270].map((deg) => {
                      const t = (deg * Math.PI) / 180;
                      return (
                        <Arrow
                          key={deg}
                          x1={164 + 84 * Math.cos(t)}
                          y1={174 + 84 * Math.sin(t)}
                          x2={164 + 48 * Math.cos(t)}
                          y2={174 + 48 * Math.sin(t)}
                          color={C.derivative}
                          width={2.5}
                        />
                      );
                    })}
                    {beat >= 1 &&
                      [45, 135, 225, 315].map((deg) => {
                        const t = (deg * Math.PI) / 180;
                        return (
                          <Arrow
                            key={deg}
                            x1={164 + 114 * Math.cos(t)}
                            y1={174 + 114 * Math.sin(t)}
                            x2={164 + 94 * Math.cos(t)}
                            y2={174 + 94 * Math.sin(t)}
                            color={C.derivative}
                            width={2}
                          />
                        );
                      })}
                    {beat >= 2 && (
                      <g>
                        <LunaCrateresSketch x={410} y={174} w={36} />
                        <circle cx={354} cy={174} r={6} fill={C.point} stroke="#fffef7" strokeWidth={1.4} />
                        <rect x={328} y={190} width={52} height={22} rx={6} fill={`${C.point}1e`} stroke={`${C.point}66`} />
                        <text x={354} y={205} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.point}>
                          g = 0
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Punto de campo nulo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La Tierra tiene 81 veces la masa de la Luna, y las separan 384 000 km. Lleva la nave al punto donde los dos campos se anulan.</p>
                <p className="nb-caption">Arrastra el punto de la escala de posición. Las flechas son el campo de cada astro sobre la nave.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: posición de la nave donde se anulan los campos de la Tierra y la Luna">
                  <rect x={14} y={6} width={452} height={260} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                  <rect x={24} y={13} width={154} height={22} rx={8} fill="#efe6d2" stroke="#c8b896" />
                  <text x={101} y={28} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                    {hsub("M_T = 81 · m_L")}
                  </text>
                  <rect x={188} y={13} width={268} height={22} rx={8} fill={solved ? `${C.tangent}22` : "#fffef7"} stroke={solved ? C.tangent : "#d8ccb4"} />
                  <text x={322} y={28} textAnchor="middle" fontSize={11} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {`${miles((D * state.p) / 100)} km de la Tierra`}
                  </text>

                  <rect x={24} y={42} width={432} height={214} rx={11} fill="#fffef7" stroke="#ddd0b8" />
                  <line x1={XE} x2={XM} y1={YL} y2={YL} stroke={C.muted} strokeDasharray="4 4" />
                  {[50, 70, 90].map((pct) => {
                    const xp = XE + ((XM - XE) * pct) / 100;
                    return (
                      <g key={pct}>
                        <line x1={xp} x2={xp} y1={YL - 4} y2={YL + 4} stroke={C.muted} />
                        <text x={xp} y={244} textAnchor="middle" fontSize={10} fill={C.muted}>
                          {`${pct} %`}
                        </text>
                      </g>
                    );
                  })}
                  <TierraGravitacionSketch x={XE} y={YL} w={52} />
                  <text x={XE} y={YL + 42} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.curve}>
                    Tierra
                  </text>
                  <LunaCrateresSketch x={XM} y={YL} w={30} />
                  <text x={XM} y={YL - 28} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.ink}>
                    Luna
                  </text>
                  <Arrow x1={xs} y1={YL - 24} x2={xs - arrowLen(earth)} y2={YL - 24} color={C.curve} width={2.5} />
                  {moonLen > 1 && <Arrow x1={xs} y1={YL + 24} x2={xs + moonLen} y2={YL + 24} color={C.derivative} width={2.5} />}
                  <rect x={xs - 7} y={YL - 7} width={14} height={14} rx={4} fill={solved ? C.tangent : C.point} stroke="#fffef7" strokeWidth={1.5} />
                  <text x={240} y={82} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.curve}>
                    {`campo de la Tierra (${Math.round(earth)})`}
                  </text>
                  <text x={240} y={214} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.derivative}>
                    {`campo de la Luna (${Math.round(moon)})`}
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
