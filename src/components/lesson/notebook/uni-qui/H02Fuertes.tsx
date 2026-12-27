"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL, n } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL, R2, checkR2 } from "./tema8";
import { H02_DOUBTS } from "./tema8-dudas";
import { ACIDO, BASE, Disueltas, ReglaPH, xPH } from "./tema8-piezas";

/** Química; Tema 8; 2. pH de ácidos y bases fuertes. */

type State = { pH: number; checked: boolean };
const INITIAL: State = { pH: R2.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { pH: enRango(s.pH, 0, 14, 0.5) ? s.pH! : R2.inicial, checked: s.checked === true };
};

function TodoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un ácido fuerte está disociado del todo">
      <T x={240} y={42} size={21} bold>{beat ? "en agua: ninguna queda entera" : "ácido fuerte HA: antes de disolver"}</T>
      <Disueltas x={90} y={100} rotas={beat ? 12 : 0} />
      <T x={240} y={300} size={19}>{beat ? "[H⁺] = concentración del ácido" : "12 moléculas"}</T>
    </Lienzo>
  );
}

function EscalaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Escala de pH">
      <T x={240} y={52} size={22} bold>pH = −log [H⁺]</T>
      <ReglaPH y={140} marcas={beat >= 1 ? [{ pH: 2, t: "ácida", color: ACIDO }, { pH: 7, t: "neutra" }, { pH: 12, t: "básica", color: BASE }] : []} />
      {beat >= 2 && <T x={240} y={250} size={22} bold>pH + pOH = 14 (a 25 °C)</T>}
    </Lienzo>
  );
}

function DiluidoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un ácido muy diluido sigue siendo ácido">
      <T x={240} y={50} size={21} bold>HCl 0,00000001 M</T>
      <ReglaPH y={150} marcas={[{ pH: 8, t: "¿8? imposible", color: ACIDO }, ...(beat >= 1 ? [{ pH: 6.98, t: "6,98", abajo: true, color: CAL.ok }] : [])]} />
      {beat >= 1 && <T x={240} y={274} size={19}>el agua ya pone 0,0000001 M de H⁺</T>}
    </Lienzo>
  );
}

export default function H02Fuertes() {
  const [state, setState] = useNotebookState("qca8-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.pH) : null;
  const x = xPH(state.pH, 30, 420);
  return (
    <Leccion id="qca8-02" title="pH de ácidos y bases fuertes" level={LEVEL} dudas={H02_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Se disocian del todo", eyebrow: "fuertes",
          textos: [
            <Fragment key="a"><p>Son ácidos fuertes HCl, HBr, HI, HNO₃, HClO₄ y H₂SO₄. Bases fuertes: los hidróxidos como NaOH, KOH o Ca(OH)₂.</p></Fragment>,
            <Fragment key="b"><p>No hay equilibrio: con la concentración ya tienes [H⁺] u [OH⁻].</p><Note tone="red">Ca(OH)₂ y Ba(OH)₂ sueltan dos OH⁻.</Note></Fragment>,
          ],
          figura: (beat) => <TodoFigure beat={beat} />,
        },
        {
          titulo: "La escala de pH", eyebrow: "pH y pOH",
          textos: [
            <p key="a">El pH resume la concentración de H⁺ en un número cómodo.</p>,
            <p key="b">Por debajo de 7 la disolución es ácida; por encima, básica.</p>,
            <Fragment key="c"><p>Con una base se calcula el pOH y se pasa al pH.</p><Formula tex={String.raw`K_w = [\text{H}^+][\text{OH}^-] = 10^{-14}`} /></Fragment>,
          ],
          figura: (beat) => <EscalaFigure beat={beat} />,
        },
        {
          titulo: "Si está muy diluido", eyebrow: "el agua cuenta",
          textos: [
            <p key="a">Un ácido no puede dar pH básico por mucho que se diluya.</p>,
            <Fragment key="b"><p>Cerca de 10⁻⁷ M hay que sumar los H⁺ del agua, con el balance de cargas.</p><Formula tex={String.raw`[\text{H}^+] = c + \dfrac{K_w}{[\text{H}^+]}`} /></Fragment>,
          ],
          figura: (beat) => <DiluidoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: fuertes", lead: "Te dan la concentración de un ácido o una base fuerte.", caption: "Comprueba que un ácido da menos de 7 y una base, más.",
        steps: [
          { tex: String.raw`[\text{H}^+] = a\,c_{\text{ácido}} \qquad [\text{OH}^-] = b\,c_{\text{base}}`, reason: "a y b: los H o los OH que suelta cada fórmula." },
          { tex: String.raw`\text{pH} = -\log [\text{H}^+] \qquad \text{pOH} = -\log [\text{OH}^-]`, reason: "Se aplica al ion que da la sustancia." },
          { tex: String.raw`\text{pH} = 14 - \text{pOH}`, reason: "Con una base, se pasa al pH." },
          { tex: String.raw`[\text{H}^+]^2 - c\,[\text{H}^+] - K_w = 0`, reason: "Solo si c se acerca a 10⁻⁷ M: el agua también aporta H⁺." },
        ],
      }}
      reto={{
        titulo: "Reto: coloca el pH",
        lead: "Una disolución de Ca(OH)₂ 0,005 M. Arrastra el marcador hasta su pH.",
        caption: "También valen las flechas del teclado.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: pH del hidróxido de calcio" interactive>
            <T x={240} y={56} size={22} bold>Ca(OH)₂ 0,005 M</T>
            <ReglaPH y={150} />
            <T x={240} y={260} size={24} bold color={result?.ok ? CAL.ok : CAL.p}>{`pH = ${n(state.pH, 1)}`}</T>
            <DraggablePoint x={x} y={126} step={15} color={result?.ok ? CAL.ok : CAL.p} label={`pH marcado: ${state.pH}`}
              onMove={(px) => setState({ pH: Math.round(Math.min(14, Math.max(0, ((px - 30) / 420) * 14)) * 2) / 2, checked: false })} />
          </Lienzo>
        ),
      }}
    />
  );
}
