"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";

/** Tecnología 4.º ESO · 01 Proyectos de ingeniería · 5. Costes, presupuesto y viabilidad económica. */

/** Formas de fabricar un soporte de altavoz: coste fijo y coste de cada unidad (€). */
export const METHODS = [
  { name: "imprimir 3D", fixed: 200, unit: 9 },
  { name: "corte láser", fixed: 800, unit: 5 },
  { name: "inyección", fixed: 6000, unit: 1.5 },
] as const;
/** Precio de venta y clientes que comprarían a ese precio. */
export const OFFERS = [
  { price: 10, demand: 400 },
  { price: 14, demand: 300 },
  { price: 18, demand: 200 },
  { price: 24, demand: 80 },
] as const;
export const UNITS = [100, 200, 300, 400] as const;
export const GOAL = 1500;
export type Deal = { method: number; offer: number; units: number };
export const costOf = (d: Deal, u: number = UNITS[d.units]) => METHODS[d.method].fixed + METHODS[d.method].unit * u;
export const soldOf = (d: Deal) => Math.min(UNITS[d.units], OFFERS[d.offer].demand);
export const incomeOf = (d: Deal) => soldOf(d) * OFFERS[d.offer].price;
export const profitOf = (d: Deal) => incomeOf(d) - costOf(d);
/** Unidades que hay que vender para no perder dinero. */
export const breakEven = (d: Deal) => Math.ceil(METHODS[d.method].fixed / (OFFERS[d.offer].price - METHODS[d.method].unit));

export function checkDeal(d: Deal) {
  const p = profitOf(d);
  const eq = breakEven(d);
  const sold = soldOf(d);
  const made = UNITS[d.units];
  if (p >= GOAL) return { ok: true, message: `Vendes ${sold} unidades y ganas ${n(p)} €. El equilibrio estaba en ${eq}, así que hay margen si se vende algo menos.` };
  if (sold < eq) return { ok: false, message: `${p < 0 ? `Pierdes ${n(-p)} €` : `Solo ganas ${n(p)} €`}. Hacen falta ${eq} ventas para cubrir los costes y has vendido ${sold}.` };
  if (sold < made) return { ok: false, message: `${p < 0 ? `Pierdes ${n(-p)} €` : `Ganas ${n(p)} €`}. A ${OFFERS[d.offer].price} € compran ${sold} personas y has fabricado ${made}: ${made - sold} unidades se quedan en el almacén.` };
  if (made < OFFERS[d.offer].demand) return { ok: false, message: `Ganas ${n(p)} € y el objetivo es ${GOAL}. Lo has vendido todo y se han quedado clientes sin comprar.` };
  return { ok: false, message: `Ganas ${n(p)} € y el objetivo es ${GOAL}. Cada unidad deja ${n(OFFERS[d.offer].price - METHODS[d.method].unit)} € para cubrir el coste fijo: revisa el precio o la forma de fabricar.` };
}

type State = Deal & { checked: boolean };
const INITIAL: State = { method: 0, offer: 0, units: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { method: index(s.method, 3, 0), offer: index(s.offer, 4, 0), units: index(s.units, 4, 0), checked: s.checked === true };
};

function CostScene({ beat }: { beat: number }) {
  const bars = [
    { u: 100, x: 110 },
    { u: 200, x: 220 },
    { u: 300, x: 330 },
  ];
  return (
    <Lienzo label={beat === 0 ? "El coste fijo es de 800 euros para cualquier cantidad" : "Al coste fijo se suman 5 euros por unidad"}>
      {() => (
        <>
          <path d="M84,254 H420" stroke={TPAL.ink} strokeWidth={2.2} />
          {bars.map((b) => {
            const v = b.u * 5 * 0.08;
            return (
              <g key={b.u}>
                <rect x={b.x} y={190} width={70} height={64} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.2} />
                {beat >= 1 && <rect x={b.x} y={190 - v} width={70} height={v} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2.2} />}
                {beat >= 1 && (
                  <T x={b.x + 35} y={180 - v} size={17} bold>
                    {`${800 + b.u * 5} €`}
                  </T>
                )}
                <T x={b.x + 35} y={228} size={16} bold color={TPAL.blueprint}>
                  800
                </T>
                <T x={b.x + 35} y={278} size={15.5} bold>
                  {`${b.u} ud.`}
                </T>
              </g>
            );
          })}
          <T x={56} y={228} size={15.5} bold color={TPAL.blueprint}>
            fijo
          </T>
          {beat >= 1 && (
            <T x={52} y={172} size={15.5} bold color={TPAL.warn}>
              variable
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function BreakScene({ beat }: { beat: number }) {
  const X = (u: number) => 70 + u * 1.5;
  const Y = (e: number) => 250 - e * 0.07;
  return (
    <Lienzo label={beat === 0 ? "Los costes empiezan en 800 euros y suben 5 por unidad" : "Los ingresos alcanzan a los costes a las 80 unidades"}>
      {() => (
        <>
          {beat >= 1 && <path d={`M${X(80)},${Y(1200)} L${X(200)},${Y(3000)} V${Y(1800)} Z`} fill={TPAL.okSoft} />}
          <path d="M70,34 V250 H400" fill="none" stroke={TPAL.ink} strokeWidth={2.2} />
          <path d={`M${X(0)},${Y(800)} L${X(200)},${Y(1800)}`} stroke={TPAL.warn} strokeWidth={3} />
          <T x={380} y={Y(1800) + 22} size={16} bold color={TPAL.warn} anchor="start">
            costes
          </T>
          <T x={60} y={Y(800) + 5} size={15} bold color={TPAL.warn} anchor="end">
            800
          </T>
          <T x={392} y={274} size={15}>
            unidades
          </T>
          <T x={84} y={42} size={15} anchor="start">
            euros
          </T>
          {beat >= 1 && (
            <g>
              <path d={`M${X(0)},${Y(0)} L${X(200)},${Y(3000)}`} stroke={TPAL.ok} strokeWidth={3} />
              <T x={380} y={Y(3000) + 4} size={16} bold color={TPAL.ok} anchor="start">
                ingresos
              </T>
              <path d={`M${X(80)},${Y(1200)} V250`} stroke={TPAL.accent} strokeWidth={2} strokeDasharray="5 4" />
              <circle cx={X(80)} cy={Y(1200)} r={6.5} fill="#ffffff" stroke={TPAL.accent} strokeWidth={3} />
              <T x={X(80)} y={274} size={18} bold color={TPAL.accent}>
                80
              </T>
              <T x={380} y={90} size={15.5} color={TPAL.ok} anchor="start">
                beneficio
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function DemandScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "A más precio, menos clientes" : "Lo fabricado que no se vende también se ha pagado"}>
      {() =>
        beat === 0 ? (
          <>
            {OFFERS.map((o, k) => (
              <g key={o.price}>
                <T x={98} y={82 + k * 54} size={17} bold anchor="end">
                  {`${o.price} €`}
                </T>
                <rect x={114} y={60 + k * 54} width={q(o.demand * 0.68)} height={32} rx={4} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.2} />
                <T x={126 + o.demand * 0.68} y={82 + k * 54} size={16} bold color={TPAL.blueprint} anchor="start">
                  {String(o.demand)}
                </T>
              </g>
            ))}
            <T x={114} y={40} size={15} color={TPAL.muted} anchor="start">
              clientes que comprarían
            </T>
          </>
        ) : (
          <>
            {Array.from({ length: 12 }, (_, k) => {
              const sold = k < 8;
              return <rect key={k} x={106 + (k % 6) * 46} y={84 + Math.floor(k / 6) * 52} width={38} height={38} rx={4} fill={sold ? TPAL.okSoft : TPAL.warnSoft} stroke={sold ? TPAL.ok : TPAL.warn} strokeWidth={2.2} />;
            })}
            <T x={240} y={58} size={16.5} bold>
              300 fabricadas a 18 €
            </T>
            <T x={150} y={216} size={16} bold color={TPAL.ok}>
              200 vendidas
            </T>
            <T x={328} y={216} size={16} bold color={TPAL.warn}>
              100 en el almacén
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function DealScene({ state, onChange }: { state: State; onChange: (d: Deal) => void }) {
  const tested = state.checked;
  const deal: Deal = { method: state.method, offer: state.offer, units: state.units };
  const m = METHODS[state.method];
  const o = OFFERS[state.offer];
  const made = UNITS[state.units];
  const sold = soldOf(state);
  const eq = breakEven(state);
  const p = profitOf(state);
  const ok = tested && p >= GOAL;
  const X = (u: number) => q(38 + u * 0.48);
  const Y = (e: number) => q(236 - e * 0.029);
  return (
    <Lienzo label={`${m.name}, ${o.price} € y ${made} unidades`}>
      {() => (
        <>
          <Caption x={12} y={26} text="Euros según las unidades" />
          <g pointerEvents="none">
            {[2000, 4000, 6000].map((e) => (
              <g key={e}>
                <path d={`M38,${Y(e)} H236`} stroke={TPAL.panelBorder} strokeWidth={1.1} />
                <T x={34} y={Y(e) + 4} size={10.5} color={TPAL.muted} anchor="end">
                  {String(e)}
                </T>
              </g>
            ))}
            {[100, 200, 300, 400].map((u) => (
              <T key={u} x={X(u)} y={251} size={11} color={TPAL.muted}>
                {String(u)}
              </T>
            ))}
            <path d={`M38,36 V236 H238`} fill="none" stroke={TPAL.ink} strokeWidth={2} />
            <path d={`M${X(0)},${Y(m.fixed)} L${X(400)},${Y(costOf(state, 400))}`} stroke={TPAL.warn} strokeWidth={2.6} />
            <path d={`M${X(made)},236 V40`} stroke={TPAL.accent} strokeWidth={1.8} strokeDasharray="5 4" />
            {tested && (
              <g>
                <path d={`M${X(0)},${Y(0)} L${X(o.demand)},${Y(o.demand * o.price)} H${X(400)}`} fill="none" stroke={TPAL.ok} strokeWidth={2.6} strokeLinejoin="round" />
                <path d={`M${X(made)},${Y(incomeOf(state))} V${Y(costOf(state))}`} stroke={p >= 0 ? TPAL.ok : TPAL.warn} strokeWidth={6} strokeOpacity={0.55} />
                <circle cx={X(made)} cy={Y(incomeOf(state))} r={4.5} fill="#ffffff" stroke={TPAL.ok} strokeWidth={2.4} />
                <circle cx={X(made)} cy={Y(costOf(state))} r={4.5} fill="#ffffff" stroke={TPAL.warn} strokeWidth={2.4} />
              </g>
            )}
            <path d="M14,270 h16" stroke={TPAL.warn} strokeWidth={3} />
            <path d="M94,270 h16" stroke={TPAL.ok} strokeWidth={3} />
            <T x={35} y={274} size={12} bold anchor="start">
              costes
            </T>
            <T x={115} y={274} size={12} bold anchor="start">
              ingresos
            </T>
          </g>
          {tested && <Badge x={122} y={300} text={ok ? "proyecto viable" : p < 0 ? "se pierde dinero" : "beneficio escaso"} tone={ok ? "ok" : "warn"} />}

          <Caption x={256} y={26} text="Fabricación" />
          {METHODS.map((v, k) => (
            <Chip key={v.name} x={256 + k * 70} y={32} w={66} text={v.name} label={`fabricar con ${v.name}`} active={state.method === k} onPress={() => onChange({ ...deal, method: k })} />
          ))}
          <T x={360} y={72} size={12.5} bold color={TPAL.warn}>
            {`${m.fixed} € fijos y ${n(m.unit)} € por unidad`}
          </T>
          <Caption x={256} y={98} text="Precio de venta" />
          {OFFERS.map((v, k) => (
            <g key={v.price}>
              <Chip x={256 + k * 53} y={104} w={49} text={`${v.price} €`} label={`vender a ${v.price} €`} active={state.offer === k} onPress={() => onChange({ ...deal, offer: k })} />
              <T x={280.5 + k * 53} y={143} size={12} bold color={TPAL.muted}>
                {String(v.demand)}
              </T>
            </g>
          ))}
          <T x={360} y={159} size={11.5} color={TPAL.muted}>
            clientes que comprarían a cada precio
          </T>
          <Caption x={256} y={184} text="Unidades fabricadas" />
          {UNITS.map((v, k) => (
            <Chip key={v} x={256 + k * 53} y={190} w={49} text={String(v)} label={`fabricar ${v} unidades`} active={state.units === k} onPress={() => onChange({ ...deal, units: k })} />
          ))}
          <SpecRow x={256} y={226} w={208} label="cubre los costes" value={tested ? `desde ${eq} ud.` : "sin probar"} status={!tested ? "pending" : p >= 0 ? "ok" : "fail"} />
          <SpecRow x={256} y={252} w={208} label="se vende todo" value={tested ? `${sold} de ${made}` : "sin probar"} status={!tested ? "pending" : sold === made ? "ok" : "fail"} />
          <SpecRow x={256} y={278} w={208} label={`beneficio ≥ ${GOAL} €`} value={tested ? `${p < 0 ? "−" : ""}${n(Math.abs(p))} €` : "sin probar"} status={!tested ? "pending" : p >= GOAL ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L05Viabilidad() {
  const [state, setState] = useNotebookState("tec4-05", INITIAL, validate);
  const result = state.checked ? checkDeal(state) : null;
  const pages: NotebookPage[] = [
    { title: "Costes fijos y variables", beats: 2, tutor: { say: ["El fijo se paga aunque no se fabrique nada: el diseño, un molde o el alquiler."], doubts: [{ id: "unidad", label: "¿Sale más barata cada unidad al hacer más?", message: "Sí, porque el coste fijo se reparte. Con 100 unidades, los 800 € suponen 8 € por unidad. Con 400, solo 2 €." }] } },
    { title: "El punto de equilibrio", beats: 2, tutor: { say: ["Cada unidad deja 15 − 5 = 10 € para pagar el coste fijo."], doubts: [{ id: "decimales", label: "¿Y si la división no es exacta?", message: "Se redondea hacia arriba. Si salen 166,7 unidades, con 166 aún pierdes dinero y hacen falta 167." }] } },
    { title: "Fabricar lo que se vende", beats: 2, tutor: { say: ["Antes de fabricar conviene preguntar a los clientes cuánto pagarían."] } },
    { title: "Haz viable el producto", done: result?.ok === true, tutor: { say: ["Mira cuánto se separan las dos líneas en las unidades que fabricas."], doubts: [{ id: "pista", label: "Dame una pista", message: "Fabrica lo que se vaya a vender a ese precio. Después compara: un coste fijo alto solo compensa con muchas unidades." }] } },
  ];
  return (
    <Notebook lessonId="tec4-05" title="Costes y viabilidad" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; costes"
              title="Costes fijos y variables"
              beat={beat}
              steps={[
                <p key="a">El <strong>coste fijo</strong> no depende de cuántas unidades se hagan.</p>,
                <div key="b">
                  <p>El <strong>coste variable</strong> crece con cada unidad. Para 200 unidades a 5&nbsp;€:</p>
                  <Formula tex={String.raw`800 + 5 \cdot 200 = 1800\ \text{€}`} />
                </div>,
              ]}
            >
              <CostScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; equilibrio"
              title="El punto de equilibrio"
              beat={beat}
              steps={[
                <p key="a">Los costes empiezan en 800&nbsp;€, antes de vender nada.</p>,
                <div key="b">
                  <p>Si cada unidad se vende a 15&nbsp;€, los ingresos alcanzan a los costes en:</p>
                  <Formula tex={String.raw`\dfrac{800}{15 - 5} = 80\ \text{unidades}`} />
                  <Note tone="blue">A partir de ahí se gana dinero.</Note>
                </div>,
              ]}
            >
              <BreakScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; demanda"
              title="Fabricar lo que se vende"
              beat={beat}
              steps={[
                <p key="a">Al subir el precio se gana más con cada unidad, pero compra menos gente.</p>,
                <p key="b">Lo que se fabrica y no se vende también se ha pagado. Por eso se estima la <strong>demanda</strong> antes de fabricar.</p>,
              ]}
            >
              <DemandScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="viabilidad económica"
            title="Haz viable el producto"
            lead={<>Decide cómo fabricar un soporte de altavoz para ganar al menos {GOAL}&nbsp;€.</>}
            hint="Elige la fabricación, el precio y las unidades. La línea discontinua marca lo que fabricas."
            action="Fabricar y vender"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <DealScene state={state} onChange={(d) => setState({ ...d, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
