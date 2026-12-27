"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Bloque, Flecha, Hoja, Icono, Leccion, Marco, levelEmpresa, pulsable, tinte, type TipoIcono } from "./dibujo";
import { T } from "./tema5-piezas";
import { PIEZAS_1, ZONAS_1, checkR1, renglones } from "./tema5";
import { E01_DOUBTS } from "./tema5-dudas";

/** Empresa; Tema 5; 1. La función de producción. */

type State = { z: number[]; checked: boolean };
const INITIAL: State = { z: PIEZAS_1.map(() => 0), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.z) && s.z.length === PIEZAS_1.length && s.z.every((v) => Number.isInteger(v) && v >= 0 && v < ZONAS_1.length) ? { z: s.z, checked: s.checked === true } : INITIAL;
};

function TransformarFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Los factores entran en el proceso y salen productos y residuos">
      <Marco x={10} y={20} w={128} h={280} n="Factores" color={CAL.f}>
        <Icono t="materia" x={74} y={86} n="madera" size={17} />
        <Icono t="operario" x={74} y={162} n="trabajo" size={17} />
        <Icono t="maquina" x={74} y={238} n="máquinas" size={17} />
      </Marco>
      {beat >= 1 && (
        <>
          <Flecha x1={142} y1={160} x2={172} y2={160} width={3} />
          <Marco x={176} y={20} w={128} h={280} n="Proceso" color={CAL.p}>
            <Icono t="engranaje" x={240} y={132} s={1.5} />
            <T x={240} y={206} size={18}>cortar</T>
            <T x={240} y={230} size={18}>montar</T>
            <T x={240} y={254} size={18}>barnizar</T>
          </Marco>
        </>
      )}
      {beat >= 2 && (
        <>
          <Flecha x1={308} y1={160} x2={338} y2={160} width={3} />
          <Marco x={342} y={20} w={128} h={280} n="Resultados" color={CAL.ok}>
            <g transform="translate(406 100)">
              <path d="M -40 -14 H 40 L 34 -4 H -46 Z" fill="#dcb483" stroke="#334155" strokeWidth={1.5} strokeLinejoin="round" />
              <path d="M -46 -4 H 34 V 2 H -46 Z M 34 -4 L 40 -14 V -8 L 34 2 Z" fill="#c2935c" stroke="#334155" strokeWidth={1.3} strokeLinejoin="round" />
              {[-42, 25].map((x) => <rect key={x} x={x} y={2} width={6} height={28} fill="#c2935c" stroke="#334155" strokeWidth={1.2} />)}
            </g>
            <T x={406} y={154} size={18} bold color={CAL.ok}>mesa</T>
            <path d="M 362 238 Q 384 206 406 214 Q 430 206 450 238 Z" fill="#eccda5" stroke="#c2935c" strokeWidth={1.5} />
            <T x={406} y={262} size={18} bold color={CAL.muted}>serrín</T>
          </Marco>
        </>
      )}
    </Hoja>
  );
}

function DentroFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Tareas, flujos y almacenamiento dentro del proceso">
      <T x={240} y={30} size={20} bold color={CAL.p}>Tareas</T>
      <Icono t="operario" x={76} y={78} s={1.2} n="a mano" size={17} />
      <Icono t="maquina" x={218} y={78} s={1.1} />
      <Icono t="operario" x={270} y={82} s={0.85} />
      <T x={244} y={124} size={17} bold>mecanización</T>
      <Icono t="maquina" x={394} y={78} s={1.1} />
      <rect x={424} y={48} width={34} height={24} rx={3} fill="#475569" stroke="#334155" strokeWidth={1.4} />
      <path d="M 430 60 h 6 l 4 -6 l 5 11 l 3 -5 h 5" fill="none" stroke="#86efac" strokeWidth={1.8} />
      <T x={396} y={124} size={17} bold>automatización</T>
      {beat >= 1 && (
        <>
          <path d="M 14 144 H 466" stroke={CAL.cardBorder} strokeWidth={1.5} />
          <T x={110} y={172} size={20} bold color={CAL.f}>Flujos</T>
          <Bloque x={22} y={190} w={64} h={40} n="corte" size={17} />
          <Bloque x={136} y={190} w={70} h={40} n="montaje" size={17} />
          <Flecha x1={90} y1={210} x2={132} y2={210} width={3} color={CAL.f} />
          <T x={110} y={258} size={17}>se mueven piezas</T>
          <T x={110} y={280} size={17}>y también órdenes</T>
        </>
      )}
      {beat >= 2 && (
        <>
          <path d="M 240 156 V 300" stroke={CAL.cardBorder} strokeWidth={1.5} />
          <T x={354} y={172} size={20} bold color={CAL.g}>Almacenamiento</T>
          <Icono t="almacen" x={354} y={214} s={1.3} />
          <T x={354} y={268} size={17}>piezas en espera:</T>
          <T x={354} y={290} size={17}>ocupan sitio y dinero</T>
        </>
      )}
    </Hoja>
  );
}

const OBJETIVOS: readonly { t: TipoIcono; n: string; a: string; b: string; color: string; beat: number }[] = [
  { t: "documento", n: "Calidad", a: "cumple el diseño", b: "y lo que se espera", color: CAL.f, beat: 0 },
  { t: "monedas", n: "Coste", a: "lo mismo gastando", b: "menos", color: CAL.g, beat: 0 },
  { t: "reloj", n: "Plazo", a: "rápido y en la", b: "fecha prometida", color: CAL.p, beat: 1 },
  { t: "engranaje", n: "Flexibilidad", a: "cambiar producto", b: "o cantidad", color: CAL.ok, beat: 1 },
];
function ObjetivosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Objetivos de producción: calidad, coste, plazo y flexibilidad">
      {OBJETIVOS.map((o, k) => {
        if (beat < o.beat) return null;
        const x = 10 + (k % 2) * 234;
        const y = 14 + Math.floor(k / 2) * 122;
        return (
          <g key={o.n}>
            <rect x={x} y={y} width={226} height={110} rx={10} fill={tinte(o.color)} stroke={o.color} strokeWidth={1.7} />
            <Icono t={o.t} x={x + 40} y={y + 56} />
            <T x={x + 146} y={y + 36} size={21} bold color={o.color}>{o.n}</T>
            <T x={x + 146} y={y + 64} size={17}>{o.a}</T>
            <T x={x + 146} y={y + 86} size={17}>{o.b}</T>
          </g>
        );
      })}
      {beat >= 2 && <T x={240} y={284} size={19} bold color={CAL.muted}>Además: servicio y medio ambiente</T>}
    </Hoja>
  );
}

const COLOR = [CAL.muted, CAL.f, CAL.p, CAL.ok] as const;
const ICONO: Record<string, TipoIcono> = { Tableros: "materia", Carpintera: "operario", Cortar: "maquina", Barnizar: "engranaje" };

export default function E01Funcion() {
  const [state, setState] = useNotebookState("emp5-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.z) : null;
  /** Sitio de la ficha k: su turno dentro de la columna en la que está, o su hueco de la bandeja. */
  const sitio = (k: number): [number, number] => {
    const z = state.z[k]!;
    if (z === 0) return [80 + (k % 3) * 160, 248 + Math.floor(k / 3) * 40];
    const turno = state.z.slice(0, k).filter((v) => v === z).length;
    return [80 + (z - 1) * 160, 56 + turno * 29];
  };
  return (
    <Leccion
      id="emp5-01"
      title="La función de producción"
      level={levelEmpresa(5)}
      dudas={E01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "De factores a productos",
          eyebrow: "producir es añadir valor",
          figura: (beat) => <TransformarFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>función de producción</strong> es la parte de la empresa que fabrica el producto o presta el servicio. Parte de unos <strong>factores</strong>: materiales, trabajo, máquinas y energía.</p>,
            <p key="b">El <strong>proceso</strong> los transforma. Unos tableros de 60 € acaban en una mesa de 200 €: esa diferencia es el <strong>valor añadido</strong>.</p>,
            <div key="c">
              <p>Los <strong>resultados</strong> son los productos, y también los subproductos y los residuos.</p>
              <Note>Un hospital o una empresa de transporte también tienen función de producción: su producto es un servicio.</Note>
            </div>,
          ],
        },
        {
          titulo: "Qué pasa dentro del proceso",
          eyebrow: "tareas, flujos y almacenes",
          figura: (beat) => <DentroFigure beat={beat} />,
          textos: [
            <p key="a">Las <strong>tareas</strong> actúan sobre el material. Si una persona controla la máquina, es <strong>mecanización</strong>; si la máquina se controla sola, <strong>automatización</strong>.</p>,
            <p key="b">Los <strong>flujos</strong> llevan bienes o información de una tarea a la siguiente. Mover una pieza cuesta dinero y no la mejora.</p>,
            <div key="c">
              <p>El <strong>almacenamiento</strong> es material parado, o datos guardados, hasta que se usan.</p>
              <Note>La Industria 4.0 conecta las tres cosas: máquinas y almacenes se pasan datos y el proceso se ajusta solo.</Note>
            </div>,
          ],
        },
        {
          titulo: "Cuatro objetivos que compiten",
          eyebrow: "calidad, coste, plazo y flexibilidad",
          figura: (beat) => <ObjetivosFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>calidad</strong> es doble: interna, si la pieza cumple el diseño, y externa, si cumple lo que espera el cliente. El <strong>coste</strong> mide cuánto se gasta en producir lo mismo.</p>,
            <p key="b">El <strong>plazo</strong> es tardar poco y cumplir la fecha. La <strong>flexibilidad</strong> es poder cambiar de producto o de cantidad sin que se dispare el coste.</p>,
            <div key="c">
              <p>A ellos se suman el <strong>servicio</strong>, antes y después de la venta, y la <strong>protección del medio ambiente</strong>.</p>
              <Note tone="red">No se puede ser el mejor en todo. Un menú del día gana en coste y plazo; un restaurante de autor, en calidad.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: elegir la prioridad",
        lead: "Una empresa no puede mejorar todos los objetivos a la vez. La prioridad sale de lo que valora su cliente y de su estrategia.",
        caption: "Primero el cliente; después, el proceso.",
        steps: [
          { tex: renglones("¿por qué compra el cliente?"), reason: "Buscamos el motivo principal: precio, calidad, rapidez o variedad." },
          { tex: renglones("precio: coste", "rapidez: plazo", "variedad: flexibilidad"), reason: "Lo traducimos a un objetivo de producción." },
          { tex: renglones("¿qué objetivo se resiente?"), reason: "Miramos qué se pierde: más variedad suele traer más coste." },
          { tex: renglones("objetivo = estrategia de la empresa"), reason: "Comprobamos que encaja con la estrategia: quien compite en precio no puede descuidar el coste." },
        ],
      }}
      reto={{
        titulo: "Reto: el taller de mesas",
        lead: "Coloca cada ficha donde le toca en un taller que fabrica mesas: lo que entra, lo que se hace y lo que sale.",
        caption: "Pulsa una ficha para llevarla a la columna siguiente.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: seis fichas y tres columnas, factores, proceso y resultados" interactive>
            {[1, 2, 3].map((z) => <Marco key={z} x={6 + (z - 1) * 160} y={6} w={148} h={204} n={["Factores", "Proceso", "Resultados"][z - 1]!} color={COLOR[z]} />)}
            <Flecha x1={155} y1={110} x2={165} y2={110} width={2} />
            <Flecha x1={315} y1={110} x2={325} y2={110} width={2} />
            {state.z.includes(0) && <rect x={6} y={222} width={468} height={92} rx={10} fill="none" stroke={CAL.muted} strokeWidth={1.4} strokeDasharray="7 5" />}
            {PIEZAS_1.map((p, k) => {
              const [x, y] = sitio(k);
              const c = result?.ok ? CAL.ok : COLOR[state.z[k]!]!;
              return (
                <g key={p.n} {...pulsable(`${p.n}: ${ZONAS_1[state.z[k]!]}`, () => setState((s) => ({ z: s.z.map((v, i) => (i === k ? (v + 1) % 4 : v)), checked: false })))}>
                  <rect x={x - 66} y={y - 13} width={132} height={state.z[k] === 0 ? 32 : 26} rx={7} fill="#fff" stroke={c} strokeWidth={1.7} />
                  {ICONO[p.n] && <Icono t={ICONO[p.n]!} x={x - 48} y={y + (state.z[k] === 0 ? 3 : 0)} s={0.42} />}
                  <T x={x + (ICONO[p.n] ? 12 : 0)} y={y + (state.z[k] === 0 ? 9 : 6)} size={18} bold color={state.z[k] === 0 ? CAL.ink : c}>{p.n}</T>
                </g>
              );
            })}
          </Hoja>
        ),
      }}
    />
  );
}
