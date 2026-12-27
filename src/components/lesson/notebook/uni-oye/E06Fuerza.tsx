"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL, q } from "../uni-calc/dibujo";
import { pulsable } from "../uni-inf/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { polar } from "./capas";
import { EM, EspiraRect, Hilo } from "./espira";
import { DIRECCIONES, LEVEL, R6, checkR6 } from "./tema5";
import { E06_DOUBTS } from "./tema5-dudas";
import { Fl, Guia, Marca } from "./tema5-piezas";

type State = { k: number; checked: boolean };
const INITIAL: State = { k: R6.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { k: enRango(s.k, 0, 7, 1) ? s.k : R6.inicial, checked: s.checked === true };
};

function ParFigure({ beat }: { beat: number }) {
  const sale2 = beat < 2;
  const sentido = sale2 ? 1 : -1;
  return (
    <Lienzo label="Fuerza entre dos hilos paralelos">
      <Marca x={120} y={170} sale r={16} />
      <Marca x={360} y={170} sale={sale2} r={16} />
      <T x={120} y={214} size={18} bold color={EM.I}>1</T>
      <T x={360} y={214} size={18} bold color={EM.I}>2</T>
      <Guia a={[120, 250]} b={[360, 250]} texto="d" dy={24} />
      <Fl x={360} y={150} dx={0} dy={-90} label="B_1" />
      {beat >= 1 && <Fl x={360 - 18 * sentido} y={170} dx={-90 * sentido} dy={0} color={EM.F} label="F" lx={sale2 ? 236 : 452} ly={158} />}
      {beat >= 1 && <Fl x={120 + 18 * sentido} y={170} dx={90 * sentido} dy={0} color={EM.F} label="F" lx={sale2 ? 236 : 30} ly={sale2 ? 196 : 158} />}
      <T x={240} y={306} size={18} bold>{beat === 0 ? "B del hilo 1 donde está el 2" : sale2 ? "mismo sentido: se atraen" : "sentidos contrarios: se repelen"}</T>
    </Lienzo>
  );
}

function TresFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Fuerza de dos hilos sobre un tercero">
      <Marca x={240} y={250} sale r={15} />
      <Marca x={90} y={250} sale r={15} />
      <Marca x={390} y={250} sale r={15} />
      <T x={90} y={296} size={17} bold>1</T>
      <T x={240} y={296} size={17} bold>2</T>
      <T x={390} y={296} size={17} bold>3</T>
      {beat >= 0 && <Fl x={226} y={240} dx={-80} dy={0} color={EM.F} label="de 1" lx={166} ly={220} width={3} />}
      {beat >= 1 && <Fl x={254} y={240} dx={80} dy={0} color={EM.F} label="de 3" lx={318} ly={220} width={3} />}
      {beat >= 1 && <T x={240} y={100} size={20} bold>iguales y opuestas: F = 0</T>}
    </Lienzo>
  );
}

function EspiraFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Espira rectangular junto a un hilo">
      <Hilo x1={80} y1={290} x2={80} y2={30} label="I" lx={56} ly={52} />
      <EspiraRect x={160} y={90} w={170} h={140} corriente="horaria" />
      <T x={352} y={258} size={18} bold color={EM.I}>I&apos;</T>
      {beat >= 1 && <Fl x={160} y={125} dx={-62} dy={0} color={EM.F} label="F_1" lx={130} ly={108} />}
      {beat >= 1 && <Fl x={330} y={125} dx={30} dy={0} color={EM.F} label="F_2" />}
      {beat >= 2 && <Fl x={290} y={90} dx={0} dy={-34} color={CAL.muted} width={3} />}
      {beat >= 2 && <Fl x={290} y={230} dx={0} dy={34} color={CAL.muted} width={3} />}
      {beat >= 1 && <T x={412} y={180} size={17} bold>F_1 &gt; F_2</T>}
      {beat >= 2 && <T x={412} y={214} size={17} color={CAL.muted}>arriba y abajo</T>}
      {beat >= 2 && <T x={412} y={236} size={17} color={CAL.muted}>se anulan</T>}
      <Guia a={[80, 270]} b={[160, 270]} texto="d" />
      <Guia a={[160, 270]} b={[330, 270]} texto="w" />
    </Lienzo>
  );
}

export default function E06Fuerza() {
  const [state, setState] = useNotebookState("oye5-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.k) : null;
  const c: [number, number] = [220, 150];
  const [fx, fy] = polar(c[0], c[1], 76, state.k * 45);
  return (
    <Leccion id="oye5-06" title="Fuerza entre corrientes" level={LEVEL} dudas={E06_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dos hilos", eyebrow: "atraer o repeler",
          textos: [
            <p key="a">El hilo 1 crea campo donde está el hilo 2.</p>,
            <Fragment key="b">
              <p>Ese campo empuja la corriente del 2, con F = I ℓ × B. Por unidad de longitud:</p>
              <Formula tex={String.raw`\dfrac{F}{\ell} = \dfrac{\mu_0 I_1 I_2}{2\pi d}`} />
            </Fragment>,
            <p key="c">Al invertir una corriente, las fuerzas se invierten.</p>,
          ],
          figura: (beat) => <ParFigure beat={beat} />,
        },
        {
          titulo: "Varios hilos", eyebrow: "suma de fuerzas",
          textos: [
            <p key="a">Cada vecino ejerce su fuerza sobre el hilo estudiado, en la línea que los une.</p>,
            <p key="b">Se suman como vectores. Con corrientes iguales y simétricas, aquí se anulan.</p>,
          ],
          figura: (beat) => <TresFigure beat={beat} />,
        },
        {
          titulo: "Espira junto a un hilo", eyebrow: "campo no uniforme",
          textos: [
            <p key="a">El campo del hilo es más intenso cerca de él.</p>,
            <p key="b">El hilo atrae al lado cercano con más fuerza de la que repele al lejano.</p>,
            <Fragment key="c">
              <p>La fuerza total, para lados de longitud h:</p>
              <Formula tex={String.raw`F = \dfrac{\mu_0 I I' h}{2\pi}\left(\dfrac{1}{d} - \dfrac{1}{d+w}\right)`} />
              <Note tone="red">En un campo no uniforme, la fuerza total sobre una espira no tiene por qué ser cero.</Note>
            </Fragment>,
          ],
          figura: (beat) => <EspiraFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: fuerzas",
        lead: "Se conocen las corrientes y las posiciones. Se pide la fuerza sobre un hilo o una espira.",
        caption: "Primero atrae o repele; después, el módulo.",
        steps: [
          { tex: String.raw`\dfrac{F_i}{\ell} = \dfrac{\mu_0 I I_i}{2\pi d_i}`, reason: "Una fuerza por cada hilo vecino." },
          { tex: String.raw`\dfrac{\vec F}{\ell} = \sum \dfrac{F_i}{\ell}\,\hat e_i`, reason: "El unitario apunta hacia el vecino si atrae y al revés si repele." },
          { tex: String.raw`\dfrac{\vec F}{\ell} = I\,\hat k \times \vec B`, reason: "Comprobación con el campo total en el hilo." },
        ],
      }}
      reto={{
        titulo: "Reto: ¿hacia dónde va el 2?",
        lead: <>Las tres corrientes valen lo mismo y equidistan del 2. Pulsa la <strong>dirección de la fuerza total sobre el hilo 2</strong>.</>,
        caption: "Pulsa uno de los ocho puntos.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: dirección de la fuerza sobre el hilo 2" interactive>
            <Marca x={70} y={c[1]} sale r={15} />
            <Marca x={c[0]} y={276} sale={false} r={15} />
            <Marca x={c[0]} y={c[1]} sale r={15} />
            <T x={70} y={190} size={17} bold>1: sale</T>
            <T x={294} y={282} size={17} bold>3: entra</T>
            <T x={186} y={188} size={17} bold>2: sale</T>
            <Fl x={q(c[0] + (fx - c[0]) * 0.24)} y={q(c[1] + (fy - c[1]) * 0.24)} dx={q((fx - c[0]) * 0.66)} dy={q((fy - c[1]) * 0.66)} color={result?.ok ? CAL.ok : CAL.p} />
            {DIRECCIONES.map((d, k) => {
              const [x, y] = polar(c[0], c[1], 90, k * 45);
              return (
                <g key={d} {...pulsable(`Dirección: ${d}`, () => setState({ k, checked: false }))}>
                  <circle cx={x} cy={y} r={11} fill={k === state.k ? CAL.p : "#fff"} stroke={CAL.p} strokeWidth={2.2} />
                </g>
              );
            })}
          </Lienzo>
        ),
      }}
    />
  );
}
