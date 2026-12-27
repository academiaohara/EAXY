"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Esquema } from "./bd";
import { Py, T, Tabla, pulsable } from "./dibujo";
import { CLIENTES_2, LEVEL_4, PEDIDOS_2, checkR2, renglones, tabla4, tablas4 } from "./tema4";
import { D02_DOUBTS } from "./tema4-dudas";

/** Fundamentos de Informática · Tema 4 · 2. Clave principal, clave ajena e integridad referencial. */

type State = { sel: number[]; checked: boolean };
const INITIAL: State = { sel: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.sel) && s.sel.every((k) => Number.isInteger(k) && k >= 0 && k < PEDIDOS_2.length) ? { sel: [...new Set(s.sel)], checked: s.checked === true } : INITIAL;
};

const PK = { fill: CAL.gTint, color: CAL.g };
const FK = { fill: CAL.pTint, color: CAL.p };
const MAL = { fill: CAL.badTint, color: CAL.bad };

function PrincipalFigure({ beat }: { beat: number }) {
  const id = beat >= 1;
  return (
    <Hoja label="Tabla de clientes con dos personas que se llaman Luis y un identificador distinto">
      <T x={240} y={42} size={19} bold color={CAL.f}>Clientes</T>
      <Tabla
        x={id ? 65 : 115}
        y={58}
        rh={40}
        size={19}
        headSize={16}
        cols={[...(id ? [{ w: 100, head: "IdCliente" }] : []), { w: 110, head: "Nombre" }, { w: 140, head: "DNI" }]}
        filas={[["1", "Luis", "12345678"], ["2", "Pepa", "23456789"], ["3", "Luis", beat >= 2 ? "(vacío)" : "34567890"]].map((f) => (id ? f : f.slice(1)))}
        tono={(i, j) => (id && j === 0 ? PK : !id && j === 0 && i !== 1 ? MAL : beat >= 2 && i === 2 && j === 2 ? MAL : undefined)}
      />
      <T x={240} y={262} size={20} bold color={id ? CAL.g : CAL.bad}>{["¿cuál de los dos Luis?", "IdCliente: clave principal (PK)", "el DNI puede faltar; el IdCliente, no"][beat]}</T>
    </Hoja>
  );
}

function AjenaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="La clave ajena IdCliente de Pedidos apunta a la clave principal de Clientes">
      <T x={92} y={38} size={18} bold color={CAL.f}>Clientes</T>
      <Tabla x={14} y={50} rh={36} size={18} headSize={15} cols={[{ w: 82, head: "IdCliente" }, { w: 74, head: "Nombre" }]} filas={[["1", "Luis"], ["2", "Pepa"], ["3", "Luis"]]} tono={(i, j) => (j === 0 ? PK : beat >= 1 && i === 0 ? { fill: CAL.okTint, color: CAL.ok } : undefined)} />
      <T x={348} y={38} size={18} bold color={CAL.f}>Pedidos</T>
      <Tabla x={230} y={50} rh={36} size={18} headSize={15} cols={[{ w: 80, head: "IdPedido" }, { w: 74, head: "Fecha" }, { w: 82, head: "IdCliente" }]} filas={[["101", "3 mar", "1"], ["102", "5 mar", "2"], ["103", "9 mar", "1"]]} tono={(i, j) => (j === 0 ? PK : j === 2 && !(beat >= 1 && i === 1) ? FK : undefined)} />
      <T x={240} y={234} size={20} bold color={CAL.p}>{["IdCliente en Pedidos: clave ajena (FK)", "el 1 se repite: Luis ha pedido dos veces"][beat]}</T>
      {beat === 0 && <T x={240} y={264} size={18} color={CAL.muted}>apunta a la clave principal de Clientes</T>}
    </Hoja>
  );
}

function IntegridadFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Operaciones que rompen la unión entre las dos tablas">
      <Esquema tablas={[{ n: "Clientes", x: 20, y: 20, w: 136, campos: ["*IdCliente", "Nombre"] }, { n: "Pedidos", x: 324, y: 20, w: 136, campos: ["*IdPedido", "Fecha", "#IdCliente"] }]} relaciones={[{ t1: 0, t2: 1 }]} />
      <Tabla
        x={20}
        y={158}
        rh={37}
        size={18}
        headSize={15}
        cols={[{ w: 230, head: "se intenta" }, { w: 210, head: "el gestor" }]}
        filas={[["pedido del cliente 7", "lo rechaza"], ["borrar al cliente 1", "lo rechaza"], ["borrarlo en cascada", "borra también sus pedidos"]].slice(0, beat + 1)}
        tono={(i, j) => (j === 1 ? (i === 2 ? { fill: CAL.gTint, color: CAL.g } : MAL) : undefined)}
      />
    </Hoja>
  );
}

export default function D02Claves() {
  const [state, setState] = useNotebookState("inf4-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.sel) : null;
  const alterna = (k: number) => setState((s) => ({ sel: s.sel.includes(k) ? s.sel.filter((v) => v !== k) : [...s.sel, k], checked: false }));
  return (
    <Leccion
      id="inf4-02"
      title="Clave principal y clave ajena"
      level={LEVEL_4}
      dudas={D02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "La clave principal",
          eyebrow: "identificar una fila",
          figura: (beat) => <PrincipalFigure beat={beat} />,
          textos: [
            <p key="a">Dos clientes pueden llamarse igual. Con el nombre no basta para señalar a uno.</p>,
            <p key="b">La <strong>clave principal</strong> (PK), o primaria, es el campo que identifica cada fila. No se repite y nunca está vacía.</p>,
            <div key="c">
              <p>El DNI tampoco se repite, pero puede faltar o escribirse mal. Lo normal es añadir un número propio, <Py>IdCliente</Py>.</p>
              <Note>En el examen, pon a cada tabla su Id aunque el enunciado no lo nombre.</Note>
            </div>,
          ],
        },
        {
          titulo: "La clave ajena",
          eyebrow: "apuntar a otra tabla",
          figura: (beat) => <AjenaFigure beat={beat} />,
          textos: [
            <p key="a">Una <strong>clave ajena</strong> (FK) es un campo que guarda la clave principal de otra tabla. Así se unen las dos.</p>,
            <div key="b">
              <p>Una clave ajena sí se puede repetir: un cliente hace muchos pedidos.</p>
              <Note>IdCliente es PK en Clientes y FK en Pedidos. El papel depende de la tabla en la que esté.</Note>
            </div>,
          ],
        },
        {
          titulo: "Integridad referencial",
          eyebrow: "que toda clave ajena exista",
          figura: (beat) => <IntegridadFigure beat={beat} />,
          textos: [
            <p key="a">Toda clave ajena tiene que existir en la tabla a la que apunta. Si no, el gestor no guarda la fila.</p>,
            <p key="b">Por lo mismo, no deja borrar a un cliente que tiene pedidos: se quedarían sin dueño.</p>,
            <p key="c">Se puede pedir que borre <strong>en cascada</strong>: al quitar el cliente, desaparecen también sus pedidos.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: elegir las claves",
        lead: "Una emisora guarda programas (nombre, hora) y episodios (título, duración). Cada episodio es de un programa.",
        caption: "PK detrás de la clave principal y FK detrás de la ajena: el examen pide indicarlas.",
        steps: [
          { tex: tablas4(["Programas", "Nombre", "Hora"], ["Episodios", "Título", "Duración"]), reason: "Escribimos las tablas con sus datos." },
          { tex: tablas4(["Programas", "*IdPrograma", "Nombre", "Hora"], ["Episodios", "*IdEpisodio", "Título", "Duración"]), reason: "Añadimos una clave principal a cada una." },
          { tex: tabla4("Episodios", "*IdEpisodio", "Título", "Duración", "#IdPrograma"), reason: "Guardamos en cada episodio la clave de su programa: es la ajena." },
          { tex: renglones("IdPrograma de Episodios", "  apunta a IdPrograma de Programas"), reason: "Indicamos a qué clave principal apunta." },
        ],
      }}
      reto={{
        titulo: "Reto: ¿qué filas no se guardan?",
        lead: <>Se intentan guardar seis pedidos, de arriba abajo. <Py>IdPedido</Py> es la clave principal e <Py>IdCliente</Py>, una clave ajena. Marca los que el gestor rechaza.</>,
        caption: "Pulsa una fila para marcarla o desmarcarla.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: tres clientes y seis pedidos que se intentan guardar" interactive>
            <T x={96} y={34} size={18} bold color={CAL.f}>Clientes</T>
            <Tabla x={18} y={46} rh={36} size={18} headSize={15} cols={[{ w: 82, head: "IdCliente" }, { w: 74, head: "Nombre" }]} filas={CLIENTES_2} tono={(_, j) => (j === 0 ? PK : undefined)} />
            <T x={340} y={34} size={18} bold color={CAL.f}>Pedidos</T>
            <Tabla x={240} y={46} rh={36} size={18} headSize={15} cols={[{ w: 100, head: "IdPedido" }, { w: 100, head: "IdCliente" }]} filas={PEDIDOS_2.map((f) => [f[0] || "(vacío)", f[1]])} tono={(i) => (state.sel.includes(i) ? MAL : undefined)} />
            {PEDIDOS_2.map((f, k) => {
              const si = state.sel.includes(k);
              return (
                <g key={k} {...pulsable(`Fila ${k + 1}, pedido ${f[0] || "vacío"}, cliente ${f[1]}: ${si ? "se rechaza" : "se guarda"}`, () => alterna(k))}>
                  <rect x={240} y={82 + 36 * k} width={200} height={36} fill="transparent" />
                  {si && <path d={`M 450 ${94 + 36 * k} l 12 12 m 0 -12 l -12 12`} stroke={CAL.bad} strokeWidth={2.6} strokeLinecap="round" />}
                </g>
              );
            })}
          </Hoja>
        ),
      }}
    />
  );
}
