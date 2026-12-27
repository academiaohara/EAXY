"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Grafica, Punto, Rotulo, Segmento } from "../uni-calc/grafica";
import { ArrastreRejilla, Circulo, Vector, type Cx } from "../uni-alg/plano";
import { Leccion, Trayectoria, enRejilla } from "../uni-alg/hojas";
import { A08_DOUBTS } from "./tema1-dudas";
import { LEVEL, R8, checkR8 } from "./tema1";

/** Mecánica y Termodinámica · Tema 1 · 8. Composición de movimientos: tiro parabólico y movimiento relativo. */

type State = { v: Cx; checked: boolean };
const INITIAL: State = { v: R8.v, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { v: enRejilla(s.v, R8.min, R8.max) && s.v.every((c) => c % R8.step === 0) ? s.v : R8.v, checked: s.checked === true };
};

/** Tiro de la teoría: v = (2; 3), g = 2; alcance 6 y altura máxima 2,25. */
const tiro = (t: number): Cx => [2 * t, 3 * t - t * t];
const VISTA = { xMin: -0.7, xMax: 7.3, yMin: -0.8, yMax: 4.4 };

function ComposicionFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Un tiro parabólico es la suma de un movimiento uniforme en x y uno acelerado en y" vista={VISTA} xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          <Trayectoria e={e} f={tiro} desde={0} hasta={3} color={CAL.muted} />
          {[0, 0.5, 1, 1.5, 2, 2.5, 3].map((t) => {
            const [x, y] = tiro(t);
            return (
              <g key={t}>
                {beat >= 1 && (
                  <>
                    <Segmento e={e} a={[x, y]} b={[x, 0]} color={CAL.f} dashed width={1.1} />
                    <Punto e={e} x={x} y={0} color={CAL.f} />
                    <Punto e={e} x={0} y={y} color={CAL.g} />
                  </>
                )}
                <Punto e={e} x={x} y={y} color={CAL.p} r={6} />
              </g>
            );
          })}
          <Rotulo e={e} x={3} y={3} size={19} bold color={CAL.p}>{beat >= 1 ? "x uniforme; y acelerado" : "tiro parabólico"}</Rotulo>
        </>
      )}
    </Grafica>
  );
}

function AlcanceFigure({ beat }: { beat: number }) {
  return (
    <Grafica
      label="La velocidad horizontal es constante y la vertical se anula en el punto más alto"
      vista={VISTA}
      xMarcas={beat >= 1 ? [{ v: 6, label: "alcance" }] : []}
      yMarcas={[]}
    >
      {(e) => (
        <>
          <Trayectoria e={e} f={tiro} desde={0} hasta={3} color={CAL.muted} />
          {[0, 1.5, 2.6].map((t) => {
            const p = tiro(t);
            const vy = 3 - 2 * t;
            return (
              <g key={t}>
                <Vector e={e} a={p} b={[p[0] + 1.2, p[1]]} color={CAL.f} />
                <Vector e={e} a={p} b={[p[0], p[1] + vy * 0.6]} color={CAL.g} />
                <Punto e={e} x={p[0]} y={p[1]} color={CAL.ink} />
              </g>
            );
          })}
          <Rotulo e={e} x={1.2} y={0} dx={4} dy={-9} anchor="start" size={18} bold color={CAL.f}>v_x</Rotulo>
          <Rotulo e={e} x={0} y={1.8} dx={9} dy={4} anchor="start" size={18} bold color={CAL.g}>v_y</Rotulo>
          {beat >= 1 && (
            <>
              <Rotulo e={e} x={3} y={2.25} dy={-14} size={19} bold color={CAL.ok}>v_y = 0</Rotulo>
              <Segmento e={e} a={[3, 0]} b={[3, 2.25]} color={CAL.ok} dashed />
              <Rotulo e={e} x={3} y={0.5} dx={-8} anchor="end" size={18} bold color={CAL.ok}>altura máxima</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

/** A sube desde (5; 0) con v = 2 y B sale en horizontal desde (0; 4) con v = 2,5; con g = 1 chocan en (5; 2) a los 2 s. */
function RelativoFigure({ beat }: { beat: number }) {
  const g = 1;
  const A = (t: number): Cx => [5, 2 * t - (g * t * t) / 2];
  const B = (t: number): Cx => [2.5 * t, 4 - (g * t * t) / 2];
  return (
    <Grafica label="Dos cuerpos lanzados a la vez: la gravedad no influye en su movimiento relativo" vista={{ xMin: -0.7, xMax: 7.3, yMin: -0.8, yMax: 4.9 }} xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          <Trayectoria e={e} f={A} desde={0} hasta={2} color={CAL.g} dashed />
          <Trayectoria e={e} f={B} desde={0} hasta={2} color={CAL.f} dashed />
          <Vector e={e} a={[5, 0]} b={[5, 1.1]} color={CAL.g} width={3} />
          <Rotulo e={e} x={5} y={0.7} dx={10} anchor="start" size={18} bold color={CAL.g}>v_A</Rotulo>
          <Vector e={e} a={[0, 4]} b={[1.4, 4]} color={CAL.f} width={3} />
          <Rotulo e={e} x={1.2} y={4} dy={-15} size={18} bold color={CAL.f}>v_B</Rotulo>
          <Punto e={e} x={5} y={0} color={CAL.g} r={7} />
          <Rotulo e={e} x={0} y={4} dx={-14} dy={5} anchor="end" size={18} color={CAL.muted}>h</Rotulo>
          <Punto e={e} x={0} y={4} color={CAL.f} r={7} />
          {beat >= 1 && (
            <>
              <Segmento e={e} a={[0, 4]} b={[5, 0]} color={CAL.p} width={2.2} />
              <Rotulo e={e} x={2.1} y={1.9} dx={-8} dy={8} anchor="end" size={18} bold color={CAL.p}>visto desde A</Rotulo>
              <Punto e={e} x={5} y={2} color={CAL.ok} r={7} />
              <Rotulo e={e} x={5} y={2} dx={12} dy={-4} anchor="start" size={18} bold color={CAL.ok}>choque</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

/** Misma escala en los dos ejes: 426 × 276 px para 65 × 42,1 m. */
const VISTA_RETO = { xMin: -5, xMax: 60, yMin: -4, yMax: 38.1 };
const marcas = (vs: number[]) => vs.map((v) => ({ v, label: String(v) }));

function RetoFigure({ v, checked, solved, onChange }: { v: Cx; checked: boolean; solved: boolean; onChange: (v: Cx) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const g = R8.g;
  return (
    <Grafica
      label="Reto: elegir la velocidad inicial para que el proyectil pase por el blanco"
      vista={VISTA_RETO}
      xLabel="x (m)"
      yLabel="y (m)"
      xMarcas={marcas([10, 20, 30, 40, 50])}
      yMarcas={marcas([10, 20, 30])}
      interactive
      overlay={() => <Lectura x={330} y={24} w={134} lines={[`v₀ = (${v[0]}; ${v[1]}) m/s`]} tone={solved ? "ok" : "neutral"} />}
    >
      {(e) => (
        <>
          <Circulo e={e} c={R8.blanco} r={2.2} color={CAL.bad} dashed={false} fill="#ffffff" width={3} />
          <Circulo e={e} c={R8.blanco} r={0.8} color={CAL.bad} dashed={false} fill={CAL.bad} />
          {checked && <Trayectoria e={e} f={(t) => [v[0] * t, v[1] * t - (g * t * t) / 2]} desde={0} hasta={(2 * v[1]) / g} color={solved ? CAL.ok : CAL.bad} dashed />}
          <Vector e={e} b={v} color={color} width={3} />
          <Punto e={e} x={0} y={0} color={CAL.ink} />
          <ArrastreRejilla e={e} z={v} label={`Velocidad inicial: (${v[0]}; ${v[1]})`} paso={R8.step} min={R8.min} max={R8.max} color={color} onChange={onChange} />
        </>
      )}
    </Grafica>
  );
}

export default function A08Parabolico() {
  const [state, setState] = useNotebookState("myt1-08", INITIAL, validate);
  const result = state.checked ? checkR8(state.v) : null;
  return (
    <Leccion
      id="myt1-08"
      title="Tiro parabólico y movimiento relativo"
      level={LEVEL}
      dudas={A08_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dos movimientos a la vez",
          eyebrow: "cada eje va por su cuenta",
          textos: [
            <p key="a">Sin rozamiento con el aire, la única aceleración es la de la gravedad, vertical y constante.</p>,
            <>
              <p>Se estudia cada eje por separado: <strong>uniforme en x</strong> y <strong>uniformemente acelerado en y</strong>. Los une el tiempo, que es el mismo.</p>
              <Formula tex={String.raw`\begin{aligned} x &= v_0\cos\alpha\; t \\ y &= h + v_0\operatorname{sen}\alpha\; t - \tfrac12 g t^2 \end{aligned}`} />
            </>,
          ],
          figura: (beat) => <ComposicionFigure beat={beat} />,
        },
        {
          titulo: "Altura máxima y alcance",
          eyebrow: "dos condiciones, dos instantes",
          textos: [
            <>
              <p>La velocidad horizontal no cambia. La vertical disminuye al subir y crece al bajar:</p>
              <Formula tex={String.raw`v_x = v_0\cos\alpha \qquad v_y = v_0\operatorname{sen}\alpha - g t`} />
            </>,
            <>
              <p>Arriba del todo <M tex="v_y = 0" />; en el suelo, <M tex="y = 0" />. Si sale y llega a la misma altura:</p>
              <Formula tex={String.raw`y_{\text{máx}} = \frac{v_0^2\operatorname{sen}^2\alpha}{2g}`} />
              <Formula tex={String.raw`x_{\text{máx}} = \frac{v_0^2\operatorname{sen}2\alpha}{g}`} />
              <Note tone="red">Arriba la velocidad no es nula: queda la horizontal.</Note>
            </>,
          ],
          figura: (beat) => <AlcanceFigure beat={beat} />,
        },
        {
          titulo: "Movimiento relativo",
          eyebrow: "un cuerpo visto desde el otro",
          textos: [
            <>
              <p>La posición y la velocidad de B vistas desde A se obtienen restando:</p>
              <Formula tex={String.raw`\vec r_{BA} = \vec r_B - \vec r_A \qquad \vec v_{BA} = \vec v_B - \vec v_A`} />
            </>,
            <>
              <p>Si los dos caen con la misma g, al restar se cancela: B se acerca a A <strong>en línea recta y con velocidad constante</strong>.</p>
              <Note tone="blue">Para que choquen, tienen que coincidir la x y la y en el mismo instante.</Note>
            </>,
          ],
          figura: (beat) => <RelativoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un problema de tiro",
        lead: <>Se lanza un cuerpo desde una altura h con velocidad <M tex="v_0" /> y ángulo <M tex="\alpha" />, y se pide dónde cae, a qué altura llega o por dónde pasa.</>,
        caption: "Un lanzamiento horizontal es el mismo problema con α = 0.",
        steps: [
          { tex: String.raw`v_{0x} = v_0\cos\alpha,\quad v_{0y} = v_0\operatorname{sen}\alpha`, reason: "Se descompone la velocidad inicial. Si el ángulo se da con la vertical, se intercambian." },
          { tex: String.raw`x = v_{0x}\,t,\quad y = h + v_{0y}\,t - \tfrac12 g t^2`, reason: "Ecuaciones de cada eje, con el origen en el suelo." },
          { tex: String.raw`v_y = 0\ \text{ o }\ y = 0`, reason: "La condición del enunciado da el instante." },
          { tex: String.raw`x(t_1),\ y(t_1),\ \vec v(t_1)`, reason: "Con ese instante se calcula lo que se pide en el otro eje." },
        ],
      }}
      reto={{
        titulo: "Reto: da en el blanco",
        lead: <>El blanco está a 40 m de distancia y 20 m de altura. Elige la velocidad inicial para que el proyectil pase por él. Toma <M tex="g = 10" /> m/s².</>,
        caption: "Arrastra la punta de la velocidad (de 5 en 5 m/s). La trayectoria aparece al comprobar. Hay más de una solución.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure v={state.v} checked={state.checked} solved={result?.ok === true} onChange={(v) => setState({ v, checked: false })} />,
      }}
    />
  );
}
