"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { SUN, SUN_SOFT } from "./energia";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, SpecRow, n } from "./piezas";

/** Tecnología 3.º ESO · 08 Tecnología sostenible · 1. Energías renovables y mix energético. */

/** Un día en seis tramos de 4 horas: demanda y producción de cada parque, en MW. */
export const HOURS = ["0", "4", "8", "12", "16", "20"] as const;
export const DEMAND = [2, 3, 4, 4, 4, 5] as const;
export const SOLAR = [0, 1, 3, 3, 1, 0] as const;
export const WIND = [2, 1, 1, 0, 1, 2] as const;
/** Lo que guarda cada batería, en MW durante un tramo. */
export const STORE = 4;
export const DIESEL_MAX = 2;
export const COST = { solar: 3, wind: 5, battery: 2, diesel: 1 } as const;
export const MAX_COST = 15;
export const MIN_GREEN = 90;
export type Island = { solar: number; wind: number; battery: number; diesel: number };
export type Slot = { sun: number; wind: number; battery: number; diesel: number; missing: number };

/** Reparte cada tramo: primero sol y viento, luego batería y por último gasoil. Repite el día hasta que la batería se estabiliza. */
export function runDay(d: Island): Slot[] {
  let charge = 0;
  let day: Slot[] = [];
  for (let k = 0; k < 4; k += 1) {
    day = DEMAND.map((need, h) => {
      const wind = Math.min(need, WIND[h] * d.wind);
      const sun = Math.min(need - wind, SOLAR[h] * d.solar);
      const extra = WIND[h] * d.wind + SOLAR[h] * d.solar - wind - sun;
      let left = need - wind - sun;
      const battery = Math.min(left, charge);
      left -= battery;
      charge = Math.min(d.battery * STORE, charge - battery + extra);
      const diesel = d.diesel ? Math.min(left, DIESEL_MAX) : 0;
      return { sun, wind, battery, diesel, missing: left - diesel };
    });
  }
  return day;
}
export const costOf = (d: Island) => d.solar * COST.solar + d.wind * COST.wind + d.battery * COST.battery + d.diesel * COST.diesel;
/** Porcentaje de la demanda cubierto con sol, viento y lo guardado de ellos. */
export const greenOf = (d: Island) => (runDay(d).reduce((s, h) => s + h.sun + h.wind + h.battery, 0) / DEMAND.reduce((s, v) => s + v, 0)) * 100;

export function checkIsland(d: Island) {
  const dark = runDay(d).findIndex((h) => h.missing > 0);
  const cost = costOf(d);
  if (dark >= 0) {
    const night = SOLAR[dark] === 0;
    return { ok: false, message: `Hay un apagón a partir de las ${HOURS[dark]} h: faltan ${n(runDay(d)[dark].missing)} MW. ${night ? "A esa hora no hay sol y lo guardado no alcanza." : "La producción de ese tramo se queda corta."}` };
  }
  if (greenOf(d) < MIN_GREEN) return { ok: false, message: `No hay apagones, pero solo el ${Math.round(greenOf(d))} % es renovable. El grupo de gasoil trabaja demasiadas horas.` };
  if (cost > MAX_COST) return { ok: false, message: `Funciona, pero cuesta ${cost} millones y hay ${MAX_COST}. Parte de esa energía sobra y se pierde.` };
  return { ok: true, message: `La isla tiene luz todo el día, con un ${Math.round(greenOf(d))} % renovable y un coste de ${cost} millones.` };
}

type State = Island & { checked: boolean };
const INITIAL: State = { solar: 2, wind: 0, battery: 0, diesel: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { solar: index(s.solar, 5, 2), wind: index(s.wind, 5, 0), battery: index(s.battery, 5, 0), diesel: index(s.diesel, 2, 0), checked: s.checked === true };
};

function SourcesScene({ beat }: { beat: number }) {
  const cols = [
    { x: 126, title: "renovables", list: ["sol", "viento", "agua", "biomasa"], c: TPAL.ok, soft: TPAL.okSoft },
    { x: 354, title: "no renovables", list: ["carbón", "petróleo", "gas natural", "uranio"], c: TPAL.stoneStroke, soft: TPAL.stoneLight },
  ];
  return (
    <Lienzo label={beat === 0 ? "Fuentes renovables: sol, viento, agua y biomasa" : "Fuentes renovables y no renovables"}>
      {() => (
        <>
          {cols.map((c, k) =>
            beat >= k ? (
              <g key={c.title}>
                <rect x={c.x - 98} y={46} width={196} height={218} rx={12} fill={c.soft} stroke={c.c} strokeWidth={2.2} />
                <T x={c.x} y={80} size={18} bold color={c.c}>
                  {c.title}
                </T>
                {c.list.map((t, i) => (
                  <T key={t} x={c.x} y={120 + i * 36} size={17}>
                    {t}
                  </T>
                ))}
              </g>
            ) : null,
          )}
        </>
      )}
    </Lienzo>
  );
}

function MixScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="De 400 GWh, 260 son renovables: el 65 por ciento">
      {() => (
        <>
          <T x={240} y={78} size={17} bold>
            400 GWh producidos
          </T>
          <rect x={50} y={98} width={380} height={64} rx={6} fill={TPAL.stoneMid} stroke={TPAL.stoneStroke} strokeWidth={2} />
          <rect x={50} y={98} width={247} height={64} rx={6} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2.2} />
          <T x={173} y={136} size={17} bold color={TPAL.ok}>
            260 renovables
          </T>
          <T x={363} y={136} size={17} bold color={TPAL.stoneStroke}>
            140
          </T>
          {beat >= 1 && (
            <g>
              <path d="M52,176 V186 H295 V176" fill="none" stroke={TPAL.ok} strokeWidth={2} />
              <T x={173} y={214} size={22} bold color={TPAL.ok}>
                65 %
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function StorageScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "La producción solar supera la demanda a mediodía y es nula de noche" : "Lo que sobra a mediodía se guarda y se usa por la noche"}>
      {() => (
        <>
          {beat >= 1 && (
            <g>
              <path d="M141.3,150 C185.5,46.7 274.5,46.7 318.7,150 Z" fill={SUN_SOFT} />
              <path d="M318.7,150 C328.1,171.9 335.5,198.6 340,230 H430 V150 Z" fill={TPAL.accentSoft} />
              <T x={230} y={122} size={15} bold color={TPAL.copperDark}>
                sobra
              </T>
              <T x={386} y={194} size={15} bold color={TPAL.accent}>
                batería
              </T>
            </g>
          )}
          <path d="M50,50 V230 H440" fill="none" stroke={TPAL.ink} strokeWidth={2} />
          <path d="M50,150 H430" stroke={TPAL.blueprint} strokeWidth={2.8} />
          <path d="M120,230 C150,20 310,20 340,230" fill="none" stroke={SUN} strokeWidth={3} />
          <T x={86} y={140} size={15} bold color={TPAL.blueprint}>
            consumo
          </T>
          <T x={308} y={66} size={15} bold color={TPAL.copperDark}>
            sol
          </T>
          <T x={86} y={252} size={14} color={TPAL.muted}>
            noche
          </T>
          <T x={230} y={252} size={14} color={TPAL.muted}>
            mediodía
          </T>
          <T x={394} y={252} size={14} color={TPAL.muted}>
            noche
          </T>
        </>
      )}
    </Lienzo>
  );
}

const PARTS = [
  { key: "wind", name: "viento", fill: "#bae6fd", line: TPAL.water },
  { key: "sun", name: "sol", fill: "#fde68a", line: SUN },
  { key: "battery", name: "batería", fill: "#e3cdf0", line: TPAL.accent },
  { key: "diesel", name: "gasoil", fill: TPAL.stoneMid, line: TPAL.stoneStroke },
  { key: "missing", name: "falta", fill: "#fecaca", line: TPAL.warn },
] as const;

/** Posición de cada muestra de la leyenda. */
const LEGEND = [12, 61, 97, 148, 196] as const;

function IslandScene({ state, onChange }: { state: State; onChange: (d: Island) => void }) {
  const tested = state.checked;
  const day = runDay(state);
  const res = checkIsland(state);
  const dark = day.some((h) => h.missing > 0);
  const green = greenOf(state);
  const cost = costOf(state);
  const set = (d: Partial<Island>) => onChange({ solar: state.solar, wind: state.wind, battery: state.battery, diesel: state.diesel, ...d });
  const rows = [
    { key: "solar", name: "Parques solares", one: "parques solares", price: COST.solar },
    { key: "wind", name: "Parques eólicos", one: "parques eólicos", price: COST.wind },
    { key: "battery", name: "Baterías", one: "baterías", price: COST.battery },
  ] as const;
  return (
    <Lienzo label={`Isla con ${state.solar} parques solares, ${state.wind} eólicos, ${state.battery} baterías y ${state.diesel ? "un grupo" : "ningún grupo"} de gasoil`}>
      {() => (
        <>
          <Caption x={12} y={34} text="Consumo de la isla" />
          {[1, 2, 3, 4, 5].map((v) => (
            <g key={v} pointerEvents="none">
              <line x1={34} x2={236} y1={212 - v * 30} y2={212 - v * 30} stroke={TPAL.panelBorder} strokeWidth={0.8} />
              <T x={24} y={216 - v * 30} size={12} color={TPAL.muted}>
                {String(v)}
              </T>
            </g>
          ))}
          <T x={22} y={52} size={12} color={TPAL.muted}>
            MW
          </T>
          {DEMAND.map((need, h) => {
            const x = 38 + h * 33;
            const tops = PARTS.map((_, k) => PARTS.slice(0, k).reduce((s, p) => s + day[h][p.key], 0));
            return (
              <g key={h} pointerEvents="none">
                {tested &&
                  PARTS.map((p, k) =>
                    day[h][p.key] > 0 ? <rect key={p.key} x={x} y={q(212 - (tops[k] + day[h][p.key]) * 30)} width={29} height={q(day[h][p.key] * 30)} fill={p.fill} stroke={p.line} strokeWidth={1.2} /> : null,
                  )}
                <rect x={x} y={212 - need * 30} width={29} height={need * 30} fill="none" stroke={TPAL.ink} strokeWidth={1.8} strokeDasharray={tested ? undefined : "4 4"} />
                <T x={x} y={227} size={12} color={TPAL.muted}>
                  {HOURS[h]}
                </T>
              </g>
            );
          })}
          <T x={230} y={227} size={12} color={TPAL.muted}>
            24 h
          </T>
          {PARTS.map((p, k) => (
            <g key={p.key} pointerEvents="none">
              <rect x={LEGEND[k]} y={238} width={10} height={10} rx={2} fill={p.fill} stroke={p.line} strokeWidth={1.2} />
              <T x={LEGEND[k] + 13} y={247} size={11} anchor="start">
                {p.name}
              </T>
            </g>
          ))}
          {tested && <Badge x={122} y={278} text={res.ok ? "isla abastecida" : dark ? "apagón" : green < MIN_GREEN ? "demasiado gasoil" : "se pasa del presupuesto"} tone={res.ok ? "ok" : "warn"} />}

          {rows.map((r, i) => (
            <g key={r.key}>
              <Caption x={256} y={26 + i * 48} text={r.name} />
              <T x={464} y={26 + i * 48} size={11} anchor="end" color={TPAL.muted}>
                {`${r.price} millones cada uno`.replace("uno", r.key === "battery" ? "una" : "uno")}
              </T>
              {[0, 1, 2, 3, 4].map((v) => (
                <Chip key={v} x={256 + v * 42} y={32 + i * 48} w={39} text={String(v)} label={`${v} ${r.one}`} active={state[r.key] === v} onPress={() => set({ [r.key]: v })} />
              ))}
            </g>
          ))}
          <Caption x={256} y={170} text="Grupo de gasoil" />
          <Chip x={256} y={176} w={101} text="sin grupo" label="sin grupo de gasoil" active={state.diesel === 0} onPress={() => set({ diesel: 0 })} />
          <Chip x={361} y={176} w={101} text="hasta 2 MW" label="grupo de gasoil de hasta 2 MW" active={state.diesel === 1} onPress={() => set({ diesel: 1 })} />
          <SpecRow x={256} y={214} w={208} label="sin apagones" value={tested ? (dark ? "no" : "sí") : "sin probar"} status={!tested ? "pending" : dark ? "fail" : "ok"} />
          <SpecRow x={256} y={241} w={208} label={`renovable ≥ ${MIN_GREEN} %`} value={tested ? `${Math.round(green)} %` : "sin probar"} status={!tested ? "pending" : green >= MIN_GREEN ? "ok" : "fail"} />
          <SpecRow x={256} y={268} w={208} label={`coste ≤ ${MAX_COST} millones`} value={String(cost)} status={!tested ? "pending" : cost <= MAX_COST ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L51Mix() {
  const [state, setState] = useNotebookState("tec3-51", INITIAL, validate);
  const result = state.checked ? checkIsland(state) : null;
  const pages: NotebookPage[] = [
    { title: "Fuentes que vuelven y que se agotan", beats: 2, tutor: { say: ["Ninguna fuente es perfecta: todas ocupan terreno o necesitan materiales."], doubts: [{ id: "nuclear", label: "¿Y la nuclear?", message: "Usa uranio, que se agota, así que no es renovable. Apenas emite CO₂ al producir, pero deja residuos radiactivos." }] } },
    { title: "El mix energético", beats: 2, tutor: { say: ["El mix cambia cada hora, según el viento, el sol y el consumo."] } },
    { title: "Guardar para la noche", beats: 2, tutor: { say: ["Una red eléctrica debe producir en cada instante lo mismo que se consume."], doubts: [{ id: "bombeo", label: "¿Solo se guarda en baterías?", message: "No. También se bombea agua a un embalse alto cuando sobra energía y se deja caer cuando falta." }] } },
    { title: "Abastece una isla", done: result?.ok === true, tutor: { say: ["Mira qué hora se queda a oscuras. Ahí está la pista."], doubts: [{ id: "pista", label: "Dame una pista", message: "El sol falla de noche, justo cuando sopla el viento. Combina los dos y guarda lo que sobre a mediodía." }] } },
  ];
  return (
    <Notebook lessonId="tec3-51" title="Renovables y mix energético" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; fuentes de energía"
              title="Fuentes que vuelven y que se agotan"
              beat={beat}
              steps={[
                <p key="a">Las fuentes <strong>renovables</strong> se reponen al ritmo al que se usan. Al producir electricidad emiten muy poco CO₂.</p>,
                <p key="b">Las <strong>no renovables</strong> se agotan. Quemar carbón, petróleo o gas emite mucho CO₂.</p>,
              ]}
            >
              <SourcesScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; mix"
              title="El mix energético"
              beat={beat}
              steps={[
                <p key="a">El <strong>mix</strong> es el reparto de fuentes con que se produce la electricidad de un lugar.</p>,
                <div key="b">
                  <p>La parte renovable se da en porcentaje:</p>
                  <Formula tex={String.raw`\dfrac{260}{400} = 0{,}65 = 65\,\%`} />
                </div>,
              ]}
            >
              <MixScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; almacenar"
              title="Guardar para la noche"
              beat={beat}
              steps={[
                <p key="a">El sol y el viento no siempre están. Son fuentes <strong>intermitentes</strong>: a mediodía sobra energía y de noche falta.</p>,
                <div key="b">
                  <p>Una batería guarda lo que sobra y lo entrega después.</p>
                  <Note tone="blue">También ayuda combinar fuentes que no fallen a la misma hora.</Note>
                </div>,
              ]}
            >
              <StorageScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="diseñar un mix"
            title="Abastece una isla"
            lead={<>La isla necesita luz las 24&nbsp;horas, con un {MIN_GREEN}&nbsp;% de energía renovable como mínimo.</>}
            hint="Elige cuántos parques y baterías instalas. Las barras discontinuas son lo que consume la isla en cada tramo."
            action="Simular un día"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <IslandScene state={state} onChange={(d) => setState({ ...d, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
