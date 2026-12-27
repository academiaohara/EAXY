"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, Tx, enRango } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { BotonSvg, CAL, n, q } from "../uni-calc/dibujo";
import { Curva, Grafica, Punto, Rotulo, Vertical } from "../uni-calc/grafica";
import { LEVEL, R6, checkR6, errorR6 } from "./tema4";
import { Caja } from "./tema4-piezas";
import { D06_DOUBTS } from "./tema4-dudas";

/** Estadística; Tema 4; 6. Tamaño de la muestra. */

const r = String.raw;
type State = { n: number; checked: boolean };
const INITIAL: State = { n: R6.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return enRango(s.n, R6.min, R6.max) ? { n: s.n, checked: s.checked === true } : INITIAL;
};

function RedondeoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Si el cálculo sale 15,37 se toman 16 datos, porque con 15 el error pasa del máximo">
      <Tx x={240} y={52} size={21} bold anchor="middle" color={CAL.ink}>la fórmula da 15,37</Tx>
      <Caja x={40} y={100} w={180} h={90} titulo="n = 15" sub="error > máximo" color={CAL.bad} fill={CAL.badTint} />
      {beat >= 1 && <Caja x={260} y={100} w={180} h={90} titulo="n = 16" sub="error ≤ máximo" color={CAL.ok} fill={CAL.okTint} />}
      {beat >= 1 && <Tx x={240} y={244} size={20} bold anchor="middle" color={CAL.ok}>siempre hacia arriba</Tx>}
    </Hoja>
  );
}

function PeorFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="El producto p por 1 menos p es máximo en p igual a 0,5" vista={{ xMin: 0, xMax: 1, yMin: 0, yMax: 0.34 }} xLabel="p" yLabel="p(1−p)"
      xMarcas={[{ v: 0.5, label: "0,5" }, { v: 1, label: "1" }]} yMarcas={[]} sinCuadricula>
      {(e) => (
        <>
          <Curva e={e} f={(p) => p * (1 - p)} color={CAL.f} width={3.4} />
          {beat >= 1 && <Vertical e={e} x={0.5} color={CAL.g} />}
          {beat >= 1 && <Punto e={e} x={0.5} y={0.25} color={CAL.g} r={6} />}
          {beat >= 1 && <Rotulo e={e} x={0.5} y={0.29} size={20} bold color={CAL.g}>máximo: 0,25</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

export default function D06Tamano() {
  const [state, setState] = useNotebookState("est4-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.n) : null;
  const e = errorR6(state.n);
  const mover = (d: number) => setState((s) => ({ n: Math.min(R6.max, Math.max(R6.min, s.n + d)), checked: false }));
  const semi = q(Math.min(210, e * 40));
  return (
    <Leccion id="est4-06" title="Tamaño de la muestra" level={LEVEL} dudas={D06_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Despejar n", eyebrow: "media",
          figura: (beat) => <RedondeoFigure beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>Se fija el error máximo E antes de recoger datos y se despeja n de la fórmula del error.</p>
              <Formula tex={r`z\,\dfrac{\sigma}{\sqrt n} \le E \;\Rightarrow\; n \ge \left(\dfrac{z\,\sigma}{E}\right)^2`} />
            </Fragment>,
            <Fragment key="b">
              <p>n es un número de datos: se redondea <strong>hacia arriba</strong>, aunque la parte decimal sea pequeña.</p>
              <Note tone="red">«Error menor que E» es el error (la mitad del intervalo), no la anchura completa.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Proporción sin información", eyebrow: "el caso peor",
          figura: (beat) => <PeorFigure beat={beat} />,
          textos: [
            <Fragment key="a"><p>Para una proporción, n depende de p(1 − p), y p aún no se conoce.</p><Formula tex={r`n \ge \dfrac{z^2\,p\,(1-p)}{E^2}`} /></Fragment>,
            <Fragment key="b">
              <p>Sin muestra previa se toma <strong>p = 0,5</strong>, que da el n más grande: sirve sea cual sea p.</p>
              <Note>Con una muestra previa (piloto) puedes usar su proporción.</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula", lead: "Te dan el error máximo y la confianza; piden n.", caption: "No redondees las cuentas intermedias y sube al entero al final.",
        steps: [
          { tex: r`P(Z \le z) = 1 - \dfrac{\alpha}{2}`, reason: "Valor crítico de la confianza pedida." },
          { tex: r`n \ge \left(\dfrac{z\,\sigma}{E}\right)^2`, reason: "Para una media, con σ conocida o una cota." },
          { tex: r`n \ge \dfrac{z^2\,p\,(1-p)}{E^2}`, reason: "Para una proporción; sin datos, p = 0,5." },
          { tex: r`n \in \left\{1, 2, 3, \ldots\right\}`, reason: "Toma el primer entero que cumple: redondea hacia arriba." },
        ],
      }}
      reto={{
        titulo: "Reto: el menor n", lead: "σ = 6 y confianza 95 % (z = 1,96). Busca la muestra más pequeña con un error de 2 como mucho.", caption: "Cambia n y mira el error.",
        result, onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: cambiar el tamaño de la muestra hasta que el error no pase de 2" interactive>
            <Tx x={240} y={44} size={24} bold anchor="middle" color={CAL.ink}>{`n = ${state.n}`}</Tx>
            <path d={`M 160 80 V 190 M 320 80 V 190`} stroke={CAL.muted} strokeWidth={2} strokeDasharray="6 5" />
            <Tx x={240} y={82} size={17} anchor="middle" color={CAL.muted}>permitido: ± 2</Tx>
            <path d={`M ${240 - semi} 130 H ${240 + semi} M ${240 - semi} 116 V 144 M ${240 + semi} 116 V 144`} fill="none" stroke={result?.ok ? CAL.ok : CAL.f} strokeWidth={4} />
            <circle cx={240} cy={130} r={7} fill={result?.ok ? CAL.ok : CAL.f} />
            <Tx x={240} y={218} size={21} bold anchor="middle" color={CAL.f}>{`error ≈ ${n(e, 3)}`}</Tx>
            {[[-5, "−5"], [-1, "−1"], [1, "+1"], [5, "+5"]].map(([d, t], i) => (
              <BotonSvg key={t} x={76 + i * 86} y={250} w={70} h={42} label={`Cambiar n en ${t}`} text={String(t)} onPress={() => mover(Number(d))} />
            ))}
          </Hoja>
        ),
      }}
    />
  );
}
