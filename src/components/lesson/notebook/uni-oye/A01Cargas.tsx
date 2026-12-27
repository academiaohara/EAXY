"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, q } from "../uni-calc/dibujo";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Carga, CampoEnPunto, PuntoCampo, Rejilla, Vector, mapa } from "./campo";
import { OYE } from "./capas";
import { LEVEL, R1, checkR1 } from "./tema1";
import { A01_DOUBTS } from "./tema1-dudas";

type State = { x: number; y: number; checked: boolean };
const INITIAL: State = { x: R1.inicial[0], y: R1.inicial[1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = enRango(s.x, R1.min, R1.max) && enRango(s.y, R1.min, R1.max);
  return { x: ok ? s.x! : INITIAL.x, y: ok ? s.y! : INITIAL.y, checked: s.checked === true };
};

function UnaFigure({ beat }: { beat: number }) {
  const s = beat ? -1 : 1;
  return (
    <Lienzo label="Campo de una carga puntual en varios puntos">
      <Carga x={240} y={160} signo={beat ? -1 : 1} texto="q" dy={-28} r={16} />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
        const c = q(Math.cos((a * Math.PI) / 180));
        const sn = q(Math.sin((a * Math.PI) / 180));
        return (
          <g key={a}>
            <Vector x={240 + c * (s > 0 ? 44 : 100)} y={160 - sn * (s > 0 ? 44 : 100)} vx={s * c * 54} vy={s * sn * 54} />
          </g>
        );
      })}
      <T x={452} y={36} size={20} bold color={OYE.E} anchor="end">E</T>
      <T x={240} y={302} size={18} color={CAL.muted}>{beat ? "negativa: el campo entra" : "positiva: el campo sale"}</T>
    </Lienzo>
  );
}

function SumaFigure({ beat }: { beat: number }) {
  const m = mapa(240, 230, 60);
  const fuentes = [{ x: -2, y: 0, q: 1 }, { x: 2, y: 0, q: 1 }];
  return (
    <Lienzo label="Suma vectorial de los campos de dos cargas positivas en un punto">
      <Carga x={m.X(-2)} y={m.Y(0)} signo={1} texto="q₁" dy={28} />
      <Carga x={m.X(2)} y={m.Y(0)} signo={1} texto="q₂" dy={28} />
      <CampoEnPunto m={m} fuentes={fuentes} p={[0, 2]} px={420} suma={beat >= 1} />
      <PuntoCampo x={m.X(0)} y={m.Y(2)} dx={16} dy={24} />
      {beat >= 1 && <T x={240} y={300} size={18} bold color={OYE.E}>las x se anulan; las y se suman</T>}
    </Lienzo>
  );
}

function AnulaFigure({ beat }: { beat: number }) {
  const m = mapa(200, 170, 56);
  const fuentes = [{ x: -2, y: 0, q: 4 }, ...(beat ? [{ x: 1, y: 0, q: 1 }] : [])];
  return (
    <Lienzo label="Una segunda carga anula el campo de la primera en P">
      <line x1={40} y1={170} x2={440} y2={170} stroke={CAL.axis} strokeWidth={1.4} />
      <Carga x={m.X(-2)} y={m.Y(0)} signo={1} texto="4q" dy={-28} />
      {beat >= 1 && <Carga x={m.X(1)} y={m.Y(0)} signo={1} texto="q" dy={-28} />}
      <CampoEnPunto m={m} fuentes={fuentes} p={[0, 0]} px={40} suma={false} />
      <PuntoCampo x={m.X(0)} y={m.Y(0)} dx={0} dy={30} />
      <T x={m.X(-1)} y={240} size={18} color={CAL.muted}>2d</T>
      {beat >= 1 && <T x={m.X(0.5)} y={240} size={18} color={CAL.muted}>d</T>}
    </Lienzo>
  );
}

export default function A01Cargas() {
  const [state, setState] = useNotebookState("oye1-01", INITIAL, validate);
  const result = state.checked ? checkR1([state.x, state.y]) : null;
  const m = mapa(240, 160, 44);
  const fuentes = [R1.fija, { x: state.x, y: state.y, q: R1.q }];
  return (
    <Leccion
      id="oye1-01"
      title="Cargas puntuales"
      level={LEVEL}
      dudas={A01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El campo de una carga",
          eyebrow: "módulo y sentido",
          textos: [
            <Fragment key={0}>
              <p>Una carga q crea en cada punto un campo E: la fuerza que sentiría una carga de 1 C puesta allí.</p>
              <Formula tex={String.raw`E = k\,\dfrac{|q|}{r^2} \qquad k = \dfrac{1}{4\pi\varepsilon_0}`} />
              <p>Si la carga es positiva, el campo sale de ella.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Si es negativa, el campo apunta hacia ella.</p>
              <Note tone="blue">Una carga q puesta en el campo sufre F = qE.</Note>
            </Fragment>,
          ],
          figura: (beat) => <UnaFigure beat={beat} />,
        },
        {
          titulo: "Varias cargas: se suman flechas",
          eyebrow: "superposición",
          textos: [
            <p key={0}>Cada carga crea su campo en P como si las demás no estuvieran.</p>,
            <Fragment key={1}>
              <p>El campo total es la suma <strong>vectorial</strong>: por componentes.</p>
              <Formula tex={String.raw`\vec E = \vec E_1 + \vec E_2`} />
            </Fragment>,
          ],
          figura: (beat) => <SumaFigure beat={beat} />,
        },
        {
          titulo: "Anular el campo",
          eyebrow: "lo que se pregunta",
          textos: [
            <p key={0}>En P hay un campo que sobra: el de la carga 4q.</p>,
            <Fragment key={1}>
              <p>Otra carga lo anula si crea en P un campo <strong>igual y opuesto</strong>. A la mitad de distancia basta una carga cuatro veces menor.</p>
              <Note tone="red">Primero la dirección; luego iguala los módulos.</Note>
            </Fragment>,
          ],
          figura: (beat) => <AnulaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: la carga que anula el campo",
        lead: <>Se conocen las posiciones de las cargas y se pide una carga o una distancia para que E (o F) sea cero en un punto.</>,
        caption: "La r es la distancia de cada carga al punto, no entre cargas.",
        steps: [
          { tex: String.raw`E_i = k\,\dfrac{|q_i|}{r_i^2}`, reason: "Módulo de cada campo; la flecha sale de la carga positiva y entra en la negativa." },
          { tex: String.raw`\sum E_{ix} = 0; \quad \sum E_{iy} = 0`, reason: "Cada componente se anula por separado." },
          { tex: String.raw`q\ \text{o}\ r`, reason: "Se despeja la incógnita; k se cancela." },
        ],
      }}
      reto={{
        titulo: "Reto: que en P no haya campo",
        lead: <>En P actúa el campo de una carga <strong>+4q</strong>. Coloca la carga <strong>+q</strong> para que el campo total en P sea cero.</>,
        caption: "Arrastra la carga +q por la rejilla.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: colocar la segunda carga para anular el campo en P" interactive>
            <Rejilla m={m} x0={-3} x1={3} y0={-3} y1={3} />
            <Carga x={m.X(-2)} y={m.Y(-2)} signo={1} texto="+4q" dx={-32} dy={0} />
            <CampoEnPunto m={m} fuentes={fuentes} p={[0, 0]} px={130} suma={false} max={90} />
            <PuntoCampo x={m.X(0)} y={m.Y(0)} dx={-16} dy={-10} />
            <T x={m.X(state.x)} y={m.Y(state.y) - 16} size={17} bold color={OYE.mas}>+q</T>
            <DraggablePoint
              x={m.X(state.x)}
              y={m.Y(state.y)}
              label={`Carga +q en x ${state.x}, y ${state.y}`}
              color={result?.ok ? CAL.ok : CAL.p}
              step={44}
              onMove={(px, py) => {
                const lim = (v: number) => Math.min(R1.max, Math.max(R1.min, Math.round(v)));
                const x = lim((px - 240) / 44);
                const y = lim((160 - py) / 44);
                if (x !== state.x || y !== state.y) setState({ x, y, checked: false });
              }}
            />
          </Lienzo>
        ),
      }}
    />
  );
}
