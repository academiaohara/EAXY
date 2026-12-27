"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { CurrentFlow, TechBattery } from "../tec1/circuitos";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, q, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 05 Electricidad · 1. Magnitudes eléctricas y corriente. */

export const LED_SOURCES = [
  { id: "ca", label: "CA 5 V", isDC: false },
  { id: "cc", label: "CC 5 V", isDC: true },
] as const;

export const LED_RESISTORS = [50, 150, 500] as const;
export const LED_VF = 2;

export const ledCurrentMa = (resIdx: number) => Math.round(((5 - LED_VF) / LED_RESISTORS[resIdx]) * 1000);

export function checkLedConfig(srcIdx: number, resIdx: number, unitOk: boolean) {
  const src = LED_SOURCES[srcIdx];
  const r = LED_RESISTORS[resIdx];
  const iMa = ledCurrentMa(resIdx);
  if (!src.isDC) {
    return { ok: false, message: "Un LED necesita corriente continua (CC) polarizada: cambia el generador a CC 5 V." };
  }
  if (!unitOk) {
    return { ok: false, message: "20 mA equivalen a 0,02 A (divides entre 1000). Selecciona la escala correcta." };
  }
  if (iMa > 20) {
    return { ok: false, message: `Con ${r} Ω circulan ${iMa} mA (> 20 mA): el LED se sobrecalienta. Sube la resistencia.` };
  }
  if (iMa < 20) {
    return { ok: false, message: `Con ${r} Ω solo circulan ${iMa} mA (< 20 mA): brilla demasiado poco. Ajusta a 150 Ω.` };
  }
  return { ok: true, message: "Conseguido: en CC 5 V con R = 150 Ω circulan 20 mA = 0,02 A y el LED luce seguro." };
}

type State = { srcIdx: number; resIdx: number; unitOk: boolean; checked: boolean };
const INITIAL: State = { srcIdx: 0, resIdx: 0, unitOk: false, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    srcIdx: inIdx(s.srcIdx, LED_SOURCES.length) ? (s.srcIdx as number) : INITIAL.srcIdx,
    resIdx: inIdx(s.resIdx, LED_RESISTORS.length) ? (s.resIdx as number) : INITIAL.resIdx,
    unitOk: s.unitOk === true,
    checked: s.checked === true,
  };
};

function MagnitudesOverviewScene() {
  const id = useTecId();
  const cards = [
    { sym: "V", name: "Tensión (voltio, V)", desc: "Empuje eléctrico entre dos puntos", tone: "warn" as const },
    { sym: "I", name: "Intensidad (amperio, A)", desc: "Carga que pasa cada segundo", tone: "blue" as const },
    { sym: "R", name: "Resistencia (ohmio, Ω)", desc: "Oposición al paso de corriente", tone: "ok" as const },
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Las tres magnitudes eléctricas: tensión, intensidad y resistencia">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Tensión, intensidad y resistencia" />
      {cards.map((c, idx) => {
        const y = 52 + idx * 82;
        return (
          <g key={c.sym}>
            <rect x={28} y={y} width={424} height={66} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
            <Badge x={70} y={y + 33} text={c.sym} tone={c.tone} w={52} />
            <text x={114} y={y + 27} fontSize={12.5} fontWeight={700} fill={TPAL.ink}>
              {c.name}
            </text>
            <text x={114} y={y + 49} fontSize={10.5} fill={TPAL.muted}>
              {c.desc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function HydraulicAnalogyScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [narrow, setNarrow] = useState(false);
  const pipeH = narrow ? 16 : 34;
  const flowW = narrow ? 1.8 : 3.4;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Analogía hidráulica entre altura de agua, caudal y estrechamiento">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Analogía hidráulica" />
      <Badge x={386} y={25} text={narrow ? "R alta · I baja" : "R baja · I alta"} tone={narrow ? "warn" : "ok"} w={132} />

      <rect x={26} y={52} width={428} height={192} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      {/* Depósito izquierdo (altura = V) */}
      <rect x={52} y={76} width={70} height={124} rx={5} fill="#e0f2fe" stroke={TPAL.blueprint} strokeWidth={1.8} />
      <rect x={54} y={96} width={66} height={102} rx={3} fill="#38bdf8" fillOpacity={0.35} />
      <text x={87} y={138} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.blueprintDark}>
        Altura
      </text>
      <text x={87} y={155} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.warn}>
        ≡ V (voltios)
      </text>

      {/* Tubería central con estrechamiento (R) */}
      <rect x={122} y={q(166 - pipeH / 2)} width={210} height={pipeH} fill="#e0f2fe" stroke={TPAL.blueprintDark} strokeWidth={1.7} />
      {narrow && (
        <g>
          <rect x={200} y={134} width={54} height={24} rx={3} fill={TPAL.steelLight} stroke={TPAL.steelDark} strokeWidth={1.3} />
          <rect x={200} y={174} width={54} height={24} rx={3} fill={TPAL.steelLight} stroke={TPAL.steelDark} strokeWidth={1.3} />
        </g>
      )}
      <CurrentFlow points={[[126, 166], [330, 166]]} active phase={0.4} width={flowW} color={TPAL.blueprint} />
      <text x={227} y={118} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={narrow ? TPAL.warn : TPAL.ok}>
        {narrow ? "Estrechamiento ≡ R alta" : "Paso libre ≡ R baja"}
      </text>
      <text x={227} y={220} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
        {narrow ? "Caudal reducido ≡ menor I" : "Caudal amplio ≡ mayor I"}
      </text>

      {/* Depósito receptor derecho */}
      <rect x={332} y={142} width={96} height={58} rx={5} fill="#f8fafc" stroke={TPAL.blueprint} strokeWidth={1.6} />
      <rect x={334} y={narrow ? 178 : 162} width={92} height={narrow ? 20 : 36} rx={3} fill="#38bdf8" fillOpacity={0.35} />
      <text x={380} y={128} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.blueprintDark}>
        Caudal ≡ I (A)
      </text>

      {beat >= 1 && (
        <ToggleChip
          x={124}
          y={264}
          w={232}
          h={28}
          label={narrow ? "Abrir paso (bajar R)" : "Estrechar tubería (subir R)"}
          active={narrow}
          color={TPAL.warn}
          ariaLabel="Alternar estrechamiento de la tubería"
          onClick={() => setNarrow((v) => !v)}
        />
      )}
    </svg>
  );
}

function DcVsAcScene() {
  const id = useTecId();
  const sinePts = Array.from({ length: 41 }, (_, k) => {
    const x = 268 + k * 4.2;
    const y = 166 - Math.sin((k / 40) * Math.PI * 4) * 34;
    return `${q(x)},${q(y)}`;
  }).join(" ");

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación entre corriente continua CC y corriente alterna CA">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Continua (CC) frente a alterna (CA)" />

      {/* Panel CC */}
      <rect x={24} y={56} width={210} height={224} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.5} />
      <Badge x={129} y={80} text="CC · Pilas y baterías" tone="ok" w={156} />
      <line x1={44} y1={166} x2={214} y2={166} stroke={TPAL.steelDark} strokeWidth={1.2} />
      <line x1={44} y1={116} x2={44} y2={214} stroke={TPAL.steelDark} strokeWidth={1.2} />
      <line x1={46} y1={134} x2={210} y2={134} stroke={TPAL.ok} strokeWidth={2.8} strokeLinecap="round" />
      <text x={129} y={124} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ok}>
        Tensión constante (+5 V)
      </text>
      <text x={129} y={244} textAnchor="middle" fontSize={10} fill={TPAL.ink}>
        Un solo sentido de giro
      </text>
      <text x={129} y={262} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
        Móviles, LEDs, placas electrónicas
      </text>

      {/* Panel CA */}
      <rect x={246} y={56} width={210} height={224} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.5} />
      <Badge x={351} y={80} text="CA · Red doméstica" tone="blue" w={156} />
      <line x1={266} y1={166} x2={436} y2={166} stroke={TPAL.steelDark} strokeWidth={1.2} />
      <line x1={266} y1={116} x2={266} y2={214} stroke={TPAL.steelDark} strokeWidth={1.2} />
      <polyline points={sinePts} fill="none" stroke={TPAL.blueprint} strokeWidth={2.5} strokeLinecap="round" />
      <text x={351} y={124} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.blueprintDark}>
        Cambia de sentido (50 Hz)
      </text>
      <text x={351} y={244} textAnchor="middle" fontSize={10} fill={TPAL.ink}>
        230 V eficaces en enchufes
      </text>
      <text x={351} y={262} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
        Fácil de transformar y transportar
      </text>
    </svg>
  );
}

function LedChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const src = LED_SOURCES[state.srcIdx];
  const r = LED_RESISTORS[state.resIdx];
  const iMa = ledCurrentMa(state.resIdx);
  const iA = iMa / 1000;
  const safeCurrent = src.isDC && iMa === 20;
  const overCurrent = src.isDC && iMa > 20;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: configurar fuente CC, resistencia y escala para un LED de 20 mA">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Circuito LED · 20 mA" />
      <Badge x={316} y={25} text={src.label} tone={src.isDC ? "ok" : "warn"} w={74} />
      <Badge x={412} y={25} text={`I = ${iMa} mA`} tone={safeCurrent ? "ok" : overCurrent ? "warn" : "blue"} w={96} />

      {/* Esquema del circuito */}
      <rect x={24} y={48} width={250} height={170} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <CurrentFlow
        points={[
          [78, 118],
          [78, 84],
          [228, 84],
          [228, 184],
          [78, 184],
          [78, 146],
        ]}
        active={src.isDC}
        short={overCurrent}
        phase={0.5}
      />
      {src.isDC ? (
        <TechBattery x={78} y={132} label="5 V" />
      ) : (
        <g>
          <circle cx={78} cy={132} r={16} fill="#ffffff" stroke={TPAL.warn} strokeWidth={2} />
          <path d="M68,132 Q73,122 78,132 T88,132" fill="none" stroke={TPAL.warn} strokeWidth={2} />
          <text x={54} y={136} textAnchor="end" fontSize={10.5} fontWeight={700} fill={TPAL.warn}>
            CA
          </text>
        </g>
      )}
      {/* Resistencia arriba */}
      <rect x={128} y={76} width={52} height={16} rx={3} fill={TPAL.steelLight} stroke={TPAL.ink} strokeWidth={1.7} />
      <text x={154} y={68} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        {`${r} Ω`}
      </text>
      {/* Diodo LED derecha */}
      <g>
        {safeCurrent && <circle cx={228} cy={134} r={20} fill="#22c55e" fillOpacity={0.22} />}
        {overCurrent && <circle cx={228} cy={134} r={20} fill={TPAL.warn} fillOpacity={0.22} />}
        <polygon points="218,124 238,124 228,144" fill={safeCurrent ? TPAL.ok : overCurrent ? TPAL.warn : TPAL.steelLight} stroke={TPAL.ink} strokeWidth={1.6} />
        <line x1={216} y1={144} x2={240} y2={144} stroke={TPAL.ink} strokeWidth={2.2} />
        <text x={228} y={166} textAnchor="middle" fontSize={10} fontWeight={700} fill={safeCurrent ? TPAL.ok : overCurrent ? TPAL.warn : TPAL.muted}>
          {overCurrent ? "Quema" : safeCurrent ? "LED OK" : "LED"}
        </text>
      </g>

      {/* Panel de lectura */}
      <rect x={286} y={48} width={170} height={170} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <text x={300} y={74} fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
        LECTURA EN BENCH
      </text>
      <text x={300} y={102} fontSize={11} fill={TPAL.ink}>
        {`Tipo: ${src.isDC ? "Continua (CC)" : "Alterna (CA)"}`}
      </text>
      <text x={300} y={128} fontSize={11} fill={TPAL.ink}>
        {`I = ${iMa} mA = ${num(iA)} A`}
      </text>
      <text x={300} y={154} fontSize={11} fill={state.unitOk ? TPAL.ok : TPAL.warn} fontWeight={700}>
        {state.unitOk ? "20 mA = 0,02 A ✓" : "20 mA = 0,2 A ✗"}
      </text>
      <text x={300} y={196} fontSize={9.5} fill={TPAL.muted}>
        meta: CC · 20 mA · 0,02 A
      </text>

      {/* Controles táctiles */}
      <SvgButton
        x={24}
        y={234}
        w={136}
        h={30}
        label={`fuente: ${src.label}`}
        aria={`Cambiar fuente, actual ${src.label}`}
        onPress={() => onSet({ srcIdx: (state.srcIdx + 1) % LED_SOURCES.length })}
        color={src.isDC ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={172}
        y={234}
        w={136}
        h={30}
        label={`R: ${r} Ω`}
        aria={`Cambiar resistencia, actual ${r} ohmios`}
        onPress={() => onSet({ resIdx: (state.resIdx + 1) % LED_RESISTORS.length })}
        color={iMa === 20 ? TPAL.ok : TPAL.blueprint}
      />
      <SvgButton
        x={320}
        y={234}
        w={136}
        h={30}
        label={state.unitOk ? "20 mA = 0,02 A" : "20 mA = 0,2 A"}
        aria="Cambiar conversión de 20 mA a amperios"
        onPress={() => onSet({ unitOk: !state.unitOk })}
        color={state.unitOk ? TPAL.ok : TPAL.warn}
      />

      <Badge x={240} y={290} text="LED seguro: CC 5 V, R = 150 Ω y 20 mA = 0,02 A" tone="blue" w={336} />
    </svg>
  );
}

export default function L31Magnitudes() {
  const [state, setState] = useNotebookState("tec2-31", INITIAL, validate);
  const result = state.checked ? checkLedConfig(state.srcIdx, state.resIdx, state.unitOk) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Tensión, intensidad y resistencia",
      beats: 1,
      tutor: {
        say: ["Tensión (V) empuja, intensidad (A) mide el caudal de carga y resistencia (Ω) frena el paso."],
        doubts: [{ id: "ma", label: "¿Cuántos amperios son 20 mA?", message: "Divide entre 1000: 20 mA = 0,02 A." }],
      },
    },
    {
      title: "La analogía hidráulica",
      beats: 2,
      tutor: {
        say: ["Piensa en agua: altura equivale a voltios, caudal a amperios y un estrechamiento a ohmios."],
        doubts: [{ id: "masr", label: "¿Qué pasa si sube la resistencia?", message: "Con la misma tensión, el caudal de corriente disminuye." }],
      },
    },
    {
      title: "Corriente continua y alterna",
      beats: 1,
      tutor: {
        say: ["Las pilas dan corriente continua (CC) en un solo sentido; el enchufe da alterna (CA) a 50 Hz."],
        doubts: [{ id: "hz", label: "¿Qué significa 50 Hz?", message: "La corriente completa 50 ciclos completos cada segundo." }],
      },
    },
    {
      title: "Configura el circuito LED",
      done: solved,
      tutor: {
        say: ["Alimenta el LED en CC 5 V, elige la resistencia para 20 mA y marca su equivalencia en amperios."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cambia a CC 5 V, selecciona 150 Ω y marca 20 mA = 0,02 A." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-31" title="Magnitudes eléctricas y corriente" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; unidades del SI">Tensión, intensidad y resistencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Todo circuito eléctrico se describe con tres magnitudes: tensión (V), intensidad (I) y resistencia (R).</p>
                  <Note tone="blue">En electrónica se usan mucho los miliamperios: 1 A = 1000 mA.</Note>
                </div>
                <div>
                  <MagnitudesOverviewScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; intuición física">La analogía hidráulica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La tensión actúa como la altura del depósito de agua; la intensidad es el caudal que recorre el tubo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa el botón para estrechar la tubería y ver cómo aumenta la resistencia y cae el caudal.</p>
                  </Reveal>
                </div>
                <div>
                  <HydraulicAnalogyScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; tipos de corriente">Corriente continua y alterna</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>La corriente continua mantiene polaridad constante; la alterna invierte su sentido periódicamente.</p>
                  <Note tone="blue">Los cargadores convierten la CA de la pared en CC de baja tensión.</Note>
                </div>
                <div>
                  <DcVsAcScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Configura el circuito LED</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Prepara el banco de pruebas para que el LED reciba exactamente 20 mA en corriente continua y selecciona la conversión correcta a amperios.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <LedChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
