"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { BotonSvg, CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { EM } from "./espira";
import { LEVEL, R2, checkR2, type Sale } from "./tema5";
import { E02_DOUBTS } from "./tema5-dudas";
import { Fl, Guia, Marca, Punto } from "./tema5-piezas";

type State = { x: number; sentido: Sale; checked: boolean };
const INITIAL: State = { x: R2.inicial.x, sentido: R2.inicial.sentido, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: enRango(s.x, R2.min, R2.max, 1) ? s.x : INITIAL.x, sentido: s.sentido === "saliente" ? "saliente" : "entrante", checked: s.checked === true };
};

/** Dos hilos salientes a la misma distancia de P: el caso de sumar vectores. */
function SumaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Suma de los campos de dos hilos">
      <Marca x={130} y={250} sale r={14} />
      <Marca x={350} y={250} sale r={14} />
      <T x={130} y={292} size={17} bold color={EM.I}>1: I</T>
      <T x={350} y={292} size={17} bold color={EM.I}>2: I</T>
      <Guia a={[130, 250]} b={[240, 140]} />
      <Guia a={[350, 250]} b={[240, 140]} texto="d" dx={12} />
      <Punto x={240} y={140} texto="P" dx={0} dy={28} />
      {beat >= 1 && <Fl x={240} y={140} dx={-60} dy={-60} label="B_1" lx={160} ly={76} />}
      {beat >= 1 && <Fl x={240} y={140} dx={-60} dy={60} label="B_2" lx={164} ly={214} />}
      {beat >= 2 && <Fl x={240} y={140} dx={-120} dy={0} color={CAL.p} label="B" lx={100} />}
    </Lienzo>
  );
}

function ComponentesFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Componentes de cada campo">
      <Punto x={250} y={180} texto="P" />
      <Fl x={250} y={180} dx={-100} dy={-100} label="B_1" lx={132} ly={72} />
      <Fl x={250} y={180} dx={-100} dy={100} label="B_2" lx={132} ly={296} />
      {beat >= 1 && (
        <g>
          <Guia a={[150, 80]} b={[150, 280]} />
          <Fl x={250} y={180} dx={-100} dy={0} color={CAL.p} width={3} />
          <T x={374} y={100} size={18} bold>x: se suman</T>
          <T x={374} y={132} size={18} bold>y: se anulan</T>
        </g>
      )}
      {beat >= 1 && <T x={374} y={200} size={18} color={CAL.p} bold>B = 2 B_1 cos 45°</T>}
    </Lienzo>
  );
}

function AnularFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Punto donde el campo se anula">
      <Guia a={[40, 180]} b={[440, 180]} />
      <Marca x={90} y={180} sale r={14} />
      <Marca x={390} y={180} sale r={16} />
      <T x={90} y={222} size={18} bold color={EM.I}>I</T>
      <T x={390} y={224} size={18} bold color={EM.I}>2I</T>
      <Punto x={190} y={180} texto="P" dx={-18} dy={28} />
      {beat >= 1 && <Fl x={190} y={180} dx={0} dy={-80} label="B_1" />}
      {beat >= 1 && <Fl x={190} y={180} dx={0} dy={80} label="B_2" />}
      {beat >= 2 && <Guia a={[90, 60]} b={[190, 60]} texto="d" />}
      {beat >= 2 && <Guia a={[190, 60]} b={[390, 60]} texto="2d" />}
    </Lienzo>
  );
}

export default function E02Varios() {
  const [state, setState] = useNotebookState("oye5-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.x, state.sentido) : null;
  const X = (u: number) => 190 + u * 50;
  const b2 = ((state.sentido === "saliente" ? 2 : -2) * -1) / state.x;
  return (
    <Leccion id="oye5-02" title="Varios hilos" level={LEVEL} dudas={E02_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Superponer", eyebrow: "un campo por hilo",
          textos: [
            <p key="a">Dos hilos con la corriente hacia fuera y P a la misma distancia de ambos.</p>,
            <p key="b">Cada hilo crea su campo, perpendicular al segmento que lo une con P.</p>,
            <Fragment key="c">
              <p>El campo total es la suma vectorial:</p>
              <Formula tex={String.raw`\vec B = \vec B_1 + \vec B_2 + \ldots`} />
            </Fragment>,
          ],
          figura: (beat) => <SumaFigure beat={beat} />,
        },
        {
          titulo: "Por componentes", eyebrow: "geometría",
          textos: [
            <p key="a">Las dos flechas tienen el mismo módulo y forman 45° con la horizontal.</p>,
            <Fragment key="b">
              <p>Se descompone cada una y se suman las componentes.</p>
              <Note tone="purple">La simetría anula componentes: míralo antes de calcular.</Note>
            </Fragment>,
          ],
          figura: (beat) => <ComponentesFigure beat={beat} />,
        },
        {
          titulo: "Anular el campo", eyebrow: "tercera corriente",
          textos: [
            <p key="a">Se busca el punto donde B = 0 entre dos corrientes del mismo sentido.</p>,
            <p key="b">Allí los dos campos deben ser opuestos.</p>,
            <Fragment key="c">
              <p>Y del mismo módulo, así que cada distancia es proporcional a su corriente:</p>
              <Formula tex={String.raw`\dfrac{I_1}{d_1} = \dfrac{I_2}{d_2}`} />
            </Fragment>,
          ],
          figura: (beat) => <AnularFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: varios hilos",
        lead: "Se conocen las corrientes, sus sentidos y sus posiciones. Se pide B en un punto.",
        caption: "Dibuja una flecha por hilo antes de escribir números.",
        steps: [
          { tex: String.raw`B_i = \dfrac{\mu_0 I_i}{2\pi d_i}`, reason: "Módulo del campo de cada hilo." },
          { tex: String.raw`\hat b_i = \pm\,(\hat k \times \hat u_i)`, reason: "Signo más si sale, menos si entra." },
          { tex: String.raw`\vec B = \sum B_i\,\hat b_i`, reason: "Se suma componente a componente." },
          { tex: String.raw`\vec B_{tres} = -(\vec B_1 + \vec B_2)`, reason: "Para anular el campo con un tercer hilo." },
        ],
      }}
      reto={{
        titulo: "Reto: anula el campo en P",
        lead: <>El hilo 1 lleva I hacia fuera. Coloca el hilo 2, de <strong>2I</strong>, y elige su sentido para que <strong>B = 0 en P</strong>.</>,
        caption: "Arrastra el hilo 2 y pulsa el sentido.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: anular el campo en P" interactive>
            <Guia a={[40, 170]} b={[462, 170]} />
            {[-2, -1, 1, 2, 3, 4, 5].map((u) => <line key={u} x1={X(u)} y1={164} x2={X(u)} y2={176} stroke={CAL.muted} />)}
            {[-2, -1, 0, 1, 2, 3, 4, 5].map((u) => <T key={u} x={X(u)} y={214} size={15} color={CAL.muted}>{String(u).replace("-", "−")}</T>)}
            <Marca x={X(R2.x1)} y={170} sale r={14} />
            <T x={X(R2.x1)} y={246} size={17} bold color={EM.I}>1: I</T>
            <Punto x={X(0)} y={170} texto="P" dx={-14} dy={-10} />
            <Fl x={X(0) - 4} y={170} dx={0} dy={-30} label="B_1" lx={X(0) - 26} />
            <Fl x={X(0) + 4} y={170} dx={0} dy={-b2 * 60} color={CAL.p} label="B_2" lx={X(0) + 30} />
            <Marca x={X(state.x)} y={170} sale={state.sentido === "saliente"} r={14} />
            <DraggablePoint x={X(state.x)} y={170} color="transparent" label={`Hilo 2: x = ${state.x}`} step={50}
              onMove={(x) => setState((s) => ({ ...s, x: Math.max(R2.min, Math.min(R2.max, Math.round((x - 190) / 50))), checked: false }))} />
            <T x={X(state.x)} y={246} size={17} bold color={EM.I}>2: 2I</T>
            <BotonSvg x={170} y={270} w={140} label={`Sentido del hilo 2: ${state.sentido}`} text={state.sentido}
              onPress={() => setState((s) => ({ ...s, sentido: s.sentido === "saliente" ? "entrante" : "saliente", checked: false }))} />
          </Lienzo>
        ),
      }}
    />
  );
}
