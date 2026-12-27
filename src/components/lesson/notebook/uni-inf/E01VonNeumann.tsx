"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { T, Tabla } from "./dibujo";
import { Aparato, Bloque, Bus, Marco } from "./hardware";
import { LEVEL_5, NADA, PARTES_1, PISTAS_1, checkR1, renglones, siguiente } from "./tema5";
import { E01_DOUBTS } from "./tema5-dudas";

/** Fundamentos de Informática · Tema 5 · 1. Las partes de un ordenador: el esquema de Von Neumann. */

type State = { h: string[]; checked: boolean };
const INITIAL: State = { h: PISTAS_1.map(() => NADA), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.h) && s.h.length === PISTAS_1.length && s.h.every((v) => (PARTES_1 as readonly string[]).includes(v)) ? { h: s.h, checked: s.checked === true } : INITIAL;
};

function HardSoftFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Hardware: piezas físicas. Software: programas">
      <Marco x={14} y={20} w={452} h={128} n="Hardware" color={CAL.f}>
        <Aparato t="pc" x={74} y={84} n="ordenador" />
        <Aparato t="ram" x={184} y={84} n="memoria" />
        <Aparato t="hdd" x={292} y={84} n="disco" />
        <Aparato t="teclado" x={400} y={84} n="teclado" />
      </Marco>
      {beat >= 1 && (
        <Marco x={14} y={168} w={452} h={130} n="Software" color={CAL.ok}>
          <Bloque x={34} y={206} w={124} h={70} n="Navegador" sub="aplicación" color={CAL.ok} />
          <Bloque x={178} y={206} w={124} h={70} n="Python" sub="desarrollo" color={CAL.ok} />
          <Bloque x={322} y={206} w={124} h={70} n="Linux" sub="sistema" color={CAL.ok} />
        </Marco>
      )}
    </Hoja>
  );
}

export function EsquemaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Esquema de Von Neumann: CPU, memoria principal, entrada/salida, periféricos y buses">
      <Marco x={14} y={14} w={196} h={150} n="CPU" color={CAL.f}>
        <Bloque x={26} y={44} w={172} h={32} n="Unidad de control" size={17} />
        <Bloque x={26} y={84} w={172} h={32} n="ALU" size={17} />
        <Bloque x={26} y={124} w={172} h={30} n="Registros" size={17} />
      </Marco>
      <Bloque x={250} y={14} w={216} h={150} n="Memoria principal" sub="programas y datos" color={CAL.g} size={20} subSize={17} />
      {beat >= 1 && (
        <>
          <Bloque x={108} y={250} w={142} h={54} n="Unidad de E/S" color={CAL.ok} size={17} />
          <Bus x1={252} y1={277} x2={306} y2={277} g={11} color={CAL.muted} doble />
          <Bloque x={308} y={250} w={158} h={54} n="Periféricos" sub="teclado, pantalla…" color={CAL.p} size={17} />
        </>
      )}
      {beat >= 2 && (
        <>
          <Bus x1={14} y1={210} x2={466} y2={210} g={17} color={CAL.bad} doble />
          <T x={240} y={216} size={18} bold color={CAL.bad}>buses</T>
          <Bus x1={112} y1={168} x2={112} y2={200} g={9} color={CAL.bad} doble />
          <Bus x1={358} y1={168} x2={358} y2={200} g={9} color={CAL.bad} doble />
          <Bus x1={186} y1={220} x2={186} y2={248} g={9} color={CAL.bad} doble />
        </>
      )}
    </Hoja>
  );
}

function ProgramaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Las instrucciones y los datos comparten la memoria principal">
      <T x={284} y={32} size={19} bold color={CAL.g}>Memoria principal</T>
      <Tabla
        x={168}
        y={44}
        rh={32}
        size={18}
        headSize={15}
        cols={[{ w: 82, head: "Posición" }, { w: 130, head: "Contenido" }]}
        filas={[["0", "CARGA 4"], ["1", "SUMA 5"], ["2", "GUARDA 6"], ["…", "…"], ["4", "12"], ["5", "5"], ["6", "0"]]}
        tono={(i, j) => (j === 0 || i === 3 ? undefined : i < 3 ? { fill: CAL.fTint, color: CAL.f } : { fill: CAL.okTint, color: CAL.ok })}
      />
      <path d="M 386 78 q 8 0 8 10 v 26 q 0 9 6 10 q -6 1 -6 10 v 26 q 0 10 -8 10" fill="none" stroke={CAL.f} strokeWidth={1.8} />
      <T x={406} y={130} size={16} anchor="start" bold color={CAL.f}>programa</T>
      <path d="M 386 206 q 8 0 8 10 v 26 q 0 9 6 10 q -6 1 -6 10 v 26 q 0 10 -8 10" fill="none" stroke={CAL.ok} strokeWidth={1.8} />
      <T x={406} y={258} size={16} anchor="start" bold color={CAL.ok}>datos</T>
      {beat >= 1 && (
        <>
          <Aparato t="hdd" x={46} y={126} s={1.2} n="disco" />
          <Bus x1={86} y1={126} x2={162} y2={126} g={13} color={CAL.p} />
          <T x={122} y={102} size={18} bold color={CAL.p}>cargar</T>
        </>
      )}
    </Hoja>
  );
}

export default function E01VonNeumann() {
  const [state, setState] = useNotebookState("inf5-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.h) : null;
  const hueco = (k: number, x: number, y: number, w: number, h: number) => (
    <Bloque
      key={k}
      x={x}
      y={y}
      w={w}
      h={h}
      n={state.h[k]!}
      sub={PISTAS_1[k]}
      size={17}
      color={result?.ok ? CAL.ok : CAL.p}
      label={`Hueco «${PISTAS_1[k]}»`}
      onPress={() => setState((s) => ({ h: s.h.map((v, i) => (i === k ? siguiente(PARTES_1 as readonly string[], v) : v)), checked: false }))}
    />
  );
  return (
    <Leccion
      id="inf5-01"
      title="Las partes de un ordenador"
      level={LEVEL_5}
      dudas={E01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Hardware y software",
          eyebrow: "lo que se toca y lo que se ejecuta",
          figura: (beat) => <HardSoftFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>hardware</strong> es el conjunto de piezas físicas del ordenador.</p>,
            <div key="b">
              <p>El <strong>software</strong> es el conjunto de programas que se ejecutan en él.</p>
              <Note>Por separado no sirven de nada. Juntos forman un sistema informático.</Note>
            </div>,
          ],
        },
        {
          titulo: "El esquema de Von Neumann",
          eyebrow: "el dibujo que pide el examen",
          figura: (beat) => <EsquemaFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>CPU</strong>, o procesador, ejecuta los programas. La <strong>memoria principal</strong> los guarda mientras se usan, junto con sus datos.</p>,
            <p key="b">La <strong>unidad de entrada/salida</strong> comunica el ordenador con los <strong>periféricos</strong>.</p>,
            <p key="c">Los <strong>buses</strong> son los cables o pistas por los que viaja la información entre las partes.</p>,
          ],
        },
        {
          titulo: "El programa también está en la memoria",
          eyebrow: "la idea de Von Neumann",
          figura: (beat) => <ProgramaFigure beat={beat} />,
          textos: [
            <p key="a">Las instrucciones y los datos se guardan en la <strong>misma</strong> memoria, y los dos son bits. Cambiar de programa es cambiar lo que hay en ella.</p>,
            <div key="b">
              <p>Un programa instalado está en el disco. Para ejecutarse tiene que cargarse antes en la memoria principal.</p>
              <Note tone="red">«En la memoria solo hay programas; los datos están siempre en ficheros» es falso, y sale en el examen.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: dibujar el esquema",
        lead: "«Dibuja la arquitectura típica de un ordenador e identifica sus componentes.» Es una pregunta de un punto.",
        caption: "Cinco partes: CPU, memoria principal, entrada/salida, buses y periféricos.",
        steps: [
          { tex: renglones("CPU: control + ALU + registros"), reason: "Dibujamos la CPU con sus tres partes dentro." },
          { tex: renglones("memoria principal: programas y datos"), reason: "Ponemos al lado la memoria principal." },
          { tex: renglones("unidad de E/S: periféricos"), reason: "Añadimos la unidad de entrada/salida y, detrás de ella, los periféricos." },
          { tex: renglones("buses: datos; direcciones; control"), reason: "Unimos las partes con los buses y escribimos los tres nombres." },
        ],
      }}
      reto={{
        titulo: "Reto: completa el esquema",
        lead: "Pon cada parte en su sitio. Debajo de cada hueco se lee qué hace.",
        caption: "Pulsa un hueco para cambiar su nombre.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: esquema de Von Neumann con cinco huecos" interactive>
            <Marco x={10} y={10} w={214} h={176} n="CPU" color={CAL.f}>
              {hueco(0, 22, 38, 190, 50)}
              {hueco(1, 22, 94, 190, 50)}
              <Bloque x={22} y={151} w={190} h={27} n="Registros" size={16} />
            </Marco>
            {hueco(2, 264, 10, 202, 176)}
            <Bus x1={10} y1={222} x2={466} y2={222} g={15} color={CAL.muted} doble />
            <T x={290} y={228} size={16} bold color={CAL.muted}>buses</T>
            <Bus x1={117} y1={190} x2={117} y2={213} g={8} color={CAL.muted} doble />
            <Bus x1={365} y1={190} x2={365} y2={213} g={8} color={CAL.muted} doble />
            <Bus x1={117} y1={231} x2={117} y2={253} g={8} color={CAL.muted} doble />
            {hueco(3, 22, 255, 190, 54)}
            <Bus x1={216} y1={282} x2={262} y2={282} g={10} color={CAL.muted} doble />
            {hueco(4, 264, 255, 202, 54)}
          </Hoja>
        ),
      }}
    />
  );
}
