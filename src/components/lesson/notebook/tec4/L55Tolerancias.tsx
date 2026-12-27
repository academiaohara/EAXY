"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Caja } from "./control";
import { Fila, mark } from "./fila";
import { Leccion } from "./programacion";
import { u } from "./taller";

/** Tecnología 4.º ESO · 08 Taller, simulación y fabricación · 3. Software de diseño y simulación. */

/** Pilas AA: largo medio y tolerancia, en mm. Van tres en fila. */
export const CELL = { size: 49.85, tol: 0.65, count: 3 };
export const LENGTHS = [152, 154, 156, 158] as const;
export const MAKING = [
  { tol: 0.5, cost: 3 },
  { tol: 0.2, cost: 6 },
  { tol: 0.05, cost: 25 },
] as const;
export const SPRINGS = [
  { min: 2, max: 5, cost: 0.5 },
  { min: 2, max: 7, cost: 1 },
  { min: 3, max: 12, cost: 3 },
] as const;
export const MAX_LENGTH = 156;
export const BUDGET = 8;
export type Design = { length: number; making: number; spring: number };

const round = (v: number) => Math.round(v * 100) / 100;
/** Hueco que queda para el muelle en los dos casos extremos. */
export function gapOf(d: Design) {
  const nominal = LENGTHS[d.length] - CELL.count * CELL.size;
  const tol = CELL.count * CELL.tol + MAKING[d.making].tol;
  return { min: round(nominal - tol), max: round(nominal + tol) };
}
export const costOf = (d: Design) => MAKING[d.making].cost + SPRINGS[d.spring].cost;

export function checkDesign(d: Design) {
  const gap = gapOf(d);
  const s = SPRINGS[d.spring];
  if (gap.min < s.min) return { ok: false, message: `Con las tres pilas más largas quedan ${u(gap.min, "mm")} y el muelle, aplastado del todo, ocupa ${s.min}. La tapa no cierra.` };
  if (gap.max > s.max) return { ok: false, message: `Con las tres pilas más cortas quedan ${u(gap.max, "mm")} y el muelle solo llega a ${s.max}. La linterna no se enciende.` };
  if (LENGTHS[d.length] > MAX_LENGTH) return { ok: false, message: `Cierra y hace contacto, pero la caja mide ${u(LENGTHS[d.length], "mm")} y en la linterna caben ${MAX_LENGTH}.` };
  if (costOf(d) > BUDGET) return { ok: false, message: `Funciona siempre, pero cuesta ${u(costOf(d), "€")} y hay ${BUDGET}. No hace falta tanta precisión en todo.` };
  return { ok: true, message: `El hueco va de ${n(gap.min)} a ${u(gap.max, "mm")} y el muelle los cubre. Sirve cualquier pila, por ${u(costOf(d), "€")}.` };
}

function SoftwareScene({ beat }: { beat: number }) {
  const boxes = [
    { t: "CAD", s: "dibuja la pieza", c: TPAL.blueprint, f: TPAL.blueprintSoft },
    { t: "simulación", s: "la prueba", c: TPAL.accent, f: TPAL.accentSoft },
    { t: "CAM", s: "crea las órdenes", c: TPAL.copperDark, f: TPAL.copperLight },
    { t: "máquina", s: "la fabrica", c: TPAL.ok, f: TPAL.okSoft },
  ];
  return (
    <Lienzo label={beat === 0 ? "Del CAD a la máquina pasando por la simulación y el CAM" : "Si la simulación falla, se corrige el dibujo"}>
      {() => (
        <>
          {boxes.map((b, k) => (
            <g key={b.t}>
              <Caja x={210} y={50 + k * 72} w={150} h={42} size={18} text={b.t} color={b.c} fill={b.f} />
              <T x={300} y={56 + k * 72} size={16} anchor="start" color={TPAL.muted}>
                {b.s}
              </T>
              {k < 3 && <Flecha x1={210} y1={72 + k * 72} x2={210} y2={100 + k * 72} width={2.2} head={7} />}
            </g>
          ))}
          {beat >= 1 && (
            <g>
              <path d="M133,122 H92 V50 H112" fill="none" stroke={TPAL.warn} strokeWidth={2.6} strokeLinejoin="round" />
              <Flecha x1={108} y1={50} x2={132} y2={50} color={TPAL.warn} width={2.6} head={7} />
              <T x={82} y={92} size={16} bold anchor="end" color={TPAL.warn}>
                corregir
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function StackScene({ beat }: { beat: number }) {
  const e = beat === 0 ? 0 : 7;
  return (
    <Lienzo label={beat === 0 ? "Cuatro piezas de 20 milímetros en fila miden 80" : "Con cuatro errores de una décima, el conjunto varía cuatro décimas"}>
      {() => (
        <>
          {[0, 1, 2, 3].map((k) => (
            <g key={k}>
              <rect x={q(40 + k * (88 + e))} y={96} width={88 + e} height={62} fill={k % 2 ? TPAL.woodLight : TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={2.2} />
              <T x={40 + k * (88 + e) + 44 + e / 2} y={134} size={18} bold color={TPAL.woodStroke}>
                20
              </T>
              {beat >= 1 && (
                <T x={40 + k * (88 + e) + 44 + e / 2} y={82} size={16} bold color={TPAL.warn}>
                  ± 0,1
                </T>
              )}
            </g>
          ))}
          <path d={`M40,186 V202 M40,194 H${392 + 4 * e} M${392 + 4 * e},186 V202`} fill="none" stroke={TPAL.blueprint} strokeWidth={2.2} />
          <T x={216 + 2 * e} y={234} size={21} bold color={beat ? TPAL.warn : TPAL.blueprint}>
            {beat === 0 ? "80 mm" : "80 ± 0,4 mm"}
          </T>
          {beat >= 1 && (
            <T x={240} y={274} size={16} color={TPAL.muted}>
              los errores están muy ampliados
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function CasesScene({ beat }: { beat: number }) {
  const bar = (y: number, tol: number, color: string, text: string) => (
    <g>
      <rect x={q(240 - tol * 400)} y={y} width={q(tol * 800)} height={34} rx={4} fill={color} fillOpacity={0.3} stroke={color} strokeWidth={2.2} />
      <T x={240} y={y - 12} size={17} bold color={color}>
        {text}
      </T>
    </g>
  );
  return (
    <Lienzo label={beat === 0 ? "Caso peor: más y menos cuatro décimas" : "Casi todos los montajes quedan a menos de dos décimas"}>
      {() => (
        <>
          {bar(80, 0.4, TPAL.warn, "caso peor; ± 0,4 mm")}
          {beat >= 1 && bar(176, 0.2, TPAL.ok, "caso probable; ± 0,2 mm")}
          <path d="M60,250 H420" stroke={TPAL.ink} strokeWidth={2} />
          {[79.6, 80, 80.4].map((v, k) => (
            <g key={v}>
              <path d={`M${80 + k * 160},244 V256`} stroke={TPAL.ink} strokeWidth={2} />
              <T x={80 + k * 160} y={280} size={17} bold color={TPAL.muted}>
                {n(v)}
              </T>
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function BoxScene({ d, tested, onChange }: { d: Design; tested: boolean; onChange: (d: Design) => void }) {
  const gap = gapOf(d);
  const s = SPRINGS[d.spring];
  const res = checkDesign(d);
  const X = (mm: number) => q(20 + mm * 16.4);
  const closes = gap.min >= s.min;
  const lights = gap.max <= s.max;
  const row = (y: number, mm: number, text: string, good: boolean) => (
    <g>
      <rect x={X(0)} y={y} width={q(Math.max(1, mm * 16.4))} height={20} fill={!tested ? TPAL.steelMid : good ? TPAL.ok : TPAL.warn} fillOpacity={0.65} />
      <T x={X(0)} y={y - 5} size={12} bold anchor="start" color={TPAL.muted}>
        {tested ? `${text}; ${n(mm)}` : text}
      </T>
    </g>
  );
  return (
    <Lienzo label={`Caja de ${LENGTHS[d.length]} milímetros con tres pilas y un muelle de ${s.min} a ${s.max}`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Tres pilas en fila" />
          <rect x={14} y={32} width={214} height={46} rx={4} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={3} />
          {[0, 1, 2].map((k) => (
            <g key={k} pointerEvents="none">
              <rect x={19 + k * 60} y={40} width={54} height={30} rx={3} fill={TPAL.blueprint} stroke={TPAL.ink} strokeWidth={1.4} />
              <rect x={73 + k * 60} y={49} width={5} height={12} fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={1} />
            </g>
          ))}
          <path d="M200,42 l4,26 l4,-26 l4,26 l4,-26 l4,26 l4,-26" fill="none" stroke={TPAL.copperMid} strokeWidth={2.6} strokeLinejoin="round" />
          <Caption x={12} y={106} text="Hueco para el muelle; milímetros" />
          {[137, 185].map((y) => <rect key={y} x={X(s.min)} y={y} width={q((s.max - s.min) * 16.4)} height={22} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.2} strokeDasharray="5 4" />)}
          {row(138, tested ? gap.min : 0, "pilas más largas", closes)}
          {row(186, tested ? gap.max : 0, "pilas más cortas", lights)}
          <path d={`M${X(0)},220 H${X(12.4)}`} stroke={TPAL.ink} strokeWidth={1.6} />
          {[0, 3, 6, 9, 12].map((v) => (
            <g key={v}>
              <path d={`M${X(v)},216 V224`} stroke={TPAL.ink} strokeWidth={1.6} />
              <T x={X(v)} y={238} size={12} bold color={TPAL.muted}>
                {String(v)}
              </T>
            </g>
          ))}
          <T x={120} y={262} size={13} bold color={TPAL.ok}>
            en verde, lo que cubre el muelle
          </T>
          {tested && <Badge x={120} y={292} text={res.ok ? "se enciende siempre" : !closes ? "no cierra" : !lights ? "no hace contacto" : "hay que ajustarla"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={20} title="Largo de la caja; milímetros" options={LENGTHS.map(String)} active={d.length} name="largo" onPick={(length) => onChange({ ...d, length })} />
          <Fila y={68} title="Precisión de la caja; milímetros" options={MAKING.map((m) => `± ${n(m.tol)}`)} active={d.making} name="precisión" onPick={(making) => onChange({ ...d, making })} />
          <Fila y={116} title="Muelle; milímetros" options={SPRINGS.map((m) => `${m.min} a ${m.max}`)} active={d.spring} name="muelle" onPick={(spring) => onChange({ ...d, spring })} />
          <SpecRow x={256} y={168} w={208} label="cierra con las largas" value={!tested ? "sin probar" : closes ? "sí" : "no"} status={mark(tested, closes)} />
          <SpecRow x={256} y={196} w={208} label="contacto con las cortas" value={!tested ? "sin probar" : lights ? "sí" : "no"} status={mark(tested, lights)} />
          <SpecRow x={256} y={224} w={208} label={`caja ≤ ${MAX_LENGTH} mm`} value={`${LENGTHS[d.length]} mm`} status={mark(tested, LENGTHS[d.length] <= MAX_LENGTH)} />
          <SpecRow x={256} y={252} w={208} label={`precio ≤ ${BUDGET} €`} value={`${n(costOf(d))} €`} status={mark(tested, costOf(d) <= BUDGET)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L55Tolerancias() {
  return (
    <Leccion<Design>
      id="tec4-55"
      title="Diseñar y simular con programas"
      teoria={[
        {
          eyebrow: "programas",
          title: "Un programa para cada fase",
          steps: [
            <p key="a">El <strong>CAD</strong> dibuja la pieza y la <strong>simulación</strong> la prueba. El <strong>CAM</strong> convierte el dibujo en órdenes para la máquina; en impresión 3D se llama laminador.</p>,
            <div key="b">
              <p>Si la simulación falla, se corrige el dibujo. Todavía no se ha gastado material.</p>
              <Note tone="blue">La simulación descarta lo malo. El prototipo confirma lo bueno.</Note>
            </div>,
          ],
          scene: (beat) => <SoftwareScene beat={beat} />,
          tutor: { say: ["Una simulación es tan buena como los datos que le das."] },
        },
        {
          eyebrow: "cadena de piezas",
          title: "Los errores se suman",
          steps: [
            <p key="a">Cuatro piezas de 20&nbsp;mm en fila miden 80&nbsp;mm sobre el papel.</p>,
            <div key="b">
              <p>Si cada una puede variar 0,1&nbsp;mm, el conjunto puede variar:</p>
              <Formula tex={String.raw`4 \cdot 0{,}1 = 0{,}4\ \text{mm}`} />
              <p>Es una <strong>cadena de tolerancias</strong>.</p>
            </div>,
          ],
          scene: (beat) => <StackScene beat={beat} />,
          tutor: { say: ["Cuantas más piezas hay en fila, más varía el total."] },
        },
        {
          eyebrow: "dos cálculos",
          title: "Lo peor y lo probable",
          steps: [
            <p key="a">El <strong>caso peor</strong> supone que todos los errores van hacia el mismo lado. Si lo cubres, el montaje sirve siempre.</p>,
            <div key="b">
              <p>Eso ocurre pocas veces: unos errores compensan a otros. El <strong>caso probable</strong> usa la raíz de los cuadrados:</p>
              <Formula tex={String.raw`\sqrt{4 \cdot 0{,}1^2} = 0{,}2\ \text{mm}`} />
            </div>,
          ],
          scene: (beat) => <CasesScene beat={beat} />,
          tutor: { say: ["Para una pieza de seguridad, usa el caso peor."], doubts: [{ id: "programa", label: "¿Cómo lo hace un programa?", message: "Monta miles de conjuntos con medidas al azar, dentro de tolerancia, y cuenta cuántos salen bien." }] },
        },
      ]}
      reto={{
        eyebrow: "una linterna",
        title: "Una caja para cualquier pila",
        lead: <>La linterna debe cerrar y encenderse con pilas de cualquier marca, con una caja de {MAX_LENGTH}&nbsp;mm como máximo y por {BUDGET}&nbsp;€.</>,
        hint: "Cada pila mide 49,85\u00a0±\u00a00,65\u00a0mm. La caja cuesta 3, 6 o 25\u00a0€ según su precisión; el muelle, 0,5, 1 o 3\u00a0€.",
        action: "Simular los dos extremos",
        initial: { length: 0, making: 0, spring: 0 },
        read: (s) => ({ length: index(s.length, 4, 0), making: index(s.making, 3, 0), spring: index(s.spring, 3, 0) }),
        check: checkDesign,
        scene: (s, tested, onChange) => <BoxScene d={s} tested={tested} onChange={(v) => onChange({ ...s, ...v })} />,
        tutor: { say: ["El muelle absorbe lo que varían las pilas. Mira cuánto recorrido tiene cada uno."], doubts: [{ id: "pista", label: "Dame una pista", message: "Tres pilas varían ±1,95\u00a0mm en total. Suma la precisión de la caja y busca un muelle con más recorrido que eso." }] },
      }}
    />
  );
}
