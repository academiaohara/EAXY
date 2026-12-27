"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { CAL, n } from "../uni-calc/dibujo";
import { Ordenar } from "../uni-inf/sistema";
import { Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL, R4, checkR4, sumaR4 } from "./tema1";
import { A04_DOUBTS } from "./tema1-dudas";
import { Caja } from "./tema1-piezas";

/** Métodos Numéricos; Tema 1; 4. Operar con k dígitos. */

type State = { orden: number[]; checked: boolean };
const INITIAL: State = { orden: [...R4.inicial], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.orden) && s.orden.length === 4 && R4.inicial.every((i) => s.orden!.includes(i));
  return ok ? { orden: s.orden!, checked: s.checked === true } : INITIAL;
};

function Cadena({ beat }: { beat: number }) {
  return (
    <Lienzo label="Con 4 cifras, un tercio se guarda como 0,3333 y al multiplicarlo por 3 sale 0,9999">
      <Caja x={30} y={40} w={120} texto="x = 1/3" />
      <T x={186} y={70} size={24} bold color={CAL.muted}>→</T>
      <Caja x={220} y={40} w={230} texto="fl(x) = 0,3333" color={CAL.g} />
      {beat >= 1 && (
        <>
          <T x={335} y={120} size={24} bold color={CAL.muted}>↓</T>
          <Caja x={220} y={140} w={230} texto="3 · 0,3333 = 0,9999" color={CAL.f} />
          <Caja x={30} y={140} w={160} texto="exacto: 1" color={CAL.ok} />
        </>
      )}
      {beat >= 1 && <T x={240} y={244} size={19} bold color={CAL.bad}>el error ya no se recupera: viaja con el resultado</T>}
    </Lienzo>
  );
}

const FILAS = [
  ["a", "3,14159", "3,142", "0,013 %"],
  ["b", "2,71828", "2,718", "0,010 %"],
  ["a · b", "8,539721", "8,540", "0,0033 %"],
] as const;
const XS = [20, 108, 232, 348, 460];

function TablaK({ beat }: { beat: number }) {
  return (
    <Lienzo label="Tabla con la operación, el valor con todas las cifras, con 4 cifras y el error relativo">
      {["operación", "todas", "4 cifras", "error rel."].map((h, j) => (
        <g key={h}>
          <rect x={XS[j]} y={50} width={XS[j + 1]! - XS[j]!} height={40} fill={CAL.fTint} stroke="#cbd5e1" />
          <T x={(XS[j]! + XS[j + 1]!) / 2} y={76} size={17} bold>{h}</T>
          {FILAS.map((f, i) => (
            <g key={i}>
              <rect x={XS[j]} y={90 + i * 46} width={XS[j + 1]! - XS[j]!} height={46} fill="#fff" stroke="#cbd5e1" />
              {(i < 2 || beat >= 1) && (
                <T x={(XS[j]! + XS[j + 1]!) / 2} y={119 + i * 46} size={18} color={j === 2 ? CAL.g : CAL.ink} bold={j === 2}>{f[j]}</T>
              )}
            </g>
          ))}
        </g>
      ))}
      {beat >= 1 && <T x={240} y={272} size={18} bold color={CAL.p}>en la columna de 4 cifras: 3,142 · 2,718 = 8,539956 → 8,540</T>}
    </Lienzo>
  );
}

function Orden({ beat }: { beat: number }) {
  const caminos = [
    { y: 44, n: "1000 primero", pasos: ["1000 + 0,4", "1000 + 0,4"], fin: "1000", color: CAL.bad },
    { y: 176, n: "pequeños primero", pasos: ["0,4 + 0,4 = 0,8", "0,8 + 1000"], fin: "1001", color: CAL.ok },
  ];
  return (
    <Lienzo label="Sumando 1000, 0,4 y 0,4 con 4 cifras, el orden cambia el resultado de 1000 a 1001">
      {caminos.slice(0, beat + 1).map((c) => (
        <g key={c.n}>
          <T x={24} y={c.y} size={18} bold anchor="start" color={c.color}>{c.n}</T>
          <Caja x={24} y={c.y + 14} w={164} texto={c.pasos[0]!} />
          <T x={204} y={c.y + 43} size={22} bold color={CAL.muted}>→</T>
          <Caja x={220} y={c.y + 14} w={146} texto={c.pasos[1]!} />
          <T x={382} y={c.y + 43} size={22} bold color={CAL.muted}>→</T>
          <Caja x={396} y={c.y + 14} w={70} texto={c.fin} color={c.color} />
        </g>
      ))}
      <T x={240} y={296} size={18} bold color={CAL.p}>exacto: 1000,8</T>
    </Lienzo>
  );
}

export default function A04KDigitos() {
  const [state, setState] = useNotebookState("num1-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.orden) : null;
  return (
    <Leccion
      id="num1-04"
      title="Operar con k dígitos"
      level={LEVEL}
      dudas={A04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Se redondea tras cada operación",
          eyebrow: "como la máquina",
          figura: (beat) => <Cadena beat={beat} />,
          textos: [
            <p key="a">«Aritmética de k dígitos» significa que cada dato se redondea a k cifras antes de usarlo.</p>,
            <Fragment key="b">
              <p>Y <strong>cada resultado intermedio</strong> se vuelve a redondear antes de seguir.</p>
              <Note tone="red">No hagas toda la cuenta en la calculadora para redondear solo al final.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "La tabla de operaciones",
          eyebrow: "lo que se entrega",
          figura: (beat) => <TablaK beat={beat} />,
          textos: [
            <p key="a">Se organiza en una fila por dato y por operación, con dos cálculos en paralelo: con todas las cifras y con k = 4.</p>,
            <Fragment key="b">
              <p>La columna de k cifras opera <strong>con los números ya redondeados</strong> de esa misma columna.</p>
              <Formula tex={String.raw`e_r = \dfrac{|\text{todas} - \text{k cifras}|}{|\text{todas}|}`} />
            </Fragment>,
          ],
        },
        {
          titulo: "El orden importa",
          eyebrow: "sumar no es asociativo",
          figura: (beat) => <Orden beat={beat} />,
          textos: [
            <p key="a">Con 4 cifras, a 1000 no se le puede añadir 0,4: el resultado vuelve a ser 1000, una y otra vez.</p>,
            <Fragment key="b">
              <p>Si los pequeños se juntan primero, llegan a contar.</p>
              <Note tone="green">Consejo: suma de menor a mayor. Y ojo: hasta un punto medio puede salirse de su intervalo.</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: la tabla de k dígitos",
        lead: "Te dan una expresión, unos datos y un número de cifras k. Piden el valor y su error.",
        caption: "Guarda todas las cifras de la calculadora en una columna y no las mezcles con la de k cifras.",
        steps: [
          { tex: String.raw`fl(a),\; fl(b),\; \ldots`, reason: "Se redondean los datos a k cifras y se escriben normalizados." },
          { tex: String.raw`fl\big(fl(a) \cdot fl(b)\big)`, reason: "Una operación por fila; cada resultado se redondea antes de usarlo." },
          { tex: String.raw`e_r = \dfrac{|v - v_k|}{|v|}`, reason: "v con todas las cifras y vₖ el de k cifras, fila a fila." },
          { tex: String.raw`\text{cifras buenas de } v_k`, reason: "Se comenta dónde se dispara el error y por qué." },
        ],
      }}
      reto={{
        titulo: "Reto: ordena la suma",
        lead: "Máquina de 4 cifras. Ordena los sumandos (se suman de arriba abajo) para que el resultado sea el exacto redondeado.",
        caption: "Intercambia filas con los botones de la derecha. Exacto: 1001,15.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: ordenar cuatro sumandos en una máquina de 4 cifras" interactive>
            <Ordenar filas={R4.filas} orden={state.orden} ok={result?.ok} onCambia={(orden) => setState({ orden, checked: false })} />
            <T x={240} y={292} size={20} bold color={CAL.p}>{`suma con 4 cifras: ${n(sumaR4(state.orden), 0).replace(/\s/g, "")}`}</T>
          </Lienzo>
        ),
      }}
    />
  );
}
