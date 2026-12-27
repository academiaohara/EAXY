"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, n } from "../uni-calc/dibujo";
import { Punto, Rotulo } from "../uni-calc/grafica";
import { ArrastreRejilla, Vector, type Cx } from "../uni-alg/plano";
import { Leccion, PlanoUnidad, Trayectoria, enRejilla } from "../uni-alg/hojas";
import { MYT } from "./dibujo";
import { A02_DOUBTS } from "./tema1-dudas";
import { LEVEL, R2, checkR2 } from "./tema1";

/** Mecánica y Termodinámica · Tema 1 · 2. Vector de posición, trayectoria, velocidad y aceleración. */

type State = { punta: Cx; checked: boolean };
const INITIAL: State = { punta: R2.punta, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { punta: enRejilla(s.punta, R2.min, R2.max) ? s.punta : R2.punta, checked: s.checked === true };
};

/** Arco para la teoría: r(t) = (1 + 1,3t; 1 + 2,2t − 0,45t²). */
const arco = (t: number): Cx => [1 + 1.3 * t, 1 + 2.2 * t - 0.45 * t * t];
const vArco = (t: number): Cx => [1.3, 2.2 - 0.9 * t];
const mas = (a: Cx, b: Cx, k = 1): Cx => [a[0] + b[0] * k, a[1] + b[1] * k];

function VelocidadFigure({ beat }: { beat: number }) {
  const p = arco(0.8);
  const p2 = arco(2.3);
  return (
    <PlanoUnidad label="El desplazamiento entre dos instantes es una cuerda de la trayectoria; la velocidad es tangente a ella" centro={[3.6, 2.4]} alto={5.8} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Trayectoria e={e} f={arco} desde={-0.2} hasta={3.9} color={CAL.muted} flecha={3.6} />
          <Vector e={e} b={p} color={MYT.r} />
          <Rotulo e={e} x={p[0] / 2} y={p[1] / 2} dx={-8} dy={-8} anchor="end" size={17} color={MYT.r}>r(t)</Rotulo>
          {beat === 1 && (
            <>
              <Vector e={e} b={p2} color={MYT.r} dashed />
              <Vector e={e} a={p} b={p2} color={CAL.p} width={2.8} />
              <Rotulo e={e} x={(p[0] + p2[0]) / 2} y={(p[1] + p2[1]) / 2} dx={12} dy={20} anchor="start" size={17} color={CAL.p}>Δr</Rotulo>
              <Rotulo e={e} x={p2[0] * 0.6} y={p2[1] * 0.6} dx={12} dy={18} anchor="start" size={17} color={MYT.r}>r(t + Δt)</Rotulo>
            </>
          )}
          {beat >= 2 && (
            <>
              <Vector e={e} a={p} b={mas(p, vArco(0.8))} color={MYT.v} width={3} />
              <Rotulo e={e} x={p[0] + 1.3} y={p[1] + vArco(0.8)[1]} dx={-8} dy={-6} anchor="end" size={18} bold color={MYT.v}>v</Rotulo>
            </>
          )}
          <Punto e={e} x={p[0]} y={p[1]} color={CAL.ink} />
        </>
      )}
    </PlanoUnidad>
  );
}

function AceleracionFigure({ beat }: { beat: number }) {
  const p = arco(0.8);
  const p2 = arco(2.6);
  return (
    <PlanoUnidad label="La velocidad cambia de dirección a lo largo de la trayectoria; la aceleración apunta hacia el lado cóncavo" centro={[3.8, 2.4]} alto={5.8} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Trayectoria e={e} f={arco} desde={-0.2} hasta={3.9} color={CAL.muted} />
          {[p, p2].map((punto, k) => (
            <g key={k}>
              <Vector e={e} a={punto} b={mas(punto, vArco(k ? 2.6 : 0.8))} color={MYT.v} width={2.8} />
              {beat >= 1 && (
                <>
                  <Vector e={e} a={punto} b={mas(punto, [0, -0.9])} color={MYT.a} width={3} />
                  <Rotulo e={e} x={punto[0]} y={punto[1] - 0.9} dx={8} dy={8} anchor="start" size={18} bold color={MYT.a}>a</Rotulo>
                </>
              )}
              <Punto e={e} x={punto[0]} y={punto[1]} color={CAL.ink} />
            </g>
          ))}
          <Rotulo e={e} x={p[0] + 1.3} y={p[1] + vArco(0.8)[1]} dx={-8} dy={-6} anchor="end" size={18} bold color={MYT.v}>v(t₁)</Rotulo>
          <Rotulo e={e} x={p2[0] + 1.3} y={p2[1] + vArco(2.6)[1]} dx={6} dy={-10} anchor="start" size={18} bold color={MYT.v}>v(t₂)</Rotulo>
        </>
      )}
    </PlanoUnidad>
  );
}

/** x = 2t, y = t²: la trayectoria es y = x²/4. */
function TrayectoriaFigure({ beat }: { beat: number }) {
  const f = (t: number): Cx => [2 * t, t * t];
  return (
    <PlanoUnidad label="Posiciones de x = 2t, y = t² en varios instantes, sobre la parábola y = x²/4" centro={[2.8, 2]} alto={5.4} ejes={["x", "y"]}>
      {(e) => (
        <>
          {beat >= 1 && (
            <>
              <Trayectoria e={e} f={f} desde={0} hasta={2.15} color={CAL.f} flecha={1.7} />
              <Rotulo e={e} x={1.6} y={3} size={19} bold color={CAL.f}>y = x²/4</Rotulo>
            </>
          )}
          {[0, 0.5, 1, 1.5, 2].map((t) => (
            <g key={t}>
              <Punto e={e} x={f(t)[0]} y={f(t)[1]} color={CAL.p} />
              {t > 0 && <Rotulo e={e} x={f(t)[0]} y={f(t)[1]} dx={t === 0.5 ? 2 : 10} dy={t === 0.5 ? -14 : 14} anchor={t === 0.5 ? "end" : "start"} size={15} color={CAL.p}>{`t = ${n(t)}`}</Rotulo>}
            </g>
          ))}
        </>
      )}
    </PlanoUnidad>
  );
}

function RetoFigure({ punta, solved, onChange }: { punta: Cx; solved: boolean; onChange: (p: Cx) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  return (
    <PlanoUnidad
      label="Reto: dibujar el vector velocidad en t = 1 s"
      centro={[3.7, 2.5]}
      alto={6.2}
      ejes={["x", "y"]}
      interactive
      overlay={() => <Lectura x={332} y={24} w={132} lines={[`v = (${n(punta[0] - R2.punto[0])}; ${n(punta[1] - R2.punto[1])}) m/s`]} tone={solved ? "ok" : "neutral"} />}
    >
      {(e) => (
        <>
          <Trayectoria e={e} f={R2.r} desde={0} hasta={4} color={CAL.muted} flecha={3} />
          <Vector e={e} a={R2.punto} b={punta} color={color} width={3} />
          <Punto e={e} x={R2.punto[0]} y={R2.punto[1]} color={CAL.ink} />
          <Rotulo e={e} x={R2.punto[0]} y={R2.punto[1]} dx={-10} dy={-4} anchor="end" size={16}>t = 1</Rotulo>
          <ArrastreRejilla e={e} z={punta} label={`Punta de la velocidad: (${punta[0]}; ${punta[1]})`} min={R2.min} max={R2.max} color={color} onChange={onChange} />
        </>
      )}
    </PlanoUnidad>
  );
}

export default function A02Vectores() {
  const [state, setState] = useNotebookState("myt1-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.punta) : null;
  return (
    <Leccion
      id="myt1-02"
      title="Posición, velocidad y aceleración"
      level={LEVEL}
      dudas={A02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Del desplazamiento a la velocidad",
          eyebrow: "la derivada del vector de posición",
          textos: [
            <>
              <p>El <strong>vector de posición</strong> va del origen a la partícula. Sus componentes son las ecuaciones del movimiento:</p>
              <Formula tex={String.raw`\vec r(t) = x(t)\,\vec{i} + y(t)\,\vec{j}`} />
            </>,
            <p key="b">Entre t y t + Δt la partícula se desplaza <M tex="\Delta\vec r" />, una cuerda de la trayectoria.</p>,
            <>
              <p>Al acercar Δt a 0, la cuerda pasa a ser tangente. Ese límite es la <strong>velocidad</strong>:</p>
              <Formula tex={String.raw`\vec v = \frac{d\vec r}{dt} = \frac{dx}{dt}\,\vec{i} + \frac{dy}{dt}\,\vec{j}`} />
              <Note tone="blue">La velocidad es siempre tangente a la trayectoria, en el sentido del movimiento.</Note>
            </>,
          ],
          figura: (beat) => <VelocidadFigure beat={beat} />,
        },
        {
          titulo: "El vector aceleración",
          eyebrow: "mide cualquier cambio de la velocidad",
          textos: [
            <p key="a">La velocidad puede cambiar de módulo, de dirección o de las dos cosas a la vez.</p>,
            <>
              <p>La <strong>aceleración</strong> es la derivada de la velocidad:</p>
              <Formula tex={String.raw`\vec a = \frac{d\vec v}{dt} = \frac{d^2x}{dt^2}\,\vec{i} + \frac{d^2y}{dt^2}\,\vec{j}`} />
              <Note tone="red">No tiene por qué ser tangente: si la trayectoria se curva, apunta hacia el lado cóncavo.</Note>
            </>,
          ],
          figura: (beat) => <AceleracionFigure beat={beat} />,
        },
        {
          titulo: "Ecuación de la trayectoria",
          eyebrow: "se elimina el tiempo",
          textos: [
            <>
              <p>Las ecuaciones del movimiento dicen dónde está la partícula en cada instante. Por ejemplo:</p>
              <Formula tex={String.raw`x = 2t \qquad y = t^2`} />
            </>,
            <>
              <p>Si se despeja t en una y se sustituye en la otra, queda la <strong>trayectoria</strong>:</p>
              <Formula tex={String.raw`t = \frac{x}{2} \;\Rightarrow\; y = \frac{x^2}{4}`} />
              <p>La trayectoria dice por dónde pasa, pero no cuándo ni a qué velocidad.</p>
            </>,
          ],
          figura: (beat) => <TrayectoriaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: de la posición a la aceleración",
        lead: <>Se dan <M tex="x(t)" /> e <M tex="y(t)" /> y se piden la velocidad y la aceleración en un instante <M tex="t_1" />.</>,
        caption: "Primero se deriva y después se sustituye el instante, nunca al revés.",
        steps: [
          { tex: String.raw`\vec v(t) = x'(t)\,\vec{i} + y'(t)\,\vec{j}`, reason: "Se deriva cada componente respecto del tiempo." },
          { tex: String.raw`\vec a(t) = x''(t)\,\vec{i} + y''(t)\,\vec{j}`, reason: "Se deriva otra vez." },
          { tex: String.raw`\vec v_1 = \vec v(t_1),\quad \vec a_1 = \vec a(t_1)`, reason: "Ahora se sustituye el instante." },
          { tex: String.raw`v_1 = \sqrt{x'(t_1)^2 + y'(t_1)^2}`, reason: "El módulo de la velocidad, si se pide la rapidez." },
        ],
      }}
      reto={{
        titulo: "Reto: dibuja la velocidad",
        lead: <>Una partícula se mueve con <M tex="x = 2t" />, <M tex="y = 4t - t^2" /> (en metros y segundos). Dibuja su velocidad en t = 1 s. Cada cuadro vale 1 m/s.</>,
        caption: "Arrastra la punta del vector.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure punta={state.punta} solved={result?.ok === true} onChange={(punta) => setState({ punta, checked: false })} />,
      }}
    />
  );
}
