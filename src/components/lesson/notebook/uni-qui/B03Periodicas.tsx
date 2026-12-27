"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { BotonSvg, CAL, q } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Flecha } from "../uni-emp/dibujo";
import { TablaP } from "./periodica";
import { LEVEL, R3, checkR3 } from "./tema2";
import { B03_DOUBTS } from "./tema2-dudas";

/** Química; Tema 2; 3. Propiedades periódicas. */
type State = { o: string[]; checked: boolean };
const INITIAL: State = { o: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.o) && s.o.every((a) => (R3.opciones as readonly string[]).includes(a)) && new Set(s.o).size === s.o.length ? { o: s.o, checked: s.checked === true } : INITIAL;
};

function Tendencia({ beat, que }: { beat: number; que: "radio" | "energia" }) {
  const radio = que === "radio";
  return (
    <Lienzo label={radio ? "El radio atómico crece hacia abajo y hacia la izquierda" : "La energía de ionización crece hacia arriba y hacia la derecha"}>
      <TablaP x={46} y={46} />
      {beat >= 1 && <Flecha x1={28} y1={radio ? 56 : 226} x2={28} y2={radio ? 226 : 56} color={CAL.p} width={4} />}
      {beat >= 1 && <Flecha x1={radio ? 440 : 60} y1={258} x2={radio ? 60 : 440} y2={258} color={CAL.p} width={4} />}
      {beat >= 1 && <T x={240} y={296} size={20} bold color={CAL.p}>{radio ? "las flechas: radio mayor" : "las flechas: ionizar cuesta más"}</T>}
    </Lienzo>
  );
}

const IONES = [["Na⁺", 11, 10, 22], ["Mg²⁺", 12, 10, 17], ["F⁻", 9, 10, 32], ["O²⁻", 8, 10, 37]] as const;
function Iso({ beat }: { beat: number }) {
  const orden = [IONES[1], IONES[0], IONES[2], IONES[3]];
  return (
    <Lienzo label="Cuatro iones con diez electrones, ordenados por tamaño">
      <T x={240} y={36} size={20} bold>todos con 10 electrones</T>
      {orden.map(([s, z, , r], i) => (
        <g key={s}>
          <circle cx={70 + i * 114} cy={150} r={r} fill={CAL.fTint} stroke={CAL.f} strokeWidth={2} />
          <T x={70 + i * 114} y={222} size={22} bold>{s}</T>
          {beat >= 1 && <T x={70 + i * 114} y={250} size={18} color={CAL.bad}>{`${z} protones`}</T>}
        </g>
      ))}
      {beat >= 1 && <T x={240} y={296} size={20} bold color={CAL.p}>más protones, más pequeño</T>}
    </Lienzo>
  );
}

export default function B03Periodicas() {
  const [state, setState] = useNotebookState("qca2-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.o) : null;
  const pulsa = (a: string) => setState((s) => ({ o: s.o.includes(a) ? s.o.filter((x) => x !== a) : [...s.o, a], checked: false }));
  return (
    <Leccion
      id="qca2-03"
      title="Propiedades periódicas"
      level={LEVEL}
      dudas={B03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El radio atómico",
          eyebrow: "tamaño",
          textos: [
            <p key="a">Dos cosas mandan: cuántas <strong>capas</strong> hay y con cuánta fuerza tira el núcleo (<strong>carga efectiva</strong>).</p>,
            <p key="b">Al bajar hay más capas; hacia la izquierda el núcleo tira menos. El radio crece.</p>,
          ],
          figura: (beat) => <Tendencia beat={beat} que="radio" />,
        },
        {
          titulo: "Ionización y afinidad",
          eyebrow: "energías",
          textos: [
            <Fragment key="a">
              <p><strong>Energía de ionización</strong>: la que hay que dar para arrancar un electrón a un átomo gaseoso.</p>
              <Formula tex={String.raw`X(g) \rightarrow X^{+}(g) + e^{-}`} />
            </Fragment>,
            <p key="b">Crece al subir y hacia la derecha. Los gases nobles tienen la mayor de su periodo.</p>,
            <Fragment key="c">
              <p><strong>Afinidad electrónica</strong>: la energía que se desprende al ganar un electrón. En valor absoluto sigue, en general, la misma tendencia.</p>
              <Note tone="red">La afinidad tiene excepciones; la de un gas noble es casi nula.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Tendencia beat={beat} que="energia" />,
        },
        {
          titulo: "Radios de iones",
          eyebrow: "cationes y aniones",
          textos: [
            <p key="a">Un catión es menor que su átomo; un anión, mayor, porque sus electrones se repelen más.</p>,
            <p key="b">Entre isoelectrónicos, el de más protones atrae más y es el más pequeño.</p>,
          ],
          figura: (beat) => <Iso beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se decide: ordenar por tamaño o energía",
        eyebrow: "Cómo se decide; criterio y proceso",
        lead: "Se conocen las especies; se pide ordenarlas y justificar.",
        caption: "Escribe siempre el motivo: capas o carga nuclear.",
        steps: [
          { tex: String.raw`\text{grupo y periodo}`, reason: "Se sitúa cada especie en la tabla." },
          { tex: String.raw`\text{más capas} \Rightarrow r \text{ mayor}`, reason: "Es el criterio que más pesa." },
          { tex: String.raw`\text{mismas capas, más } Z \Rightarrow r \text{ menor}`, reason: "El núcleo tira más." },
          { tex: String.raw`r \text{ menor} \Rightarrow E_i \text{ mayor}`, reason: "Un electrón cercano cuesta más de arrancar." },
        ],
      }}
      reto={{
        titulo: "Reto: ordena por radio",
        lead: "Pulsa los átomos del más pequeño al más grande. Vuelve a pulsar uno para quitarlo.",
        caption: "Usa su posición en la tabla.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: ordenar O, S, Mg y K por radio" interactive>
            <TablaP x={34} y={28} marca={{ O: CAL.f, S: CAL.f, Mg: CAL.f, K: CAL.f }} />
            {R3.opciones.map((a, i) => (
              <BotonSvg key={a} x={q(34 + i * 56)} y={232} w={48} h={34} label={`Átomo ${a}`} text={a} active={state.o.includes(a)} onPress={() => pulsa(a)} />
            ))}
            <T x={34} y={300} size={20} bold anchor="start" color={CAL.p}>{state.o.length ? state.o.join(" < ") : "menor → mayor"}</T>
          </Lienzo>
        ),
      }}
    />
  );
}
