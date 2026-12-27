"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { LEVEL } from "./tema2";
import { B03_DOUBTS } from "./tema2-dudas";
import { Grafo, TablaDoble, Venn, nodosArbol, type Rama, type Tono } from "./tema2-piezas";

const VALORES = [["4", "36", "40"], ["6", "54", "60"], ["10", "90", "100"]] as const;
const RAMAS: Rama[] = [
  { n: "A sí", p: "0,9", hijas: [{ n: "B sí", p: "0,8", fin: "0,72" }, { n: "B no", p: "0,2", fin: "0,18" }] },
  { n: "A no", p: "0,1", hijas: [{ n: "B sí", p: "0,8", fin: "0,08" }, { n: "B no", p: "0,2", fin: "0,02" }] },
];

function TablaFigure({ beat }: { beat: number }) {
  const marcas: Record<string, Tono> = beat === 1 ? { "2-0": "p", "2-2": "g" } : beat >= 2 ? { "0-0": "p", "0-2": "g" } : {};
  const pie = beat === 1 ? ["P(defect.) = 10 / 100 = 0,1"] : beat >= 2 ? ["P(defect. | tarde) = 4 / 40 = 0,1"] : ["otra máquina: 100 piezas"];
  return <TablaDoble label="Tabla donde la proporción de defectuosas es la misma en los dos turnos" filas={["Tarde", "Mañana"]} cols={["Defect.", "Correcta"]} valores={VALORES} marcas={marcas} pie={pie} />;
}

export default function B03Independencia() {
  return (
    <Leccion
      id="est2-03"
      title="Independencia"
      level={LEVEL}
      dudas={B03_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "Saber B no cambia nada",
          eyebrow: "cuándo son independientes",
          figura: (beat) => <TablaFigure beat={beat} />,
          textos: [
            <p key="a">A y B son <strong>independientes</strong> si saber que ha pasado uno no cambia la probabilidad del otro.</p>,
            <p key="b">Sin saber nada, una de cada diez piezas es defectuosa.</p>,
            <Fragment key="c">
              <p>Sabiendo que es de tarde, sigue siendo una de cada diez.</p>
              <Formula tex={String.raw`P(A \mid B) = P(A)`} />
              <Note>Es lo mismo que comprobar que P(A ∩ B) = P(A) · P(B).</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Entonces se multiplica",
          eyebrow: "dos componentes",
          figura: (beat) => (
            <Grafo label="Árbol de dos componentes independientes que funcionan o fallan" nodos={nodosArbol(RAMAS, 3, beat === 0 ? { "0-0": "p" } : beat === 1 ? { "1-1": "g" } : { "0-0": "ok", "0-1": "ok", "1-0": "ok" })}
              pie={beat === 0 ? ["los dos: 0,9 · 0,8 = 0,72"] : beat === 1 ? ["ninguno: 0,1 · 0,2 = 0,02"] : ["al menos uno: 1 − 0,02 = 0,98"]} />
          ),
          textos: [
            <Fragment key="a">
              <p>A funciona con probabilidad 0,9 y B con 0,8, cada uno por su cuenta.</p>
              <Formula tex={String.raw`P(A \cap B) = P(A) \cdot P(B)`} />
            </Fragment>,
            <p key="b">Los contrarios también son independientes: para «ninguno» se multiplican los fallos.</p>,
            <Fragment key="c">
              <p>«Al menos uno» es el contrario de «ninguno».</p>
              <Formula tex={String.raw`P(A \cup B) = 1 - P(\overline{A}) \cdot P(\overline{B})`} />
            </Fragment>,
          ],
        },
        {
          titulo: "Incompatible no es independiente",
          eyebrow: "el error típico",
          figura: (beat) => beat === 0
            ? <Venn label="Dos sucesos incompatibles: círculos separados" disjuntos pie="A ∩ B vacío: P = 0" />
            : <Venn label="Sabiendo que ha ocurrido B, A ya no puede ocurrir" disjuntos activas={["b"]} textos={{ a: "imposible", b: "ha pasado" }} pie="P(A | B) = 0, distinto de P(A)" />,
          textos: [
            <p key="a"><strong>Incompatibles</strong>: no pueden ocurrir a la vez. Los círculos no se tocan.</p>,
            <Fragment key="b">
              <p>Si ha ocurrido B, seguro que A no. Saber B <strong>sí</strong> cambia la probabilidad de A: son dependientes.</p>
              <Note tone="red">Incompatibles: se suman sin restar nada. Independientes: se multiplican.</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Se pide comprobar si son independientes, o usar que lo son.",
        caption: "Solo se multiplica sin condicionar si el enunciado dice que son independientes o lo has comprobado.",
        steps: [
          { tex: String.raw`P(A \cap B) = P(A) + P(B) - P(A \cup B)`, reason: "Para comprobarlo, sacamos la intersección de los datos." },
          { tex: String.raw`P(A \cap B) = P(A) \cdot P(B)`, reason: "Comparamos: si coinciden, son independientes." },
          { tex: String.raw`P(A_1 \cap A_2 \cap A_3) = P(A_1) \cdot P(A_2) \cdot P(A_3)`, reason: "Para «todos», multiplicamos." },
          { tex: String.raw`1 - P(\overline{A_1}) \cdot P(\overline{A_2}) \cdot P(\overline{A_3})`, reason: "Para «al menos uno», restamos a 1 la probabilidad de ninguno." },
        ],
      }}
    />
  );
}
