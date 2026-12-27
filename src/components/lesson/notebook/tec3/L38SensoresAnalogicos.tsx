"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Block } from "./control";
import { Display, Flecha } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press, SpecRow } from "./piezas";

/** Tecnología 3.º ESO · 06 Programación y robótica · 3. Leer sensores analógicos. */

/** Macetas de la prueba: lectura analógica del sensor de humedad y si necesitan agua. */
export const POTS = [
  { name: "B", raw: 540, dry: false },
  { name: "D", raw: 180, dry: true },
  { name: "A", raw: 760, dry: false },
  { name: "C", raw: 350, dry: true },
] as const;
export const PINS = ["pin 2; digital", "pin A0; analógico"] as const;
export const SIGNS = ["mayor que", "menor que"] as const;
export const LIMITS = [100, 300, 400, 500, 700] as const;

export type Watering = { pin: number; sign: number; limit: number };
export const readPot = (pin: number, k: number) => (pin === 1 ? POTS[k].raw : POTS[k].raw > 512 ? 1 : 0);
export const waters = (w: Watering) => POTS.map((_, k) => (w.sign === 1 ? readPot(w.pin, k) < LIMITS[w.limit] : readPot(w.pin, k) > LIMITS[w.limit]));

export function checkWatering(w: Watering) {
  const on = waters(w);
  const bad = POTS.findIndex((p, k) => on[k] !== p.dry);
  if (bad < 0) return { ok: true, message: `El umbral de ${LIMITS[w.limit]} separa la tierra seca, que llega a 350, de la húmeda, que empieza en 540.` };
  if (w.pin === 0) return { ok: false, message: `Un pin digital solo da 0 o 1, y ninguna de esas lecturas pasa de ${LIMITS[w.limit]}. ${w.sign === 1 ? "Riega todas las macetas." : "No riega ninguna."}` };
  if (w.sign === 0) return { ok: false, message: "Este sensor da números más altos cuanto más mojada está la tierra. La comparación está al revés." };
  const p = POTS[bad];
  return { ok: false, message: `La maceta ${p.name} está ${p.dry ? "seca" : "húmeda"}, da ${p.raw} y ${on[bad] ? "se riega" : "se queda sin agua"}. El umbral es demasiado ${on[bad] ? "alto" : "bajo"}.` };
}

type State = Watering & { seen: boolean[]; checked: boolean };
const NONE = [false, false, false, false];
const INITIAL: State = { pin: 0, sign: 0, limit: 0, seen: NONE, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const seen = Array.isArray(s.seen) ? s.seen : [];
  return { pin: index(s.pin, 2, 0), sign: index(s.sign, 2, 0), limit: index(s.limit, 5, 0), seen: NONE.map((_, k) => seen[k] === true), checked: s.checked === true };
};

function RangeScene({ beat }: { beat: number }) {
  const x = (v: number) => 50 + (v / 5) * 380;
  const marks = [
    { v: 0, t: "0 V", r: "0", at: 0 },
    { v: 5, t: "5 V", r: "1023", at: 0 },
    { v: 2.5, t: "2,5 V", r: "512", at: 1 },
    { v: 1.25, t: "1,25 V", r: "256", at: 2 },
  ];
  return (
    <Lienzo label="Escala de 0 a 5 voltios y su número correspondiente, de 0 a 1023">
      {() => (
        <>
          <T x={240} y={56} size={15} bold color={TPAL.blueprint}>
            tensión en el pin
          </T>
          <T x={240} y={274} size={15} bold color={TPAL.accent}>
            número que recibe el programa
          </T>
          <rect x={50} y={108} width={380} height={12} rx={6} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.6} />
          <rect x={50} y={200} width={380} height={12} rx={6} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.6} />
          {marks.map((m) =>
            beat >= m.at ? (
              <g key={m.t}>
                <circle cx={x(m.v)} cy={114} r={7} fill={TPAL.blueprint} />
                <Flecha x1={x(m.v)} y1={126} x2={x(m.v)} y2={194} width={2} />
                <circle cx={x(m.v)} cy={206} r={7} fill={TPAL.accent} />
                <T x={x(m.v)} y={94} size={15} bold color={TPAL.blueprint}>
                  {m.t}
                </T>
                <T x={x(m.v)} y={236} size={16} bold color={TPAL.accent}>
                  {m.r}
                </T>
              </g>
            ) : null,
          )}
        </>
      )}
    </Lienzo>
  );
}

function ConvertScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Una lectura de 51 equivale a 0,25 voltios y a 25 grados">
      {() => (
        <>
          <Block x={76} y={150} w={120} h={70} title="51" sub="lectura" color={TPAL.accent} />
          {beat >= 1 && (
            <g>
              <Flecha x1={138} y1={150} x2={178} y2={150} width={2.4} />
              <T x={158} y={104} size={13.5} bold color={TPAL.muted}>
                × 5 ÷ 1023
              </T>
              <Block x={240} y={150} w={120} h={70} title="0,25 V" sub="tensión" color={TPAL.blueprint} />
            </g>
          )}
          {beat >= 2 && (
            <g>
              <Flecha x1={302} y1={150} x2={342} y2={150} width={2.4} />
              <T x={322} y={104} size={13.5} bold color={TPAL.muted}>
                ÷ 0,01
              </T>
              <Block x={404} y={150} w={120} h={70} title="25 °C" sub="temperatura" color={TPAL.warn} />
              <Badge x={240} y={240} text="el sensor da 0,01 V por grado" tone="blue" />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ThresholdScene({ beat }: { beat: number }) {
  const y = (v: number) => 262 - (v / 1023) * 210;
  const bars = [
    { t: "noche", v: 80, c: "#1e3a5f" },
    { t: "nublado", v: 420, c: "#94a3b8" },
    { t: "sol", v: 850, c: "#facc15" },
  ];
  return (
    <Lienzo label="Lecturas de luz: noche 80, nublado 420 y sol 850; un umbral de 250 separa la noche">
      {() => (
        <>
          <line x1={60} x2={400} y1={262} y2={262} stroke={TPAL.ink} strokeWidth={1.6} />
          {bars.map((b, k) => (
            <g key={b.t}>
              <rect x={90 + k * 105} y={q(y(b.v))} width={60} height={q(262 - y(b.v))} rx={3} fill={b.c} stroke={TPAL.ink} strokeWidth={1.4} />
              <T x={120 + k * 105} y={y(b.v) - 9} size={16} bold>
                {String(b.v)}
              </T>
              <T x={120 + k * 105} y={282} size={14.5} color={TPAL.muted}>
                {b.t}
              </T>
            </g>
          ))}
          {beat >= 1 && (
            <g>
              <path d={`M60,${q(y(250))} H190 M260,${q(y(250))} H295 M365,${q(y(250))} H400`} stroke={TPAL.accent} strokeWidth={2.4} strokeDasharray="7 5" />
              <T x={406} y={y(250) + 5} size={14.5} bold anchor="start" color={TPAL.accent}>
                umbral
              </T>
              <T x={431} y={y(250) + 24} size={14.5} bold color={TPAL.accent}>
                250
              </T>
            </g>
          )}
          {beat >= 2 && <Badge x={118} y={46} text="menos de 250; luz encendida" tone="ok" />}
        </>
      )}
    </Lienzo>
  );
}

function PlantsScene({ state, onChange }: { state: State; onChange: (s: Omit<State, "checked">) => void }) {
  const tested = state.checked;
  const on = waters(state);
  const res = checkWatering(state);
  const set = (d: Partial<State>) => onChange({ pin: state.pin, sign: state.sign, limit: state.limit, seen: state.seen, ...d });
  const dryOk = POTS.every((p, k) => !p.dry || on[k]);
  const wetOk = POTS.every((p, k) => p.dry || !on[k]);
  return (
    <Lienzo label={`Riego con ${PINS[state.pin]}; riega si la lectura es ${SIGNS[state.sign]} ${LIMITS[state.limit]}`}>
      {() => (
        <>
          <T x={122} y={30} size={13} color={TPAL.muted}>
            pulsa una maceta para medirla
          </T>
          {POTS.map((p, k) => {
            const x = 36 + k * 58;
            const ok = on[k] === p.dry;
            const measured = state.seen[k] || tested;
            return (
              <Press key={p.name} label={`medir la maceta ${p.name}`} pressed={state.seen[k]} onPress={() => set({ seen: state.seen.map((v, i) => v || i === k) })}>
                <rect x={x - 27} y={46} width={54} height={150} rx={7} fill="#ffffff" stroke={!tested ? TPAL.panelBorder : ok ? TPAL.ok : TPAL.warn} strokeWidth={tested ? 2.2 : 1.2} />
                <g pointerEvents="none">
                  {p.dry ? (
                    <path d={`M${x},132 V104 M${x},112 q-14,2 -17,16 M${x},108 q14,2 17,16`} fill="none" stroke="#a16207" strokeWidth={2.4} strokeLinecap="round" />
                  ) : (
                    <path d={`M${x},132 V94 M${x},112 q-16,-2 -18,-17 q17,0 18,17 M${x},104 q14,-2 16,-17 q-15,1 -16,17`} fill="#86efac" stroke={TPAL.ok} strokeWidth={1.7} />
                  )}
                  <path d={`M${x - 19},132 H${x + 19} L${x + 14},164 H${x - 14} Z`} fill="#c2703d" stroke={TPAL.ink} strokeWidth={1.4} strokeLinejoin="round" />
                  <T x={x} y={154} size={14} bold color="#ffffff">
                    {p.name}
                  </T>
                  {tested && on[k] && [-9, 0, 9].map((dx) => <path key={dx} d={`M${x + dx},58 q-4,7 0,10 q4,-3 0,-10`} fill={TPAL.water} transform={`translate(0 ${dx === 0 ? 8 : 0})`} />)}
                </g>
                <Display x={x} y={180} w={46} text={measured ? String(readPot(state.pin, k)) : "···"} />
              </Press>
            );
          })}
          <rect x={10} y={210} width={228} height={34} rx={6} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.4} />
          <T x={124} y={232} size={13.5} bold color={TPAL.accent}>
            {`si la lectura es ${SIGNS[state.sign]} ${LIMITS[state.limit]}, regar`}
          </T>
          {tested && <Badge x={124} y={274} text={res.ok ? "riega solo las secas" : on.every(Boolean) ? "riega todas" : on.some(Boolean) ? "reparte mal el agua" : "no riega ninguna"} tone={res.ok ? "ok" : "warn"} />}

          <Caption x={256} y={26} text="Pin del sensor" />
          {PINS.map((p, k) => (
            <Chip key={p} x={256 + k * 105} y={32} w={101} text={p} label={`sensor en el ${p}`} active={state.pin === k} onPress={() => set({ pin: k })} />
          ))}
          <Caption x={256} y={82} text="Riega si la lectura es" />
          {SIGNS.map((p, k) => (
            <Chip key={p} x={256 + k * 105} y={88} w={101} text={p} label={`lectura ${p}`} active={state.sign === k} onPress={() => set({ sign: k })} />
          ))}
          <Caption x={256} y={138} text="Umbral" />
          {LIMITS.map((v, k) => (
            <Chip key={v} x={256 + k * 42} y={144} w={39} text={String(v)} label={`umbral: ${v}`} active={state.limit === k} onPress={() => set({ limit: k })} />
          ))}
          <Caption x={256} y={196} text="Prueba" />
          <SpecRow x={256} y={202} w={208} label="riega las dos secas" value={tested ? (dryOk ? "sí" : "no") : "sin probar"} status={!tested ? "pending" : dryOk ? "ok" : "fail"} />
          <SpecRow x={256} y={230} w={208} label="no riega las húmedas" value={tested ? (wetOk ? "sí" : "no") : "sin probar"} status={!tested ? "pending" : wetOk ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L38SensoresAnalogicos() {
  const [state, setState] = useNotebookState("tec3-38", INITIAL, validate);
  const result = state.checked ? checkWatering(state) : null;
  const pages: NotebookPage[] = [
    { title: "De 0 a 1023", beats: 3, tutor: { say: ["Diez bits dan 1024 números. Como se empieza en 0, el último es 1023."], doubts: [{ id: "pin", label: "¿Sirve cualquier pin?", message: "No. Solo los pines analógicos, marcados A0, A1…, llevan un conversor detrás. Los demás leen 0 o 1." }] } },
    { title: "Del número a los grados", beats: 3, tutor: { say: ["El número por sí solo no significa nada: hay que saber qué da el sensor."], doubts: [{ id: "map", label: "¿Qué hace map()?", message: "Pasa un número de una escala a otra. Por ejemplo, convierte una lectura de 0 a 1023 en un ángulo de 0° a 180°." }] } },
    { title: "Medir antes de decidir", beats: 3, tutor: { say: ["El umbral no se adivina: se mide en el sitio real y se elige un valor intermedio."] } },
    { title: "Riega solo la tierra seca", done: result?.ok === true, tutor: { say: ["Mide primero las cuatro macetas, como harías con la consola de la placa."], doubts: [{ id: "pista", label: "Dame una pista", message: "Las secas dan 180 y 350; las húmedas, 540 y 760. Busca un umbral que quede entre los dos grupos." }] } },
  ];
  return (
    <Notebook lessonId="tec3-38" title="Leer sensores analógicos" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; lectura analógica"
              title="De 0 a 1023"
              beat={beat}
              steps={[
                <p key="a">Un <strong>pin analógico</strong> mide la tensión y entrega un número. A 0&nbsp;V le corresponde 0 y a 5&nbsp;V, 1023.</p>,
                <p key="b">Los valores intermedios guardan la proporción: 2,5&nbsp;V dan, más o menos, 512.</p>,
                <p key="c">La cuarta parte, 1,25&nbsp;V, da unos 256.</p>,
              ]}
            >
              <RangeScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; conversión"
              title="Del número a los grados"
              beat={beat}
              steps={[
                <p key="a">Un sensor de temperatura da una lectura de 51. ¿Cuántos grados son?</p>,
                <div key="b">
                  <p>Primero se calcula la tensión:</p>
                  <Formula tex={String.raw`51\cdot\dfrac{5}{1023} \approx 0{,}25\ \text{V}`} />
                </div>,
                <div key="c">
                  <p>Este sensor da 0,01&nbsp;V por cada grado:</p>
                  <Formula tex={String.raw`\dfrac{0{,}25}{0{,}01} = 25\ ^\circ\text{C}`} />
                </div>,
              ]}
            >
              <ConvertScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; umbral"
              title="Medir antes de decidir"
              beat={beat}
              steps={[
                <p key="a">Para una luz automática se anota lo que lee el sensor en cada situación.</p>,
                <p key="b">Después se elige un <strong>umbral</strong> entre la noche y el día nublado.</p>,
                <div key="c">
                  <p>El programa compara: si la lectura es menor que 250, enciende la luz.</p>
                  <Note tone="blue">Las lecturas se ven en la consola serie, una ventana del ordenador en la que escribe la placa.</Note>
                </div>,
              ]}
            >
              <ThresholdScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="calibrar un sensor"
            title="Riega solo la tierra seca"
            lead={<>El sistema debe regar las macetas C y D, que están secas, y dejar las otras dos como están.</>}
            hint="Mide las macetas y elige el pin del sensor, la comparación y el umbral."
            action="Poner en marcha el riego"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <PlantsScene state={state} onChange={(w) => setState((s) => ({ ...w, checked: s.checked && w.pin === s.pin && w.sign === s.sign && w.limit === s.limit }))} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
