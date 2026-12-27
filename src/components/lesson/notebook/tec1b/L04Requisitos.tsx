"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, DimLine, ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Caja, sag } from "./proyecto";

/** Tecnología e Ingeniería I · 01 Proyectos · 4. Especificaciones y requisitos técnicos. */

/** Largo de la placa (cm), inclinación (°) y grosor (mm). */
export const LENGTHS = [22, 26, 30] as const;
export const ANGLES = [20, 30, 40] as const;
export const THICK = [1, 2, 3] as const;
export const REQ = { height: 12, angle: 35, sag: 3, mass: 700 } as const;
export const FORCE = 78.4;
const WIDTH = 22;
export type Stand = { len: number; ang: number; thick: number };
/** Medidas del soporte: placa de aluminio de 22 cm de ancho y una pata que pesa la mitad que la placa. */
export function measure(s: Stand) {
  const L = LENGTHS[s.len];
  const t = THICK[s.thick];
  return {
    height: L * Math.sin((ANGLES[s.ang] * Math.PI) / 180),
    sag: sag(FORCE, L * 10, 70000, (WIDTH * 10 * t ** 3) / 12),
    mass: 1.5 * 2.7 * L * WIDTH * (t / 10),
  };
}

export function checkStand(s: Stand) {
  const m = measure(s);
  if (ANGLES[s.ang] > REQ.angle) return { ok: false, message: `Con ${ANGLES[s.ang]}° el portátil resbala. El requisito pone el máximo en 35°.` };
  if (m.height < REQ.height) return { ok: false, message: `La pantalla sube ${n(m.height, 1)} cm y hacen falta 12. Depende del largo de la placa y de su inclinación.` };
  if (m.sag > REQ.sag) return { ok: false, message: `Con 78,4 N la placa se hunde ${n(m.sag, 1)} mm, más de los 3 permitidos.` };
  if (m.mass > REQ.mass) return { ok: false, message: `La balanza marca ${n(m.mass, 0)} g y el máximo es 700 g.` };
  return { ok: true, message: `Sube ${n(m.height, 1)} cm, se hunde ${n(m.sag, 1)} mm y pesa ${n(m.mass, 0)} g. Cumple los cuatro requisitos y se puede demostrar midiendo.` };
}

type State = Stand & { checked: boolean };
const INITIAL: State = { len: 0, ang: 0, thick: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { len: index(s.len, 3, 0), ang: index(s.ang, 3, 0), thick: index(s.thick, 3, 0), checked: s.checked === true };
};

function KindsScene({ beat }: { beat: number }) {
  const cols = [
    ["funcional", "qué hace", ["sostener el portátil", "plegarse"], "blue"],
    ["no funcional", "cómo es", ["masa y tamaño", "duración"], "accent"],
    ["restricción", "qué lo limita", ["25 €", "entrega en mayo"], "warn"],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Requisitos funcionales y no funcionales de un soporte" : "Requisitos y restricciones de un soporte"}>
      {() => (
        <>
          {cols.slice(0, beat === 0 ? 2 : 3).map(([a, b, items, tone], k) => (
            <g key={a}>
              <Caja x={16} y={18 + k * 100} w={156} h={78} text={a} sub={b} tone={tone} size={18} />
              {items.map((t, i) => (
                <T key={t} x={196} y={50 + k * 100 + i * 28} size={18} bold anchor="start">
                  {t}
                </T>
              ))}
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function MeasurableScene({ beat }: { beat: number }) {
  const parts = [
    ["masa", "magnitud", "blue"],
    ["≤ 700 g", "límite", "accent"],
    ["balanza", "ensayo", "ok"],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "«Ligero» no se puede comprobar" : "Masa de 700 g como máximo, medida en la balanza"}>
      {() => (
        <>
          <Caja x={150} y={34} w={180} h={56} text="«que sea ligero»" tone="warn" size={20} />
          {beat === 0 ? (
            <T x={240} y={130} size={18} bold color={TPAL.warn}>
              ¿ligero para quién?
            </T>
          ) : (
            <g>
              <Flecha x1={240} y1={100} x2={240} y2={142} width={2.8} head={7} />
              {parts.map(([a, b, tone], k) => (
                <g key={a}>
                  <Caja x={24 + k * 148} y={156} w={136} h={60} text={a} tone={tone} size={21} />
                  <T x={92 + k * 148} y={242} size={17} bold color={TPAL.muted}>
                    {b}
                  </T>
                </g>
              ))}
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function WeightScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Ocho kilos sobre el soporte" : "Los ocho kilos empujan con 78,4 newtons"}>
      {() => (
        <>
          <rect x={90} y={206} width={240} height={12} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
          <path d="M104,218 L92,262 H116 Z M316,218 L304,262 H328 Z" fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round" />
          <path d="M60,264 H360" stroke={TPAL.ink} strokeWidth={2.4} />
          <path d="M172,206 L182,132 H238 L248,206 Z" fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={2.4} strokeLinejoin="round" />
          <circle cx={210} cy={120} r={11} fill="none" stroke={TPAL.copperDark} strokeWidth={4} />
          <T x={210} y={180} size={22} bold color={TPAL.copperDark}>
            8 kg
          </T>
          {beat >= 1 && (
            <g>
              <ForceArrow x1={392} y1={110} x2={392} y2={214} color={TPAL.warn} width={5} />
              <T x={392} y={96} size={22} bold color={TPAL.warn}>
                78,4 N
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function StandScene({ state, onChange }: { state: State; onChange: (s: Stand) => void }) {
  const { checked } = state;
  const s: Stand = { len: state.len, ang: state.ang, thick: state.thick };
  const m = measure(s);
  const ok = checked && checkStand(s).ok;
  const k = 5.6;
  const rad = (ANGLES[s.ang] * Math.PI) / 180;
  const x0 = 30;
  const y0 = 238;
  const L = LENGTHS[s.len] * k;
  const x1 = q(x0 + L * Math.cos(rad));
  const y1 = q(y0 - L * Math.sin(rad));
  const t = 2 + THICK[s.thick] * 1.8;
  return (
    <Lienzo label={`Soporte con placa de ${LENGTHS[s.len]} cm, ${ANGLES[s.ang]} grados y ${THICK[s.thick]} mm de grosor`}>
      {() => (
        <>
          <Caption x={12} y={26} text="El soporte, de lado" />
          <path d="M8,242 H238" stroke={TPAL.woodStroke} strokeWidth={5} />
          <g transform={`rotate(${-ANGLES[s.ang]} ${x0} ${y0})`}>
            <rect x={x0} y={q(y0 - t)} width={q(L)} height={q(t)} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.4} />
            <path d={`M${x0 + 2},${q(y0 - t)} v-14`} stroke={TPAL.steelStroke} strokeWidth={3} />
            <rect x={x0 + 5} y={q(y0 - t - 9)} width={140} height={9} rx={3} fill={TPAL.blueprint} stroke={TPAL.blueprintDark} strokeWidth={1.4} />
            <path d={`M${x0 + 143},${q(y0 - t - 8)} l18,-74`} stroke={TPAL.blueprintDark} strokeWidth={5} strokeLinecap="round" />
          </g>
          <path d={`M${x1},${y1} V${y0}`} stroke={TPAL.steelStroke} strokeWidth={4} strokeLinecap="round" />
          <DimLine x1={x1} y1={y0} x2={x1} y2={y1} offset={30} label={checked ? `${n(m.height, 1)} cm` : "altura"} />
          {checked && <Badge x={123} y={290} text={ok ? "cumple el pliego" : "no cumple"} tone={ok ? "ok" : "warn"} />}
          <Fila y={26} title="Largo de la placa" name="largo" options={LENGTHS.map((v) => `${v} cm`)} active={s.len} onPick={(len) => onChange({ ...s, len })} />
          <Fila y={74} title="Inclinación" name="inclinación" options={ANGLES.map((v) => `${v}°`)} active={s.ang} onPick={(ang) => onChange({ ...s, ang })} />
          <Fila y={122} title="Grosor del aluminio" name="grosor" options={THICK.map((v) => `${v} mm`)} active={s.thick} onPick={(thick) => onChange({ ...s, thick })} />
          <Caption x={256} y={176} text="Ensayos" />
          <SpecRow x={256} y={184} w={206} label="sube 12 cm o más" value={checked ? `${n(m.height, 1)} cm` : "sin medir"} status={mark(checked, m.height >= REQ.height)} />
          <SpecRow x={256} y={211} w={206} label="inclinación hasta 35°" value={checked ? `${ANGLES[s.ang]}°` : "sin medir"} status={mark(checked, ANGLES[s.ang] <= REQ.angle)} />
          <SpecRow x={256} y={238} w={206} label="con 78,4 N; hasta 3 mm" value={checked ? `${n(m.sag, 1)} mm` : "sin medir"} status={mark(checked, m.sag <= REQ.sag)} />
          <SpecRow x={256} y={265} w={206} label="masa hasta 700 g" value={checked ? `${n(m.mass, 0)} g` : "sin medir"} status={mark(checked, m.mass <= REQ.mass)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L04Requisitos() {
  const [state, setState] = useNotebookState("tec1b-04", INITIAL, validate);
  const result = state.checked ? checkStand(state) : null;
  const pages: NotebookPage[] = [
    { title: "Qué hace y cómo es", beats: 2, tutor: { say: ["Si empieza por un verbo de acción, como sostener o plegarse, suele ser funcional."] } },
    { title: "Un requisito que se puede medir", beats: 2, tutor: { say: ["Dos personas distintas tienen que llegar a la misma respuesta al comprobarlo."], doubts: [{ id: "acept", label: "¿Qué es un criterio de aceptación?", message: "Es la regla que dice cuándo se da por bueno un requisito. Por ejemplo, que la balanza marque 700 g o menos." }] } },
    { title: "De kilos a newtons", beats: 2, tutor: { say: ["El kilo mide masa. Lo que dobla la placa es una fuerza, en newtons."] } },
    { title: "Cumple los cuatro", done: result?.ok === true, tutor: { say: ["Al mejorar un requisito puedes estropear otro. Prueba y mira los cuatro."], doubts: [{ id: "pista", label: "Dame una pista", message: "La altura es el largo por el seno del ángulo. Con 30° se reduce a la mitad del largo. Una placa larga se hunde y pesa más." }] } },
  ];
  return (
    <Notebook lessonId="tec1b-04" title="Especificaciones y requisitos" level="Tecnología e Ingeniería I; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; requisitos"
              title="Qué hace y cómo es"
              beat={beat}
              steps={[
                <p key="a">Un <strong>requisito funcional</strong> dice qué hace el producto. Uno <strong>no funcional</strong> dice cómo tiene que ser.</p>,
                <p key="b">Una <strong>restricción</strong> es un límite que viene de fuera: dinero, plazo o normativa.</p>,
              ]}
            >
              <KindsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; especificaciones"
              title="Un requisito que se puede medir"
              beat={beat}
              steps={[
                <p key="a">«Ligero», «resistente» o «cómodo» son preferencias. Cada persona las entiende de una manera.</p>,
                <p key="b">Una <strong>especificación</strong> tiene tres partes: la magnitud, el límite y el ensayo con el que se comprueba.</p>,
              ]}
            >
              <MeasurableScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; cargas"
              title="De kilos a newtons"
              beat={beat}
              steps={[
                <p key="a">El soporte tiene que aguantar 8&nbsp;kg. Eso es una masa, y para calcular hace falta la fuerza.</p>,
                <div key="b">
                  <Formula tex={String.raw`F = m \cdot g = 8 \cdot 9{,}8 = 78{,}4\ \text{N}`} />
                  <Note tone="blue">El requisito queda así: con 78,4 N, la placa se hunde 3 mm como máximo.</Note>
                </div>,
              ]}
            >
              <WeightScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="un soporte de portátil"
            title="Cumple los cuatro"
            lead={<>Diseña el soporte con una placa de aluminio. Tiene que cumplir los cuatro requisitos a la vez.</>}
            hint="Cambia el largo, la inclinación y el grosor. Después ensaya y mira qué falla."
            action="Ensayar el soporte"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <StandScene state={state} onChange={(s) => setState({ ...s, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
