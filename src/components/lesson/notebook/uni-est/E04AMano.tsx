"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { BotonSvg, CAL, n } from "../uni-calc/dibujo";
import { Rotulo, Vertical } from "../uni-calc/grafica";
import { CurvaDist } from "./distribucion";
import { normal, tStudent, type Zona } from "./distribuciones";
import { LEVEL, R4, checkR4, type Lado } from "./tema5";
import { E04_DOUBTS } from "./tema5-dudas";

/** Estadística; Tema 5; 4. Una media a mano. */

const r = String.raw;
const T20 = tStudent(R4.gl);
const NORMAL = normal();
type State = { lado: Lado; x: number; checked: boolean };
const INITIAL: State = { lado: "derecha", x: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const x = typeof s.x === "number" && Math.abs(s.x) <= 4 ? s.x : 0;
  return { lado: s.lado === "izquierda" ? "izquierda" : "derecha", x, checked: s.checked === true };
};
const LADOS: Zona[] = [{ tipo: "izquierda", x: -1.725 }, { tipo: "derecha", x: 1.725 }, { tipo: "colas", a: -2.086, b: 2.086 }];
const ROTULOS = ["H₁: μ < m₀; t ≈ −1,725", "H₁: μ > m₀; t ≈ 1,725", "H₁: μ ≠ m₀; ±2,086"];

function EstadisticoFigure({ beat }: { beat: number }) {
  return (
    <CurvaDist label="El estadístico cae dentro o fuera de la región de rechazo" dist={T20} variable="T" zona={beat >= 1 ? { tipo: "izquierda", x: -1.725 } : undefined}
      texto={beat === 0 ? "t con 20 g. l." : beat === 1 ? "región de rechazo" : "T = −2,4: se rechaza"}>
      {(e) =>
        beat >= 2 ? (
          <>
            <Vertical e={e} x={-2.4} color={CAL.bad} />
            <Rotulo e={e} x={-2.4} y={0.18} dx={-12} size={20} bold anchor="end" color={CAL.bad}>T</Rotulo>
          </>
        ) : null
      }
    </CurvaDist>
  );
}

export default function E04AMano() {
  const [state, setState] = useNotebookState("est5-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.lado, state.x) : null;
  const zona: Zona = { tipo: state.lado, x: state.x };
  const area = state.lado === "izquierda" ? T20.F(state.x) : 1 - T20.F(state.x);
  return (
    <Leccion
      id="est5-04"
      title="Una media a mano"
      level={LEVEL}
      dudas={E04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El estadístico",
          eyebrow: "cuántos errores típicos",
          figura: (beat) => <EstadisticoFigure beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>Sin p-valor, el contraste se hace a mano. Se mide cuánto se aleja la media muestral de m₀:</p>
              <Formula tex={r`T = \dfrac{\bar x - m_0}{S / \sqrt{n}}`} />
            </Fragment>,
            <p key="b">Si H₀ es cierta, T sigue una t con n − 1 grados de libertad. La región de rechazo tiene área α.</p>,
            <p key="c">Si T cae dentro de la región, se rechaza H₀.</p>,
          ],
        },
        {
          titulo: "Dónde va la región",
          eyebrow: "lo dice H1",
          figura: (beat) => <CurvaDist label="Región de rechazo según la hipótesis alternativa" dist={T20} variable="T" zona={LADOS[Math.min(beat, 2)]} texto={ROTULOS[Math.min(beat, 2)]} />,
          textos: [
            <p key="a"><strong>Menor que</strong>: cola izquierda. El valor de la tabla se usa con signo menos.</p>,
            <p key="b"><strong>Mayor que</strong>: cola derecha.</p>,
            <Fragment key="c">
              <p><strong>Distinto de</strong>: dos colas, con α/2 en cada una.</p>
              <Note>El enunciado da valores como P(t &lt; 1,725) = 0,95: para una cola con α = 0,05, ese es el bueno.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Si conocen σ",
          eyebrow: "z en lugar de t",
          figura: (beat) => (
            <CurvaDist label="Con sigma conocida se usa la normal" dist={beat === 0 ? T20 : NORMAL} variable={beat === 0 ? "T" : "Z"}
              zona={{ tipo: "izquierda", x: beat === 0 ? -1.725 : -1.645 }} texto={beat === 0 ? "σ desconocida: t" : "σ conocida: N(0; 1)"} />
          ),
          textos: [
            <p key="a">Lo normal es no conocer la desviación de la población: se usa S y la t.</p>,
            <Fragment key="b">
              <p>Si el enunciado da σ, el estadístico usa σ y se compara con la normal:</p>
              <Formula tex={r`Z = \dfrac{\bar x - m_0}{\sigma / \sqrt{n}}`} />
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Se conocen n, la media y S de la muestra, y α. Se pide contrastar la media con m₀.",
        caption: "Elige el valor de la tabla por los grados de libertad y por el área: sobran datos a propósito.",
        steps: [
          { tex: r`H_0 : \mu \ge m_0; \quad H_1 : \mu < m_0`, reason: "Primero las hipótesis: deciden el lado." },
          { tex: r`T = \dfrac{\bar x - m_0}{S / \sqrt{n}}`, reason: "Estadístico con su signo." },
          { tex: r`T < -t_{n-1;\alpha} \Rightarrow \text{se rechaza } H_0`, reason: "t deja α a su derecha. Para mayor que: T > t. Para distinto: |T| > t con α/2." },
        ],
      }}
      reto={{
        titulo: "Reto: la región de rechazo",
        lead: "H₁: μ < m₀, con n = 21 y α = 0,05. Elige el lado y arrastra el límite hasta que la región sea la correcta.",
        caption: "Fíjate en el área que vas dejando.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <CurvaDist label="Reto: colocar la región de rechazo en una t de 20 grados de libertad" dist={T20} variable="T" zona={zona} pasoArea={0.01}
            color={result?.ok ? CAL.ok : CAL.f} texto={`área: ${n(area, 2)}; límite ${n(state.x, 3)}`}
            onZona={(z) => "x" in z && setState((s) => ({ ...s, x: z.x, checked: false }))}
            overlay={() => (
              <>
                <BotonSvg x={46} y={46} w={104} label="Cola izquierda" text="izquierda" active={state.lado === "izquierda"} onPress={() => setState((s) => ({ ...s, lado: "izquierda", checked: false }))} />
                <BotonSvg x={46} y={84} w={104} label="Cola derecha" text="derecha" active={state.lado === "derecha"} onPress={() => setState((s) => ({ ...s, lado: "derecha", checked: false }))} />
              </>
            )} />
        ),
      }}
    />
  );
}
