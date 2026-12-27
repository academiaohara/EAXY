"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, q } from "../uni-calc/dibujo";
import { Leccion, enRango } from "../uni-alg/hojas";
import { BarraCalor } from "./calor";
import { Lienzo, T } from "./dibujo";
import { Linea } from "./escenas";
import { Maquina } from "./maquina";
import { G02_DOUBTS } from "./tema7-dudas";
import { LEVEL, R2, checkR2 } from "./tema7";

/** Mecánica y Termodinámica · Tema 7 · 2. Frigorífico y bomba de calor. */

type State = { Q: number; checked: boolean };
const INITIAL: State = { Q: R2.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { Q: enRango(s.Q, R2.min, R2.max, R2.step) ? s.Q : R2.initial, checked: s.checked === true };
};

function InversaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Una máquina de ciclo inverso recibe trabajo, toma calor del foco frío y lo cede al caliente">
      <Maquina tipo="inversa" cal="foco caliente, T_C" fri="foco frío, T_F" c={beat ? "|Q_C|" : null} f="Q_F" w="|W|" />
    </Lienzo>
  );
}

function UsosFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="La misma máquina como frigorífico y como bomba de calor">
      <Maquina x={104} ancho={150} brazo={50} tipo="inversa" cal="cocina" fri="nevera" c="" f="útil" w="W" />
      {beat >= 1 && <Maquina x={336} ancho={150} brazo={50} tipo="inversa" cal="casa" fri="calle" c="útil" f="" w="W" />}
    </Lienzo>
  );
}

function EficienciaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="El calor cedido al foco caliente es la suma del calor extraído y del trabajo">
      <BarraCalor x={50} y={78} px={0.95} h={48} partes={[{ v: 300, label: "Q_F: 300 J", color: CAL.f }, { v: 100, label: "W: 100 J", color: CAL.g }]} titulo="entra en la máquina" />
      <BarraCalor x={50} y={172} px={0.95} h={48} partes={[{ v: 400, label: "Q_C: 400 J", color: CAL.bad }]} titulo="sale hacia el foco caliente" />
      <T x={130} y={270} size={20} bold color={CAL.f}>ε = 300/100 = 3</T>
      {beat >= 1 && <T x={345} y={270} size={20} bold color={CAL.bad}>COP = 400/100 = 4</T>}
    </Lienzo>
  );
}

const BASE = 268;
const PX = 0.17;

function RetoFigure({ Q, solved, onChange }: { Q: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const y = BASE - Q * PX;
  const yF = BASE - R2.F * PX;
  return (
    <Lienzo label="Reto: calor que cede a la cocina un frigorífico del que se conocen el calor extraído y la eficiencia" interactive>
      <rect x={70} y={yF} width={96} height={R2.F * PX} rx={3} fill={CAL.f} fillOpacity={0.2} stroke={CAL.f} strokeWidth={1.8} />
      <T x={118} y={222} size={18} bold color={CAL.f}>600 J</T>
      <rect x={70} y={q(y)} width={96} height={q(yF - y)} rx={3} fill={CAL.g} fillOpacity={0.24} stroke={CAL.g} strokeWidth={1.8} />
      {Q >= 750 && <T x={118} y={q((y + yF) / 2 + 6)} size={18} bold color={CAL.g}>W</T>}
      <T x={118} y={296} size={17} bold color={CAL.muted}>entra</T>
      <Linea a={[166, y]} b={[250, y]} color={CAL.muted} />
      <rect x={250} y={q(y)} width={96} height={q(Q * PX)} rx={3} fill={CAL.bad} fillOpacity={0.18} stroke={CAL.bad} strokeWidth={1.8} />
      <T x={298} y={222} size={18} bold color={CAL.bad}>Q_C</T>
      <T x={298} y={296} size={17} bold color={CAL.muted}>sale a la cocina</T>
      <Lectura x={362} y={190} w={104} lines={[`${Q} J`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={298}
        y={q(y)}
        label={`Calor cedido a la cocina: ${Q} julios`}
        color={color}
        step={R2.step * PX}
        onMove={(_, my) => {
          const next = Math.min(R2.max, Math.max(R2.min, Math.round((BASE - my) / PX / R2.step) * R2.step));
          if (next !== Q) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function G02Inversa() {
  const [state, setState] = useNotebookState("myt7-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.Q) : null;
  return (
    <Leccion
      id="myt7-02"
      title="Frigorífico y bomba de calor"
      level={LEVEL}
      dudas={G02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El ciclo al revés",
          eyebrow: "trabajo para mover calor",
          textos: [
            <Fragment key={0}>
              <p>Si el ciclo se recorre en sentido antihorario, la máquina <strong>recibe</strong> trabajo. Con él saca calor del foco frío.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Al foco caliente llega todo: el calor extraído y el trabajo.</p>
              <Formula tex={String.raw`|Q_C| = Q_F + |W|`} />
            </Fragment>,
          ],
          figura: (beat) => <InversaFigure beat={beat} />,
        },
        {
          titulo: "Frigorífico o bomba de calor",
          eyebrow: "la misma máquina",
          textos: [
            <Fragment key={0}>
              <p>En un <strong>frigorífico</strong> interesa el calor que se saca del foco frío: la nevera.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>En una <strong>bomba de calor</strong> interesa el que se cede al foco caliente: la casa. El calor lo toma de la calle, aunque haga frío.</p>
            </Fragment>,
          ],
          figura: (beat) => <UsosFigure beat={beat} />,
        },
        {
          titulo: "La eficiencia",
          eyebrow: "lo útil entre lo que se paga",
          textos: [
            <Fragment key={0}>
              <p>Lo que se paga es el trabajo. En el frigorífico:</p>
              <Formula tex={String.raw`\varepsilon = \frac{Q_F}{|W|}`} />
            </Fragment>,
            <Fragment key={1}>
              <p>En la bomba de calor:</p>
              <Formula tex={String.raw`COP = \frac{|Q_C|}{|W|} = \varepsilon + 1`} />
              <Note tone="blue">La eficiencia puede ser mayor que 1: el calor no se crea, se traslada.</Note>
            </Fragment>,
          ],
          figura: (beat) => <EficienciaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: una máquina inversa",
        lead: <>Se conocen dos cantidades entre los calores, el trabajo y la eficiencia. Se piden las demás.</>,
        caption: "Con potencias en vez de energías, las fórmulas son las mismas.",
        steps: [
          { tex: String.raw`|Q_C| = Q_F + |W|`, reason: "Balance de energía." },
          { tex: String.raw`\varepsilon = \frac{Q_F}{|W|}`, reason: "Si es un frigorífico." },
          { tex: String.raw`COP = \frac{|Q_C|}{|W|}`, reason: "Si es una bomba de calor." },
          { tex: String.raw`|W| = \frac{Q_F}{\varepsilon} = \frac{|Q_C|}{COP}`, reason: "Se despeja el trabajo, que es el consumo." },
        ],
      }}
      reto={{
        titulo: "Reto: el calor de la cocina",
        lead: <>Un frigorífico <strong>extrae 600&nbsp;J</strong> de su interior con eficiencia <strong>3</strong>. Ajusta el calor que cede a la cocina.</>,
        caption: "Arrastra el borde de la columna de la derecha (de 50 en 50 J).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure Q={state.Q} solved={result?.ok === true} onChange={(Q) => setState({ Q, checked: false })} />,
      }}
    />
  );
}
