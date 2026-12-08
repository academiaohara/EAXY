"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { Card } from "./piezas";
import { Gear } from "./mecanismos";

/** Tecnología 1.º ESO · 05 Mecanismos básicos · 7. Mecanismos cotidianos: la bicicleta. */

/** Reto: en una cuesta la rueda no puede dar más de 1,5 vueltas por pedalada; se busca la marcha que más avanza.
 *  vueltas = plato ÷ piñón. Platos 28, 38, 48; piñones de 12 a 32. La mayor relación ≤ 1,5 es 48/32 = 1,5. */
export const LIMIT = 1.5;
export const WHEEL = 2;
export const PLATES = [28, 38, 48] as const;

type State = { plate: number; sprocket: number; checked: boolean };
const INITIAL: State = { plate: 48, sprocket: 12, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const plate = typeof s.plate === "number" && (PLATES as readonly number[]).includes(s.plate) ? s.plate : 48;
  const sprocket = typeof s.sprocket === "number" && s.sprocket >= 12 && s.sprocket <= 32 && s.sprocket % 2 === 0 ? s.sprocket : 12;
  return { plate, sprocket, checked: s.checked === true };
};

export const turns = (plate: number, sprocket: number) => plate / sprocket;

/** La mejor marcha posible dentro del límite (se calcula, no se escribe a mano). */
export const BEST = PLATES.flatMap((p) => Array.from({ length: 11 }, (_, k) => ({ p, s: 12 + 2 * k })))
  .filter(({ p, s }) => turns(p, s) <= LIMIT)
  .reduce((a, b) => (turns(b.p, b.s) > turns(a.p, a.s) ? b : a));

export function checkGearing(plate: number, sprocket: number) {
  const t = turns(plate, sprocket);
  const calc = `${plate}/${sprocket} ${plainRelation(t, 2)} vueltas por pedalada`;
  if (plate === BEST.p && sprocket === BEST.s) return { ok: true, message: `Conseguido: ${calc}, justo el límite. Avanzas 1,5 · 2 = 3 m por pedalada.` };
  if (t > LIMIT) return { ok: false, message: `${calc}: es una marcha demasiado dura para la cuesta.` };
  return { ok: false, message: `${calc}: subes, pero hay otra combinación que avanza más sin pasar de 1,5.` };
}

/** Dibujo del reto. */
const M = 3;
const PX = 130;
const SX = 340;
const CY = 130;

export default function L37Bicicleta() {
  const [state, setState] = useNotebookState("tec1-37", INITIAL, validate);
  const result = state.checked ? checkGearing(state.plate, state.sprocket) : null;
  const solved = result?.ok === true;
  const t = turns(state.plate, state.sprocket);
  const rp = (state.plate * M) / 2;
  const rs = (state.sprocket * M) / 2;
  const chain = solved ? C.tangent : C.ink;

  const pages: NotebookPage[] = [
    {
      title: "Mecanismos de todos los días",
      beats: 3,
      tutor: {
        say: ["Casi todos los objetos con piezas que se mueven esconden alguno de los mecanismos del tema."],
        doubts: [{ id: "tijeras", label: "¿Unas tijeras son una palanca?", message: "Dos palancas de primer género unidas por el mismo eje, que hace de apoyo." }],
      },
    },
    {
      title: "La bicicleta por dentro",
      beats: 2,
      tutor: {
        say: ["El plato va con los pedales; el piñón, con la rueda trasera; la cadena los une."],
        doubts: [{ id: "cambio", label: "¿Qué hace el cambio?", message: "Pasa la cadena a otro plato u otro piñón: cambia la relación sin bajarte." }],
      },
    },
    {
      title: "Elige la marcha",
      done: solved,
      tutor: {
        say: ["Cambia el plato y el piñón por los que pasa la cadena."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Vueltas = plato ÷ piñón. Busca la división más grande que no pase de 1,5." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-37" title="Mecanismos cotidianos: la bicicleta" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · palancas, poleas y engranajes en casa">Mecanismos de todos los días</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Palancas: tijeras, alicates, cascanueces, la carretilla o el brazo humano.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Poleas y tornos: la persiana, el tendedero, la grúa de obra o el pozo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Engranajes y cadenas: la batidora, el reloj de agujas, el taladro de mano y la bicicleta.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Objetos cotidianos agrupados por mecanismo">
                    <Card x={240} y={70} w={260} h={50} label="palanca" sub="tijeras, alicates, carretilla" color={C.curve} />
                    {beat >= 1 && <Card x={240} y={160} w={260} h={50} label="polea y torno" sub="persiana, tendedero, grúa" color={C.secant} />}
                    {beat >= 2 && <Card x={240} y={250} w={260} h={50} label="engranaje y cadena" sub="batidora, reloj, bicicleta" color={C.tangent} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · plato, cadena, piñón">La bicicleta por dentro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cada pedalada da una vuelta al plato. La cadena arrastra el piñón, que gira con la rueda trasera. Como en los engranajes:</p>
                    <Formula tex="\text{vueltas de la rueda} = \dfrac{z_\text{plato}}{z_\text{piñón}}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Plato 44 y piñón 11: 4 vueltas por pedalada, marcha dura para llano. Plato 22 y piñón 22: 1 vuelta, marcha suave para cuestas.</p>
                    <Note tone="blue">Plato grande y piñón pequeño, avanzas más; plato pequeño y piñón grande, cuesta menos.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Plato, cadena y piñón de una bicicleta">
                    <Gear cx={150} cy={160} z={44} m={3} color={C.curve} />
                    <Gear cx={360} cy={160} z={11} m={3} color={C.secant} />
                    <line x1={150} x2={360} y1={160 - 66} y2={160 - 16.5} stroke={C.ink} strokeWidth={2} strokeDasharray="4 3" />
                    <line x1={150} x2={360} y1={160 + 66} y2={160 + 16.5} stroke={C.ink} strokeWidth={2} strokeDasharray="4 3" />
                    <text x={150} y={260} textAnchor="middle" fontSize={12} fill={C.curve}>
                      plato · 44
                    </text>
                    <text x={360} y={200} textAnchor="middle" fontSize={12} fill={C.secant}>
                      piñón · 11
                    </text>
                    {beat >= 1 && (
                      <text x={255} y={40} textAnchor="middle" fontSize={12} fill={C.ink}>
                        44 ÷ 11 = 4 vueltas por pedalada
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Elige la marcha</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En esta cuesta no puedes mover una marcha en la que la rueda dé más de 1,5 vueltas por pedalada. Elige el plato y el piñón con los que más avanzas sin pasar de ese límite.</p>
                <p className="nb-caption">Arrastra los puntos de las escalas. La rueda mide 2 m de vuelta.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: plato y piñón de una bicicleta">
                  <Gear cx={PX} cy={CY} z={state.plate} m={M} color={C.curve} />
                  <Gear cx={SX} cy={CY} z={state.sprocket} m={M} color={C.secant} />
                  <line x1={PX} x2={SX} y1={CY - rp} y2={CY - rs} stroke={chain} strokeWidth={2} strokeDasharray="4 3" />
                  <line x1={PX} x2={SX} y1={CY + rp} y2={CY + rs} stroke={chain} strokeWidth={2} strokeDasharray="4 3" />
                  <text x={240} y={28} textAnchor="middle" fontSize={12} fill={t > LIMIT ? C.derivative : C.tangent}>
                    {`${num(state.plate)} ÷ ${num(state.sprocket)} ${plainRelation(t, 2)} vueltas · avance ${plainRelation(t * WHEEL, 2)} m`}
                  </text>
                  <Scale x0={150} y={270} width={200} min={28} max={48} step={10} value={state.plate} label="plato" unit="" color={C.curve} onChange={(v) => setState((s) => (s.plate === v ? s : { ...s, plate: v, checked: false }))} />
                  <Scale x0={150} y={304} width={200} min={12} max={32} step={2} value={state.sprocket} label="piñón" unit="" color={C.secant} onChange={(v) => setState((s) => (s.sprocket === v ? s : { ...s, sprocket: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
