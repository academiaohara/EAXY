"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Enlace, Entidad, Esquema } from "./bd";
import { T, Tabla } from "./dibujo";
import { siguiente } from "./tema1";
import { CAMPOS_4, INICIAL_4, LEVEL_4, checkR4, renglones, tabla4, tablas4, type R4 } from "./tema4";
import { D04_DOUBTS } from "./tema4-dudas";

/** Fundamentos de Informática · Tema 4 · 4. Relación n:m: la tabla intermedia. */

const CAMPOS: readonly string[] = CAMPOS_4;
type State = R4 & { checked: boolean };
const INITIAL: State = { ...INICIAL_4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.ext) && s.ext.length === 4 && s.ext.every((v) => v === "1" || v === "n") && Array.isArray(s.campos) && s.campos.length === 3 && s.campos.every((v) => CAMPOS.includes(v))
    ? { ext: s.ext, campos: s.campos, checked: s.checked === true }
    : INITIAL;
};

function NoCabeFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Pedidos y productos: varios en los dos sentidos">
      <Entidad n="Pedidos" x={20} y={24} w={132} campos={["*IdPedido", "Fecha"]} />
      <Entidad n="Productos" x={324} y={24} w={136} campos={["*IdProducto", "Nombre"]} />
      <Enlace p1={[152, 39]} p2={[324, 39]} r={14} v1="n" v2="m" />
      <T x={240} y={158} size={20} bold color={CAL.f}>un pedido lleva varios productos</T>
      <T x={240} y={186} size={20} bold color={CAL.f}>un producto está en varios pedidos</T>
      {beat >= 1 && (
        <Tabla x={70} y={212} rh={36} size={18} headSize={15} cols={[{ w: 100, head: "IdPedido" }, { w: 100, head: "Fecha" }, { w: 140, head: "IdProducto" }]} filas={[["101", "3 mar", "7; 12; 15…"]]} tono={(_, j) => (j === 2 ? { fill: CAL.badTint, color: CAL.bad } : undefined)} />
      )}
    </Hoja>
  );
}

function IntermediaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="La tabla Líneas une Pedidos y Productos con dos claves ajenas y la cantidad">
      <Esquema
        size={16}
        tablas={[
          { n: "Pedidos", x: 6, y: 18, w: 122, campos: ["*IdPedido", "Fecha"] },
          { n: "Líneas", x: 180, y: 18, w: 120, color: CAL.p, campos: ["*IdLínea", "#IdPedido", "#IdProducto", ...(beat >= 2 ? ["Cantidad"] : [])] },
          { n: "Productos", x: 352, y: 18, w: 122, campos: ["*IdProducto", "Nombre"] },
        ]}
        relaciones={beat >= 1 ? [{ t1: 0, t2: 1, v1: "1", v2: "n" }, { t1: 1, t2: 2, v1: "n", v2: "1" }] : []}
      />
      <Tabla x={beat >= 2 ? 90 : 140} y={186} rh={31} size={17} headSize={15} cols={[{ w: 100, head: "IdPedido" }, { w: 100, head: "IdProducto" }, ...(beat >= 2 ? [{ w: 100, head: "Cantidad" }] : [])]} filas={[["101", "7", "10"], ["101", "12", "2"], ["102", "7", "5"]]} tono={(_, j) => (j < 2 ? { fill: CAL.pTint, color: CAL.p } : { fill: CAL.okTint, color: CAL.ok })} />
    </Hoja>
  );
}

function ParejaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Una línea repetida con el mismo pedido y el mismo producto">
      <T x={240} y={42} size={19} bold color={CAL.p}>Líneas</T>
      <Tabla
        x={beat === 0 ? 60 : 105}
        y={56}
        rh={38}
        size={18}
        headSize={15}
        cols={[...(beat === 0 ? [{ w: 90, head: "IdLínea" }] : []), { w: 90, head: "IdPedido" }, { w: 100, head: "IdProducto" }, { w: 80, head: "Cantidad" }]}
        filas={[["1", "101", "7", "10"], ["2", "101", "12", "2"], ["3", beat === 0 ? "102" : "101", "7", "20"]].map((f) => (beat === 0 ? f : f.slice(1)))}
        tono={(i, j) => (beat === 0 ? (j === 0 ? { fill: CAL.gTint, color: CAL.g } : undefined) : i === 2 ? { fill: CAL.badTint, color: CAL.bad } : j < 2 ? { fill: CAL.gTint, color: CAL.g } : undefined)}
      />
      <T x={240} y={250} size={20} bold color={CAL.g}>{beat === 0 ? "opción 1: un Id propio" : "opción 2: la pareja, que no se repite"}</T>
      {beat >= 1 && <T x={240} y={280} size={19} bold color={CAL.bad}>la tercera fila se rechaza</T>}
    </Hoja>
  );
}

export default function D04VariosVarios() {
  const [state, setState] = useNotebookState("inf4-04", INITIAL, validate);
  const result = state.checked ? checkR4(state) : null;
  const ext = (k: number) => () => setState((s) => ({ ...s, ext: s.ext.map((v, i) => (i === k ? (v === "1" ? "n" : "1") : v)), checked: false }));
  const hueco = (k: number) => ({
    text: state.campos[k]!,
    label: `Campo ${k + 1} de Matrículas`,
    onPress: () => setState((s) => ({ ...s, campos: s.campos.map((v, i) => (i === k ? siguiente(CAMPOS, v) : v)), checked: false })),
  });
  return (
    <Leccion
      id="inf4-04"
      title="Relación n:m: la tabla intermedia"
      level={LEVEL_4}
      dudas={D04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Varios en los dos sentidos",
          eyebrow: "ninguna clave ajena sirve",
          figura: (beat) => <NoCabeFigure beat={beat} />,
          textos: [
            <p key="a">Un pedido lleva varios productos y un producto aparece en varios pedidos. Es una relación <strong>n:m</strong>, de varios a varios.</p>,
            <p key="b">Una clave ajena en Pedidos tendría que guardar una lista, y en Productos pasa lo mismo. No cabe en ninguna de las dos.</p>,
          ],
        },
        {
          titulo: "Una tabla en medio",
          eyebrow: "dos relaciones 1:n",
          figura: (beat) => <IntermediaFigure beat={beat} />,
          textos: [
            <p key="a">Se crea una tabla nueva con <strong>las dos claves ajenas</strong>. Cada fila dice: este producto está en este pedido.</p>,
            <p key="b">La n:m queda partida en dos 1:n, con la tabla nueva en el lado n de las dos.</p>,
            <div key="c">
              <p>La cantidad depende del pedido y del producto a la vez. Su sitio es la tabla intermedia.</p>
              <Note>Pistas del enunciado: «en cada carrera, con su dorsal», «cuánto tiempo ha visto cada vídeo». Son datos de la relación.</Note>
            </div>,
          ],
        },
        {
          titulo: "Su clave principal",
          eyebrow: "dos opciones válidas",
          figura: (beat) => <ParejaFigure beat={beat} />,
          textos: [
            <p key="a">Se puede añadir un Id propio, como en las demás tablas. Es lo más sencillo y siempre funciona.</p>,
            <div key="b">
              <p>O usar como clave <strong>las dos claves ajenas juntas</strong>. Así la misma pareja no puede salir dos veces.</p>
              <Note tone="red">Si la pareja se puede repetir (un socio saca dos veces el mismo libro), hace falta el Id propio o añadir la fecha a la clave.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: una relación n:m",
        lead: "Un actor trabaja en varias películas y en cada película hay varios actores. Se guarda el papel que hace cada uno.",
        caption: "Una n:m entre dos tablas da siempre tres tablas.",
        steps: [
          { tex: renglones("un actor: varias películas", "una película: varios actores"), reason: "Leemos la relación en los dos sentidos: varios y varios." },
          { tex: tablas4(["Actores", "*IdActor", "Nombre"], ["Películas", "*IdPelícula", "Título"]), reason: "Escribimos las dos tablas sin ninguna clave ajena." },
          { tex: tabla4("Repartos", "*IdReparto", "#IdActor", "#IdPelícula", "Papel"), reason: "Creamos la intermedia con las dos claves ajenas. El papel va aquí: depende del actor y de la película." },
          { tex: renglones("Actores 1:n Repartos", "Películas 1:n Repartos"), reason: "Indicamos las dos relaciones que quedan." },
        ],
      }}
      reto={{
        titulo: "Reto: alumnos y asignaturas",
        lead: "Un alumno cursa varias asignaturas y en cada asignatura hay varios alumnos. Se guarda la nota de cada alumno en cada asignatura. Completa la tabla intermedia y los extremos.",
        caption: "Pulsa los huecos y los círculos para cambiarlos.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: tabla Matrículas entre Alumnos y Asignaturas, por completar" interactive>
            <Enlace p1={[78, 118]} p2={[78, 220]} vertical r={14} v1={state.ext[0]} on1={ext(0)} label1="Extremo de Alumnos" />
            <Enlace p1={[160, 220]} p2={[78, 220]} r={14} v1={state.ext[1]} on1={ext(1)} label1="Extremo de Matrículas hacia Alumnos" />
            <Enlace p1={[318, 220]} p2={[398, 220]} r={14} v1={state.ext[2]} on1={ext(2)} label1="Extremo de Matrículas hacia Asignaturas" />
            <Enlace p1={[398, 118]} p2={[398, 220]} vertical r={14} v1={state.ext[3]} on1={ext(3)} label1="Extremo de Asignaturas" />
            <Entidad n="Alumnos" x={10} y={20} w={136} rh={30} size={18} campos={["*IdAlumno", "Nombre"]} />
            <Entidad n="Asignaturas" x={324} y={20} w={148} rh={30} size={18} campos={["*IdAsignatura", "Nombre"]} />
            <Entidad n="Matrículas" x={160} y={142} w={158} rh={31} size={18} color={result?.ok ? CAL.ok : CAL.f} campos={["*IdMatrícula", hueco(0), hueco(1), hueco(2)]} />
          </Hoja>
        ),
      }}
    />
  );
}
