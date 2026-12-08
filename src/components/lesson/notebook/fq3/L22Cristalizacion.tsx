"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Curve, Dot, Ejes } from "../ejercicios/ejes";
import { Beaker } from "../fq2/energia";

/** Física y Química 3.º ESO · 05 Disoluciones · 2. Solubilidad y cristalización. */

/** Solubilidad del nitrato de potasio (g por 100 g de agua) cada 10 °C, de 0 a 60 °C. */
export const KNO3 = [13, 21, 32, 46, 64, 85, 110];
export const START_T = 60;
export const TARGET_CRYSTALS = 78;

type State = { T: number; checked: boolean };
const INITIAL: State = { T: 60, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.T === "number" && Number.isInteger(s.T / 10) && s.T >= 0 && s.T <= 60;
  return { T: ok ? (s.T as number) : 60, checked: s.checked === true };
};

/** Solubilidad a T °C, interpolando entre los datos de la tabla. */
export function solubility(T: number) {
  const i = Math.max(0, Math.min(5, Math.floor(T / 10)));
  const f = (T - i * 10) / 10;
  return KNO3[i] + (KNO3[i + 1] - KNO3[i]) * f;
}

/** Gramos que cristalizan al enfriar hasta T la disolución saturada a 60 °C con 100 g de agua. */
export const crystals = (T: number) => solubility(START_T) - solubility(T);

export function checkCooling(T: number) {
  if (T === START_T) return { ok: false, message: "A 60 °C la disolución está saturada pero no sale nada: hay que enfriarla." };
  const s = solubility(T);
  const c = crystals(T);
  if (c === TARGET_CRYSTALS) return { ok: true, message: "Conseguido: a 20 °C solo caben 32 g, así que cristalizan 110 − 32 = 78 g de nitrato de potasio." };
  return { ok: false, message: `A ${T} °C caben ${s} g: cristalizan 110 − ${s} = ${c} g. Tienen que ser 78 g.` };
}

export default function L22Cristalizacion() {
  const [state, setState] = useNotebookState("fq3-22", INITIAL, validate);
  const result = state.checked ? checkCooling(state.T) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Hasta dónde se disuelve",
      beats: 3,
      tutor: {
        say: ["La solubilidad es la máxima cantidad de soluto que se disuelve en una cantidad de disolvente a una temperatura dada."],
        doubts: [{ id: "sobre", label: "¿Cómo puede haber más del máximo?", message: "Si una disolución saturada en caliente se enfría con mucho cuidado, puede quedar sobresaturada. Es inestable: un golpe o un cristal y precipita el exceso." }],
      },
    },
    {
      title: "Curvas de solubilidad",
      beats: 2,
      tutor: {
        say: ["La curva de solubilidad dibuja la solubilidad frente a la temperatura."],
        doubts: [{ id: "gases", label: "¿Y los gases?", message: "Al revés que la mayoría de los sólidos: se disuelven peor en caliente. Por eso un refresco caliente pierde el gas." }],
      },
    },
    {
      title: "Enfría hasta cristalizar",
      done: solved,
      tutor: {
        say: ["Tienes nitrato de potasio saturado a 60 °C en 100 g de agua. Enfría hasta que cristalicen 78 g."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "A 60 °C hay 110 g disueltos. Busca la temperatura a la que solo caben 110 − 78 = 32 g." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-22" title="Solubilidad y cristalización" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · el máximo que cabe">Hasta dónde se disuelve</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Insaturada</strong>: tiene menos soluto del máximo; todavía admite más.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Saturada</strong>: tiene justo el máximo. Lo que se añada se queda en el fondo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Sobresaturada</strong>: tiene más del máximo. Es inestable y el exceso acaba cristalizando.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Disoluciones insaturada, saturada y sobresaturada">
                    {[0, 1, 2].map((k) => (
                      <g key={k} opacity={beat >= k ? 1 : 0.15}>
                        <Beaker x={90 + k * 150} y={220} fill={0.7} color={C.curve} label={["insaturada", "saturada", "sobresaturada"][k]} />
                        {Array.from({ length: [6, 14, 14][k] }, (_, i) => (
                          <circle key={i} cx={64 + k * 150 + (i % 5) * 13} cy={200 - Math.floor(i / 5) * 18} r={3} fill={C.secant} />
                        ))}
                        {k === 2 && <path d={`M${60 + k * 150},218 l10,-8 l8,6 l10,-9 l9,7 l10,-6 l8,10 z`} fill={`${C.secant}aa`} />}
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · la solubilidad cambia con T">Curvas de solubilidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un punto <strong>sobre la curva</strong> es una disolución saturada; <strong>debajo</strong>, insaturada; <strong>encima</strong>, sobresaturada.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para obtener cristales se prepara una disolución saturada en caliente y se <strong>enfría</strong>: lo que ya no cabe, cristaliza.</p>
                    <Note tone="blue">La mayoría de los sólidos se disuelven mejor en caliente.</Note>
                  </Reveal>
                </div>
                <div>
                  <Ejes x0={0} x1={60} y0={0} y1={120} sx={10} sy={20} label="Curva de solubilidad del nitrato de potasio">
                    {(a) => (
                      <>
                        <Curve a={a} f={solubility} from={0} to={60} color={C.curve} />
                        <text x={a.X(2)} y={a.Y(115)} fontSize={12} fill={C.muted}>
                          g / 100 g de agua
                        </text>
                        <Dot a={a} x={30} y={46} color={C.tangent} label="saturada" />
                        <Dot a={a} x={40} y={30} color={C.muted} label="insaturada" />
                        {beat >= 1 && (
                          <>
                            <Dot a={a} x={50} y={85} color={C.derivative} />
                            <path d={`M${a.X(50)},${a.Y(85)} H${a.X(30)} V${a.Y(46)}`} stroke={C.derivative} strokeDasharray="5 4" fill="none" />
                            <text x={a.X(30) + 6} y={a.Y(65)} fontSize={12} fill={C.derivative}>
                              cristalizan 85 − 46 = 39 g
                            </text>
                          </>
                        )}
                      </>
                    )}
                  </Ejes>
                </div>
              </div>
            </>
          );
        const s = solubility(state.T);
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Enfría hasta cristalizar</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una disolución de nitrato de potasio está saturada a 60 °C con 100 g de agua: tiene 110 g disueltos. ¿Hasta qué temperatura hay que enfriarla para que cristalicen 78 g?</p>
                <p className="nb-caption">Arrastra el punto a lo largo de la curva hacia temperaturas más bajas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((st) => ({ ...st, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <Ejes x0={0} x1={60} y0={0} y1={120} sx={10} sy={20} label="Reto: temperatura a la que cristalizan 78 gramos de nitrato de potasio">
                  {(a) => (
                    <>
                      <Curve a={a} f={solubility} from={0} to={60} color={C.curve} />
                      <Dot a={a} x={60} y={110} color={C.muted} hollow />
                      {state.T < START_T && (
                        <>
                          <line x1={a.X(state.T)} x2={a.X(state.T)} y1={a.Y(s)} y2={a.Y(110)} stroke={solved ? C.tangent : C.secant} strokeWidth={5} opacity={0.6} />
                          <text x={a.X(state.T) + 8} y={(a.Y(s) + a.Y(110)) / 2} fontSize={13} fill={solved ? C.tangent : C.secant}>
                            {`cristalizan ${crystals(state.T)} g`}
                          </text>
                        </>
                      )}
                      <text x={a.X(2)} y={a.Y(115)} fontSize={12} fill={C.muted}>
                        {`${state.T} °C · caben ${s} g`}
                      </text>
                      <DraggablePoint
                        x={a.X(state.T)}
                        y={a.Y(s)}
                        label={`Disolución a ${state.T} °C`}
                        color={C.point}
                        step={a.X(10) - a.X(0)}
                        onMove={(mx) => {
                          const T = Math.max(0, Math.min(60, Math.round((mx - a.X(0)) / (a.X(10) - a.X(0))) * 10));
                          setState((st) => (st.T === T ? st : { T, checked: false }));
                        }}
                      />
                    </>
                  )}
                </Ejes>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
