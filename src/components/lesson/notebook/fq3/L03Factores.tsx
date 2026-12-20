"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { arrowHeadPath, C, curvedArrow } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { decimalNumber } from "../format";
import { Pieza, Coche, Cronometro, Regla } from "./instrumentos";

/** Física y Química 3.º ESO · 01 El trabajo científico · 3. Factores de conversión. */

/** Reto: pasar 72 km/h a m/s girando los factores 1000 m / 1 km y 1 h / 3600 s. */
type State = { f1: boolean; f2: boolean; checked: boolean };
const INITIAL: State = { f1: false, f2: false, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { f1: s.f1 === true, f2: s.f2 === true, checked: s.checked === true };
};

/** Resultado numérico de 72 km/h por los dos factores, según su orientación. */
export const convert = (f1: boolean, f2: boolean) => (72 * (f1 ? 1000 : 1) * (f2 ? 1 : 3600)) / ((f1 ? 1 : 1000) * (f2 ? 3600 : 1));

/** Número con espacios cada tres cifras (enteros grandes) o coma decimal. */
export const fmt = (v: number) =>
  v >= 10000 && Number.isInteger(v) ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, " ") : decimalNumber(v, 5).plain;

export function checkFactors(f1: boolean, f2: boolean) {
  if (f1 && f2) return { ok: true, message: "Conseguido: 72 km/h · (1000 m / 1 km) · (1 h / 3600 s) = 20 m/s. Se cancelan los km y las horas." };
  const notes = [
    !f1 && "Los km no se cancelan: en el primer factor, «km» tiene que ir abajo.",
    !f2 && "Las horas no se cancelan: en el segundo factor, «h» tiene que ir arriba.",
  ].filter(Boolean);
  return { ok: false, message: notes.join(" ") };
}

type Term = { n: string; u: string; cut?: boolean };

/** Término con la unidad tachada en diagonal si se cancela. */
function TermText({ x, y, t, color = C.ink }: { x: number; y: number; t: Term; color?: string }) {
  const unitShift = t.n ? t.n.length * 4.4 + 4 : 0;
  const cx = x + unitShift;
  const half = Math.max(9, t.u.length * 5.2);
  return (
    <g pointerEvents="none">
      <text x={x} y={y} textAnchor="middle" fontSize={17} fontWeight={600} fill={color}>
        {t.n && `${t.n} `}
        <tspan fill={t.cut ? C.muted : color}>{t.u}</tspan>
      </text>
      {t.cut && <line x1={cx - half} y1={y + 3} x2={cx + half} y2={y - 12} stroke={C.derivative} strokeWidth={2} strokeLinecap="round" />}
    </g>
  );
}

/** Fracción centrada en x, con la raya en y y tarjeta opcional. */
function Frac({
  x,
  y,
  top,
  bottom,
  color,
  w = 88,
  card = false,
}: {
  x: number;
  y: number;
  top: Term;
  bottom: Term;
  color?: string;
  w?: number;
  card?: boolean;
}) {
  const c = color ?? C.ink;
  return (
    <g pointerEvents="none">
      {card && <rect x={x - w / 2 - 6} y={y - 36} width={w + 12} height={72} rx={9} fill={`${c}0e`} stroke={c} strokeOpacity={0.4} strokeWidth={1.3} />}
      <TermText x={x} y={y - 10} t={top} color={c} />
      <line x1={x - w / 2} x2={x + w / 2} y1={y} y2={y} stroke={c} strokeWidth={1.7} strokeLinecap="round" />
      <TermText x={x} y={y + 23} t={bottom} color={c} />
    </g>
  );
}



export default function L03Factores() {
  const [state, setState] = useNotebookState("fq3-03", INITIAL, validate);
  const result = state.checked ? checkFactors(state.f1, state.f2) : null;
  const solved = result?.ok === true;
  const { f1, f2 } = state;
  const v = convert(f1, f2);
  const unitsText = f1 ? (f2 ? "m/s" : "m · s/h²") : (f2 ? "km²/(m · s)" : "km² · s/(m · h²)");

  const pages: NotebookPage[] = [
    {
      title: "Un factor que vale 1",
      beats: 2,
      tutor: {
        say: ["Un factor de conversión es una fracción con la misma cantidad arriba y abajo, en unidades distintas: vale 1."],
        doubts: [{ id: "orden", label: "¿Cómo sé qué va arriba?", message: "La unidad que quieres eliminar tiene que quedar en el lado contrario al que está, para que se cancele." }],
      },
    },
    {
      title: "Encadenar factores",
      beats: 2,
      tutor: {
        say: ["Se pueden poner varios factores seguidos hasta llegar a la unidad que buscas."],
        doubts: [{ id: "cuadrado", label: "¿Y con m² o m³?", message: "El factor se eleva también: 1 m² = (100 cm)² = 10 000 cm²." }],
      },
    },
    {
      title: "Gira los factores",
      done: solved,
      tutor: {
        say: ["Pasa 72 km/h a m/s. Gira cada factor para que se cancelen los km y las horas."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Los km están arriba en 72 km/h: en el factor tienen que ir abajo. Las horas están abajo: en el factor, arriba." }],
      },
    },
  ];

  const step1Arrow = curvedArrow(166, 62, 186, 48, 206, 62, { size: 6 });
  const step2Arrow = curvedArrow(294, 62, 314, 48, 334, 62, { size: 6 });

  return (
    <Notebook lessonId="fq3-03" title="Factores de conversión" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; multiplicar por 1">Un factor que vale 1</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>1000 m y 1 km son la misma longitud, así que su cociente vale 1. Multiplicar por él no cambia la cantidad, solo la unidad.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La unidad de partida queda arriba y abajo, y se cancela:</p>
                    <Formula tex="5\ \text{km} \cdot \dfrac{1000\ \text{m}}{1\ \text{km}} = 5000\ \text{m}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Factor de conversión de kilómetros a metros">
                    {/* Equivalencia visual */}
                    <g pointerEvents="none">
                      <rect x={22} y={20} width={436} height={116} rx={10} fill="#fffef7" stroke="#264e822e" strokeWidth={1.3} />
                      <Regla x={62} y={76} w={60} h={45} />
                      <text x={174} y={50} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.curve}>
                        1 km
                      </text>
                      <rect x={110} y={58} width={128} height={12} rx={4} fill={`${C.curve}30`} stroke={C.curve} strokeWidth={1.4} />
                      <rect x={110} y={78} width={128} height={12} rx={4} fill={`${C.tangent}30`} stroke={C.tangent} strokeWidth={1.4} />
                      <text x={174} y={108} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.tangent}>
                        1000 m
                      </text>

                      <line x1={250} y1={74} x2={278} y2={74} stroke={C.ink} strokeWidth={1.6} />
                      <path d={arrowHeadPath(250, 74, 282, 74, 7)} fill={C.ink} />
                      <Frac x={342} y={74} top={{ n: "1000", u: "m" }} bottom={{ n: "1", u: "km" }} w={84} color={C.curve} card />
                      <rect x={402} y={58} width={44} height={32} rx={16} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={1.4} />
                      <text x={424} y={79} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.tangent}>
                        = 1
                      </text>
                    </g>

                    {/* Ejemplo con cancelación */}
                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <rect x={22} y={162} width={436} height={134} rx={10} fill={`${C.tangent}0b`} stroke={C.tangent} strokeOpacity={0.35} strokeWidth={1.3} />
                        <TermText x={82} y={224} t={{ n: "5", u: "km", cut: true }} />
                        <text x={130} y={224} fontSize={18} fill={C.ink}>
                          ·
                        </text>
                        <Frac x={200} y={216} top={{ n: "1000", u: "m" }} bottom={{ n: "1", u: "km", cut: true }} w={86} color={C.curve} card />
                        <path d="M90,238 Q154,274 210,248" fill="none" stroke={C.derivative} strokeOpacity={0.6} strokeDasharray="3 3" strokeWidth={1.4} />
                        <text x={150} y={278} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                          se cancelan km
                        </text>
                        <rect x={282} y={198} width={150} height={38} rx={19} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={1.5} />
                        <text x={357} y={223} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.tangent}>
                          = 5000 m
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; uno detrás de otro">Encadenar factores</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>¿Cuántos segundos hay en 2 días? De días a horas, y de horas a segundos:</p>
                    <Formula tex="2\ \text{d} \cdot \dfrac{24\ \text{h}}{1\ \text{d}} \cdot \dfrac{3600\ \text{s}}{1\ \text{h}} = 172\,800\ \text{s}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Comprueba siempre que las unidades que quedan son las que buscabas.</p>
                    <Note tone="blue">1 g/cm³ = 1000 kg/m³ · 1 kWh = 3 600 000 J</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cadena de dos factores de conversión">
                    {/* Esquema de cadena */}
                    <g pointerEvents="none">
                      <rect x={22} y={20} width={436} height={88} rx={10} fill="#fffef7" stroke="#264e822e" strokeWidth={1.3} />
                      <Cronometro x={56} y={64} w={46} />
                      <rect x={100} y={48} width={62} height={30} rx={15} fill={`${C.ink}0d`} stroke={C.ink} strokeOpacity={0.3} />
                      <text x={131} y={68} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                        días
                      </text>
                      <path d={step1Arrow.arc} fill="none" stroke={C.curve} strokeWidth={1.5} />
                      <path d={step1Arrow.head} fill={C.curve} />
                      <text x={186} y={42} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.curve}>
                        × 24
                      </text>

                      <rect x={212} y={48} width={76} height={30} rx={15} fill={`${C.curve}18`} stroke={C.curve} strokeOpacity={0.5} />
                      <text x={250} y={68} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                        horas
                      </text>
                      <path d={step2Arrow.arc} fill="none" stroke={C.point} strokeWidth={1.5} />
                      <path d={step2Arrow.head} fill={C.point} />
                      <text x={314} y={42} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.point}>
                        × 3600
                      </text>

                      <rect x={340} y={48} width={96} height={30} rx={15} fill={`${C.tangent}1f`} stroke={C.tangent} strokeOpacity={0.6} />
                      <text x={388} y={68} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                        segundos
                      </text>
                    </g>

                    {/* Operación con tarjetas */}
                    <g pointerEvents="none">
                      <TermText x={64} y={182} t={{ n: "2", u: "d", cut: beat >= 1 }} />
                      <text x={106} y={182} fontSize={18} fill={C.ink}>
                        ·
                      </text>
                      <Frac x={176} y={174} top={{ n: "24", u: "h", cut: beat >= 1 }} bottom={{ n: "1", u: "d", cut: beat >= 1 }} w={84} color={C.curve} card />
                      <text x={246} y={182} fontSize={18} fill={C.ink}>
                        ·
                      </text>
                      <Frac x={326} y={174} top={{ n: "3600", u: "s" }} bottom={{ n: "1", u: "h", cut: beat >= 1 }} w={96} color={C.point} card />
                      {beat >= 1 && (
                        <>
                          <path d="M72,196 Q128,232 184,208" fill="none" stroke={C.derivative} strokeOpacity={0.55} strokeDasharray="3 3" strokeWidth={1.3} />
                          <path d="M188,150 Q258,120 334,190" fill="none" stroke={C.derivative} strokeOpacity={0.45} strokeDasharray="3 3" strokeWidth={1.3} />
                        </>
                      )}
                      <rect
                        x={120}
                        y={252}
                        width={240}
                        height={38}
                        rx={19}
                        fill={beat >= 1 ? `${C.tangent}20` : `${C.muted}14`}
                        stroke={beat >= 1 ? C.tangent : C.muted}
                        strokeWidth={1.4}
                      />
                      <text x={240} y={277} textAnchor="middle" fontSize={17} fontWeight={700} fill={beat >= 1 ? C.tangent : C.muted}>
                        {beat >= 1 ? "= 172 800 s" : "= ? s"}
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Gira los factores</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un coche va a 72 km/h. Para pasarlo a m/s tienes dos factores, pero están del revés. Gíralos para que se cancelen las unidades que sobran.</p>
                <p className="nb-caption">Pulsa una tarjeta para darle la vuelta. Observa qué unidades se tachan y cuáles quedan en el resultado.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: orientar dos factores de conversión para pasar 72 km/h a m/s">
                  {/* Banda superior con coche */}
                  <g pointerEvents="none">
                    <line x1={34} y1={66} x2={198} y2={66} stroke={C.muted} strokeOpacity={0.4} strokeDasharray="6 4" strokeWidth={1.5} />
                    <Coche x={112} y={44} w={84} h={48} />
                    <rect
                      x={216}
                      y={22}
                      width={234}
                      height={42}
                      rx={10}
                      fill={solved ? `${C.tangent}18` : `${C.curve}10`}
                      stroke={solved ? C.tangent : C.curve}
                      strokeOpacity={0.5}
                      strokeWidth={1.4}
                    />
                    <text x={333} y={48} textAnchor="middle" fontSize={15} fontWeight={600} fill={solved ? C.tangent : C.curve}>
                      {solved ? "72 km/h = 20 m/s" : "72 km/h  →  ? m/s"}
                    </text>
                  </g>

                  <Frac x={64} y={152} top={{ n: "72", u: "km", cut: f1 }} bottom={{ n: "", u: "h", cut: f2 }} w={66} />
                  <text x={112} y={160} fontSize={18} fill={C.ink} pointerEvents="none">
                    ·
                  </text>
                  <Frac x={178} y={152} top={f1 ? { n: "1000", u: "m" } : { n: "1", u: "km" }} bottom={f1 ? { n: "1", u: "km", cut: true } : { n: "1000", u: "m" }} color={f1 ? C.tangent : C.curve} w={86} card />
                  <text x={262} y={160} fontSize={18} fill={C.ink} pointerEvents="none">
                    ·
                  </text>
                  <Frac x={330} y={152} top={f2 ? { n: "1", u: "h", cut: true } : { n: "3600", u: "s" }} bottom={f2 ? { n: "3600", u: "s" } : { n: "1", u: "h" }} color={f2 ? C.tangent : C.derivative} w={92} card />

                  {(["f1", "f2"] as const).map((id, i) => {
                    const x = i ? 330 : 178;
                    const color = state[id] ? C.tangent : i ? C.derivative : C.curve;
                    return (
                      <Pieza key={id} label={i ? `Factor de horas: ${f2 ? "1 h" : "3600 s"} arriba` : `Factor de kilómetros: ${f1 ? "1000 m" : "1 km"} arriba`}
                        onPress={() => setState(s => ({ ...s, [id]: !s[id], checked: false }))}>
                        <rect x={x-56} y={109} width={112} height={118} rx={10} fill="transparent" />
                        <rect x={x-41} y={195} width={82} height={28} rx={14} fill={color} />
                        <path d={`M${x-17} 209 a7 7 0 1 0 -3 6 M${x-22} 209 h5 v-5`} fill="none" stroke="white" strokeWidth={1.7} />
                        <text x={x+10} y={214} textAnchor="middle" fill="white" fontWeight={700} fontSize={13}>Girar</text>
                      </Pieza>
                    );
                  })}

                  {/* Cápsula resultado */}
                  <g pointerEvents="none">
                    <rect
                      x={46}
                      y={248}
                      width={388}
                      height={44}
                      rx={22}
                      fill={solved ? `${C.tangent}20` : "#fffef7"}
                      stroke={solved ? C.tangent : "#264e8238"}
                      strokeWidth={1.5}
                    />
                    <text x={240} y={276} textAnchor="middle" fontSize={16.5} fontWeight={600} fill={solved ? C.tangent : C.ink}>
                      {`= ${fmt(v)} ${unitsText}`}
                    </text>
                  </g>

                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
