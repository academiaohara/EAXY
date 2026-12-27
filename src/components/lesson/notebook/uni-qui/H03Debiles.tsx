"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo, T } from "../uni-myt/dibujo";
import { TablaEq } from "./equilibrio";
import { FICHAS, LEVEL, R3, checkR3 } from "./tema8";
import { H03_DOUBTS } from "./tema8-dudas";
import { Disueltas } from "./tema8-piezas";

/** Química; Tema 8; 3. Ácidos y bases débiles. */

type State = { c: number[]; checked: boolean };
const INITIAL: State = { c: [...R3.inicial], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.c) && s.c.length === 3 && s.c.every((v) => enRango(v, 0, FICHAS.length - 1));
  return { c: ok ? (s.c as number[]) : [...R3.inicial], checked: s.checked === true };
};

function PocoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="De un ácido débil solo se ioniza una parte">
      <T x={240} y={42} size={21} bold>HA ⇌ H⁺ + A⁻</T>
      <Disueltas x={90} y={100} rotas={beat ? 2 : 0} />
      <T x={240} y={300} size={19}>{beat ? "rotas 2 de 12: el resto sigue como HA" : "12 moléculas"}</T>
    </Lienzo>
  );
}

function TablaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Tabla de un ácido débil">
      <TablaEq y={40} rh={46} unidad="mol/L" especies={["HA", "H⁺", "A⁻"]} inicio={["c", "0", "0"]} cambio={["−x", "+x", "+x"]} equilibrio={["c − x", "x", "x"]} filas={beat >= 1 ? 3 : 1} />
      {beat >= 1 && <T x={240} y={268} size={22} bold>{"Ka = x² / (c − x)"}</T>}
    </Lienzo>
  );
}

function AlfaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Grado de disociación y base débil">
      <rect x={40} y={74} width={400} height={44} rx={8} fill="#fff" stroke="#18181b" strokeWidth={1.8} />
      <rect x={40} y={74} width={72} height={44} rx={8} fill="#ddd6fe" stroke="#18181b" strokeWidth={1.8} />
      <T x={76} y={102} size={20} bold>x</T>
      <T x={276} y={102} size={20}>c − x, sin ionizar</T>
      <T x={240} y={50} size={20} bold>lo disuelto: c</T>
      <T x={240} y={160} size={22} bold>α = x / c</T>
      {beat >= 1 && (<>
        <T x={240} y={222} size={21} bold>B + H₂O ⇌ BH⁺ + OH⁻</T>
        <T x={240} y={268} size={21}>{"Kb = x² / (c − x), con x = [OH⁻]"}</T>
      </>)}
    </Lienzo>
  );
}

export default function H03Debiles() {
  const [state, setState] = useNotebookState("qca8-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.c) : null;
  return (
    <Leccion id="qca8-03" title="Ácidos y bases débiles" level={LEVEL} dudas={H03_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Solo una parte se ioniza", eyebrow: "débiles",
          textos: [
            <p key="a">Acético, HCN, aspirina o NH₃ son débiles: hay equilibrio.</p>,
            <Fragment key="b"><p>La mayoría de las moléculas se queda entera. Ka mide cuánto se ioniza.</p><Note>Cuanto mayor es Ka, más fuerte es el ácido. pKa = −log Ka.</Note></Fragment>,
          ],
          figura: (beat) => <PocoFigure beat={beat} />,
        },
        {
          titulo: "La tabla con x", eyebrow: "equilibrio",
          textos: [
            <p key="a">Se parte de la concentración c del ácido.</p>,
            <Fragment key="b"><p>Se ioniza x. Con Ka pequeña, x es mucho menor que c:</p><Formula tex={String.raw`x \approx \sqrt{K_a\, c}`} /><Note tone="red">Vale si x es menos del 5 % de c.</Note></Fragment>,
          ],
          figura: (beat) => <TablaFigure beat={beat} />,
        },
        {
          titulo: "α y las bases", eyebrow: "grado de disociación",
          textos: [
            <p key="a">El grado de disociación α es la fracción ionizada; en %, se multiplica por 100.</p>,
            <Fragment key="b"><p>Una base débil se trata igual, con Kb, y lo que sale es [OH⁻].</p><Formula tex={String.raw`K_a \cdot K_b = K_w`} /></Fragment>,
          ],
          figura: (beat) => <AlfaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: débiles", lead: "Te dan c y la constante, o un pH y piden c.", caption: "Con dilución, calcula primero la concentración nueva.",
        steps: [
          { tex: String.raw`K_a = \dfrac{x^2}{c - x}`, reason: "Tabla de equilibrio. En una base, Kb y x = [OH⁻]." },
          { tex: String.raw`x \approx \sqrt{K_a\, c}`, reason: "Vale si x/c < 0,05; si no, segundo grado." },
          { tex: String.raw`\text{pH} = -\log x`, reason: "α = x/c. En una base, −log x es el pOH." },
          { tex: String.raw`c = \dfrac{x^2}{K_a} + x`, reason: "Si el dato es el pH, x se conoce y se despeja c." },
        ],
      }}
      reto={{
        titulo: "Reto: el cambio de una base",
        lead: "Una base débil B en agua. Pon las fichas de la fila del cambio.",
        caption: "Pulsa cada casilla morada para pasar de ficha.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: fila del cambio de una base débil" interactive>
            <T x={240} y={50} size={22} bold>B + H₂O ⇌ BH⁺ + OH⁻</T>
            <TablaEq y={80} rh={48} unidad="mol/L" especies={["B", "BH⁺", "OH⁻"]} inicio={["c", "0", "0"]}
              cambio={state.c.map((v) => FICHAS[v]!)} equilibrio={["", "", ""]} ok={result?.ok}
              pulsa={{ label: (i) => `Cambio de ${["B", "BH⁺", "OH⁻"][i]}: ${FICHAS[state.c[i]!]}`, onPress: (i) => setState((s) => ({ c: s.c.map((v, k) => (k === i ? (v + 1) % FICHAS.length : v)), checked: false })) }} />
          </Lienzo>
        ),
      }}
    />
  );
}
