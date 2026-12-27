"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { BAND_X, COLORS, Carbon, Res, TOLERANCES, ohms } from "./electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press, SpecRow, n } from "./piezas";

/** Tecnología 3.º ESO · 04 Electricidad y electrónica · 2. Resistencias y código de colores. */

export const SUPPLY = 9;
/** Margen de corriente que admite el circuito, en mA. */
export const RANGE = [1.5, 2.5] as const;
export const E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82] as const;

/** Tres colores (cifra, cifra, ceros) y la tolerancia (0 oro, 1 plata). */
export type Bands = [number, number, number, number];

export const figures = (b: Bands) => b[0] * 10 + b[1];
export const nominal = (b: Bands) => figures(b) * 10 ** b[2];
export const limits = (b: Bands) => {
  const pct = TOLERANCES[b[3]].pct;
  return [(nominal(b) * (100 - pct)) / 100, (nominal(b) * (100 + pct)) / 100] as const;
};
/** Corriente menor y mayor que pueden salir con esa tolerancia, en mA. */
export const currents = (b: Bands) => {
  const [lo, hi] = limits(b);
  return [Math.round((SUPPLY / hi) * 1e5) / 100, Math.round((SUPPLY / lo) * 1e5) / 100] as const;
};

export function checkBands(b: Bands) {
  const f = figures(b);
  if (!(E12 as readonly number[]).includes(f)) return { ok: false, message: `Las dos primeras bandas dicen ${b[0]}${b[1]}, y en el cajón no hay ninguna resistencia que empiece así. Usa un par de cifras de la lista.` };
  const [lo, hi] = currents(b);
  const mid = Math.round((SUPPLY / nominal(b)) * 1e5) / 100;
  const inside = mid >= RANGE[0] && mid <= RANGE[1];
  const value = ohms(nominal(b));
  if (hi > RANGE[1]) return { ok: false, message: inside ? `Con ${value} justos valdría, pero la tolerancia permite que pasen ${n(hi)} mA, más de ${n(RANGE[1])}. Reduce la tolerancia o sube el valor.` : `Con ${value} pasan hasta ${n(hi)} mA, más de ${n(RANGE[1])}. Falta resistencia: mira la banda de los ceros.` };
  if (lo < RANGE[0]) return { ok: false, message: inside ? `Con ${value} justos valdría, pero la tolerancia permite que solo pasen ${n(lo)} mA, menos de ${n(RANGE[0])}. Reduce la tolerancia o baja el valor.` : `Con ${value} pueden pasar solo ${n(lo)} mA, menos de ${n(RANGE[0])}. Sobra resistencia.` };
  return { ok: true, message: `${value} ± ${TOLERANCES[b[3]].pct} %: la corriente queda entre ${n(lo)} y ${n(hi)} mA en cualquier caso.` };
}

type State = { bands: Bands; sel: number; checked: boolean };
const INITIAL: State = { bands: [1, 0, 1, 1], sel: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const b = Array.isArray(s.bands) ? s.bands : [];
  return { bands: [index(b[0], 10, 1), index(b[1], 10, 0), index(b[2], 10, 1), index(b[3], 2, 1)], sel: index(s.sel, 4, 0), checked: s.checked === true };
};

function KindsScene({ beat }: { beat: number }) {
  const cards = [
    { x: 16, y: 20, kind: "fija" as const, name: "fija", why: "siempre vale lo mismo", at: 0 },
    { x: 248, y: 20, kind: "pot" as const, name: "potenciómetro", why: "se ajusta con la mano", at: 1 },
    { x: 16, y: 172, kind: "ldr" as const, name: "LDR", why: "baja con la luz", at: 2 },
    { x: 248, y: 172, kind: "ntc" as const, name: "NTC", why: "baja con el calor", at: 2 },
  ];
  return (
    <Lienzo label="Símbolos de la resistencia fija, el potenciómetro, la LDR y la NTC">
      {() =>
        cards.map((c) => (
          <g key={c.name} opacity={beat >= c.at ? 1 : 0.12}>
            <rect x={c.x} y={c.y} width={216} height={136} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
            <line x1={c.x + 50} x2={c.x + 166} y1={c.y + 48} y2={c.y + 48} stroke={TPAL.ink} strokeWidth={2} />
            <Res x={c.x + 108} y={c.y + 48} kind={c.kind} />
            <T x={c.x + 108} y={c.y + 98} size={16} bold>
              {c.name}
            </T>
            <T x={c.x + 108} y={c.y + 120} size={13} color={TPAL.muted}>
              {c.why}
            </T>
          </g>
        ))
      }
    </Lienzo>
  );
}

function ReadScene({ beat }: { beat: number }) {
  const names = ["4", "7", "× 100", "± 5 %"];
  const shown = beat === 0 ? 2 : beat === 1 ? 3 : 4;
  return (
    <Lienzo label="Resistencia con bandas amarilla, violeta, roja y oro: 4700 ohmios">
      {() => (
        <>
          <Carbon x={240} y={92} k={1.35} bands={[COLORS[4].hex, COLORS[7].hex, COLORS[2].hex, TOLERANCES[0].hex].slice(0, shown)} />
          {names.slice(0, shown).map((t, k) => (
            <g key={t}>
              <line x1={q(240 + BAND_X[k] * 1.35)} x2={q(240 + BAND_X[k] * 1.35)} y1={134} y2={150} stroke={TPAL.muted} strokeWidth={1.4} />
              <T x={240 + BAND_X[k] * 1.35} y={172} size={18} bold color={k < 2 ? TPAL.blueprint : k === 2 ? TPAL.accent : TPAL.copperDark}>
                {t}
              </T>
            </g>
          ))}
          {COLORS.map((c, k) => (
            <g key={c.name}>
              <rect x={24 + k * 44} y={206} width={36} height={26} rx={4} fill={c.hex} stroke={TPAL.steelStroke} strokeWidth={1} />
              <T x={42 + k * 44} y={248} size={14} bold>
                {String(k)}
              </T>
              <T x={42 + k * 44} y={264} size={10.5} color={TPAL.muted}>
                {c.name}
              </T>
            </g>
          ))}
          {beat >= 1 && <Badge x={240} y={296} text={beat >= 2 ? "4700 Ω; 4,7 kΩ ± 5 %" : "47 y dos ceros; 4700 Ω"} tone="ok" />}
        </>
      )}
    </Lienzo>
  );
}

function ToleranceScene({ beat }: { beat: number }) {
  const px = (r: number) => 40 + ((r - 850) / 300) * 400;
  const bar = (y: number, lo: number, hi: number, c: string, name: string) => (
    <g>
      <rect x={q(px(lo))} y={y} width={q(px(hi) - px(lo))} height={30} rx={5} fill={c} fillOpacity={0.35} stroke={c} strokeWidth={1.6} />
      <T x={px(hi) + 12} y={y + 20} size={14} bold anchor="start">
        {name}
      </T>
      <T x={px(lo) + 6} y={y + 48} size={13} bold>
        {String(lo)}
      </T>
      <T x={px(hi) - 6} y={y + 48} size={13} bold>
        {String(hi)}
      </T>
    </g>
  );
  return (
    <Lienzo label="Una resistencia de 1000 ohmios puede valer entre 950 y 1050 con banda oro, y entre 900 y 1100 con banda plata">
      {() => (
        <>
          <line x1={30} x2={450} y1={266} y2={266} stroke={TPAL.ink} strokeWidth={1.6} />
          {[900, 950, 1000, 1050, 1100].map((r) => (
            <g key={r}>
              <line x1={q(px(r))} x2={q(px(r))} y1={260} y2={272} stroke={TPAL.ink} strokeWidth={1.4} />
              <T x={px(r)} y={290} size={12.5} color={TPAL.muted}>
                {`${r} Ω`}
              </T>
            </g>
          ))}
          <line x1={q(px(1000))} x2={q(px(1000))} y1={24} y2={260} stroke={TPAL.blueprint} strokeWidth={1.4} strokeDasharray="5 4" />
          {beat >= 1 && bar(70, 950, 1050, TOLERANCES[0].hex, "oro; ± 5 %")}
          {beat >= 2 && bar(168, 900, 1100, "#94a3b8", "plata; ± 10 %")}
        </>
      )}
    </Lienzo>
  );
}

function SeriesScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Cajón con las doce resistencias de la serie E12, de 10 a 82">
      {() => (
        <>
          <rect x={20} y={24} width={440} height={196} rx={8} fill="#f1f5f9" stroke={TPAL.steelStroke} strokeWidth={1.8} />
          {E12.map((v, k) => {
            const x = 30 + (k % 6) * 71;
            const y = 34 + Math.floor(k / 6) * 92;
            const hit = beat >= 2 && v === 82;
            return (
              <g key={v}>
                <rect x={x} y={y} width={65} height={84} rx={5} fill={hit ? TPAL.okSoft : "#ffffff"} stroke={hit ? TPAL.ok : TPAL.panelBorder} strokeWidth={hit ? 2 : 1.2} />
                <Carbon x={x + 32.5} y={y + 28} k={0.23} bands={[COLORS[Math.floor(v / 10)].hex, COLORS[v % 10].hex, COLORS[1].hex, TOLERANCES[0].hex]} />
                <T x={x + 32.5} y={y + 68} size={17} bold>
                  {String(v)}
                </T>
              </g>
            );
          })}
          {beat >= 1 && <Badge x={240} y={248} text="47; 470; 4700; 47 000 Ω" tone="blue" />}
          {beat >= 2 && <Badge x={240} y={290} text="hacen falta 700 Ω; se elige 820 Ω" tone="ok" />}
        </>
      )}
    </Lienzo>
  );
}

function PaintScene({ state, onChange }: { state: State; onChange: (s: Pick<State, "bands" | "sel">) => void }) {
  const { bands, sel } = state;
  const tested = state.checked;
  const known = (E12 as readonly number[]).includes(figures(bands));
  const [lo, hi] = currents(bands);
  const measured = tested && known;
  const px = (ma: number) => 24 + (Math.min(4, Math.max(0, ma)) / 4) * 200;
  const hexes = [COLORS[bands[0]].hex, COLORS[bands[1]].hex, COLORS[bands[2]].hex, TOLERANCES[bands[3]].hex];
  const names = [COLORS[bands[0]].name, COLORS[bands[1]].name, COLORS[bands[2]].name, TOLERANCES[bands[3]].name];
  const paint = (v: number) => onChange({ bands: bands.map((b, k) => (k === sel ? v : b)) as Bands, sel });
  const palette = sel === 3 ? TOLERANCES : COLORS;
  const loOk = lo >= RANGE[0];
  const hiOk = hi <= RANGE[1];
  return (
    <Lienzo label={`Resistencia con bandas ${names.join(", ")}`}>
      {() => (
        <>
          <Carbon x={124} y={82} k={0.9} bands={hexes} />
          {BAND_X.map((bx, k) => (
            <Press key={bx} label={`banda ${k + 1}: ${names[k]}`} pressed={sel === k} onPress={() => onChange({ bands, sel: k })}>
              <rect x={q(124 + bx * 0.9 - 13)} y={46} width={26} height={72} rx={5} fill={TPAL.accent} fillOpacity={0.001} stroke={sel === k ? TPAL.accent : "none"} strokeWidth={2} strokeDasharray="4 3" />
              <T x={124 + bx * 0.9} y={36} size={13} bold color={sel === k ? TPAL.accent : TPAL.muted}>
                {String(k + 1)}
              </T>
            </Press>
          ))}
          <T x={124} y={146} size={13} bold color={TPAL.muted}>
            {`cifras ${bands[0]} y ${bands[1]}; ${bands[2] === 1 ? "1 cero" : `${bands[2]} ceros`}; ± ${TOLERANCES[bands[3]].pct} %`}
          </T>

          <Caption x={24} y={186} text="Corriente medida en miliamperios" />
          <rect x={24} y={202} width={200} height={26} fill="#f8fafc" stroke={TPAL.steelStroke} strokeWidth={1.2} />
          <rect x={q(px(RANGE[0]))} y={202} width={q(px(RANGE[1]) - px(RANGE[0]))} height={26} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.2} />
          {measured && <rect x={q(px(lo))} y={207} width={q(Math.max(4, px(hi) - px(lo)))} height={16} rx={3} fill={loOk && hiOk ? TPAL.ok : TPAL.warn} />}
          {[0, 1, 2, 3, 4].map((v) => (
            <T key={v} x={px(v)} y={246} size={12.5} color={TPAL.muted}>
              {String(v)}
            </T>
          ))}
          {tested && <Badge x={124} y={286} text={!known ? "no está en el cajón" : loOk && hiOk ? "siempre dentro del margen" : lo >= 4 ? "la aguja se sale" : "puede salirse del margen"} tone={known && loOk && hiOk ? "ok" : "warn"} />}

          <Caption x={256} y={22} text={sel === 3 ? "Banda 4; tolerancia" : sel === 2 ? "Banda 3; ceros" : `Banda ${sel + 1}; cifra`} />
          {palette.map((c, k) => {
            const active = bands[sel] === k;
            const wide = sel === 3;
            const x = 256 + (k % (wide ? 2 : 5)) * (wide ? 105 : 42);
            const y = 30 + Math.floor(k / 5) * 52;
            return (
              <Press key={c.name} label={`pintar ${c.name}`} pressed={active} onPress={() => paint(k)}>
                <rect x={x} y={y} width={wide ? 99 : 36} height={30} rx={5} fill={c.hex} stroke={active ? TPAL.accent : TPAL.steelStroke} strokeWidth={active ? 3 : 1} />
                <T x={x + (wide ? 49.5 : 18)} y={y + 43} size={wide ? 12.5 : 10.5} color={TPAL.ink}>
                  {wide ? `${c.name}; ± ${TOLERANCES[k].pct} %` : c.name}
                </T>
              </Press>
            );
          })}
          <Caption x={256} y={148} text="En el cajón empiezan por" />
          <T x={256} y={168} size={13.5} bold anchor="start">
            {E12.slice(0, 6).join("; ")}
          </T>
          <T x={256} y={186} size={13.5} bold anchor="start">
            {E12.slice(6).join("; ")}
          </T>
          <SpecRow x={256} y={204} w={208} label="valor" value={!tested ? "sin medir" : known ? ohms(nominal(bands)) : "no hay"} status={!tested ? "pending" : known ? "ok" : "fail"} />
          <SpecRow x={256} y={232} w={208} label={`mínimo ≥ ${n(RANGE[0])} mA`} value={measured ? n(lo) : "sin medir"} status={!measured ? "pending" : loOk ? "ok" : "fail"} />
          <SpecRow x={256} y={260} w={208} label={`máximo ≤ ${n(RANGE[1])} mA`} value={measured ? n(hi) : "sin medir"} status={!measured ? "pending" : hiOk ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L21CodigoColores() {
  const [state, setState] = useNotebookState("tec3-21", INITIAL, validate);
  const result = state.checked ? checkBands(state.bands) : null;
  const pages: NotebookPage[] = [
    { title: "El componente más común", beats: 3, tutor: { say: ["Una resistencia no tiene polaridad: funciona igual colocada en un sentido o en el otro."] } },
    {
      title: "Los colores son cifras",
      beats: 3,
      tutor: { say: ["Coloca la banda oro o plata a la derecha y empieza a leer por la izquierda."], doubts: [{ id: "ceros", label: "¿Qué indica la tercera?", message: "Cuántos ceros se añaden a las dos primeras cifras. Rojo vale 2: dos ceros, que es multiplicar por 100." }] },
    },
    { title: "Ninguna vale justo lo que dice", beats: 3, tutor: { say: ["La cuarta banda dice cuánto se puede apartar del valor escrito."] } },
    {
      title: "No se fabrican todos los valores",
      beats: 3,
      tutor: { say: ["Las mismas doce parejas de cifras se repiten con más o menos ceros."], doubts: [{ id: "subir", label: "¿Por qué se elige la mayor?", message: "Si la resistencia protege a un componente, una mayor deja pasar algo menos de corriente. Una menor podría dañarlo." }] },
    },
    {
      title: "Pinta la resistencia que falta",
      done: result?.ok === true,
      tutor: { say: ["No basta con que valga el valor escrito: debe servir también en los dos extremos de la tolerancia."], doubts: [{ id: "pista", label: "Dame una pista", message: "Con 9 V, para que pasen 2 mA hacen falta 4500 Ω. Busca valores del cajón cercanos a ese." }] },
    },
  ];
  return (
    <Notebook lessonId="tec3-21" title="Resistencias fijas y código de colores" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; componente"
              title="El componente más común"
              beat={beat}
              steps={[
                <p key="a">Una <strong>resistencia</strong> limita la corriente o reparte la tensión. Se mide en ohmios: 1 kΩ son 1000 Ω y 1 MΩ, un millón.</p>,
                <p key="b">El <strong>potenciómetro</strong> cambia de valor al girar un mando, como el del volumen.</p>,
                <p key="c">Otras cambian solas: la <strong>LDR</strong> con la luz y la <strong>NTC</strong> con la temperatura. Sirven de sensores.</p>,
              ]}
            >
              <KindsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; lectura"
              title="Los colores son cifras"
              beat={beat}
              steps={[
                <p key="a">En una pieza tan pequeña no caben números, así que se pintan bandas. Las dos primeras son <strong>cifras</strong>: amarillo 4 y violeta 7.</p>,
                <div key="b">
                  <p>La tercera dice cuántos <strong>ceros</strong> se añaden. Rojo es 2:</p>
                  <Formula tex={String.raw`47 \cdot 10^2 = 4700\ \Omega = 4{,}7\ \text{k}\Omega`} />
                </div>,
                <p key="c">La cuarta, separada de las demás, es la <strong>tolerancia</strong>: oro, ± 5 %; plata, ± 10 %.</p>,
              ]}
            >
              <ReadScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; tolerancia"
              title="Ninguna vale justo lo que dice"
              beat={beat}
              steps={[
                <p key="a">Una resistencia marcada con 1000 Ω casi nunca mide 1000 Ω exactos.</p>,
                <div key="b">
                  <p>Con banda oro puede apartarse un 5 %, que son 50 Ω:</p>
                  <Formula tex={String.raw`1000 \pm 50\ \Omega`} />
                </div>,
                <div key="c">
                  <p>Con banda plata, un 10 %. El intervalo es el doble de ancho.</p>
                  <Note tone="blue">Si al medirla cae dentro del intervalo, la pieza está bien.</Note>
                </div>,
              ]}
            >
              <ToleranceScene beat={beat} />
            </TheorySheet>
          );
        if (page === 3)
          return (
            <TheorySheet
              eyebrow="Explicar; valores normalizados"
              title="No se fabrican todos los valores"
              beat={beat}
              steps={[
                <p key="a">La serie <strong>E12</strong> tiene doce parejas de cifras, repartidas para cubrir todo con un ± 10 %.</p>,
                <p key="b">Cada pareja se fabrica con distinto número de ceros.</p>,
                <p key="c">Si un cálculo pide 700 Ω, no existe esa pieza. Entre 680 y 820 Ω, se toma la mayor para no pasarse de corriente.</p>,
              ]}
            >
              <SeriesScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="código de colores"
            title="Pinta la resistencia que falta"
            lead={<>Con una pila de {SUPPLY} V deben pasar entre {n(RANGE[0])} y {n(RANGE[1])} mA, también si la resistencia está en el peor extremo de su tolerancia.</>}
            hint="Pulsa una banda y después un color. Las dos primeras cifras deben estar en el cajón."
            action="Conectar y medir"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <PaintScene state={state} onChange={(s) => setState((old) => ({ ...s, checked: old.checked && s.bands === old.bands }))} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
