"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Enlace, Entidad } from "./bd";
import { Py, T, Tabla } from "./dibujo";
import { Flecha } from "./listas";
import { siguiente } from "./tema1";
import { CLAVES_3, INICIAL_3, LEVEL_4, checkR3, renglones, tabla4, type R3 } from "./tema4";
import { D03_DOUBTS } from "./tema4-dudas";

/** Fundamentos de Informática · Tema 4 · 3. Relación 1:n: la clave ajena va en el lado n. */

const CLAVES: readonly string[] = CLAVES_3;
type State = R3 & { checked: boolean };
const INITIAL: State = { ...INICIAL_3, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.ext) && s.ext.length === 4 && s.ext.every((v) => v === "1" || v === "n") && Array.isArray(s.fk) && s.fk.length === 3 && s.fk.every((v) => CLAVES.includes(v))
    ? { ext: s.ext, fk: s.fk, checked: s.checked === true }
    : INITIAL;
};

function DosPreguntasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Relación entre clientes y pedidos leída en los dos sentidos">
      <Entidad n="Clientes" x={24} y={40} w={132} campos={["*IdCliente", "Nombre"]} />
      <Entidad n="Pedidos" x={324} y={40} w={132} campos={["*IdPedido", "Fecha"]} />
      <Enlace p1={[156, 55]} p2={[324, 55]} r={14} v1={beat >= 1 ? "1" : undefined} v2="n" />
      <T x={240} y={186} size={21} bold color={CAL.ok}>un cliente hace varios pedidos</T>
      {beat >= 1 && <T x={240} y={220} size={21} bold color={CAL.f}>un pedido es de un solo cliente</T>}
      {beat >= 2 && <T x={240} y={276} size={30} bold color={CAL.p}>1:n</T>}
    </Hoja>
  );
}

function LadoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="La clave ajena en el lado 1 no cabe; en el lado n, sí">
      <T x={240} y={30} size={18} bold color={CAL.bad}>en Clientes, no cabe</T>
      <Tabla x={70} y={42} rh={32} size={17} headSize={15} cols={[{ w: 90, head: "IdCliente" }, { w: 90, head: "Nombre" }, { w: 160, head: "IdPedido" }]} filas={[["1", "Luis", "101; 103; 107…"], ["2", "Pepa", "102"]]} tono={(i, j) => (j === 2 && i === 0 ? { fill: CAL.badTint, color: CAL.bad } : undefined)} />
      {beat >= 1 && (
        <>
          <T x={240} y={172} size={18} bold color={CAL.ok}>en Pedidos, un solo valor por fila</T>
          <Tabla x={100} y={184} rh={31} size={17} headSize={15} cols={[{ w: 90, head: "IdPedido" }, { w: 90, head: "Fecha" }, { w: 100, head: "IdCliente" }]} filas={[["101", "3 mar", "1"], ["102", "5 mar", "2"], ["103", "9 mar", "1"]]} tono={(_, j) => (j === 2 ? { fill: CAL.pTint, color: CAL.p } : undefined)} />
        </>
      )}
    </Hoja>
  );
}

function SeguirFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Del pedido 103 al teléfono de su cliente siguiendo la clave ajena">
      <T x={106} y={42} size={18} bold color={CAL.f}>Pedidos</T>
      <Tabla x={16} y={54} rh={38} size={18} headSize={15} cols={[{ w: 90, head: "IdPedido" }, { w: 90, head: "IdCliente" }]} filas={[["101", "1"], ["102", "2"], ["103", "1"]]} tono={(i, j) => (i === 2 ? (j === 1 ? { fill: CAL.pTint, color: CAL.p } : { fill: CAL.gTint, color: CAL.g }) : undefined)} />
      <T x={362} y={42} size={18} bold color={CAL.f}>Clientes</T>
      <Tabla x={258} y={54} rh={38} size={18} headSize={15} cols={[{ w: 82, head: "IdCliente" }, { w: 122, head: "Teléfono" }]} filas={[["1", "600 999"], ["2", "600 222"]]} tono={(i, j) => (beat >= 1 && i === 0 ? (j === 0 ? { fill: CAL.pTint, color: CAL.p } : { fill: CAL.okTint, color: CAL.ok }) : undefined)} />
      {beat >= 1 && <Flecha x1={200} y1={186} x2={254} y2={114} color={CAL.p} />}
      <T x={240} y={262} size={20} bold color={beat >= 1 ? CAL.ok : CAL.p}>{beat >= 1 ? "teléfono del cliente 1: 600 999" : "pedido 103: es del cliente 1"}</T>
    </Hoja>
  );
}

export default function D03UnoVarios() {
  const [state, setState] = useNotebookState("inf4-03", INITIAL, validate);
  const result = state.checked ? checkR3(state) : null;
  const ext = (k: number) => () => setState((s) => ({ ...s, ext: s.ext.map((v, i) => (i === k ? (v === "1" ? "n" : "1") : v)), checked: false }));
  const hueco = (k: number, tabla: string) => ({
    text: state.fk[k]!,
    label: `Clave ajena de ${tabla}`,
    onPress: () => setState((s) => ({ ...s, fk: s.fk.map((v, i) => (i === k ? siguiente(CLAVES, v) : v)), checked: false })),
  });
  return (
    <Leccion
      id="inf4-03"
      title="Relación 1:n"
      level={LEVEL_4}
      dudas={D03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dos preguntas",
          eyebrow: "leer la relación en los dos sentidos",
          figura: (beat) => <DosPreguntasFigure beat={beat} />,
          textos: [
            <p key="a">Un cliente, ¿con cuántos pedidos se relaciona? Con varios: se pone una <strong>n</strong> en el lado de Pedidos.</p>,
            <p key="b">Un pedido, ¿con cuántos clientes? Con uno: se pone un <strong>1</strong> en el lado de Clientes.</p>,
            <div key="c">
              <p>Es una relación de uno a varios, <strong>1:n</strong>. Es la más frecuente.</p>
              <Note>El enunciado casi siempre da las dos frases. Si falta una, piensa en la situación real.</Note>
            </div>,
          ],
        },
        {
          titulo: "La clave ajena va en el lado n",
          eyebrow: "un valor por casilla",
          figura: (beat) => <LadoFigure beat={beat} />,
          textos: [
            <div key="a">
              <p>Si se guardan los pedidos dentro del cliente, hay que meter una lista en una casilla. Una tabla no lo permite.</p>
              <Note tone="red">No pongas la clave ajena en el lado 1: ahí no cabe.</Note>
            </div>,
            <p key="b">Al revés funciona: cada pedido tiene un solo cliente, y su clave cabe en un campo.</p>,
          ],
        },
        {
          titulo: "Seguir la clave",
          eyebrow: "pasar de una tabla a otra",
          figura: (beat) => <SeguirFigure beat={beat} />,
          textos: [
            <p key="a">¿A qué teléfono se llama por el pedido 103? Primero se lee su <Py>IdCliente</Py>.</p>,
            <p key="b">Con ese valor se busca la fila en Clientes, y ahí está el teléfono. Por eso no hace falta copiarlo en Pedidos.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: una relación 1:n",
        lead: "Una editorial publica varios libros (título, año) y cada libro es de una editorial (nombre, país).",
        caption: "Primero las dos preguntas; después, la clave ajena.",
        steps: [
          { tex: renglones("una editorial: varios libros", "un libro: una editorial"), reason: "Leemos la relación en los dos sentidos." },
          { tex: renglones("Editoriales 1:n Libros"), reason: "Ponemos la n en el lado de los que son varios." },
          { tex: tabla4("Editoriales", "*IdEditorial", "Nombre", "País"), reason: "Dejamos el lado 1 como está: solo su clave y sus datos." },
          { tex: tabla4("Libros", "*IdLibro", "Título", "Año", "#IdEditorial"), reason: "Añadimos en el lado n la clave del lado 1." },
        ],
      }}
      reto={{
        titulo: "Reto: países, ciudades y hoteles",
        lead: "Un país tiene varias ciudades y cada ciudad está en un país. Una ciudad tiene varios hoteles y cada hotel está en una ciudad. Pon los extremos y las claves ajenas.",
        caption: "Pulsa los círculos y los huecos. Un hueco con raya queda vacío.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: tres tablas en cadena con los extremos y las claves ajenas por elegir" interactive>
            <Enlace p1={[72, 148]} p2={[72, 232]} vertical r={14} v1={state.ext[0]} on1={ext(0)} label1="Extremo de Países" />
            <Enlace p1={[176, 232]} p2={[72, 232]} r={14} v1={state.ext[1]} on1={ext(1)} label1="Extremo de Ciudades hacia Países" />
            <Enlace p1={[304, 232]} p2={[408, 232]} r={14} v1={state.ext[2]} on1={ext(2)} label1="Extremo de Ciudades hacia Hoteles" />
            <Enlace p1={[408, 148]} p2={[408, 232]} vertical r={14} v1={state.ext[3]} on1={ext(3)} label1="Extremo de Hoteles" />
            <Entidad n="Países" x={8} y={20} w={128} rh={30} size={18} campos={["*IdPaís", "Nombre", hueco(0, "Países")]} />
            <Entidad n="Ciudades" x={176} y={170} w={128} rh={30} size={18} campos={["*IdCiudad", "Nombre", hueco(1, "Ciudades")]} />
            <Entidad n="Hoteles" x={344} y={20} w={128} rh={30} size={18} campos={["*IdHotel", "Nombre", hueco(2, "Hoteles")]} />
          </Hoja>
        ),
      }}
    />
  );
}
