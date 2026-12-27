"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Buzzer, TechLamp } from "../tec1/circuitos";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Gnd, Npn, Res, ohms } from "../tec3/electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Pantalla, wavePath } from "./electronica";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 04 Electricidad y electrónica · 5. El transistor: ganancia y conmutación. */

export const VCC = 9;
export const BETA = 100;
/** Amplitud de la señal del micrófono en la base, en µA. */
export const SIGNAL = 5;
export const RB = [220_000, 470_000, 1_000_000, 2_200_000] as const;
export const RC = [1000, 2200, 4700, 10_000] as const;
/** Amplitud mínima a la salida, en V. */
export const GOAL = 1;
export type Amp = { rb: number; rc: number };
/** Corriente de base en reposo, en µA. */
export const biasOf = (a: Amp) => ((VCC - 0.7) / RB[a.rb]) * 1e6;
/** Tensión de colector para una corriente de base en µA, sin recortar. */
const ideal = (a: Amp, ib: number) => VCC - BETA * ib * 1e-6 * RC[a.rc];
export const restOf = (a: Amp) => Math.max(0.2, ideal(a, biasOf(a)));
export const swingOf = (a: Amp) => BETA * SIGNAL * 1e-6 * RC[a.rc];
/** Salida para el avance `u` de la señal de entrada, con los recortes de corte y saturación. */
export const outAt = (a: Amp, u: number) => Math.max(0.2, ideal(a, Math.max(0, biasOf(a) + SIGNAL * Math.sin(2 * Math.PI * u))));
const saturates = (a: Amp) => ideal(a, biasOf(a) + SIGNAL) < 0.2;
const cuts = (a: Amp) => biasOf(a) < SIGNAL;
const loud = (a: Amp) => swingOf(a) >= GOAL;

export function checkAmp(a: Amp) {
  if (cuts(a)) return { ok: false, message: `En reposo entran ${n(biasOf(a), 1)} µA en la base y la señal resta hasta ${SIGNAL}: el transistor llega a corte y la onda sale recortada por arriba. Baja la resistencia de base.` };
  if (saturates(a)) return { ok: false, message: `La salida choca con 0 V: el transistor se satura y la onda sale recortada por abajo. En reposo se queda en ${n(restOf(a), 1)} V; tendría que estar más alta.` };
  if (!loud(a)) return { ok: false, message: `El sonido es limpio, pero la onda solo mide ${n(swingOf(a), 1)} V. Con más resistencia en el colector, la misma corriente da más tensión.` };
  return { ok: true, message: `La salida descansa en ${n(restOf(a), 1)} V y oscila ${n(swingOf(a), 1)} V hacia cada lado sin recortarse.` };
}

type State = Amp & { checked: boolean };
const INITIAL: State = { rb: 0, rc: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { rb: index(s.rb, 4, 0), rc: index(s.rc, 4, 0), checked: s.checked === true };
};

function ZonesScene({ beat }: { beat: number }) {
  const zones = [
    { name: "corte", ib: "0 mA", ic: "0 mA", glow: 0, color: TPAL.warn },
    { name: "activa", ib: "0,5 mA", ic: "50 mA", glow: 0.35, color: TPAL.accent },
    { name: "saturación", ib: "3 mA", ic: "200 mA", glow: 1, color: TPAL.ok },
  ];
  return (
    <Lienzo label={["Transistor en corte, sin corriente", "En zona activa, el colector lleva cien veces la corriente de la base", "En saturación pasan los 200 miliamperios que pide la lámpara"][Math.min(beat, 2)]}>
      {() => (
        <>
          {zones.slice(0, beat + 1).map((z, k) => {
            const cx = 88 + k * 156;
            return (
              <g key={z.name}>
                <path d={`M${cx + 10},36 V142 M${cx + 10},196 V226 M${cx - 56},170 H${cx - 28}`} stroke={TPAL.ink} strokeWidth={2} />
                <TechLamp x={cx + 10} y={84} glow={z.glow} />
                <Npn x={cx} y={170} on={z.glow > 0} />
                <Gnd x={cx + 10} y={226} />
                <T x={cx - 28} y={156} size={14.5} bold anchor="end" color={TPAL.blueprint}>
                  {z.ib}
                </T>
                <T x={cx + 52} y={132} size={15} bold color={TPAL.warn}>
                  {z.ic}
                </T>
                <T x={cx + 4} y={272} size={19} bold color={z.color}>
                  {z.name}
                </T>
              </g>
            );
          })}
        </>
      )}
    </Lienzo>
  );
}

function ClipScene({ beat }: { beat: number }) {
  const mid = beat === 1 ? 1.4 : beat >= 2 ? 7.8 : 4.5;
  const amp = 3;
  const y = 210;
  return (
    <Lienzo label={["La salida oscila en el centro sin recortarse", "Con el reposo muy bajo, la onda se recorta en 0 voltios", "Con el reposo muy alto, la onda se recorta en 9 voltios"][Math.min(beat, 2)]}>
      {(id) => (
        <>
          <Pantalla id={`${id}-c`} x={96} y={46} w={320} h={180} zero={y}>
            <path d="M96,57 H416" stroke={TPAL.steelDark} strokeWidth={1.4} />
            <path d={`M96,${q(y - mid * 17)} H416`} stroke={TPAL.accent} strokeWidth={2} strokeDasharray="7 5" />
            <path d={wavePath((u) => Math.min(9, Math.max(0, mid + amp * Math.sin(4 * Math.PI * u))) * 17, 96, y, 320)} fill="none" stroke={beat === 0 ? TPAL.ok : TPAL.warn} strokeWidth={3.4} />
          </Pantalla>
          <T x={86} y={62} size={16} bold anchor="end">
            9 V
          </T>
          <T x={86} y={215} size={16} bold anchor="end">
            0 V
          </T>
          <T x={86} y={q(y - mid * 17 + 5 + (beat === 1 ? -4 : beat >= 2 ? 6 : 0))} size={15} bold anchor="end" color={TPAL.accent}>
            reposo
          </T>
          <T x={256} y={262} size={19} bold color={beat === 0 ? TPAL.ok : TPAL.warn}>
            {["sonido limpio", "se satura; suena roto", "llega a corte; suena roto"][Math.min(beat, 2)]}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function MarginScene({ beat }: { beat: number }) {
  const rows = [
    { b: 60, ic: beat >= 1 ? 360 : 120 },
    { b: 100, ic: beat >= 1 ? 600 : 200 },
    { b: 200, ic: beat >= 1 ? 1200 : 400 },
  ];
  const px = 0.24;
  return (
    <Lienzo label={beat === 0 ? "Con 2 miliamperios en la base, el transistor de ganancia 60 no llega a 200 miliamperios" : "Con 6 miliamperios en la base, los tres transistores se saturan"}>
      {() => (
        <>
          <T x={30} y={44} size={18} bold anchor="start" color={TPAL.blueprint}>
            {beat >= 1 ? "base; 6 mA" : "base; 2 mA"}
          </T>
          {rows.map((r, k) => {
            const y = 82 + k * 58;
            const ok = r.ic >= 200;
            return (
              <g key={r.b}>
                <T x={86} y={y + 23} size={17} bold anchor="end">
                  {`β = ${r.b}`}
                </T>
                <rect x={100} y={y} width={q(r.ic * px)} height={34} rx={3} fill={ok ? TPAL.okSoft : TPAL.warnSoft} stroke={ok ? TPAL.ok : TPAL.warn} strokeWidth={2.2} />
                <T x={108 + r.ic * px} y={y + 23} size={16} bold anchor="start" color={ok ? TPAL.ok : TPAL.warn}>
                  {`${r.ic} mA`}
                </T>
              </g>
            );
          })}
          <line x1={148} x2={148} y1={66} y2={246} stroke={TPAL.ink} strokeWidth={2.4} strokeDasharray="7 5" />
          <T x={148} y={270} size={17} bold>
            pide 200 mA
          </T>
        </>
      )}
    </Lienzo>
  );
}

function AmpScene({ state, onChange }: { state: State; onChange: (a: Amp) => void }) {
  const a: Amp = { rb: state.rb, rc: state.rc };
  const tested = state.checked;
  const res = checkAmp(a);
  const clean = !cuts(a) && !saturates(a);
  const t = useLiveClock(tested, 1);
  const px = 9.6;
  return (
    <Lienzo label={`Amplificador con resistencia de base de ${ohms(RB[a.rb])} y de colector de ${ohms(RC[a.rc])}`}>
      {(id) => (
        <>
          <Caption x={12} y={20} text="Amplificador; pila de 9 V" />
          <path d="M70,34 H166 M70,34 V110 H128 M166,34 V82 M166,138 V146 M30,110 H70 M166,78 H210" fill="none" stroke={TPAL.ink} strokeWidth={2} />
          <Res x={70} y={70} v />
          <T x={55} y={75} size={13} bold anchor="end" color={TPAL.accent}>
            {ohms(RB[a.rb])}
          </T>
          <Res x={166} y={56} v />
          <T x={178} y={52} size={13} bold anchor="start" color={TPAL.accent}>
            {ohms(RC[a.rc])}
          </T>
          <Npn x={156} y={110} on={tested} />
          <Gnd x={166} y={146} />
          <circle cx={24} cy={110} r={10} fill={TPAL.blueprintSoft} stroke={TPAL.ink} strokeWidth={1.8} />
          <path d="M13,100 V120" stroke={TPAL.ink} strokeWidth={2.4} />
          <T x={30} y={138} size={12} bold color={TPAL.muted}>
            micro
          </T>
          <Buzzer x={226} y={80} on={tested && clean} phase={t} />
          <T x={222} y={98} size={12} bold color={TPAL.muted}>
            salida
          </T>

          <Pantalla id={`${id}-o`} x={36} y={166} w={200} h={98} zero={258}>
            <path d={`M36,${q(258 - 9 * px)} H236`} stroke={TPAL.steelDark} strokeWidth={1.2} strokeDasharray="4 4" />
            {tested && <path d={wavePath((u) => outAt(a, u * 2) * px, 36, 258, 200, 200)} fill="none" stroke={res.ok ? TPAL.ok : clean ? TPAL.blueprint : TPAL.warn} strokeWidth={2.8} />}
          </Pantalla>
          <T x={31} y={177} size={12} bold anchor="end">
            9 V
          </T>
          <T x={31} y={262} size={12} bold anchor="end">
            0 V
          </T>
          {tested && <Badge x={136} y={288} text={res.ok ? "se oye bien" : cuts(a) ? "recortada en corte" : saturates(a) ? "recortada en saturación" : "se oye muy bajo"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={20} title="Resistencia de base" options={RB.map(ohms)} active={a.rb} name="base" onPick={(rb) => onChange({ ...a, rb })} />
          <Fila y={70} title="Resistencia de colector" options={RC.map(ohms)} active={a.rc} name="colector" onPick={(rc) => onChange({ ...a, rc })} />
          <SpecRow x={256} y={136} w={208} label="reposo de la salida" value={tested ? `${n(restOf(a), 1)} V` : "sin probar"} status="pending" />
          <SpecRow x={256} y={164} w={208} label="no se satura" value={!tested ? "sin probar" : saturates(a) ? "choca con 0 V" : "sí"} status={mark(tested, !saturates(a))} />
          <SpecRow x={256} y={192} w={208} label="no llega a corte" value={!tested ? "sin probar" : cuts(a) ? "choca con 9 V" : "sí"} status={mark(tested, !cuts(a))} />
          <SpecRow x={256} y={220} w={208} label="onda de 1 V o más" value={tested ? `${n(swingOf(a), 1)} V` : "sin probar"} status={mark(tested, loud(a))} />
        </>
      )}
    </Lienzo>
  );
}

export default function L25Ganancia() {
  const [state, setState] = useNotebookState("tec4-25", INITIAL, validate);
  const result = state.checked ? checkAmp(state) : null;
  const pages: NotebookPage[] = [
    { title: "Tres formas de trabajar", beats: 3, tutor: { say: ["Entre el corte y la saturación hay una zona en la que el transistor copia, en grande, lo que hace la base."] } },
    { title: "Amplificar sin recortar", beats: 3, tutor: { say: ["La onda necesita sitio para subir y para bajar."], doubts: [{ id: "reposo", label: "¿Qué es el reposo?", message: "La tensión que hay a la salida cuando nadie habla por el micrófono." }] } },
    { title: "Conmutar con margen", beats: 2, tutor: { say: ["Dos transistores del mismo modelo pueden tener ganancias muy distintas."], doubts: [{ id: "sobra", label: "¿No pasan entonces 1200 mA?", message: "No. La lámpara limita la corriente a 200 mA. Las barras dicen hasta dónde podría llegar el transistor." }] } },
    { title: "Amplifica un micrófono", done: result?.ok === true, tutor: { say: ["La resistencia de base fija el reposo; la de colector, el tamaño de la onda. Las dos se influyen."], doubts: [{ id: "pista", label: "Dame una pista", message: "Busca un reposo cerca de 5 V. Si subes la resistencia de colector, el reposo baja y hay que compensarlo en la base." }] } },
  ];
  return (
    <Notebook lessonId="tec4-25" title="El transistor: ganancia y conmutación" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; zonas del transistor"
              title="Tres formas de trabajar"
              beat={beat}
              steps={[
                <p key="a">Sin corriente en la base, no pasa nada por el colector. El transistor está en <strong>corte</strong>.</p>,
                <div key="b">
                  <p>Con poca corriente, el colector la multiplica por la <strong>ganancia</strong> β. Es la zona <strong>activa</strong>:</p>
                  <Formula tex={String.raw`I_C = \beta \cdot I_B = 100 \cdot 0{,}5 = 50\ \text{mA}`} />
                </div>,
                <p key="c">Con 3&nbsp;mA podrían pasar 300, pero la lámpara solo pide 200. El transistor está en <strong>saturación</strong>.</p>,
              ]}
            >
              <ZonesScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; amplificador"
              title="Amplificar sin recortar"
              beat={beat}
              steps={[
                <p key="a">Un <strong>amplificador</strong> trabaja en la zona activa. Sin señal, la salida <strong>descansa</strong> hacia la mitad de la pila. Con señal, sube y baja.</p>,
                <p key="b">Si descansa muy abajo, la onda choca con 0&nbsp;V. El transistor se <strong>satura</strong> y se pierde parte del sonido.</p>,
                <p key="c">Si descansa muy arriba, choca con los 9&nbsp;V de la pila: el transistor llega a <strong>corte</strong>.</p>,
              ]}
            >
              <ClipScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; interruptor"
              title="Conmutar con margen"
              beat={beat}
              steps={[
                <p key="a">Para encender una lámpara de 200&nbsp;mA con β&nbsp;=&nbsp;100 bastarían 2&nbsp;mA. Pero β cambia de un ejemplar a otro: con β&nbsp;=&nbsp;60 no se satura.</p>,
                <div key="b">
                  <p>Por eso se da el triple de la corriente mínima y todos se saturan:</p>
                  <Formula tex={String.raw`I_B = 3 \cdot \dfrac{200}{100} = 6\ \text{mA}`} />
                  <Note tone="blue">Saturado, el transistor apenas se calienta: entre colector y emisor quedan unos 0,2&nbsp;V.</Note>
                </div>,
              ]}
            >
              <MarginScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="un amplificador"
            title="Amplifica un micrófono"
            lead={<>La salida debe oscilar {GOAL}&nbsp;V o más hacia cada lado, sin recortarse. El micrófono suma y resta {SIGNAL}&nbsp;µA en la base y β&nbsp;=&nbsp;{BETA}.</>}
            hint="Elige las dos resistencias, habla por el micrófono y mira la onda de salida."
            action="Probar el sonido"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <AmpScene state={state} onChange={(a) => setState({ ...a, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
