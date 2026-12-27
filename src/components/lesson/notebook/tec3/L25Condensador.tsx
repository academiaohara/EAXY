"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CurrentFlow, Dot, PushButton, Switch, TechBattery, TechLamp } from "../tec1/circuitos";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Cap, Gnd, Res, ohms } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press, SpecRow, n } from "./piezas";

/** Tecnología 3.º ESO · 04 Electricidad y electrónica · 6. El condensador. */

export const VCC = 5;
/** Tiempo que debe seguir encendida la luz, en segundos. */
export const WINDOW = [20, 30] as const;
export const RS = [10, 47, 100, 220] as const;
export const CS = [10, 100, 220, 470] as const;
/** El módulo apaga la luz cuando al condensador le queda el 37 % de su tensión: justo al pasar τ. */
export const OFF_V = Math.round(VCC * Math.exp(-1) * 100) / 100;

export type Timer = { r: number; c: number; flip: boolean };

/** Constante de tiempo en segundos: kΩ · µF = ms. */
export const tau = (t: Timer) => Math.round((RS[t.r] * CS[t.c]) / 10) / 100;
export const discharge = (t: Timer, s: number) => VCC * Math.exp(-s / tau(t));

export function checkTimer(t: Timer) {
  const s = tau(t);
  if (t.flip) return { ok: false, message: "El condensador está al revés: su patilla + va hacia el negativo. Se calienta, se hincha y no guarda carga. Gíralo." };
  if (s < WINDOW[0]) return { ok: false, message: `La luz se apaga a los ${n(s)} s, antes de llegar al rellano. El condensador se vacía demasiado deprisa.` };
  if (s > WINDOW[1]) return { ok: false, message: `La luz sigue encendida ${n(s)} s y gasta de más. El condensador tarda demasiado en vaciarse.` };
  return { ok: true, message: `La luz aguanta ${n(s)} s: ${RS[t.r]} kΩ · ${CS[t.c]} µF.` };
}

type State = Timer & { checked: boolean };
const INITIAL: State = { r: 0, c: 1, flip: true, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { r: index(s.r, 4, 0), c: index(s.c, 4, 1), flip: s.flip !== false, checked: s.checked === true };
};

function StoreScene({ beat }: { beat: number }) {
  const t = useLiveClock(beat !== 1, 1);
  const charge = beat === 0;
  const use = beat >= 2;
  return (
    <Lienzo label="El condensador se carga con la pila, conserva la carga y después enciende una bombilla">
      {() => (
        <>
          <CurrentFlow points={[[80, 150], [80, 70], [240, 70], [240, 162]]} active={charge} phase={t} />
          <CurrentFlow points={[[240, 178], [240, 250], [80, 250], [80, 174]]} active={charge} phase={t} />
          <CurrentFlow points={[[240, 70], [400, 70], [400, 150]]} active={use} phase={t} />
          <CurrentFlow points={[[400, 176], [400, 250], [240, 250]]} active={use} phase={t} />
          <TechBattery x={80} y={162} />
          <T x={112} y={188} size={14} bold anchor="start">
            5 V
          </T>
          <Switch x={160} y={70} closed={charge} />
          <Switch x={320} y={70} closed={use} />
          <rect x={196} y={140} width={88} height={60} fill="#ffffff" />
          <path d="M240,138 V156 M240,184 V202" stroke={TPAL.ink} strokeWidth={2.4} />
          <rect x={200} y={155} width={80} height={7} fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={1.4} />
          <rect x={200} y={178} width={80} height={7} fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={1.4} />
          {[0, 1, 2, 3].map((k) => (
            <g key={k}>
              <T x={210 + k * 20} y={150} size={16} bold color={TPAL.warn}>
                +
              </T>
              <T x={210 + k * 20} y={200} size={16} bold color={TPAL.blueprint}>
                −
              </T>
            </g>
          ))}
          <TechLamp x={400} y={163} glow={use ? 0.8 : 0} />
          <Badge x={240} y={290} text={charge ? "se carga hasta 5 V" : use ? "se descarga en la bombilla" : "sin pila, conserva la carga"} tone={charge ? "blue" : use ? "ok" : "accent"} />
        </>
      )}
    </Lienzo>
  );
}

function CurveScene({ beat }: { beat: number }) {
  const px = (s: number) => 56 + s * 72;
  const py = (v: number) => 246 - v * 38;
  const path = Array.from({ length: 101 }, (_, k) => {
    const s = k / 20;
    return `${k === 0 ? "M" : "L"}${q(px(s))},${q(py(5 * (1 - Math.exp(-s))))}`;
  }).join(" ");
  return (
    <Lienzo label="Curva de carga de un condensador: alcanza el 63 por ciento en una constante de tiempo y casi el total en cinco">
      {() => (
        <>
          <path d="M56,34 V246 H440" fill="none" stroke={TPAL.ink} strokeWidth={1.6} />
          <line x1={56} x2={436} y1={q(py(5))} y2={q(py(5))} stroke={TPAL.muted} strokeWidth={1.3} strokeDasharray="6 5" />
          <T x={48} y={py(5) + 5} size={13.5} anchor="end" bold>
            5 V
          </T>
          {[1, 2, 3, 4, 5].map((s) => (
            <T key={s} x={px(s)} y={266} size={13.5} color={TPAL.muted}>
              {`${s} s`}
            </T>
          ))}
          <path d={path} fill="none" stroke={TPAL.blueprint} strokeWidth={3} />
          {beat >= 1 && (
            <g>
              <path d={`M${px(1)},246 V${q(py(3.16))} H56`} fill="none" stroke={TPAL.accent} strokeWidth={1.6} strokeDasharray="5 4" />
              <circle cx={px(1)} cy={q(py(3.16))} r={5} fill={TPAL.accent} />
              <T x={px(1) + 12} y={py(3.16) + 18} size={15} bold anchor="start" color={TPAL.accent}>
                en 1 s, el 63 %
              </T>
            </g>
          )}
          {beat >= 2 && (
            <g>
              <circle cx={px(5)} cy={q(py(4.97))} r={5} fill={TPAL.ok} />
              <T x={px(5) - 4} y={py(4.97) + 26} size={15} bold anchor="end" color={TPAL.ok}>
                en 5 s, más del 99 %
              </T>
            </g>
          )}
          <T x={248} y={298} size={14} bold>
            10 kΩ y 100 µF
          </T>
        </>
      )}
    </Lienzo>
  );
}

function PolarScene({ beat }: { beat: number }) {
  const can = (x: number, bad: boolean) => (
    <g>
      <path d={`M${x - 14},186 V${bad ? 252 : 262} M${x + 14},186 V${bad ? 262 : 252}`} stroke={TPAL.steelDark} strokeWidth={4} strokeLinecap="round" />
      <path d={bad ? `M${x - 34},88 Q${x},58 ${x + 34},88 V186 H${x - 34} Z` : `M${x - 34},84 H${x + 34} V186 H${x - 34} Z`} fill="#1d4ed8" stroke={TPAL.ink} strokeWidth={1.6} strokeLinejoin="round" />
      <rect x={bad ? x - 30 : x + 14} y={92} width={16} height={92} fill="#bfdbfe" />
      {[110, 138, 166].map((y) => (
        <T key={y} x={bad ? x - 22 : x + 22} y={y + 5} size={18} bold color={TPAL.ink}>
          −
        </T>
      ))}
      <T x={x - (bad ? 32 : 32)} y={228} size={18} bold color={TPAL.warn}>
        +
      </T>
      <T x={x + 32} y={228} size={18} bold color={TPAL.blueprint}>
        −
      </T>
    </g>
  );
  return (
    <Lienzo label="Condensador electrolítico bien conectado y otro al revés, hinchado">
      {() => (
        <>
          {can(120, false)}
          <T x={120} y={48} size={15} bold>
            franja al negativo
          </T>
          <Badge x={120} y={292} text="bien conectado" tone="ok" />
          {beat >= 1 && (
            <g>
              {can(350, true)}
              <path d="M330,54 q-8,-12 2,-20 M352,48 q-8,-12 2,-20 M374,54 q-8,-12 2,-20" fill="none" stroke={TPAL.muted} strokeWidth={2} strokeLinecap="round" />
              <Badge x={350} y={292} text="al revés; se hincha" tone="warn" />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function UsesScene({ beat }: { beat: number }) {
  const rows = [
    { name: "Temporizar", why: "la luz de la escalera se apaga sola" },
    { name: "Alisar", why: "rellena los huecos tras el diodo" },
    { name: "Dar un golpe de energía", why: "el flash de una cámara" },
  ];
  const humps = (fill: boolean) =>
    Array.from({ length: 61 }, (_, k) => {
      const s = Math.max(0, Math.sin((k / 60) * 6 * Math.PI));
      const phase = ((k / 60) * 3) % 1;
      const hold = phase < 0.25 ? s : Math.max(s, 1 - (phase - 0.25) * 0.35);
      return `${k === 0 ? "M" : "L"}${q(34 + k * 2)},${q(184 - (fill && k > 4 ? hold : s) * 44)}`;
    }).join(" ");
  return (
    <Lienzo label="Tres usos del condensador: temporizar, alisar una tensión y alimentar un flash">
      {() =>
        rows.map((r, k) => (
          <g key={r.name} opacity={beat >= k ? 1 : 0.12}>
            <rect x={16} y={16 + k * 98} width={448} height={86} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
            <T x={186} y={54 + k * 98} size={16} bold anchor="start">
              {r.name}
            </T>
            <T x={186} y={78 + k * 98} size={13.5} anchor="start" color={TPAL.muted}>
              {r.why}
            </T>
            {k === 0 && <path d="M34,92 H62 V78 H90 V64 H118 V50 H148" fill="none" stroke={TPAL.steelStroke} strokeWidth={3} strokeLinejoin="round" />}
            {k === 0 && <circle cx={62} cy={40} r={11} fill="#fde047" stroke={TPAL.copperMid} strokeWidth={1.8} />}
            {k === 1 && (
              <g>
                <path d={humps(false)} fill="none" stroke={TPAL.muted} strokeWidth={1.6} strokeDasharray="4 3" />
                <path d={humps(true)} fill="none" stroke={TPAL.ok} strokeWidth={2.8} />
              </g>
            )}
            {k === 2 && (
              <g>
                <rect x={52} y={236} width={78} height={48} rx={6} fill="#475569" stroke={TPAL.ink} strokeWidth={1.5} />
                <circle cx={91} cy={260} r={16} fill="#bfdbfe" stroke={TPAL.ink} strokeWidth={2} />
                <rect x={104} y={226} width={22} height={12} rx={2} fill="#fef08a" stroke={TPAL.ink} strokeWidth={1.3} />
                <path d="M134,226 l12,-5 M134,233 h14 M130,221 l7,-8" stroke={TPAL.copperMid} strokeWidth={2.2} strokeLinecap="round" />
              </g>
            )}
          </g>
        ))
      }
    </Lienzo>
  );
}

function TimerScene({ state, onChange }: { state: State; onChange: (t: Timer) => void }) {
  const tested = state.checked;
  const s = tau(state);
  const good = !state.flip && s >= WINDOW[0] && s <= WINDOW[1];
  const set = (d: Partial<Timer>) => onChange({ r: state.r, c: state.c, flip: state.flip, ...d });
  const px = (sec: number) => 34 + (sec / 60) * 194;
  const py = (v: number) => 270 - v * 15;
  const curve = Array.from({ length: 61 }, (_, k) => `${k === 0 ? "M" : "L"}${q(px(k))},${q(py(discharge(state, k)))}`).join(" ");
  const offX = px(Math.min(60, s));
  return (
    <Lienzo label={`Temporizador con ${RS[state.r]} kΩ y un condensador de ${CS[state.c]} µF ${state.flip ? "al revés" : "bien colocado"}`}>
      {(id) => (
        <>
          <path d="M20,36 H190 M108,36 V150 M158,36 V150 M20,150 H190" fill="none" stroke={TPAL.ink} strokeWidth={2} />
          <PushButton x={62} y={36} pressed={false} />
          <T x={12} y={26} size={13} bold anchor="start" color={TPAL.warn}>
            5 V
          </T>
          <Dot x={108} y={36} />
          <Dot x={158} y={36} />
          <Cap x={108} y={93} polar flip={state.flip} color={tested && state.flip ? TPAL.warn : TPAL.ink} />
          <Res x={158} y={93} v />
          <rect x={190} y={26} width={44} height={132} rx={6} fill="#0f766e" stroke={TPAL.ink} strokeWidth={1.4} />
          <T x={212} y={76} size={11.5} bold color="#ffffff">
            módulo
          </T>
          <T x={212} y={92} size={11.5} bold color="#ffffff">
            de luz
          </T>
          <circle cx={212} cy={118} r={9} fill={tested && !state.flip ? "#fde047" : "#ffffff"} stroke={TPAL.ink} strokeWidth={1.4} />
          <Gnd x={40} y={150} />
          <Press label={`girar condensador: ${state.flip ? "al revés" : "bien colocado"}`} pressed={!state.flip} onPress={() => set({ flip: !state.flip })}>
            <rect x={68} y={62} width={64} height={62} rx={8} fill={TPAL.accent} fillOpacity={0.001} stroke={TPAL.accent} strokeWidth={1.4} strokeDasharray="4 4" />
          </Press>

          <path d="M34,188 V270 H232" fill="none" stroke={TPAL.ink} strokeWidth={1.5} />
          <rect x={q(px(WINDOW[0]))} y={188} width={q(px(WINDOW[1]) - px(WINDOW[0]))} height={82} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1} strokeDasharray="4 3" />
          <line x1={34} x2={228} y1={q(py(OFF_V))} y2={q(py(OFF_V))} stroke={TPAL.muted} strokeWidth={1.2} strokeDasharray="5 4" />
          <T x={228} y={py(OFF_V) - 5} size={11.5} anchor="end" color={TPAL.muted}>
            aquí se apaga
          </T>
          <T x={28} y={200} size={12.5} anchor="end">
            5 V
          </T>
          {[0, 20, 40, 60].map((v) => (
            <T key={v} x={px(v)} y={286} size={12.5} color={TPAL.muted}>
              {v === 60 ? "60 s" : String(v)}
            </T>
          ))}
          {tested && !state.flip && <path d={curve} fill="none" stroke={good ? TPAL.ok : TPAL.warn} strokeWidth={2.6} />}
          {tested && !state.flip && s <= 60 && <circle cx={q(offX)} cy={q(py(OFF_V))} r={5} fill={good ? TPAL.ok : TPAL.warn} />}
          {tested && state.flip && <rect x={34} y={188} width={194} height={82} fill={`url(#${id}-warn-hatch)`} />}
          {tested && <Badge x={130} y={306} text={state.flip ? "el condensador se hincha" : good ? `luce ${n(s)} s` : s < WINDOW[0] ? `solo ${n(s)} s` : `${n(s)} s; demasiado`} tone={good ? "ok" : "warn"} />}

          <Caption x={256} y={26} text="Resistencia" />
          {RS.map((v, k) => (
            <Chip key={v} x={256 + (k % 2) * 105} y={32 + Math.floor(k / 2) * 30} w={100} text={ohms(v * 1000)} label={`resistencia: ${v} kΩ`} active={state.r === k} onPress={() => set({ r: k })} />
          ))}
          <Caption x={256} y={116} text="Condensador" />
          {CS.map((v, k) => (
            <Chip key={v} x={256 + (k % 2) * 105} y={122 + Math.floor(k / 2) * 30} w={100} text={`${v} µF`} label={`condensador: ${v} µF`} active={state.c === k} onPress={() => set({ c: k })} />
          ))}
          <Caption x={256} y={208} text="Prueba" />
          <SpecRow x={256} y={214} w={208} label="polaridad" value={tested ? (state.flip ? "al revés" : "bien") : "sin probar"} status={!tested ? "pending" : state.flip ? "fail" : "ok"} />
          <SpecRow x={256} y={242} w={208} label={`luce de ${WINDOW[0]} a ${WINDOW[1]} s`} value={tested && !state.flip ? `${n(s)} s` : "sin probar"} status={!tested || state.flip ? "pending" : good ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L25Condensador() {
  const [state, setState] = useNotebookState("tec3-25", INITIAL, validate);
  const result = state.checked ? checkTimer(state) : null;
  const pages: NotebookPage[] = [
    { title: "Un pequeño depósito de carga", beats: 3, tutor: { say: ["Las dos placas no se tocan: entre ellas hay un aislante que impide que la carga pase."], doubts: [{ id: "uf", label: "¿Qué es un µF?", message: "Un microfaradio, la millonésima parte de un faradio. Un faradio es una capacidad enorme para un circuito pequeño." }] } },
    { title: "Cargarse lleva tiempo", beats: 3, tutor: { say: ["Al principio se carga deprisa. Cuanto más lleno está, menos corriente entra."], doubts: [{ id: "tau", label: "¿Por qué sale en segundos?", message: "Con la resistencia en kΩ y la capacidad en µF, el producto sale en milisegundos: 1000 ms son 1 s." }] } },
    { title: "El electrolítico tiene polaridad", beats: 2, tutor: { say: ["Antes de conectarlo busca la franja con signos menos: marca la patilla negativa."] } },
    { title: "Temporizar, alisar y almacenar", beats: 3, tutor: { say: ["En los tres casos el condensador guarda carga y la devuelve cuando hace falta."] } },
    {
      title: "Programa la luz de la escalera",
      done: result?.ok === true,
      tutor: { say: ["Al soltar el pulsador, el condensador se vacía por la resistencia y mantiene la luz un rato."], doubts: [{ id: "pista", label: "Dame una pista", message: "La luz dura R · C. Multiplica kΩ por µF y busca un resultado entre 20 000 y 30 000 ms." }] },
    },
  ];
  return (
    <Notebook lessonId="tec3-25" title="El condensador y su tiempo de carga" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; condensador"
              title="Un pequeño depósito de carga"
              beat={beat}
              steps={[
                <p key="a">Un <strong>condensador</strong> tiene dos placas separadas por un aislante. Conectado a una pila, acumula carga hasta alcanzar su tensión.</p>,
                <p key="b">Al desconectar la pila, la conserva. Cuánta cabe depende de su <strong>capacidad</strong>, que suele darse en microfaradios (µF).</p>,
                <p key="c">Si se conecta a una bombilla, se descarga y la enciende un momento.</p>,
              ]}
            >
              <StoreScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; circuito RC"
              title="Cargarse lleva tiempo"
              beat={beat}
              steps={[
                <p key="a">Si se carga a través de una resistencia, la tensión no sube de golpe: sigue una curva.</p>,
                <div key="b">
                  <p>El ritmo lo marca la <strong>constante de tiempo</strong> τ:</p>
                  <Formula tex={String.raw`\tau = R \cdot C = 10 \cdot 100 = 1000\ \text{ms} = 1\ \text{s}`} />
                </div>,
                <p key="c">Tras 5τ se da por cargado. Con más resistencia o más capacidad, tarda más. Al descargarse, en un tiempo τ le queda el 37 %.</p>,
              ]}
            >
              <CurveScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; polaridad"
              title="El electrolítico tiene polaridad"
              beat={beat}
              steps={[
                <p key="a">Los condensadores de mucha capacidad suelen ser <strong>electrolíticos</strong>. Una franja en el cuerpo señala la patilla negativa.</p>,
                <div key="b">
                  <p>Conectado al revés, se calienta, se hincha y puede reventar.</p>
                  <Note tone="red">Tampoco debe recibir más tensión que la escrita en su cuerpo.</Note>
                </div>,
              ]}
            >
              <PolarScene beat={beat} />
            </TheorySheet>
          );
        if (page === 3)
          return (
            <TheorySheet
              eyebrow="Explicar; aplicaciones"
              title="Temporizar, alisar y almacenar"
              beat={beat}
              steps={[
                <p key="a">Con una resistencia forma un <strong>temporizador</strong>: algo ocurre un rato después de pulsar.</p>,
                <p key="b">En un cargador, rellena los huecos que deja el diodo y la tensión queda casi <strong>continua</strong>.</p>,
                <p key="c">En un <strong>flash</strong>, se carga durante unos segundos y suelta toda su energía en un instante.</p>,
              ]}
            >
              <UsesScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="temporizador"
            title="Programa la luz de la escalera"
            lead={<>Al pulsar y soltar, la luz debe seguir encendida entre {WINDOW[0]} y {WINDOW[1]} s.</>}
            hint={`Pulsa el condensador para girarlo. La luz se apaga cuando le queda el 37 % de su tensión, unos ${n(OFF_V)} V.`}
            action="Pulsar y soltar"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <TimerScene state={state} onChange={(t) => setState({ ...t, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
