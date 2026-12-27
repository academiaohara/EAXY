"use client";

import type { Dispatch, SetStateAction } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Badge, CadBackdrop, ForceArrow, IsoBlock, TPAL, TecDefs, q, useLiveClock, useTecId } from "./dibujo-tec";
import { CurrentFlow, Dot, Fuse } from "./circuitos";

/** Tecnología 1.º ESO · 06 Iniciación a la electricidad · 7. Seguridad eléctrica. */

/** Reto: elegir el fusible de una línea con una lámpara (0,5 A), un ordenador (1,5 A) y una estufa (8 A),
 *  hecha con un cable que aguanta 12 A. El fusible no debe saltar con 10 A ni dejar pasar más de 12 A: 10 A. */
export const FUSES = [6, 10, 16, 20] as const;
export const LOADS = [
  { name: "lámpara", amps: 0.5 },
  { name: "ordenador", amps: 1.5 },
  { name: "estufa", amps: 8 },
] as const;
export const CABLE = 12;
export const TOTAL = LOADS.reduce((a, l) => a + l.amps, 0);

type State = { fuse: number; checked: boolean };
const INITIAL: State = { fuse: 3, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { fuse: typeof s.fuse === "number" && Number.isInteger(s.fuse) && s.fuse >= 0 && s.fuse < FUSES.length ? s.fuse : 3, checked: s.checked === true };
};

export function checkFuse(amps: number) {
  if (amps < TOTAL) return { ok: false, message: `Con todo encendido pasan 0,5 + 1,5 + 8 = 10 A. Un fusible de ${amps} A salta sin que haya ninguna avería.` };
  if (amps > CABLE) return { ok: false, message: `El cable aguanta 12 A. Con un fusible de ${amps} A, una sobrecarga de 14 A calentaría el cable sin que el fusible saltara.` };
  return { ok: true, message: "Conseguido: un fusible de 10 A aguanta los 0,5 + 1,5 + 8 = 10 A de los tres aparatos y salta antes de que el cable pase de sus 12 A." };
}

function L44Body({
  page,
  beat,
  state,
  setState,
}: {
  page: number;
  beat: number;
  state: State;
  setState: Dispatch<SetStateAction<State>>;
}) {
  const id = useTecId();
  const t = useLiveClock(true, 1.3);

  if (page === 0) {
    return (
      <>
        <PageHeading eyebrow="Explicar; el cuerpo también conduce">Por qué es peligrosa</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Si una persona toca dos puntos con distinta tensión, la corriente pasa por su cuerpo. Unas decenas de miliamperios bastan para causar daños graves.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>La red de casa (230 V) es peligrosa; las pilas de clase (1,5 V o 4,5 V) no. El agua y la humedad multiplican el riesgo.</p>
              <Note tone="blue">Los montajes de clase se hacen siempre con pilas, nunca con la red.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La corriente pasa por la mano y el cuerpo hasta el suelo">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="TRAYECTORIA DE DESCARGA HACIA TIERRA" />

              <rect x={22} y={42} width={436} height={254} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />

              {/* Suelo y símbolo de tierra */}
              <line x1={140} x2={340} y1={270} y2={270} stroke={TPAL.steelStroke} strokeWidth={2.4} />

              {/* Toma de corriente 230 V */}
              <IsoBlock x={304} y={66} w={62} h={46} dx={5} dy={-4} frontFill={`url(#${id}-steel)`} topFill={TPAL.steelLight} sideFill={TPAL.steelDark} stroke={TPAL.warn} />
              <text x={335} y={93} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.warn}>
                230 V
              </text>

              {/* Figura humana estilizada */}
              <circle cx={240} cy={78} r={18} fill={TPAL.panel} stroke={TPAL.ink} strokeWidth={2} />
              <path
                d="M240,96 L240,188 M240,188 L216,268 M240,188 L266,268 M240,118 L304,92 M240,118 L192,152"
                fill="none"
                stroke={TPAL.ink}
                strokeWidth={3.2}
                strokeLinecap="round"
              />

              {/* Trayectoria animada de la descarga */}
              <CurrentFlow
                points={[
                  [304, 92],
                  [240, 118],
                  [240, 188],
                  [266, 268],
                ]}
                active
                short
                phase={t}
                width={2.6}
              />
              <ForceArrow x1={298} y1={98} x2={252} y2={118} color={TPAL.warn} width={2.2} />
              <ForceArrow x1={246} y1={134} x2={246} y2={176} color={TPAL.warn} width={2.2} />

              {beat >= 1 && (
                <g>
                  <Badge x={96} y={76} text="1,5 V · 4,5 V: seguro" tone="ok" w={128} />
                  <Badge x={96} y={128} text="230 V: peligroso" tone="warn" w={128} />
                  <Badge x={374} y={208} text="agua: multiplica el riesgo" tone="blue" w={152} />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    return (
      <>
        <PageHeading eyebrow="Explicar; fusible, automático, diferencial">Dispositivos de protección</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Fusible: un hilo fino que se funde si pasa más corriente de la que aguanta. Después hay que cambiarlo.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Magnetotérmico («el automático»): corta la corriente si hay sobrecarga o cortocircuito, y se vuelve a subir.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Diferencial: corta si detecta una fuga, por ejemplo la corriente que pasa por una persona. La toma de tierra lleva esas fugas al suelo.</p>
              <Note tone="blue">Nunca se repara nada de la red sin cortar la corriente.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fusible, interruptor magnetotérmico e interruptor diferencial">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="PROTECCIONES EN EL CUADRO ELÉCTRICO" />

              {/* Carril DIN de fondo */}
              <rect x={28} y={42} width={424} height={254} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />

              {/* 1. Fusible */}
              <rect x={44} y={56} width={392} height={68} rx={7} fill={TPAL.panel} stroke={TPAL.panelBorder} />
              <line x1={62} x2={122} y1={90} y2={90} stroke={TPAL.ink} strokeWidth={2} />
              <Fuse x={92} y={90} color={TPAL.accent} hot />
              <Badge x={198} y={90} text="fusible" tone="accent" w={92} />
              <text x={342} y={94} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
                se funde con demasiada corriente
              </text>

              {/* 2. Magnetotérmico */}
              {beat >= 1 && (
                <g>
                  <rect x={44} y={136} width={392} height={68} rx={7} fill={TPAL.panel} stroke={TPAL.blueprint} />
                  <IsoBlock x={68} y={148} w={46} h={44} dx={4} dy={-3} frontFill={`url(#${id}-steel)`} topFill={TPAL.steelLight} sideFill={TPAL.steelDark} stroke={TPAL.blueprintDark} />
                  <rect x={82} y={162} width={18} height={10} rx={2} fill={TPAL.blueprint} />
                  <Badge x={198} y={170} text="magnetotérmico" tone="blue" w={118} />
                  <text x={346} y={174} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
                    sobrecarga o cortocircuito
                  </text>
                </g>
              )}

              {/* 3. Diferencial + tierra */}
              {beat >= 2 && (
                <g>
                  <rect x={44} y={216} width={392} height={68} rx={7} fill={TPAL.panel} stroke={TPAL.ok} />
                  <IsoBlock x={68} y={228} w={46} h={44} dx={4} dy={-3} frontFill={`url(#${id}-steel)`} topFill={TPAL.steelLight} sideFill={TPAL.steelDark} stroke={TPAL.ok} />
                  <circle cx={99} cy={244} r={5} fill={TPAL.warn} />
                  <text x={99} y={247} textAnchor="middle" fontSize={7.5} fontWeight={700} fill="#ffffff">
                    T
                  </text>
                  <rect x={80} y={255} width={16} height={8} rx={2} fill={TPAL.ok} />
                  <Badge x={198} y={250} text="diferencial" tone="ok" w={106} />
                  <text x={346} y={254} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
                    fuga por una persona
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkFuse(FUSES[state.fuse]) : null;
  const solved = result?.ok === true;
  const amps = FUSES[state.fuse];
  const blown = amps < TOTAL;
  const tooHigh = amps > CABLE;
  const next = () => setState((s) => ({ fuse: (s.fuse + 1) % FUSES.length, checked: false }));
  const lineColor = blown ? TPAL.muted : solved ? TPAL.ok : tooHigh ? TPAL.warn : TPAL.blueprintDark;

  const gaugeMax = 22;
  const totalW = (TOTAL / gaugeMax) * 280;
  const cableW = (CABLE / gaugeMax) * 280;
  const fuseW = (amps / gaugeMax) * 280;

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Elige el fusible</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Una línea de casa alimenta una lámpara, un ordenador y una estufa, todos encendidos a la vez. Su cable aguanta 12 A. Elige el fusible que deja funcionar todo y protege el cable.</p>
          <p className="nb-caption">Pulsa el fusible para cambiarlo por otro.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: fusible de una línea con tres aparatos">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="LÍNEA DOMÉSTICA · PROTECCIÓN DEL CABLE (12 A)" />

            <rect x={20} y={40} width={440} height={260} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />

            {/* Cuadro general */}
            <IsoBlock x={30} y={66} w={64} h={52} dx={4} dy={-3} frontFill={`url(#${id}-steel)`} topFill={TPAL.steelLight} sideFill={TPAL.steelDark} stroke={TPAL.steelStroke} />
            <text x={62} y={96} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink}>
              cuadro
            </text>

            {/* Línea principal */}
            <CurrentFlow
              points={[
                [94, 92],
                [128, 92],
              ]}
              active={!blown}
              phase={t}
              color={lineColor}
            />
            <CurrentFlow
              points={[
                [160, 92],
                [424, 92],
              ]}
              active={!blown}
              phase={t}
              color={lineColor}
            />

            {/* Portafusibles clicable */}
            <g
              role="button"
              tabIndex={0}
              aria-label={`fusible: ${amps} A`}
              data-notebook-interactive="true"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  e.stopPropagation();
                  next();
                }
              }}
              style={{ cursor: "pointer" }}
            >
              <rect x={118} y={54} width={52} height={54} rx={6} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeDasharray="3 2" />
              <Fuse x={144} y={92} blown={blown} hot={tooHigh} color={solved ? TPAL.ok : TPAL.ink} />
              <text x={144} y={70} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={blown ? TPAL.warn : tooHigh ? TPAL.warn : TPAL.blueprintDark}>
                {`${amps} A`}
              </text>
            </g>

            <Badge x={312} y={66} text="cable: aguanta 12 A" tone="neutral" w={132} />

            {/* Tres ramas en paralelo */}
            {LOADS.map((l, k) => {
              const x = 236 + k * 92;
              return (
                <g key={l.name}>
                  <CurrentFlow
                    points={[
                      [x, 92],
                      [x, 150],
                    ]}
                    active={!blown}
                    phase={t}
                    color={lineColor}
                  />
                  <Dot x={x} y={92} color={lineColor} />
                  <rect x={x - 38} y={150} width={76} height={40} rx={6} fill={blown ? "#ffffff" : TPAL.blueprintSoft} stroke={blown ? TPAL.muted : TPAL.blueprint} strokeWidth={1.3} />
                  <text x={x} y={174} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink}>
                    {l.name}
                  </text>
                  <Badge x={x} y={206} text={`${num(l.amps)} A`} tone={blown ? "neutral" : "blue"} w={56} />
                </g>
              );
            })}

            {/* Barra comparadora de intensidad: Consumo 10 A vs Fusible vs Cable 12 A */}
            <rect x={96} y={232} width={288} height={14} rx={7} fill="#f1f5f9" stroke={TPAL.panelBorder} />
            <rect x={98} y={234} width={q(totalW)} height={10} rx={5} fill={TPAL.blueprint} fillOpacity={0.8} />
            <line x1={q(98 + fuseW)} x2={q(98 + fuseW)} y1={226} y2={252} stroke={solved ? TPAL.ok : TPAL.warn} strokeWidth={2.4} />
            <line x1={q(98 + cableW)} x2={q(98 + cableW)} y1={226} y2={252} stroke={TPAL.ink} strokeWidth={1.8} strokeDasharray="3 2" />
            <text x={88} y={243} textAnchor="end" fontSize={9.5} fontWeight={700} fill={TPAL.blueprintDark}>
              10 A total
            </text>
            <text x={392} y={243} fontSize={9.5} fontWeight={700} fill={TPAL.ink}>
              cable 12 A
            </text>

            <Badge
              x={240}
              y={278}
              text={blown ? "el fusible ha saltado: todo apagado" : tooHigh ? "funciona, pero el fusible no protege al cable (12 A)" : "todo funciona y el cable queda protegido"}
              tone={blown || tooHigh ? "warn" : "ok"}
              w={328}
            />
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L44Seguridad() {
  const [state, setState] = useNotebookState("tec1-44", INITIAL, validate);
  const solved = state.checked && checkFuse(FUSES[state.fuse]).ok;

  const pages: NotebookPage[] = [
    {
      title: "Por qué es peligrosa",
      beats: 2,
      tutor: {
        say: ["El cuerpo conduce la corriente: si cierra un circuito, la corriente pasa por él."],
        doubts: [{ id: "112", label: "¿Qué hago si alguien recibe una descarga?", message: "No lo toques. Corta la corriente y llama al 112; si no puedes cortarla, sepáralo con algo aislante y seco, como un palo de madera." }],
      },
    },
    {
      title: "Dispositivos de protección",
      beats: 3,
      tutor: {
        say: ["Cada dispositivo vigila un peligro distinto: demasiada corriente o una fuga."],
        doubts: [{ id: "salta", label: "¿Por qué salta el automático?", message: "Por una sobrecarga (demasiados aparatos a la vez) o por un cortocircuito. Se rearma subiendo la palanca." }],
      },
    },
    {
      title: "Elige el fusible",
      done: solved,
      tutor: {
        say: ["Cambia el fusible de la línea y mira qué pasa."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Suma lo que consumen los tres aparatos. El fusible debe aguantar eso y no más de lo que aguanta el cable." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-44" title="Seguridad eléctrica" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L44Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
