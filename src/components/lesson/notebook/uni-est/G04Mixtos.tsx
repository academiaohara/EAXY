"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, Tx, enRango } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL, n } from "../uni-calc/dibujo";
import { b, Bloques, Diagrama, paralelo, serie } from "./bloques";
import { LEVEL, R4, checkR4, conCopia } from "./tema7";
import { G04_DOUBTS } from "./tema7-dudas";

/** Estadística; Tema 7; 4. Sistemas mixtos. */

const r = String.raw;
type State = { dup: number; checked: boolean };
const INITIAL: State = { dup: -1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return enRango(s.dup, -1, 2, 1) ? { dup: s.dup, checked: s.checked === true } : INITIAL;
};

const TEXTO = [
  { s: paralelo(b("C"), b("D")), texto: "«basta C o D»" },
  { s: serie(b("A"), b("B")), texto: "«hacen falta A y B»" },
  { s: serie(b("A"), b("B"), paralelo(b("C"), b("D"))), texto: "«y además el grupo de C o D»" },
];
const REDUCCION = [
  { s: serie(b("A", "A", "0,9"), paralelo(b("B", "B", "0,8"), b("C", "C", "0,8"))), texto: "el grupo en paralelo está más dentro" },
  { s: serie(b("A", "A", "0,9"), b("BC", "B∥C", "0,96")), texto: "1 − 0,2 · 0,2 = 0,96" },
  { s: b("S", "sistema", "0,864"), texto: "0,9 · 0,96 = 0,864" },
];

function DuplicarFigure({ beat }: { beat: number }) {
  const sistema = paralelo(serie(b("A"), b("B")), serie(b("a", "A"), b("b", "B")));
  const porPieza = serie(paralelo(b("A"), b("a", "A")), paralelo(b("B"), b("b", "B")));
  return (
    <Hoja label="Duplicar el sistema entero frente a duplicar cada componente">
      <Tx x={240} y={28} size={19} bold anchor="middle" color={CAL.ink}>duplicar el sistema</Tx>
      <Bloques sistema={sistema} bw={60} bh={36} cy={90} />
      {beat >= 1 && (
        <g>
          <Tx x={240} y={188} size={19} bold anchor="middle" color={CAL.ok}>duplicar cada componente: mejor</Tx>
          <Bloques sistema={porPieza} bw={60} bh={36} cy={250} />
        </g>
      )}
    </Hoja>
  );
}

export default function G04Mixtos() {
  const [state, setState] = useNotebookState("est7-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.dup) : null;
  const ids = ["A", "B", "C"] as const;
  const piezas = ids.map((id, i) => {
    const bloque = b(id, id, n(R4.R[i]!, 2));
    return state.dup === i ? paralelo(bloque, b(`${id}2`, id, n(R4.R[i]!, 2))) : bloque;
  });
  return (
    <Leccion
      id="est7-04"
      title="Sistemas mixtos"
      level={LEVEL}
      dudas={G04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Del texto al diagrama",
          eyebrow: "«y» u «o»",
          figura: (beat) => {
            const paso = TEXTO[Math.min(beat, 2)]!;
            return (
              <Diagrama label={`Diagrama de ${paso.texto}`} sistema={paso.s} cy={140}>
                <Tx x={240} y={270} size={20} bold anchor="middle" color={CAL.ink}>{paso.texto}</Tx>
              </Diagrama>
            );
          },
          textos: [
            <p key="a">«Basta uno», «de reserva» o «redundante» se dibuja en <strong>paralelo</strong>.</p>,
            <p key="b">«Hacen falta», «requiere ambos» o «falla si falla cualquiera» se dibuja en <strong>serie</strong>.</p>,
            <p key="c">Los grupos se encajan unos dentro de otros. Cada grupo se comporta como un solo componente.</p>,
          ],
        },
        {
          titulo: "Reducir por bloques",
          eyebrow: "de dentro afuera",
          figura: (beat) => {
            const paso = REDUCCION[Math.min(beat, 2)]!;
            return (
              <Diagrama label={`Reducción del sistema: ${paso.texto}`} sistema={paso.s} cy={135} bw={90}>
                <Tx x={240} y={260} size={20} bold anchor="middle" color={CAL.ink}>{paso.texto}</Tx>
              </Diagrama>
            );
          },
          textos: [
            <p key="a">Se busca el grupo más interior, que sea serie pura o paralelo puro.</p>,
            <p key="b">Se calcula su fiabilidad y se cambia por un solo bloque.</p>,
            <p key="c">Se repite hasta que quede un bloque: es la fiabilidad del sistema.</p>,
          ],
        },
        {
          titulo: "Dónde poner las copias",
          eyebrow: "redundancia",
          figura: (beat) => <DuplicarFigure beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>Duplicar el sistema entero pone dos series completas en paralelo.</p>
              <Formula tex={r`R = 1 - (1 - R_A R_B)^2`} />
            </Fragment>,
            <Fragment key="b">
              <p>Duplicar cada pieza da más caminos: A de arriba puede seguir con B de abajo.</p>
              <Note>Lee bien qué se duplica: el componente o el subsistema.</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "El enunciado describe qué necesita el sistema y da la fiabilidad de cada componente.",
        caption: "Primero el diagrama; las cuentas, después.",
        steps: [
          { tex: r`S = A \cap (B \cup C)`, reason: "Se escribe el suceso con los «y» y los «o» del enunciado, y se dibuja." },
          { tex: r`R_{BC} = 1 - (1 - R_B)(1 - R_C)`, reason: "Se reduce el grupo más interior." },
          { tex: r`R_S = R_A \cdot R_{BC}`, reason: "Se combina con el resto hasta que quede un bloque." },
          { tex: r`0 \le R_S \le 1`, reason: "Se comprueba y se escribe la frase de conclusión." },
        ],
      }}
      reto={{
        titulo: "Reto: una sola copia",
        lead: "Puedes duplicar un componente. Pulsa el que más sube la fiabilidad del sistema.",
        caption: "Pulsa un bloque para duplicarlo.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Diagrama label="Reto: elegir qué componente duplicar" interactive sistema={serie(...piezas)} cy={140} bw={80}
            marcados={state.dup >= 0 ? [ids[state.dup]!, `${ids[state.dup]!}2`] : []}
            onPulsa={(id) => setState({ dup: ids.indexOf(id[0] as "A"), checked: false })}
            rotuloBoton={(id) => (id.length > 1 ? `Copia de ${id[0]}` : `Duplicar ${id}`)}>
            <Tx x={240} y={260} size={21} bold anchor="middle" color={result?.ok ? CAL.ok : CAL.ink}>{`R del sistema ≈ ${n(conCopia(state.dup), 4)}`}</Tx>
          </Diagrama>
        ),
      }}
    />
  );
}
