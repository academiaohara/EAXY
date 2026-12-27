"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Buzzer, CurrentFlow, Fuse, Motor, Switch, TechBattery, TechLamp } from "../tec1/circuitos";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 05 Electricidad · 7. Esquemas y medidas con polímetro. */

export function checkMultimeterSetup(voltPar: boolean, ampSer: boolean, ohmOff: boolean, highScale: boolean) {
  if (!voltPar) return { ok: false, message: "El voltímetro debe ir en paralelo con el componente para medir su diferencia de potencial." };
  if (!ampSer) return { ok: false, message: "El amperímetro debe ir en serie (abriendo el cable); en paralelo provoca un cortocircuito." };
  if (!ohmOff) return { ok: false, message: "Para medir resistencia con el óhmetro hay que desconectar siempre la alimentación del circuito." };
  if (!highScale) return { ok: false, message: "Empieza siempre por la escala más alta (20 V) y baja después si hace falta más precisión." };
  return { ok: true, message: "Conseguido: voltímetro en paralelo, amperímetro en serie, óhmetro sin pila y escala alta primero." };
}

type State = { voltPar: boolean; ampSer: boolean; ohmOff: boolean; highScale: boolean; checked: boolean };
const INITIAL: State = { voltPar: false, ampSer: false, ohmOff: false, highScale: false, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    voltPar: s.voltPar === true,
    ampSer: s.ampSer === true,
    ohmOff: s.ohmOff === true,
    highScale: s.highScale === true,
    checked: s.checked === true,
  };
};

function SymbolsGridScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Símbolos eléctricos normalizados en esquema">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Símbolos normalizados" />

      {/* Fila 1 */}
      <rect x={24} y={50} width={136} height={104} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
      <TechBattery x={92} y={96} />
      <text x={92} y={142} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        Pila (CC)
      </text>

      <rect x={172} y={50} width={136} height={104} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
      <Switch x={240} y={98} closed={false} />
      <text x={240} y={142} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        Interruptor
      </text>

      <rect x={320} y={50} width={136} height={104} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
      <TechLamp x={388} y={92} glow={0.35} />
      <text x={388} y={142} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        Bombilla
      </text>

      {/* Fila 2 */}
      <rect x={24} y={168} width={136} height={104} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
      <Motor x={92} y={210} on />
      <text x={92} y={258} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        Motor
      </text>

      <rect x={172} y={168} width={136} height={104} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
      <Buzzer x={240} y={216} on />
      <text x={240} y={258} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        Zumbador
      </text>

      <rect x={320} y={168} width={136} height={104} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
      <Fuse x={388} y={210} />
      <text x={388} y={258} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        Fusible
      </text>
    </svg>
  );
}

function MeterConnectionScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [mode, setMode] = useState<0 | 1 | 2>(0);
  const isShort = mode === 2;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Conexión correcta e incorrecta del voltímetro y del amperímetro">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Conexión del polímetro" />
      <Badge x={384} y={25} text={isShort ? "¡Cortocircuito!" : "Conexión segura"} tone={isShort ? "warn" : "ok"} w={132} />

      <rect x={26} y={50} width={428} height={184} rx={8} fill="#ffffff" stroke={isShort ? TPAL.warn : TPAL.ok} strokeWidth={1.5} />
      <CurrentFlow
        points={[
          [94, 118],
          [94, 84],
          [340, 84],
          [340, 194],
          [94, 194],
          [94, 152],
        ]}
        active
        short={isShort}
        phase={0.5}
      />
      <TechBattery x={94} y={136} label="9 V" />
      <TechLamp x={340} y={136} glow={isShort ? 0 : 0.7} label="L1" />

      {mode === 0 && (
        <g>
          <polyline points="340,98 408,98 408,174 340,174" fill="none" stroke={TPAL.ok} strokeWidth={2} />
          <circle cx={408} cy={136} r={15} fill="#ffffff" stroke={TPAL.ok} strokeWidth={2} />
          <text x={408} y={140.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TPAL.ok}>
            V
          </text>
          <text x={216} y={142} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ok}>
            Voltímetro en PARALELO con L1 ✓
          </text>
        </g>
      )}
      {mode === 1 && (
        <g>
          <circle cx={218} cy={84} r={15} fill="#ffffff" stroke={TPAL.ok} strokeWidth={2} />
          <text x={218} y={88.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TPAL.ok}>
            A
          </text>
          <text x={218} y={142} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ok}>
            Amperímetro en SERIE con el cable ✓
          </text>
        </g>
      )}
      {mode === 2 && (
        <g>
          <polyline points="340,98 408,98 408,174 340,174" fill="none" stroke={TPAL.warn} strokeWidth={2.5} />
          <circle cx={408} cy={136} r={15} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2} />
          <text x={408} y={140.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TPAL.warn}>
            A
          </text>
          <text x={216} y={142} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.warn}>
            Amperímetro en PARALELO: ¡funde fusible!
          </text>
        </g>
      )}

      {beat >= 1 && (
        <g>
          <ToggleChip x={28} y={254} w={132} h={28} label="V en paralelo" active={mode === 0} color={TPAL.ok} ariaLabel="Voltímetro en paralelo" onClick={() => setMode(0)} />
          <ToggleChip x={174} y={254} w={132} h={28} label="A en serie" active={mode === 1} color={TPAL.ok} ariaLabel="Amperímetro en serie" onClick={() => setMode(1)} />
          <ToggleChip x={320} y={254} w={132} h={28} label="A en paralelo (!)" active={mode === 2} color={TPAL.warn} ariaLabel="Amperímetro en paralelo peligro" onClick={() => setMode(2)} />
        </g>
      )}
    </svg>
  );
}

function OhmmeterAndScaleScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Regla del óhmetro sin alimentación y selección de escala de mayor a menor">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Óhmetro y selección de escala" />

      <rect x={24} y={54} width={210} height={218} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.5} />
      <Badge x={129} y={80} text="Medir resistencia (Ω)" tone="ok" w={164} />
      <text x={129} y={128} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ink}>
        1. Desconecta la pila
      </text>
      <text x={129} y={158} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
        2. Aísla el componente
      </text>
      <text x={129} y={188} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
        3. Pon las puntas en Ω
      </text>
      <text x={129} y={232} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.warn}>
        Nunca midas Ω con tensión
      </text>

      <rect x={246} y={54} width={210} height={218} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.5} />
      <Badge x={351} y={80} text="Escala desconocida" tone="blue" w={156} />
      <text x={351} y={128} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ink}>
        Empieza en escala alta
      </text>
      <text x={351} y={158} textAnchor="middle" fontSize={11} fill={TPAL.blueprintDark}>
        200 V → 20 V → 2 V
      </text>
      <text x={351} y={194} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        Si aparece «1» o «OL»,
      </text>
      <text x={351} y={214} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        sube la escala del selector
      </text>
    </svg>
  );
}

function MultimeterChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const okCount = [state.voltPar, state.ampSer, state.ohmOff, state.highScale].filter(Boolean).length;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: configurar correctamente los cuatro pasos de medida con el polímetro">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Protocolo de polímetro" />
      <Badge x={402} y={25} text={`${okCount}/4 correctas`} tone={okCount === 4 ? "ok" : "warn"} w={106} />

      <rect x={24} y={48} width={432} height={140} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <text x={42} y={76} fontSize={11} fontWeight={700} fill={state.voltPar ? TPAL.ok : TPAL.warn}>
        {`1. Voltímetro: ${state.voltPar ? "En paralelo ✓" : "En serie ✗"}`}
      </text>
      <text x={42} y={106} fontSize={11} fontWeight={700} fill={state.ampSer ? TPAL.ok : TPAL.warn}>
        {`2. Amperímetro: ${state.ampSer ? "En serie ✓" : "En paralelo (¡corto!) ✗"}`}
      </text>
      <text x={42} y={136} fontSize={11} fontWeight={700} fill={state.ohmOff ? TPAL.ok : TPAL.warn}>
        {`3. Óhmetro (Ω): ${state.ohmOff ? "Circuito sin pila ✓" : "Circuito encendido ✗"}`}
      </text>
      <text x={42} y={166} fontSize={11} fontWeight={700} fill={state.highScale ? TPAL.ok : TPAL.warn}>
        {`4. Escala inicial: ${state.highScale ? "Alta primero (20 V) ✓" : "Mínima (2 V) ✗"}`}
      </text>

      {/* 4 botones 2x2 limpios */}
      <SvgButton
        x={28}
        y={204}
        w={202}
        h={32}
        label={state.voltPar ? "V: paralelo" : "V: serie"}
        aria="Cambiar conexión del voltímetro"
        onPress={() => onSet({ voltPar: !state.voltPar })}
        color={state.voltPar ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={250}
        y={204}
        w={202}
        h={32}
        label={state.ampSer ? "A: serie" : "A: paralelo"}
        aria="Cambiar conexión del amperímetro"
        onPress={() => onSet({ ampSer: !state.ampSer })}
        color={state.ampSer ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={28}
        y={248}
        w={202}
        h={32}
        label={state.ohmOff ? "Ω: sin pila" : "Ω: con pila"}
        aria="Cambiar estado de alimentación para el óhmetro"
        onPress={() => onSet({ ohmOff: !state.ohmOff })}
        color={state.ohmOff ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={250}
        y={248}
        w={202}
        h={32}
        label={state.highScale ? "escala: 20 V (alta)" : "escala: 2 V (baja)"}
        aria="Cambiar escala inicial del polímetro"
        onPress={() => onSet({ highScale: !state.highScale })}
        color={state.highScale ? TPAL.ok : TPAL.blueprint}
      />
    </svg>
  );
}

export default function L37EsquemasPolimetro() {
  const [state, setState] = useNotebookState("tec2-37", INITIAL, validate);
  const result = state.checked ? checkMultimeterSetup(state.voltPar, state.ampSer, state.ohmOff, state.highScale) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Esquemas normalizados",
      beats: 1,
      tutor: {
        say: ["Los símbolos normalizados permiten leer cualquier circuito sin ambigüedades en cualquier país."],
        doubts: [{ id: "norma", label: "¿Por qué usar símbolos en vez de dibujos?", message: "Porque son más rápidos de trazar y evitan confusiones entre componentes parecidos." }],
      },
    },
    {
      title: "Voltímetro y amperímetro",
      beats: 2,
      tutor: {
        say: ["El voltímetro se conecta en paralelo y el amperímetro en serie. Invertirlo puede fundir el fusible del aparato."],
        doubts: [{ id: "corto", label: "¿Por qué el amperímetro hace corto en paralelo?", message: "Porque su resistencia interna es casi cero para no frenar la corriente que mide." }],
      },
    },
    {
      title: "Óhmetro y escalas",
      beats: 1,
      tutor: {
        say: ["Para medir ohmios apaga la fuente; para magnitudes desconocidas empieza siempre por la escala mayor."],
        doubts: [{ id: "ol", label: "¿Qué significa OL en la pantalla?", message: "Over Limit: el valor supera el máximo de la escala elegida." }],
      },
    },
    {
      title: "Prepara el polímetro sin averías",
      done: solved,
      tutor: {
        say: ["Ajusta los cuatro pasos del protocolo de medida antes de tocar el circuito real."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "V en paralelo, A en serie, Ω sin pila y escala inicial 20 V (alta)." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-37" title="Esquemas y medidas con polímetro" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; lenguaje eléctrico">Esquemas normalizados</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Antes de montar cables en el taller, representamos el circuito con símbolos normalizados y líneas ortogonales.</p>
                  <Note tone="blue">Cada símbolo indica la función eléctrica, no el aspecto externo.</Note>
                </div>
                <div>
                  <SymbolsGridScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; medida segura">Voltímetro y amperímetro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El polímetro mide tensión en paralelo e intensidad intercalándose en serie.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Compara las tres conexiones y observa qué pasa si colocas el amperímetro en paralelo.</p>
                  </Reveal>
                </div>
                <div>
                  <MeterConnectionScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; buenas prácticas">Óhmetro y escalas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>El óhmetro inyecta su propia señal débil para medir resistencia, por eso el circuito debe estar apagado.</p>
                </div>
                <div>
                  <OhmmeterAndScaleScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Prepara el polímetro sin averías</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Configura las cuatro decisiones del banco de medida para medir tensión, corriente y resistencia con seguridad.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <MultimeterChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
