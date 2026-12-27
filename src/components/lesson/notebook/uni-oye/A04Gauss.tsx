"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, q } from "../uni-calc/dibujo";
import { Leccion } from "../uni-alg/hojas";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Carga, Vector } from "./campo";
import { Capas, OYE, polar } from "./capas";
import { LEVEL, R4, checkR4, encerradaR4 } from "./tema1";
import { A04_DOUBTS } from "./tema1-dudas";

type State = { r: number; checked: boolean };
const INITIAL: State = { r: R4.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = (R4.radios as readonly number[]).includes(s.r as number);
  return { r: ok ? s.r! : INITIAL.r, checked: s.checked === true };
};

function FlujoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Campo que atraviesa una superficie cerrada: sale del interior cargado">
      <circle cx={240} cy={160} r={90} fill={CAL.pTint} fillOpacity={0.4} stroke={CAL.p} strokeWidth={2.5} strokeDasharray="9 6" />
      <Carga x={240} y={160} signo={1} texto="Q" dy={-28} r={15} />
      {[0, 60, 120, 180, 240, 300].map((a) => {
        const [x, y] = polar(240, 160, 70, a);
        return <Vector key={a} x={x} y={y} vx={q(Math.cos((a * Math.PI) / 180) * 60)} vy={q(Math.sin((a * Math.PI) / 180) * 60)} />;
      })}
      {beat >= 1 && <T x={240} y={298} size={20} bold color={CAL.p}>flujo = Q/ε₀, sea cual sea la forma</T>}
    </Lienzo>
  );
}

function FueraFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Una carga exterior: su campo entra por un lado y sale por el otro">
      <circle cx={290} cy={160} r={90} fill={CAL.pTint} fillOpacity={0.4} stroke={CAL.p} strokeWidth={2.5} strokeDasharray="9 6" />
      <Carga x={60} y={160} signo={1} texto="Q′" dy={-28} r={15} />
      <Vector x={165} y={160} vx={70} vy={0} texto="entra" dx={-30} dy={-14} />
      {beat >= 1 && <Vector x={355} y={160} vx={70} vy={0} texto="sale" dx={-6} dy={-14} />}
      {beat >= 1 && <T x={240} y={298} size={20} bold color={CAL.p}>flujo neto de Q′ = 0</T>}
    </Lienzo>
  );
}

function ElegirFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Superficie de Gauss esférica dentro y fuera de una bola cargada">
      <Capas cx={240} cy={150} escala={50} capas={[{ a: 2, tipo: "aislante" }]} gauss={{ r: beat ? 2.6 : 1.2, texto: "Gauss" }} />
      <T x={240} y={306} size={18} color={CAL.muted}>{beat ? "fuera: encierra toda la carga" : "dentro: encierra solo una parte"}</T>
    </Lienzo>
  );
}

export default function A04Gauss() {
  const [state, setState] = useNotebookState("oye1-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.r) : null;
  const U = 40;
  const radio = state.r * U;
  return (
    <Leccion
      id="oye1-04"
      title="Flujo y teorema de Gauss"
      level={LEVEL}
      dudas={A04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El teorema",
          eyebrow: "flujo de una superficie cerrada",
          textos: [
            <Fragment key={0}>
              <p>El flujo mide cuánto campo atraviesa una superficie.</p>
              <Formula tex={String.raw`\Phi = \oint \vec E \cdot d\vec S`} />
            </Fragment>,
            <Fragment key={1}>
              <p>En una superficie cerrada solo depende de la carga que hay <strong>dentro</strong>:</p>
              <Formula tex={String.raw`\Phi = \dfrac{Q_{int}}{\varepsilon_0}`} />
            </Fragment>,
          ],
          figura: (beat) => <FlujoFigure beat={beat} />,
        },
        {
          titulo: "Las cargas de fuera",
          eyebrow: "no suman flujo",
          textos: [
            <p key={0}>Una carga exterior mete campo por un lado de la superficie.</p>,
            <Fragment key={1}>
              <p>Ese mismo campo sale por el otro: el balance es cero.</p>
              <Note tone="red">Flujo cero no quiere decir campo cero.</Note>
            </Fragment>,
          ],
          figura: (beat) => <FueraFigure beat={beat} />,
        },
        {
          titulo: "Para hallar E",
          eyebrow: "elegir la superficie",
          textos: [
            <p key={0}>Se toma una superficie imaginaria que pase por el punto y tenga la simetría de la carga. Así E es constante en ella.</p>,
            <Fragment key={1}>
              <p>Entonces la integral es E por el área:</p>
              <Formula tex={String.raw`E\,S = \dfrac{Q_{int}}{\varepsilon_0}`} />
              <Note tone="red">Q interior, no la carga total.</Note>
            </Fragment>,
          ],
          figura: (beat) => <ElegirFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: E con Gauss",
        lead: <>La carga tiene simetría esférica, cilíndrica o plana y se pide E a una distancia r.</>,
        caption: "Repite los pasos en cada región.",
        steps: [
          { tex: String.raw`S(r)`, reason: "Superficie con la simetría de la carga, por el punto pedido." },
          { tex: String.raw`Q_{int} = \int \rho\,dV`, reason: "Solo lo que queda dentro de S." },
          { tex: String.raw`\oint \vec E \cdot d\vec S = E\,S`, reason: "E constante y perpendicular donde hay flujo." },
          { tex: String.raw`E = \dfrac{Q_{int}}{\varepsilon_0\,S}`, reason: "Hacia fuera si Q interior es positiva." },
        ],
      }}
      reto={{
        titulo: "Reto: el flujo que se pide",
        lead: <>Ajusta la esfera de Gauss para que el flujo que la atraviesa valga <strong>+2q/ε₀</strong>.</>,
        caption: "Arrastra el punto para cambiar el radio.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: radio de la superficie de Gauss" interactive>
            <circle cx={200} cy={160} r={q(radio)} fill={CAL.pTint} fillOpacity={0.4} stroke={result?.ok ? CAL.ok : CAL.p} strokeWidth={2.5} strokeDasharray="9 6" />
            <circle cx={200} cy={160} r={3} fill={CAL.ink} />
            {R4.cargas.map((c) => {
              const [x, y] = polar(200, 160, c.r * U, c.ang);
              return <Carga key={c.r} x={x} y={y} signo={c.q > 0 ? 1 : -1} texto={`${c.q > 0 ? "+" : "−"}${Math.abs(c.q) > 1 ? Math.abs(c.q) : ""}q`} dy={-24} />;
            })}
            <Lectura x={352} y={30} w={116} lines={[`radio: ${String(state.r).replace(".", ",")}`]} tone={result?.ok ? "ok" : "neutral"} />
            <T x={462} y={300} size={16} color={CAL.muted} anchor="end">{`cargas dentro: ${R4.cargas.filter((c) => c.r < state.r).length}`}</T>
            <DraggablePoint
              x={q(200 + radio)}
              y={160}
              label={`Radio de Gauss: ${state.r}; carga interior ${encerradaR4(state.r)}q`}
              color={result?.ok ? CAL.ok : CAL.p}
              step={U}
              onMove={(px) => {
                const r = Math.min(3.5, Math.max(0.5, Math.round((px - 200) / U - 0.5) + 0.5));
                if (r !== state.r) setState({ r, checked: false });
              }}
            />
            <T x={20} y={30} size={18} bold color={OYE.metalBorde} anchor="start">vista en corte</T>
          </Lienzo>
        ),
      }}
    />
  );
}
