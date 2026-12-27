"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, Press, SpecRow, n } from "../tec3/piezas";
import { Caja } from "./control";
import { mark } from "./fila";
import { Leccion } from "./programacion";

/** Tecnología 4.º ESO · 07 Tecnología sostenible · 4. Economía circular, reparación y obsolescencia. */

export const FATES = ["reutilizar", "reparar", "reciclar"] as const;
/** Estado, horas y euros de la reparación, y kg de CO₂ que se evitan si el objeto vuelve a usarse. */
export const ITEMS = [
  { name: "lavadora", state: "bomba rota", works: false, hours: 2, euros: 30, kg: 250 },
  { name: "portátil", state: "batería vieja", works: false, hours: 1, euros: 35, kg: 200 },
  { name: "televisor", state: "pantalla rota", works: false, hours: 3, euros: 120, kg: 300 },
  { name: "móvil", state: "funciona", works: true, hours: 0, euros: 0, kg: 60 },
  { name: "bicicleta", state: "freno roto", works: false, hours: 2, euros: 15, kg: 100 },
  { name: "tostadora", state: "cable roto", works: false, hours: 1, euros: 5, kg: 20 },
] as const;
/** Parte del CO₂ que se evita al reciclar los materiales. */
export const RECYCLE = 0.1;
export const MAX_HOURS = 5;
export const MAX_EUROS = 80;
export const GOAL = 600;
export type Shop = { fate: number[] };

export function sumShop(s: Shop) {
  return ITEMS.reduce(
    (t, it, k) => {
      const fixed = s.fate[k] === 1 && !it.works;
      return { hours: t.hours + (fixed ? it.hours : 0), euros: t.euros + (fixed ? it.euros : 0), kg: t.kg + savedBy(s, k) };
    },
    { hours: 0, euros: 0, kg: 0 },
  );
}
/** kg de CO₂ evitados por el objeto `k`; un aparato roto no se puede reutilizar tal cual. */
export const savedBy = (s: Shop, k: number) => {
  const it = ITEMS[k];
  if (s.fate[k] === 2) return it.kg * RECYCLE;
  return it.works === (s.fate[k] === 0) ? it.kg : 0;
};
const wrongAt = (s: Shop) => ITEMS.findIndex((it, k) => s.fate[k] !== 2 && it.works !== (s.fate[k] === 0));

export function checkShop(s: Shop) {
  const bad = wrongAt(s);
  if (bad >= 0) {
    const it = ITEMS[bad];
    return { ok: false, message: it.works ? `El ${it.name} funciona: no hay nada que reparar. Puede usarse tal como está.` : `Nadie puede usar «${it.name}» tal como está: ${it.state}. Hay que repararlo o reciclarlo.` };
  }
  const t = sumShop(s);
  if (t.hours > MAX_HOURS) return { ok: false, message: `Las reparaciones llevan ${t.hours} horas y el taller abre ${MAX_HOURS}. Deja la que menos CO₂ evita por cada hora.` };
  if (t.euros > MAX_EUROS) return { ok: false, message: `Los repuestos cuestan ${t.euros}\u00a0€ y hay ${MAX_EUROS}. Compara lo que cuesta cada arreglo con lo que evita.` };
  if (t.kg < GOAL) {
    if (s.fate[3] === 2) return { ok: false, message: `Se evitan ${n(t.kg, 0)}\u00a0kg. Hay un objeto que funciona y se está desguasando.` };
    return { ok: false, message: `Se evitan ${n(t.kg, 0)}\u00a0kg de los ${GOAL}. Reciclar solo recupera una pequeña parte: aprovecha mejor las horas y el dinero.` };
  }
  return { ok: true, message: `Se evitan ${n(t.kg, 0)}\u00a0kg de CO₂ con ${t.hours} horas y ${t.euros}\u00a0€. Se recicla solo lo que no compensa arreglar.` };
}

const INITIAL: Shop = { fate: [2, 2, 2, 2, 2, 2] };
const read = (s: Partial<Shop>): Shop => ({ fate: ITEMS.map((_, k) => index(Array.isArray(s.fate) ? s.fate[k] : undefined, 3, 2)) });

function LoopScene({ beat }: { beat: number }) {
  const y = 74;
  const xs = [66, 180, 294, 410];
  return (
    <Lienzo label={beat === 0 ? "Economía lineal: extraer, fabricar, usar y tirar" : "Economía circular: los productos y los materiales vuelven"}>
      {() => (
        <>
          {["extraer", "fabricar", "usar", beat === 0 ? "tirar" : "recoger"].map((t, k) => (
            <Caja key={k} x={xs[k]} y={y} w={90} h={44} size={17} text={t} color={k === 3 ? (beat === 0 ? TPAL.warn : TPAL.ok) : TPAL.blueprint} fill={k === 3 ? (beat === 0 ? TPAL.warnSoft : TPAL.okSoft) : TPAL.blueprintSoft} />
          ))}
          {[0, 1, 2].map((k) => (
            <Flecha key={k} x1={xs[k] + 49} y1={y} x2={xs[k + 1] - 48} y2={y} width={2.4} head={6} />
          ))}
          {beat >= 1 && (
            <g>
              <path d="M396,98 V150 H294 V112" fill="none" stroke={TPAL.ok} strokeWidth={2.8} strokeLinejoin="round" />
              <Flecha x1={294} y1={130} x2={294} y2={101} color={TPAL.ok} width={2.8} head={8} />
              <T x={345} y={174} size={17} bold color={TPAL.ok}>
                reparar
              </T>
              <path d="M424,98 V220 H180 V112" fill="none" stroke={TPAL.accent} strokeWidth={2.8} strokeLinejoin="round" />
              <Flecha x1={180} y1={130} x2={180} y2={101} color={TPAL.accent} width={2.8} head={8} />
              <T x={302} y={246} size={17} bold color={TPAL.accent}>
                reciclar materiales
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function OrderScene({ beat }: { beat: number }) {
  const rows = [
    { t: "reducir", s: "no comprarlo", c: TPAL.ok },
    { t: "reutilizar", s: "que lo use otra persona", c: "#4d7c0f" },
    { t: "reparar", s: "cambiar lo roto", c: "#a16207" },
    { t: "reciclar", s: "recuperar el material", c: TPAL.warn },
  ];
  return (
    <Lienzo label={beat === 0 ? "Orden: reducir, reutilizar, reparar y reciclar" : "Reciclar es el último recurso"}>
      {() => (
        <>
          {rows.map((r, k) => {
            const w = 210 - k * 40;
            const y = 34 + k * 60;
            return (
              <g key={r.t}>
                <rect x={q(130 - w / 2)} y={y} width={w} height={46} rx={7} fill={r.c} fillOpacity={0.85} />
                <T x={130} y={y + 30} size={19} bold color="#ffffff">
                  {r.t}
                </T>
                <T x={256} y={y + 30} size={17} anchor="start" color={beat >= 1 && k === 3 ? TPAL.warn : TPAL.ink}>
                  {r.s}
                </T>
              </g>
            );
          })}
          {beat >= 1 && (
            <T x={130} y={298} size={17} bold color={TPAL.warn}>
              el último recurso
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function YearsScene({ beat }: { beat: number }) {
  const rows = [
    { years: 6, kg: 50, c: TPAL.warn },
    { years: 10, kg: 30, c: TPAL.ok },
  ].slice(0, beat + 1);
  return (
    <Lienzo label={beat === 0 ? "300 kilos entre 6 años son 50 al año" : "Entre 10 años son 30 al año"}>
      {() => (
        <>
          {rows.map((r, k) => {
            const h = r.kg * 1.7;
            const base = 128 + k * 130;
            return (
              <g key={r.years}>
                {Array.from({ length: r.years }, (_, i) => (
                  <rect key={i} x={30 + i * 28} y={q(base - h)} width={23} height={q(h)} rx={2} fill={r.c} fillOpacity={0.75} />
                ))}
                <T x={28 + r.years * 14} y={base + 22} size={16} bold color={r.c}>
                  {`${r.years} años`}
                </T>
                <T x={400} y={base - 18} size={20} bold color={r.c}>
                  {`${r.kg} kg al año`}
                </T>
              </g>
            );
          })}
        </>
      )}
    </Lienzo>
  );
}

function ShopScene({ state: s, tested, onChange }: { state: Shop; tested: boolean; onChange: (s: Shop) => void }) {
  const t = sumShop(s);
  const res = checkShop(s);
  const tones = [
    { c: TPAL.ok, f: TPAL.okSoft },
    { c: TPAL.accent, f: TPAL.accentSoft },
    { c: TPAL.steelStroke, f: TPAL.steelLight },
  ];
  const bad = tested ? wrongAt(s) : -1;
  return (
    <Lienzo label={`Destinos: ${ITEMS.map((it, k) => `${it.name}, ${FATES[s.fate[k]]}`).join("; ")}`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Objeto recogido" />
          <Caption x={188} y={20} text="Arreglo" />
          <Caption x={276} y={20} text="Pulsa y cambia" />
          <Caption x={464} y={20} text="Evita" anchor="end" />
          {ITEMS.map((it, k) => {
            const y = 28 + k * 32;
            const tone = tones[s.fate[k]];
            return (
              <g key={it.name}>
                <rect x={12} y={y} width={452} height={28} rx={6} fill={bad === k ? TPAL.warnSoft : "#ffffff"} stroke={bad === k ? TPAL.warn : TPAL.panelBorder} strokeWidth={1.2} />
                <T x={20} y={y + 19} size={14} bold anchor="start">
                  {it.name}
                </T>
                <T x={94} y={y + 19} size={12.5} anchor="start" color={it.works ? TPAL.ok : TPAL.muted}>
                  {it.state}
                </T>
                <T x={188} y={y + 19} size={12.5} bold anchor="start" color={TPAL.muted}>
                  {it.works ? "nada" : `${it.hours} h; ${it.euros} €`}
                </T>
                <Press label={`cambiar destino: ${it.name}`} onPress={() => onChange({ fate: s.fate.map((f, i) => (i === k ? (f + 1) % 3 : f)) })}>
                  <rect x={276} y={y + 3} width={104} height={22} rx={6} fill={tone.f} stroke={tone.c} strokeWidth={1.6} />
                  <T x={328} y={y + 18} size={13} bold color={tone.c}>
                    {FATES[s.fate[k]]}
                  </T>
                </Press>
                <T x={456} y={y + 19} size={13} bold anchor="end" color={tone.c}>
                  {tested ? `${n(savedBy(s, k), 0)} kg` : `hasta ${it.kg} kg`}
                </T>
              </g>
            );
          })}
          <SpecRow x={12} y={230} w={222} label="taller ≤ 5 horas" value={`${t.hours} h`} status={mark(tested, t.hours <= MAX_HOURS)} />
          <SpecRow x={242} y={230} w={222} label="repuestos ≤ 80 €" value={`${t.euros} €`} status={mark(tested, t.euros <= MAX_EUROS)} />
          <SpecRow x={12} y={258} w={222} label="evita ≥ 600 kg de CO₂" value={tested ? `${n(t.kg, 0)} kg` : "sin probar"} status={mark(tested, t.kg >= GOAL)} />
          {tested && <Badge x={353} y={270} text={res.ok ? "taller aprovechado" : bad >= 0 ? "destino imposible" : t.hours > MAX_HOURS ? "falta tiempo" : t.euros > MAX_EUROS ? "falta dinero" : "se puede evitar más"} tone={res.ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

export default function L49Circular() {
  return (
    <Leccion
      id="tec4-49"
      title="Economía circular y reparación"
      teoria={[
        {
          eyebrow: "economía circular",
          title: "De la línea al círculo",
          tutor: { say: ["El lazo corto conserva más: el producto ya está hecho."], doubts: [{ id: "por", label: "¿Por qué el lazo corto es mejor?", message: "Reparar conserva casi toda la energía de fabricación. Reciclar solo recupera el material, y hay que volver a fabricar." }] },
          scene: (beat) => <LoopScene beat={beat} />,
          steps: [
            <p key="a">En la <strong>economía lineal</strong> se extrae, se fabrica, se usa y se tira. Cada producto nuevo empieza otra vez en la mina.</p>,
            <p key="b">En la <strong>economía circular</strong> las cosas vuelven. Lo mejor es que vuelva el producto entero; si no se puede, su material.</p>,
          ],
        },
        {
          eyebrow: "prioridades",
          title: "Cuatro erres con orden",
          tutor: { say: ["Pregunta siempre por la erre de arriba antes de bajar."] },
          scene: (beat) => <OrderScene beat={beat} />,
          steps: [
            <p key="a">Las acciones se ordenan de más a menos ahorro: <strong>reducir</strong>, <strong>reutilizar</strong>, <strong>reparar</strong> y <strong>reciclar</strong>.</p>,
            <p key="b">Reciclar es útil, pero gasta energía y pierde parte del material. Se usa cuando no queda otra opción.</p>,
          ],
        },
        {
          eyebrow: "obsolescencia",
          title: "Más años, menos impacto",
          tutor: { say: ["Divide el impacto de fabricar entre los años de uso."], doubts: [{ id: "tipos", label: "¿Por qué se cambian tan pronto?", message: "A veces se diseñan para durar poco, a veces dejan de recibir actualizaciones y a veces solo pasan de moda. Los tres casos son obsolescencia." }] },
          scene: (beat) => <YearsScene beat={beat} />,
          steps: [
            <div key="a">
              <p>Fabricar este aparato emite 300&nbsp;kg de CO₂. Si dura 6&nbsp;años:</p>
              <Formula tex={String.raw`\frac{300}{6} = 50\ \text{kg al año}`} />
            </div>,
            <div key="b">
              <p>Si se repara y llega a 10:</p>
              <Formula tex={String.raw`\frac{300}{10} = 30\ \text{kg al año}`} />
              <Note tone="green">Ayudan los tornillos en vez del pegamento, los repuestos y los manuales de reparación.</Note>
            </div>,
          ],
        },
      ]}
      reto={{
        eyebrow: "un taller de reparación",
        title: "Da otra vida a seis objetos",
        lead: <>El taller abre 5&nbsp;horas y tiene 80&nbsp;€ de repuestos. Decide el destino de cada objeto y evita al menos 600&nbsp;kg de CO₂.</>,
        hint: "Pulsa el destino de un objeto para cambiarlo. Reciclar evita solo la décima parte que volver a usarlo.",
        action: "Abrir el taller",
        initial: INITIAL,
        read,
        check: checkShop,
        scene: (s, tested, onChange) => <ShopScene state={s} tested={tested} onChange={onChange} />,
        tutor: { say: ["El arreglo más grande no siempre es el que más compensa."], doubts: [{ id: "pista", label: "Dame una pista", message: "Empieza por lo que funciona. Después busca tres arreglos que sumen 5 horas justas." }] },
      }}
    />
  );
}
