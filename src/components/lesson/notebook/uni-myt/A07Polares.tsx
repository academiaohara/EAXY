"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, n } from "../uni-calc/dibujo";
import { Punto, Rotulo, Segmento } from "../uni-calc/grafica";
import { Arco, ArrastreRejilla, Vector, type Cx } from "../uni-alg/plano";
import { Leccion, PlanoUnidad, Trayectoria, enRejilla } from "../uni-alg/hojas";
import { A07_DOUBTS } from "./tema1-dudas";
import { LEVEL, R7, checkR7 } from "./tema1";

/** Mecánica y Termodinámica · Tema 1 · 7. Velocidad y aceleración en coordenadas polares. */

type State = { punta: Cx; checked: boolean };
const INITIAL: State = { punta: R7.punta, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { punta: enRejilla(s.punta, R7.min, R7.max) ? s.punta : R7.punta, checked: s.checked === true };
};

const polar = (r: number, a: number): Cx => [r * Math.cos(a), r * Math.sin(a)];
/** Punto a `kr` según u_ρ y `kt` según u_θ desde (r, a). */
const desde = (r: number, a: number, kr: number, kt: number): Cx => [
  (r + kr) * Math.cos(a) - kt * Math.sin(a),
  (r + kr) * Math.sin(a) + kt * Math.cos(a),
];

function CoordenadasFigure({ beat }: { beat: number }) {
  const a = 0.6;
  const p = polar(3, a);
  return (
    <PlanoUnidad label="Coordenadas polares: distancia al origen, ángulo y los vectores unitarios radial y angular" centro={[2, 1.5]} alto={4.6} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Segmento e={e} a={[0, 0]} b={p} color={CAL.axis} width={2.4} />
          <Rotulo e={e} x={p[0] / 2} y={p[1] / 2} dx={-6} dy={-10} anchor="end" size={20} bold color={CAL.axis}>ρ</Rotulo>
          <Arco e={e} desde={0} hasta={a} radio={48} />
          <Rotulo e={e} x={polar(1.05, a / 2)[0]} y={polar(1.05, a / 2)[1]} dy={5} size={19} bold color={CAL.p}>θ</Rotulo>
          {beat >= 1 && (
            <>
              <Vector e={e} a={p} b={desde(3, a, 1, 0)} color={CAL.f} width={3} />
              <Rotulo e={e} x={desde(3, a, 1, 0)[0]} y={desde(3, a, 1, 0)[1]} dx={8} dy={4} anchor="start" size={19} bold color={CAL.f}>u_ρ</Rotulo>
              <Vector e={e} a={p} b={desde(3, a, 0, 1)} color={CAL.ok} width={3} />
              <Rotulo e={e} x={desde(3, a, 0, 1)[0]} y={desde(3, a, 0, 1)[1]} dx={-8} dy={-4} anchor="end" size={19} bold color={CAL.ok}>u_θ</Rotulo>
            </>
          )}
          <Punto e={e} x={p[0]} y={p[1]} color={CAL.ink} />
        </>
      )}
    </PlanoUnidad>
  );
}

const espiral = (t: number): Cx => polar(1 + 0.8 * t, 0.25 + 0.55 * t);

function VelocidadFigure({ beat }: { beat: number }) {
  const t = 1.6;
  const r = 1 + 0.8 * t;
  const a = 0.25 + 0.55 * t;
  const p = polar(r, a);
  return (
    <PlanoUnidad label="La velocidad tiene una parte radial, al alejarse, y otra angular, al girar" centro={[1.2, 1.9]} alto={5} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Trayectoria e={e} f={espiral} desde={0} hasta={3} color={CAL.muted} />
          <Segmento e={e} a={[0, 0]} b={p} color={CAL.axis} width={1.6} dashed />
          <Vector e={e} a={p} b={desde(r, a, 0.8, 0)} color={CAL.f} width={3} />
          <Rotulo e={e} x={desde(r, a, 0.8, 0)[0]} y={desde(r, a, 0.8, 0)[1]} dx={8} dy={6} anchor="start" size={18} bold color={CAL.f}>v_ρ = ρ′</Rotulo>
          {beat >= 1 && (
            <>
              <Vector e={e} a={p} b={desde(r, a, 0, r * 0.55)} color={CAL.ok} width={3} />
              <Rotulo e={e} x={desde(r, a, 0, r * 0.55)[0]} y={desde(r, a, 0, r * 0.55)[1]} dx={-8} dy={6} anchor="end" size={18} bold color={CAL.ok}>v_θ = ρθ′</Rotulo>
              <Vector e={e} a={p} b={desde(r, a, 0.8, r * 0.55)} color={CAL.p} width={3.2} />
              <Rotulo e={e} x={desde(r, a, 0.8, r * 0.55)[0]} y={desde(r, a, 0.8, r * 0.55)[1]} dx={6} dy={-6} anchor="start" size={19} bold color={CAL.p}>v</Rotulo>
            </>
          )}
          <Punto e={e} x={p[0]} y={p[1]} color={CAL.ink} />
        </>
      )}
    </PlanoUnidad>
  );
}

function GiroFigure({ beat }: { beat: number }) {
  const a = 0.35;
  const b = 1.15;
  return (
    <PlanoUnidad label="Los vectores unitarios giran con la partícula: el radial cambia en la dirección del angular" centro={[1.4, 1.5]} alto={4.8} ejes={["x", "y"]}>
      {(e) => (
        <>
          {[a, b].map((ang, k) => (
            <g key={ang}>
              <Segmento e={e} a={[0, 0]} b={polar(2, ang)} color={CAL.axis} width={1.4} dashed />
              <Vector e={e} a={polar(2, ang)} b={polar(3, ang)} color={CAL.f} width={3} />
              <Rotulo e={e} x={polar(3, ang)[0]} y={polar(3, ang)[1]} dx={10} dy={2} anchor="start" size={18} bold color={CAL.f}>{k ? "u_ρ (después)" : "u_ρ"}</Rotulo>
              <Punto e={e} x={polar(2, ang)[0]} y={polar(2, ang)[1]} color={CAL.ink} />
            </g>
          ))}
          <Trayectoria e={e} f={(t) => polar(2, t)} desde={a} hasta={b} color={CAL.muted} />
          {beat >= 1 && (
            <>
              <Vector e={e} b={polar(1, a)} color={CAL.f} width={2.4} />
              <Vector e={e} b={polar(1, b)} color={CAL.f} width={2.4} />
              <Vector e={e} a={polar(1, a)} b={polar(1, b)} color={CAL.ok} width={3} />
            </>
          )}
        </>
      )}
    </PlanoUnidad>
  );
}

function RetoFigure({ punta, solved, onChange }: { punta: Cx; solved: boolean; onChange: (p: Cx) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  return (
    <PlanoUnidad
      label="Reto: dibujar la velocidad a partir de sus componentes polares"
      centro={[0.2, 1.9]}
      alto={5}
      ejes={["x", "y"]}
      interactive
      overlay={() => <Lectura x={332} y={24} w={132} lines={[`v = (${n(punta[0])}; ${n(punta[1] - 2)}) m/s`]} tone={solved ? "ok" : "neutral"} />}
    >
      {(e) => (
        <>
          <Segmento e={e} a={[0, 0]} b={R7.punto} color={CAL.axis} width={2.2} />
          <Rotulo e={e} x={0} y={1} dx={10} dy={5} anchor="start" size={18} bold color={CAL.axis}>ρ = 2</Rotulo>
          <Arco e={e} desde={0} hasta={Math.PI / 2} radio={24} flecha />
          <Rotulo e={e} x={0.42} y={0.42} dx={8} dy={2} anchor="start" size={17} bold color={CAL.p}>θ</Rotulo>
          <Vector e={e} a={R7.punto} b={punta} color={color} width={3.2} />
          <Punto e={e} x={0} y={2} color={CAL.ink} />
          <ArrastreRejilla e={e} z={punta} label={`Punta de la velocidad: (${punta[0]}; ${punta[1]})`} min={R7.min} max={R7.max} color={color} onChange={onChange} />
        </>
      )}
    </PlanoUnidad>
  );
}

export default function A07Polares() {
  const [state, setState] = useNotebookState("myt1-07", INITIAL, validate);
  const result = state.checked ? checkR7(state.punta) : null;
  return (
    <Leccion
      id="myt1-07"
      title="Coordenadas polares"
      level={LEVEL}
      dudas={A07_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Distancia y ángulo",
          eyebrow: "otra forma de situar un punto del plano",
          textos: [
            <>
              <p>Un punto se sitúa con su distancia al origen, <M tex="\rho" />, y el ángulo con el eje x, <M tex="\theta" />:</p>
              <Formula tex={String.raw`x = \rho\cos\theta \qquad y = \rho\operatorname{sen}\theta`} />
              <Formula tex={String.raw`\rho = \sqrt{x^2 + y^2} \qquad \operatorname{tg}\theta = \frac{y}{x}`} />
            </>,
            <>
              <p>Cada punto tiene dos vectores unitarios: <M tex="\vec u_\rho" />, que se aleja del origen, y <M tex="\vec u_\theta" />, perpendicular, hacia donde crece el ángulo.</p>
              <Formula tex={String.raw`\vec r = \rho\,\vec u_\rho`} />
              <Note tone="red">Aquí ρ es la distancia al origen, no el radio de curvatura.</Note>
            </>,
          ],
          figura: (beat) => <CoordenadasFigure beat={beat} />,
        },
        {
          titulo: "Los vectores unitarios giran",
          eyebrow: "por eso también se derivan",
          textos: [
            <p key="a">A diferencia de <M tex="\vec{i}" /> y <M tex="\vec{j}" />, estos vectores cambian de dirección cuando la partícula gira.</p>,
            <>
              <p>Llevados al mismo origen, se ve que <M tex="\vec u_\rho" /> cambia en la dirección de <M tex="\vec u_\theta" />. Sus derivadas son:</p>
              <Formula tex={String.raw`\frac{d\vec u_\rho}{dt} = \theta'\,\vec u_\theta`} />
              <Formula tex={String.raw`\frac{d\vec u_\theta}{dt} = -\theta'\,\vec u_\rho`} />
            </>,
          ],
          figura: (beat) => <GiroFigure beat={beat} />,
        },
        {
          titulo: "Velocidad y aceleración en polares",
          eyebrow: "alejarse y girar",
          textos: [
            <p key="a">Al derivar <M tex="\rho\,\vec u_\rho" /> salen dos términos. El primero, <M tex="\rho'" />, mide lo deprisa que la partícula <strong>se aleja</strong>.</p>,
            <>
              <p>El segundo mide lo deprisa que <strong>gira</strong>, y crece con la distancia:</p>
              <Formula tex={String.raw`\vec v = \rho'\,\vec u_\rho + \rho\,\theta'\,\vec u_\theta`} />
            </>,
            <>
              <p>Derivando otra vez:</p>
              <Formula tex={String.raw`\begin{aligned} a_\rho &= \rho'' - \rho\,\theta'^2 \\ a_\theta &= 2\rho'\theta' + \rho\,\theta'' \end{aligned}`} />
              <Note tone="blue">Con ρ constante queda el movimiento circular: −ρθ′² es la componente normal y ρθ″, la tangencial.</Note>
            </>,
          ],
          figura: (beat) => <VelocidadFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un movimiento en polares",
        lead: <>Se dan <M tex="\rho(t)" /> y <M tex="\theta(t)" />, y se piden la velocidad, la aceleración o sus componentes intrínsecas.</>,
        caption: "La base polar es ortonormal: módulos y productos escalares se calculan como en x e y.",
        steps: [
          { tex: String.raw`\rho',\ \rho'',\ \theta',\ \theta''`, reason: "Primero, las cuatro derivadas." },
          { tex: String.raw`v_\rho = \rho',\quad v_\theta = \rho\,\theta'`, reason: "Componentes de la velocidad." },
          { tex: String.raw`a_\rho = \rho'' - \rho\,\theta'^2,\quad a_\theta = 2\rho'\theta' + \rho\,\theta''`, reason: "Componentes de la aceleración." },
          { tex: String.raw`a_t = \frac{v_\rho a_\rho + v_\theta a_\theta}{v}`, reason: "Si se pide la tangencial, se proyecta la aceleración sobre la velocidad." },
          { tex: String.raw`a_n = \frac{|v_\rho a_\theta - v_\theta a_\rho|}{v}`, reason: "Y la normal sale del producto vectorial, sin pasar por Pitágoras." },
        ],
      }}
      reto={{
        titulo: "Reto: la velocidad en polares",
        lead: <>La partícula está en el eje y, a 2 m del origen. Se aleja con <M tex="\rho' = 1" /> m/s y gira con <M tex="\theta' = 1" /> rad/s. Dibuja su velocidad.</>,
        caption: "Arrastra la punta del vector. Cada cuadro vale 1 m/s.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure punta={state.punta} solved={result?.ok === true} onChange={(punta) => setState({ punta, checked: false })} />,
      }}
    />
  );
}
