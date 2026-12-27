"use client";

import { useState, type KeyboardEvent } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, ForceArrow, TPAL, TecDefs, ToggleChip, q, useLiveClock, useTecId } from "./dibujo-tec";
import { SvgButton } from "./robot";

/** Tecnología 1.º ESO · 10 Comunicación y difusión de ideas · 4. Documentar y difundir un proyecto con herramientas digitales. */

/** Reto: diapositiva legible desde el fondo del aula (letra de 28 pt o más), con contraste alto y sin que se salga el texto. */
export const TEXTS = [
  { name: "párrafo completo", words: 150 },
  { name: "ideas clave", words: 30 },
] as const;
export const INKS = [
  { name: "gris claro", color: "#c9c9c9" },
  { name: "gris medio", color: "#8a8a8a" },
  { name: "negro", color: "#1f1f1f" },
] as const;
export const MIN_SIZE = 28;
/** Caja de texto de la diapositiva, en puntos. */
const BOX = { w: 300, h: 160 };
export const perLine = (size: number) => Math.floor(BOX.w / (size * 1.25));
export const lines = (size: number) => Math.floor(BOX.h / (size * 1.2));
export const capacity = (size: number) => perLine(size) * lines(size);

type State = { size: number; text: number; ink: number; checked: boolean };
const INITIAL: State = { size: 16, text: 0, ink: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const size = typeof s.size === "number" && s.size >= 12 && s.size <= 40 && s.size % 4 === 0 ? s.size : INITIAL.size;
  return { size, text: s.text === 0 || s.text === 1 ? s.text : INITIAL.text, ink: s.ink === 0 || s.ink === 1 || s.ink === 2 ? s.ink : INITIAL.ink, checked: s.checked === true };
};

export function checkSlide(size: number, text: number, ink: number) {
  const words = TEXTS[text].words;
  const cap = capacity(size);
  if (size < MIN_SIZE) return { ok: false, message: `Con letra de ${size} pt no se lee desde el fondo del aula: hacen falta al menos ${MIN_SIZE} pt.` };
  if (words > cap) return { ok: false, message: `Con ${size} pt caben ${cap} palabras y el texto tiene ${words}: se sale de la diapositiva.` };
  if (ink !== 2) return { ok: false, message: `Letra ${INKS[ink].name} sobre blanco: el contraste es bajo y con el proyector apenas se ve.` };
  return { ok: true, message: `Conseguido: ${words} palabras en negro a ${size} pt. Caben ${cap}, y se lee desde el fondo.` };
}

function DocsScene({ beat }: { beat: number }) {
  const id = useTecId();

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Partes de la documentación de un proyecto">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Documentación del proyecto" />

      {/* 1. Memoria técnica */}
      <g>
        <rect x={28} y={38} width={196} height={114} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
        <Badge x={94} y={54} text="MEMORIA TÉCNICA" tone="blue" w={116} />
        <rect x={42} y={70} width={52} height={64} rx={4} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.1} />
        <rect x={48} y={78} width={22} height={18} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={0.9} />
        <line x1={48} x2={86} y1={104} y2={104} stroke={TPAL.blueprint} strokeWidth={1.2} />
        <line x1={48} x2={82} y1={112} y2={112} stroke={TPAL.muted} strokeWidth={1.1} />
        <line x1={48} x2={78} y1={120} y2={120} stroke={TPAL.muted} strokeWidth={1.1} />
        <text x={106} y={90} fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
          planos y cálculo
        </text>
        <text x={106} y={108} fontSize={10.5} fill={TPAL.muted}>
          materiales, pasos
        </text>
        <text x={106} y={123} fontSize={10.5} fill={TPAL.muted}>
          y presupuesto
        </text>
      </g>

      {/* 2. Presentación */}
      <g>
        <rect x={256} y={38} width={196} height={114} rx={8} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.3} />
        <Badge x={318} y={54} text="PRESENTACIÓN" tone="accent" w={106} />
        <rect x={270} y={70} width={72} height={50} rx={4} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.1} />
        <rect x={278} y={84} width={12} height={26} fill={TPAL.accent} fillOpacity={0.7} />
        <rect x={294} y={78} width={12} height={32} fill={TPAL.blueprint} fillOpacity={0.7} />
        <rect x={310} y={92} width={12} height={18} fill={TPAL.ok} fillOpacity={0.7} />
        <text x={352} y={92} fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
          exposición
        </text>
        <text x={352} y={110} fontSize={10.5} fill={TPAL.muted}>
          ideas clave para
        </text>
        <text x={352} y={125} fontSize={10.5} fill={TPAL.muted}>
          el público
        </text>
      </g>

      {beat >= 1 && (
        <>
          <ForceArrow x1={226} y1={95} x2={252} y2={95} color={TPAL.muted} width={1.8} />
          <ForceArrow x1={126} y1={154} x2={126} y2={176} color={TPAL.muted} width={1.8} />
          <ForceArrow x1={354} y1={154} x2={354} y2={176} color={TPAL.muted} width={1.8} />

          {/* 3. Vídeo y fotos */}
          <g>
            <rect x={28} y={180} width={196} height={116} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.3} />
            <Badge x={88} y={196} text="VÍDEO Y FOTOS" tone="warn" w={104} />
            <rect x={42} y={214} width={168} height={36} rx={5} fill={TPAL.panel} stroke={TPAL.panelBorder} strokeWidth={1} />
            {[0, 1, 2].map((k) => (
              <rect key={k} x={48 + k * 54} y={220} width={48} height={24} rx={3} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1} />
            ))}
            <polygon points="122,226 122,238 132,232" fill={TPAL.warn} />
            <text x={126} y={272} textAnchor="middle" fontSize={11} fontWeight={600} fill={TPAL.ink}>
              muestra el montaje real
            </text>
          </g>

          {/* 4. Blog o web */}
          <g>
            <rect x={256} y={180} width={196} height={116} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.3} />
            <Badge x={312} y={196} text="BLOG O WEB" tone="ok" w={96} />
            <rect x={270} y={214} width={168} height={46} rx={5} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.1} />
            <rect x={270} y={214} width={168} height={12} rx={3} fill={TPAL.okSoft} />
            <circle cx={278} cy={220} r={2} fill={TPAL.warn} />
            <circle cx={285} cy={220} r={2} fill={TPAL.copperMid} />
            <circle cx={292} cy={220} r={2} fill={TPAL.ok} />
            <line x1={280} x2={380} y1={236} y2={236} stroke={TPAL.ink} strokeWidth={1.4} />
            <line x1={280} x2={420} y1={246} y2={246} stroke={TPAL.muted} strokeWidth={1.1} />
            <text x={354} y={278} textAnchor="middle" fontSize={11} fontWeight={600} fill={TPAL.ink}>
              publicar y compartir
            </text>
          </g>
        </>
      )}
    </svg>
  );
}

function ToolsScene({ beat }: { beat: number }) {
  const id = useTecId();
  const t = useLiveClock(beat >= 1, 1);
  const pulse = (t * 0.65) % 1;
  const px = q(220 + pulse * 46);

  const apps = [
    { name: "textos", sub: "memoria", y: 40, color: TPAL.blueprint },
    { name: "hoja de cálculo", sub: "presupuesto", y: 106, color: TPAL.ok },
    { name: "presentación", sub: "exponer", y: 172, color: TPAL.accent },
    { name: "editor de vídeo", sub: "el proceso", y: 238, color: TPAL.warn },
  ] as const;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Herramientas para crear y para publicar">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Flujo digital · crear y colaborar" />

      {apps.map((a, idx) => (
        <g key={a.name}>
          <rect x={26} y={a.y} width={190} height={54} rx={8} fill="#ffffff" stroke={a.color} strokeWidth={1.3} />
          <rect x={36} y={a.y + 11} width={30} height={32} rx={5} fill={`${a.color}1c`} stroke={a.color} strokeWidth={1.1} />
          {idx === 0 && (
            <>
              <line x1={42} x2={60} y1={a.y + 21} y2={a.y + 21} stroke={a.color} strokeWidth={1.4} />
              <line x1={42} x2={56} y1={a.y + 29} y2={a.y + 29} stroke={a.color} strokeWidth={1.4} />
            </>
          )}
          {idx === 1 && (
            <>
              <line x1={41} x2={61} y1={a.y + 27} y2={a.y + 27} stroke={a.color} strokeWidth={1} />
              <line x1={51} x2={51} y1={a.y + 16} y2={a.y + 38} stroke={a.color} strokeWidth={1} />
            </>
          )}
          {idx === 2 && <rect x={42} y={a.y + 20} width={18} height={14} rx={2} fill={a.color} fillOpacity={0.5} />}
          {idx === 3 && <polygon points={`46,${a.y + 20} 46,${a.y + 34} 58,${a.y + 27}`} fill={a.color} />}
          <text x={76} y={a.y + 24} fontSize={12} fontWeight={700} fill={a.color}>
            {a.name}
          </text>
          <text x={76} y={a.y + 40} fontSize={10.5} fill={TPAL.muted}>
            {a.sub}
          </text>
        </g>
      ))}

      {beat >= 1 && (
        <g>
          {/* Enlaces animados hacia la nube y el blog */}
          <line x1={218} y1={104} x2={268} y2={104} stroke={TPAL.ok} strokeWidth={1.6} strokeDasharray="4 3" />
          <line x1={218} y1={226} x2={268} y2={226} stroke={TPAL.blueprint} strokeWidth={1.6} strokeDasharray="4 3" />
          <circle cx={px} cy={104} r={4} fill={TPAL.ok} />
          <circle cx={px} cy={226} r={4} fill={TPAL.blueprint} />

          {/* Nube compartida */}
          <rect x={270} y={56} width={182} height={96} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.5} />
          <Badge x={346} y={76} text="NUBE COMPARTIDA" tone="ok" w={128} />
          <text x={361} y={102} textAnchor="middle" fontSize={11} fontWeight={600} fill={TPAL.ink}>
            trabajo colaborativo
          </text>
          <Badge x={318} y={128} text="edición" tone="blue" w={68} />
          <Badge x={400} y={128} text="lectura" tone="neutral" w={68} />

          {/* Blog del proyecto */}
          <rect x={270} y={178} width={182} height={96} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.5} />
          <Badge x={346} y={198} text="BLOG DEL PROYECTO" tone="blue" w={132} />
          <text x={361} y={228} textAnchor="middle" fontSize={11} fontWeight={600} fill={TPAL.ink}>
            publicar para el aula
          </text>
          <Badge x={361} y={252} text="enlace público" tone="ok" w={106} />
        </g>
      )}
    </svg>
  );
}

function AccessibilityScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [screenReader, setScreenReader] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Contraste bajo frente a contraste alto y accesibilidad">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Accesibilidad · diseño inclusivo" />

      {/* Comparativa de contraste */}
      <g>
        <rect x={26} y={36} width={206} height={84} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.3} />
        <Badge x={80} y={52} text="1,6:1 ✗" tone="warn" w={66} />
        <text x={129} y={88} textAnchor="middle" fontSize={16} fontWeight={700} fill="#cfcfcf">
          contraste bajo
        </text>
        <text x={129} y={108} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
          ilegible con proyector
        </text>
      </g>

      <g>
        <rect x={248} y={36} width={206} height={84} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.4} />
        <Badge x={302} y={52} text="16,5:1 ✓" tone="ok" w={72} />
        <text x={351} y={88} textAnchor="middle" fontSize={18} fontWeight={700} fill="#1f1f1f">
          contraste alto
        </text>
        <text x={351} y={108} textAnchor="middle" fontSize={9.5} fill={TPAL.ok}>
          lectura cómoda para todos
        </text>
      </g>

      {beat >= 1 && (
        <g>
          {/* Toggle lector de pantalla */}
          <ToggleChip
            x={132}
            y={132}
            w={216}
            h={24}
            label={screenReader ? "Ocultar etiquetas del lector" : "Simular lector de pantalla"}
            active={screenReader}
            color={TPAL.blueprint}
            ariaLabel="Simular lector de pantalla"
            onClick={() => setScreenReader((v) => !v)}
          />

          {/* 3 tarjetas */}
          <rect x={26} y={168} width={136} height={116} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
          <Badge x={94} y={186} text="texto alternativo" tone="blue" w={116} />
          <rect x={54} y={204} width={80} height={42} rx={4} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1} />
          <polygon points="62,240 82,220 96,232 108,218 126,240" fill={TPAL.blueprint} fillOpacity={0.35} />
          <text x={94} y={266} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
            describe imágenes
          </text>
          {screenReader && <Badge x={94} y={226} text='alt="grúa 2D"' tone="accent" w={88} />}

          <rect x={172} y={168} width={136} height={116} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.3} />
          <Badge x={240} y={186} text="subtítulos" tone="ok" w={92} />
          <rect x={200} y={204} width={80} height={42} rx={4} fill="#1e293b" />
          <rect x={210} y={232} width={60} height={8} rx={2} fill="#ffffff" />
          <text x={240} y={266} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
            para vídeos y audio
          </text>
          {screenReader && <Badge x={240} y={226} text="[CC] activado" tone="ok" w={88} />}

          <rect x={318} y={168} width={136} height={116} rx={8} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.3} />
          <Badge x={386} y={186} text="estructura real" tone="accent" w={108} />
          <line x1={340} x2={412} y1={212} y2={212} stroke={TPAL.accent} strokeWidth={2.6} />
          <circle cx={344} cy={228} r={2.2} fill={TPAL.ink} />
          <line x1={352} x2={424} y1={228} y2={228} stroke={TPAL.muted} strokeWidth={1.4} />
          <circle cx={344} cy={240} r={2.2} fill={TPAL.ink} />
          <line x1={352} x2={416} y1={240} y2={240} stroke={TPAL.muted} strokeWidth={1.4} />
          <text x={386} y={266} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
            títulos y listas
          </text>
          {screenReader && <Badge x={386} y={226} text="<h1> y <ul>" tone="blue" w={84} />}
        </g>
      )}
    </svg>
  );
}

function SlideChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const words = TEXTS[state.text].words;
  const cap = capacity(state.size);
  const per = perLine(state.size);
  const fit = lines(state.size);
  const need = Math.ceil(words / per);
  const shownLines = Math.min(need, fit);
  const overflow = Math.max(0, words - per * fit);
  /** La diapositiva se dibuja a escala 1 pt = 1 px, con la caja de texto centrada en (90, 52). */
  const SX = 90;
  const SY = 58;
  const changeSize = (next: number) => {
    const clamped = Math.max(12, Math.min(40, Math.round(next / 4) * 4));
    if (clamped !== state.size) onSet({ size: clamped });
  };
  const onSizeKey = (e: KeyboardEvent<SVGGElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      e.stopPropagation();
      changeSize(state.size + 4);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      e.stopPropagation();
      changeSize(state.size - 4);
    } else if (e.key === "Home") {
      e.preventDefault();
      e.stopPropagation();
      changeSize(12);
    } else if (e.key === "End") {
      e.preventDefault();
      e.stopPropagation();
      changeSize(40);
    }
  };

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: tamaño, cantidad y color del texto de una diapositiva">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Proyector de aula · legibilidad" />

      <Badge x={312} y={25} text={`${words}/${cap} pal.`} tone={words <= cap ? "ok" : "warn"} w={86} />
      <Badge x={408} y={25} text={`${state.size} pt`} tone={state.size >= MIN_SIZE ? "ok" : "warn"} w={66} />

      {/* Pantalla de proyección */}
      <rect x={SX - 14} y={SY - 20} width={BOX.w + 28} height={BOX.h + 24} rx={6} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.ink} strokeWidth={solved ? 2.2 : 1.4} />
      <text x={SX} y={SY - 5} fontSize={12} fill={TPAL.ink} fontWeight={700}>
        Nuestro proyecto: la grúa
      </text>
      <line x1={SX - 14} x2={SX + BOX.w + 14} y1={SY + 2} y2={SY + 2} stroke={TPAL.panelBorder} strokeWidth={0.9} />

      {Array.from({ length: shownLines }, (_, line) => {
        const count = line === shownLines - 1 && need <= fit ? words - per * line : per;
        return Array.from({ length: count }, (_, k) => (
          <rect
            key={`${line}-${k}`}
            x={q(SX + k * state.size * 1.25)}
            y={q(SY + 10 + line * state.size * 1.2)}
            width={q(state.size * 1.25 - state.size * 0.3)}
            height={q(state.size * 0.55)}
            rx={2}
            fill={INKS[state.ink].color}
          />
        ));
      })}

      {overflow > 0 && <Badge x={SX + BOX.w - 64} y={SY + BOX.h + 4} text={`+${overflow} palabras no caben`} tone="warn" w={154} />}

      <SvgButton x={36} y={236} w={196} h={26} label={`texto: ${TEXTS[state.text].name}`} aria={`texto: ${TEXTS[state.text].name}`} onPress={() => onSet({ text: (state.text + 1) % 2 })} color={TPAL.accent} />
      <SvgButton x={248} y={236} w={196} h={26} label={`color: ${INKS[state.ink].name}`} aria={`color: ${INKS[state.ink].name}`} onPress={() => onSet({ ink: (state.ink + 1) % 3 })} color={TPAL.copperMid} />

      {/* Barra de control de tamaño de letra */}
      <g>
        <rect x={64} y={271} width={352} height={32} rx={9} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
        <g
          role="button"
          tabIndex={state.size > 12 ? 0 : -1}
          aria-label="Reducir tamaño de letra 4 pt"
          aria-disabled={state.size <= 12}
          data-notebook-interactive="true"
          style={{ cursor: state.size > 12 ? "pointer" : "default", opacity: state.size > 12 ? 1 : 0.45 }}
          onClick={(e) => {
            e.stopPropagation();
            if (state.size > 12) changeSize(state.size - 4);
          }}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && state.size > 12) {
              e.preventDefault();
              e.stopPropagation();
              changeSize(state.size - 4);
            }
          }}
        >
          <rect x={70} y={275} width={76} height={24} rx={6} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
          <text x={108} y={291} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.blueprintDark} pointerEvents="none">
            − 4 pt
          </text>
        </g>

        <g
          role="button"
          tabIndex={0}
          aria-label={`letra: ${state.size} pt`}
          data-notebook-interactive="true"
          style={{ cursor: "ew-resize" }}
          onKeyDown={onSizeKey}
        >
          <rect
            x={154}
            y={275}
            width={172}
            height={24}
            rx={6}
            fill={state.size >= MIN_SIZE && words <= cap ? TPAL.okSoft : TPAL.blueprintSoft}
            stroke={state.size >= MIN_SIZE && words <= cap ? TPAL.ok : TPAL.blueprint}
            strokeWidth={1.3}
          />
          <text x={240} y={291} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
            {`letra: ${state.size} pt`}
          </text>
        </g>

        <g
          role="button"
          tabIndex={state.size < 40 ? 0 : -1}
          aria-label="Aumentar tamaño de letra 4 pt"
          aria-disabled={state.size >= 40}
          data-notebook-interactive="true"
          style={{ cursor: state.size < 40 ? "pointer" : "default", opacity: state.size < 40 ? 1 : 0.45 }}
          onClick={(e) => {
            e.stopPropagation();
            if (state.size < 40) changeSize(state.size + 4);
          }}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && state.size < 40) {
              e.preventDefault();
              e.stopPropagation();
              changeSize(state.size + 4);
            }
          }}
        >
          <rect x={334} y={275} width={76} height={24} rx={6} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
          <text x={372} y={291} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.blueprintDark} pointerEvents="none">
            + 4 pt
          </text>
        </g>
      </g>
    </svg>
  );
}

export default function L69Documentar() {
  const [state, setState] = useNotebookState("tec1-69", INITIAL, validate);
  const result = state.checked ? checkSlide(state.size, state.text, state.ink) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "La documentación de un proyecto",
      beats: 2,
      tutor: {
        say: ["Un proyecto que no se documenta no se puede repetir, mejorar ni enseñar."],
        doubts: [{ id: "memoria", label: "¿Qué lleva la memoria técnica?", message: "El problema, la solución elegida, planos, materiales, presupuesto, los pasos y las conclusiones." }],
      },
    },
    {
      title: "Herramientas digitales",
      beats: 2,
      tutor: {
        say: ["Cada herramienta resuelve un tipo de tarea."],
        doubts: [{ id: "permisos", label: "¿Edición o solo lectura?", message: "Edición para el grupo que trabaja; solo lectura para quien solo tiene que verlo." }],
      },
    },
    {
      title: "Documentos accesibles",
      beats: 2,
      tutor: {
        say: ["Un documento accesible lo puede usar cualquiera, también quien ve mal o no oye."],
        doubts: [{ id: "alt", label: "¿Qué es el texto alternativo?", message: "Una descripción breve de la imagen que lee en voz alta el lector de pantalla." }],
      },
    },
    {
      title: "Una diapositiva que se lea",
      done: solved,
      tutor: {
        say: ["Una diapositiva se lee desde lejos: pocas palabras, letra grande y buen contraste."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Con el párrafo completo no hay tamaño legible que quepa. Quédate con las ideas clave." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-69" title="Documentar y difundir un proyecto con herramientas digitales" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; memoria, presentación y publicación">La documentación de un proyecto</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La memoria técnica recoge el problema, la solución, los planos, los materiales, el presupuesto y los pasos. La presentación lo resume para explicarlo ante un público.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un vídeo o una galería de fotos muestra el proceso, y un blog o un sitio web permite publicarlo y compartirlo.</p>
                  </Reveal>
                </div>
                <div>
                  <DocsScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; crear, publicar y colaborar">Herramientas digitales</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Para crear: procesador de textos para la memoria, hoja de cálculo para el presupuesto, presentaciones para exponer, editor de vídeo y CAD para los planos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para colaborar y publicar: documentos compartidos en la nube, la plataforma del centro y blogs, con permisos de edición o solo de lectura.</p>
                  </Reveal>
                </div>
                <div>
                  <ToolsScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; que lo pueda usar cualquiera">Documentos accesibles</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Contraste alto entre texto y fondo, letra grande y una tipografía sencilla.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Texto alternativo en las imágenes, subtítulos en los vídeos, y títulos y listas de verdad, no solo negrita, para que el lector de pantalla entienda la estructura.</p>
                    <Note tone="blue">Lo que es accesible para unos resulta más cómodo para todos.</Note>
                  </Reveal>
                </div>
                <div>
                  <AccessibilityScene beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Una diapositiva que se lea</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La diapositiva se proyecta en el aula. Haz que se lea desde la última fila, con al menos 28 pt, y que el texto no se salga.</p>
                <p className="nb-caption">Ajusta el tamaño de letra y pulsa los botones para cambiar el texto y su color. Cada barra es una palabra.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <SlideChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
