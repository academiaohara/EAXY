"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL } from "../uni-calc/dibujo";
import { ArrastreX, Curva, Grafica, Punto, Rotulo } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { FlechaPx, Lienzo, T } from "./dibujo";
import { FZ, Fuerza, Linea, Muelle, PuntoPx, Superficie, Bloque } from "./escenas";
import { Bola, CotaPx, EN } from "./energia";
import { C03_DOUBTS } from "./tema3-dudas";
import { LEVEL, R3, checkR3, potencial } from "./tema3";

/** Mecánica y Termodinámica · Tema 3 · 3. Fuerzas conservativas y energía potencial. */

type State = { estable: number; inestable: number; checked: boolean };
const INITIAL: State = { ...R3.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = (v: unknown): v is number => enRango(v, R3.min, R3.max, R3.step);
  return { estable: ok(s.estable) ? s.estable : R3.initial.estable, inestable: ok(s.inestable) ? s.inestable : R3.initial.inestable, checked: s.checked === true };
};

function CaminoFigure({ beat }: { beat: number }) {
  const [a, b] = [[80, 250], [390, 80]] as const;
  return (
    <Lienzo label="Dos caminos entre los puntos A y B: una fuerza conservativa hace el mismo trabajo en los dos">
      <path d="M80,250 C120,90 260,60 390,80" fill="none" stroke={CAL.f} strokeWidth={3} />
      <path d="M80,250 C190,300 360,240 390,80" fill="none" stroke={CAL.g} strokeWidth={3} strokeDasharray={beat ? undefined : "8 5"} />
      <T x={178} y={98} size={19} bold color={CAL.f}>1</T>
      <T x={330} y={236} size={19} bold color={CAL.g}>2</T>
      {beat >= 1 && (
        <>
          <FlechaPx x1={226} y1={87} x2={244} y2={82} color={CAL.f} width={3} />
          <FlechaPx x1={262} y1={253} x2={244} y2={259} color={CAL.g} width={3} />
          <T x={232} y={176} size={20} bold color={CAL.muted}>ida y vuelta: W = 0</T>
        </>
      )}
      <PuntoPx p={a} r={6} />
      <PuntoPx p={b} r={6} />
      <T x={58} y={256} size={20} bold>A</T>
      <T x={414} y={84} size={20} bold>B</T>
    </Lienzo>
  );
}

function PotencialFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Energía potencial de una bola a una altura y de un muelle comprimido">
      <Superficie x1={30} y1={250} x2={200} y2={250} />
      <Bola p={[130, 92]} r={15} />
      <Linea a={[60, 92]} b={[114, 92]} />
      <CotaPx a={[72, 92]} b={[72, 250]} label="h" />
      <Fuerza p={[130, 92]} v={[0, 66]} color={FZ.P} label="mg" off={[24, 0]} />
      <T x={116} y={296} size={19} bold color={EN.g}>E_p = mgh</T>
      {beat >= 1 && (
        <>
          <Superficie x1={250} y1={250} x2={460} y2={250} />
          <Superficie x1={250} y1={150} x2={250} y2={250} />
          <Muelle a={[250, 225]} b={[340, 225]} vueltas={8} />
          <Bloque p={[366, 250]} w={52} h={50} />
          <Linea a={[400, 130]} b={[400, 250]} />
          <CotaPx a={[340, 160]} b={[400, 160]} label="x" off={[0, -30]} />
          <T x={356} y={296} size={19} bold color={EN.e}>E_p = ½kx²</T>
        </>
      )}
    </Lienzo>
  );
}

const vista = { xMin: -0.5, xMax: 8.6, yMin: -1.2, yMax: 11.4 };
const marcas = [2, 4, 6, 8].map((v) => ({ v, label: String(v) }));

function PendienteFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Energía potencial en función de x: la fuerza va hacia donde baja" vista={vista} xLabel="x" yLabel="Eₚ" xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          <Curva e={e} f={potencial} from={0} to={8.3} color={EN.g} />
          {[{ x: 4, s: 1 }, { x: 7.4, s: -1 }].map(({ x, s }) => (
            <g key={x}>
              <Punto e={e} x={x} y={potencial(x)} color={CAL.ink} r={6} />
              <FlechaPx x1={e.X(x)} y1={e.Y(potencial(x))} x2={e.X(x) + s * 62} y2={e.Y(potencial(x))} color={FZ.T} width={3} />
              <Rotulo e={e} x={x} y={potencial(x)} dx={s * 36} dy={-12} size={19} bold color={FZ.T}>F</Rotulo>
            </g>
          ))}
          {beat >= 1 && (
            <>
              <Punto e={e} x={6} y={potencial(6)} color={CAL.ok} r={7} />
              <Rotulo e={e} x={6} y={potencial(6)} dy={-14} size={17} bold color={CAL.ok}>F = 0</Rotulo>
              <Punto e={e} x={2} y={potencial(2)} color={CAL.bad} r={7} />
              <Rotulo e={e} x={2} y={potencial(2)} dy={-14} size={17} bold color={CAL.bad}>F = 0</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

const coma = (v: number) => String(v).replace(".", ",");

/** Sitio del rótulo de un punto de la curva: encima en los extremos y al lado libre en las pendientes. */
const sitio = (x: number) => (x < 2 ? { dx: 46, dy: 16 } : x > 2 && x < 6 ? { dx: 38, dy: -12 } : x > 6 ? { dx: -42, dy: -10 } : { dx: 0, dy: -26 });

function RetoFigure({ estable, inestable, solved, onChange }: { estable: number; inestable: number; solved: boolean; onChange: (v: { estable: number; inestable: number }) => void }) {
  return (
    <Grafica label="Reto: marcar el equilibrio estable y el inestable en una curva de energía potencial" vista={vista} xLabel="x (m)" yLabel="Eₚ" xMarcas={marcas} yMarcas={[]} interactive>
      {(e) => (
        <>
          <Curva e={e} f={potencial} from={0} to={8} color={CAL.axis} />
          <Rotulo e={e} x={inestable} y={potencial(inestable)} {...sitio(inestable)} size={17} bold color={solved ? CAL.ok : CAL.g}>inestable</Rotulo>
          <Rotulo e={e} x={estable} y={potencial(estable)} {...sitio(estable)} {...(estable === inestable ? { dy: sitio(estable).dy - 22 } : {})} size={17} bold color={solved ? CAL.ok : CAL.p}>estable</Rotulo>
          <ArrastreX e={e} x={inestable} f={potencial} min={R3.min} max={R3.max} paso={R3.step} color={solved ? CAL.ok : CAL.g} label={`Equilibrio inestable: x = ${coma(inestable)} m`} onChange={(x) => onChange({ estable, inestable: x })} />
          <ArrastreX e={e} x={estable} f={potencial} min={R3.min} max={R3.max} paso={R3.step} color={solved ? CAL.ok : CAL.p} label={`Equilibrio estable: x = ${coma(estable)} m`} onChange={(x) => onChange({ estable: x, inestable })} />
        </>
      )}
    </Grafica>
  );
}

export default function C03Conservativas() {
  const [state, setState] = useNotebookState("myt3-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.estable, state.inestable) : null;
  return (
    <Leccion
      id="myt3-03"
      title="Fuerzas conservativas y energía potencial"
      level={LEVEL}
      dudas={C03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El camino no importa",
          eyebrow: "qué es una fuerza conservativa",
          textos: [
            <p key="a">Una fuerza es <strong>conservativa</strong> si su trabajo entre dos puntos es el mismo por cualquier camino. Lo son el peso y la fuerza de un muelle.</p>,
            <>
              <p>Al ir por un camino y volver por otro, el trabajo total es nulo:</p>
              <Formula tex={String.raw`\oint \vec{F}\cdot d\vec{r} = 0`} />
              <Note tone="red">El rozamiento no es conservativo: siempre frena, y quita más energía cuanto más largo es el camino.</Note>
            </>,
          ],
          figura: (beat) => <CaminoFigure beat={beat} />,
        },
        {
          titulo: "Energía potencial",
          eyebrow: "una energía que depende de la posición",
          textos: [
            <>
              <p>A una fuerza conservativa se le asocia una <strong>energía potencial</strong>. Su trabajo es lo que esa energía disminuye:</p>
              <Formula tex={String.raw`W_{AB} = E_{pA} - E_{pB}`} />
              <p>Para el peso, <M tex="E_p = mgh" />.</p>
            </>,
            <>
              <p>Para un muelle, <M tex="E_p = \tfrac12 kx^2" />, con x desde la longitud natural: es positiva tanto si se estira como si se comprime.</p>
              <Note tone="blue">El cero de alturas se elige donde convenga: solo cuentan las diferencias.</Note>
            </>,
          ],
          figura: (beat) => <PotencialFigure beat={beat} />,
        },
        {
          titulo: "De la energía a la fuerza",
          eyebrow: "la fuerza va cuesta abajo",
          textos: [
            <>
              <p>La fuerza es la derivada de la energía potencial con el signo cambiado: apunta hacia donde disminuye.</p>
              <Formula tex={String.raw`F_x = -\frac{dE_p}{dx}`} />
              <p>En el espacio, <M tex="\vec{F} = -\nabla E_p" />.</p>
            </>,
            <>
              <p>Donde la pendiente es nula hay <strong>equilibrio</strong>. En un mínimo es estable: si se aparta un poco, la fuerza la devuelve. En un máximo es inestable.</p>
            </>,
          ],
          figura: (beat) => <PendienteFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: de la fuerza a la energía",
        lead: <>Se da una fuerza que depende de la posición y se pide si es conservativa y su energía potencial.</>,
        caption: "En una dimensión, toda fuerza que solo dependa de x es conservativa.",
        steps: [
          { tex: String.raw`\frac{\partial F_x}{\partial y} = \frac{\partial F_y}{\partial x}`, reason: "En el plano, es conservativa si las derivadas cruzadas coinciden." },
          { tex: String.raw`E_p = -\int F_x\,dx + g(y)`, reason: "Se integra una componente. Lo que depende solo de y queda sin saber." },
          { tex: String.raw`-\frac{\partial E_p}{\partial y} = F_y \Rightarrow g(y)`, reason: "Se deriva respecto a y y se compara con la otra componente." },
          { tex: String.raw`W_{AB} = E_{pA} - E_{pB}`, reason: "Con la energía potencial, el trabajo sale sin integrar por el camino." },
        ],
      }}
      reto={{
        titulo: "Reto: los dos equilibrios",
        lead: <>La curva es la energía potencial de una partícula. Marca dónde está en equilibrio <strong>estable</strong> y dónde en equilibrio <strong>inestable</strong>.</>,
        caption: "Arrastra los dos puntos por la curva (de 0,5 en 0,5 m).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure estable={state.estable} inestable={state.inestable} solved={result?.ok === true} onChange={(v) => setState({ ...v, checked: false })} />,
      }}
    />
  );
}
