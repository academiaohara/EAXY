"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { round6 } from "./gravedad";

/** Física 2.º Bachillerato · 10 Física nuclear y de partículas · 6. Aplicaciones y protección radiológica. */

/** Fuente γ: 80 µSv/h a 1 m. Plomo con espesor de semirreducción 1 cm. Límite del puesto: 2,5 µSv/h.
 *  Ḋ = 80 · (1/d)² · (1/2)^x. Vale cualquier combinación que no supere el límite (p. ej. 2 m y 3 cm, o 4 m y 1 cm). */
export const D0 = 80;
export const LIMIT = 2.5;
export const D_MIN = 1;
export const D_MAX = 4;
export const D_STEP = 0.5;
export const X_MAX = 5;

type State = { d: number; x: number; checked: boolean };
const INITIAL: State = { d: D_MIN, x: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const dOk = typeof s.d === "number" && Number.isInteger(s.d / D_STEP) && s.d >= D_MIN && s.d <= D_MAX;
  const xOk = typeof s.x === "number" && Number.isInteger(s.x) && s.x >= 0 && s.x <= X_MAX;
  return { d: dOk ? (s.d as number) : D_MIN, x: xOk ? (s.x as number) : 0, checked: s.checked === true };
};

/** Tasa de dosis (µSv/h) a d metros tras x cm de plomo. */
export const doseRate = (d: number, x: number) => round6((D0 / (d * d)) * 0.5 ** x);

export function checkDose(d: number, x: number) {
  const r = doseRate(d, x);
  if (r <= LIMIT + 1e-9)
    return { ok: true, message: `Conseguido: a ${num(d)} m la dosis se divide entre ${num(d * d, 2)} y con ${x} cm de plomo entre ${2 ** x}: 80 / ${num(d * d * 2 ** x, 2)} ${r === LIMIT ? "=" : "≈"} ${num(r, 2)} µSv/h, dentro del límite.` };
  return { ok: false, message: `Llegan ${num(r, 2)} µSv/h: más de 2,5. Aléjate o pon más plomo.` };
}

export default function L52Proteccion() {
  const [state, setState] = useNotebookState("fis2b-52", INITIAL, validate);
  const result = state.checked ? checkDose(state.d, state.x) : null;
  const solved = result?.ok === true;
  const r = doseRate(state.d, state.x);
  const safe = r <= LIMIT + 1e-9;
  const color = solved ? C.tangent : C.point;
  const SX = 60;
  const personX = SX + 40 + state.d * 85;

  const pages: NotebookPage[] = [
    {
      title: "Aplicaciones",
      beats: 3,
      tutor: {
        say: ["La radiactividad no es solo peligro: diagnostica, cura, fecha y produce energía."],
        doubts: [{ id: "pet", label: "¿Cómo funciona un PET?", message: "Se inyecta un azúcar marcado con un emisor β⁺. Cada positrón se aniquila con un electrón y salen dos fotones γ en sentidos opuestos; detectarlos dice dónde se consume más azúcar." }],
      },
    },
    {
      title: "Protegerse de la radiación",
      beats: 3,
      tutor: {
        say: ["Tres reglas: menos tiempo, más distancia y más blindaje."],
        doubts: [{ id: "sievert", label: "¿Qué mide el sievert?", message: "La dosis equivalente: la energía absorbida por kilo de tejido corregida por el daño que causa cada tipo de radiación. La radiación natural da unos 2,4 mSv al año." }],
      },
    },
    {
      title: "Un puesto seguro",
      done: solved,
      tutor: {
        say: ["Elige la distancia y el espesor de plomo para que la tasa de dosis no supere 2,5 µSv/h."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Hay que dividir 80 entre 32. Al doble de distancia, la dosis se divide entre 4; cada centímetro de plomo, entre 2." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-52" title="Aplicaciones y protección radiológica" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; usos de la radiactividad">Aplicaciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Medicina</strong>: diagnóstico con trazadores y PET; radioterapia contra tumores; esterilización de material.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Datación</strong> con ¹⁴C y otros isótopos; <strong>industria</strong>: control de espesores y de soldaduras.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Energía</strong>: las centrales nucleares producen cerca de una quinta parte de la electricidad en España.</p>
                    <Note tone="blue">El problema son los residuos de vida larga, que deben almacenarse durante miles de años.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Iconos de medicina, datación e industria y energía">
                    {[
                      { x: 100, label: "medicina", mark: "+" },
                      { x: 240, label: "datación", mark: "C-14" },
                      { x: 380, label: "energía", mark: "MW" },
                    ].map((p, i) =>
                      i <= beat ? (
                        <g key={p.label}>
                          <circle cx={p.x} cy={150} r={46} fill={`${[C.curve, C.secant, C.point][i]}22`} stroke={[C.curve, C.secant, C.point][i]} strokeWidth={2} />
                          <text x={p.x} y={162} textAnchor="middle" fontSize={30} fill={[C.curve, C.secant, C.point][i]}>{p.mark}</text>
                          <text x={p.x} y={222} textAnchor="middle" fontSize={12} fill={C.ink}>{p.label}</text>
                        </g>
                      ) : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; tiempo, distancia y blindaje">Protegerse de la radiación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cada radiación se para con un material: α con una hoja de papel, β con unos milímetros de aluminio, γ con centímetros de plomo u hormigón.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con la <strong>distancia</strong>, la dosis de una fuente puntual baja con el cuadrado:</p>
                    <Formula tex="\dot D \propto \dfrac{1}{d^2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con el <strong>blindaje</strong>, cada espesor de semirreducción la divide entre dos:</p>
                    <Formula tex="\dot D = \dot D_0 \left(\tfrac12\right)^{x / x_{1/2}}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Alfa parada por papel, beta por aluminio y gamma atenuada por plomo">
                    {[
                      { y: 80, label: "α", color: C.curve, stop: 150 },
                      { y: 160, label: "β", color: C.secant, stop: 250 },
                      { y: 240, label: "γ", color: C.point, stop: 440 },
                    ].map((r) => (
                      <g key={r.label}>
                        <text x={30} y={r.y + 5} fontSize={15} fill={r.color}>{r.label}</text>
                        <line x1={50} y1={r.y} x2={r.label === "γ" ? 350 : r.stop} y2={r.y} stroke={r.color} strokeWidth={2.5} strokeDasharray={r.label === "γ" ? "8 3" : undefined} />
                        {r.label === "γ" && <line x1={380} y1={r.y} x2={440} y2={r.y} stroke={r.color} strokeWidth={1} strokeDasharray="8 3" opacity={0.5} />}
                        {r.label === "γ" && <text x={410} y={r.y - 10} textAnchor="middle" fontSize={10} fill={r.color}>atenuada</text>}
                      </g>
                    ))}
                    <rect x={150} y={40} width={4} height={240} fill={C.muted} />
                    <text x={152} y={300} textAnchor="middle" fontSize={11} fill={C.ink}>papel</text>
                    <rect x={250} y={40} width={10} height={240} fill="#c9ced6" stroke={C.muted} />
                    <text x={255} y={300} textAnchor="middle" fontSize={11} fill={C.ink}>aluminio</text>
                    <rect x={350} y={40} width={30} height={240} fill="#7d8390" />
                    <text x={365} y={300} textAnchor="middle" fontSize={11} fill={C.ink}>plomo</text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Un puesto seguro</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una fuente γ da 80 µSv/h a 1 m. Cada centímetro de plomo reduce la dosis a la mitad. Coloca el puesto de trabajo y el blindaje para que la tasa no pase de 2,5 µSv/h.</p>
                <p className="nb-caption">Arrastra los puntos de las escalas de distancia y de plomo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: distancia y plomo para no superar la dosis máxima">
                  <circle cx={SX} cy={130} r={14} fill={`${C.curve}aa`} stroke={C.ink} />
                  <text x={SX} y={166} textAnchor="middle" fontSize={11} fill={C.ink}>fuente</text>
                  {state.x > 0 && <rect x={SX + 30} y={70} width={state.x * 8} height={120} fill="#7d8390" />}
                  {state.x > 0 && <text x={SX + 30 + state.x * 4} y={206} textAnchor="middle" fontSize={11} fill={C.ink}>{`${state.x} cm`}</text>}
                  <line x1={SX + 14} y1={130} x2={personX - 12} y2={130} stroke={C.point} strokeWidth={2} strokeDasharray="6 4" opacity={0.6} />
                  <circle cx={personX} cy={104} r={9} fill="#fff" stroke={safe ? C.tangent : C.curve} strokeWidth={2} />
                  <line x1={personX} y1={113} x2={personX} y2={145} stroke={safe ? C.tangent : C.curve} strokeWidth={2} />
                  <line x1={personX - 12} y1={124} x2={personX + 12} y2={124} stroke={safe ? C.tangent : C.curve} strokeWidth={2} />
                  <line x1={personX} y1={145} x2={personX - 9} y2={165} stroke={safe ? C.tangent : C.curve} strokeWidth={2} />
                  <line x1={personX} y1={145} x2={personX + 9} y2={165} stroke={safe ? C.tangent : C.curve} strokeWidth={2} />
                  <Arrow x1={SX} y1={225} x2={personX} y2={225} color={C.muted} label={`${num(state.d)} m`} labelSide="below" width={1} />
                  <rect x={300} y={24} width={160} height={36} rx={8} fill="#fff" stroke={safe ? color : C.curve} strokeWidth={2} />
                  <text x={380} y={47} textAnchor="middle" fontSize={14} fill={safe ? color : C.curve}>{`${num(r, 2)} µSv/h`}</text>
                  <text x={380} y={76} textAnchor="middle" fontSize={10} fill={C.muted}>límite: 2,5 µSv/h</text>
                  <Scale x0={180} y={268} width={180} min={D_MIN} max={D_MAX} step={D_STEP} value={state.d} label="distancia" unit="m" color={C.point} onChange={(n) => setState((s) => (s.d === n ? s : { ...s, d: n, checked: false }))} />
                  <Scale x0={180} y={302} width={180} min={0} max={X_MAX} step={1} value={state.x} label="plomo" unit="cm" color={C.secant} onChange={(n) => setState((s) => (s.x === n ? s : { ...s, x: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
