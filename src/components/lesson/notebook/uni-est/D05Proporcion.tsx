"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, Tx } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL, q } from "../uni-calc/dibujo";
import { pulsable } from "../uni-inf/dibujo";
import { LEVEL, R5, R5_FALLAN, checkR5 } from "./tema4";
import { Barra, Caja, escalaX } from "./tema4-piezas";
import { D05_DOUBTS } from "./tema4-dudas";

/** Estadística; Tema 4; 5. Intervalo para una proporción y significado de la confianza. */

const r = String.raw;
type State = { sel: number[]; checked: boolean };
const INITIAL: State = { sel: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.sel) && s.sel.every((i) => Number.isInteger(i) && i >= 0 && i < R5.desvios.length);
  return ok ? { sel: s.sel!, checked: s.checked === true } : INITIAL;
};
const P = escalaX(0.4, 0.8);

/* 120 de 200: p = 0,6; error al 95 % = 0,068. */
function ProporcionFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Proporción de la muestra 0,6 y su intervalo">
      <Tx x={240} y={66} size={21} bold anchor="middle" color={CAL.ink}>120 de 200 dicen que sí</Tx>
      <path d={`M ${P(0.4)} 170 H ${P(0.8)}`} stroke={CAL.axis} strokeWidth={1.6} />
      <circle cx={P(0.6)} cy={170} r={8} fill={CAL.f} />
      <Tx x={240} y={140} size={20} bold anchor="middle" color={CAL.f}>0,6</Tx>
      {beat >= 1 && <Barra X={P} y={170} lo={0.532} hi={0.668} izq="0,532" der="0,668" />}
      {beat >= 1 && <Tx x={240} y={250} size={19} anchor="middle" color={CAL.g}>error 0,068</Tx>}
    </Hoja>
  );
}

const colX = (i: number) => 32 + i * 22;
const Y = (v: number) => q(165 - (v - R5.mu) * 17);

function Intervalos({ marcar, sel = [], onSel, ok }: { marcar: boolean; sel?: readonly number[]; onSel?: (i: number) => void; ok?: boolean }) {
  return (
    <Hoja label="Veinte intervalos de veinte muestras distintas y la media de la población" interactive={Boolean(onSel)}>
      <path d={`M 14 ${Y(R5.mu)} H 466`} stroke={CAL.ink} strokeWidth={2} strokeDasharray="7 5" />
      <Tx x={240} y={28} size={18} bold anchor="middle" color={CAL.ink}>línea discontinua: μ; 20 muestras</Tx>
      {R5.desvios.map((d, i) => {
        const falla = marcar && R5_FALLAN.includes(i);
        const elegido = sel.includes(i);
        const color = elegido ? (ok ? CAL.ok : CAL.p) : falla ? CAL.bad : CAL.f;
        const x = colX(i);
        return (
          <g key={i} {...(onSel ? pulsable(`Intervalo ${i + 1}: ${elegido ? "marcado" : "sin marcar"}`, () => onSel(i)) : {})}>
            {onSel && <rect x={x - 10} y={40} width={20} height={260} rx={6} fill={elegido ? CAL.pTint : "transparent"} />}
            <path d={`M ${x} ${Y(R5.mu + d + R5.e)} V ${Y(R5.mu + d - R5.e)} M ${x - 6} ${Y(R5.mu + d + R5.e)} H ${x + 6} M ${x - 6} ${Y(R5.mu + d - R5.e)} H ${x + 6}`} fill="none" stroke={color} strokeWidth={elegido || falla ? 4 : 2.6} />
            <circle cx={x} cy={Y(R5.mu + d)} r={4.5} fill={color} />
          </g>
        );
      })}
    </Hoja>
  );
}

function CondicionFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="La fórmula del intervalo de una proporción solo vale con una muestra de 30 o más">
      <Caja x={40} y={50} w={180} h={84} titulo="n = 20" sub="pocos datos" color={CAL.bad} fill={CAL.badTint} />
      <Tx x={130} y={172} size={19} bold anchor="middle" color={CAL.bad}>no se puede usar</Tx>
      {beat >= 1 && <Caja x={260} y={50} w={180} h={84} titulo="n = 200" sub="n ≥ 30" color={CAL.ok} fill={CAL.okTint} />}
      {beat >= 1 && <Tx x={350} y={172} size={19} bold anchor="middle" color={CAL.ok}>sí se puede</Tx>}
    </Hoja>
  );
}

export default function D05Proporcion() {
  const [state, setState] = useNotebookState("est4-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.sel) : null;
  return (
    <Leccion id="est4-05" title="Intervalo para una proporción; la confianza" level={LEVEL} dudas={D05_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Proporción ± error", eyebrow: "el intervalo",
          figura: (beat) => <ProporcionFigure beat={beat} />,
          textos: [
            <p key="a">La proporción de la muestra estima la proporción p de la población.</p>,
            <Fragment key="b">
              <p>El error usa la propia proporción muestral y siempre el valor z. Al 95 %:</p>
              <Formula tex={r`E = 1{,}96\sqrt{\dfrac{0{,}6 \cdot 0{,}4}{200}} \approx 0{,}068`} />
              <Formula tex={r`0{,}6 \pm 0{,}068`} />
            </Fragment>,
          ],
        },
        {
          titulo: "Antes de calcular", eyebrow: "condición",
          figura: (beat) => <CondicionFigure beat={beat} />,
          textos: [
            <p key="a">Esta fórmula sale de aproximar por la normal. Con una muestra pequeña, por ejemplo 20 personas, <strong>no se cumplen las condiciones</strong>.</p>,
            <p key="b">Se exige n ≥ 30 y una muestra aleatoria. Compruébalo antes de hacer ninguna cuenta.</p>,
          ],
        },
        {
          titulo: "Qué significa 90 %", eyebrow: "confianza",
          figura: (beat) => <Intervalos marcar={beat >= 1} />,
          textos: [
            <p key="a">Cada muestra da un intervalo distinto. La media μ no se mueve.</p>,
            <Fragment key="b">
              <p>Una confianza del 90 % dice que el <strong>90 % de los intervalos</strong> construidos así contienen el parámetro.</p>
              <Note tone="red">No es la probabilidad de que μ esté en tu intervalo concreto: ese ya la contiene o no.</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula", lead: "Se cuentan casos favorables entre n y piden un intervalo para la proporción.", caption: "Con porcentajes, trabaja en tanto por uno.",
        steps: [
          { tex: r`\hat p = \dfrac{x}{n}`, reason: "Proporción de la muestra. Comprueba que n es 30 o más." },
          { tex: r`E = z_{1-\alpha/2}\sqrt{\dfrac{\hat p\,(1-\hat p)}{n}}`, reason: "Error de la proporción: siempre con z." },
          { tex: r`IC = \left[\hat p - E;\ \hat p + E\right]`, reason: "Resta, suma y escribe la conclusión en porcentaje." },
        ],
      }}
      reto={{
        titulo: "Reto: ¿cuáles fallan?", lead: "Pulsa todos los intervalos que no contienen la media de la población.", caption: "Pulsa otra vez para desmarcar.",
        result, onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <Intervalos marcar={false} sel={state.sel} ok={result?.ok} onSel={(i) => setState((s) => ({ sel: s.sel.includes(i) ? s.sel.filter((k) => k !== i) : [...s.sel, i], checked: false }))} />,
      }}
    />
  );
}
