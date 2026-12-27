"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { euros } from "../tec1/piezas";
import { SvgButton } from "../tec1/robot";
import { Badge, CadBackdrop, ForceArrow, IsoBlock, TPAL, TecDefs, ToggleChip, q, useTecId } from "../tec1/dibujo-tec";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";

/** Tecnología 2.º ESO · 01 Proyecto tecnológico · 2. Generar ideas: lluvia de ideas y SCAMPER. */

export type LampConfig = { cordless: boolean; led: boolean; woodBase: boolean; usb: boolean };

export function lampMetrics(cfg: LampConfig) {
  return {
    powerW: cfg.led ? 6 : 60,
    massG: cfg.woodBase ? 450 : 950,
    costEur: 14 + (cfg.cordless ? 3 : 0) + (cfg.led ? 2 : 0) + (cfg.woodBase ? -2 : 0) + (cfg.usb ? 2 : 0),
  };
}

export function checkLamp(cfg: LampConfig) {
  const m = lampMetrics(cfg);
  if (!cfg.cordless) return { ok: false, message: "Eliminar: sigue llevando cable; pásala a batería recargable para moverla sin enchufe." };
  if (!cfg.led) return { ok: false, message: "Sustituir: la bombilla de 60 W consume demasiado; cámbiala por LED de 6 W." };
  if (!cfg.woodBase) return { ok: false, message: "Sustituir: la base de hierro pesa 950 g; cámbiala a madera ligera (450 g) para cumplir ≤ 500 g." };
  if (!cfg.usb) return { ok: false, message: "Combinar: añade un puerto USB para cargar el móvil desde la base." };
  if (m.costEur > 20) return { ok: false, message: `Supera el presupuesto máximo de 20,00 € (${euros(m.costEur)}).` };
  return { ok: true, message: `Conseguido: lámpara portátil LED de ${m.powerW} W, base de madera (${m.massG} g) y puerto USB por ${euros(m.costEur)}.` };
}

type State = LampConfig & { checked: boolean };
const INITIAL: State = { cordless: false, led: false, woodBase: false, usb: false, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    cordless: s.cordless === true,
    led: s.led === true,
    woodBase: s.woodBase === true,
    usb: s.usb === true,
    checked: s.checked === true,
  };
};

function BrainstormScene({ beat }: { beat: number }) {
  const id = useTecId();

  const notes = [
    { x: 34, y: 46, label: "pinza", color: TPAL.blueprint },
    { x: 142, y: 46, label: "solar", color: TPAL.ok },
    { x: 34, y: 112, label: "plegable", color: TPAL.accent },
    { x: 142, y: 112, label: "cartón", color: TPAL.copperMid },
  ] as const;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Lluvia de ideas, bocetos rápidos y biomímesis">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Lluvia de ideas · cantidad y bocetos" />

      {/* Notas de ideas */}
      {notes.map((n) => (
        <g key={n.label}>
          <rect x={n.x} y={n.y} width={92} height={50} rx={6} fill="#ffffff" stroke={n.color} strokeWidth={1.3} />
          <line x1={q(n.x + 12)} x2={q(n.x + 80)} y1={q(n.y + 18)} y2={q(n.y + 18)} stroke={n.color} strokeWidth={2.2} strokeLinecap="round" />
          <text x={q(n.x + 46)} y={q(n.y + 38)} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink}>
            {n.label}
          </text>
        </g>
      ))}

      <Badge x={134} y={182} text="sin críticas al inicio" tone="blue" w={146} />

      {/* Bloque biomímesis */}
      <rect x={34} y={202} width={200} height={88} rx={8} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.3} />
      <Badge x={90} y={220} text="BIOMÍMESIS" tone="ok" w={92} />
      <text x={46} y={248} fontSize={11} fontWeight={700} fill={TPAL.ink}>
        inspirarse en la naturaleza
      </text>
      <text x={46} y={266} fontSize={10} fill={TPAL.muted}>
        velcro (bardana), alas, panal
      </text>

      {beat >= 1 && (
        <g>
          <ForceArrow x1={242} y1={120} x2={278} y2={120} color={TPAL.ok} width={2.2} />
          <rect x={282} y={46} width={170} height={244} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.4} />
          <Badge x={367} y={64} text="BOCETOS RÁPIDOS" tone="blue" w={132} />

          {/* Tres mini bocetos */}
          <rect x={300} y={84} width={134} height={56} rx={6} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1} />
          <polygon points="326,128 344,96 364,128" fill="none" stroke={TPAL.blueprintDark} strokeWidth={1.6} />
          <text x={398} y={116} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
            opción A
          </text>

          <rect x={300} y={152} width={134} height={56} rx={6} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1} />
          <path d="M324,196 v-24 h36 v24" fill="none" stroke={TPAL.accent} strokeWidth={1.6} />
          <text x={398} y={184} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
            opción B
          </text>

          <rect x={300} y={220} width={134} height={56} rx={6} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1} />
          <circle cx={342} cy={248} r={14} fill="none" stroke={TPAL.ok} strokeWidth={1.6} />
          <text x={398} y={252} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
            opción C
          </text>
        </g>
      )}
    </svg>
  );
}

const SCAMPER_DATA = [
  { key: "S", name: "Sustituir", ex: "Cambiar plástico por acero reutilizable", color: TPAL.blueprint },
  { key: "C", name: "Combinar", ex: "Unir botella y brújula en el tapón", color: TPAL.ok },
  { key: "A", name: "Adaptar", ex: "Gancho para colgarla de la mochila", color: TPAL.accent },
  { key: "M", name: "Modificar", ex: "Hacerla plegable para que ocupe la mitad", color: TPAL.copperMid },
  { key: "P", name: "Otro uso", ex: "Usarla como foco con la linterna del móvil", color: TPAL.water },
  { key: "E", name: "Eliminar", ex: "Quitar la funda exterior innecesaria", color: TPAL.warn },
  { key: "R", name: "Reordenar", ex: "Rosca ancha abajo para limpiarla mejor", color: TPAL.steelStroke },
] as const;

function ScamperExplorerScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [selected, setSelected] = useState(0);
  const item = SCAMPER_DATA[selected];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Explorador interactivo de las 7 preguntas SCAMPER">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="SCAMPER · siete preguntas para innovar" />

      {/* 7 botones S-C-A-M-P-E-R */}
      {SCAMPER_DATA.map((d, k) => (
        <ToggleChip
          key={d.key}
          x={26 + k * 62}
          y={38}
          w={54}
          h={28}
          label={d.key}
          active={selected === k}
          color={d.color}
          ariaLabel={`SCAMPER ${d.key}`}
          onClick={() => setSelected(k)}
        />
      ))}

      {/* Tarjeta central de objeto transformado */}
      <rect x={28} y={82} width={424} height={156} rx={10} fill="#ffffff" stroke={item.color} strokeWidth={1.6} />
      <Badge x={106} y={102} text={`${item.key} · ${item.name.toUpperCase()}`} tone="blue" w={132} />

      {/* Dibujo esquemático de la botella cambiando con cada letra */}
      <g>
        <rect x={64} y={128} width={64} height={90} rx={selected === 3 ? 18 : 8} fill={selected === 0 ? `url(#${id}-steel)` : TPAL.waterSoft} stroke={item.color} strokeWidth={1.8} />
        <rect x={78} y={118} width={36} height={10} rx={2} fill={item.color} />
        {selected === 1 && <circle cx={96} cy={123} r={5} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.4} />}
        {selected === 2 && <path d="M128,136 a10,10 0 0 1 0,24" fill="none" stroke={TPAL.accent} strokeWidth={2.4} />}
        {selected === 4 && <circle cx={96} cy={174} r={14} fill="#fde047" fillOpacity={0.75} stroke={TPAL.copperMid} strokeWidth={1.4} />}
        {selected === 5 && <line x1={54} y1={146} x2={138} y2={204} stroke={TPAL.warn} strokeWidth={2} strokeDasharray="4 3" />}
        {selected === 6 && <rect x={70} y={206} width={52} height={12} rx={2} fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={1} />}
      </g>

      <text x={158} y={154} fontSize={14} fontWeight={700} fill={item.color}>
        {item.name}
      </text>
      <text x={158} y={178} fontSize={12} fontWeight={600} fill={TPAL.ink}>
        {item.ex}
      </text>
      <text x={158} y={204} fontSize={10.5} fill={TPAL.muted}>
        {beat >= 1 ? "Pulsa cada letra para transformar el objeto base." : "Una pregunta distinta genera nuevas soluciones."}
      </text>

      <Badge x={240} y={272} text="Objeto de partida: botella escolar reutilizable" tone="neutral" w={290} />
    </svg>
  );
}

function LampChallengeScene({
  state,
  solved,
  onToggle,
}: {
  state: State;
  solved: boolean;
  onToggle: (field: keyof LampConfig) => void;
}) {
  const id = useTecId();
  const m = lampMetrics(state);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: rediseñar una lámpara con SCAMPER">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Laboratorio SCAMPER · rediseño de lámpara" />

      {/* Cable o batería */}
      {state.cordless ? (
        <g>
          <rect x={80} y={194} width={30} height={14} rx={3} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.3} />
          <text x={95} y={204} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={TPAL.ok}>
            BAT
          </text>
        </g>
      ) : (
        <path d="M98,200 q-42,6 -48,-24 t-20,-18" fill="none" stroke={TPAL.warn} strokeWidth={2.4} />
      )}

      {/* Base 2.5D: madera o hierro */}
      <IsoBlock
        x={108}
        y={192}
        w={104}
        h={20}
        dx={10}
        dy={-7}
        frontFill={state.woodBase ? `url(#${id}-wood)` : `url(#${id}-steel-dark)`}
        topFill={state.woodBase ? TPAL.woodLight : TPAL.steelMid}
        sideFill={state.woodBase ? TPAL.woodDark : TPAL.steelStroke}
        stroke={solved ? TPAL.ok : TPAL.ink}
        strokeWidth={1.4}
      />

      {/* Puerto USB integrado */}
      {state.usb && (
        <g>
          <rect x={176} y={197} width={22} height={10} rx={2} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.2} />
          <text x={187} y={205} textAnchor="middle" fontSize={7.5} fontWeight={700} fill={TPAL.blueprint}>
            USB
          </text>
        </g>
      )}

      {/* Brazo y pantalla */}
      <polyline points="154,185 138,118 192,82" fill="none" stroke={TPAL.steelStroke} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="184,74 220,92 198,118 174,94" fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.5} />

      {/* Bombilla 60 W vs LED 6 W */}
      <circle cx={206} cy={106} r={10} fill={state.led ? "#fef9c3" : "#fb923c"} stroke={state.led ? TPAL.ok : TPAL.warn} strokeWidth={1.6} />
      {state.led && <polygon points="196,118 226,144 176,144" fill="#fef08a" fillOpacity={0.35} />}

      {/* Telemetría derecha */}
      <rect x={258} y={38} width={196} height={174} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={1.3} />
      <text x={270} y={58} fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
        OBJETIVOS DEL REDISEÑO
      </text>
      <Badge x={356} y={84} text={`Portátil: ${state.cordless ? "sin cable ✓" : "con cable ✗"}`} tone={state.cordless ? "ok" : "warn"} w={168} />
      <Badge x={356} y={114} text={`Potencia: ${m.powerW} W (≤ 10 W)`} tone={m.powerW <= 10 ? "ok" : "warn"} w={168} />
      <Badge x={356} y={144} text={`Masa base: ${m.massG} g (≤ 500)`} tone={m.massG <= 500 ? "ok" : "warn"} w={168} />
      <Badge x={356} y={174} text={`USB: ${state.usb ? "incluido ✓" : "falta ✗"} · ${euros(m.costEur)}`} tone={state.usb && m.costEur <= 20 ? "ok" : "warn"} w={168} />

      {/* 4 botones SCAMPER abajo */}
      <SvgButton
        x={28}
        y={238}
        w={204}
        h={28}
        label={`cable: ${state.cordless ? "batería" : "con enchufe"}`}
        aria={`cable: ${state.cordless ? "sin cable (batería)" : "con cable"}`}
        onPress={() => onToggle("cordless")}
        color={TPAL.warn}
      />
      <SvgButton
        x={248}
        y={238}
        w={204}
        h={28}
        label={`luz: ${state.led ? "LED 6 W" : "bombilla 60 W"}`}
        aria={`luz: ${state.led ? "LED 6 W" : "bombilla 60 W"}`}
        onPress={() => onToggle("led")}
        color={TPAL.ok}
      />
      <SvgButton
        x={28}
        y={274}
        w={204}
        h={28}
        label={`base: ${state.woodBase ? "madera 450 g" : "hierro 950 g"}`}
        aria={`base: ${state.woodBase ? "madera 450 g" : "hierro 950 g"}`}
        onPress={() => onToggle("woodBase")}
        color={TPAL.copperMid}
      />
      <SvgButton
        x={248}
        y={274}
        w={204}
        h={28}
        label={`extra: ${state.usb ? "puerto USB" : "sin USB"}`}
        aria={`extra: ${state.usb ? "con puerto USB" : "sin USB"}`}
        onPress={() => onToggle("usb")}
        color={TPAL.blueprint}
      />
    </svg>
  );
}

export default function L02Scamper() {
  const [state, setState] = useNotebookState("tec2-02", INITIAL, validate);
  const result = state.checked ? checkLamp(state) : null;
  const solved = result?.ok === true;
  const toggle = (field: keyof LampConfig) => setState((s) => ({ ...s, [field]: !s[field], checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Lluvia de ideas y bocetos",
      beats: 2,
      tutor: {
        say: ["En la lluvia de ideas primero importa la cantidad; criticar demasiado pronto apaga las buenas soluciones."],
        doubts: [{ id: "dibujar", label: "¿Y si dibujo mal?", message: "Un boceto rápido solo necesita cuatro trazos y dos rótulos para que el equipo entienda la idea." }],
      },
    },
    {
      title: "Las 7 preguntas SCAMPER",
      beats: 2,
      tutor: {
        say: ["SCAMPER toma un objeto que ya existe y le aplica siete preguntas para mejorarlo."],
        doubts: [{ id: "todas", label: "¿Hay que usar las siete letras?", message: "No: pruebas todas para generar ideas y te quedas con las que mejor resuelven tus requisitos." }],
      },
    },
    {
      title: "Rediseña la lámpara con SCAMPER",
      done: solved,
      tutor: {
        say: ["Aplica Eliminar, Sustituir y Combinar para cumplir consumo, peso, movilidad y coste."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cambia a batería sin cable, bombilla LED de bajo consumo, base ligera de madera y puerto USB." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-02" title="Generar ideas: lluvia de ideas y SCAMPER" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; cantidad antes que selección">Lluvia de ideas y bocetos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En una lluvia de ideas el grupo anota todas las propuestas sin juzgar ninguna: incluso una idea loca puede inspirar otra útil.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>También ayuda la biomímesis (copiar soluciones de la naturaleza). Después, cada alternativa se dibuja en un boceto rápido para compararla.</p>
                  </Reveal>
                </div>
                <div>
                  <BrainstormScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; transformar un objeto">Las 7 preguntas SCAMPER</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>SCAMPER son siete preguntas: Sustituir, Combinar, Adaptar, Modificar, Poner en otro uso, Eliminar y Reordenar.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa cada inicial en la lámina superior para ver cómo transforma una misma botella escolar.</p>
                    <Note tone="blue">Innovar suele consistir en combinar o sustituir piezas conocidas con un propósito claro.</Note>
                  </Reveal>
                </div>
                <div>
                  <ScamperExplorerScene beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Rediseña la lámpara con SCAMPER</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Aplica SCAMPER a esta lámpara de escritorio para que sea portátil (sin cable), gaste ≤ 10 W, pese ≤ 500 g, incluya cargador USB y no pase de 20,00 €.</p>
                <p className="nb-caption">Pulsa los cuatro módulos SCAMPER para rediseñar cada parte del prototipo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <LampChallengeScene state={state} solved={solved} onToggle={toggle} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
