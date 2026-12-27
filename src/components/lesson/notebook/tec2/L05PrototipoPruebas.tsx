"use client";

import { useState, type KeyboardEvent } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, DimLine, ForceArrow, IsoBlock, TPAL, TecDefs, ToggleChip, q, useLiveClock, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 01 Proyecto tecnológico · 5. Prototipo, pruebas y mejoras. */

export const BRACES = ["sin refuerzo", "nervio central", "celosía triangular"] as const;
export const protoMass = (thickness: number, brace: number) => thickness * 16 + [0, 22, 36][brace];
export const protoMaxLoad = (thickness: number, brace: number) => thickness * 70 + [0, 140, 360][brace];
export const protoDeflection = (thickness: number, brace: number) => Math.round((2400 / protoMaxLoad(thickness, brace)) * 10) / 10;

export function checkPrototype(thickness: number, brace: number) {
  const load = protoMaxLoad(thickness, brace);
  const mass = protoMass(thickness, brace);
  const def = protoDeflection(thickness, brace);
  if (load < 600) {
    return { ok: false, message: `Aguanta solo ${load} g antes de fallar y el requisito exige soportar al menos 600 g.` };
  }
  if (def > 4) {
    return { ok: false, message: `La flecha bajo 600 g es ${num(def)} mm y debe ser ≤ 4 mm.` };
  }
  if (mass > 120) {
    return { ok: false, message: `Pesa ${mass} g y supera el límite de 120 g: reduce el espesor y usa celosía triangular.` };
  }
  return { ok: true, message: `Conseguido: espesor ${thickness} mm con ${BRACES[brace]}; aguanta ${load} g, flecta ${num(def)} mm y pesa ${mass} g.` };
}

type State = { thickness: number; brace: number; checked: boolean };
const INITIAL: State = { thickness: 2, brace: 0, checked: false };
const inStep = (v: unknown, lo: number, hi: number, step: number) => typeof v === "number" && Number.isInteger(v) && v >= lo && v <= hi && (v - lo) % step === 0;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    thickness: inStep(s.thickness, 2, 8, 2) ? (s.thickness as number) : INITIAL.thickness,
    brace: s.brace === 0 || s.brace === 1 || s.brace === 2 ? s.brace : INITIAL.brace,
    checked: s.checked === true,
  };
};

function StagesScene({ beat }: { beat: number }) {
  const id = useTecId();

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Evolución de maqueta a prototipo y producto final">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Desarrollo · maqueta, prototipo y final" />

      {/* 1. Maqueta */}
      <g>
        <rect x={28} y={40} width={128} height={154} rx={8} fill="#ffffff" stroke={TPAL.copperMid} strokeWidth={1.3} />
        <Badge x={92} y={58} text="1. MAQUETA" tone="neutral" w={98} />
        <IsoBlock x={54} y={96} w={68} h={34} dx={10} dy={-7} frontFill={TPAL.woodLight} topFill="#fef3c7" sideFill={TPAL.woodMid} stroke={TPAL.woodStroke} />
        <text x={92} y={154} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
          cartón o espuma
        </text>
        <text x={92} y={170} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
          solo forma y tamaño
        </text>
      </g>

      <ForceArrow x1={160} y1={116} x2={174} y2={116} color={TPAL.muted} width={1.8} />

      {/* 2. Prototipo funcional */}
      <g>
        <rect x={178} y={40} width={128} height={154} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.4} />
        <Badge x={242} y={58} text="2. PROTOTIPO" tone="blue" w={104} />
        <IsoBlock x={204} y={96} w={68} h={34} dx={10} dy={-7} frontFill={`url(#${id}-blueprint)`} topFill="#eff6ff" sideFill="#93c5fd" stroke={TPAL.blueprint} />
        <circle cx={224} cy={112} r={5} fill={TPAL.ok} />
        <circle cx={254} cy={112} r={5} fill={TPAL.warn} />
        <text x={242} y={154} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
          funcional
        </text>
        <text x={242} y={170} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
          detecta fallos pronto
        </text>
      </g>

      <ForceArrow x1={310} y1={116} x2={324} y2={116} color={TPAL.muted} width={1.8} />

      {/* 3. Producto final */}
      <g>
        <rect x={328} y={40} width={124} height={154} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.4} />
        <Badge x={390} y={58} text="3. FINAL" tone="ok" w={92} />
        <IsoBlock x={352} y={96} w={68} h={34} dx={10} dy={-7} frontFill={`url(#${id}-steel)`} topFill={TPAL.steelLight} sideFill={TPAL.steelDark} stroke={TPAL.steelStroke} />
        <text x={390} y={154} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
          acabado final
        </text>
        <text x={390} y={170} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
          material definitivo
        </text>
      </g>

      {beat >= 1 && (
        <g>
          <rect x={28} y={208} width={424} height={84} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
          <text x={42} y={228} fontSize={10} fontWeight={700} fill={TPAL.muted}>
            COSTE DE CORREGIR UN FALLO
          </text>
          <rect x={42} y={244} width={94} height={14} rx={3} fill={TPAL.ok} />
          <rect x={152} y={244} width={132} height={14} rx={3} fill={TPAL.blueprint} />
          <rect x={300} y={244} width={138} height={14} rx={3} fill={TPAL.warn} />
          <text x={88} y={274} textAnchor="middle" fontSize={9.5} fill={TPAL.ok}>
            bajo (en croquis)
          </text>
          <text x={218} y={274} textAnchor="middle" fontSize={9.5} fill={TPAL.blueprint}>
            medio (prototipo)
          </text>
          <text x={368} y={274} textAnchor="middle" fontSize={9.5} fill={TPAL.warn}>
            alto (producto final)
          </text>
        </g>
      )}
    </svg>
  );
}

function ControlVariableScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [twoAtOnce, setTwoAtOnce] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Importancia de cambiar una variable cada vez en las pruebas">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Método de ensayo · una variable cada vez" />

      <ToggleChip
        x={236}
        y={34}
        w={216}
        h={24}
        label={twoAtOnce ? "Volver a 1 cambio" : "Cambiar dos variables a la vez"}
        active={twoAtOnce}
        color={TPAL.warn}
        ariaLabel="Cambiar dos variables a la vez"
        onClick={() => setTwoAtOnce((v) => !v)}
      />

      {/* Base A */}
      <rect x={30} y={76} width={196} height={138} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <Badge x={90} y={96} text="PRUEBA A (BASE)" tone="neutral" w={106} />
      <text x={44} y={132} fontSize={11.5} fill={TPAL.ink}>
        Espesor: 4 mm
      </text>
      <text x={44} y={154} fontSize={11.5} fill={TPAL.ink}>
        Cola: estándar
      </text>
      <Badge x={128} y={190} text="Carga: 400 g" tone="blue" w={120} />

      <ForceArrow x1={230} y1={144} x2={252} y2={144} color={twoAtOnce ? TPAL.warn : TPAL.ok} width={2} />

      {/* Prueba B */}
      <rect x={256} y={76} width={196} height={138} rx={8} fill="#ffffff" stroke={twoAtOnce ? TPAL.warn : TPAL.ok} strokeWidth={1.5} />
      <Badge x={316} y={96} text="PRUEBA B" tone={twoAtOnce ? "warn" : "ok"} w={88} />
      <text x={270} y={132} fontSize={11.5} fontWeight={700} fill={TPAL.ok}>
        Espesor: 6 mm (cambia)
      </text>
      <text x={270} y={154} fontSize={11.5} fontWeight={twoAtOnce ? 700 : 400} fill={twoAtOnce ? TPAL.warn : TPAL.ink}>
        {twoAtOnce ? "Cola: epoxi (¡también cambia!)" : "Cola: estándar (igual)"}
      </text>
      <Badge x={354} y={190} text="Carga: 620 g" tone={twoAtOnce ? "warn" : "ok"} w={120} />

      <Badge
        x={240}
        y={264}
        text={
          twoAtOnce
            ? "Conclusión confusa: ¿mejoró por el espesor o por la cola?"
            : beat >= 1
              ? "Conclusión segura: subir el espesor a 6 mm aporta +220 g"
              : "Una única variable cambiada → causa identificada"
        }
        tone={twoAtOnce ? "warn" : "ok"}
        w={380}
      />
    </svg>
  );
}

function RepeatMeasuresScene({ beat }: { beat: number }) {
  const id = useTecId();
  const t = useLiveClock(true, 1.1);
  const pulse = 0.5 + 0.5 * Math.sin(t * 2.2);
  const trials = [
    { n: "Ensayo 1", g: 520, color: TPAL.ok },
    { n: "Ensayo 2", g: 480, color: TPAL.warn },
    { n: "Ensayo 3", g: 500, color: TPAL.blueprint },
  ] as const;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Repetir ensayos y calcular la media">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Banco de carga · repetir y promediar" />

      {/* Línea objetivo 500 g */}
      <line x1={68} x2={440} y1={116} y2={116} stroke={TPAL.ok} strokeWidth={1.6} strokeDasharray="5 4" />
      <text x={58} y={120} textAnchor="end" fontSize={10} fontWeight={700} fill={TPAL.ok}>
        500 g
      </text>

      {trials.map((tr, k) => {
        const bx = 94 + k * 116;
        const h = q((tr.g / 600) * 140);
        return (
          <g key={tr.n}>
            <rect x={bx} y={q(230 - h)} width={56} height={h} rx={5} fill={tr.color} fillOpacity={0.82} />
            <text x={bx + 28} y={q(222 - h)} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={tr.color}>
              {`${tr.g} g`}
            </text>
            <text x={bx + 28} y={248} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
              {tr.n}
            </text>
          </g>
        );
      })}

      {/* Pesa animada simbólica arriba */}
      <circle cx={q(122 + pulse * 232)} cy={46} r={5} fill={TPAL.blueprint} />

      {beat >= 1 && <Badge x={240} y={286} text="Media = (520 + 480 + 500) / 3 = 500 g ✓" tone="ok" w={294} />}
    </svg>
  );
}

function PrototypeChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const mass = protoMass(state.thickness, state.brace);
  const load = protoMaxLoad(state.thickness, state.brace);
  const def = protoDeflection(state.thickness, state.brace);
  const sagPx = q(Math.min(26, def * 3.1));
  const beamStroke = q(2 + state.thickness * 0.7);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: optimizar espesor y refuerzo de un puente prototipo">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Banco de carga · prueba a 600 g" />

      {/* Telemetría superior */}
      <Badge x={94} y={50} text={`Carga máx: ${load} g`} tone={load >= 600 ? "ok" : "warn"} w={122} />
      <Badge x={240} y={50} text={`Masa: ${mass} / 120 g`} tone={mass <= 120 ? "ok" : "warn"} w={124} />
      <Badge x={386} y={50} text={`Flecha: ${num(def)} mm`} tone={def <= 4 ? "ok" : "warn"} w={122} />

      {/* Apoyos y viga que flecta en tiempo real */}
      <polygon points="48,186 76,154 104,186" fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.3} />
      <polygon points="376,186 404,154 432,186" fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.3} />

      {/* Línea horizontal de referencia sin flecha */}
      <line x1={76} x2={404} y1={154} y2={154} stroke={TPAL.muted} strokeDasharray="4 3" strokeWidth={1} />

      {/* Refuerzos internos */}
      {state.brace === 1 && (
        <line x1={76} x2={404} y1={164} y2={164} stroke={TPAL.blueprint} strokeWidth={3} strokeDasharray="8 4" />
      )}
      {state.brace === 2 && (
        <polyline
          points={`76,154 130,${q(182 + sagPx * 0.4)} 185,154 240,${q(184 + sagPx)} 295,154 350,${q(182 + sagPx * 0.4)} 404,154`}
          fill="none"
          stroke={TPAL.ok}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
      )}

      {/* Viga principal curvada según flecha */}
      <path
        d={`M76,154 Q240,${q(154 + sagPx * 2)} 404,154`}
        fill="none"
        stroke={solved ? TPAL.ok : TPAL.woodDark}
        strokeWidth={beamStroke}
        strokeLinecap="round"
      />

      {/* Pesa de 600 g en el centro */}
      <rect x={218} y={q(110 + sagPx)} width={44} height={30} rx={4} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} strokeWidth={1.3} />
      <text x={240} y={q(129 + sagPx)} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#ffffff">
        600 g
      </text>
      <ForceArrow x1={240} y1={q(86 + sagPx)} x2={240} y2={q(108 + sagPx)} color={TPAL.warn} width={2.2} />

      <DimLine x1={296} y1={154} x2={296} y2={q(154 + sagPx)} label={`${num(def)} mm`} offset={-36} color={def <= 4 ? TPAL.ok : TPAL.warn} />

      <SvgButton
        x={106}
        y={218}
        w={268}
        h={26}
        label={`refuerzo: ${BRACES[state.brace]}`}
        aria={`refuerzo: ${BRACES[state.brace]}`}
        onPress={() => onSet({ brace: (state.brace + 1) % 3 })}
        color={TPAL.accent}
      />

      {/* Barra de control de espesor */}
      <g>
        <rect x={64} y={260} width={352} height={34} rx={9} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
        <g
          role="button"
          tabIndex={state.thickness > 2 ? 0 : -1}
          aria-label="Reducir espesor 2 mm"
          aria-disabled={state.thickness <= 2}
          data-notebook-interactive="true"
          style={{ cursor: state.thickness > 2 ? "pointer" : "default", opacity: state.thickness > 2 ? 1 : 0.45 }}
          onClick={(e) => {
            e.stopPropagation();
            if (state.thickness > 2) onSet({ thickness: state.thickness - 2 });
          }}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && state.thickness > 2) {
              e.preventDefault();
              e.stopPropagation();
              onSet({ thickness: state.thickness - 2 });
            }
          }}
        >
          <rect x={70} y={264} width={78} height={26} rx={6} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
          <text x={109} y={281} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.blueprintDark} pointerEvents="none">
            − 2 mm
          </text>
        </g>

        <g
          role="button"
          tabIndex={0}
          aria-label={`espesor: ${state.thickness} mm`}
          data-notebook-interactive="true"
          style={{ cursor: "ew-resize" }}
          onKeyDown={(e: KeyboardEvent<SVGGElement>) => {
            if (e.key === "ArrowRight" || e.key === "ArrowUp") {
              e.preventDefault();
              e.stopPropagation();
              const next = Math.min(8, state.thickness + 2);
              if (next !== state.thickness) onSet({ thickness: next });
            } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
              e.preventDefault();
              e.stopPropagation();
              const next = Math.max(2, state.thickness - 2);
              if (next !== state.thickness) onSet({ thickness: next });
            } else if (e.key === "Home") {
              e.preventDefault();
              e.stopPropagation();
              if (state.thickness !== 2) onSet({ thickness: 2 });
            } else if (e.key === "End") {
              e.preventDefault();
              e.stopPropagation();
              if (state.thickness !== 8) onSet({ thickness: 8 });
            }
          }}
        >
          <rect
            x={156}
            y={264}
            width={168}
            height={26}
            rx={6}
            fill={solved ? TPAL.okSoft : TPAL.blueprintSoft}
            stroke={solved ? TPAL.ok : TPAL.blueprint}
            strokeWidth={1.3}
          />
          <text x={240} y={281} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
            {`espesor: ${state.thickness} mm`}
          </text>
        </g>

        <g
          role="button"
          tabIndex={state.thickness < 8 ? 0 : -1}
          aria-label="Aumentar espesor 2 mm"
          aria-disabled={state.thickness >= 8}
          data-notebook-interactive="true"
          style={{ cursor: state.thickness < 8 ? "pointer" : "default", opacity: state.thickness < 8 ? 1 : 0.45 }}
          onClick={(e) => {
            e.stopPropagation();
            if (state.thickness < 8) onSet({ thickness: state.thickness + 2 });
          }}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && state.thickness < 8) {
              e.preventDefault();
              e.stopPropagation();
              onSet({ thickness: state.thickness + 2 });
            }
          }}
        >
          <rect x={332} y={264} width={78} height={26} rx={6} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
          <text x={371} y={281} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.blueprintDark} pointerEvents="none">
            + 2 mm
          </text>
        </g>
      </g>
    </svg>
  );
}

export default function L05PrototipoPruebas() {
  const [state, setState] = useNotebookState("tec2-05", INITIAL, validate);
  const result = state.checked ? checkPrototype(state.thickness, state.brace) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Maqueta, prototipo y producto final",
      beats: 2,
      tutor: {
        say: ["Un prototipo se construye rápido y barato para probar si la idea funciona antes del producto final."],
        doubts: [{ id: "diferencia", label: "¿En qué cambia frente a la maqueta?", message: "La maqueta enseña la forma y el tamaño; el prototipo funcional ya realiza el trabajo real." }],
      },
    },
    {
      title: "Cambiar una variable cada vez",
      beats: 2,
      tutor: {
        say: ["Si cambias dos cosas entre ensayo y ensayo, no sabrás cuál produjo la mejora."],
        doubts: [{ id: "registro", label: "¿Qué apunto en el ensayo?", message: "Anota la medida exacta obtenida, qué variable cambiaste y qué fallo observaste." }],
      },
    },
    {
      title: "Repetir pruebas y medir la media",
      beats: 2,
      tutor: {
        say: ["Un único resultado puede ser suerte o un fallo puntual: repetir tres veces da fiabilidad."],
        doubts: [{ id: "media", label: "¿Basta con que la media apruebe?", message: "Además de la media, comprueba que ninguno de los ensayos quede por debajo de los requisitos de seguridad." }],
      },
    },
    {
      title: "Refuerza el prototipo de puente",
      done: solved,
      tutor: {
        say: ["Gana rigidez por geometría antes que por añadir material pesado."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Prueba con celosía triangular y un espesor de 4 mm: pesa 100 g y aguanta 640 g." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-05" title="Prototipo, pruebas y mejoras" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; probar pronto y barato">Maqueta, prototipo y producto final</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La maqueta muestra la forma; el prototipo funcional pone a prueba el mecanismo con materiales sencillos; el producto final usa los materiales definitivos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Detectar un defecto en el prototipo cuesta mucho menos tiempo y dinero que corregirlo al final.</p>
                  </Reveal>
                </div>
                <div>
                  <StagesScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; ensayos controlados">Cambiar una variable cada vez</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En cada iteración mide el resultado frente a los requisitos y cambia un solo aspecto cada vez.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Compara en la simulación qué ocurre cuando cambias dos variables a la vez.</p>
                  </Reveal>
                </div>
                <div>
                  <ControlVariableScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; fiabilidad de medida">Repetir pruebas y medir la media</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Define cómo se mide la prueba (carga, tiempo, flecha) y repítela varias veces anotando todos los valores.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Calcula la media y observa si existe un margen seguro respecto al requisito mínimo.</p>
                    <Note tone="blue">Una buena media acompañada de mucha dispersión indica que hay uniones poco fiables.</Note>
                  </Reveal>
                </div>
                <div>
                  <RepeatMeasuresScene beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Refuerza el prototipo de puente</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Logra que el puente soporte ≥ 600 g con una flecha ≤ 4 mm bajo carga y sin superar 120 g de masa total.</p>
                <p className="nb-caption">Cambia el tipo de refuerzo geométrico y el espesor del tablero.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <PrototypeChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
