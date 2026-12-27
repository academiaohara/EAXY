"use client";

import { Note } from "../primitives";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Lienzo, T, index } from "../tec3/hoja";
import { Cells, Code, CodeFila, K, Leccion, Listing, Play, Var } from "./programacion";

/** Tecnología 4.º ESO · 05 Pensamiento computacional · 3. Listas. */

const QUEUE = ["Ana", "Luis", "Eva", "Noa"];
export const GOAL = ["Iván", "Luis", "Noa", "Sara"];
type Edit = (q: string[]) => void;
/** Las cuatro novedades de la mañana y las tres órdenes entre las que se elige. */
export const EVENTS: { what: string; options: { code: string; run: Edit }[] }[] = [
  {
    what: "1. Entra la primera de la cola",
    options: [
      { code: "cola.pop()", run: (c) => void c.pop() },
      { code: "cola.pop(0)", run: (c) => void c.shift() },
      { code: "cola.pop(1)", run: (c) => void c.splice(1, 1) },
    ],
  },
  {
    what: "2. Eva anula su cita",
    options: [
      { code: "cola.pop(2)", run: (c) => void c.splice(2, 1) },
      { code: "cola.pop(1)", run: (c) => void c.splice(1, 1) },
      { code: 'cola.remove("Eva")', run: (c) => void c.splice(c.indexOf("Eva"), 1) },
    ],
  },
  {
    what: "3. Iván trae una urgencia y pasa el primero",
    options: [
      { code: 'cola.append("Iván")', run: (c) => void c.push("Iván") },
      { code: 'cola[0] = "Iván"', run: (c) => void (c[0] = "Iván") },
      { code: 'cola.insert(0, "Iván")', run: (c) => void c.unshift("Iván") },
    ],
  },
  {
    what: "4. Sara llega y se pone la última",
    options: [
      { code: 'cola[-1] = "Sara"', run: (c) => void (c[c.length - 1] = "Sara") },
      { code: 'cola.insert(0, "Sara")', run: (c) => void c.unshift("Sara") },
      { code: 'cola.append("Sara")', run: (c) => void c.push("Sara") },
    ],
  },
];
export type Turns = { picks: number[] };

/** La cola al empezar y después de cada orden. */
export function runQueue({ picks }: Turns): string[][] {
  const states = [[...QUEUE]];
  picks.forEach((p, k) => {
    const next = [...states[k]];
    EVENTS[k].options[p].run(next);
    states.push(next);
  });
  return states;
}

export function checkQueue(s: Turns) {
  const [, first, second, third, last] = runQueue(s);
  if (first.join() !== "Luis,Eva,Noa") return { ok: false, message: `La línea 1 debía sacar a Ana, que estaba la primera, y ha sacado a ${QUEUE.find((x) => !first.includes(x))}. El primer índice es el 0.` };
  if (second.join() !== "Luis,Noa") return { ok: false, message: "La línea 2 ha sacado a Noa. Al irse Ana, los demás han avanzado un puesto y sus índices han bajado en uno." };
  if (third.join() !== "Iván,Luis,Noa") return { ok: false, message: third.includes("Luis") ? "La línea 3 ha puesto a Iván el último: append añade siempre al final." : "La línea 3 ha borrado a Luis. Asignar a cola[0] sustituye lo que había; hay que insertar." };
  if (last.join() !== GOAL.join()) return { ok: false, message: last.includes("Noa") ? "La línea 4 ha puesto a Sara la primera y debía ser la última." : "La línea 4 ha borrado a Noa. El índice −1 es el último elemento, y asignarle un valor lo sustituye." };
  return { ok: true, message: "La cola queda en orden: Iván, Luis, Noa y Sara. Nadie ha perdido su turno." };
}

const INITIAL: Turns = { picks: [0, 0, 0, 0] };
const read = (s: Partial<Turns>): Turns => ({ picks: EVENTS.map((_, k) => index(s.picks?.[k], 3, 0)) });

const STEPS = [6200, 8100, 4300, 9700];

function IndexScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Lista de pasos de cuatro días con sus índices, del 0 al 3" : "El índice 1 es el segundo elemento y el −1, el último"}>
      {() => (
        <>
          <Code x={240} y={60} text="pasos = [6200, 8100, 4300, 9700]" size={16} bold anchor="middle" color={TPAL.blueprintDark} />
          <Cells x={42} y={104} w={100} h={52} values={STEPS} size={22} tones={(k) => (beat >= 1 && k === 1 ? "on" : beat >= 1 && k === 3 ? "ok" : "plain")} />
          {beat === 0 ? (
            <T x={240} y={212} size={18} color={TPAL.muted}>
              el índice empieza en 0
            </T>
          ) : (
            <g>
              <Code x={190} y={218} text="pasos[1]" size={18} bold anchor="middle" color={TPAL.accent} />
              <Code x={390} y={218} text="pasos[-1]" size={18} bold anchor="middle" color={TPAL.ok} />
              <T x={190} y={248} size={18} color={TPAL.accent}>
                el segundo
              </T>
              <T x={390} y={248} size={18} color={TPAL.ok}>
                el último
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function EditScene({ beat }: { beat: number }) {
  const rows = [
    { code: 'bolsa.append("pan")', values: ["té", "sal", "pan"], note: "se añade al final" },
    { code: "bolsa.pop(0)", values: ["sal", "pan"], note: "sale el primero; los demás avanzan" },
    { code: 'bolsa.insert(0, "uva")', values: ["uva", "sal", "pan"], note: "entra el primero; los demás retroceden" },
  ];
  const r = rows[beat];
  const before = beat === 0 ? ["té", "sal"] : rows[beat - 1].values;
  const fresh = beat === 0 ? 2 : beat === 2 ? 0 : -1;
  return (
    <Lienzo label={`${r.code}: ${r.note}`}>
      {() => (
        <>
          <T x={84} y={88} size={17} color={TPAL.muted}>
            antes
          </T>
          <Cells x={140} y={62} w={84} h={42} values={before} size={20} indexes={false} tones={(k) => (beat === 1 && k === 0 ? "bad" : "off")} />
          <Code x={240} y={154} text={r.code} size={20} bold anchor="middle" color={TPAL.accent} />
          <T x={84} y={214} size={17} bold>
            después
          </T>
          <Cells x={140} y={188} w={84} h={42} values={r.values} size={20} tones={(k) => (k === fresh ? "ok" : "plain")} />
          <T x={240} y={286} size={18} bold color={TPAL.blueprint}>
            {r.note}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function SumScene({ beat }: { beat: number }) {
  const seen = [1, 2, 4][beat];
  const total = STEPS.slice(0, seen).reduce((a, b) => a + b, 0);
  return (
    <Lienzo label={`Tras ${seen} vueltas del bucle el total es ${total}`}>
      {() => (
        <>
          <Listing x={20} y={26} w={210} lines={["total = 0", "for p in pasos:", "    total += p"]} active={[1, 2]} size={16} row={32} />
          <Var x={270} y={62} w={84} name="p" value={String(STEPS[seen - 1])} tone="on" />
          <Var x={376} y={62} w={90} name="total" value={String(total)} tone="ok" />
          <Cells x={42} y={176} w={100} h={48} values={STEPS} size={21} tones={(k) => (k === seen - 1 ? "on" : k < seen ? "ok" : "off")} />
          <T x={240} y={284} size={18} bold color={TPAL.accent}>
            {seen === 4 ? "4 vueltas; fin del bucle" : `vuelta ${seen} de 4`}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function QueueScene({ state, tested, onChange }: { state: Turns; tested: boolean; onChange: (s: Turns) => void }) {
  const states = runQueue(state);
  const ok = checkQueue(state).ok;
  const draw = (k: number) => (
    <>
      <T x={12} y={210} size={15} bold anchor="start" color={TPAL.accent}>
        {k === 0 ? "cola al abrir" : `cola tras la línea ${k}`}
      </T>
      <Cells x={12} y={222} w={74} h={38} values={states[k]} size={17} tones={() => (tested && k === 4 ? (ok ? "ok" : "bad") : "plain")} />
    </>
  );
  return (
    <Lienzo label={`Cola del taller: ${states[tested ? 4 : 0].join(", ")}`}>
      {() => (
        <>
          {EVENTS.map((e, k) => (
            <CodeFila key={e.what} x={12} y={16 + k * 45} w={456} title={e.what} options={e.options.map((o) => o.code)} active={state.picks[k]} name={`línea ${k + 1}`} size={11} onPick={(p) => onChange({ picks: state.picks.map((v, i) => (i === k ? p : v)) })} />
          ))}
          {tested ? <Play key={state.picks.join("")} total={5} ms={800}>{draw}</Play> : draw(0)}
          {tested && <Badge x={396} y={302} text={ok ? "cola correcta" : "cola equivocada"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

export default function L32Listas() {
  return (
    <Leccion
      id="tec4-32"
      title="Listas"
      teoria={[
        {
          eyebrow: "índices",
          title: "Muchos datos, un solo nombre",
          tutor: { say: ["Una lista de 4 elementos tiene los índices 0, 1, 2 y 3."], doubts: [{ id: "fuera", label: "¿Y si pido el índice 4?", message: "El programa se detiene con un IndexError, porque ese elemento no existe." }] },
          scene: (beat) => <IndexScene beat={beat} />,
          steps: [
            <p key="a">Una <strong>lista</strong> guarda varios valores en orden. Aquí, los pasos de cuatro días. Cada casilla tiene un <strong>índice</strong>, y el primero es el 0.</p>,
            <p key="b"><K>pasos[1]</K> es, por tanto, el segundo valor. El índice −1 da el último sin tener que contar. <K>len(pasos)</K> dice cuántos hay: 4.</p>,
          ],
        },
        {
          eyebrow: "cambios",
          title: "Añadir, quitar e insertar",
          tutor: { say: ["Después de quitar o insertar, vuelve a contar los índices."] },
          scene: (beat) => <EditScene beat={beat} />,
          steps: [
            <p key="a"><K>append</K> añade un elemento al final de la lista.</p>,
            <p key="b"><K>pop(0)</K> saca el elemento del índice 0. Los siguientes avanzan y <strong>cambian de índice</strong>.</p>,
            <div key="c">
              <p><K>insert(0, x)</K> hace sitio delante sin borrar nada.</p>
              <Note tone="red"><K>bolsa[0] = x</K> no inserta: sustituye lo que había.</Note>
            </div>,
          ],
        },
        {
          eyebrow: "recorrido",
          title: "Recorrer y acumular",
          tutor: { say: ["El acumulador empieza en 0, fuera del bucle."], doubts: [{ id: "dentro", label: "¿Y si pongo total = 0 dentro?", message: "Se borraría en cada vuelta y al final solo quedaría el último valor." }] },
          scene: (beat) => <SumScene beat={beat} />,
          steps: [
            <p key="a">El bucle <K>for</K> toma los elementos de uno en uno. En la primera vuelta, <K>p</K> vale 6200 y se suma a <K>total</K>.</p>,
            <p key="b">En la segunda, <K>p</K> vale 8100. <K>total</K> es un <strong>acumulador</strong>: conserva lo que ya llevaba.</p>,
            <p key="c">Tras la cuarta vuelta el bucle acaba. La media sería <K>total / len(pasos)</K>, 7075 pasos al día.</p>,
          ],
        },
      ]}
      reto={{
        eyebrow: "un taller de bicicletas",
        title: "Lleva la cola de un taller",
        lead: <>La cola empieza con Ana, Luis, Eva y Noa. Durante la mañana hay cuatro cambios. Al final debe quedar Iván, Luis, Noa y Sara.</>,
        hint: "Elige la orden que corresponde a cada cambio y ejecuta. Se cumplen de arriba abajo, sobre la cola que deja la anterior.",
        action: "Ejecutar las órdenes",
        initial: INITIAL,
        read,
        check: checkQueue,
        scene: (s, tested, onChange) => <QueueScene state={s} tested={tested} onChange={onChange} />,
        tutor: { say: ["Anota cómo queda la cola después de cada línea."], doubts: [{ id: "pista", label: "Dame una pista", message: "Cuando sale Ana, Eva deja de tener el índice 2. Cuenta otra vez desde el 0." }] },
      }}
    />
  );
}
