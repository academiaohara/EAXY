"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "./movimiento";
import { Arrow } from "./fuerzas";

/** Física y Química 2.º ESO · 07 Las fuerzas · 2. Peso, masa y gravedad. */

export const G_EARTH = 9.8;
export const G_MOON = 1.6;
export const TARGET_MOON = 16;

/** Reto: cargar la mochila hasta que en la Luna pese 16 N. */
const equipment = [
  { name: "Radio", kg: 1, icon: "M5 10 H23 V30 H5 Z M9 10 V2 M9 15 H19 M9 19 H19 M9 25 H12" },
  { name: "Agua", kg: 2, icon: "M10 3 H18 V8 L22 13 V30 H6 V13 L10 8 Z M10 8 H18 M6 18 H22 M6 24 H22" },
  { name: "Botiquín", kg: 3, icon: "M2 10 H26 V29 H2 Z M9 10 V5 H19 V10 M9 19 H19 M14 14 V24" },
  { name: "Batería", kg: 4, icon: "M6 7 H22 V30 H6 Z M11 7 V3 H17 V7 M10 14 H18 M14 10 V18 M10 24 H18" },
  { name: "Muestras", kg: 5, icon: "M2 27 L6 16 L13 13 L19 18 L23 17 L27 27 Z M6 16 L12 21 L19 18 M12 21 L10 27" },
  { name: "Cámara", kg: 5, icon: "M1 10 H8 L10 6 H18 L20 10 H27 V28 H1 Z M20 19 A6 6 0 1 1 8 19 A6 6 0 1 1 20 19 Z" },
];
type State = { packed: boolean[]; checked: boolean };
const INITIAL: State = { packed: equipment.map((item) => item.kg === 2), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State> & { mass?: number };
  if (Array.isArray(s.packed) && s.packed.length === equipment.length && s.packed.every((v) => typeof v === "boolean")) {
    return { packed: s.packed, checked: s.checked === true };
  }
  // Recuperar la masa de una partida anterior eligiendo primero las piezas más pesadas.
  const packed = equipment.map(() => false);
  let remaining = typeof s.mass === "number" && Number.isInteger(s.mass) && s.mass >= 0 && s.mass <= 20 ? s.mass : 2;
  for (let i = equipment.length - 1; i >= 0; i--) {
    if (equipment[i].kg <= remaining) {
      packed[i] = true;
      remaining -= equipment[i].kg;
    }
  }
  return { packed, checked: s.checked === true };
};

/** Peso en newtons, redondeado a décimas para evitar arrastres de coma flotante. */
export const weight = (m: number, g: number) => Math.round(m * g * 10) / 10;

export function checkBackpack(mass: number) {
  const moon = weight(mass, G_MOON);
  if (moon === TARGET_MOON)
    return { ok: true, message: `Conseguido: 10 kg en la Luna pesan 1,6 · 10 = 16 N. En la Tierra, la misma mochila pesa ${num(weight(10, G_EARTH))} N.` };
  return { ok: false, message: `Con ${mass} kg, en la Luna marca ${num(moon)} N; tiene que marcar 16 N. Recuerda: P = m · g, con g = 1,6 N/kg en la Luna.` };
}

/** Dinamómetro realista: muelle helicoidal dentro de un cilindro graduado con aguja y mochila colgada. */
function Dynamometer({
  x,
  weightN,
  title,
  subtitle,
  massLabel,
  max,
  color,
  yOffset = 0,
}: {
  x: number;
  weightN: number;
  title: string;
  subtitle?: string;
  massLabel?: string;
  max: number;
  color: string;
  yOffset?: number;
}) {
  const frac = Math.max(0, Math.min(1, weightN / max));
  const tubeTop = 52 + yOffset;
  const tubeH = 82;
  const pointerY = tubeTop + 14 + frac * (tubeH - 28);
  const springCount = 7;
  const springCoils = Array.from({ length: springCount }, (_, i) => {
    const t = (i + 1) / (springCount + 1);
    const sy = tubeTop + 4 + t * (pointerY - (tubeTop + 4));
    return `${i % 2 ? x + 6 : x - 6},${sy.toFixed(1)}`;
  }).join(" L");
  const rodBottom = tubeTop + tubeH + 14 + frac * 18;
  const packY = rodBottom + 8;

  return (
    <g>
      {/* Cabecera superior */}
      <rect x={x - 68} y={10 + yOffset} width={136} height={subtitle ? 32 : 24} rx={8} fill="#fffef7" stroke={`${color}66`} />
      <text x={x} y={26 + yOffset} textAnchor="middle" fontSize={13} fontWeight={700} fill={color}>
        {title}
      </text>
      {subtitle && (
        <text x={x} y={39 + yOffset} textAnchor="middle" fontSize={11} fill={C.muted}>
          {subtitle}
        </text>
      )}

      {/* Anilla y soporte */}
      <g transform={`translate(${x - 57} ${tubeTop + 43})`}>
        {title.includes("Luna") ? (
          <>
            <circle r={22} fill="#e1e6ed" stroke="#68788f" strokeWidth={1.5} />
            <circle cx={-8} cy={-7} r={6} fill="#afbccc" />
            <circle cx={8} cy={-11} r={3} fill="#afbccc" />
            <circle cx={7} cy={8} r={7} fill="#c1ccda" />
            <circle cx={-10} cy={11} r={3} fill="#afbccc" />
          </>
        ) : (
          <>
            <circle r={22} fill="#a8dafa" stroke="#266897" strokeWidth={1.5} />
            <path d="M-20 -6 Q-18 -16 -7 -19 L-2 -15 L-5 -10 L-3 -7 L-10 -2 L-9 4 L-15 0 Z M-9 3 L0 5 L2 10 L-7 19 L-9 11 L-12 8 Z M3 -17 L11 -17 Q18 -12 20 -5 L13 -5 L10 -1 L16 4 L10 15 L5 10 L5 3 L0 -1 L4 -7 L9 -10 Z" fill="#30916f" />
          </>
        )}
      </g>
      <line x1={x - 22} x2={x + 22} y1={tubeTop - 5} y2={tubeTop - 5} stroke={C.ink} strokeWidth={2.5} strokeLinecap="round" />
      <circle cx={x} cy={tubeTop - 2} r={4} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />

      {/* Tubo transparente con muelle interior y escala */}
      <rect x={x - 16} y={tubeTop} width={32} height={tubeH} rx={7} fill="#fffef7" stroke={C.ink} strokeWidth={1.7} />
      <path d={`M${x},${tubeTop + 4} L${springCoils} L${x},${pointerY}`} stroke={C.muted} strokeWidth={1.4} fill="none" />
      {[0, 1, 2, 3, 4, 5].map((k) => {
        const ty = tubeTop + 14 + (k / 5) * (tubeH - 28);
        return (
          <g key={k}>
            <line x1={x - 15} x2={x - 8} y1={ty} y2={ty} stroke={C.ink} strokeWidth={1.2} />
            {(k === 0 || k === 5) && <text x={x + 23} y={ty + 4} fontSize={12} fill={C.muted}>{k === 0 ? 0 : max} N</text>}
          </g>
        );
      })}
      {/* Aguja indicadora */}
      <line x1={x - 11} x2={x + 14} y1={pointerY} y2={pointerY} stroke={color} strokeWidth={3.2} strokeLinecap="round" />

      {/* Varilla y gancho */}
      <line x1={x} x2={x} y1={pointerY + 2} y2={tubeTop + tubeH} stroke={C.ink} strokeWidth={1.8} />
      <line x1={x} x2={x} y1={tubeTop + tubeH} y2={rodBottom} stroke={C.ink} strokeWidth={1.8} />
      <path d={`M${x},${rodBottom} v4 a4,4 0 1,1 -5,3`} stroke={C.ink} strokeWidth={1.6} fill="none" />

      {/* Mochila */}
      <path d={`M${x - 10},${packY + 3} v-4 a10,7 0 0,1 20,0 v4`} fill="none" stroke={C.ink} strokeWidth={1.8} />
      <rect x={x - 24} y={packY} width={48} height={46} rx={10} fill="#f7dfbd" stroke={C.ink} strokeWidth={1.6} />
      <path d={`M${x - 24},${packY + 13} q24,8 48,0`} fill="none" stroke={`${C.secant}aa`} strokeWidth={1.4} />
      <rect x={x - 16} y={packY + 20} width={32} height={20} rx={5} fill="#fffef7" stroke={`${C.secant}bb`} strokeWidth={1.2} />
      {massLabel && (
        <text x={x} y={packY + 34} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
          {massLabel}
        </text>
      )}

      {/* Lectura de peso */}
      <rect x={x - 46} y={232} width={92} height={28} rx={7} fill="#fffef7" stroke={color} strokeWidth={1.6} />
      <text x={x} y={251} textAnchor="middle" fontSize={14} fontWeight={700} fill={color}>
        {`P = ${num(weightN)} N`}
      </text>
    </g>
  );
}

export default function L31Peso() {
  const [state, setState] = useNotebookState("fq2-31", INITIAL, validate);
  const mass = equipment.reduce((sum, item, i) => sum + (state.packed[i] ? item.kg : 0), 0);
  const result = state.checked ? checkBackpack(mass) : null;

  const pages: NotebookPage[] = [
    {
      title: "Masa y peso",
      beats: 2,
      tutor: {
        say: ["La masa es la cantidad de materia; el peso es la fuerza con que un astro atrae esa masa."],
        doubts: [{ id: "kilos", label: "¿Peso 50 kilos?", message: "En el lenguaje de la calle sí, pero en física 50 kg es tu masa. Tu peso en la Tierra es 490 N." }],
      },
    },
    {
      title: "En otros astros",
      beats: 2,
      tutor: {
        say: ["La masa no cambia al viajar; el peso depende de la gravedad de cada astro."],
        doubts: [{ id: "cero", label: "¿En el espacio no pesas nada?", message: "Lejos de todo astro, el peso sería casi cero, pero la masa sigue siendo la misma." }],
      },
    },
    {
      title: "Carga la mochila",
      done: result?.ok === true,
      tutor: {
        say: ["Carga la mochila de un astronauta para que en la Luna el dinamómetro marque 16 N."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "En la Luna cada kilogramo pesa 1,6 N. ¿Cuántos kilos hacen 16 N?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-31" title="Peso, masa y gravedad" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; dos magnitudes distintas">Masa y peso</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="P = m \cdot g" />
                    <p>La masa se mide en kilogramos y el peso, como toda fuerza, en newtons. En la Tierra, g = 9,8 N/kg.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="P = 50\ \text{kg} \cdot 9{,}8\ \text{N/kg} = 490\ \text{N}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dinamómetro con una masa colgada en la Tierra">
                    {/* Suelo terrestre */}
                    <path d="M24,288 q110,-16 220,0 t212,0 V308 H24 z" fill="#e7f5ec" stroke={`${C.tangent}77`} strokeWidth={1.4} />
                    <Dynamometer
                      x={142}
                      weightN={beat >= 1 ? 490 : 0}
                      title="En la Tierra"
                      subtitle="g = 9,8 N/kg"
                      massLabel={beat >= 1 ? "50 kg" : "0 kg"}
                      max={500}
                      color={C.curve}
                    />
                    {beat >= 1 && <Arrow x1={206} y1={174} x2={206} y2={242} color={C.derivative} label="P (peso)" labelSide="right" />}

                    <rect x={274} y={54} width={184} height={114} rx={10} fill="#fffef7" stroke={`${C.ink}33`} />
                    <text x={366} y={80} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.ink}>
                      Masa ≠ Peso
                    </text>
                    <text x={288} y={108} fontSize={12} fontWeight={600} fill={C.secant}>
                      {beat >= 1 ? "m = 50 kg (materia)" : "m en kg (báscula)"}
                    </text>
                    <text x={288} y={130} fontSize={12} fontWeight={600} fill={C.curve}>
                      {beat >= 1 ? "P = 490 N (fuerza)" : "P en N (dinamómetro)"}
                    </text>
                    <text x={288} y={152} fontSize={11} fill={C.muted}>
                      Apunta hacia la Tierra
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; misma masa, otro peso">En otros astros</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una mochila de 5 kg pesa 49 N en la Tierra.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En la Luna, con g = 1,6 N/kg, la misma mochila pesa 8 N. Sigue teniendo 5 kg.</p>
                    <Note tone="blue">Marte: g = 3,7 N/kg. Júpiter: g ≈ 24,8 N/kg.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La misma mochila en la Tierra y en la Luna">
                    {/* Panel Tierra */}
                    <rect x={20} y={6} width={206} height={260} rx={12} fill="#f6fbff" stroke={`${C.curve}44`} />
                    <Dynamometer x={123} weightN={49} title="Tierra" subtitle="g = 9,8 N/kg" massLabel="5 kg" max={60} color={C.curve} />

                    {/* Panel Luna */}
                    <g opacity={beat >= 1 ? 1 : 0.22}>
                      <rect x={254} y={6} width={206} height={260} rx={12} fill="#f8fafc" stroke={`${C.derivative}44`} />
                      <circle cx={434} cy={30} r={12} fill="#f7e9b5" stroke={C.secant} strokeWidth={1.2} />
                      <circle cx={440} cy={26} r={10} fill="#f8fafc" />
                      <Dynamometer x={354} weightN={8} title="Luna" subtitle="g = 1,6 N/kg" massLabel="5 kg" max={60} color={C.derivative} />
                    </g>

                    {beat >= 1 && (
                      <g>
                        <rect x={68} y={276} width={344} height={28} rx={14} fill="#eef5fc" stroke={`${C.curve}55`} />
                        <text x={240} y={294} textAnchor="middle" fontSize={13} fill={C.ink}>
                          Misma masa (5 kg), distinto peso (49 N vs. 8 N)
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Carga la mochila</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un astronauta quiere llevar en la Luna una mochila que pese 16 N. ¿Cuánta masa tiene que meter?</p>
                <p className="nb-caption">Pulsa cada objeto para guardarlo o sacarlo. Los dinamómetros se han puesto a cero con la mochila vacía.</p>
                <div data-notebook-interactive style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
                  {equipment.map((item, i) => (
                    <button key={item.name} type="button" aria-pressed={state.packed[i]}
                      onClick={() => setState((s) => ({ packed: s.packed.map((p, j) => j === i ? !p : p), checked: false }))}
                      style={{ cursor: "pointer", borderRadius: 9, padding: 5, fontSize: "0.78em", color: C.ink,
                        border: `1.5px solid ${state.packed[i] ? C.tangent : "#bdcbd9"}`, background: state.packed[i] ? "#e5f6ef" : "#f7fafc" }}>
                      <svg width={38} height={38} viewBox="0 0 30 34" style={{ margin: "auto", display: "block" }} aria-hidden="true">
                        <path d={item.icon} fill={state.packed[i] ? "#a7e4c9" : "#d4e6fb"} stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round" />
                      </svg>
                      {item.name}<br />{state.packed[i] ? "✓ " : ""}{item.kg} kg
                    </button>
                  ))}
                </div>
                <p role="status" className="nb-caption">Masa del equipo · {mass} kg</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: masa de la mochila para que pese 16 newtons en la Luna">
                  <Dynamometer
                    x={124}
                    weightN={weight(mass, G_EARTH)}
                    title="Tierra"
                    subtitle="g = 9,8 N/kg"
                    massLabel={`${mass} kg`}
                    max={200}
                    color={C.curve}
                    yOffset={-4}
                  />
                  <line x1={232} x2={232} y1={14} y2={260} stroke={C.muted} strokeDasharray="4 4" strokeOpacity={0.45} />
                  <Dynamometer
                    x={340}
                    weightN={weight(mass, G_MOON)}
                    title="Luna"
                    subtitle="g = 1,6 N/kg"
                    massLabel={`${mass} kg`}
                    max={200}
                    color={solved ? C.tangent : C.derivative}
                    yOffset={-4}
                  />
                  <text x={232} y={294} textAnchor="middle" fill={C.ink} fontSize={15}>Misma carga · {mass} kg</text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
