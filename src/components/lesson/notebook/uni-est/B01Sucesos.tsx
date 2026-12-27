"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { LEVEL, REGIONES, checkR1, type Region } from "./tema2";
import { B01_DOUBTS } from "./tema2-dudas";
import { Venn } from "./tema2-piezas";

type State = { sel: Region[]; checked: boolean };
const INITIAL: State = { sel: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { sel: Array.isArray(s.sel) ? REGIONES.filter((r) => s.sel!.includes(r)) : [], checked: s.checked === true };
};

export default function B01Sucesos() {
  const [state, setState] = useNotebookState("est2-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.sel) : null;
  return (
    <Leccion
      id="est2-01"
      title="Sucesos, unión e intersección"
      level={LEVEL}
      dudas={B01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Un suceso y su contrario",
          eyebrow: "sucesos",
          figura: (beat) => beat === 0
            ? <Venn label="El suceso A dentro del conjunto de todos los resultados" uno activas={["a", "ab"]} pie="A: ocurre A" />
            : <Venn label="El complementario de A: todo lo que queda fuera de A" uno activas={["b", "n"]} pie="no A: ocurre el contrario" />,
          textos: [
            <p key="a">Un <strong>suceso</strong> es algo que puede pasar o no. El rectángulo Ω reúne todos los resultados y A es un trozo.</p>,
            <Fragment key="b">
              <p>El <strong>complementario</strong> es «no A»: todo lo de fuera. Entre los dos llenan Ω.</p>
              <Formula tex={String.raw`P(\overline{A}) = 1 - P(A)`} />
            </Fragment>,
          ],
        },
        {
          titulo: "«Y» y «o»",
          eyebrow: "intersección y unión",
          figura: (beat) => beat === 0
            ? <Venn label="La intersección de A y B: el trozo común" activas={["ab"]} pie="A ∩ B: ocurren los dos" />
            : <Venn label="La unión de A y B: todo lo cubierto por los círculos" activas={["a", "ab", "b"]} pie="A ∪ B: ocurre al menos uno" />,
          textos: [
            <p key="a">La <strong>intersección</strong> A ∩ B es «A y B»: el trozo común.</p>,
            <p key="b">La <strong>unión</strong> A ∪ B es «A o B»: ocurre al menos uno.</p>,
            <Fragment key="c">
              <p>Al sumar P(A) y P(B), el trozo común se cuenta dos veces. Por eso se resta una.</p>
              <Formula tex={String.raw`P(A \cup B) =`} />
              <Formula tex={String.raw`P(A) + P(B) - P(A \cap B)`} />
              <Note>Si no pueden ocurrir a la vez (incompatibles), la intersección vale 0.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Ninguno y solo uno",
          eyebrow: "las frases del examen",
          figura: (beat) => beat === 0
            ? <Venn label="La zona de fuera de los dos círculos: ninguno" activas={["n"]} pie="ni A ni B" />
            : <Venn label="La parte de A que no está en B: solo A" activas={["a"]} pie="A y no B: solo A" />,
          textos: [
            <Fragment key="a">
              <p>«Ni A ni B» es lo de fuera: el contrario de la unión.</p>
              <Formula tex={String.raw`P(\overline{A} \cap \overline{B}) = 1 - P(A \cup B)`} />
            </Fragment>,
            <Fragment key="b">
              <p>«A pero no B» es A sin el trozo común.</p>
              <Formula tex={String.raw`P(A \cap \overline{B}) = P(A) - P(A \cap B)`} />
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Se da alguna probabilidad de A, de B y de los dos, y se pide una zona.",
        caption: "Antes de operar, escribe el suceso que piden con letras.",
        steps: [
          { tex: String.raw`A, \; B`, reason: "Ponemos una letra a cada característica del enunciado." },
          { tex: String.raw`P(\overline{A}) = 1 - P(A)`, reason: "Pasamos al contrario lo que venga en negativo." },
          { tex: String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B)`, reason: "Relacionamos unión e intersección; si falta una, la despejamos." },
          { tex: String.raw`P(A \cap \overline{B}) = P(A) - P(A \cap B)`, reason: "Para «solo A», quitamos el trozo común." },
        ],
      }}
      reto={{
        titulo: "Reto: exactamente uno",
        lead: "Pinta la zona del suceso «ocurre A o ocurre B, pero no los dos».",
        caption: "Pulsa una zona para pintarla o despintarla.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Venn
            label="Reto: pintar las zonas donde ocurre exactamente uno de los dos sucesos"
            activas={state.sel}
            color={result?.ok ? "#1f7a4d" : undefined}
            onPress={(r) => setState((s) => ({ sel: s.sel.includes(r) ? s.sel.filter((x) => x !== r) : [...s.sel, r], checked: false }))}
          />
        ),
      }}
    />
  );
}
