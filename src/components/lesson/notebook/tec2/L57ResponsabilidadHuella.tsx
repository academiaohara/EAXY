"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 08 Tecnología sostenible · 5. Responsabilidad tecnológica y huella digital. */

export const DATA_KWH_OPTS = ["3 kWh", "9 kWh", "18 kWh"] as const;

export function checkDigitalResponsibility(kwhIdx: number, raeePoint: boolean, smartVideo: boolean) {
  if (kwhIdx !== 1) {
    return { ok: false, message: "2 h/día × 30 días × 3 GB/h = 180 GB; a 0,05 kWh/GB salen 180 · 0,05 = 9 kWh." };
  }
  if (!raeePoint) {
    return { ok: false, message: "Los residuos electrónicos (RAEE) contienen sustancias tóxicas y metales valiosos: van siempre al punto limpio." };
  }
  if (!smartVideo) {
    return { ok: false, message: "Ajustar la calidad de vídeo a la pantalla y usar Wi-Fi reduce drásticamente el consumo energético de red." };
  }
  return { ok: true, message: "Conseguido: 180 GB = 9 kWh, gestión RAEE en punto limpio y uso eficiente de vídeo y Wi-Fi." };
}

type State = { kwhIdx: number; raeePoint: boolean; smartVideo: boolean; checked: boolean };
const INITIAL: State = { kwhIdx: 0, raeePoint: false, smartVideo: false, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    kwhIdx: inIdx(s.kwhIdx, DATA_KWH_OPTS.length) ? (s.kwhIdx as number) : INITIAL.kwhIdx,
    raeePoint: s.raeePoint === true,
    smartVideo: s.smartVideo === true,
    checked: s.checked === true,
  };
};

function ResponsibilityPillarsScene() {
  const id = useTecId();
  const pillars = [
    { name: "Consumo responsable", desc: "Distinguir necesidad de deseo y alargar la vida útil", tone: "ok" as const },
    { name: "Huella digital", desc: "Servidores, redes y vídeos consumen electricidad real", tone: "blue" as const },
    { name: "Residuos RAEE", desc: "Aparatos rotos al punto limpio, nunca a la basura", tone: "warn" as const },
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres pilares de la responsabilidad tecnológica">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Uso responsable de la tecnología" />
      {pillars.map((p, k) => {
        const y = 54 + k * 80;
        return (
          <g key={p.name}>
            <rect x={26} y={y} width={428} height={64} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
            <Badge x={108} y={y + 32} text={p.name} tone={p.tone} w={146} />
            <text x={196} y={y + 36} fontSize={10.5} fill={TPAL.ink}>
              {p.desc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function VideoFootprintScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [sd, setSd] = useState(false);
  const gb = sd ? 42 : 180;
  const kwh = sd ? "2,1 kWh" : "9 kWh";

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación de datos y energía entre ver vídeo en HD o calidad adecuada a móvil">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Huella del vídeo · 2 h/día" />
      <Badge x={392} y={25} text={`${gb} GB/mes`} tone={sd ? "ok" : "warn"} w={118} />

      <rect x={26} y={50} width={428} height={184} rx={8} fill="#ffffff" stroke={sd ? TPAL.ok : TPAL.warn} strokeWidth={1.5} />
      <text x={240} y={88} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TPAL.ink}>
        {sd ? "Calidad ajustada a móvil (0,7 GB/h)" : "Alta definición HD constante (3 GB/h)"}
      </text>
      <Badge x={144} y={142} text={`Datos: ${gb} GB`} tone={sd ? "ok" : "warn"} w={152} />
      <Badge x={336} y={142} text={`Red: ${kwh}`} tone={sd ? "ok" : "warn"} w={152} />
      <text x={240} y={200} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        {sd ? "En pantalla pequeña apenas notas diferencia y ahorras > 75 % de red" : "2 h × 30 días × 3 GB = 180 GB → 180 × 0,05 = 9 kWh"}
      </text>

      {beat >= 1 && (
        <ToggleChip
          x={108}
          y={254}
          w={264}
          h={28}
          label={sd ? "Volver a HD (180 GB)" : "Ajustar calidad a pantalla (42 GB)"}
          active={sd}
          color={TPAL.ok}
          ariaLabel="Alternar calidad de vídeo entre HD y ajustada"
          onClick={() => setSd((v) => !v)}
        />
      )}
    </svg>
  );
}

function RaeeScene() {
  const id = useTecId();
  const tips = [
    "• Repara, actualiza o dona equipos antes de sustituirlos",
    "• Lleva móviles y pilas sin arreglo al punto limpio o tienda",
    "• Borra archivos duplicados en la nube que ya no usas",
    "• Desconecta cargadores y regletas cuando no trabajan",
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Hábitos sostenibles con dispositivos electrónicos y RAEE">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Hábitos digitales sostenibles" />

      <rect x={26} y={52} width={428} height={224} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.4} />
      {tips.map((t, k) => (
        <text key={t} x={44} y={96 + k * 42} fontSize={11.5} fontWeight={600} fill={TPAL.ink}>
          {t}
        </text>
      ))}
    </svg>
  );
}

function ResponsibilityChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const ok1 = state.kwhIdx === 1;
  const count = [ok1, state.raeePoint, state.smartVideo].filter(Boolean).length;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: calcular energía de 180 GB y configurar hábitos digitales responsables">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Plan digital responsable" />
      <Badge x={402} y={25} text={`${count}/3 correctas`} tone={count === 3 ? "ok" : "warn"} w={106} />

      <rect x={24} y={48} width={432} height={164} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <text x={42} y={84} fontSize={11} fontWeight={700} fill={ok1 ? TPAL.ok : TPAL.warn}>
        {`1. Energía de 180 GB (0,05 kWh/GB):  ${DATA_KWH_OPTS[state.kwhIdx]} ${ok1 ? "✓" : "✗"}`}
      </text>
      <text x={42} y={124} fontSize={11} fontWeight={700} fill={state.raeePoint ? TPAL.ok : TPAL.warn}>
        {`2. Móvil roto sin arreglo (RAEE):  ${state.raeePoint ? "Punto limpio o tienda ✓" : "Basura común ✗"}`}
      </text>
      <text x={42} y={164} fontSize={11} fontWeight={700} fill={state.smartVideo ? TPAL.ok : TPAL.warn}>
        {`3. Vídeo en móvil:  ${state.smartVideo ? "Calidad ajustada + Wi-Fi ✓" : "4K con datos móviles ✗"}`}
      </text>

      <SvgButton
        x={24}
        y={230}
        w={136}
        h={32}
        label={`180 GB: ${DATA_KWH_OPTS[state.kwhIdx]}`}
        aria={`Cambiar energía de 180 GB, actual ${DATA_KWH_OPTS[state.kwhIdx]}`}
        onPress={() => onSet({ kwhIdx: (state.kwhIdx + 1) % DATA_KWH_OPTS.length })}
        color={ok1 ? TPAL.ok : TPAL.blueprint}
      />
      <SvgButton
        x={172}
        y={230}
        w={136}
        h={32}
        label={state.raeePoint ? "RAEE: punto limpio" : "RAEE: basura"}
        aria="Cambiar destino de residuo electrónico"
        onPress={() => onSet({ raeePoint: !state.raeePoint })}
        color={state.raeePoint ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={320}
        y={230}
        w={136}
        h={32}
        label={state.smartVideo ? "vídeo: Wi-Fi + SD" : "vídeo: 4K datos"}
        aria="Cambiar hábito de consumo de vídeo"
        onPress={() => onSet({ smartVideo: !state.smartVideo })}
        color={state.smartVideo ? TPAL.ok : TPAL.warn}
      />

      <Badge x={240} y={290} text="180 · 0,05 = 9 kWh · recicla RAEE y ajusta calidad de vídeo" tone="blue" w={364} />
    </svg>
  );
}

export default function L57ResponsabilidadHuella() {
  const [state, setState] = useNotebookState("tec2-57", INITIAL, validate);
  const result = state.checked ? checkDigitalResponsibility(state.kwhIdx, state.raeePoint, state.smartVideo) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Responsabilidad tecnológica",
      beats: 1,
      tutor: {
        say: ["Usar la tecnología con responsabilidad une consumo consciente, cuidado de la huella digital y respeto ético."],
        doubts: [{ id: "nube", label: "¿La nube contamina?", message: "Los centros de datos consumen mucha electricidad y refrigeración: lo digital también tiene huella física." }],
      },
    },
    {
      title: "La huella del vídeo en red",
      beats: 2,
      tutor: {
        say: ["El vídeo en alta definición mueve decenas de gigabytes al mes; ajustar la calidad a la pantalla ahorra energía."],
        doubts: [{ id: "wifi", label: "¿Por qué Wi-Fi gasta menos que 4G/5G?", message: "Transmitir por redes celulares requiere más energía por gigabyte que una red Wi-Fi fija." }],
      },
    },
    {
      title: "Residuos electrónicos y hábitos",
      beats: 1,
      tutor: {
        say: ["Los RAEE contienen metales valiosos y sustancias tóxicas: llévalos siempre al punto limpio o a una tienda que los recoja."],
        doubts: [{ id: "tienda", label: "¿Las tiendas recogen aparatos viejos?", message: "Sí, están obligadas a recoger pequeños aparatos electrónicos para reciclarlos." }],
      },
    },
    {
      title: "Activa tu plan digital sostenible",
      done: solved,
      tutor: {
        say: ["Calcula el consumo energético de 180 GB al mes y elige el destino correcto para los RAEE y el vídeo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "180 · 0,05 = 9 kWh, RAEE al punto limpio y vídeo ajustado con Wi-Fi." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-57" title="Responsabilidad tecnológica y huella digital" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; tecnología y sociedad">Responsabilidad tecnológica</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Cada decisión digital y de consumo tiene un impacto real en energía, materiales y personas.</p>
                  <Note tone="blue">Lo «inmaterial» de internet vive en servidores físicos que consumen electricidad.</Note>
                </div>
                <div>
                  <ResponsibilityPillarsScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; datos y energía">La huella del vídeo en red</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Ver 2 horas diarias de vídeo en HD mueve 180 GB al mes entre servidores y antenas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Ajusta la calidad a la pantalla y observa cuánto bajan los datos y los kWh.</p>
                  </Reveal>
                </div>
                <div>
                  <VideoFootprintScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; gestión de RAEE">Residuos electrónicos y hábitos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Alargar la vida de los equipos y reciclar los RAEE evita contaminación y recupera cobre, oro y litio.</p>
                </div>
                <div>
                  <RaeeScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Activa tu plan digital sostenible</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Configura el cálculo energético mensual y los dos hábitos responsables con tus dispositivos.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <ResponsibilityChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
