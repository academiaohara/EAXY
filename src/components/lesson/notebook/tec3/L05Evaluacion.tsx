"use client";

import { useReducedMotion } from "@/lib/lesson/stage/use-reduced-motion";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, ForceArrow, TPAL, TecDefs, q, useTecId } from "../tec1/dibujo-tec";
import { Card, Link } from "../tec1/piezas";
import { Caption, Press, SpecRow, n } from "./piezas";

/** Tecnología 3.º ESO · 01 Desarrollo de proyectos · 5. Difusión y evaluación del proyecto. */

export const BULBS = [
  { name: "halógena de 35 W", short: "halógena", watts: 35, lux: 600, temp: 70 },
  { name: "LED de 7 W", short: "LED 7 W", watts: 7, lux: 450, temp: 48 },
  { name: "LED de 4 W", short: "LED 4 W", watts: 4, lux: 250, temp: 38 },
] as const;
export const SHADES = [
  { name: "cerrada", lux: 1, temp: 0 },
  { name: "con rejilla", lux: 0.9, temp: -8 },
  { name: "reflectora", lux: 1.3, temp: 0 },
] as const;
export const BASES = [
  { name: "ligera", mass: 200, stable: false, w: 70 },
  { name: "de fundición", mass: 450, stable: true, w: 90 },
  { name: "ancha con lastre", mass: 300, stable: true, w: 110 },
] as const;
const BODY = 400;

export type Lamp = { bulb: number; shade: number; base: number };

export function lampTest(l: Lamp) {
  const b = BULBS[l.bulb];
  const s = SHADES[l.shade];
  const base = BASES[l.base];
  return { temp: b.temp + s.temp, lux: Math.round(b.lux * s.lux), watts: b.watts, mass: BODY + base.mass, stable: base.stable };
}

/** Las cinco especificaciones del pliego, todas obligatorias. */
export const SPECS = [
  { label: "carcasa ≤ 45 °C", pass: (t: ReturnType<typeof lampTest>) => t.temp <= 45, value: (t: ReturnType<typeof lampTest>) => `${t.temp} °C` },
  { label: "luz ≥ 300 lx", pass: (t: ReturnType<typeof lampTest>) => t.lux >= 300, value: (t: ReturnType<typeof lampTest>) => `${t.lux} lx` },
  { label: "consumo ≤ 10 W", pass: (t: ReturnType<typeof lampTest>) => t.watts <= 10, value: (t: ReturnType<typeof lampTest>) => `${t.watts} W` },
  { label: "masa ≤ 800 g", pass: (t: ReturnType<typeof lampTest>) => t.mass <= 800, value: (t: ReturnType<typeof lampTest>) => `${t.mass} g` },
  { label: "no vuelca", pass: (t: ReturnType<typeof lampTest>) => t.stable, value: (t: ReturnType<typeof lampTest>) => (t.stable ? "estable" : "vuelca") },
] as const;

export const passed = (l: Lamp) => {
  const t = lampTest(l);
  return SPECS.filter((s) => s.pass(t)).length;
};

export function checkLamp(l: Lamp) {
  const t = lampTest(l);
  const k = passed(l);
  const pct = n((k / SPECS.length) * 100, 1);
  const fails = SPECS.filter((s) => !s.pass(t));
  if (fails.length === 0)
    return { ok: true, message: `La versión 2 cumple las 5 especificaciones (100 %): ${t.temp} °C, ${t.lux} lx, ${t.watts} W y ${t.mass} g, y no vuelca. Ya tienes datos para el apartado de resultados.` };
  const why: Record<string, string> = {
    "carcasa ≤ 45 °C": `la carcasa llega a ${t.temp} °C`,
    "luz ≥ 300 lx": `solo da ${t.lux} lx sobre la mesa`,
    "consumo ≤ 10 W": `consume ${t.watts} W`,
    "masa ≤ 800 g": `pesa ${t.mass} g`,
    "no vuelca": "vuelca con el brazo estirado",
  };
  return { ok: false, message: `Cumple ${k} de 5 (${pct} %): ${fails.map((f) => why[f.label]).join("; ")}. Anótalo en mejoras y cambia una pieza.` };
}

type State = Lamp & { checked: boolean };
const INITIAL: State = { bulb: 0, shade: 0, base: 0, checked: false };
const idx = (v: unknown, k: number) => (typeof v === "number" && Number.isInteger(v) && v >= 0 && v < 3 ? v : k);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { bulb: idx(s.bulb, 0), shade: idx(s.shade, 0), base: idx(s.base, 0), checked: s.checked === true };
};

function PosterScene({ beat }: { beat: number }) {
  const id = useTecId();
  const parts = [
    { t: "Problema", s: "leer sin cansar la vista" },
    { t: "Solución", s: "lámpara LED articulada" },
    { t: "Resultados", s: beat >= 2 ? "405 lx; 40 °C; 7 W" : "funciona muy bien" },
    { t: "Mejoras", s: "brazo más largo" },
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Póster con problema, solución, resultados y mejoras">
      <TecDefs id={id} />
      {parts.map((p, k) => {
        const on = beat >= 1 || k === 0;
        const x = 40 + (k % 2) * 210;
        const y = 54 + Math.floor(k / 2) * 110;
        const bad = k === 2 && beat === 1;
        return on ? (
          <g key={p.t}>
            <rect x={x} y={y} width={190} height={92} rx={8} fill="#ffffff" stroke={bad ? TPAL.warn : k === 2 && beat >= 2 ? TPAL.ok : TPAL.blueprint} strokeWidth={1.4} />
            <text x={x + 14} y={y + 26} fontSize={13} fontWeight={700} fill={TPAL.blueprintDark}>
              {`${k + 1}. ${p.t}`}
            </text>
            <text x={x + 14} y={y + 56} fontSize={11.5} fill={bad ? TPAL.warn : TPAL.ink}>
              {p.s}
            </text>
          </g>
        ) : null;
      })}
      {beat === 1 && <Badge x={240} y={286} text="«funciona muy bien» es una opinión" tone="warn" />}
      {beat >= 2 && <Badge x={240} y={286} text="los datos se pueden comprobar" tone="ok" />}
    </svg>
  );
}

function FormatsScene({ beat }: { beat: number }) {
  const id = useTecId();
  const f = [
    { t: "Exposición oral", a: "la clase", u: "preguntas en directo" },
    { t: "Póster", a: "una feria", u: "todo en una página" },
    { t: "Web o repositorio", a: "cualquiera", u: "planos y archivos 3D" },
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres formatos para difundir un proyecto y su audiencia">
      <TecDefs id={id} />
      {f.map((x, k) => (
        <g key={x.t}>
          <rect x={24 + k * 148} y={56} width={136} height={170} rx={8} fill="#ffffff" stroke={TPAL.blueprint} />
          <text x={92 + k * 148} y={84} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.blueprintDark}>
            {x.t}
          </text>
          <text x={92 + k * 148} y={128} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
            AUDIENCIA
          </text>
          <text x={92 + k * 148} y={146} textAnchor="middle" fontSize={11.5} fill={TPAL.ink}>
            {x.a}
          </text>
          {beat >= 1 && (
            <g>
              <text x={92 + k * 148} y={182} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
                SIRVE PARA
              </text>
              <text x={92 + k * 148} y={200} textAnchor="middle" fontSize={11} fill={TPAL.ink}>
                {x.u}
              </text>
            </g>
          )}
        </g>
      ))}
      {beat >= 1 && <Badge x={240} y={262} text="el mismo proyecto; distinto mensaje" tone="accent" />}
    </svg>
  );
}

function CycleScene({ beat }: { beat: number }) {
  const id = useTecId();
  const reqs = ["altura", "masa", "carga", "coste", "plazo", "estable", "aristas", "color"];
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Evaluación de ocho requisitos y ciclo de mejora">
      <TecDefs id={id} />
      <Caption x={20} y={26} text="Evaluación de la versión 1" />
      {reqs.map((r, k) => {
        const ok = r !== "estable";
        return <SpecRow key={r} x={30 + (k % 2) * 150} y={46 + Math.floor(k / 2) * 28} w={140} label={r} status={ok ? "ok" : "fail"} />;
      })}
      <Badge x={180} y={176} text="7 de 8 = 87,5 %" tone="blue" />
      {beat >= 1 && (
        <g>
          <Card x={85} y={240} w={90} h={40} label="evaluar" color={TPAL.blueprint} />
          <Card x={225} y={240} w={110} h={40} label="anotar mejora" color={TPAL.accent} />
          <Card x={380} y={240} w={120} h={40} label="versión 2" color={TPAL.ok} />
          <Link x1={130} y1={240} x2={170} y2={240} />
          <Link x1={280} y1={240} x2={320} y2={240} />
          <path d="M380,218 C380,190 100,190 86,218" fill="none" stroke={TPAL.muted} strokeDasharray="5 4" />
          <ForceArrow x1={92} y1={206} x2={86} y2={218} color={TPAL.muted} width={1.4} />
          <Badge x={380} y={176} text="no se cambia el requisito" tone="warn" />
        </g>
      )}
    </svg>
  );
}

function LicenseScene({ beat }: { beat: number }) {
  const id = useTecId();
  const tags = [
    { t: "BY", s: "citar al autor", at: 0, c: TPAL.ok },
    { t: "SA", s: "compartir igual", at: 1, c: TPAL.blueprint },
    { t: "NC", s: "sin uso comercial", at: 1, c: TPAL.warn },
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Condiciones de una licencia Creative Commons">
      <TecDefs id={id} />
      {tags.map((t, k) =>
        beat >= t.at ? (
          <g key={t.t}>
            <circle cx={96 + k * 144} cy={124} r={40} fill="#ffffff" stroke={t.c} strokeWidth={3} />
            <text x={96 + k * 144} y={133} textAnchor="middle" fontSize={24} fontWeight={800} fill={t.c}>
              {t.t}
            </text>
            <text x={96 + k * 144} y={190} textAnchor="middle" fontSize={11.5} fill={TPAL.ink}>
              {t.s}
            </text>
          </g>
        ) : null,
      )}
      {beat >= 1 && <Badge x={240} y={250} text="CC BY-SA: otros pueden mejorarlo y compartir la mejora" tone="accent" />}
    </svg>
  );
}

function LampScene({ state, onChange }: { state: State; onChange: (l: Lamp) => void }) {
  const id = useTecId();
  const reduced = useReducedMotion();
  const t = lampTest(state);
  const tested = state.checked;
  const bulb = BULBS[state.bulb];
  const shade = SHADES[state.shade];
  const base = BASES[state.base];
  const tips = tested && !t.stable;
  const k = passed(state);
  const table = 256;
  const bx = 70;
  const pivotX = bx + base.w / 2;
  const glow = Math.min(1, t.lux / 600);
  const next = (patch: Partial<Lamp>) => onChange({ bulb: state.bulb, shade: state.shade, base: state.base, ...patch });
  const firstFail = SPECS.find((s) => !s.pass(t));
  const pill = (x: number, y: number, w: number, text: string) => (
    <g>
      <rect x={x} y={y} width={w} height={18} rx={9} fill="#ffffff" stroke={TPAL.accent} />
      <text x={x + w / 2} y={y + 13} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TPAL.accent}>
        {text}
      </text>
    </g>
  );

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={`Lámpara con bombilla ${bulb.name}, pantalla ${shade.name} y base ${base.name}`}>
      <TecDefs id={id} />
      <rect x={14} y={table} width={244} height={6} fill={TPAL.woodMid} stroke={TPAL.woodStroke} />
      {/* luz sobre la mesa */}
      {tested && !tips && <polygon points={`138,122 190,122 218,${table} 110,${table}`} fill="#fde68a" fillOpacity={q(0.18 + 0.4 * glow)} />}
      {/* luxómetro */}
      <rect x={140} y={table - 14} width={48} height={14} rx={3} fill="#0f172a" />
      <text x={164} y={table - 3} textAnchor="middle" fontSize={10} fontWeight={700} fill="#86efac">
        {tested ? `${t.lux} lx` : "— lx"}
      </text>
      {/* vatímetro */}
      <path d={`M${q(bx + base.w / 2 - 6)},${table} C${q(bx + base.w / 2)},${table + 14} 222,${table + 4} 222,${table + 12}`} fill="none" stroke={TPAL.ink} strokeWidth={1.2} />
      <rect x={196} y={table + 12} width={52} height={22} rx={4} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} />
      <text x={222} y={table + 27} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ink}>
        {tested ? `${t.watts} W` : "— W"}
      </text>

      <g style={{ transform: `rotate(${tips ? 10 : 0}deg)`, transformOrigin: `${pivotX}px ${table}px`, transformBox: "view-box", transition: reduced ? "none" : "transform 0.6s ease-in" }}>
        {/* brazo */}
        <line x1={bx} y1={table - 12} x2={92} y2={146} stroke={TPAL.steelStroke} strokeWidth={5} strokeLinecap="round" />
        <line x1={92} y1={146} x2={164} y2={88} stroke={TPAL.steelStroke} strokeWidth={5} strokeLinecap="round" />
        <circle cx={92} cy={146} r={5} fill={TPAL.steelMid} stroke={TPAL.steelStroke} />
        {/* piezas: también se cambian pulsándolas sobre el dibujo */}
        <g aria-hidden="true" style={{ cursor: "pointer" }} onClick={() => next({ base: (state.base + 1) % 3 })}>
          <rect x={q(bx - base.w / 2)} y={table - 14} width={base.w} height={14} rx={4} fill={state.base === 1 ? `url(#${id}-steel-dark)` : state.base === 2 ? TPAL.stoneMid : TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={1.2} />
        </g>
        <g aria-hidden="true" style={{ cursor: "pointer" }} onClick={() => next({ shade: (state.shade + 1) % 3 })}>
          <path d="M152,86 L176,86 L192,122 L136,122 Z" fill={state.shade === 2 ? `url(#${id}-steel)` : TPAL.blueprint} fillOpacity={state.shade === 2 ? 1 : 0.85} stroke={TPAL.ink} strokeWidth={1.2} />
          {state.shade === 1 && [150, 164, 178].map((x) => <line key={x} x1={x} y1={94} x2={x} y2={114} stroke="#ffffff" strokeWidth={2.4} />)}
        </g>
        <g aria-hidden="true" style={{ cursor: "pointer" }} onClick={() => next({ bulb: (state.bulb + 1) % 3 })}>
          <circle cx={164} cy={124} r={7} fill={tested ? "#fde047" : "#fef9c3"} stroke={TPAL.ink} strokeWidth={1} />
        </g>
        {/* termómetro */}
        <line x1={172} y1={86} x2={178} y2={70} stroke={TPAL.warn} strokeWidth={2} />
        <text x={182} y={70} fontSize={10.5} fontWeight={700} fill={tested && t.temp > 45 ? TPAL.warn : TPAL.ink}>
          {tested ? `${t.temp} °C` : "— °C"}
        </text>
      </g>

      <Press label={`base: ${base.name}; cambiar`} onPress={() => next({ base: (state.base + 1) % 3 })}>
        {pill(18, table + 12, 108, `base ${base.name}`)}
      </Press>
      <Press label={`pantalla: ${shade.name}; cambiar`} onPress={() => next({ shade: (state.shade + 1) % 3 })}>
        {pill(20, 66, 96, `pantalla ${shade.name}`)}
      </Press>
      <Press label={`bombilla: ${bulb.name}; cambiar`} onPress={() => next({ bulb: (state.bulb + 1) % 3 })}>
        {pill(20, 92, 96, `bombilla ${bulb.short}`)}
      </Press>

      <Caption x={272} y={40} text="Pliego; todos obligatorios" />
      {SPECS.map((s, j) => (
        <SpecRow key={s.label} x={272} y={46 + j * 26} w={186} label={s.label} value={tested ? s.value(t) : "—"} status={tested ? (s.pass(t) ? "ok" : "fail") : "pending"} />
      ))}
      <rect x={272} y={186} width={186} height={12} rx={3} fill="#ffffff" stroke={TPAL.panelBorder} />
      {tested && <rect x={272} y={186} width={q((k / 5) * 186)} height={12} rx={3} fill={k === 5 ? TPAL.ok : TPAL.blueprint} />}
      <text x={272} y={214} fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        {tested ? `cumple ${k} de 5 (${n((k / 5) * 100)} %)` : "sin ensayar"}
      </text>
      <Caption x={272} y={238} text="Para el póster" />
      <text x={272} y={256} fontSize={10.5} fill={TPAL.ink}>
        {`Resultados: ${tested ? `${t.lux} lx; ${t.temp} °C; ${t.watts} W` : "pendiente"}`}
      </text>
      <text x={272} y={274} fontSize={10.5} fill={TPAL.ink}>
        {`Mejoras: ${tested ? (firstFail ? firstFail.label : "ninguna pendiente") : "pendiente"}`}
      </text>
    </svg>
  );
}

export default function L05Evaluacion() {
  const [state, setState] = useNotebookState("tec3-05", INITIAL, validate);
  const result = state.checked ? checkLamp(state) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Contar el proyecto con datos",
      beats: 3,
      tutor: {
        say: ["Una buena presentación sigue el orden problema, solución, resultados y mejoras."],
        doubts: [{ id: "datos", label: "¿Qué es un dato?", message: "Una medida con unidad que otra persona puede repetir: 405 lx, 40 °C, 7 W." }],
      },
    },
    {
      title: "Formato según la audiencia",
      beats: 2,
      tutor: { say: ["El formato depende de quién lo va a ver y de qué tiene que poder hacer con él."] },
    },
    {
      title: "Evaluar y volver a empezar",
      beats: 2,
      tutor: {
        say: ["Si un requisito no se cumple, se anota como mejora y se prepara una nueva versión."],
        doubts: [{ id: "trampa", label: "¿Y si cambio el requisito?", message: "Sería hacer trampa: el requisito sale de la necesidad, no del prototipo." }],
      },
    },
    {
      title: "Compartir con licencia",
      beats: 2,
      tutor: { say: ["Una licencia abierta dice qué pueden hacer otras personas con tu diseño."] },
    },
    {
      title: "Ensaya y mejora la lámpara",
      done: solved,
      tutor: {
        say: ["Pulsa la bombilla, la pantalla o la base para cambiarlas. Ensayar mide las cinco especificaciones."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cambia una pieza cada vez y ensaya. Un LED calienta menos; la rejilla enfría pero quita algo de luz, y la reflectora da más luz." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec3-05" title="Difusión y evaluación del proyecto" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; difundir">Contar el proyecto con datos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Difundir</strong> es dar a conocer el proyecto. Se empieza por el problema que resuelve.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Después vienen la solución, los resultados y las mejoras pendientes.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Los resultados se cuentan con datos medidos, no con opiniones.</p>
                  </Reveal>
                </div>
                <div>
                  <PosterScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; difundir">Formato según la audiencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El mensaje se adapta a quien lo recibe: compañeros, familias, empresas o cualquiera en internet.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La exposición permite preguntas, el póster resume en una página y el repositorio comparte los archivos para que otros reutilicen el proyecto.</p>
                  </Reveal>
                </div>
                <div>
                  <FormatsScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; evaluar">Evaluar y volver a empezar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se compara cada medida final con su especificación. La versión 1 cumple 7 de 8 requisitos: un 87,5 %.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El requisito que falla se anota como mejora y da lugar a la versión 2. El proceso tecnológico es un ciclo.</p>
                    <Note tone="blue">Si falla un requisito obligatorio, el prototipo no vale todavía, aunque cumpla todos los demás.</Note>
                  </Reveal>
                </div>
                <div>
                  <CycleScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar; compartir">Compartir con licencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las licencias <strong>Creative Commons</strong> y de hardware abierto piden siempre reconocer al autor (BY).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pueden añadir condiciones: compartir las mejoras con la misma licencia (SA) o prohibir el uso comercial (NC).</p>
                  </Reveal>
                </div>
                <div>
                  <LicenseScene beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; ensayar y mejorar">Ensaya y mejora la lámpara</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La lámpara de estudio debe cumplir las cinco especificaciones del pliego antes de presentarla.</p>
                <p className="nb-caption">Pulsa la bombilla, la pantalla o la base para cambiarlas. Ensayar mide temperatura, luz, consumo, masa y estabilidad.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton label="Ensayar" onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <LampScene state={state} onChange={(l) => setState({ ...l, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
