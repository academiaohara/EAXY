"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Curve, Dot, Ejes } from "../ejercicios/ejes";
import { Beaker } from "../fq2/energia";
import { SalCristal } from "./materiales";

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
    <Notebook lessonId="fq3-22" title="Solubilidad y cristalización" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; el máximo que cabe">Hasta dónde se disuelve</PageHeading>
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
                    {[
                      { name: "insaturada", badge: "< máximo", hint: "admite más", color: C.curve, dots: 6 },
                      { name: "saturada", badge: "= máximo", hint: "en equilibrio", color: C.tangent, dots: 12 },
                      { name: "sobresaturada", badge: "> máximo", hint: "puede cristalizar", color: C.derivative, dots: 16 },
                    ].map((item, k) => {
                      const bx = 88 + k * 152;
                      return (
                        <g key={item.name} opacity={beat >= k ? 1 : 0.15}>
                          <rect x={bx - 48} y={34} width={96} height={24} rx={12} fill={`${item.color}18`} stroke={item.color} strokeWidth={1.2} />
                          <text x={bx} y={50} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={item.color}>
                            {item.badge}
                          </text>
                          <text x={bx} y={76} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                            {item.hint}
                          </text>
                          <Beaker x={bx} y={240} fill={0.68} color={C.curve} label={item.name} />
                          {Array.from({ length: item.dots }, (_, i) => (
                            <circle key={i} cx={bx - 21 + (i % 4) * 14} cy={190 + Math.floor(i / 4) * 14} r={3} fill={C.secant} />
                          ))}

                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; la solubilidad cambia con T">Curvas de solubilidad</PageHeading>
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
                    {(a) => {
                      const areaPts = [
                        `${a.X(0)},${a.Y(0)}`,
                        ...KNO3.map((g, i) => `${a.X(i * 10)},${a.Y(g)}`),
                        `${a.X(60)},${a.Y(0)}`,
                      ].join(" ");
                      return (
                        <>
                          <polygon points={areaPts} fill={`${C.curve}12`} pointerEvents="none" />
                          <Curve a={a} f={solubility} from={0} to={60} color={C.curve} />
                          <text x={a.X(2)} y={a.Y(113)} fontSize={12} fill={C.muted}>
                            g / 100 g de agua
                          </text>
                          <text x={a.X(58)} y={a.Y(5)} textAnchor="end" fontSize={12} fill={C.muted}>
                            T (°C)
                          </text>
                          <text x={a.X(53)} y={a.Y(108)} fontSize={13} fontWeight={600} fill={C.curve}>
                            {hsub("KNO₃")}
                          </text>
                          <text x={a.X(14)} y={a.Y(92)} fontSize={11.5} fill={C.derivative} opacity={0.75}>
                            sobresaturada
                          </text>
                          <text x={a.X(43)} y={a.Y(13)} fontSize={11.5} fill={C.muted}>
                            insaturada
                          </text>
                          <Dot a={a} x={30} y={46} color={C.tangent} />
                          <text x={a.X(31)} y={a.Y(39)} fontSize={12} fill={C.tangent}>saturada</text>
                          <Dot a={a} x={40} y={30} color={C.muted} label="insaturada" />
                          {beat >= 1 && (
                            <>
                              <Dot a={a} x={50} y={85} color={C.derivative} />
                              <line x1={a.X(50)} y1={a.Y(85)} x2={a.X(30)} y2={a.Y(85)} stroke={C.derivative} strokeWidth={1.6} strokeDasharray="5 4" />
                              <polygon points={`${a.X(30)},${a.Y(85)} ${a.X(30) + 8},${a.Y(85) - 4} ${a.X(30) + 8},${a.Y(85) + 4}`} fill={C.derivative} />
                              <text x={a.X(40)} y={a.Y(90)} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                                enfriar
                              </text>
                              <line x1={a.X(30)} y1={a.Y(85)} x2={a.X(30)} y2={a.Y(46)} stroke={C.derivative} strokeWidth={4.5} strokeLinecap="round" opacity={0.75} />
                              <rect x={a.X(31) + 4} y={(a.Y(85) + a.Y(46)) / 2 - 12} width={156} height={24} rx={8} fill="#fffef7" stroke={C.derivative} strokeWidth={1.2} />
                              <text x={a.X(31) + 82} y={(a.Y(85) + a.Y(46)) / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.derivative}>
                                cristalizan 85 − 46 = 39 g
                              </text>
                              <g pointerEvents="none">
                                <SalCristal x={a.X(52)} y={a.Y(29)} w={40} h={40} opacity={0.88} />
                              </g>
                            </>
                          )}
                        </>
                      );
                    }}
                  </Ejes>
                </div>
              </div>
            </>
          );
        const s = solubility(state.T);
        const cVal = crystals(state.T);
        const dropColor = solved ? C.tangent : C.secant;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Enfría hasta cristalizar</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una disolución de nitrato de potasio está saturada a 60 °C con 100 g de agua: tiene 110 g disueltos. ¿Hasta qué temperatura hay que enfriarla para que cristalicen 78 g?</p>
                <p className="nb-caption">Arrastra el punto hacia la izquierda para enfriar la disolución. Observa los cristales que se forman en el vaso.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((st) => ({ ...st, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <Ejes x0={0} x1={60} y0={0} y1={120} sx={10} sy={20} interactive label="Reto: temperatura a la que cristalizan 78 gramos de nitrato de potasio">
                  {(a) => {
                    const areaPts = [
                      `${a.X(0)},${a.Y(0)}`,
                      ...KNO3.map((g, i) => `${a.X(i * 10)},${a.Y(g)}`),
                      `${a.X(60)},${a.Y(0)}`,
                    ].join(" ");
                    const pillLeft = state.T >= 40;
                    const pillX = pillLeft ? a.X(state.T) - 134 : a.X(state.T) + 10;
                    const pillY = (a.Y(s) + a.Y(110)) / 2 - 12;
                    return (
                      <>
                        <polygon points={areaPts} fill={`${C.curve}10`} pointerEvents="none" />
                        <Curve a={a} f={solubility} from={0} to={60} color={C.curve} />
                        <text x={a.X(58)} y={a.Y(5)} textAnchor="end" fontSize={11.5} fill={C.muted}>
                          T (°C)
                        </text>
                        <text x={a.X(51)} y={a.Y(44)} textAnchor="middle" fontSize={12} fill={C.curve} opacity={0.8}>
                          {hsub("KNO₃")}
                        </text>
                        <Dot a={a} x={60} y={110} color={C.muted} hollow />
                        <text x={a.X(59)} y={a.Y(115)} textAnchor="end" fontSize={11.5} fill={C.muted}>
                          60 °C (110 g)
                        </text>
                        {state.T < START_T && (
                          <>
                            <line x1={a.X(60)} y1={a.Y(110)} x2={a.X(state.T)} y2={a.Y(110)} stroke={C.muted} strokeWidth={1.4} strokeDasharray="5 4" />
                            <line x1={a.X(state.T)} x2={a.X(state.T)} y1={a.Y(s)} y2={a.Y(110)} stroke={dropColor} strokeWidth={6} strokeLinecap="round" opacity={0.72} />
                            <rect x={pillX} y={pillY} width={124} height={24} rx={8} fill="#fffef7" stroke={dropColor} strokeWidth={1.3} pointerEvents="none" />
                            <text x={pillX + 62} y={pillY + 16} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={dropColor} pointerEvents="none">
                              {`cristalizan ${cVal} g`}
                            </text>
                          </>
                        )}
                        <rect x={a.X(1)} y={a.Y(118)} width={150} height={38} rx={9} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.2} pointerEvents="none" />
                        <text x={a.X(2.5)} y={a.Y(111)} fontSize={12.5} fontWeight={600} fill={C.ink} pointerEvents="none">
                          {`${state.T} °C · caben ${s} g`}
                        </text>
                        <text x={a.X(2.5)} y={a.Y(103.5)} fontSize={11.5} fontWeight={600} fill={C.tangent} pointerEvents="none">
                          meta: cristalizan 78 g
                        </text>
                        <g pointerEvents="none">
                          <g transform={`translate(${a.X(51)} ${a.Y(26)})`}>
                            <path d="M-31 -32V23Q-31 28-26 28H26Q31 28 31 23V-32" fill="#e3f6ff" stroke={C.ink} strokeWidth={1.6} />
                            <path d="M-30 -16Q0 -12 30 -16V22Q30 27 25 27H-25Q-30 27-30 22Z" fill={C.curve} opacity={0.12 + s/260} />
                            {cVal > 0 && <SalCristal x={0} y={26 - Math.sqrt(cVal)*2.2} w={Math.sqrt(cVal)*5.5} />}
                          </g>
                        </g>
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
                    );
                  }}
                </Ejes>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
