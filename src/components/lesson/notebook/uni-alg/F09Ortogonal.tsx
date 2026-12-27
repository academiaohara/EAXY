"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL } from "../uni-calc/dibujo";
import { Rotulo } from "../uni-calc/grafica";
import { ArrastreRejilla, Circulo, Vector, type Cx } from "./plano";
import { Hoja, Linea, MatrizSvg } from "./matriz";
import { Leccion, PlanoUnidad, Trayectoria, Tx, enRejilla } from "./hojas";
import { Sup, Tarjeta } from "./euclides";
import { F09_DOUBTS } from "./tema6-dudas";
import { AR9, LEVEL, R9, checkR9, giro90, matrizR9 } from "./tema6";
import { aplicar } from "./tema4";

/** Álgebra Lineal · Tema 6 · 9. Diagonalización ortogonal: teorema espectral, proceso y matrices P, G y D. */

type State = { u: Cx; checked: boolean };
const INITIAL: State = { u: R9.u, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { u: enRejilla(s.u, R9.min, R9.max) ? s.u : R9.u, checked: s.checked === true };
};

const S = Math.SQRT1_2;

/** A = (2 1; 1 2) lleva la circunferencia unidad a una elipse con semiejes 3 y 1 en las rectas propias. */
function EspectralFigure({ beat }: { beat: number }) {
  return (
    <PlanoUnidad label="Un operador simétrico lleva la circunferencia de radio 1 a una elipse cuyos ejes son las rectas propias" centro={[0, 0]} alto={5.2} ejes={["x", "y"]}>
      {(e) => (
        <>
          <Circulo e={e} r={1} color={CAL.muted} />
          <Trayectoria e={e} f={(t) => [2 * Math.cos(t) + Math.sin(t), Math.cos(t) + 2 * Math.sin(t)]} desde={0} hasta={2 * Math.PI} color={CAL.p} />
          <Rotulo e={e} x={0.6} y={-1.6} dx={6} dy={8} color={CAL.p} anchor="start" size={16}>imagen por T</Rotulo>
          {beat >= 1 && (
            <>
              <Vector e={e} b={[3 * S, 3 * S]} color={CAL.f} dashed width={1.8} />
              <Vector e={e} b={[S, S]} color={CAL.f} width={3.4} />
              <Vector e={e} b={[-S, S]} color={CAL.g} width={3.4} />
              <Rotulo e={e} x={3 * S} y={3 * S} dx={12} dy={2} color={CAL.f} anchor="start" size={16}>T(u₁) = 3u₁</Rotulo>
              <Rotulo e={e} x={-S} y={S} dx={-14} dy={-8} color={CAL.g} anchor="end" size={16}>T(u₂) = u₂</Rotulo>
            </>
          )}
        </>
      )}
    </PlanoUnidad>
  );
}

const ETAPAS = [
  ["1", "GA es simétrica", "si no lo es, no hay base ortonormal"],
  ["2", "S(λ) de cada valor propio", "como siempre: Ker(A − λI)"],
  ["3", "Gram-Schmidt dentro de cada S(λ)", "solo en los de dimensión 2 o más"],
  ["4", "dividir cada vector entre su norma", "la norma se calcula con G"],
] as const;

function EtapasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Los cuatro pasos de la diagonalización ortogonal">
      {ETAPAS.slice(0, beat >= 1 ? 4 : 2).map(([k, a, b], i) => (
        <g key={k}>
          <rect x={30} y={22 + i * 70} width={420} height={56} rx={10} fill={i >= 2 ? CAL.okTint : CAL.card} stroke={i >= 2 ? CAL.ok : CAL.cardBorder} strokeWidth={1.4} />
          <circle cx={62} cy={50 + i * 70} r={14} fill={i >= 2 ? CAL.ok : CAL.f} />
          <Tx x={62} y={55 + i * 70} size={15} anchor="middle" color="#fffef7" bold>{k}</Tx>
          <Tx x={92} y={46 + i * 70} size={16}>{a}</Tx>
          <Tx x={92} y={67 + i * 70} size={13} color={CAL.muted}>{b}</Tx>
        </g>
      ))}
    </Hoja>
  );
}

function RelacionFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Con la base ortonormal de vectores propios en las columnas de P: P⁻¹AP = D y PᵗGP = I, así que la inversa de P es Pᵗ por G">
      <Tarjeta y={22} titulo="Endomorfismo">
        <Tx x={240} y={78} size={21} anchor="middle">P⁻¹AP = D</Tx>
      </Tarjeta>
      <Tarjeta y={116} titulo="Producto escalar" color={CAL.g}>
        <text x={240} y={172} fontSize={21} textAnchor="middle" fill={CAL.ink}>
          <Sup antes="P" sup="t" despues="GP = I" />
        </text>
      </Tarjeta>
      {beat >= 1 && (
        <Tarjeta y={210} titulo="Juntas" color={CAL.ok} tint={CAL.okTint}>
          <text x={240} y={266} fontSize={21} textAnchor="middle" fill={CAL.ok} fontWeight={700}>
            <Sup antes="P⁻¹ = P" sup="t" despues="G" />
          </text>
        </Tarjeta>
      )}
    </Hoja>
  );
}

const unDecimal = (m: number[][]) => m.map((f) => f.map((v) => Math.round(v * 10) / 10 + 0));

function RetoFigure({ u, solved, onChange }: { u: Cx; solved: boolean; onChange: (u: Cx) => void }) {
  const nulo = u[0] === 0 && u[1] === 0;
  const v = giro90(u);
  const tu = aplicar(AR9, u);
  return (
    <PlanoUnidad
      label="Reto: girar la base ortogonal u₁, u₂ hasta que la matriz de T sea diagonal, con el 3 primero"
      centro={[0.6, 0.6]}
      alto={7.6}
      ejes={["x", "y"]}
      interactive
      overlay={() =>
        nulo ? null : (
          <g>
            <rect x={318} y={226} width={150} height={76} rx={8} fill={solved ? CAL.okTint : CAL.card} stroke={solved ? CAL.ok : CAL.cardBorder} />
            <MatrizSvg x={336} y={234} filas={unDecimal(matrizR9(u))} cw={48} ch={30} marca={(i, j) => (i !== j ? (solved ? undefined : CAL.gTint) : undefined)} />
          </g>
        )
      }
    >
      {(e) => (
        <>
          {!nulo && (
            <>
              <Linea e={e} a={u[1]} b={-u[0]} c={0} color={CAL.f} dashed width={1} />
              <Linea e={e} a={v[1]} b={-v[0]} c={0} color={CAL.g} dashed width={1} />
              <Vector e={e} b={tu} color={CAL.f} dashed width={1.8} />
              <Rotulo e={e} x={tu[0]} y={tu[1]} dx={12} dy={tu[1] < 0 ? 16 : -4} color={CAL.f} anchor="start" size={15}>T(u₁)</Rotulo>
              <Vector e={e} b={v} color={solved ? CAL.ok : CAL.g} width={2.8} />
              <Rotulo e={e} x={v[0]} y={v[1]} dx={v[0] < 0 ? -12 : 14} dy={-6} color={solved ? CAL.ok : CAL.g} anchor={v[0] < 0 ? "end" : "start"} size={15}>u₂</Rotulo>
              <Vector e={e} b={u} color={solved ? CAL.ok : CAL.f} width={2.8} />
            </>
          )}
          <ArrastreRejilla e={e} z={u} label={`Vector u₁: (${u[0]}; ${u[1]})`} min={R9.min} max={R9.max} color={solved ? CAL.ok : CAL.f} onChange={onChange} />
        </>
      )}
    </PlanoUnidad>
  );
}

export default function F09Ortogonal() {
  const [state, setState] = useNotebookState("alg6-09", INITIAL, validate);
  const result = state.checked ? checkR9(state.u) : null;
  return (
    <Leccion
      id="alg6-09"
      title="Diagonalización ortogonal"
      level={LEVEL}
      dudas={F09_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El teorema espectral",
          eyebrow: "una base ortonormal de vectores propios",
          textos: [
            <p key="a">
              T es un operador simétrico <strong>si y solo si</strong> hay una base ortonormal de V formada por vectores propios de T.
            </p>,
            <>
              <p>En el dibujo, T(x, y) = (2x + y, x + 2y) lleva la circunferencia de radio 1 a una elipse. Sus ejes están en las rectas propias y miden lo que dicen los valores propios.</p>
              <Note tone="blue">Es más que ser diagonalizable: la base, además, es ortonormal.</Note>
            </>,
          ],
          figura: (beat) => <EspectralFigure beat={beat} />,
        },
        {
          titulo: "El proceso completo",
          eyebrow: "cuatro pasos",
          textos: [
            <p key="a">Se comprueba que T es simétrico y se hallan los subespacios propios. Los de valores distintos ya son ortogonales entre sí.</p>,
            <>
              <p>Solo falta ortogonalizar dentro de cada subespacio propio de dimensión 2 o más, y normalizar todos los vectores.</p>
              <Note tone="blue">Gram-Schmidt no saca los vectores de su subespacio propio: siguen siendo propios.</Note>
            </>,
          ],
          figura: (beat) => <EtapasFigure beat={beat} />,
        },
        {
          titulo: "Las matrices en las dos bases",
          eyebrow: "lo que piden relacionar en el examen",
          textos: [
            <>
              <p>P lleva en columnas la base ortonormal de vectores propios. El endomorfismo y el producto escalar cambian de base con fórmulas distintas:</p>
              <Formula tex={String.raw`D = P^{-1}AP,\qquad I = P^t G P`} />
            </>,
            <>
              <p>De la segunda se despeja la inversa sin calcularla:</p>
              <Formula tex={String.raw`P^{-1} = P^t G`} />
              <Note tone="blue">Con el producto usual, la inversa de P es su traspuesta: se dice que P es una matriz ortogonal.</Note>
            </>,
          ],
          figura: (beat) => <RelacionFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: una base ortonormal que diagonaliza",
        lead: (
          <>
            T es simétrico, con <M tex="A = \begin{pmatrix} 3 & -8 & 0 \\ 0 & -1 & 0 \\ -2 & 4 & -1 \end{pmatrix}" /> y <M tex="G = \begin{pmatrix} 2 & -3 & 3 \\ -3 & 5 & -4 \\ 3 & -4 & 6 \end{pmatrix}" />. Halla una base ortonormal de vectores propios.
          </>
        ),
        caption: "Es el operador de la lección anterior, con a = −8.",
        steps: [
          { tex: String.raw`p(\lambda) = (3 - \lambda)(-1 - \lambda)^2`, reason: "Desarrollamos por la segunda fila: −1 es doble y 3, simple." },
          { tex: String.raw`S(-1): x = 2y \Rightarrow \langle (2, 1, 0), (0, 0, 1) \rangle,\quad S(3) = \langle (-2, 0, 1) \rangle`, reason: "Resolvemos los dos sistemas." },
          { tex: String.raw`(2, 1, 0)\,G = (1, -1, 2) \Rightarrow \lVert (2, 1, 0) \rVert = 1,\quad (2, 1, 0) \cdot (0, 0, 1) = 2`, reason: "Los dos de S(−1) no son ortogonales: hace falta Gram-Schmidt." },
          { tex: String.raw`u_2 = (0, 0, 1) - 2(2, 1, 0) = (-4, -2, 1),\quad \lVert u_2 \rVert = \sqrt 2`, reason: "Le quitamos su parte en la dirección del primero." },
          { tex: String.raw`\lVert (-2, 0, 1) \rVert = \sqrt 2`, reason: "El de S(3) ya es ortogonal a los otros dos, porque T es simétrico." },
          { tex: String.raw`\left\{ (2, 1, 0),\ \tfrac{1}{\sqrt 2}(-4, -2, 1),\ \tfrac{1}{\sqrt 2}(-2, 0, 1) \right\}`, reason: "Dividimos cada uno entre su norma. En esta base, D tiene −1, −1 y 3 en la diagonal." },
        ],
      }}
      reto={{
        titulo: "Reto: girar la base",
        lead: (
          <>
            T tiene matriz <M tex="A = \begin{pmatrix} 2 & 2 \\ 2 & -1 \end{pmatrix}" /> con el producto usual. Mueve u₁ hasta que la matriz de T en la base ortonormal de u₁ y u₂ sea diagonal, con el 3 primero.
          </>
        ),
        caption: "u₂ gira con u₁ y siempre es perpendicular. La tarjeta da la matriz de T en esa base ya normalizada.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure u={state.u} solved={result?.ok === true} onChange={(u) => setState({ u, checked: false })} />,
      }}
    />
  );
}
