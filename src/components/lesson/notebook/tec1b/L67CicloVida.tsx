"use client";

import { Formula, Note } from "../primitives";
import { TPAL, q } from "../tec1/dibujo-tec";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { leer } from "./automatica";
import { Via } from "./informatica";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja } from "./proyecto";
import { Barras, Mandos } from "./sostenible";

/** Tecnología e Ingeniería I · 07 Tecnología sostenible · 8. Análisis del ciclo de vida. */

export const UNITS = ["un aparato", "1000 secados"] as const;
export const SCOPE = ["fábrica", "+ uso", "toda la vida"] as const;
export const CLAIMS = ["papel", "aire", "no se sabe"] as const;
export const DOUBT = 0.15;
/** kg de CO₂ por 1000 secados: fábrica, uso y transporte con residuos. */
export const PAPER = [4.5, 0, 1.5] as const;
export const AIR = [0.3, 5.3, 0.1] as const;
export type Study = { unit: number; scope: number; claim: number };

/** Emisiones de cada opción. Por aparato: dos toallas de papel frente a un secador que dura 200 000 secados. */
export function study(s: Study) {
  const sum = (a: readonly number[]) => a.slice(0, s.scope + 1).reduce((t, v) => t + v, 0);
  const paper = sum(PAPER) * (s.unit ? 1 : 0.001);
  const air = sum(AIR) * (s.unit ? 1 : 200);
  const overlap = Math.max(paper, air) * (1 - DOUBT) <= Math.min(paper, air) * (1 + DOUBT);
  return { paper, air, overlap };
}

export function checkStudy(s: Study) {
  const r = study(s);
  if (s.unit === 0) return { ok: false, message: "Comparas dos toallas, que secan unas manos, con un secador que seca 200 000 pares. No hacen el mismo servicio." };
  if (s.scope === 0) return { ok: false, message: "Solo cuentas la fábrica. El secador apenas emite ahí: lo suyo es la electricidad de cada uso." };
  if (s.scope === 1) return { ok: false, message: "Falta el final: el papel llega en camión cada semana y acaba en la basura. Eso también emite." };
  if (s.claim !== 2) return { ok: false, message: `Son ${n(r.paper)} kg y ${n(r.air)} kg, con un margen del 15 %. Los intervalos se pisan: no puedes asegurar quién gana.` };
  return { ok: true, message: `Salen ${n(r.paper)} kg y ${n(r.air)} kg por cada 1000 secados. La diferencia es menor que el margen de los datos, y un buen estudio lo dice.` };
}

type State = Study & { checked: boolean };
const INITIAL: State = { unit: 0, scope: 0, claim: 0, checked: false };

function StagesScene({ beat }: { beat: number }) {
  const s = [
    ["objetivo", "¿qué comparo?"],
    ["inventario", "¿qué entra y qué sale?"],
    ["impacto", "¿cuánto CO₂ y agua?"],
    ["interpretación", "¿qué puedo afirmar?"],
  ];
  return (
    <Lienzo label={beat === 0 ? "Las cuatro fases de un análisis de ciclo de vida" : "Cada fase responde a una pregunta"}>
      {() =>
        s.map(([t, d], k) => (
          <g key={t}>
            <Caja x={30} y={26 + k * 70} w={166} h={48} text={t} size={21} tone={k === 3 ? "ok" : "blue"} />
            {k < 3 && <Via points={[[113, 77 + k * 70], [113, 92 + k * 70]]} />}
            {beat >= 1 && (
              <T x={218} y={57 + k * 70} size={20} anchor="start">
                {d}
              </T>
            )}
          </g>
        ))
      }
    </Lienzo>
  );
}

function UnitScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Comparar una bombilla con otra no es justo" : "Se compara el mismo servicio: 25 000 horas de luz"}>
      {() => (
        <>
          <T x={240} y={58} size={21} bold color={beat ? TPAL.ok : TPAL.warn}>
            {beat ? "25 000 horas de luz" : "una bombilla"}
          </T>
          {beat === 0 ? (
            <Barras x={166} y={92} w={200} max={25000} h={30} gap={62} size={19} rows={[["incandescente", 1000, "1000 h", TPAL.warn], ["led", 25000, "25 000 h", TPAL.ok]]} />
          ) : (
            <g pointerEvents="none">
              <T x={150} y={118} size={19} anchor="end">
                incandescente
              </T>
              {Array.from({ length: 25 }, (_, k) => (
                <circle key={k} cx={178 + (k % 13) * 18} cy={102 + Math.floor(k / 13) * 22} r={7} fill="#fef3c7" stroke={TPAL.warn} strokeWidth={2} />
              ))}
              <T x={150} y={188} size={19} anchor="end">
                led
              </T>
              <circle cx={178} cy={182} r={7} fill="#fef3c7" stroke={TPAL.ok} strokeWidth={2} />
              <T x={240} y={250} size={21} bold>
                25 bombillas frente a 1
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

/** Intervalo de valores con su punto central. */
function Intervalo({ y, lo, hi, x, color }: { y: number; lo: number; hi: number; x: (v: number) => number; color: string }) {
  return (
    <g pointerEvents="none">
      <path d={`M${q(x(lo))},${y} H${q(x(hi))} M${q(x(lo))},${y - 8} v16 M${q(x(hi))},${y - 8} v16`} stroke={color} strokeWidth={3} />
      <circle cx={q(x((lo + hi) / 2))} cy={y} r={6} fill={color} />
    </g>
  );
}

function DoubtScene({ beat }: { beat: number }) {
  const x = (v: number) => 110 + (v - 60) * 2.8;
  const b = beat === 0 ? 150 : 104;
  return (
    <Lienzo label={beat === 0 ? "Dos intervalos separados: gana A" : "Dos intervalos que se pisan: no se sabe"}>
      {() => (
        <>
          {[
            ["A", 100, 110, TPAL.blueprint],
            ["B", b, 176, TPAL.accent],
          ].map(([t, v, y, c]) => (
            <g key={t}>
              <T x={70} y={Number(y) + 8} size={24} bold color={String(c)}>
                {String(t)}
              </T>
              <Intervalo y={Number(y)} lo={Number(v) * 0.85} hi={Number(v) * 1.15} x={x} color={String(c)} />
              <T x={x(Number(v))} y={Number(y) - 16} size={18} bold color={String(c)}>
                {`${v} kg`}
              </T>
            </g>
          ))}
          <T x={240} y={56} size={18} color={TPAL.muted}>
            margen de los datos: 15 %
          </T>
          <T x={240} y={252} size={23} bold color={beat === 0 ? TPAL.ok : TPAL.warn}>
            {beat === 0 ? "A emite menos" : "no se puede afirmar"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function HandsScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { unit, scope, claim, checked } = state;
  const r = study(state);
  const ok = checkStudy(state).ok;
  const max = unit ? 7.5 : Math.max(r.air * 1.25, 1);
  const x = (v: number) => 66 + (v / max) * 170;
  const amount = (v: number) => (v < 0.1 ? `${n(v * 1000)} g` : `${n(v)} kg`);
  return (
    <Lienzo label={`Estudio por ${UNITS[unit]}, contando ${["la fábrica", "la fábrica y el uso", "toda la vida"][scope]}; conclusión: ${CLAIMS[claim]}`}>
      {() => (
        <>
          <Caption x={14} y={20} text="¿Papel o aire caliente?" />
          <g pointerEvents="none">
            <rect x={26} y={36} width={70} height={56} rx={6} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2.4} />
            <path d="M42,92 v28 l8,-5 l8,5 l8,-5 l12,5 v-28 Z" fill={TPAL.panel} stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round" />
            <rect x={152} y={36} width={70} height={50} rx={14} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.4} />
            {[172, 187, 202].map((v) => <path key={v} d={`M${v},92 q-5,7 0,14 q5,7 0,14`} fill="none" stroke={TPAL.warn} strokeWidth={2.6} strokeLinecap="round" />)}
          </g>
          <T x={61} y={70} size={17} bold color={TPAL.blueprint}>
            papel
          </T>
          <T x={187} y={67} size={17} bold color={TPAL.accent}>
            aire
          </T>
          <T x={14} y={152} size={14.5} bold anchor="start">
            {`CO₂ por ${unit ? "1000 secados" : "aparato o dos toallas"}`}
          </T>
          <path d="M66,162 V272 H240" fill="none" stroke={TPAL.ink} strokeWidth={2} pointerEvents="none" />
          {([["papel", r.paper, 190, TPAL.blueprint], ["aire", r.air, 242, TPAL.accent]] as const).map(([t, v, y, c]) => (
            <g key={t}>
              <T x={54} y={y + 5} size={15.5} anchor="end">
                {t}
              </T>
              {checked ? (
                <>
                  <Intervalo y={y} lo={v * (1 - DOUBT)} hi={v * (1 + DOUBT)} x={x} color={c} />
                  <T x={Math.max(92, Math.min(x(v), 214))} y={y - 13} size={15.5} bold color={c}>
                    {amount(v)}
                  </T>
                </>
              ) : (
                <T x={84} y={y + 5} size={17} bold color={c}>
                  ?
                </T>
              )}
            </g>
          ))}
          <Mandos
            filas={[
              ["Se compara", "unidad", UNITS, unit, (k) => change({ unit: k })],
              ["Se cuenta", "alcance", SCOPE, scope, (k) => change({ scope: k })],
              ["Emite menos", "conclusión", CLAIMS, claim, (k) => change({ claim: k })],
            ]}
            title="Revisión del estudio"
            rows={[
              ["mismo servicio", checked ? (unit ? "sí" : "no") : "sin probar", mark(checked, unit === 1)],
              ["vida completa", checked ? (scope === 2 ? "sí" : "falta") : "sin probar", mark(checked, scope === 2)],
              ["conclusión fiable", checked ? (ok ? "sí" : "no") : "sin probar", mark(checked, ok)],
            ]}
            badge={checked ? (ok ? "se publica" : "se devuelve") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "ACV",
    title: "Contarlo todo, con método",
    say: "La primera fase parece un trámite y es la que más cambia el resultado.",
    steps: [
      <p key="a">El <strong>análisis del ciclo de vida</strong> mide el impacto de un producto desde la mina hasta la basura. Tiene cuatro fases.</p>,
      <p key="b">El orden importa: primero se decide qué se compara y hasta dónde se mira. Las conclusiones llegan al final.</p>,
    ],
    scene: (beat) => <StagesScene beat={beat} />,
  },
  {
    eyebrow: "unidad funcional",
    title: "Comparar el mismo servicio",
    say: "Nadie quiere una bombilla. Lo que queremos es luz.",
    steps: [
      <p key="a">Una bombilla led dura 25 veces más que una incandescente. Comparar una con una es hacer trampa.</p>,
      <div key="b">
        <p>La <strong>unidad funcional</strong> es el servicio que se compara.</p>
        <Formula tex={String.raw`\frac{25\,000\ \text{h}}{1000\ \text{h}} = 25`} />
      </div>,
    ],
    scene: (beat) => <UnitScene beat={beat} />,
  },
  {
    eyebrow: "incertidumbre",
    title: "Saber cuándo callarse",
    say: "Decir «no se sabe» también es un resultado.",
    doubt: ["¿Puede ganar otro si miro el agua?", "Sí. Una opción puede emitir menos CO₂ y gastar más agua. Hay que decir qué se ha medido."],
    steps: [
      <p key="a">Los datos llevan un margen. Si los intervalos quedan separados, la conclusión es firme.</p>,
      <div key="b">
        <p>Si se pisan, la diferencia puede venir de los datos y no del producto.</p>
        <Note tone="red">Entonces no se puede declarar un ganador.</Note>
      </div>,
    ],
    scene: (beat) => <DoubtScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "un estudio",
  title: "Papel contra aire",
  say: "Con el estudio como está ahora, el papel gana por goleada. Sospecha.",
  pista: "Arregla primero qué se compara y qué se cuenta. Después mira si los dos intervalos se pisan.",
  lead: <>Corrige este estudio sobre cómo secarse las manos hasta que su conclusión sea de fiar.</>,
  hint: "Elige qué se compara, qué fases se cuentan y qué afirma. Cada dato tiene un margen del 15 %.",
  action: "Revisar el estudio",
  scene: (state, change) => <HandsScene state={state} change={change} />,
};

export default function L67CicloVida() {
  return <Leccion id="tec1b-67" title="Análisis del ciclo de vida" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { unit: 2, scope: 3, claim: 3 })} check={checkStudy} hojas={HOJAS} reto={RETO} />;
}
