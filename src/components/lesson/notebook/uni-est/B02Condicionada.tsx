"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { BotonSvg, CAL } from "../uni-calc/dibujo";
import { LEVEL, TABLA_PIEZAS, checkR2 } from "./tema2";
import { B02_DOUBTS } from "./tema2-dudas";
import { Grafo, TablaDoble, nodosArbol, type Rama, type Tono } from "./tema2-piezas";

type State = { modo: "arriba" | "abajo"; arriba: string; abajo: string; checked: boolean };
const INITIAL: State = { modo: "arriba", arriba: "", abajo: "", checked: false };
const clave = (v: unknown) => (typeof v === "string" && /^[0-2]-[0-2]$/.test(v) ? v : "");
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { modo: s.modo === "abajo" ? "abajo" : "arriba", arriba: clave(s.arriba), abajo: clave(s.abajo), checked: s.checked === true };
};

const FILAS = ["Tarde", "Mañana"] as const;
const COLS = ["Defect.", "Correcta"] as const;
const LABEL = "Tabla de 100 piezas según el turno y si son defectuosas";

const RAMAS: Rama[] = [
  { n: "Tarde", p: "0,4", hijas: [{ n: "Def.", p: "0,15", fin: "0,06" }, { n: "Bien", p: "0,85", fin: "0,34" }] },
  { n: "Mañana", p: "0,6", hijas: [{ n: "Def.", p: "", fin: "" }, { n: "Bien", p: "", fin: "" }] },
];

const tabla = (marcas: Record<string, Tono>, pie: string[]) => <TablaDoble label={LABEL} filas={FILAS} cols={COLS} valores={TABLA_PIEZAS} marcas={marcas} pie={pie} />;

export default function B02Condicionada() {
  const [state, setState] = useNotebookState("est2-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.arriba, state.abajo) : null;
  const marcas: Record<string, Tono> = {};
  if (state.abajo) marcas[state.abajo] = result?.ok ? "ok" : "g";
  if (state.arriba) marcas[state.arriba] = result?.ok ? "ok" : "p";
  const valor = (k: string) => (k ? TABLA_PIEZAS[Number(k[0])]![Number(k[2])]! : "?");
  return (
    <Leccion
      id="est2-02"
      title="Probabilidad condicionada"
      level={LEVEL}
      dudas={B02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Sabiendo que ha pasado B",
          eyebrow: "cambia el universo",
          figura: (beat) => beat === 0 ? tabla({}, ["100 piezas en total"]) : beat === 1 ? tabla({ "0-0": "f", "0-1": "f", "0-2": "f" }, ["solo cuentan las 40 de tarde"]) : tabla({ "0-0": "p", "0-2": "g" }, ["P(defect. | tarde) = 6 / 40 = 0,15"]),
          textos: [
            <p key="a">De 100 piezas, unas salen del turno de tarde y otras del de mañana. Algunas son defectuosas.</p>,
            <p key="b">Te dicen que la pieza es <strong>de tarde</strong>. Las demás ya no cuentan.</p>,
            <Fragment key="c">
              <p>La barra se lee «sabiendo que». Es la <strong>probabilidad condicionada</strong>.</p>
              <Formula tex={String.raw`P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}`} />
            </Fragment>,
          ],
        },
        {
          titulo: "Tres preguntas parecidas",
          eyebrow: "no las confundas",
          figura: (beat) => beat === 0 ? tabla({ "0-0": "p", "2-2": "g" }, ["de tarde y defectuosa: 6 / 100"]) : beat === 1 ? tabla({ "0-0": "p", "0-2": "g" }, ["de las de tarde, defectuosa: 6 / 40"]) : tabla({ "0-0": "p", "2-0": "g" }, ["de las defectuosas, de tarde: 6 / 10"]),
          textos: [
            <p key="a"><strong>Las dos cosas</strong>: se divide entre todas las piezas.</p>,
            <p key="b"><strong>Condicionada a tarde</strong>: se divide entre las de tarde.</p>,
            <Fragment key="c">
              <p><strong>Al revés</strong>: se divide entre las defectuosas. Sale otro número.</p>
              <Note tone="red">P(A | B) y P(B | A) no son lo mismo. La casilla de arriba coincide, pero el denominador no.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Multiplicar por las ramas",
          eyebrow: "regla del producto",
          figura: (beat) => (
            <Grafo label="Árbol: primero el turno y después si la pieza es defectuosa" nodos={nodosArbol([RAMAS[0]!, { ...RAMAS[1]!, hijas: [] }], beat === 0 ? 1 : 3, beat >= 2 ? { "0-0": "p" } : {})}
              pie={beat >= 2 ? ["0,4 · 0,15 = 0,06"] : []} />
          ),
          textos: [
            <p key="a">Si el enunciado da porcentajes, dibuja un árbol. Primero, el turno.</p>,
            <p key="b">Las segundas ramas son <strong>condicionadas</strong>: el 15 % es de las piezas de tarde, no del total.</p>,
            <Fragment key="c">
              <p>Para llegar al final del camino se multiplica.</p>
              <Formula tex={String.raw`P(A \cap B) = P(B) \cdot P(A \mid B)`} />
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Se dan porcentajes del total y de un grupo, y se pide otra probabilidad.",
        caption: "Si el porcentaje es «de los que…», es una condicionada: no lo pongas dentro de la tabla tal cual.",
        steps: [
          { tex: String.raw`P(B), \; P(A \mid B), \; P(\overline{B} \cap A)`, reason: "Traducimos cada dato distinguiendo total y grupo." },
          { tex: String.raw`P(A \cap B) = P(B) \cdot P(A \mid B)`, reason: "Convertimos las condicionadas en intersecciones." },
          { tex: String.raw`P(B) = P(A \cap B) + P(\overline{A} \cap B)`, reason: "Completamos la tabla de doble entrada con sumas y restas." },
          { tex: String.raw`P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}`, reason: "Dividimos entre lo que se sabe que ha pasado." },
        ],
      }}
      reto={{
        titulo: "Reto: monta la fracción",
        lead: "La pieza es correcta. ¿Con qué probabilidad es de la mañana?",
        caption: "Elige «arriba» o «abajo» y pulsa una casilla.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <TablaDoble label="Reto: elegir numerador y denominador en la tabla de piezas" filas={FILAS} cols={COLS} valores={TABLA_PIEZAS} marcas={marcas} y={20}
            onCell={(k) => setState((s) => ({ ...s, [s.modo]: k, modo: s.modo === "arriba" ? "abajo" : "arriba", checked: false }))}>
            <BotonSvg x={40} y={238} w={130} h={34} label="Elegir el numerador" text="Arriba" active={state.modo === "arriba"} onPress={() => setState((s) => ({ ...s, modo: "arriba" }))} />
            <BotonSvg x={40} y={278} w={130} h={34} label="Elegir el denominador" text="Abajo" active={state.modo === "abajo"} onPress={() => setState((s) => ({ ...s, modo: "abajo" }))} />
            <text x={320} y={282} textAnchor="middle" fontSize={26} fontWeight={700} fill={CAL.ink}>{`${valor(state.arriba)} / ${valor(state.abajo)}`}</text>
          </TablaDoble>
        ),
      }}
    />
  );
}
