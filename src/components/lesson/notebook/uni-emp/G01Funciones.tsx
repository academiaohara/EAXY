"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Bloque, CAL, Flecha, Hoja, Icono, Leccion, T, levelEmpresa, pulsable, tinte } from "./dibujo";
import { BARRAS_1, DECISIONES_1, FUNCIONES, NADA, NIVELES, checkR1, renglones, siguiente } from "./tema7";
import { G01_DOUBTS } from "./tema7-dudas";
import { BarraTiempo, COLOR_FUNCION, Piramide } from "./tema7-piezas";

/** Empresa; Tema 7; 1. Las cuatro funciones directivas, los tres niveles y la diferencia entre eficaz y eficiente. */

type State = { b: number[]; d: string[]; checked: boolean };
const INITIAL: State = { b: [0, 0, 0], d: [NADA, NADA, NADA], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok =
    Array.isArray(s.b) && s.b.length === 3 && s.b.every((v) => (BARRAS_1 as readonly number[]).includes(v)) &&
    Array.isArray(s.d) && s.d.length === 3 && s.d.every((v) => (DECISIONES_1 as readonly string[]).includes(v));
  return ok ? { b: s.b!, d: s.d!, checked: s.checked === true } : INITIAL;
};

function CicloFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Planificar, organizar, dirigir personas y controlar, en ciclo">
      <Bloque x={14} y={20} w={182} h={92} n="1. Planificar" sub="200 entradas a 8 €" color={CAL.f} size={20} subSize={17} />
      <Flecha x1={202} y1={66} x2={280} y2={66} color={CAL.f} width={2.4} />
      <Bloque x={284} y={20} w={182} h={92} n="2. Organizar" sub="quién hace qué" color={CAL.ok} size={20} subSize={17} />
      <T x={240} y={166} size={19} bold color={CAL.muted}>la fiesta de fin de curso</T>
      {beat >= 1 && (
        <>
          <Flecha x1={375} y1={120} x2={375} y2={204} color={CAL.ok} width={2.4} />
          <Bloque x={284} y={208} w={182} h={92} n="3. Dirigir personas" sub="elegir, enseñar, animar" color={CAL.g} size={20} subSize={17} />
          <Flecha x1={278} y1={254} x2={202} y2={254} color={CAL.g} width={2.4} />
          <Bloque x={14} y={208} w={182} h={92} n="4. Controlar" sub="¿cuántas van?" color={CAL.p} size={20} subSize={17} />
        </>
      )}
      {beat >= 2 && (
        <>
          <Flecha x1={60} y1={204} x2={60} y2={120} color={CAL.bad} width={3} />
          <T x={74} y={192} size={18} bold color={CAL.bad} anchor="start">corregir</T>
        </>
      )}
    </Hoja>
  );
}

const EJEMPLOS = [["abrir tiendas en otro país", "innovadora; a años vista"], ["repartir los pedidos", "traduce el plan a su zona"], ["hacer los turnos", "rutinaria; de cada semana"]] as const;

export function NivelesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Pirámide de niveles directivos y reparto del tiempo de cada uno">
      <Piramide x={122} y={10} w={228} h={290} />
      {[66, 162, 252].map((y, k) =>
        beat === 0 ? (
          <g key={k}>
            <T x={250} y={y - 6} size={19} bold anchor="start">{EJEMPLOS[k]![0]}</T>
            <T x={250} y={y + 16} size={17} color={CAL.muted} anchor="start">{EJEMPLOS[k]![1]}</T>
          </g>
        ) : (
          <BarraTiempo key={k} nivel={k} x={246} y={y - 30 - k * 6} w={226} />
        ),
      )}
      {beat >= 1 &&
        FUNCIONES.map((f, k) => (
          <g key={f}>
            <rect x={248 + (k % 2) * 136} y={268 + Math.floor(k / 2) * 24} width={13} height={13} rx={2} fill={tinte(COLOR_FUNCION[k]!)} stroke={COLOR_FUNCION[k]} strokeWidth={1.5} />
            <T x={266 + (k % 2) * 136} y={280 + Math.floor(k / 2) * 24} size={16} anchor="start" color={COLOR_FUNCION[k]} bold>{f.split(" ")[0]}</T>
          </g>
        ))}
    </Hoja>
  );
}

const EQUIPOS = [
  { n: "Equipo 1", f: 5, p: 100, v: "eficaz", c: CAL.ok },
  { n: "Equipo 2", f: 4, p: 100, v: "eficaz y más eficiente", c: CAL.ok },
  { n: "Equipo 3", f: 2, p: 80, v: "no es eficaz", c: CAL.bad },
] as const;

function EficaciaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Tres equipos de reparto: furgonetas usadas y paquetes entregados sobre un objetivo de 100">
      <T x={118} y={22} size={18} bold>furgonetas</T>
      <T x={330} y={22} size={18} bold>paquetes entregados</T>
      <path d="M 430 48 V 300" stroke={CAL.p} strokeWidth={2} strokeDasharray="6 5" />
      <T x={430} y={42} size={16} bold color={CAL.p}>objetivo</T>
      {EQUIPOS.slice(0, beat + 1).map((e, k) => {
        const y = 58 + k * 86;
        return (
          <g key={e.n}>
            <T x={12} y={y + 12} size={18} bold anchor="start">{e.n}</T>
            {Array.from({ length: e.f }, (_, i) => <Icono key={i} t="camion" x={30 + i * 41} y={y + 38} s={0.62} />)}
            <rect x={240} y={y + 14} width={e.p * 1.9} height={24} fill={tinte(e.c)} stroke={e.c} strokeWidth={1.6} />
            <T x={240 + e.p * 0.95} y={y + 32} size={18} bold color={e.c}>{e.p}</T>
            <T x={240} y={y + 57} size={18} bold color={e.c} anchor="start">{e.v}</T>
          </g>
        );
      })}
    </Hoja>
  );
}

export default function G01Funciones() {
  const [state, setState] = useNotebookState("emp7-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.b, state.d) : null;
  const c = result?.ok ? CAL.ok : CAL.p;
  return (
    <Leccion
      id="emp7-01"
      title="Funciones y niveles directivos"
      level={levelEmpresa(7)}
      dudas={G01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Las cuatro funciones de dirigir",
          eyebrow: "coordinar recursos para llegar a un objetivo",
          figura: (beat) => <CicloFigure beat={beat} />,
          textos: [
            <p key="a"><strong>Planificar</strong> es decidir por adelantado qué se quiere y con qué medios. <strong>Organizar</strong> es diseñar los puestos, agruparlos en departamentos y repartir la autoridad.</p>,
            <p key="b"><strong>Dirigir personas</strong> es elegirlas, formarlas, evaluarlas y recompensarlas. <strong>Controlar</strong> es comparar lo que pasa con lo previsto.</p>,
            <div key="c">
              <p>Si no coincide, se corrige: se cambia la forma de trabajar o el propio plan. Por eso es un ciclo.</p>
              <Note>Sin plan no hay control: no habría nada con lo que comparar.</Note>
            </div>,
          ],
        },
        {
          titulo: "Tres niveles y las mismas funciones",
          eyebrow: "cambia el reparto del tiempo",
          figura: (beat) => <NivelesFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>alta dirección</strong> fija los objetivos y las grandes líneas. Los <strong>mandos intermedios</strong> los convierten en programas de su departamento. La <strong>primera línea</strong> asigna el trabajo a los operarios y evalúa su rendimiento.</p>,
            <div key="b">
              <p>Los tres niveles hacen las cuatro funciones. Arriba se dedica más tiempo a planificar y organizar; abajo, a dirigir personas y controlar.</p>
              <Note tone="red">Cae en el examen: las funciones directivas se dan en cualquier organización y en cualquier nivel de su jerarquía, no solo en las empresas ni solo en la cúspide.</Note>
            </div>,
          ],
        },
        {
          titulo: "Eficaz no es lo mismo que eficiente",
          eyebrow: "el objetivo y los recursos",
          figura: (beat) => <EficaciaFigure beat={beat} />,
          textos: [
            <p key="a">Ser <strong>eficaz</strong> es alcanzar el objetivo. El equipo 1 tenía que entregar 100 paquetes y los ha entregado: es eficaz.</p>,
            <p key="b">Ser <strong>eficiente</strong> es lograrlo con los menos recursos posibles. El equipo 2 entrega lo mismo con una furgoneta menos.</p>,
            <div key="c">
              <p>El equipo 3 saca 40 paquetes de cada furgoneta, más que nadie, pero no llega a 100. Aprovechar bien los recursos no basta.</p>
              <Note tone="red">Si un enunciado solo dice «ha alcanzado sus objetivos», la respuesta es «eficaz». Para hablar de eficiencia hacen falta los recursos.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: ¿eficaz, eficiente o las dos cosas?",
        lead: "Se miran dos datos distintos: a dónde se llegó y cuánto se gastó para llegar.",
        caption: "Primero, la eficacia; después, la eficiencia.",
        steps: [
          { tex: renglones("resultado y objetivo"), reason: "Buscamos en el enunciado el objetivo fijado y lo que se ha conseguido." },
          { tex: renglones("resultado ≥ objetivo: eficaz"), reason: "Si se alcanza, ha sido eficaz. No importa cuánto haya costado." },
          { tex: String.raw`\text{rendimiento} = \dfrac{\text{resultado}}{\text{recursos}}`, reason: "Para la eficiencia hacen falta los recursos: horas, dinero, máquinas." },
          { tex: renglones("mismo objetivo, menos recursos: más eficiente"), reason: "Comparamos con otro equipo o con otro año. Sin comparación no se puede afirmar." },
        ],
      }}
      reto={{
        titulo: "Reto: el trabajo de cada nivel",
        lead: "Una cadena de tiendas tiene tres niveles directivos. Pon en cada uno su reparto del tiempo y su decisión.",
        caption: "Pulsa cada hueco para cambiarlo. P, planificar; O, organizar; D, dirigir personas; C, controlar.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: barra de tiempo y decisión de cada nivel directivo" interactive>
            <Piramide x={102} y={10} w={190} h={296} />
            {NIVELES.map((n, k) => {
              const y = 12 + k * 102;
              const [b, d] = [state.b[k]!, state.d[k]!];
              return (
                <g key={n}>
                  <g {...pulsable(`Reparto del tiempo de ${n}: ${b ? `modelo ${b}` : "vacío"}`, () => setState((s) => ({ ...s, b: s.b.map((v, i) => (i === k ? siguiente(BARRAS_1 as readonly number[], v) : v)), checked: false })))}>
                    <rect x={208} y={y} width={264} height={38} rx={7} fill="#fff" stroke={c} strokeWidth={1.5} strokeDasharray={b ? undefined : "5 4"} />
                    {b ? <BarraTiempo nivel={b - 1} x={212} y={y + 4} w={256} h={30} /> : <T x={340} y={y + 25} size={17} color={CAL.muted}>reparto del tiempo</T>}
                  </g>
                  <g {...pulsable(`Decisión de ${n}: ${d}`, () => setState((s) => ({ ...s, d: s.d.map((v, i) => (i === k ? siguiente(DECISIONES_1 as readonly string[], v) : v)), checked: false })))}>
                    <rect x={208} y={y + 44} width={264} height={38} rx={7} fill={tinte(c)} stroke={c} strokeWidth={1.5} strokeDasharray={d === NADA ? "5 4" : undefined} />
                    <T x={340} y={y + 69} size={17} bold={d !== NADA} color={d === NADA ? CAL.muted : c}>{d === NADA ? "decisión" : d}</T>
                  </g>
                </g>
              );
            })}
          </Hoja>
        ),
      }}
    />
  );
}
