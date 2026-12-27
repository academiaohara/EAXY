"use client";

import { useReducedMotion } from "@/lib/lesson/stage/use-reduced-motion";
import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { Link } from "../tec1/piezas";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, SpecRow, TrayCard, n } from "./piezas";

/** Tecnología 3.º ESO · 02 Materiales y procesos · 1. Propiedades, prestaciones y selección. */

/** Resistencia a tracción σ (MPa), densidad ρ (g/cm³), temperatura máxima de uso (°C) y precio (€/kg); orientativos. */
export const MATERIALS = [
  { name: "Acero", sigma: 235, rho: 7.85, tmax: 400, price: 1, fill: TPAL.steelDark },
  { name: "Aluminio", sigma: 275, rho: 2.7, tmax: 150, price: 4, fill: TPAL.steelMid },
  { name: "PVC", sigma: 50, rho: 1.4, tmax: 60, price: 2, fill: "#93c5fd" },
  { name: "Pino", sigma: 40, rho: 0.5, tmax: 100, price: 1.5, fill: TPAL.woodLight },
  { name: "Fibra de carbono", sigma: 600, rho: 1.6, tmax: 120, price: 40, fill: "#334155" },
] as const;
/** Secciones disponibles, en mm². */
export const AREAS = [20, 30, 60, 150] as const;
export const LOAD = 5000;
export const MAX_MASS = 200;
export const MAX_COST = 1;
export const TEMP = 80;

export type Rod = { mat: number; area: number };

/** Carga que rompe el tirante: F = σ·A. */
export const breakLoad = (r: Rod) => MATERIALS[r.mat].sigma * AREAS[r.area];
/** Masa en gramos de un tirante de 1 m: 1 mm² de sección y 1 m de largo son 1 cm³. */
export const rodMass = (r: Rod) => Math.round(MATERIALS[r.mat].rho * AREAS[r.area] * 10) / 10;
export const rodCost = (r: Rod) => Math.round((rodMass(r) / 1000) * MATERIALS[r.mat].price * 100) / 100;
export const specific = (mat: number) => Math.round(MATERIALS[mat].sigma / MATERIALS[mat].rho);
export const softens = (r: Rod) => MATERIALS[r.mat].tmax < TEMP;

export function checkRod(r: Rod) {
  const m = MATERIALS[r.mat];
  const mass = rodMass(r);
  const cost = rodCost(r);
  if (softens(r)) return { ok: false, message: `A ${TEMP} °C el ${m.name} se ablanda y el tirante se estira: su temperatura máxima de uso es ${m.tmax} °C. Más sección no lo arregla; hay que cambiar de material.` };
  if (breakLoad(r) < LOAD) return { ok: false, message: `Se rompe a ${breakLoad(r)} N (${m.sigma} MPa × ${AREAS[r.area]} mm²), antes de llegar a ${LOAD} N. Le falta sección o resistencia.` };
  if (mass > MAX_MASS) return { ok: false, message: `Aguanta, pero pesa ${n(mass, 1)} g y el límite es ${MAX_MASS} g. Busca un material con más resistencia por cada gramo.` };
  if (cost > MAX_COST) return { ok: false, message: `Aguanta y es ligero, pero cuesta ${n(cost)} € y el límite es ${MAX_COST} €. Hay materiales más baratos que también cumplen.` };
  return { ok: true, message: `Cumple todas las prestaciones: rompería a ${breakLoad(r)} N, pesa ${n(mass, 1)} g, cuesta ${n(cost)} € y resiste ${m.tmax} °C.` };
}

type State = Rod & { checked: boolean };
const INITIAL: State = { mat: 0, area: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { mat: index(s.mat, MATERIALS.length, 0), area: index(s.area, AREAS.length, 0), checked: s.checked === true };
};

const TRANSLATE = [
  { ask: "que pese poco", prop: "densidad ρ", unit: "g/cm³" },
  { ask: "que aguante la carga", prop: "resistencia σ", unit: "MPa" },
  { ask: "que resista el calor", prop: "temperatura de uso", unit: "°C" },
] as const;

function TranslateScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Cada prestación que se pide a un tirante se traduce en una propiedad del material">
      {(id) => (
        <>
          <rect x={30} y={44} width={90} height={12} fill={`url(#${id}-steel-dark)`} stroke={TPAL.steelStroke} />
          <rect x={71} y={56} width={8} height={150} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} />
          <rect x={45} y={206} width={60} height={46} rx={4} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
          <T x={75} y={234} bold color="#ffffff">
            carga
          </T>
          <T x={75} y={274} color={TPAL.muted}>
            tirante
          </T>
          <Caption x={222} y={42} text="Prestación" anchor="middle" />
          <Caption x={394} y={42} text="Propiedad" anchor="middle" />
          {TRANSLATE.map((t, k) => (
            <g key={t.ask}>
              <rect x={150} y={56 + k * 74} width={144} height={46} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
              <T x={222} y={83 + k * 74} size={12.5} color={TPAL.blueprintDark}>
                {t.ask}
              </T>
              {beat >= 1 && (
                <g>
                  <Link x1={298} y1={79 + k * 74} x2={326} y2={79 + k * 74} color={TPAL.accent} />
                  <rect x={330} y={56 + k * 74} width={128} height={46} rx={8} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.3} />
                  <T x={394} y={75 + k * 74} size={12.5} bold color={TPAL.accent}>
                    {t.prop}
                  </T>
                  <T x={394} y={93 + k * 74} color={TPAL.muted}>
                    {t.unit}
                  </T>
                </g>
              )}
            </g>
          ))}
          {beat >= 2 && <Badge x={304} y={290} text="ahora los materiales se comparan con números" tone="ok" />}
        </>
      )}
    </Lienzo>
  );
}

function IndexScene({ beat }: { beat: number }) {
  const rows = [0, 1, 3];
  const bySpecific = beat >= 1;
  return (
    <Lienzo label={bySpecific ? "Resistencia específica del acero, el aluminio y el pino" : "Resistencia del acero, el aluminio y el pino"}>
      {() => (
        <>
          <T x={24} y={50} size={13} bold anchor="start" color={TPAL.muted}>
            {bySpecific ? "resistencia específica; σ / ρ" : "resistencia; σ en MPa"}
          </T>
          {rows.map((k, i) => {
            const m = MATERIALS[k];
            const v = bySpecific ? specific(k) : m.sigma;
            const w = q((v / (bySpecific ? 120 : 300)) * 250);
            const y = 72 + i * 62;
            return (
              <g key={m.name}>
                <T x={96} y={y + 24} size={13} bold anchor="end">
                  {m.name}
                </T>
                <rect x={106} y={y} width={w} height={36} rx={4} fill={m.fill} stroke={TPAL.ink} strokeWidth={1} style={{ transition: "width 0.5s" }} />
                <T x={114 + w} y={y + 24} size={14} bold anchor="start" color={bySpecific ? TPAL.ok : TPAL.blueprint}>
                  {String(v)}
                </T>
                {bySpecific && (
                  <T x={470} y={y + 24} size={11} anchor="end" color={TPAL.muted}>
                    {`${m.sigma} / ${n(m.rho)}`}
                  </T>
                )}
              </g>
            );
          })}
          {beat >= 2 && <Badge x={240} y={284} text="por cada gramo, el pino aguanta más que el acero" tone="accent" />}
        </>
      )}
    </Lienzo>
  );
}

const FAMILIES = [
  { name: "Metales", ex: "acero; aluminio", trait: "resisten y conducen", fill: TPAL.steelMid },
  { name: "Plásticos", ex: "PVC; polietileno", trait: "ligeros; temen el calor", fill: "#93c5fd" },
  { name: "Cerámicas y vidrio", ex: "porcelana; vidrio", trait: "duros; frágiles", fill: "#fecaca" },
  { name: "Maderas", ex: "pino; contrachapado", trait: "renovables; ligeras", fill: TPAL.woodMid },
  { name: "Compuestos", ex: "fibra con resina; hormigón armado", trait: "suman ventajas", fill: "#64748b" },
] as const;

function FamiliesScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Cinco familias de materiales con ejemplos y su rasgo principal">
      {() =>
        FAMILIES.map((f, k) => (
          <g key={f.name} opacity={beat >= (k === 0 ? 0 : k < 4 ? 1 : 2) ? 1 : 0.15}>
            <rect x={20} y={24 + k * 56} width={440} height={46} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
            <rect x={30} y={33 + k * 56} width={28} height={28} rx={4} fill={f.fill} stroke={TPAL.ink} strokeWidth={0.9} />
            <T x={70} y={44 + k * 56} size={13} bold anchor="start">
              {f.name}
            </T>
            <T x={70} y={61 + k * 56} anchor="start" color={TPAL.muted}>
              {f.ex}
            </T>
            <T x={446} y={52 + k * 56} size={12.5} anchor="end" color={TPAL.blueprintDark}>
              {f.trait}
            </T>
          </g>
        ))
      }
    </Lienzo>
  );
}

const HANDLE = [
  { name: "acero", fill: TPAL.steelDark, out: 1 },
  { name: "aluminio", fill: TPAL.steelMid, out: 1 },
  { name: "polietileno", fill: "#93c5fd", out: 2 },
  { name: "madera", fill: TPAL.woodMid, out: 9 },
  { name: "baquelita", fill: "#3f2a20", out: 9 },
] as const;

function FilterScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Selección del material del mango de una sartén descartando los que no cumplen los requisitos obligatorios">
      {(id) => (
        <>
          <path d="M40,58 L48,84 H172 L180,58 Z" fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} strokeWidth={1.2} />
          <rect x={180} y={62} width={130} height={13} rx={6} fill={beat >= 2 ? TPAL.woodMid : "#ffffff"} stroke={TPAL.accent} strokeWidth={1.8} strokeDasharray={beat >= 2 ? undefined : "5 4"} />
          <T x={246} y={54} size={12} bold color={TPAL.accent}>
            ¿de qué hago el mango?
          </T>
          {HANDLE.map((h, k) => {
            const gone = beat >= h.out;
            return (
              <g key={h.name} opacity={gone ? 0.4 : 1}>
                <rect x={22 + k * 90} y={128} width={76} height={34} rx={6} fill={h.fill} stroke={TPAL.ink} strokeWidth={1} />
                <T x={60 + k * 90} y={180} size={12} bold>
                  {h.name}
                </T>
                {gone && <path d={`M${26 + k * 90},132 l68,26 m0,-26 l-68,26`} stroke={TPAL.warn} strokeWidth={2.4} />}
              </g>
            );
          })}
          {beat >= 1 && <Badge x={105} y={214} text="queman; conducen el calor" tone="warn" />}
          {beat >= 2 && <Badge x={240} y={246} text="se ablanda a 110 °C" tone="warn" />}
          {beat >= 2 && <Badge x={374} y={214} text="cumplen los dos" tone="ok" />}
          {beat >= 3 && <Badge x={240} y={290} text="entre los que quedan, decide el precio o la limpieza" tone="accent" />}
        </>
      )}
    </Lienzo>
  );
}

const WIDTHS = [7, 9, 13, 20] as const;
/** Borde derecho de las columnas de datos de la bandeja: resistencia, densidad y precio. */
const MAT_COLS = [382, 424, 458] as const;

function RodScene({ state, onChange }: { state: State; onChange: (r: Rod) => void }) {
  const reduced = useReducedMotion();
  const m = MATERIALS[state.mat];
  const tested = state.checked;
  const soft = tested && softens(state);
  const broke = tested && !soft && breakLoad(state) < LOAD;
  const w = WIDTHS[state.area];
  const cx = 126;
  const drop = broke ? 38 : soft ? 26 : 0;
  const mass = rodMass(state);
  const cost = rodCost(state);
  const tr = reduced ? "none" : "transform 0.5s ease-in";
  return (
    <Lienzo label={`Tirante de ${m.name.toLowerCase()} de ${AREAS[state.area]} mm² en una cámara a ${TEMP} °C con una carga de ${LOAD} N`}>
      {(id) => (
        <>
          <rect x={58} y={30} width={136} height={166} rx={8} fill="#fff7ed" stroke="#fdba74" strokeWidth={1.4} />
          <T x={66} y={50} size={12} bold anchor="start" color={TPAL.warn}>
            {`${TEMP} °C`}
          </T>
          <rect x={cx - 46} y={18} width={92} height={12} rx={2} fill={`url(#${id}-steel-dark)`} stroke={TPAL.steelStroke} />
          {soft ? (
            <path d={`M${q(cx - w / 2)},30 L${q(cx - w / 2)},70 Q${cx - 1.5},110 ${cx - 1.5},140 Q${cx - 1.5},180 ${q(cx - w / 2)},${206 + drop} H${q(cx + w / 2)} Q${cx + 1.5},180 ${cx + 1.5},140 Q${cx + 1.5},110 ${q(cx + w / 2)},70 L${q(cx + w / 2)},30 Z`} fill={m.fill} stroke={TPAL.warn} strokeWidth={1.4} />
          ) : (
            <rect x={q(cx - w / 2)} y={30} width={w} height={broke ? 86 : 176} fill={m.fill} stroke={broke ? TPAL.warn : tested ? TPAL.ok : TPAL.ink} strokeWidth={1.4} />
          )}
          <g style={{ transform: `translateY(${drop}px)`, transition: tr }}>
            {broke && <path d={`M${q(cx - w / 2)},118 l${q(w / 4)},-6 l${q(w / 4)},7 l${q(w / 4)},-7 l${q(w / 4)},6 V206 H${q(cx - w / 2)} Z`} fill={m.fill} stroke={TPAL.warn} strokeWidth={1.4} />}
            <rect x={cx - 38} y={206} width={76} height={44} rx={4} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
            <T x={cx} y={233} size={13} bold color="#ffffff">
              {`${LOAD} N`}
            </T>
          </g>
          {!tested && <ForceArrow x1={cx} y1={256} x2={cx} y2={284} color={TPAL.warn} width={2.4} />}
          {tested && <Badge x={cx} y={306} text={soft ? "se ablanda" : broke ? `se rompe a ${breakLoad(state)} N` : "aguanta"} tone={soft || broke ? "warn" : "ok"} />}

          <Caption x={248} y={22} text="Material" />
          {["MPa", "g/cm³", "€/kg"].map((u, k) => (
            <T key={u} x={MAT_COLS[k]} y={22} size={10.5} anchor="end" color={TPAL.muted}>
              {u}
            </T>
          ))}
          {MATERIALS.map((x, k) => (
            <g key={x.name}>
              <TrayCard x={248} y={28 + k * 29} w={216} h={26} title={x.name} swatch={x.fill} active={state.mat === k} label={`material: ${x.name}`} onPress={() => onChange({ mat: k, area: state.area })} />
              {[String(x.sigma), n(x.rho), n(x.price)].map((v, c) => (
                <T key={c} x={MAT_COLS[c]} y={45 + k * 29} size={11.5} anchor="end" color={TPAL.blueprintDark}>
                  {v}
                </T>
              ))}
            </g>
          ))}
          <T x={248} y={188} size={11} bold anchor="start" color={TPAL.muted}>
            sección; mm²
          </T>
          {AREAS.map((a, k) => (
            <Chip key={a} x={248 + k * 55} y={193} w={51} text={String(a)} label={`sección: ${a} mm²`} active={state.area === k} onPress={() => onChange({ mat: state.mat, area: k })} />
          ))}
          <SpecRow x={248} y={223} w={216} label={`aguanta ${LOAD} N`} value={tested ? (soft ? "—" : `${breakLoad(state)} N`) : "sin probar"} status={!tested ? "pending" : broke || soft ? "fail" : "ok"} />
          <SpecRow x={248} y={246} w={216} label={`trabaja a ${TEMP} °C`} value={tested ? `hasta ${m.tmax} °C` : "sin probar"} status={!tested ? "pending" : soft ? "fail" : "ok"} />
          <SpecRow x={248} y={269} w={216} label={`masa ≤ ${MAX_MASS} g`} value={`${n(mass, 1)} g`} status={mass <= MAX_MASS ? "ok" : "fail"} />
          <SpecRow x={248} y={292} w={216} label={`coste ≤ ${MAX_COST} €`} value={`${n(cost)} €`} status={cost <= MAX_COST ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L06Propiedades() {
  const [state, setState] = useNotebookState("tec3-06", INITIAL, validate);
  const result = state.checked ? checkRod(state) : null;

  const pages: NotebookPage[] = [
    {
      title: "De la prestación a la propiedad",
      beats: 3,
      tutor: {
        say: ["La prestación es lo que se le pide a la pieza; la propiedad es lo que ofrece el material."],
        doubts: [{ id: "mpa", label: "¿Qué es un MPa?", message: "Un megapascal es 1 N repartido en 1 mm². Con 235 MPa, cada mm² de acero aguanta 235 N." }],
      },
    },
    {
      title: "Resistencia por cada gramo",
      beats: 3,
      tutor: {
        say: ["Dividir entre la densidad compara materiales a igualdad de masa."],
        doubts: [{ id: "indice", label: "¿Siempre se usa σ/ρ?", message: "Solo cuando importan a la vez la resistencia y el peso, como en una bicicleta o un avión. En una columna de un edificio puede importar más el precio." }],
      },
    },
    { title: "Cinco familias de materiales", beats: 3, tutor: { say: ["Cada familia comparte rasgos, así que ayuda a descartar deprisa."] } },
    {
      title: "Primero descartar, después comparar",
      beats: 4,
      tutor: { say: ["Un requisito obligatorio que falla no se compensa con otras virtudes."] },
    },
    {
      title: "Elige el tirante y cárgalo",
      done: result?.ok === true,
      tutor: {
        say: ["Mira la masa y el coste mientras eliges. La carga y el calor se ven al ensayar."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Descarta primero lo que no aguanta 80 °C. Después, multiplica la resistencia, en MPa, por la sección: debe pasar de 5000 N." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec3-06" title="Propiedades, prestaciones y selección de materiales" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; elegir material"
              title="De la prestación a la propiedad"
              beat={beat}
              steps={[
                <p key="a">Una <strong>prestación</strong> es lo que se le exige a una pieza: ser ligera, aguantar una carga, resistir el calor.</p>,
                <p key="b">Una <strong>propiedad</strong> es una característica del material que se puede medir. Cada prestación se traduce en una propiedad.</p>,
                <p key="c">Así dejamos de decir «un material bueno» y comparamos valores.</p>,
              ]}
            >
              <TranslateScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; índices de selección"
              title="Resistencia por cada gramo"
              beat={beat}
              steps={[
                <p key="a">Si solo miramos la resistencia, el acero y el aluminio casi empatan y el pino queda muy lejos.</p>,
                <div key="b">
                  <p>Si la pieza debe ser ligera, dividimos entre la densidad. Es la <strong>resistencia específica</strong>:</p>
                  <Formula tex={String.raw`\dfrac{\sigma}{\rho} = \dfrac{275}{2{,}7} \approx 102`} />
                </div>,
                <p key="c">El orden cambia: gana el aluminio y el pino adelanta al acero.</p>,
              ]}
            >
              <IndexScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; clasificar"
              title="Cinco familias de materiales"
              beat={beat}
              steps={[
                <p key="a">Los <strong>metales</strong> se dividen en férricos, como el acero, y no férricos, como el aluminio o el cobre.</p>,
                <p key="b">Los <strong>no metálicos</strong> son aislantes, pero muy distintos entre sí: el plástico se moldea, la cerámica aguanta el calor y la madera crece.</p>,
                <p key="c">Un <strong>compuesto</strong> une dos materiales para sumar ventajas: en el hormigón armado, el acero resiste los tirones y el hormigón los aplastamientos.</p>,
              ]}
            >
              <FamiliesScene beat={beat} />
            </TheorySheet>
          );
        if (page === 3)
          return (
            <TheorySheet
              eyebrow="Explicar; varios criterios"
              title="Primero descartar, después comparar"
              beat={beat}
              steps={[
                <p key="a">El mango de una sartén debe aislar y resistir 180 °C. Hay cinco candidatos.</p>,
                <p key="b"><strong>Aislar</strong> es obligatorio: los metales quedan fuera.</p>,
                <p key="c"><strong>Resistir el calor</strong> también: el polietileno queda fuera.</p>,
                <Note key="d" tone="blue">Los requisitos obligatorios descartan. Los deseables, como el precio, ordenan a los que quedan.</Note>,
              ]}
            >
              <FilterScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="seleccionar"
            title="Elige el tirante y cárgalo"
            lead={<>Un tirante de 1 m sujeta un toldo solar. Debe aguantar {LOAD} N a {TEMP} °C, pesar {MAX_MASS} g como máximo y costar hasta {MAX_COST} €.</>}
            hint="Elige material y sección en el dibujo. Ensayar calienta el tirante y cuelga la carga."
            action="Ensayar"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <RodScene state={state} onChange={(r) => setState({ ...r, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
