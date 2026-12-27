"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, n } from "../uni-calc/dibujo";
import { Curva, Grafica, Punto, Rotulo, Segmento } from "../uni-calc/grafica";
import { Arco, ArrastreRejilla, Circulo, Vector, type Cx } from "../uni-alg/plano";
import { Leccion, PlanoUnidad, Trayectoria, enRejilla } from "../uni-alg/hojas";
import { MYT } from "./dibujo";
import { A06_DOUBTS } from "./tema1-dudas";
import { LEVEL, R6, checkR6 } from "./tema1";

/** Mecánica y Termodinámica · Tema 1 · 6. Movimiento circular y armónico simple. */

type State = { punta: Cx; checked: boolean };
const INITIAL: State = { punta: R6.punta, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { punta: enRejilla(s.punta, R6.min, R6.max) ? s.punta : R6.punta, checked: s.checked === true };
};

const polar = (r: number, a: number): Cx => [r * Math.cos(a), r * Math.sin(a)];

function AngularFigure({ beat }: { beat: number }) {
  const a = 0.85;
  const p = polar(2, a);
  return (
    <PlanoUnidad label="Arco recorrido, ángulo girado y velocidad en una circunferencia de radio R" centro={[0.5, 0.2]} alto={5} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Circulo e={e} r={2} color={CAL.muted} dashed={false} />
          <Trayectoria e={e} f={(t) => polar(2, t)} desde={0} hasta={a} color={CAL.p} width={4} />
          <Rotulo e={e} x={polar(2, a / 2)[0]} y={polar(2, a / 2)[1]} dx={12} dy={4} anchor="start" size={19} bold color={CAL.p}>s</Rotulo>
          <Segmento e={e} a={[0, 0]} b={p} color={CAL.axis} />
          <Rotulo e={e} x={p[0] / 2} y={p[1] / 2} dx={-10} dy={-6} anchor="end" size={18} bold color={CAL.axis}>R</Rotulo>
          <Arco e={e} desde={0} hasta={a} radio={34} />
          <Rotulo e={e} x={polar(0.95, a / 2)[0]} y={polar(0.95, a / 2)[1]} dy={5} size={18} bold color={CAL.p}>φ</Rotulo>
          {beat >= 1 && (
            <>
              <Vector e={e} a={p} b={[p[0] - Math.sin(a), p[1] + Math.cos(a)]} color={MYT.v} width={3} />
              <Rotulo e={e} x={p[0] - Math.sin(a)} y={p[1] + Math.cos(a)} dx={12} dy={4} anchor="start" size={18} bold color={MYT.v}>v = ωR</Rotulo>
            </>
          )}
          <Punto e={e} x={p[0]} y={p[1]} color={CAL.ink} />
        </>
      )}
    </PlanoUnidad>
  );
}

function AceleracionFigure({ beat }: { beat: number }) {
  const a = 0.85;
  const p = polar(2, a);
  const an: Cx = [p[0] - 1.2 * Math.cos(a), p[1] - 1.2 * Math.sin(a)];
  const at: Cx = [p[0] - 0.9 * Math.sin(a), p[1] + 0.9 * Math.cos(a)];
  return (
    <PlanoUnidad label="En la circunferencia, la componente normal va hacia el centro y la tangencial, según la tangente" centro={[0.3, 0.3]} alto={5} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Circulo e={e} r={2} color={CAL.muted} dashed={false} />
          <Vector e={e} a={p} b={an} color={CAL.ok} width={3} />
          <Rotulo e={e} x={an[0]} y={an[1]} dx={8} dy={16} anchor="start" size={18} bold color={CAL.ok}>a_n</Rotulo>
          {beat >= 1 && (
            <>
              <Vector e={e} a={p} b={at} color={CAL.f} width={3} />
              <Rotulo e={e} x={at[0]} y={at[1]} dx={8} dy={-6} anchor="start" size={18} bold color={CAL.f}>a_t</Rotulo>
              <Vector e={e} a={p} b={[an[0] + at[0] - p[0], an[1] + at[1] - p[1]]} color={MYT.a} width={3.2} />
              <Rotulo e={e} x={an[0] + at[0] - p[0]} y={an[1] + at[1] - p[1]} dx={-10} dy={2} anchor="end" size={19} bold color={MYT.a}>a</Rotulo>
            </>
          )}
          <Punto e={e} x={p[0]} y={p[1]} color={CAL.ink} />
        </>
      )}
    </PlanoUnidad>
  );
}

function ArmonicoFigure({ beat }: { beat: number }) {
  const a = 0.95;
  const p = polar(2, a);
  return beat === 0 ? (
    <PlanoUnidad label="La sombra de un movimiento circular uniforme sobre el eje x es un movimiento armónico simple" centro={[0, 0]} alto={5} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Circulo e={e} r={2} color={CAL.muted} dashed={false} />
          <Segmento e={e} a={[0, 0]} b={p} color={CAL.axis} />
          <Arco e={e} desde={0} hasta={a} radio={30} />
          <Rotulo e={e} x={0.6} y={0.32} dy={2} anchor="start" size={17} color={CAL.p}>ωt</Rotulo>
          <Segmento e={e} a={p} b={[p[0], 0]} color={CAL.p} dashed />
          <Segmento e={e} a={[-2, 0]} b={[2, 0]} color={CAL.p} width={3.4} />
          <Punto e={e} x={p[0]} y={p[1]} color={CAL.ink} />
          <Punto e={e} x={p[0]} y={0} color={CAL.p} r={6} />
        </>
      )}
    </PlanoUnidad>
  ) : (
    <Grafica label="x = A cos ωt: oscila entre A y −A con periodo T" vista={{ xMin: -0.5, xMax: 7.6, yMin: -1.5, yMax: 1.5 }} xLabel="t" yLabel="x" xMarcas={[{ v: 2 * Math.PI, label: "T" }]} yMarcas={[{ v: 1, label: "A" }, { v: -1, label: "−A" }]}>
      {(e) => <Curva e={e} f={Math.cos} color={CAL.p} from={0} />}
    </Grafica>
  );
}

function RetoFigure({ punta, solved, onChange }: { punta: Cx; solved: boolean; onChange: (p: Cx) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  return (
    <PlanoUnidad
      label="Reto: dibujar el vector aceleración en un movimiento circular que se acelera"
      centro={[0.8, 0]}
      alto={5.2}
      ejes={["x", "y"]}
      interactive
      overlay={() => <Lectura x={328} y={236} w={136} lines={[`a = (${n(punta[0] - 2)}; ${n(punta[1])}) m/s²`]} tone={solved ? "ok" : "neutral"} />}
    >
      {(e) => (
        <>
          <Circulo e={e} r={2} color={CAL.muted} dashed={false} />
          <Arco e={e} desde={2.2} hasta={3.9} radio={70} color={MYT.v} flecha />
          <Rotulo e={e} x={-0.72} y={0.18} size={18} bold color={MYT.v}>ω</Rotulo>
          <Punto e={e} x={0} y={0} color={CAL.muted} />
          <Vector e={e} a={R6.punto} b={punta} color={color} width={3.2} />
          <Punto e={e} x={2} y={0} color={CAL.ink} />
          <ArrastreRejilla e={e} z={punta} label={`Punta de la aceleración: (${punta[0]}; ${punta[1]})`} min={R6.min} max={R6.max} color={color} onChange={onChange} />
        </>
      )}
    </PlanoUnidad>
  );
}

export default function A06Circular() {
  const [state, setState] = useNotebookState("myt1-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.punta) : null;
  return (
    <Leccion
      id="myt1-06"
      title="Movimiento circular y armónico"
      level={LEVEL}
      dudas={A06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Variables angulares",
          eyebrow: "ángulo, velocidad y aceleración",
          textos: [
            <>
              <p>En una circunferencia basta el ángulo girado, en <strong>radianes</strong>, para situar la partícula:</p>
              <Formula tex={String.raw`s = R\,\varphi`} />
              <Formula tex={String.raw`\omega = \frac{d\varphi}{dt}`} />
              <Formula tex={String.raw`\alpha = \frac{d\omega}{dt}`} />
            </>,
            <>
              <p>Derivando s se pasa de lo angular a lo lineal:</p>
              <Formula tex={String.raw`v = \omega R`} />
              <p>Con α constante, como en el MRUA:</p>
              <Formula tex={String.raw`\omega = \omega_0 + \alpha t \qquad \varphi = \varphi_0 + \omega_0 t + \tfrac12 \alpha t^2`} />
            </>,
          ],
          figura: (beat) => <AngularFigure beat={beat} />,
        },
        {
          titulo: "Aceleración en la circunferencia",
          eyebrow: "el radio de curvatura es R",
          textos: [
            <>
              <p>La componente normal existe siempre que haya giro, aunque la rapidez sea constante:</p>
              <Formula tex={String.raw`a_n = \frac{v^2}{R} = \omega^2 R`} />
            </>,
            <>
              <p>La tangencial solo aparece si cambia la rapidez:</p>
              <Formula tex={String.raw`a_t = \frac{dv}{dt} = \alpha R`} />
              <Note tone="blue">Si la componente normal es constante, v también lo es (R no cambia), y entonces la tangencial es nula.</Note>
            </>,
          ],
          figura: (beat) => <AceleracionFigure beat={beat} />,
        },
        {
          titulo: "Movimiento armónico simple",
          eyebrow: "la proyección de un giro uniforme",
          textos: [
            <>
              <p>Si un punto gira con ω constante, su proyección sobre un diámetro va y viene. Es un <strong>movimiento armónico simple</strong>:</p>
              <Formula tex={String.raw`x = A\cos(\omega t + \varphi_0)`} />
            </>,
            <>
              <p>Al derivar dos veces, la aceleración sale proporcional a la posición y de signo contrario:</p>
              <Formula tex={String.raw`a = -\omega^2 x`} />
              <Formula tex={String.raw`T = \frac{2\pi}{\omega}`} />
              <Note tone="blue">Al revés también vale: si en un problema aparece a = −(constante)·x, es armónico y la constante es ω².</Note>
            </>,
          ],
          figura: (beat) => <ArmonicoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: de s(t) a la aceleración",
        lead: <>Se da la ecuación horaria <M tex="s(t)" /> sobre una circunferencia de radio R y se pide la aceleración, o al revés, se pide R.</>,
        caption: "Es otra vez la cuenta de las componentes intrínsecas, con ρ = R.",
        steps: [
          { tex: String.raw`v = \frac{ds}{dt}`, reason: "El módulo de la velocidad es la derivada del arco." },
          { tex: String.raw`a_t = \frac{dv}{dt}`, reason: "Se deriva otra vez." },
          { tex: String.raw`a_n = \frac{v^2}{R}`, reason: "Con la velocidad en ese instante." },
          { tex: String.raw`a = \sqrt{a_t^2 + a_n^2}`, reason: "Módulo total. Si se conoce a y se pide R, se despeja antes la componente normal." },
        ],
      }}
      reto={{
        titulo: "Reto: la aceleración de un giro",
        lead: <>La partícula gira en sentido antihorario en una circunferencia de 2 m de radio. Ahora mismo <M tex="\omega = 1" /> rad/s y crece a razón de <M tex="\alpha = 0{,}5" /> rad/s². Dibuja su aceleración.</>,
        caption: "Arrastra la punta del vector. Cada cuadro vale 1 m/s².",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure punta={state.punta} solved={result?.ok === true} onChange={(punta) => setState({ punta, checked: false })} />,
      }}
    />
  );
}
