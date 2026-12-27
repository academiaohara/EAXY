"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 08 Tecnología sostenible · 4. Diseño accesible y diseño universal. */

export const RAMP_LENGTHS = [3, 6, 9] as const;
export const RAMP_RISE_M = 0.45;
export const rampSlopePct = (lenIdx: number) => Math.round((RAMP_RISE_M / RAMP_LENGTHS[lenIdx]) * 1000) / 10;

export function checkUniversalAccess(lenIdx: number, wideDoor: boolean, multiSignal: boolean) {
  const slope = rampSlopePct(lenIdx);
  if (slope > 8) {
    return { ok: false, message: `Con ${RAMP_LENGTHS[lenIdx]} m la pendiente es ${num(slope)} % (> 8 %): alarga la rampa para hacerla suave.` };
  }
  if (!wideDoor) {
    return { ok: false, message: "Un acceso universal necesita una puerta automática con ancho suficiente sin escalones obligatorios." };
  }
  if (!multiSignal) {
    return { ok: false, message: "Si la señal es solo sonora excluye a personas sordas: combina aviso visual, sonoro y táctil." };
  }
  return { ok: true, message: `Conseguido: rampa de ${RAMP_LENGTHS[lenIdx]} m (${num(slope)} % ≤ 8 %), puerta automática ancha y señal multisensorial.` };
}

type State = { lenIdx: number; wideDoor: boolean; multiSignal: boolean; checked: boolean };
const INITIAL: State = { lenIdx: 0, wideDoor: false, multiSignal: false, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    lenIdx: inIdx(s.lenIdx, RAMP_LENGTHS.length) ? (s.lenIdx as number) : INITIAL.lenIdx,
    wideDoor: s.wideDoor === true,
    multiSignal: s.multiSignal === true,
    checked: s.checked === true,
  };
};

function UniversalPrinciplesScene() {
  const id = useTecId();
  const list = [
    { name: "Equitativo y flexible", desc: "Sirve para diestros, zurdos y distintas capacidades" },
    { name: "Simple e intuitivo", desc: "Fácil de entender con pictogramas claros" },
    { name: "Perceptible", desc: "Combina texto, alto contraste, sonido y relieve" },
    { name: "Poco esfuerzo y espacio", desc: "Altura media cómoda y paso libre sin barreras" },
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Principios fundamentales del diseño universal">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Principios del diseño universal" />
      {list.map((p, k) => {
        const y = 50 + k * 58;
        return (
          <g key={p.name}>
            <rect x={26} y={y} width={428} height={46} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
            <Badge x={108} y={y + 23} text={p.name} tone={k % 2 === 0 ? "blue" : "ok"} w={146} />
            <text x={196} y={y + 27} fontSize={10.5} fill={TPAL.ink}>
              {p.desc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function RampExplorerScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [longRamp, setLongRamp] = useState(false);
  const len = longRamp ? 6 : 3;
  const pct = (0.45 / len) * 100;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación de pendiente de una rampa de 3 metros frente a 6 metros">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Pendiente de rampa · h = 0,45 m" />
      <Badge x={388} y={25} text={`${num(pct)} % ${longRamp ? "OK" : "Alta"}`} tone={longRamp ? "ok" : "warn"} w={122} />

      <rect x={26} y={50} width={428} height={184} rx={8} fill="#ffffff" stroke={longRamp ? TPAL.ok : TPAL.warn} strokeWidth={1.5} />
      {/* Triángulo de rampa */}
      <polygon
        points={longRamp ? "72,196 408,196 408,136" : "180,196 408,196 408,136"}
        fill={longRamp ? TPAL.okSoft : TPAL.warnSoft}
        stroke={longRamp ? TPAL.ok : TPAL.warn}
        strokeWidth={2}
      />
      <text x={422} y={170} fontSize={10} fontWeight={700} fill={TPAL.ink}>
        0,45 m
      </text>
      <text x={longRamp ? 240 : 294} y={214} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.blueprintDark}>
        {`Longitud = ${len} m`}
      </text>
      <text x={240} y={88} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={longRamp ? TPAL.ok : TPAL.warn}>
        {`Pendiente = (0,45 ÷ ${len}) · 100 = ${num(pct)} %`}
      </text>

      {beat >= 1 && (
        <ToggleChip
          x={116}
          y={254}
          w={248}
          h={28}
          label={longRamp ? "Acortar a 3 m (15 %)" : "Alargar a 6 m (7,5 % ✓)"}
          active={longRamp}
          color={TPAL.ok}
          ariaLabel="Alternar longitud de rampa entre 3 y 6 metros"
          onClick={() => setLongRamp((v) => !v)}
        />
      )}
    </svg>
  );
}

function EverydayUniversalScene() {
  const id = useTecId();
  const examples = [
    "• Bordillos rebajados: sillas de ruedas, carritos y maletas",
    "• Subtítulos en vídeos: personas sordas y entornos ruidosos",
    "• Semáforos sonoros y braille: accesibilidad visual",
    "• Puertas automáticas anchas: paso cómodo para todos",
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ejemplos cotidianos de diseño universal que benefician a todas las personas">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Beneficia a todas las personas" />

      <rect x={26} y={52} width={428} height={224} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.4} />
      {examples.map((ex, k) => (
        <text key={ex} x={44} y={96 + k * 42} fontSize={11.5} fontWeight={600} fill={TPAL.ink}>
          {ex}
        </text>
      ))}
    </svg>
  );
}

function UniversalChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const len = RAMP_LENGTHS[state.lenIdx];
  const slope = rampSlopePct(state.lenIdx);
  const ok1 = slope <= 8;
  const count = [ok1, state.wideDoor, state.multiSignal].filter(Boolean).length;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: diseñar un acceso universal con rampa suave, puerta ancha y señal multisensorial">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Acceso universal · h = 0,45 m" />
      <Badge x={402} y={25} text={`${count}/3 criterios`} tone={count === 3 ? "ok" : "warn"} w={106} />

      <rect x={24} y={48} width={432} height={164} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <text x={42} y={84} fontSize={11} fontWeight={700} fill={ok1 ? TPAL.ok : TPAL.warn}>
        {`1. Rampa de ${len} m → pendiente ${num(slope)} % ${ok1 ? "(≤ 8 %) ✓" : "(> 8 %) ✗"}`}
      </text>
      <text x={42} y={124} fontSize={11} fontWeight={700} fill={state.wideDoor ? TPAL.ok : TPAL.warn}>
        {`2. Entrada: ${state.wideDoor ? "Puerta automática ancha ✓" : "Solo escalera estrecha ✗"}`}
      </text>
      <text x={42} y={164} fontSize={11} fontWeight={700} fill={state.multiSignal ? TPAL.ok : TPAL.warn}>
        {`3. Información: ${state.multiSignal ? "Visual + sonido + relieve ✓" : "Solo aviso sonoro ✗"}`}
      </text>

      <SvgButton
        x={24}
        y={230}
        w={136}
        h={32}
        label={`rampa: ${len} m`}
        aria={`Cambiar longitud de rampa, actual ${len} metros`}
        onPress={() => onSet({ lenIdx: (state.lenIdx + 1) % RAMP_LENGTHS.length })}
        color={ok1 ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={172}
        y={230}
        w={136}
        h={32}
        label={state.wideDoor ? "entrada: auto" : "entrada: escalera"}
        aria="Cambiar tipo de entrada"
        onPress={() => onSet({ wideDoor: !state.wideDoor })}
        color={state.wideDoor ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={320}
        y={230}
        w={136}
        h={32}
        label={state.multiSignal ? "señal: múltiple" : "señal: solo audio"}
        aria="Cambiar modalidad de señalización"
        onPress={() => onSet({ multiSignal: !state.multiSignal })}
        color={state.multiSignal ? TPAL.ok : TPAL.warn}
      />

      <Badge x={240} y={290} text="Objetivo: pendiente ≤ 8 % (6 m o 9 m), paso libre y señal múltiple" tone="blue" w={366} />
    </svg>
  );
}

export default function L56DisenoUniversal() {
  const [state, setState] = useNotebookState("tec2-56", INITIAL, validate);
  const result = state.checked ? checkUniversalAccess(state.lenIdx, state.wideDoor, state.multiSignal) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Diseñar para todas las personas",
      beats: 1,
      tutor: {
        say: ["El diseño universal evita barreras desde el primer boceto para que cualquier persona pueda usar el producto sin adaptaciones."],
        doubts: [{ id: "todos", label: "¿Solo ayuda a personas con discapacidad?", message: "No: también facilita la vida a mayores, familias con carritos o personas con lesiones temporales." }],
      },
    },
    {
      title: "Pendiente de una rampa accesible",
      beats: 2,
      tutor: {
        say: ["La pendiente en % es (desnivel ÷ longitud) · 100. Para 0,45 m en 6 m sale 7,5 %."],
        doubts: [{ id: "lim", label: "¿Por qué no puede ser muy empinada?", message: "Porque dificulta subir en silla de ruedas y aumenta el riesgo de resbalar." }],
      },
    },
    {
      title: "Ejemplos cotidianos",
      beats: 1,
      tutor: {
        say: ["Bordillos rebajados, subtítulos y puertas automáticas demuestran que la accesibilidad mejora el entorno para todos."],
        doubts: [{ id: "sub", label: "¿Cuándo usas subtítulos sin tener pérdida auditiva?", message: "En lugares ruidosos, en transporte público o al aprender otro idioma." }],
      },
    },
    {
      title: "Diseña una entrada accesible",
      done: solved,
      tutor: {
        say: ["Ajusta la longitud de la rampa para no pasar del 8 %, elige puerta automática y señalización multisensorial."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Rampa de 6 m (7,5 %) o 9 m (5 %), puerta automática ancha y señal visual + sonido + relieve." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-56" title="Diseño accesible y universal" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; sin barreras">Diseñar para todas las personas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Pensar en la accesibilidad desde el inicio evita parches costosos y excluyentes después.</p>
                  <Note tone="blue">Un buen diseño universal beneficia a toda la sociedad.</Note>
                </div>
                <div>
                  <UniversalPrinciplesScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cálculo de pendiente">Pendiente de una rampa accesible</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Para salvar un desnivel de 0,45 m, cuanto más larga sea la rampa, más suave resulta la subida.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Compara 3 m frente a 6 m y comprueba la pendiente en porcentaje.</p>
                  </Reveal>
                </div>
                <div>
                  <RampExplorerScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; en la calle y en pantalla">Ejemplos cotidianos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Muchas soluciones nacidas para accesibilidad acaban convirtiéndose en comodidad cotidiana para cualquiera.</p>
                </div>
                <div>
                  <EverydayUniversalScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Diseña una entrada accesible</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Configura el acceso a un edificio público con desnivel de 0,45 m cumpliendo los tres criterios de diseño universal.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <UniversalChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
