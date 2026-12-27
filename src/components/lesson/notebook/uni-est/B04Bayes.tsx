"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { BotonSvg } from "../uni-calc/dibujo";
import { LEVEL, checkR4 } from "./tema2";
import { B04_DOUBTS } from "./tema2-dudas";
import { Grafo, nodosArbol, type Rama, type Tono } from "./tema2-piezas";

type State = { modo: "arriba" | "abajo"; arriba: string[]; abajo: string[]; checked: boolean };
const INITIAL: State = { modo: "arriba", arriba: [], abajo: [], checked: false };
const CLAVES = ["0-0", "0-1", "1-0", "1-1"];
const lista = (v: unknown) => (Array.isArray(v) ? CLAVES.filter((k) => v.includes(k)) : []);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { modo: s.modo === "abajo" ? "abajo" : "arriba", arriba: lista(s.arriba), abajo: lista(s.abajo), checked: s.checked === true };
};

const RAMAS: Rama[] = [
  { n: "M₁", p: "0,7", hijas: [{ n: "Def.", p: "0,02", fin: "0,014" }, { n: "Bien", p: "0,98", fin: "0,686" }] },
  { n: "M₂", p: "0,3", hijas: [{ n: "Def.", p: "0,05", fin: "0,015" }, { n: "Bien", p: "0,95", fin: "0,285" }] },
];
const arbol = (nivel: number, marcas: Record<string, Tono>, pie: string[]) => (
  <Grafo label="Árbol: qué máquina fabrica la pieza y si sale defectuosa" nodos={nodosArbol(RAMAS, nivel, marcas)} pie={pie} />
);

export default function B04Bayes() {
  const [state, setState] = useNotebookState("est2-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.arriba, state.abajo) : null;
  const actual = state[state.modo];
  const marcas: Record<string, Tono> = {};
  for (const k of actual) marcas[k] = result?.ok ? "ok" : state.modo === "arriba" ? "p" : "g";
  const nombre = (k: string) => RAMAS[Number(k[0])]!.hijas[Number(k[2])]!.fin!;
  const suma = (ks: string[]) => (ks.length ? ks.map(nombre).join(" + ") : "?");
  return (
    <Leccion
      id="est2-04"
      title="Probabilidad total y Bayes"
      level={LEVEL}
      dudas={B04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Montar el árbol",
          eyebrow: "causa y resultado",
          figura: (beat) => arbol(beat + 1, {}, []),
          textos: [
            <p key="a">Primero las <strong>causas</strong>: la máquina M₁ fabrica el 70 % y M₂ el 30 %.</p>,
            <p key="b">De cada una salen sus porcentajes: defectuosa o bien. Son condicionadas.</p>,
            <p key="c">Al final de cada camino se escribe el producto de sus dos ramas. Los cuatro suman 1.</p>,
          ],
        },
        {
          titulo: "Sumar caminos",
          eyebrow: "probabilidad total",
          figura: (beat) => arbol(3, beat === 0 ? { "0-0": "p", "1-0": "p" } : { "0-0": "p", "1-0": "p" }, beat === 0 ? [] : ["P(def.) = 0,014 + 0,015 = 0,029"]),
          textos: [
            <p key="a">Una pieza puede salir defectuosa por dos caminos: con M₁ o con M₂.</p>,
            <Fragment key="b">
              <p>Se suman. Es la <strong>probabilidad total</strong>.</p>
              <Formula tex={String.raw`P(D) = P(M_1) P(D \mid M_1)`} />
              <Formula tex={String.raw`+ \; P(M_2) P(D \mid M_2)`} />
            </Fragment>,
          ],
        },
        {
          titulo: "Del resultado a la causa",
          eyebrow: "teorema de Bayes",
          figura: (beat) => arbol(3, beat === 0 ? { "0-0": "g", "1-0": "g" } : { "0-0": "g", "1-0": "p" }, beat === 0 ? ["ya se sabe: es defectuosa"] : ["P(M₂ | def.) = 0,015 / 0,029 ≈ 0,5172"]),
          textos: [
            <p key="a">Ahora sale una pieza defectuosa. Solo quedan los caminos que acaban así: 0,029.</p>,
            <Fragment key="b">
              <p>¿De M₂? Su camino entre el total de esos caminos.</p>
              <Formula tex={String.raw`P(M_2 \mid D) = \dfrac{P(M_2) \cdot P(D \mid M_2)}{P(D)}`} />
              <Note>M₂ fabrica el 30 %, pero causa más de la mitad de los defectos.</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Se dan las causas, y el porcentaje del resultado en cada una.",
        caption: "Si preguntan por el resultado, probabilidad total. Si ya se conoce y preguntan por la causa, Bayes.",
        steps: [
          { tex: String.raw`P(C_1) + P(C_2) + \cdots = 1`, reason: "Definimos las causas y comprobamos que cubren todos los casos." },
          { tex: String.raw`P(C_i \cap E) = P(C_i) \cdot P(E \mid C_i)`, reason: "Multiplicamos las ramas de cada camino." },
          { tex: String.raw`P(E) = \sum P(C_i) \cdot P(E \mid C_i)`, reason: "Sumamos los caminos que acaban en el resultado." },
          { tex: String.raw`P(C_k \mid E) = \dfrac{P(C_k) \cdot P(E \mid C_k)}{P(E)}`, reason: "Dividimos el camino que interesa entre esa suma." },
        ],
      }}
      reto={{
        titulo: "Reto: ¿de qué máquina?",
        lead: "La pieza ha salido bien. Monta la probabilidad de que sea de M₂.",
        caption: "Elige «arriba» o «abajo» y pulsa las casillas finales que van en cada sitio.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafo label="Reto: marcar los caminos del numerador y del denominador" nodos={nodosArbol(RAMAS, 3, marcas)}
            marcado={(k) => (actual.includes(k) ? "marcado" : "")}
            onNodo={(k) => setState((s) => ({ ...s, [s.modo]: s[s.modo].includes(k) ? s[s.modo].filter((x) => x !== k) : [...s[s.modo], k], checked: false }))}>
            <BotonSvg x={14} y={262} w={100} h={28} label="Elegir el numerador" text="Arriba" active={state.modo === "arriba"} onPress={() => setState((s) => ({ ...s, modo: "arriba" }))} />
            <BotonSvg x={14} y={292} w={100} h={28} label="Elegir el denominador" text="Abajo" active={state.modo === "abajo"} onPress={() => setState((s) => ({ ...s, modo: "abajo" }))} />
            <text x={290} y={280} textAnchor="middle" fontSize={17} fontWeight={700}>{`arriba: ${suma(state.arriba)}`}</text>
            <text x={290} y={308} textAnchor="middle" fontSize={17} fontWeight={700}>{`abajo: ${suma(state.abajo)}`}</text>
          </Grafo>
        ),
      }}
    />
  );
}
