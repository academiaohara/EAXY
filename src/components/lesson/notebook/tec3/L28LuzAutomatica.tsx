"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CurrentFlow, Dot } from "../tec1/circuitos";
import { Badge, TPAL, useLiveClock } from "../tec1/dibujo-tec";
import { Flecha, Gnd, LED_RED, Led, Npn, Res, ohms } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press, SpecRow, n } from "./piezas";

/** Tecnología 3.º ESO · 04 Electricidad y electrónica · 9. Proyecto: luz automática nocturna. */

export const VCC = 5;
export const VBE = 0.7;
export const LED_V = 2;
export const BETA = 200;
export const MIN_MA = 4;
export const MAX_MA = 20;
/** Resistencia de la LDR en cada momento, en kΩ, y si la luz debe estar encendida. */
export const MOMENTS = [
  { name: "sol", ldr: 0.3, want: false },
  { name: "nubes", ldr: 2, want: false },
  { name: "anochece", ldr: 20, want: true },
  { name: "noche", ldr: 200, want: true },
] as const;
/** Ajuste del potenciómetro, en kΩ. */
export const POTS = [1, 4.7, 22, 47, 220] as const;
export const LED_R = [100, 330, 680, 10000] as const;

/** `ldrDown`: la LDR va abajo, entre la base y el negativo. */
export type NightLight = { ldrDown: boolean; pot: number; res: number };

/** Corriente que entra en la base: lo que llega de arriba menos lo que se va por la resistencia de abajo, en mA. */
export function baseMa(d: NightLight, ldr: number) {
  const up = d.ldrDown ? POTS[d.pot] : ldr;
  const down = d.ldrDown ? ldr : POTS[d.pot];
  return Math.max(0, (VCC - VBE) / up - VBE / down);
}
/** Corriente máxima que permite la resistencia del LED, en mA. */
export const ledLimit = (d: NightLight) => Math.round(((VCC - LED_V) / LED_R[d.res]) * 1e4) / 10;
export const ledMa = (d: NightLight, ldr: number) => Math.min(ledLimit(d), Math.round(BETA * baseMa(d, ldr) * 10) / 10);
export const lights = (d: NightLight) => MOMENTS.map((m) => ledMa(d, m.ldr) > 0);

export function checkLight(d: NightLight) {
  const on = lights(d);
  const wrong = MOMENTS.findIndex((m, k) => m.want !== on[k]);
  if (on[0] && !on[3]) return { ok: false, message: "La luz se enciende con sol y se apaga de noche. La LDR está en el lado contrario del divisor." };
  if (wrong === 0) return { ok: false, message: `La luz no se apaga ni a pleno sol: con ${n(POTS[d.pot])} kΩ llega demasiada corriente a la base. Aumenta el potenciómetro.` };
  if (wrong === 1) return { ok: false, message: `Basta una nube para encenderla. Con ${n(POTS[d.pot])} kΩ el circuito es demasiado sensible: aumenta el potenciómetro.` };
  if (wrong >= 2) return { ok: false, message: `Al anochecer sigue apagada: con ${n(POTS[d.pot])} kΩ casi no llega corriente a la base. Reduce el potenciómetro.` };
  const i = ledLimit(d);
  if (i > MAX_MA) return { ok: false, message: `Se enciende cuando debe, pero la resistencia del LED permite ${n(i)} mA y soporta ${MAX_MA}: se funde.` };
  if (i < MIN_MA) return { ok: false, message: `Se enciende cuando debe, pero con ${n(i)} mA el LED apenas se ve. Reduce su resistencia.` };
  return { ok: true, message: `Apagada con sol y con nubes, encendida al anochecer y de noche, con ${n(i)} mA en el LED.` };
}

type State = NightLight & { checked: boolean };
const INITIAL: State = { ldrDown: false, pot: 1, res: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { ldrDown: s.ldrDown === true, pot: index(s.pot, 5, 1), res: index(s.res, 4, 0), checked: s.checked === true };
};

/** Esquema de la luz: divisor a la izquierda, transistor en el centro y LED arriba a la derecha. */
function Circuit({ ldrDown, upText, downText, resText, on, burnt = false, glow = 1, t = 0 }: { ldrDown: boolean; upText: string; downText: string; resText: string; on: boolean; burnt?: boolean; glow?: number; t?: number }) {
  return (
    <g>
      <path d="M62,34 H156 M62,34 V228 M62,148 H118 M156,34 V120 M156,176 V228" fill="none" stroke={TPAL.ink} strokeWidth={2} />
      {on && <CurrentFlow points={[[156, 34], [156, 120]]} active phase={t} />}
      {on && <CurrentFlow points={[[156, 176], [156, 228]]} active phase={t} />}
      <T x={109} y={27} size={13} bold color={TPAL.warn}>
        {`+ ${VCC} V`}
      </T>
      <Res x={62} y={92} v kind={ldrDown ? "pot" : "ldr"} />
      <Res x={62} y={194} v kind={ldrDown ? "ldr" : "pot"} />
      <T x={80} y={98} size={11.5} bold anchor="start">
        {upText}
      </T>
      <T x={80} y={204} size={11.5} bold anchor="start">
        {downText}
      </T>
      <Dot x={62} y={148} />
      <Gnd x={62} y={228} />
      <Gnd x={156} y={228} />
      <Res x={156} y={61} v label={resText} size={12.5} />
      <Led x={156} y={104} rot={90} color={LED_RED} on={on} glow={glow} burnt={burnt} />
      <Npn x={146} y={148} on={on} />
    </g>
  );
}

function BlocksScene({ beat }: { beat: number }) {
  const blocks = [
    { name: "entrada", items: ["LDR", "potenciómetro"], c: TPAL.blueprint },
    { name: "proceso", items: ["transistor"], c: TPAL.accent },
    { name: "salida", items: ["resistencia", "LED"], c: TPAL.ok },
  ];
  return (
    <Lienzo label="Bloques de la luz automática: entrada con LDR y potenciómetro, proceso con transistor y salida con LED">
      {() =>
        blocks.map((b, k) => (
          <g key={b.name} opacity={beat >= k ? 1 : 0.12}>
            <rect x={14 + k * 158} y={64} width={136} height={196} rx={9} fill="#ffffff" stroke={b.c} strokeWidth={2} />
            <T x={82 + k * 158} y={94} size={17} bold color={b.c}>
              {b.name}
            </T>
            {k < 2 && <Flecha x1={152 + k * 158} y1={160} x2={170 + k * 158} y2={160} width={2.4} />}
            {k === 0 && <Res x={82} y={146} kind="ldr" />}
            {k === 1 && <Npn x={240} y={152} />}
            {k === 2 && <Led x={398} y={152} on={beat >= 2} />}
            {b.items.map((it, j) => (
              <T key={it} x={82 + k * 158} y={214 + j * 22} size={14.5} bold>
                {it}
              </T>
            ))}
          </g>
        ))
      }
    </Lienzo>
  );
}

function DayNightScene({ beat }: { beat: number }) {
  const night = beat >= 1;
  const t = useLiveClock(night, 1);
  return (
    <Lienzo label={night ? "De noche la LDR vale 200 kΩ y el LED luce" : "De día la LDR vale 2 kΩ y el LED está apagado"}>
      {() => (
        <>
          <g transform="translate(8 6) scale(1.22)">
            <Circuit ldrDown upText="22 kΩ" downText={night ? "200 kΩ" : "2 kΩ"} resText="330 Ω" on={night} t={t} />
          </g>
          <rect x={300} y={24} width={164} height={104} rx={9} fill={night ? "#1e3a5f" : "#bae6fd"} stroke={TPAL.steelStroke} strokeWidth={1.4} />
          {night ? <path d="M376,48 A28,28 0 1 0 404,96 A25,25 0 0 1 376,48 Z" fill="#fde68a" /> : <circle cx={382} cy={76} r={26} fill="#facc15" stroke={TPAL.copperMid} strokeWidth={2} />}
          <T x={382} y={160} size={15} bold color={TPAL.blueprint}>
            {night ? "LDR; 200 kΩ" : "LDR; 2 kΩ"}
          </T>
          <Badge x={382} y={192} text={night ? "base; 0,7 V" : "base; 0,42 V"} tone={night ? "ok" : "neutral"} />
          <Badge x={382} y={232} text={night ? "conduce; LED encendido" : "corte; LED apagado"} tone={night ? "ok" : "accent"} />
        </>
      )}
    </Lienzo>
  );
}

function TableScene({ beat }: { beat: number }) {
  const heads = ["momento", "LDR", "base", "LED"];
  const rows = [
    ["sol", "0,3 kΩ", "0,07 V", "apagado"],
    ["nubes", "2 kΩ", "0,42 V", "apagado"],
    ["anochece", "20 kΩ", "0,7 V", "encendido"],
    ["noche", "200 kΩ", "0,7 V", "encendido"],
  ];
  const xs = [78, 192, 296, 404];
  return (
    <Lienzo label="Tabla de pruebas con la LDR, la tensión de la base y el estado del LED en cuatro momentos">
      {() => (
        <>
          <rect x={16} y={24} width={448} height={272} rx={8} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={1.4} />
          <rect x={16} y={24} width={448} height={48} rx={8} fill={TPAL.blueprintSoft} stroke={TPAL.steelStroke} strokeWidth={1.4} />
          {heads.map((h, k) => (
            <T key={h} x={xs[k]} y={54} size={16} bold color={TPAL.blueprintDark}>
              {h}
            </T>
          ))}
          {rows.map((r, j) => (
            <g key={r[0]}>
              {j > 0 && <line x1={16} x2={464} y1={72 + j * 56} y2={72 + j * 56} stroke={TPAL.panelBorder} strokeWidth={1.2} />}
              {r.map((cell, k) =>
                beat >= Math.min(k, 2) ? (
                  <T key={cell} x={xs[k]} y={106 + j * 56} size={15.5} bold={k === 0 || k === 3} color={k === 3 ? (j >= 2 ? TPAL.ok : TPAL.muted) : TPAL.ink}>
                    {cell}
                  </T>
                ) : null,
              )}
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function NightScene({ state, onChange }: { state: State; onChange: (d: NightLight) => void }) {
  const tested = state.checked;
  const result = checkLight(state);
  const on = lights(state);
  const limit = ledLimit(state);
  const nightOn = tested && on[3];
  const burnt = tested && on.some(Boolean) && limit > MAX_MA;
  const t = useLiveClock(nightOn && !burnt, 1);
  const set = (d: Partial<NightLight>) => onChange({ ldrDown: state.ldrDown, pot: state.pot, res: state.res, ...d });
  const pot = `${n(POTS[state.pot])} kΩ`;
  const sky = ["#bae6fd", "#cbd5e1", "#fdba74", "#1e3a5f"];
  const dayOk = !on[0] && !on[1];
  const nightOk = on[2] && on[3];
  return (
    <Lienzo label={`Luz automática con la LDR ${state.ldrDown ? "abajo" : "arriba"}, el potenciómetro en ${pot} y ${ohms(LED_R[state.res])} en el LED`}>
      {() => (
        <>
          <Circuit ldrDown={state.ldrDown} upText={state.ldrDown ? pot : "LDR"} downText={state.ldrDown ? "LDR" : pot} resText={ohms(LED_R[state.res])} on={nightOn && !burnt} burnt={burnt} glow={limit < MIN_MA ? 0.15 : 1} t={t} />
          {[true, false].map((up) => {
            const isLdr = up !== state.ldrDown;
            return (
              <Press key={String(up)} label={`${up ? "arriba" : "abajo"}: ${isLdr ? "LDR" : `potenciómetro de ${pot}`}; intercambiar`} onPress={() => set({ ldrDown: !state.ldrDown })}>
                <rect x={22} y={up ? 58 : 162} width={98} height={66} rx={8} fill={TPAL.accent} fillOpacity={0.001} stroke={TPAL.accent} strokeWidth={1.3} strokeDasharray="4 4" />
              </Press>
            );
          })}
          {MOMENTS.map((m, k) => {
            const lit = tested && on[k];
            const ok = on[k] === m.want;
            return (
              <g key={m.name}>
                <rect x={8 + k * 57} y={252} width={53} height={34} rx={5} fill={sky[k]} stroke={!tested ? TPAL.steelStroke : ok ? TPAL.ok : TPAL.warn} strokeWidth={tested ? 2.4 : 1.2} />
                {k === 1 && <path d={`M${14 + 57},276 q-6,-9 5,-11 q5,-10 14,-3 q12,0 9,14 z`} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={1} />}
                {k === 0 && <circle cx={24} cy={269} r={8} fill="#facc15" stroke={TPAL.copperMid} strokeWidth={1} />}
                {k === 2 && <path d="M130,284 a10,10 0 0 1 20,0 z" fill="#ef4444" />}
                {k === 3 && <path d="M191,260 a9,9 0 1 0 9,13 a8,8 0 0 1 -9,-13 z" fill="#fde68a" />}
                <circle cx={49 + k * 57} cy={269} r={7} fill={lit ? "#fde047" : "#ffffff"} stroke={TPAL.ink} strokeWidth={1.4} />
                <T x={34.5 + k * 57} y={302} size={12} bold color={tested ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
                  {m.name}
                </T>
              </g>
            );
          })}

          <Caption x={256} y={26} text="Potenciómetro" />
          {POTS.map((v, k) => (
            <Chip key={v} x={256 + (k % 3) * 70} y={32 + Math.floor(k / 3) * 30} w={66} text={`${n(v)} kΩ`} label={`potenciómetro: ${n(v)} kΩ`} active={state.pot === k} onPress={() => set({ pot: k })} />
          ))}
          <Caption x={256} y={112} text="Resistencia del LED" />
          {LED_R.map((v, k) => (
            <Chip key={v} x={256 + (k % 2) * 105} y={118 + Math.floor(k / 2) * 30} w={101} text={ohms(v)} label={`resistencia del LED: ${ohms(v)}`} active={state.res === k} onPress={() => set({ res: k })} />
          ))}
          <Caption x={256} y={200} text="Prueba" />
          <SpecRow x={256} y={206} w={208} label="apagada de día" value={tested ? (dayOk ? "sí" : "no") : "sin probar"} status={!tested ? "pending" : dayOk ? "ok" : "fail"} />
          <SpecRow x={256} y={234} w={208} label="encendida de noche" value={tested ? (nightOk ? "sí" : "no") : "sin probar"} status={!tested ? "pending" : nightOk ? "ok" : "fail"} />
          <SpecRow x={256} y={262} w={208} label={`LED; ${MIN_MA} a ${MAX_MA} mA`} value={tested ? `${n(limit)} mA` : "sin probar"} status={!tested ? "pending" : limit >= MIN_MA && limit <= MAX_MA ? "ok" : "fail"} />
          {tested && result.ok && <Badge x={360} y={304} text="lista para montar" tone="ok" />}
        </>
      )}
    </Lienzo>
  );
}

export default function L28LuzAutomatica() {
  const [state, setState] = useNotebookState("tec3-28", INITIAL, validate);
  const result = state.checked ? checkLight(state) : null;
  const pages: NotebookPage[] = [
    { title: "Entrada, proceso y salida", beats: 3, tutor: { say: ["Separar un sistema en bloques permite diseñarlo y probarlo por partes."] } },
    {
      title: "La oscuridad enciende el LED",
      beats: 2,
      tutor: { say: ["De día la LDR conduce bien y se lleva la corriente que llegaría a la base."], doubts: [{ id: "siete", label: "¿Por qué se queda en 0,7 V?", message: "La unión entre base y emisor se comporta como un diodo: cuando conduce, no deja que la tensión suba mucho más." }] },
    },
    { title: "Una tabla para comprobarlo", beats: 3, tutor: { say: ["Rellena la tabla antes de montar y compárala después con lo que midas."] } },
    {
      title: "Ajusta la luz nocturna",
      done: result?.ok === true,
      tutor: { say: ["Prueba los cuatro momentos: una nube no debe encenderla y al anochecer no puede seguir apagada."], doubts: [{ id: "pista", label: "Dame una pista", message: "Coloca la LDR abajo. Un potenciómetro mayor hace que la luz se encienda más tarde. La corriente del LED sale de dividir 3 V entre su resistencia." }] },
    },
  ];
  return (
    <Notebook lessonId="tec3-28" title="Proyecto: luz automática nocturna" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; sistema"
              title="Entrada, proceso y salida"
              beat={beat}
              steps={[
                <p key="a">Una luz que se enciende sola al anochecer necesita saber cuánta luz hay. De eso se ocupa la <strong>entrada</strong>: una LDR y un potenciómetro de ajuste.</p>,
                <p key="b">El <strong>proceso</strong> decide. Aquí lo hace un transistor, que conduce cuando su base llega a 0,7 V.</p>,
                <p key="c">La <strong>salida</strong> actúa: un LED con su resistencia limitadora.</p>,
              ]}
            >
              <BlocksScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; funcionamiento"
              title="La oscuridad enciende el LED"
              beat={beat}
              steps={[
                <div key="a">
                  <p>El potenciómetro y la LDR forman un divisor. Con nubes, la LDR vale 2 kΩ:</p>
                  <Formula tex={String.raw`V_B = 5 \cdot \dfrac{2}{22 + 2} \approx 0{,}42\ \text{V}`} />
                  <p>No llega a 0,7 V y el LED sigue apagado.</p>
                </div>,
                <div key="b">
                  <p>De noche vale 200 kΩ. La base alcanza 0,7 V, el transistor conduce y el LED luce.</p>
                  <Note tone="blue">Al conducir, la base se mantiene cerca de 0,7 V, aunque la LDR siga aumentando.</Note>
                </div>,
              ]}
            >
              <DayNightScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; pruebas"
              title="Una tabla para comprobarlo"
              beat={beat}
              steps={[
                <p key="a">Antes de montar, se eligen los momentos que interesa probar. Los más delicados son los intermedios.</p>,
                <p key="b">En cada uno se anota lo que vale la LDR.</p>,
                <p key="c">Se calcula la tensión de la base y el estado del LED. En la placa de pruebas, se tapa la LDR con la mano y se comprueba con el polímetro.</p>,
              ]}
            >
              <TableScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="proyecto"
            title="Ajusta la luz nocturna"
            lead={<>Debe estar apagada con sol y con nubes, y encendida al anochecer y de noche. El LED necesita entre {MIN_MA} y {MAX_MA} mA.</>}
            hint="Pulsa la LDR o el potenciómetro para intercambiarlos. Ajusta los dos valores en la bandeja."
            action="Probar un día entero"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <NightScene state={state} onChange={(d) => setState({ ...d, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
