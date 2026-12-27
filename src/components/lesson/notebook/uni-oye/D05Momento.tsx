"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { BotonSvg, CAL, q } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Conductor, EM, EspiraCircular, Momento3D, Vec } from "./espira";
import { D05_DOUBTS } from "./tema4-dudas";
import { LEVEL, R5, checkR5 } from "./tema4";
import { Perp } from "./tema4-piezas";

/** Ondas y Electromagnetismo · Tema 4 · 5. Momento sobre una espira. */

type State = { a: number; checked: boolean };
const INITIAL: State = { a: R5.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: enRango(s.a, R5.min, R5.max, R5.paso) ? s.a! : R5.inicial, checked: s.checked === true };
};

function DipoloFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Momento magnético de una espira vista de frente: sale del papel si la corriente es antihoraria">
      <EspiraCircular cx={240} cy={160} r={100} corriente={beat ? "horaria" : "antihoraria"} relleno={CAL.gTint} />
      <Perp x={240} y={160} sentido={beat ? "entrante" : "saliente"} color={EM.I} label="m" />
      <T x={240} y={300} size={19}>{beat ? "corriente horaria: m entra" : "corriente antihoraria: m sale"}</T>
      <T x={240} y={215} size={19} bold>área S</T>
    </Lienzo>
  );
}

function ParFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Espira en un campo: dos fuerzas opuestas forman un par que la hace girar">
      <Momento3D ang={45} momento={beat >= 1} />
    </Lienzo>
  );
}

function EquilibrioFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="La espira gira hasta que m queda paralelo a B">
      <Momento3D ang={beat ? 0 : 45} />
      <T x={240} y={306} size={18}>{beat ? "m paralelo a B: sin par; equilibrio estable" : "gira para llevar m hacia B"}</T>
    </Lienzo>
  );
}

/** La espira vista desde arriba: es un segmento; la corriente entra por un extremo y sale por el otro. */
function RetoFigure({ a, solved, onChange }: { a: number; solved: boolean; onChange: (a: number) => void }) {
  const cx = 260;
  const cy = 140;
  const rad = (a * Math.PI) / 180;
  const [c, s] = [Math.cos(rad), Math.sin(rad)];
  const mas: [number, number] = [q(cx - 80 * s), q(cy + 80 * c)];
  const menos: [number, number] = [q(cx + 80 * s), q(cy - 80 * c)];
  return (
    <Lienzo label="Reto: orienta la espira, vista desde arriba" interactive>
      {[60, 140, 220].map((y) => (
        <Vec key={y} x1={20} y1={y} x2={105} y2={y} color={EM.B} label="B" />
      ))}
      <Conductor d={`M${mas} L${menos}`} w={8} />
      <Vec x1={mas[0]} y1={mas[1]} x2={mas[0]} y2={mas[1] + 45} label="F" lx={mas[0] + 18} ly={mas[1] + 40} />
      <Vec x1={menos[0]} y1={menos[1]} x2={menos[0]} y2={menos[1] - 45} label="F" lx={menos[0] + 18} ly={menos[1] - 30} />
      <Perp x={mas[0]} y={mas[1]} sentido="entrante" color={EM.I} />
      <Perp x={menos[0]} y={menos[1]} sentido="saliente" color={EM.I} />
      <Vec x1={cx} y1={cy} x2={q(cx + 110 * c)} y2={q(cy + 110 * s)} color={solved ? CAL.ok : EM.I} label="m" lx={q(cx + 128 * c)} ly={q(cy + 128 * s + 6)} />
      <circle cx={cx} cy={cy} r={5} fill={CAL.ink} />
      <T x={425} y={30} size={16} color={CAL.muted}>vista desde</T>
      <T x={425} y={50} size={16} color={CAL.muted}>arriba</T>
      <T x={110} y={302} size={20} bold color={solved ? CAL.ok : CAL.ink}>θ = {a}°</T>
      <BotonSvg x={210} y={283} w={112} h={30} label="Girar menos: acerca m a B" text="θ − 30°" onPress={() => onChange(a - R5.paso)} disabled={a <= R5.min} />
      <BotonSvg x={336} y={283} w={112} h={30} label="Girar más: aleja m de B" text="θ + 30°" onPress={() => onChange(a + R5.paso)} disabled={a >= R5.max} />
    </Lienzo>
  );
}

export default function D05Momento() {
  const [state, setState] = useNotebookState("oye4-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.a) : null;
  return (
    <Leccion
      id="oye4-05"
      title="Momento sobre una espira"
      level={LEVEL}
      dudas={D05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El momento magnético",
          eyebrow: "espira con corriente",
          textos: [
            <Fragment key={0}>
              <p>Una espira se resume en un vector m, perpendicular a su plano. Con N vueltas:</p>
              <Formula tex={String.raw`m = N\,I\,S`} />
            </Fragment>,
            <p key={1}>El sentido lo da la mano derecha: dedos según la corriente, pulgar según m.</p>,
          ],
          figura: (beat) => <DipoloFigure beat={beat} />,
        },
        {
          titulo: "Un par de fuerzas",
          eyebrow: "campo uniforme",
          textos: [
            <p key={0}>En campo uniforme la fuerza total es cero, pero las de dos lados opuestos no están alineadas.</p>,
            <Fragment key={1}>
              <p>Ese par tiene momento:</p>
              <Formula tex={String.raw`\vec{M} = \vec{m}\times\vec{B}`} />
              <Formula tex={String.raw`M = N\,I\,S\,B\,\sin\theta`} />
              <Note>θ es el ángulo entre m y B, no entre el plano y B.</Note>
            </Fragment>,
          ],
          figura: (beat) => <ParFigure beat={beat} />,
        },
        {
          titulo: "Hacia dónde gira",
          eyebrow: "posición final",
          textos: [
            <p key={0}>La espira gira alrededor del eje de M, llevando m hacia B.</p>,
            <p key={1}>Acaba con m paralelo a B (plano perpendicular al campo). En contra, también es nulo, pero inestable.</p>,
          ],
          figura: (beat) => <EquilibrioFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: el momento",
        lead: "Se conocen la forma de la espira, I, las vueltas y B. Se pide el vector momento.",
        caption: "Contesta con vector: módulo y dirección.",
        steps: [
          { tex: String.raw`\vec{m} = N\,I\,S\,\vec{n}`, reason: "n según la mano derecha; S es el área encerrada." },
          { tex: String.raw`\vec{B} = B_x\vec i + B_y\vec j + B_z\vec k`, reason: "Proyecta B con el seno y el coseno del ángulo dado." },
          { tex: String.raw`\vec{M} = \vec{m}\times\vec{B}`, reason: "La componente de B paralela a m no aporta." },
          { tex: String.raw`M_{\text{máx}} = N\,I\,S\,B`, reason: "Cuando m es perpendicular a B." },
        ],
      }}
      reto={{
        titulo: "Reto: medio momento",
        lead: <>Orienta la espira para que el momento sea la <strong>mitad del máximo</strong> y m apunte en parte <strong>contra</strong> B.</>,
        caption: "Gira la espira con los botones.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure a={state.a} solved={result?.ok === true} onChange={(a) => setState({ a, checked: false })} />,
      }}
    />
  );
}
