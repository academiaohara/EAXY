"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Lienzo, T, index } from "../tec3/hoja";
import { SpecRow, n } from "../tec3/piezas";
import { mark, Fila } from "./fila";
import { Leccion } from "./programacion";
import { Ajuste, Boton, Micrometro, microScale } from "./taller";

/** Tecnología 4.º ESO · 08 Taller, simulación y fabricación · 1. Instrumentos de medida: micrómetro y polímetro. */

/** Todo en centésimas de milímetro: grosor real de la pastilla, error de cero y abertura máxima. */
export const SHIM = 270;
export const ZERO = 3;
export const MAX_OPEN = 500;
export const SHIMS = [220, 270, 273, 276] as const;
export type Bench = { inside: boolean; pos: number; measured: boolean; zeroed: boolean; pick: number };

/** Mueve el husillo. El trinquete lo detiene al tocar la pastilla o el tope. */
export function turn(b: Bench, by: number): Bench {
  const pos = Math.max(b.inside ? SHIM : 0, Math.min(MAX_OPEN, b.pos + by));
  return { ...b, pos, measured: b.measured || (b.inside && pos === SHIM), zeroed: b.zeroed || (!b.inside && pos === 0) };
}
export const readingOf = (b: Bench) => b.pos + ZERO;

export function checkShim(b: Bench) {
  if (!b.measured) return { ok: false, message: "Todavía no has medido la pastilla. Ponla entre los topes y cierra hasta que salte el trinquete." };
  if (b.pick < 0) return { ok: false, message: "Ya tienes la lectura. Decide qué pastilla hay que pedir." };
  const size = SHIMS[b.pick];
  if (size === 220) return { ok: false, message: "Falta medio milímetro. Mira si en el cilindro asoma una raya por debajo de la línea." };
  if (!b.zeroed) return { ok: false, message: "¿Marca 0 este micrómetro cuando está cerrado? Quita la pastilla, ciérralo del todo y compruébalo." };
  if (size === SHIM + ZERO) return { ok: false, message: "Es lo que marca, pero cerrado ya marcaba 0,03. Ese error está dentro de la lectura." };
  if (size !== SHIM) return { ok: false, message: "El error de cero está sumado en la lectura. Tienes que quitarlo, no volver a sumarlo." };
  return { ok: true, message: "Marca 2,73 y cerrado marca 0,03: la pastilla mide 2,70\u00a0mm. Es la que hay que pedir." };
}

const TOOLS = [
  { name: "regla", step: "1 mm", read: "5" },
  { name: "pie de rey", step: "0,05 mm", read: "4,75" },
  { name: "micrómetro", step: "0,01 mm", read: "4,76" },
] as const;

function ResolutionScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "La misma bola medida con regla, pie de rey y micrómetro" : "Tres medidas repetidas y su media"}>
      {() =>
        beat === 0 ? (
          <>
            <T x={240} y={40} size={18} bold color={TPAL.muted}>
              la misma bola de acero
            </T>
            {TOOLS.map((t, k) => (
              <g key={t.name}>
                <rect x={24} y={62 + k * 78} width={432} height={62} rx={8} fill={k === 2 ? TPAL.okSoft : TPAL.blueprintSoft} stroke={k === 2 ? TPAL.ok : TPAL.blueprint} strokeWidth={2} />
                <T x={44} y={99 + k * 78} size={18} bold anchor="start" color={k === 2 ? TPAL.ok : TPAL.blueprint}>
                  {t.name}
                </T>
                <T x={250} y={99 + k * 78} size={16} color={TPAL.muted}>
                  {`aprecia ${t.step}`}
                </T>
                <T x={436} y={99 + k * 78} size={19} bold anchor="end">
                  {`${t.read} mm`}
                </T>
              </g>
            ))}
          </>
        ) : (
          <>
            {[4.76, 4.78, 4.77].map((v, k) => (
              <g key={v}>
                <circle cx={110 + k * 130} cy={104} r={34} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.2} />
                <T x={110 + k * 130} y={168} size={18} bold color={TPAL.blueprint}>
                  {n(v)}
                </T>
              </g>
            ))}
            <path d="M80,190 H400" stroke={TPAL.ink} strokeWidth={2} />
            <T x={240} y={228} size={21} bold color={TPAL.ok}>
              media; 4,77 mm
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function ReadScene({ beat }: { beat: number }) {
  const reading = beat === 2 ? 3 : 388;
  const { sleeve, drum } = microScale(reading);
  return (
    <Lienzo label={beat === 2 ? "Micrómetro cerrado que marca 0,03 milímetros" : `Micrómetro: cilindro ${n(sleeve)} y tambor ${drum}`}>
      {() => (
        <>
          <g transform="translate(8 56)">
            <Micrometro open={beat === 2 ? 0 : reading} reading={reading} piece={beat === 2 ? undefined : reading} />
          </g>
          {beat < 2 && (
            <T x={250} y={104} size={17} bold color={TPAL.accent}>
              {`cilindro; ${n(sleeve)}`}
            </T>
          )}
          {beat === 1 && (
            <T x={340} y={218} size={17} bold color={TPAL.warn}>
              {`tambor; ${drum}`}
            </T>
          )}
          {beat >= 1 && (
            <T x={240} y={270} size={20} bold color={beat === 2 ? TPAL.warn : TPAL.ok}>
              {beat === 2 ? "cerrado marca 0,03; hay que restarlo" : "3,88 mm"}
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function RangeScene({ beat }: { beat: number }) {
  const rows = [
    { range: "rango de 2 V", shown: "1,500", err: 9.5 },
    { range: "rango de 20 V", shown: "1,50", err: 27.5 },
  ];
  return (
    <Lienzo label={beat === 0 ? "Una pila de 1,5 voltios medida en el rango de 2 voltios" : "En el rango de 20 voltios el error es casi el triple"}>
      {() => (
        <>
          {rows.slice(0, beat + 1).map((r, k) => (
            <g key={r.range}>
              <T x={120} y={52 + k * 134} size={17} bold color={TPAL.muted}>
                {r.range}
              </T>
              <rect x={40} y={64 + k * 134} width={160} height={56} rx={7} fill="#1e293b" stroke={TPAL.steelStroke} strokeWidth={2} />
              <T x={120} y={101 + k * 134} size={26} bold color="#e2e8f0">
                {`${r.shown} V`}
              </T>
              <rect x={240} y={78 + k * 134} width={q(r.err * 7)} height={28} rx={3} fill={k ? TPAL.warn : TPAL.ok} fillOpacity={0.75} />
              <T x={240} y={66 + k * 134} size={17} bold anchor="start" color={k ? TPAL.warn : TPAL.ok}>
                {`error; ± ${n(r.err)} mV`}
              </T>
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

const STEPS = [
  { text: "− 0,5", by: -50 },
  { text: "− 0,1", by: -10 },
  { text: "− 0,01", by: -1 },
  { text: "+ 0,01", by: 1 },
  { text: "+ 0,1", by: 10 },
  { text: "+ 0,5", by: 50 },
];

function ShimScene({ b, tested, onChange }: { b: Bench; tested: boolean; onChange: (b: Bench) => void }) {
  const reading = readingOf(b);
  const { sleeve, drum } = microScale(reading);
  const touch = b.inside && b.pos === SHIM;
  const closed = !b.inside && b.pos === 0;
  const good = b.pick >= 0 && SHIMS[b.pick] === SHIM;
  return (
    <Lienzo label={`Micrómetro ${b.inside ? "con la pastilla" : "vacío"}: en el cilindro asoma ${n(sleeve)} y el tambor marca ${drum}`}>
      {() => (
        <>
          <Micrometro open={b.pos} reading={reading} piece={b.inside ? SHIM : undefined} touch={touch} />
          <T x={240} y={32} size={14} bold color={touch || closed ? TPAL.ok : TPAL.muted}>
            {touch ? "salta el trinquete; toca la pastilla" : closed ? "cerrado del todo" : "sin tocar"}
          </T>
          <Ajuste x={12} y={184} w={264} title="Girar el tambor; milímetros" steps={STEPS} onStep={(by) => onChange(turn(b, by))} />
          <Boton x={12} y={226} w={264} text={b.inside ? "quitar la pastilla" : "poner la pastilla"} label={b.inside ? "quitar la pastilla" : "poner la pastilla"} disabled={!b.inside && b.pos < SHIM} onPress={() => onChange(turn({ ...b, inside: !b.inside }, 0))} />
          <Fila x={12} y={272} w={264} title="Pastilla nueva; milímetros" options={SHIMS.map((s) => (s / 100).toFixed(2).replace(".", ","))} active={b.pick} name="pedir" onPick={(pick) => onChange({ ...b, pick })} />
          <SpecRow x={292} y={190} w={176} label="pastilla medida" value={b.measured ? "sí" : "no"} status={b.measured ? "ok" : tested ? "fail" : "pending"} />
          <SpecRow x={292} y={218} w={176} label="cero comprobado" value={b.zeroed ? "sí" : "no"} status={b.zeroed ? "ok" : tested ? "fail" : "pending"} />
          <SpecRow x={292} y={246} w={176} label="pedido" value={!tested ? "sin probar" : good && b.measured && b.zeroed ? "correcto" : "por revisar"} status={mark(tested, good && b.measured && b.zeroed)} />
          {tested && <Badge x={380} y={290} text={checkShim(b).ok ? "motor ajustado" : "no encaja"} tone={checkShim(b).ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

export default function L53Metrologia() {
  return (
    <Leccion<Bench>
      id="tec4-53"
      title="Micrómetro y polímetro"
      teoria={[
        {
          eyebrow: "resolución",
          title: "Ninguna medida es exacta",
          steps: [
            <p key="a">La <strong>resolución</strong> es el cambio más pequeño que distingue un instrumento. Se elige según la precisión que haga falta.</p>,
            <div key="b">
              <p>Al repetir, la medida varía un poco: es la <strong>incertidumbre</strong>. La media la reduce:</p>
              <Formula tex={String.raw`\dfrac{4{,}76 + 4{,}78 + 4{,}77}{3} = 4{,}77`} />
            </div>,
          ],
          scene: (beat) => <ResolutionScene beat={beat} />,
          tutor: { say: ["Una regla basta para cortar un tablero. Un rodamiento pide centésimas."] },
        },
        {
          eyebrow: "micrómetro",
          title: "Cilindro más tambor",
          steps: [
            <p key="a">En el <strong>cilindro</strong>, las rayas de arriba son milímetros y las de abajo, medios. Aquí asoman 3,5&nbsp;mm.</p>,
            <div key="b">
              <p>Cada división del <strong>tambor</strong> es una centésima. Marca 38:</p>
              <Formula tex={String.raw`3{,}5 + 0{,}38 = 3{,}88\ \text{mm}`} />
            </div>,
            <p key="c">Cerrado y vacío debe marcar 0. Si no, tiene un <strong>error de cero</strong>, que se resta de cada lectura.</p>,
          ],
          scene: (beat) => <ReadScene beat={beat} />,
          tutor: { say: ["Se cierra con el trinquete, que siempre aprieta igual."], doubts: [{ id: "medio", label: "¿Por qué hay rayas abajo?", message: "Porque el tambor da dos vueltas por cada milímetro. La raya de abajo dice si vas por la segunda." }] },
        },
        {
          eyebrow: "polímetro",
          title: "El rango cambia el error",
          steps: [
            <div key="a">
              <p>Este polímetro falla un 0,5&nbsp;% de la lectura más 2 unidades de la última cifra. Con 1,5&nbsp;V en el <strong>rango</strong> de 2&nbsp;V:</p>
              <Formula tex={String.raw`7{,}5 + 2 \cdot 1 = 9{,}5\ \text{mV}`} />
            </div>,
            <div key="b">
              <p>En el de 20&nbsp;V, la última cifra vale 10&nbsp;mV:</p>
              <Formula tex={String.raw`7{,}5 + 2 \cdot 10 = 27{,}5\ \text{mV}`} />
              <Note tone="blue">Usa el rango más pequeño en el que quepa la medida.</Note>
            </div>,
          ],
          scene: (beat) => <RangeScene beat={beat} />,
          tutor: { say: ["Si no sabes qué tensión hay, empieza por el rango mayor y ve bajando."] },
        },
      ]}
      reto={{
        eyebrow: "una pastilla de válvula",
        title: "Pide el recambio de una moto",
        lead: <>El motor lleva una pastilla gastada y sin marcas. Averigua cuánto mide y pide otra igual.</>,
        hint: "Gira el tambor con los botones: el trinquete lo para al tocar. Puedes poner y quitar la pastilla. Este micrómetro lleva años sin revisar.",
        action: "Montar la pastilla",
        initial: { inside: false, pos: 350, measured: false, zeroed: false, pick: -1 },
        read: (s) => turn({ inside: s.inside === true, pos: index(s.pos, MAX_OPEN + 1, 350), measured: s.measured === true, zeroed: s.zeroed === true, pick: index(s.pick, SHIMS.length, -1) }, 0),
        check: checkShim,
        scene: (s, tested, onChange) => <ShimScene b={s} tested={tested} onChange={(b) => onChange({ ...s, ...b })} />,
        tutor: { say: ["Lee primero el cilindro, con su medio milímetro si asoma, y después el tambor."], doubts: [{ id: "pista", label: "Dame una pista", message: "Haz dos lecturas: una con la pastilla y otra con el micrómetro cerrado y vacío." }] },
      }}
    />
  );
}
