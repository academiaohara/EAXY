"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { BotonSvg, CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Corchete, Lewis } from "./lewis";
import { LEVEL, R5_INICIAL, checkR5, electronesR5, type R5Estado } from "./tema2";
import { B05_DOUBTS } from "./tema2-dudas";

/** Química; Tema 2; 5. Estructuras de Lewis. */
type State = R5Estado & { checked: boolean };
const INITIAL: State = { ...R5_INICIAL, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const bien = enRango(s.b1, 1, 3, 1) && enRango(s.b2, 1, 3, 1) && enRango(s.p1, 0, 3, 1) && enRango(s.pc, 0, 2, 1) && enRango(s.p2, 0, 3, 1);
  return bien ? { b1: s.b1!, b2: s.b2!, p1: s.p1!, pc: s.pc!, p2: s.p2!, checked: s.checked === true } : INITIAL;
};

function Pasos({ beat }: { beat: number }) {
  return (
    <Lienzo label="Montaje de la estructura de Lewis del PCl3 en tres pasos">
      <Lewis
        verPares={beat >= 1}
        atomos={[
          { s: "P", x: 240, y: 100, pares: beat >= 2 ? [90] : [] },
          { s: "Cl", x: 140, y: 100, pares: [90, 180, 270] },
          { s: "Cl", x: 340, y: 100, pares: [90, 0, 270] },
          { s: "Cl", x: 240, y: 190, pares: [180, 0, 270] },
        ]}
        enlaces={[[0, 1, 1], [0, 2, 1], [0, 3, 1]]}
      />
      <T x={240} y={262} size={20} bold>5 + 3 · 7 = 26 electrones</T>
      <T x={240} y={296} size={20} color={CAL.p}>{["3 enlaces: 6 electrones", "octetos de los Cl: 18 más", "los 2 que sobran, al P"][Math.min(beat, 2)]!}</T>
    </Lienzo>
  );
}

function Octeto({ beat }: { beat: number }) {
  return (
    <Lienzo label="Octeto ampliado en el SF4 y corchetes en el ion amonio">
      <Lewis
        atomos={[
          { s: "S", x: 130, y: 140, pares: [180] },
          { s: "F", x: 130, y: 62, pares: [180, 90, 0] },
          { s: "F", x: 130, y: 218, pares: [180, 270, 0] },
          { s: "F", x: 205, y: 100, pares: [90, 0, 270] },
          { s: "F", x: 205, y: 180, pares: [90, 0, 270] },
        ]}
        enlaces={[[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]]}
      />
      <T x={140} y={292} size={20} bold>SF₄: el S tiene 10</T>
      {beat >= 1 && (
        <g>
          <Lewis atomos={[{ s: "N", x: 360, y: 140 }, { s: "H", x: 360, y: 82 }, { s: "H", x: 360, y: 198 }, { s: "H", x: 302, y: 140 }, { s: "H", x: 418, y: 140 }]} enlaces={[[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]]} />
          <Corchete x={278} y={54} w={164} h={172} carga="+" />
          <T x={360} y={292} size={20} bold>NH₄⁺: 5 + 4 − 1 = 8</T>
        </g>
      )}
    </Lienzo>
  );
}

function Carga({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos estructuras del NOCl con sus cargas formales">
      <Lewis atomos={[{ s: "O", x: 60, y: 130, pares: [120, 240] }, { s: "N", x: 140, y: 90, pares: [90] }, { s: "Cl", x: 210, y: 140, pares: [30, 300, 210] }]} enlaces={[[0, 1, 2], [1, 2, 1]]} />
      <T x={135} y={230} size={20} bold color={CAL.ok}>todas 0: esta</T>
      {beat >= 1 && (
        <g>
          <Lewis atomos={[{ s: "O", x: 290, y: 130, pares: [90, 180, 270], q: "−1", qx: -24 }, { s: "N", x: 360, y: 90, pares: [90] }, { s: "Cl", x: 424, y: 140, pares: [0, 270], q: "+1" }]} enlaces={[[0, 1, 1], [1, 2, 2]]} />
          <T x={360} y={230} size={20} bold color={CAL.bad}>con cargas: peor</T>
        </g>
      )}
    </Lienzo>
  );
}

export default function B05Lewis() {
  const [state, setState] = useNotebookState("qca2-05", INITIAL, validate);
  const result = state.checked ? checkR5(state) : null;
  const gira = (k: keyof R5Estado, min: number, max: number) => setState((s) => ({ ...s, [k]: s[k] >= max ? min : s[k] + 1, checked: false }));
  const pares = (n: number, angs: number[]) => angs.slice(0, n);
  return (
    <Leccion
      id="qca2-05"
      title="Estructuras de Lewis"
      level={LEVEL}
      dudas={B05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Repartir electrones",
          eyebrow: "de dentro a fuera",
          textos: [
            <p key="a">Cuenta los electrones de valencia de todos los átomos. Une cada átomo al central con un par.</p>,
            <p key="b">Completa el octeto de los átomos de fuera (el H solo quiere 2).</p>,
            <p key="c">Lo que sobre va al átomo central, por parejas.</p>,
          ],
          figura: (beat) => <Pasos beat={beat} />,
        },
        {
          titulo: "Más de ocho, e iones",
          eyebrow: "casos especiales",
          textos: [
            <p key="a">Desde el tercer periodo, el átomo central puede tener más de 8 electrones (<strong>octeto ampliado</strong>).</p>,
            <p key="b">En un ion se ajusta el recuento con la carga y la estructura va entre corchetes.</p>,
          ],
          figura: (beat) => <Octeto beat={beat} />,
        },
        {
          titulo: "Carga formal",
          eyebrow: "elegir entre varias",
          textos: [
            <Fragment key="a">
              <p>Para cada átomo:</p>
              <Formula tex={String.raw`CF = v - e_{libres} - n_{enl}`} />
              <p>v son los de valencia; n, el número de enlaces.</p>
            </Fragment>,
            <Fragment key="b">
              <p>Gana la estructura con las cargas formales más cercanas a cero.</p>
              <Note tone="red">Si al central le falta octeto, convierte un par libre vecino en doble enlace.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Carga beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: la estructura de Lewis",
        lead: "Se conoce la fórmula; se pide repartir todos los electrones de valencia.",
        caption: "Al final, cuenta: no puede faltar ni sobrar ningún electrón.",
        steps: [
          { tex: String.raw`N = \sum v - q`, reason: "Electrones de valencia, corregidos con la carga q." },
          { tex: String.raw`N - 2 \cdot n_{enlaces}`, reason: "Se unen los átomos y se restan esos pares." },
          { tex: String.raw`\text{octetos exteriores} \rightarrow \text{átomo central}`, reason: "Primero los de fuera; el resto, al centro." },
          { tex: String.raw`CF = v - e_{libres} - n_{enl}`, reason: "Se comprueban las cargas y, si hace falta, se forman dobles enlaces." },
        ],
      }}
      reto={{
        titulo: "Reto: monta el CO₂",
        lead: "Pulsa los botones para cambiar los enlaces y los pares libres.",
        caption: "Todos con octeto y la menor carga formal posible.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: estructura de Lewis del CO2" interactive>
            <Lewis
              atomos={[
                { s: "O", x: 100, y: 100, pares: pares(state.p1, [180, 90, 270]) },
                { s: "C", x: 240, y: 100, pares: pares(state.pc, [90, 270]) },
                { s: "O", x: 380, y: 100, pares: pares(state.p2, [0, 90, 270]) },
              ]}
              enlaces={[[0, 1, state.b1], [1, 2, state.b2]]}
            />
            <T x={240} y={44} size={20} bold color={CAL.p}>{`electrones puestos: ${electronesR5(state)}`}</T>
            <BotonSvg x={130} y={160} w={90} h={34} label="Enlace izquierdo" text="enlace" onPress={() => gira("b1", 1, 3)} />
            <BotonSvg x={260} y={160} w={90} h={34} label="Enlace derecho" text="enlace" onPress={() => gira("b2", 1, 3)} />
            <BotonSvg x={55} y={220} w={90} h={34} label="Pares del O izquierdo" text="pares O" onPress={() => gira("p1", 0, 3)} />
            <BotonSvg x={195} y={220} w={90} h={34} label="Pares del C" text="pares C" onPress={() => gira("pc", 0, 2)} />
            <BotonSvg x={335} y={220} w={90} h={34} label="Pares del O derecho" text="pares O" onPress={() => gira("p2", 0, 3)} />
          </Lienzo>
        ),
      }}
    />
  );
}
