"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { SUN, SUN_SOFT } from "../tec3/energia";
import { Flecha } from "../tec3/electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";

/** Tecnología 4.º ESO · 01 Proyectos de ingeniería · 1. Del problema al producto: necesidades y especificaciones. */

export const REACH = [30, 50, 70] as const;
export const HOURS = [2, 4, 6] as const;
export const MASS = [120, 150, 170, 200] as const;
export const PRICE = [14, 18, 22] as const;
/** Lo que pide la excursión: ver la señal, llegar con luz y no cargar la frente. */
export const NEED = { reach: 50, hours: 3.5, mass: 170 } as const;
const LEDS = [
  { lm: 100, watts: 1, cost: 2 },
  { lm: 200, watts: 2, cost: 4 },
  { lm: 400, watts: 4, cost: 7 },
] as const;
/** Energía de una pila AA recargable (Wh). */
const CELL = 2.5;
export type Spec = { reach: number; hours: number; mass: number; price: number };
export type Lamp = { lm: number; cells: number; light: boolean; reach: number; hours: number; mass: number; price: number };
/** Todas las linternas que sabe hacer la fábrica, de la más barata a la más cara. */
export const CATALOG: readonly Lamp[] = LEDS.flatMap((l) =>
  [1, 2, 3, 4].flatMap((cells) =>
    [false, true].map((light) => ({
      lm: l.lm,
      cells,
      light,
      reach: 40 * Math.sqrt(l.lm / 100),
      hours: (cells * CELL) / l.watts,
      mass: (light ? 30 : 70) + 30 * cells,
      price: 6 + l.cost + 1.5 * cells + (light ? 2 : 0),
    })),
  ),
).sort((a, b) => a.price - b.price);
/** La fábrica construye lo más barato que cumple el pliego, sin preguntar nada más. */
export const build = (s: Spec): Lamp | null => CATALOG.find((l) => l.reach >= REACH[s.reach] && l.hours >= HOURS[s.hours] && l.mass <= MASS[s.mass] && l.price <= PRICE[s.price]) ?? null;

export function checkSpec(s: Spec) {
  const l = build(s);
  if (!l) return { ok: false, message: `La fábrica no puede hacerla. Alumbrar a ${REACH[s.reach]} m durante ${HOURS[s.hours]} h pide pilas, y las pilas pesan y cuestan: no caben en ${MASS[s.mass]} g y ${PRICE[s.price]} €.` };
  if (l.reach < NEED.reach) return { ok: false, message: `Cumple tu pliego, pero alumbra a ${n(l.reach, 0)} m y la señal está a 50. El pliego no lo exigía.` };
  if (l.hours < NEED.hours) return { ok: false, message: `Cumple tu pliego, pero se apaga a las ${n(l.hours)} h y la excursión dura 3,5. El pliego no lo exigía.` };
  if (l.mass > NEED.mass) return { ok: false, message: `Cumple tu pliego, pero pesa ${l.mass} g y molesta en la frente. La fábrica ha usado la carcasa más barata, que es la pesada.` };
  return { ok: true, message: `Alumbra a ${n(l.reach, 0)} m durante ${n(l.hours)} h y pesa ${l.mass} g. El pliego ha dicho lo que hacía falta.` };
}

type State = Spec & { checked: boolean };
const INITIAL: State = { reach: 0, hours: 0, mass: 3, price: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { reach: index(s.reach, 3, 0), hours: index(s.hours, 3, 0), mass: index(s.mass, 4, 3), price: index(s.price, 3, 2), checked: s.checked === true };
};

function TranslateScene({ beat }: { beat: number }) {
  const rows = [
    ["que alumbre lejos", "alcance ≥ 50 m"],
    ["que dure la ruta", "autonomía ≥ 4 h"],
    ["que no moleste", "masa ≤ 170 g"],
  ];
  return (
    <Lienzo label={beat === 0 ? "Tres deseos del cliente" : "Cada deseo se traduce en un valor medible"}>
      {() => (
        <>
          <T x={118} y={48} size={16} bold color={TPAL.accent}>
            lo que pide el cliente
          </T>
          {beat >= 1 && (
            <T x={364} y={48} size={16} bold color={TPAL.ok}>
              lo que se mide
            </T>
          )}
          {rows.map(([a, b], k) => (
            <g key={a}>
              <rect x={24} y={70 + k * 70} width={188} height={48} rx={8} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2} />
              <T x={118} y={100 + k * 70} size={16} bold>
                {a}
              </T>
              {beat >= 1 && (
                <g>
                  <Flecha x1={220} y1={94 + k * 70} x2={268} y2={94 + k * 70} width={2.6} />
                  <rect x={276} y={70 + k * 70} width={180} height={48} rx={8} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2} />
                  <T x={366} y={100 + k * 70} size={16} bold>
                    {b}
                  </T>
                </g>
              )}
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function QualityScene({ beat }: { beat: number }) {
  const cols = ["LED", "pilas", "carcasa"];
  const rows: [string, number, number[]][] = [
    ["alumbra lejos", 4, [9, 3, 0]],
    ["dura mucho", 5, [3, 9, 0]],
    ["pesa poco", 3, [0, 9, 9]],
  ];
  const sums = cols.map((_, c) => rows.reduce((s, r) => s + r[1] * r[2][c], 0));
  return (
    <Lienzo label={beat === 0 ? "Casa de la calidad: necesidades, importancia y relación con cada parte" : `Prioridad de cada parte: ${cols.map((c, k) => `${c} ${sums[k]}`).join(", ")}`}>
      {() => (
        <>
          <T x={188} y={52} size={13.5} color={TPAL.muted}>
            importancia
          </T>
          {cols.map((c, k) => (
            <T key={c} x={272 + k * 78} y={52} size={16} bold>
              {c}
            </T>
          ))}
          {rows.map(([name, w, rel], r) => (
            <g key={name}>
              <T x={142} y={92 + r * 52} size={16} bold anchor="end">
                {name}
              </T>
              <T x={188} y={92 + r * 52} size={18} bold color={TPAL.accent}>
                {String(w)}
              </T>
              {rel.map((v, c) => (
                <g key={c}>
                  <rect x={233 + c * 78} y={62 + r * 52} width={78} height={52} fill={v === 9 ? "#bfdbfe" : v === 3 ? TPAL.blueprintSoft : "#ffffff"} stroke={TPAL.steelStroke} strokeWidth={1.6} />
                  <T x={272 + c * 78} y={94 + r * 52} size={18} bold color={v ? TPAL.blueprint : TPAL.steelDark}>
                    {String(v)}
                  </T>
                </g>
              ))}
            </g>
          ))}
          {beat >= 1 && (
            <g>
              <T x={208} y={254} size={16} bold anchor="end">
                prioridad
              </T>
              {sums.map((v, c) => (
                <g key={c}>
                  <rect x={239 + c * 78} y={230} width={66} height={38} rx={6} fill={c === 1 ? TPAL.okSoft : "#ffffff"} stroke={c === 1 ? TPAL.ok : TPAL.panelBorder} strokeWidth={2} />
                  <T x={272 + c * 78} y={256} size={20} bold color={c === 1 ? TPAL.ok : TPAL.ink}>
                    {String(v)}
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

function TwoTestsScene({ beat }: { beat: number }) {
  const box = (x: number, y: number, w: number, a: string, c: string, soft: string) => (
    <g>
      <rect x={x} y={y} width={w} height={54} rx={9} fill={soft} stroke={c} strokeWidth={2.2} />
      <T x={x + w / 2} y={y + 34} size={17} bold color={c}>
        {a}
      </T>
    </g>
  );
  return (
    <Lienzo label={beat === 0 ? "El producto se compara con el pliego" : "El producto se compara con el pliego y también con la necesidad"}>
      {() => (
        <>
          {beat >= 1 && box(22, 60, 126, "necesidad", TPAL.accent, TPAL.accentSoft)}
          {box(177, 60, 126, "pliego", TPAL.blueprint, TPAL.blueprintSoft)}
          {box(332, 60, 126, "producto", TPAL.ink, "#ffffff")}
          {beat >= 1 && <Flecha x1={153} y1={87} x2={173} y2={87} width={2.4} />}
          <Flecha x1={308} y1={87} x2={328} y2={87} width={2.4} />
          <path d="M380,122 V158 H240 V126" fill="none" stroke={TPAL.blueprint} strokeWidth={2.4} />
          <Flecha x1={240} y1={140} x2={240} y2={119} color={TPAL.blueprint} width={2.4} />
          <T x={310} y={178} size={15.5} bold color={TPAL.blueprint}>
            ¿cumple el pliego?
          </T>
          {beat >= 1 && (
            <g>
              <path d="M412,122 V212 H85 V126" fill="none" stroke={TPAL.accent} strokeWidth={2.4} />
              <Flecha x1={85} y1={140} x2={85} y2={119} color={TPAL.accent} width={2.4} />
              <T x={248} y={234} size={15.5} bold color={TPAL.accent}>
                ¿resuelve el problema?
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function LampScene({ state, onChange }: { state: State; onChange: (s: Spec) => void }) {
  const tested = state.checked;
  const lamp = tested ? build(state) : null;
  const ok = tested && checkSpec(state).ok;
  const spec: Spec = { reach: state.reach, hours: state.hours, mass: state.mass, price: state.price };
  const row = (y: number, title: string, key: keyof Spec, values: readonly number[], unit: string, sign: string, name: string) => {
    const w = values.length === 4 ? 49 : 66;
    return (
      <g>
        <Caption x={256} y={y} text={title} />
        {values.map((v, k) => (
          <Chip key={v} x={256 + k * (w + 4)} y={y + 6} w={w} text={`${v} ${unit}`} label={`${name} ${v} ${unit}`} active={state[key] === k} onPress={() => onChange({ ...spec, [key]: k })} />
        ))}
        <T x={464} y={y} size={11} color={TPAL.muted} anchor="end">
          {sign}
        </T>
      </g>
    );
  };
  const px = 2.2;
  const status = (good: boolean) => (!tested ? "pending" : lamp && good ? "ok" : "fail") as "pending" | "ok" | "fail";
  return (
    <Lienzo label={`Pliego: alcance ${REACH[state.reach]} m, ${HOURS[state.hours]} h, ${MASS[state.mass]} g y ${PRICE[state.price]} €`}>
      {() => (
        <>
          <Caption x={12} y={26} text="Lo que hace la fábrica" />
          <rect x={10} y={34} width={226} height={92} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.4} />
          {lamp ? (
            <g pointerEvents="none">
              <path d="M34,52 C24,68 24,92 34,108" fill="none" stroke={TPAL.steelStroke} strokeWidth={4} strokeLinecap="round" />
              <rect x={36} y={62} width={34} height={36} rx={5} fill={lamp.light ? TPAL.waterSoft : TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2} />
              <circle cx={74} cy={80} r={7 + lamp.lm / 100} fill={SUN_SOFT} stroke={SUN} strokeWidth={2} />
              {Array.from({ length: lamp.cells }, (_, k) => (
                <g key={k}>
                  <rect x={104 + k * 17} y={60} width={12} height={36} rx={2} fill="#bbf7d0" stroke={TPAL.ok} strokeWidth={1.6} />
                  <rect x={107 + k * 17} y={56} width={6} height={4} fill={TPAL.ok} />
                </g>
              ))}
              <T x={136} y={114} size={11.5} color={TPAL.muted}>
                {`${lamp.cells} ${lamp.cells === 1 ? "pila" : "pilas"}`}
              </T>
              <T x={228} y={74} size={13} bold anchor="end">
                {`${lamp.mass} g`}
              </T>
              <T x={228} y={96} size={13} bold anchor="end">
                {`${n(lamp.price)} €`}
              </T>
            </g>
          ) : (
            <T x={123} y={84} size={14} color={tested ? TPAL.warn : TPAL.muted} bold>
              {tested ? "no hay ninguna posible" : "espera tu pliego"}
            </T>
          )}
          <Caption x={12} y={150} text="La excursión de noche" />
          <path d="M8,226 H238" stroke={TPAL.ink} strokeWidth={2} />
          {lamp && <path d={`M30,192 L${q(30 + lamp.reach * px)},180 V226 H${q(30 + lamp.reach * px * 0.25)} Z`} fill="#fde68a" fillOpacity={0.75} />}
          <circle cx={24} cy={189} r={6} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2} />
          <path d="M24,195 V212 L17,226 M24,212 L31,226 M24,201 L33,206" fill="none" stroke={TPAL.ink} strokeWidth={2} strokeLinecap="round" />
          <path d="M140,226 V202" stroke={TPAL.woodStroke} strokeWidth={3} />
          <path d="M126,186 H150 L158,194 L150,202 H126 Z" fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={2} strokeLinejoin="round" />
          <T x={140} y={242} size={12} bold>
            señal a 50 m
          </T>
          <T x={12} y={268} size={12} bold anchor="start">
            luz
          </T>
          <rect x={44} y={258} width={140} height={13} fill="#ffffff" stroke={TPAL.steelDark} strokeWidth={1.4} />
          {lamp && <rect x={44} y={258} width={q(Math.min(1, lamp.hours / NEED.hours) * 140)} height={13} fill="#fde68a" stroke={SUN} strokeWidth={1.4} />}
          <T x={192} y={269} size={12} bold anchor="start">
            3,5 h
          </T>
          {tested && <Badge x={122} y={298} text={ok ? "pliego acertado" : lamp ? "cumple, pero no sirve" : "pliego imposible"} tone={ok ? "ok" : "warn"} />}

          {row(26, "Alcance", "reach", REACH, "m", "como mínimo", "alcance mínimo")}
          {row(74, "Duración", "hours", HOURS, "h", "como mínimo", "duración mínima")}
          {row(122, "Masa", "mass", MASS, "g", "como máximo", "masa máxima")}
          {row(170, "Precio", "price", PRICE, "€", "como máximo", "precio máximo")}
          <Caption x={256} y={222} text="Prueba en la excursión" />
          <SpecRow x={256} y={228} w={208} label="ve la señal" value={!tested ? "sin probar" : lamp ? `${n(lamp.reach, 0)} m` : "no hay"} status={status(!!lamp && lamp.reach >= NEED.reach)} />
          <SpecRow x={256} y={254} w={208} label="luz hasta el final" value={!tested ? "sin probar" : lamp ? `${n(lamp.hours)} h` : "no hay"} status={status(!!lamp && lamp.hours >= NEED.hours)} />
          <SpecRow x={256} y={280} w={208} label="cómoda; hasta 170 g" value={!tested ? "sin probar" : lamp ? `${lamp.mass} g` : "no hay"} status={status(!!lamp && lamp.mass <= NEED.mass)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L01Pliego() {
  const [state, setState] = useNotebookState("tec4-01", INITIAL, validate);
  const result = state.checked ? checkSpec(state) : null;
  const pages: NotebookPage[] = [
    { title: "De deseos a números", beats: 2, tutor: { say: ["Antes de traducir, averigua quién lo va a usar, dónde y cuánto tiempo."], doubts: [{ id: "dif", label: "¿En qué se diferencian?", message: "El requisito es lo que alguien desea. La especificación es un valor que se puede medir para saber si lo has conseguido." }] } },
    { title: "La casa de la calidad", beats: 2, tutor: { say: ["Se puntúa 9 si la relación es fuerte, 3 si es media y 0 si no hay."], doubts: [{ id: "uso", label: "¿Para qué sirve el total?", message: "Para saber a qué parte dedicar más esfuerzo. Aquí conviene cuidar las pilas antes que la carcasa." }] } },
    { title: "Cumplir y servir", beats: 2, tutor: { say: ["Un producto puede cumplir todo el pliego y no servir, si el pliego estaba mal."] } },
    { title: "Escribe el pliego", done: result?.ok === true, tutor: { say: ["La fábrica hará lo más barato que cumpla tu pliego. No adivinará lo que no escribas."], doubts: [{ id: "pista", label: "Dame una pista", message: "Exige un poco más de lo que pide la excursión en alcance y duración. Después limita la masa sin llegar a hacerla imposible." }] } },
  ];
  return (
    <Notebook lessonId="tec4-01" title="Necesidades y especificaciones" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; especificaciones"
              title="De deseos a números"
              beat={beat}
              steps={[
                <p key="a">Un proyecto empieza por una necesidad. El cliente la cuenta con <strong>requisitos</strong>, que expresan deseos.</p>,
                <p key="b">El equipo los traduce en <strong>especificaciones</strong>: valores que se pueden medir. Juntas forman el pliego de condiciones.</p>,
              ]}
            >
              <TranslateScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; prioridades"
              title="La casa de la calidad"
              beat={beat}
              steps={[
                <p key="a">Esta tabla relaciona cada necesidad con las partes del producto: 9 si influye mucho, 3 si influye algo y 0 si no influye.</p>,
                <div key="b">
                  <p>La <strong>prioridad</strong> suma importancia por relación. Para las pilas:</p>
                  <Formula tex={String.raw`4 \cdot 3 + 5 \cdot 9 + 3 \cdot 9 = 84`} />
                </div>,
              ]}
            >
              <QualityScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; dos pruebas"
              title="Cumplir y servir"
              beat={beat}
              steps={[
                <p key="a"><strong>Verificar</strong> es comprobar que el producto cumple el pliego.</p>,
                <div key="b">
                  <p><strong>Validar</strong> es comprobar que resuelve la necesidad de quien lo usa.</p>
                  <Note tone="blue">Si el pliego olvida algo, se puede cumplir entero y fallar.</Note>
                </div>,
              ]}
            >
              <TwoTestsScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="un pliego de condiciones"
            title="Escribe el pliego"
            lead={<>Encarga una linterna para una excursión nocturna de 3,5&nbsp;h. Hay que ver señales a 50&nbsp;m y, con más de 170&nbsp;g, molesta en la frente.</>}
            hint="Elige los límites del pliego. La fábrica construirá la linterna más barata que los cumpla."
            action="Fabricar y salir"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <LampScene state={state} onChange={(s) => setState({ ...s, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
