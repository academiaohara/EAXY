"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 02 Dibujo técnico y diseño digital · 4. Interpretación de planos y simbología técnica. */

export const PLAN_SCALES = [20, 50, 100] as const;
/** En papel mide 100 × 80 mm -> área real en m² = (100*d * 80*d) / 1_000_000. */
export const realAreaM2 = (scaleIdx: number) => {
  const d = PLAN_SCALES[scaleIdx];
  return ((100 * d) * (80 * d)) / 1_000_000;
};

export function checkRoomPlan(doorOk: boolean, windowOk: boolean, scaleIdx: number) {
  const area = realAreaM2(scaleIdx);
  if (!doorOk) return { ok: false, message: "La puerta abate sobre el escritorio: cambia el sentido para que abra libre." };
  if (!windowOk) return { ok: false, message: "La ventana está en un tabique interior: llévala al muro exterior." };
  if (area !== 20) return { ok: false, message: `Con escala 1:${PLAN_SCALES[scaleIdx]} la sala mide ${num(area)} m² y el encargo pide 20 m² reales.` };
  return { ok: true, message: "Conseguido: puerta libre, ventana en muro exterior y 100 × 80 mm a 1:50 equivalen a 20 m² reales." };
}

type State = { doorOk: boolean; windowOk: boolean; scaleIdx: number; checked: boolean };
const INITIAL: State = { doorOk: false, windowOk: false, scaleIdx: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const scaleIdx = typeof s.scaleIdx === "number" && s.scaleIdx >= 0 && s.scaleIdx < PLAN_SCALES.length ? s.scaleIdx : INITIAL.scaleIdx;
  return { doorOk: s.doorOk === true, windowOk: s.windowOk === true, scaleIdx, checked: s.checked === true };
};

function PlanAnatomyScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [highlight, setHighlight] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Anatomía de un plano técnico: planta, leyenda y cajetín">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Anatomía de un plano" />

      <rect x={28} y={46} width={424} height={212} rx={8} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={1.5} />

      {/* Zona planta */}
      <rect x={44} y={62} width={250} height={180} rx={5} fill={highlight ? TPAL.blueprintSoft : "#f8fafc"} stroke={TPAL.blueprint} strokeWidth={highlight ? 2 : 1.1} />
      <text x={169} y={82} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.blueprintDark}>
        PLANTA / VISTAS
      </text>
      <rect x={76} y={102} width={186} height={112} fill="none" stroke={TPAL.ink} strokeWidth={2.2} />
      <line x1={164} x2={164} y1={102} y2={214} stroke={TPAL.ink} strokeWidth={1.6} />

      {/* Leyenda */}
      <rect x={310} y={62} width={126} height={106} rx={5} fill={highlight ? TPAL.okSoft : "#f8fafc"} stroke={TPAL.ok} strokeWidth={highlight ? 2 : 1.1} />
      <text x={373} y={82} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ok}>
        LEYENDA
      </text>
      <text x={324} y={108} fontSize={9.5} fill={TPAL.ink}>
        símbolo puerta
      </text>
      <text x={324} y={128} fontSize={9.5} fill={TPAL.ink}>
        símbolo ventana
      </text>
      <text x={324} y={148} fontSize={9.5} fill={TPAL.ink}>
        punto de luz
      </text>

      {/* Cajetín */}
      <rect x={310} y={180} width={126} height={62} rx={5} fill={highlight ? TPAL.accentSoft : "#f8fafc"} stroke={TPAL.accent} strokeWidth={highlight ? 2 : 1.1} />
      <text x={373} y={200} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.accent}>
        CAJETÍN
      </text>
      <text x={373} y={220} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
        título · escala 1:50
      </text>

      {beat >= 1 && (
        <ToggleChip
          x={142}
          y={272}
          w={196}
          h={26}
          label="Resaltar zonas del plano"
          active={highlight}
          color={TPAL.blueprint}
          ariaLabel="Resaltar zonas del plano"
          onClick={() => setHighlight((v) => !v)}
        />
      )}
    </svg>
  );
}

function SymbolsScene({ beat }: { beat: number }) {
  const id = useTecId();
  const items = [
    { name: "Puerta abatible", desc: "Arco que muestra el giro de la hoja", color: TPAL.blueprint },
    { name: "Ventana", desc: "Muro interrumpido con dos líneas finas", color: TPAL.ok },
    { name: "Cota", desc: "Línea con flechas y medida real (mm)", color: TPAL.accent },
    { name: "Interruptor / luz", desc: "Símbolos eléctricos normalizados", color: TPAL.warn },
  ] as const;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Símbolos habituales en planos de vivienda">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Simbología de planos" />

      {items.map((it, k) => {
        const y = 48 + k * 60;
        const show = k < 2 || beat >= 1;
        return (
          <g key={it.name} opacity={show ? 1 : 0.28}>
            <rect x={28} y={y} width={424} height={50} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
            {k === 0 && (
              <g>
                <line x1={54} x2={54} y1={y + 38} y2={y + 12} stroke={it.color} strokeWidth={2.2} />
                <path d={`M54,${y + 12} A26,26 0 0 1 80,${y + 38}`} fill="none" stroke={it.color} strokeWidth={1.3} strokeDasharray="3 2" />
              </g>
            )}
            {k === 1 && (
              <g>
                <rect x={44} y={y + 19} width={46} height={12} fill="#ffffff" stroke={it.color} strokeWidth={1.4} />
                <line x1={44} x2={90} y1={y + 25} y2={y + 25} stroke={it.color} strokeWidth={1.2} />
              </g>
            )}
            {k === 2 && (
              <g>
                <line x1={44} x2={90} y1={y + 25} y2={y + 25} stroke={it.color} strokeWidth={1.5} />
                <text x={67} y={y + 20} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={it.color}>
                  800
                </text>
              </g>
            )}
            {k === 3 && (
              <g>
                <circle cx={67} cy={y + 25} r={11} fill="#ffffff" stroke={it.color} strokeWidth={1.6} />
                <line x1={59} y1={y + 17} x2={75} y2={y + 33} stroke={it.color} strokeWidth={1.4} />
                <line x1={75} y1={y + 17} x2={59} y2={y + 33} stroke={it.color} strokeWidth={1.4} />
              </g>
            )}
            <text x={112} y={y + 22} fontSize={11.5} fontWeight={700} fill={it.color}>
              {it.name}
            </text>
            <text x={112} y={y + 38} fontSize={10} fill={TPAL.muted}>
              {it.desc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function AreaExampleScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cálculo de la superficie real a partir de la escala 1:50">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Superficie real · escala 1:50" />

      <rect x={44} y={62} width={170} height={136} rx={4} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.8} />
      <text x={129} y={134} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.blueprintDark}>
        100 × 80 mm
      </text>
      <text x={129} y={152} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
        (en papel)
      </text>

      <rect x={252} y={62} width={196} height={136} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.4} />
      <Badge x={350} y={84} text="MEDIDA REAL (× 50)" tone="ok" w={140} />
      <text x={350} y={118} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TPAL.ink}>
        5,0 m × 4,0 m
      </text>
      <text x={350} y={148} textAnchor="middle" fontSize={16} fontWeight={700} fill={TPAL.ok}>
        = 20 m²
      </text>
      <text x={350} y={172} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
        no multipliques antes el área por 50
      </text>

      <Badge x={240} y={248} text="Pasa primero cada lado a real, y después multiplica" tone="warn" w={322} />
    </svg>
  );
}

function RoomChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const d = PLAN_SCALES[state.scaleIdx];
  const area = realAreaM2(state.scaleIdx);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: corregir puerta, ventana y escala en una planta">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Planta · 100 × 80 mm en papel" />

      <Badge x={312} y={25} text={`1:${d}`} tone={d === 50 ? "ok" : "blue"} w={66} />
      <Badge x={408} y={25} text={`${num(area)} m²`} tone={area === 20 ? "ok" : "warn"} w={96} />

      {/* Habitación principal */}
      <rect x={68} y={54} width={220} height={154} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.ink} strokeWidth={4} />
      {/* Muro exterior etiquetado */}
      <text x={178} y={43} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={TPAL.blueprintDark}>
        MURO EXTERIOR
      </text>
      {/* Tabique interior derecha */}
      <rect x={288} y={54} width={118} height={154} fill="#f1f5f9" stroke={TPAL.steelStroke} strokeWidth={2} />
      <text x={347} y={134} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={TPAL.muted}>
        pasillo interior
      </text>

      {/* Escritorio */}
      <rect x={80} y={142} width={58} height={38} rx={3} fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={1.3} />
      <text x={109} y={165} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={TPAL.woodStroke}>
        mesa
      </text>

      {/* Ventana: correcta (arriba, muro exterior) vs incorrecta (derecha, tabique interior) */}
      {state.windowOk ? (
        <g>
          <rect x={144} y={50} width={68} height={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.8} />
          <line x1={144} x2={212} y1={54} y2={54} stroke={TPAL.ok} strokeWidth={1.2} />
        </g>
      ) : (
        <g>
          <rect x={284} y={92} width={8} height={58} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.8} />
          <line x1={288} x2={288} y1={92} y2={150} stroke={TPAL.warn} strokeWidth={1.2} />
          <Badge x={346} y={76} text="¡interior!" tone="warn" w={72} />
        </g>
      )}

      {/* Puerta abajo izquierda: choca con mesa vs abre libre hacia la derecha */}
      {state.doorOk ? (
        <g>
          <line x1={184} y1={208} x2={184} y2={164} stroke={TPAL.ok} strokeWidth={2.4} />
          <path d="M184,164 A44,44 0 0 1 228,208" fill="none" stroke={TPAL.ok} strokeWidth={1.4} strokeDasharray="3 2" />
        </g>
      ) : (
        <g>
          <line x1={122} y1={208} x2={122} y2={164} stroke={TPAL.warn} strokeWidth={2.4} />
          <path d="M122,164 A44,44 0 0 0 78,208" fill="none" stroke={TPAL.warn} strokeWidth={1.4} strokeDasharray="3 2" />
          <Badge x={176} y={132} text="choca con mesa" tone="warn" w={102} />
        </g>
      )}

      <text x={228} y={102} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ink}>
        {`100 × 80 mm`}
      </text>
      <text x={228} y={116} textAnchor="middle" fontSize={9.5} fill={area === 20 ? TPAL.ok : TPAL.muted}>
        {`= ${num(area)} m²`}
      </text>

      {/* 3 botones debajo */}
      <SvgButton x={24} y={232} w={136} h={30} label={`puerta: ${state.doorOk ? "libre" : "choca"}`} aria={`puerta: ${state.doorOk ? "abre libre" : "choca con mesa"}`} onPress={() => onSet({ doorOk: !state.doorOk })} color={state.doorOk ? TPAL.ok : TPAL.warn} />
      <SvgButton x={172} y={232} w={136} h={30} label={`ventana: ${state.windowOk ? "exterior" : "interior"}`} aria={`ventana: ${state.windowOk ? "muro exterior" : "tabique interior"}`} onPress={() => onSet({ windowOk: !state.windowOk })} color={state.windowOk ? TPAL.ok : TPAL.warn} />
      <SvgButton x={320} y={232} w={136} h={30} label={`escala: 1:${d}`} aria={`escala: 1:${d}`} onPress={() => onSet({ scaleIdx: (state.scaleIdx + 1) % PLAN_SCALES.length })} color={d === 50 ? TPAL.ok : TPAL.blueprint} />

      <Badge x={240} y={288} text="Consigue 20 m² reales, puerta libre y ventana exterior" tone="blue" w={322} />
    </svg>
  );
}

export default function L10PlanosSimbologia() {
  const [state, setState] = useNotebookState("tec2-10", INITIAL, validate);
  const result = state.checked ? checkRoomPlan(state.doorOk, state.windowOk, state.scaleIdx) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Anatomía de un plano",
      beats: 2,
      tutor: {
        say: ["Antes de medir nada, revisa el cajetín, la escala y la leyenda de símbolos."],
        doubts: [{ id: "donde", label: "¿Por qué empezar por el cajetín?", message: "Ahí ves la escala, las unidades y qué representa exactamente la lámina." }],
      },
    },
    {
      title: "Símbolos normalizados",
      beats: 2,
      tutor: {
        say: ["Puertas, ventanas, cotas y puntos eléctricos usan el mismo símbolo en cualquier plano."],
        doubts: [{ id: "arco", label: "¿Qué indica el arco de una puerta?", message: "El espacio que necesita la hoja al abrirse: no debe chocar con muebles." }],
      },
    },
    {
      title: "Calcular superficies reales",
      beats: 1,
      tutor: {
        say: ["Primero convierte cada lado a medida real y luego multiplica ancho por fondo."],
        doubts: [{ id: "error", label: "¿Por qué no multiplicar el área por 50?", message: "Porque el factor de escala afecta tanto al largo como al ancho: 50 × 50 = 2500." }],
      },
    },
    {
      title: "Corrige el plano de la sala",
      done: solved,
      tutor: {
        say: ["Arregla la puerta, mueve la ventana al muro exterior y fija la escala para 20 m² reales."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Puerta libre, ventana al muro exterior y escala 1:50 (5 m × 4 m = 20 m²)." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-10" title="Interpretación de planos y simbología técnica" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; leer antes de construir">Anatomía de un plano</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un plano combina la planta o las vistas, una leyenda con los símbolos y un cajetín con escala, autor y fecha.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa el botón para resaltar las tres zonas principales de la lámina.</p>
                  </Reveal>
                </div>
                <div>
                  <PlanAnatomyScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; lenguaje común">Símbolos normalizados</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Puertas y ventanas indican su abertura y posición sin necesidad de escribir párrafos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cotas e instalaciones eléctricas siguen símbolos normalizados para evitar errores al ejecutar la obra.</p>
                  </Reveal>
                </div>
                <div>
                  <SymbolsScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; escala y área">Calcular superficies reales</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Una habitación de 100 × 80 mm en papel a escala 1:50 equivale a 5,0 m × 4,0 m = 20 m² reales.</p>
                  <Note tone="blue">Pasa siempre cada lado a medida real antes de multiplicar.</Note>
                </div>
                <div>
                  <AreaExampleScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Corrige el plano de la sala</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Esta planta mide 100 × 80 mm en el papel. Corrige la puerta, coloca la ventana en un muro exterior y elige la escala para que la sala tenga exactamente 20 m² reales.</p>
                <p className="nb-caption">Pulsa los tres botones bajo el plano para corregirlo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RoomChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
