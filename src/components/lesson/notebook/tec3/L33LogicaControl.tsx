"use client";

import { GateSymbol, combinations } from "../interactivos/Puertas";
import { Notebook, type NotebookPage } from "../notebook";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Buzzer, CurrentFlow, Dot, Switch, TechBattery, TechLamp } from "../tec1/circuitos";
import { Badge, TPAL, useLiveClock } from "../tec1/dibujo-tec";
import { TruthTable } from "./control";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press } from "./piezas";

/** Tecnología 3.º ESO · 05 Control y automatización · 5. Del enunciado a la tabla de verdad. */

/** Lo que cabe en un hueco del circuito: nada, un cable o el contacto de un sensor. */
export const PARTS = ["vacío", "cable", "armada", "puerta", "ventana"] as const;
const SHORT = ["", "", "A", "P", "V"] as const;

/** Dos parejas de huecos en paralelo (0 con 1, 2 con 3), una detrás de otra. */
export type Slots = [number, number, number, number];
export const CASES = combinations(3);
export const wantsSiren = ([a, p, v]: boolean[]) => a && (p || v);

const conducts = (part: number, bits: boolean[]) => part === 1 || (part >= 2 && bits[part - 2]);
export const rings = (s: Slots, bits: boolean[]) => (conducts(s[0], bits) || conducts(s[1], bits)) && (conducts(s[2], bits) || conducts(s[3], bits));

const describe = ([a, p, v]: boolean[]) => `${a ? "armada" : "desarmada"}, ${p && v ? "con puerta y ventana abiertas" : p ? "con la puerta abierta" : v ? "con la ventana abierta" : "con todo cerrado"}`;

export function checkSiren(s: Slots) {
  if ((s[0] === 0 && s[1] === 0) || (s[2] === 0 && s[3] === 0)) return { ok: false, message: "Hay un tramo sin ningún contacto: la corriente no puede llegar nunca a la sirena." };
  const wrong = CASES.filter((c) => rings(s, c) !== wantsSiren(c));
  if (wrong.length === 0) return { ok: true, message: "Los ocho casos coinciden. «Armada» queda en serie, y puerta y ventana, en paralelo entre sí." };
  const c = wrong[0];
  return { ok: false, message: `Fallan ${wrong.length} de 8 casos. ${describe(c).charAt(0).toUpperCase()}${describe(c).slice(1)}, la sirena ${rings(s, c) ? "suena y no debería" : "se queda callada"}.` };
}

type State = { slots: Slots; sel: number; checked: boolean };
const INITIAL: State = { slots: [0, 0, 0, 0], sel: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const slots = Array.isArray(s.slots) ? s.slots : [];
  return { slots: [0, 1, 2, 3].map((k) => index(slots[k], 5, 0)) as Slots, sel: index(s.sel, 4, 0), checked: s.checked === true };
};

function StatementScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Del enunciado de un ventilador a sus puertas: encendido y, a la vez, calor o humo">
      {() => (
        <>
          <rect x={20} y={20} width={440} height={64} rx={8} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.4} />
          <T x={240} y={46} size={15} bold>
            El ventilador gira si está encendido
          </T>
          <T x={240} y={70} size={15} bold>
            y hace calor o hay humo
          </T>
          {[
            { t: "encendido", y: 126 },
            { t: "calor", y: 186 },
            { t: "humo", y: 246 },
          ].map((e) => (
            <g key={e.t}>
              <rect x={24} y={e.y - 17} width={96} height={34} rx={6} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.8} />
              <T x={72} y={e.y + 5} size={14.5} bold color={TPAL.blueprint}>
                {e.t}
              </T>
            </g>
          ))}
          <rect x={362} y={143} width={98} height={34} rx={6} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.8} />
          <T x={411} y={165} size={14.5} bold color={TPAL.ok}>
            ventilador
          </T>
          {beat >= 1 && (
            <g>
              <path d="M120,186 H150 V207 H200 M120,246 H150 V225 H200" fill="none" stroke={TPAL.ink} strokeWidth={2} />
              <GateSymbol x={200} y={216} gate="OR" k={1.3} />
              <T x={200} y={262} size={14.5} bold color={TPAL.accent}>
                «o»; OR
              </T>
            </g>
          )}
          {beat >= 2 && (
            <g>
              <path d="M226,216 H256 V170 H300 M120,126 H256 V150 H300 M300,160 H362" fill="none" stroke={TPAL.ink} strokeWidth={2} />
              <GateSymbol x={300} y={160} gate="AND" k={1.3} />
              <T x={300} y={126} size={14.5} bold color={TPAL.accent}>
                «y»; AND
              </T>
            </g>
          )}
          <Badge x={240} y={298} text={beat === 0 ? "tres entradas; una salida" : beat === 1 ? "calor o humo" : "encendido y (calor o humo)"} tone={beat === 2 ? "ok" : "blue"} />
        </>
      )}
    </Lienzo>
  );
}

function ContactsScene({ beat }: { beat: number }) {
  const t = useLiveClock(beat >= 1, 1);
  return (
    <Lienzo label="Dos contactos en serie equivalen a una AND y dos en paralelo a una OR">
      {() => (
        <>
          <CurrentFlow points={[[50, 74], [50, 44], [430, 44], [430, 124], [50, 124], [50, 98]]} active={false} />
          <TechBattery x={50} y={86} />
          <Switch x={170} y={44} closed />
          <Switch x={270} y={44} closed={false} />
          <TechLamp x={430} y={84} />
          <Badge x={240} y={86} text="serie; hacen falta los dos" tone="blue" />
          <T x={170} y={24} size={14} bold color={TPAL.ok}>
            A; 1
          </T>
          <T x={270} y={24} size={14} bold color={TPAL.muted}>
            B; 0
          </T>
          {beat >= 1 && (
            <g>
              <CurrentFlow points={[[160, 200], [160, 230], [280, 230], [280, 200]]} active={false} />
              <CurrentFlow points={[[50, 232], [50, 200], [430, 200], [430, 290], [50, 290], [50, 256]]} active phase={t} />
              <TechBattery x={50} y={244} />
              <Switch x={220} y={200} closed />
              <Switch x={220} y={230} closed={false} />
              <Dot x={160} y={200} />
              <Dot x={280} y={200} />
              <TechLamp x={430} y={245} glow={0.9} />
              <T x={220} y={180} size={14} bold color={TPAL.ok}>
                A; 1
              </T>
              <T x={262} y={250} size={14} bold color={TPAL.muted}>
                B; 0
              </T>
              <Badge x={240} y={270} text="paralelo; basta con uno" tone="ok" />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ParenthesesScene({ beat }: { beat: number }) {
  const wrong = ([a, p, v]: boolean[]) => (a && p) || v;
  return (
    <Lienzo label="Tablas de armada y (puerta o ventana) y de (armada y puerta) o ventana: difieren en dos filas">
      {() => (
        <>
          <T x={122} y={34} size={14.5} bold color={TPAL.ok}>
            A y (P o V)
          </T>
          <TruthTable x={34} y={50} w={176} rowH={25} heads={["A", "P", "V"]} rows={CASES.map((bits) => ({ bits, want: wantsSiren(bits) }))} />
          {beat >= 1 && (
            <g>
              <T x={358} y={34} size={14.5} bold color={TPAL.warn}>
                (A y P) o V
              </T>
              <TruthTable x={270} y={50} w={176} rowH={25} heads={["A", "P", "V"]} rows={CASES.map((bits) => ({ bits, want: wrong(bits) }))} />
              {CASES.map((bits, k) => (wrong(bits) !== wantsSiren(bits) ? <rect key={k} x={271} y={50 + 25 * (k + 1) + 1} width={174} height={23} rx={4} fill={TPAL.warn} fillOpacity={0.14} stroke={TPAL.warn} strokeWidth={1.6} /> : null))}
              <Badge x={358} y={298} text="suena sin estar armada" tone="warn" />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

const SLOT_AT = [
  { x: 80, y: 64 },
  { x: 80, y: 124 },
  { x: 172, y: 64 },
  { x: 172, y: 124 },
] as const;

function SirenScene({ state, onChange }: { state: State; onChange: (slots: Slots, sel: number) => void }) {
  const tested = state.checked;
  const res = checkSiren(state.slots);
  const t = useLiveClock(tested && res.ok, 1);
  return (
    <Lienzo label={`Circuito de la sirena con ${state.slots.map((s) => PARTS[s]).join(", ")}`}>
      {() => (
        <>
          <path d="M22,196 V94 H38 M38,64 V124 M38,64 H54 M38,124 H54 M106,64 H146 M106,124 H146 M126,64 V124 M198,64 H214 M198,124 H214 M214,64 V124 M214,94 H230 V250 H142 M110,250 H22 V220" fill="none" stroke={TPAL.ink} strokeWidth={2} />
          <TechBattery x={22} y={208} />
          <Buzzer x={126} y={250} on={tested && res.ok} phase={t} />
          <T x={126} y={274} size={13} bold>
            sirena
          </T>
          {[
            [38, 94],
            [126, 64],
            [126, 124],
            [214, 94],
          ].map(([x, y]) => (
            <Dot key={`${x}-${y}`} x={x} y={y} />
          ))}
          {SLOT_AT.map((p, k) => {
            const part = state.slots[k];
            const active = state.sel === k;
            return (
              <Press key={k} label={`hueco ${k + 1}: ${PARTS[part]}`} pressed={active} onPress={() => onChange(state.slots, k)}>
                <rect x={p.x - 26} y={p.y - 25} width={52} height={42} rx={6} fill={active ? TPAL.accentSoft : "#ffffff"} stroke={active ? TPAL.accent : TPAL.steelDark} strokeWidth={active ? 2 : 1.3} strokeDasharray={part === 0 ? "4 4" : undefined} />
                {part === 1 && <path d={`M${p.x - 26},${p.y} h52`} stroke={TPAL.ink} strokeWidth={2.4} />}
                {part >= 2 && (
                  <g>
                    <path d={`M${p.x - 26},${p.y} h12 M${p.x + 14},${p.y} h12`} stroke={TPAL.ink} strokeWidth={2} />
                    <path d={`M${p.x - 14},${p.y} L${p.x + 10},${p.y - 13}`} stroke={TPAL.blueprint} strokeWidth={2.4} strokeLinecap="round" />
                    <circle cx={p.x - 14} cy={p.y} r={3} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.5} />
                    <circle cx={p.x + 14} cy={p.y} r={3} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.5} />
                    <T x={p.x} y={p.y + 13} size={13} bold color={TPAL.blueprint}>
                      {SHORT[part]}
                    </T>
                  </g>
                )}
              </Press>
            );
          })}
          <T x={126} y={186} size={12.5} color={TPAL.muted}>
            A, P y V se cierran con un 1
          </T>
          {tested && <Badge x={126} y={300} text={res.ok ? "suena solo cuando debe" : "la alarma falla"} tone={res.ok ? "ok" : "warn"} />}

          <Caption x={256} y={26} text={`Pieza para el hueco ${state.sel + 1}`} />
          {PARTS.map((name, k) => (
            <Chip key={name} x={256 + (k % 3) * 70} y={32 + Math.floor(k / 3) * 28} w={66} text={name} label={`poner ${name}`} active={state.slots[state.sel] === k} onPress={() => onChange(state.slots.map((v, i) => (i === state.sel ? k : v)) as Slots, state.sel)} />
          ))}
          <TruthTable x={256} y={102} w={208} rowH={22} heads={["A", "P", "V"]} out="debe" got="suena" rows={CASES.map((bits) => ({ bits, want: wantsSiren(bits), got: tested ? rings(state.slots, bits) : undefined }))} />
        </>
      )}
    </Lienzo>
  );
}

export default function L33LogicaControl() {
  const [state, setState] = useNotebookState("tec3-33", INITIAL, validate);
  const result = state.checked ? checkSiren(state.slots) : null;
  const pages: NotebookPage[] = [
    { title: "Del enunciado a las puertas", beats: 3, tutor: { say: ["Subraya primero las entradas y la salida. Después busca las palabras «y», «o» y «no»."] } },
    { title: "Contactos en serie y en paralelo", beats: 2, tutor: { say: ["La lógica no necesita chips: también sale de cómo se conectan los contactos."] } },
    { title: "Los paréntesis cambian la alarma", beats: 2, tutor: { say: ["Busca las filas en las que las dos tablas no coinciden."], doubts: [{ id: "cuatro", label: "¿Y si añado un detector de movimiento?", message: "Con cuatro entradas hay 16 filas. Sonaría en 7: las 8 en que está armada menos la de todo en reposo." }] } },
    { title: "Cablea la alarma", done: result?.ok === true, tutor: { say: ["Un hueco vacío corta su rama; un cable la deja siempre cerrada."], doubts: [{ id: "pista", label: "Dame una pista", message: "Una pareja de huecos en paralelo es un «o». Las dos parejas, una detrás de otra, son un «y»." }] } },
  ];
  return (
    <Notebook lessonId="tec3-33" title="Del enunciado a la tabla de verdad" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; método"
              title="Del enunciado a las puertas"
              beat={beat}
              steps={[
                <p key="a">Primero se identifican las <strong>entradas</strong> y la <strong>salida</strong>. Cada una vale 0 o 1.</p>,
                <p key="b">Después se traducen las palabras: «o» es una OR, «y» es una AND y «no» es una NOT.</p>,
                <p key="c">«Calor o humo» va junto y pasa a una AND con el encendido. Al final se comprueban todos los casos en la tabla.</p>,
              ]}
            >
              <StatementScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; contactos"
              title="Contactos en serie y en paralelo"
              beat={beat}
              steps={[
                <p key="a">Dos contactos <strong>en serie</strong> solo dejan pasar la corriente si se cierran los dos. Es un «y».</p>,
                <div key="b">
                  <p><strong>En paralelo</strong> basta con cerrar uno. Es un «o».</p>
                  <Note tone="blue">Un contacto que se abre al accionarlo hace de «no». Así funciona una seta de emergencia.</Note>
                </div>,
              ]}
            >
              <ContactsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; prioridad"
              title="Los paréntesis cambian la alarma"
              beat={beat}
              steps={[
                <p key="a">Una alarma suena si está armada <strong>y</strong> se abre la puerta <strong>o</strong> la ventana. Puerta y ventana se agrupan antes.</p>,
                <p key="b">Si se agrupa «armada y puerta», la ventana hace sonar la sirena aunque la alarma esté apagada.</p>,
              ]}
            >
              <ParenthesesScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="montar con contactos"
            title="Cablea la alarma"
            lead={<>La sirena debe sonar si la alarma está armada (A) y se abre la puerta (P) o la ventana (V).</>}
            hint="Pulsa un hueco del circuito y elige qué pieza va en él. Puede quedar vacío."
            action="Probar los ocho casos"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <SirenScene state={state} onChange={(slots, sel) => setState((s) => ({ slots, sel, checked: s.checked && slots === s.slots }))} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
