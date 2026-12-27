"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Flecha, Hoja, Icono, Leccion, T, Tabla, levelEmpresa } from "./dibujo";
import { CASOS_2, FUERZAS_2, RUEDA_2, checkR2, renglones } from "./tema3";
import { C02_DOUBTS } from "./tema3-dudas";
import { Fuerzas } from "./tema3-piezas";

/** Empresa; Tema 3; 2. Las cinco fuerzas del sector. */

type State = { h: number[]; checked: boolean };
const INITIAL: State = { h: FUERZAS_2.map(() => -1), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.h) && s.h.length === FUERZAS_2.length && s.h.every((v) => (RUEDA_2 as readonly number[]).includes(v)) ? { h: s.h, checked: s.checked === true } : INITIAL;
};

/** Ejemplo de la teoría: una aerolínea. */
const AEROLINEA = [
  ["otra aerolínea que", "aún no vuela aquí"],
  ["fabricantes", "de aviones"],
  ["aerolíneas que", "ya compiten"],
  ["viajeros", "y agencias"],
  ["tren rápido;", "videollamada"],
] as const;

export function FuerzasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Las cinco fuerzas de un sector, con el ejemplo de una aerolínea">
      <Fuerzas beat={beat} textos={AEROLINEA} />
    </Hoja>
  );
}

const RIVALIDAD = [
  ["muchas, parecidas", "una manda"],
  ["producto idéntico", "producto distinto"],
  ["ventas estancadas", "ventas en alza"],
  ["muchos costes fijos", "pocos costes fijos"],
  ["difícil marcharse", "fácil marcharse"],
];

function RivalidadFigure({ beat }: { beat: number }) {
  const n = beat >= 1 ? 5 : 3;
  return (
    <Hoja label="Qué hace que un sector tenga mucha o poca rivalidad">
      <Tabla
        x={14}
        y={14}
        rh={48}
        size={20}
        headSize={20}
        cols={[{ w: 226, head: "Mucha rivalidad" }, { w: 226, head: "Poca rivalidad" }]}
        filas={RIVALIDAD.slice(0, n)}
        tono={(_, j) => (j === 0 ? { fill: CAL.badTint, color: CAL.bad } : { fill: CAL.okTint, color: CAL.ok })}
      />
    </Hoja>
  );
}

function PoderFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Muchos ganaderos pequeños venden a una sola central lechera, que tiene el poder de negociación">
      {[[44, 34], [112, 34], [44, 96], [112, 96], [44, 158], [112, 158]].map(([x, y]) => <Icono key={`${x};${y}`} t="persona" x={x!} y={y!} s={1.1} />)}
      <T x={78} y={206} size={18} bold>120 ganaderos</T>
      <Flecha x1={156} y1={100} x2={262} y2={100} width={3} />
      <T x={209} y={88} size={18} bold>leche</T>
      <Icono t="fabrica" x={366} y={90} s={2.4} />
      <T x={366} y={172} size={18} bold color={CAL.p}>1 central lechera</T>
      <T x={366} y={196} size={18} color={CAL.p}>ella pone el precio</T>
      {beat >= 1 &&
        ["compra mucho", "cambia fácil", "puede hacerlo"].map((t, k) => (
          <g key={t}>
            <rect x={12 + k * 154} y={246} width={148} height={52} rx={8} fill={CAL.pTint} stroke={CAL.p} strokeWidth={1.6} />
            <T x={86 + k * 154} y={278} size={18} bold color={CAL.p}>{t}</T>
          </g>
        ))}
    </Hoja>
  );
}

export default function C02Fuerzas() {
  const [state, setState] = useNotebookState("emp3-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.h) : null;
  return (
    <Leccion
      id="emp3-02"
      title="Las cinco fuerzas del sector"
      level={levelEmpresa(3)}
      dudas={C02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Cinco fuerzas contra el margen",
          eyebrow: "por qué unos sectores ganan más que otros",
          figura: (beat) => <FuerzasFigure beat={beat} />,
          textos: [
            <p key="a">La rentabilidad de un sector depende de cinco fuerzas. En el centro está la <strong>rivalidad</strong>: cuánto pelean las empresas que ya venden lo mismo.</p>,
            <p key="b">Dos fuerzas son <strong>amenazas</strong>. Los <strong>competidores potenciales</strong> aún no están, pero pueden entrar. Los <strong>sustitutivos</strong> cumplen la misma función con otra tecnología: el tren le quita viajeros al avión.</p>,
            <div key="c">
              <p>Las otras dos son <strong>poder de negociación</strong>: los clientes aprietan para pagar menos, y los proveedores, para cobrar más.</p>
              <Note>Cuanto más débiles son las cinco, más atractivo es el sector.</Note>
            </div>,
          ],
        },
        {
          titulo: "Cuándo se pelea más",
          eyebrow: "el grado de rivalidad",
          figura: (beat) => <RivalidadFigure beat={beat} />,
          textos: [
            <p key="a">Si hay muchas empresas parecidas y venden lo mismo, solo les queda bajar el precio. Y si el mercado no crece, cada cliente nuevo hay que quitárselo a otra.</p>,
            <p key="b">Con muchos <strong>costes fijos</strong> conviene vender casi a cualquier precio: un avión medio vacío gasta casi lo mismo que uno lleno. Y si marcharse es difícil, nadie se va aunque gane poco.</p>,
          ],
        },
        {
          titulo: "Quién manda al negociar",
          eyebrow: "clientes y proveedores",
          figura: (beat) => <PoderFigure beat={beat} />,
          textos: [
            <p key="a">Manda el lado que tiene <strong>pocos y grandes</strong>. Un ganadero no puede elegir central, pero la central sí puede elegir entre 120 ganaderos.</p>,
            <p key="b">Un cliente también tiene poder si compra mucho volumen, si le cuesta poco <strong>cambiar</strong> de proveedor o si amenaza con fabricarlo él mismo. Un producto único se lo quita.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: reconocer la fuerza",
        lead: "Te cuentan un hecho de un sector y preguntan qué fuerza actúa. Se responde mirando quién lo provoca.",
        caption: "Primero, quién es. Después, si aprieta mucho o poco.",
        steps: [
          { tex: renglones("me vende: proveedor", "me compra: cliente"), reason: "Miramos si hay una compra entre los dos. Entonces es poder de negociación." },
          { tex: renglones("vende lo mismo, ya: rivalidad"), reason: "Si compite con el mismo producto y ya está en el mercado, es rivalidad." },
          { tex: renglones("vendería lo mismo: competidor potencial"), reason: "Si todavía no está, pero puede entrar, es una amenaza de entrada." },
          { tex: renglones("otro producto, misma necesidad: sustitutivo"), reason: "Si el cliente resuelve lo mismo de otra manera, es un sustitutivo." },
        ],
      }}
      reto={{
        titulo: "Reto: las pizzerías de un barrio",
        lead: "Eres el dueño de una pizzería. Hoy han pasado cinco cosas, una por cada fuerza. Colócalas en el esquema.",
        caption: "Pulsa cada caja para cambiar el caso.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: esquema de las cinco fuerzas con cinco casos por colocar" interactive>
            <Fuerzas
              textos={state.h.map((v) => (v < 0 ? null : CASOS_2[v]!.l))}
              ok={result?.ok}
              onPress={(k) => setState((s) => ({ h: s.h.map((v, i) => (i === k ? RUEDA_2[(RUEDA_2.indexOf(v as 0) + 1) % RUEDA_2.length]! : v)), checked: false }))}
            />
          </Hoja>
        ),
      }}
    />
  );
}
