"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Flecha, Hoja, Icono, Leccion, Tabla, levelEmpresa, pulsable, tinte } from "./dibujo";
import { Camisa, T } from "./tema5-piezas";
import { INICIAL_7, PEDIDOS_7, PUESTOS_7, accion7, checkR7, renglones, type S7 } from "./tema5";
import { E07_DOUBTS } from "./tema5-dudas";

/** Empresa; Tema 5; 7. Justo a tiempo. */

type State = S7 & { checked: boolean };
const INITIAL: State = { ...INICIAL_7, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.k) && s.k.length === 3 && s.k.every((v) => Number.isInteger(v) && v >= 0 && v <= 3) && Number.isInteger(s.servidas) && s.servidas! >= 0 && s.servidas! <= PEDIDOS_7;
  return ok ? { k: s.k!, servidas: s.servidas!, exceso: s.exceso === true, checked: s.checked === true } : INITIAL;
};

const XS = [62, 182, 302, 422];
function TirarFigure({ beat }: { beat: number }) {
  const fila = (y: number, pila: number, color: string, tira: boolean) => (
    <g>
      {[0, 1, 2].map((k) => <Icono key={k} t="maquina" x={XS[k]!} y={y} s={0.85} />)}
      <Icono t="persona" x={XS[3]!} y={y - 2} s={1} />
      {[0, 1, 2].map((k) => (
        <g key={k}>
          {Array.from({ length: pila }, (_, i) => <Icono key={i} t="caja" x={XS[k]! + 60} y={y + 10 - i * 17} s={0.5} />)}
          {tira && <Flecha x1={XS[k]! + 104} y1={y + 42} x2={XS[k]! + 18} y2={y + 42} color={color} width={2.4} dashed />}
        </g>
      ))}
    </g>
  );
  return (
    <Hoja label="Empujar: cada puesto produce y se acumulan cajas. Tirar: el pedido va del cliente hacia atrás">
      <T x={14} y={24} size={19} bold anchor="start" color={CAL.bad}>Empujar: producir y esperar a vender</T>
      {fila(98, 4, CAL.bad, false)}
      <T x={422} y={140} size={16}>cliente</T>
      {beat >= 1 && (
        <>
          <path d="M 14 156 H 466" stroke={CAL.cardBorder} strokeWidth={1.5} />
          <T x={14} y={182} size={19} bold anchor="start" color={CAL.ok}>Tirar: solo lo que se ha pedido</T>
          {fila(228, 1, CAL.ok, true)}
          <T x={240} y={300} size={17} bold color={CAL.ok}>el pedido viaja hacia atrás</T>
        </>
      )}
    </Hoja>
  );
}

function AguaFigure({ beat }: { beat: number }) {
  const y = beat === 0 ? 116 : 196;
  const rocas = [
    { x: 92, a: "averías", h: 92 },
    { x: 240, a: "defectos", h: 110 },
    { x: 388, a: "retrasos", h: 84 },
  ];
  return (
    <Hoja label="Las existencias son el agua que tapa los problemas; al bajar, las rocas asoman">
      {rocas.map((r) => <path key={r.x} d={`M ${r.x - 62} 296 L ${r.x - 34} ${296 - r.h * 0.7} L ${r.x - 6} ${296 - r.h} L ${r.x + 26} ${296 - r.h * 0.8} L ${r.x + 62} 296 Z`} fill="#94a3b8" stroke="#334155" strokeWidth={1.8} strokeLinejoin="round" />)}
      <rect x={10} y={y} width={460} height={296 - y} fill={CAL.f} opacity={0.24} />
      <path d={`M 10 ${y} q 14 -7 28 0 ${"t 28 0 ".repeat(15)} H 470`} fill="none" stroke={CAL.f} strokeWidth={2} />
      <rect x={10} y={296} width={460} height={12} fill="#cbd5e1" stroke="#334155" strokeWidth={1.4} />
      <g transform={`translate(${beat === 0 ? 240 : 165} ${y - 2})`}>
        <path d="M -44 -14 H 44 L 32 8 H -34 Z" fill="#c2683f" stroke="#334155" strokeWidth={1.7} strokeLinejoin="round" />
        <path d="M 0 -14 V -62 L 28 -22 H 0" fill="#fff" stroke="#334155" strokeWidth={1.7} strokeLinejoin="round" />
      </g>
      {rocas.map((r) => <T key={r.a} x={r.x} y={284} size={18} bold color="#fff">{r.a}</T>)}
      <T x={14} y={26} size={19} bold anchor="start" color={CAL.f}>{beat === 0 ? "muchas existencias: todo parece ir bien" : "pocas existencias: los problemas se ven"}</T>
    </Hoja>
  );
}

function ClavesFigure({ beat }: { beat: number }) {
  const filas = [
    ["Existencias", "muchas", "mínimas"],
    ["Lotes", "grandes", "pequeños"],
    ["Máquinas", "especializadas", "se ajustan rápido"],
    ["Operarios", "una sola tarea", "varias tareas"],
    ["Calidad", "revisar al final", "en cada puesto"],
    ["Proveedores", "muchos", "pocos y estables"],
  ];
  return (
    <Hoja label="Comparación entre producción en masa y justo a tiempo">
      <Tabla
        x={10}
        y={14}
        rh={42}
        size={18}
        headSize={18}
        cols={[{ w: 124, head: "" }, { w: 156, head: "En masa" }, { w: 180, head: "Justo a tiempo" }]}
        filas={filas.slice(0, beat >= 1 ? 6 : 3)}
        tono={(_, j) => (j === 2 ? { fill: CAL.okTint, color: CAL.ok } : undefined)}
      />
    </Hoja>
  );
}

export default function E07Jit() {
  const [state, setState] = useNotebookState("emp5-07", INITIAL, validate);
  const result = state.checked ? checkR7(state) : null;
  const actua = (a: number) => setState((s) => ({ ...accion7(s, a), checked: false }));
  return (
    <Leccion
      id="emp5-07"
      title="Justo a tiempo"
      level={levelEmpresa(5)}
      dudas={E07_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Empujar o tirar",
          eyebrow: "quién da la orden de producir",
          figura: (beat) => <TirarFigure beat={beat} />,
          textos: [
            <p key="a">En la producción en masa cada puesto fabrica según un plan y <strong>empuja</strong> las piezas al siguiente. Lo que no se vende se acumula.</p>,
            <div key="b">
              <p>En el sistema <strong>justo a tiempo</strong> (JIT) manda el pedido: cada puesto produce solo lo que le pide el siguiente, cuando lo pide y en la cantidad que pide.</p>
              <Note>La orden va en una tarjeta, el <em>kanban</em>, que vuelve hacia atrás con cada caja vacía.</Note>
            </div>,
          ],
        },
        {
          titulo: "Las existencias tapan los problemas",
          eyebrow: "el lago y las rocas",
          figura: (beat) => <AguaFigure beat={beat} />,
          textos: [
            <p key="a">Con el almacén lleno, si se avería una máquina se tira de las existencias y nadie se entera. El problema sigue ahí, y el almacén cuesta dinero.</p>,
            <div key="b">
              <p>Al <strong>bajar las existencias</strong>, los fallos aparecen y hay que resolverlos.</p>
              <Note tone="green">Por eso reducir al mínimo los inventarios es el rasgo clave del JIT. Es lo que pregunta el examen.</Note>
            </div>,
          ],
        },
        {
          titulo: "Qué hace falta para que funcione",
          eyebrow: "JIT frente a producción en masa",
          figura: (beat) => <ClavesFigure beat={beat} />,
          textos: [
            <p key="a">Para hacer lotes pequeños hay que cambiar de producto a menudo. Eso exige máquinas <strong>fáciles de ajustar</strong>.</p>,
            <div key="b">
              <p>También operarios <strong>versátiles</strong>, calidad controlada en cada puesto y pocos proveedores, con acuerdos a largo plazo.</p>
              <Note tone="red">Trampas del examen: trabajadores especialistas, máquinas difíciles de ajustar o almacenes para los picos de demanda son lo contrario del JIT.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: producir con kanban",
        lead: "El pedido entra por el final de la cadena y va hacia el principio, puesto a puesto.",
        caption: "Un hueco es una orden. Sin hueco, el puesto espera.",
        steps: [
          { tex: renglones("el cliente se lleva una unidad"), reason: "Empezamos siempre por el último contenedor, donde queda un hueco." },
          { tex: renglones("hueco: el último puesto repone"), reason: "Ese puesto coge una pieza del contenedor anterior y rellena el suyo." },
          { tex: renglones("hueco anterior: repone el de antes"), reason: "Al cogerla deja otro hueco, que es la orden para el puesto de detrás." },
          { tex: renglones("sin hueco: no se produce"), reason: "Con los contenedores llenos nadie trabaja para el almacén." },
        ],
      }}
      reto={{
        titulo: "Reto: sirve tres camisas sin acumular",
        lead: "En cada contenedor cabe una camisa. Sirve tres pedidos y deja los contenedores llenos, sin que nunca haya dos camisas en el mismo.",
        caption: "Pulsa al cliente para entregarle una camisa, y un puesto para que produzca.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: tres puestos con su contenedor y un cliente" interactive>
            {PUESTOS_7.map((p, k) => {
              const x = 10 + k * 118;
              return (
                <g key={p}>
                  <g {...pulsable(`Trabaja el puesto ${p}`, () => actua(k))}>
                    <rect x={x + 2.5} y={47.5} width={104} height={92} rx={9} fill="#dbe3ec" />
                    <rect x={x} y={44} width={104} height={92} rx={9} fill={CAL.pTint} stroke={CAL.p} strokeWidth={1.7} />
                    <Icono t="maquina" x={x + 52} y={80} s={1} />
                    <T x={x + 52} y={127} size={19} bold color={CAL.p}>{p}</T>
                  </g>
                  <Flecha x1={x + 52} y1={142} x2={x + 52} y2={170} width={2.4} />
                  <rect x={x + 4} y={174} width={96} height={70} rx={6} fill={state.k[k]! > 1 ? CAL.badTint : "#fff"} stroke={state.k[k]! > 1 ? CAL.bad : result?.ok ? CAL.ok : CAL.axis} strokeWidth={2} strokeDasharray={state.k[k] === 0 ? "6 5" : undefined} />
                  {Array.from({ length: state.k[k]! }, (_, i) => <Camisa key={i} x={x + 52 + (i - (state.k[k]! - 1) / 2) * 30} y={209} s={state.k[k]! > 1 ? 1.1 : 1.7} />)}
                  {state.k[k] === 0 && <T x={x + 52} y={215} size={17} color={CAL.muted}>hueco</T>}
                  {k < 2 && <Flecha x1={x + 104} y1={209} x2={x + 128} y2={128} width={2} color={CAL.muted} />}
                </g>
              );
            })}
            <Flecha x1={350} y1={209} x2={374} y2={140} width={2} color={CAL.muted} />
            <g {...pulsable("Entregar una camisa al cliente", () => actua(3))}>
              <rect x={364} y={44} width={108} height={92} rx={9} fill={tinte(CAL.f)} stroke={CAL.f} strokeWidth={1.7} />
              <Icono t="persona" x={418} y={78} s={1.05} />
              <T x={418} y={127} size={19} bold color={CAL.f}>Cliente</T>
            </g>
            <T x={418} y={230} size={17} bold>{`servidas: ${state.servidas} de ${PEDIDOS_7}`}</T>
            {Array.from({ length: PEDIDOS_7 }, (_, i) => <Camisa key={i} x={386 + i * 33} y={186} s={1.1} color={i < state.servidas ? CAL.ok : CAL.muted} />)}
            <g {...pulsable("Vaciar y empezar de nuevo", () => setState(INITIAL))}>
              <rect x={372} y={268} width={98} height={34} rx={7} fill="#fff" stroke={CAL.muted} strokeWidth={1.5} />
              <T x={421} y={291} size={18} bold color={CAL.muted}>vaciar</T>
            </g>
            <T x={14} y={26} size={17} anchor="start" color={CAL.muted}>puestos</T>
            <T x={14} y={268} size={17} anchor="start" color={CAL.muted}>contenedores: máximo, una camisa</T>
            {state.exceso && <T x={14} y={294} size={18} bold anchor="start" color={CAL.bad}>se ha acumulado una de más</T>}
          </Hoja>
        ),
      }}
    />
  );
}
