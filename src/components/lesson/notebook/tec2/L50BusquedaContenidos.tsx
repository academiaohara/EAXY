"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 07 Digitalización · 4. Buscar, crear y compartir contenidos. */

export const LOGO_FMT_OPTS = ["JPEG", "PNG / SVG", "MP3"] as const;
export const JPEG_MB_OPTS = ["3 MB", "0,3 MB", "30 MB"] as const;

export function checkMediaConfig(logoIdx: number, jpegIdx: number, losslessPng: boolean) {
  if (logoIdx !== 1) {
    return { ok: false, message: "Un logotipo con transparencia y bordes nítidos necesita PNG o SVG (JPEG no tiene transparencia)." };
  }
  if (jpegIdx !== 1) {
    return { ok: false, message: "El 10 % de 3 MB son 3 · 0,10 = 0,3 MB." };
  }
  if (!losslessPng) {
    return { ok: false, message: "PNG comprime sin pérdida (conserva el original exacto), mientras que JPEG descarta detalles." };
  }
  return { ok: true, message: "Conseguido: PNG/SVG para logotipo transparente, JPEG al 10 % = 0,3 MB y PNG sin pérdida." };
}

type State = { logoIdx: number; jpegIdx: number; losslessPng: boolean; checked: boolean };
const INITIAL: State = { logoIdx: 0, jpegIdx: 0, losslessPng: false, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    logoIdx: inIdx(s.logoIdx, LOGO_FMT_OPTS.length) ? (s.logoIdx as number) : INITIAL.logoIdx,
    jpegIdx: inIdx(s.jpegIdx, JPEG_MB_OPTS.length) ? (s.jpegIdx as number) : INITIAL.jpegIdx,
    losslessPng: s.losslessPng === true,
    checked: s.checked === true,
  };
};

function SearchOperatorsScene() {
  const id = useTecId();
  const ops = [
    { op: "\"energía solar\"", desc: "Busca la frase exacta", tone: "blue" as const },
    { op: "arduino -tienda", desc: "Excluye páginas de compra", tone: "warn" as const },
    { op: "filetype:pdf", desc: "Filtra solo documentos PDF", tone: "ok" as const },
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Operadores de búsqueda para encontrar información fiable">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Buscar mejor y contrastar" />
      {ops.map((o, k) => {
        const y = 52 + k * 66;
        return (
          <g key={o.op}>
            <rect x={26} y={y} width={428} height={52} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
            <Badge x={112} y={y + 26} text={o.op} tone={o.tone} w={152} />
            <text x={204} y={y + 30} fontSize={11} fontWeight={600} fill={TPAL.ink}>
              {o.desc}
            </text>
          </g>
        );
      })}
      <Badge x={240} y={276} text="Comprueba siempre autor, fecha y fuentes antes de citar" tone="blue" w={354} />
    </svg>
  );
}

function ImageFormatsScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [fmt, setFmt] = useState<0 | 1 | 2>(0);
  const info = [
    { name: "BMP sin comprimir", size: "3,0 MB", loss: "Sin pérdida", note: "1000 × 1000 px × 3 bytes = 3 MB", tone: "warn" as const },
    { name: "JPEG (fotos)", size: "0,3 MB", loss: "Con pérdida", note: "≈ 10 % del tamaño original, sin transparencia", tone: "blue" as const },
    { name: "PNG / SVG (logos)", size: "0,8 MB / 12 KB", loss: "Sin pérdida", note: "Bordes nítidos y fondo transparente ✓", tone: "ok" as const },
  ][fmt];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación interactiva de tamaño y calidad entre BMP, JPEG y PNG/SVG">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Formatos de imagen" />
      <Badge x={392} y={25} text={info.size} tone={info.tone} w={118} />

      <rect x={26} y={50} width={428} height={184} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <text x={240} y={90} textAnchor="middle" fontSize={14} fontWeight={700} fill={TPAL.ink}>
        {info.name}
      </text>
      <Badge x={240} y={138} text={`${info.loss} · ${info.size}`} tone={info.tone} w={236} />
      <text x={240} y={194} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        {info.note}
      </text>

      {beat >= 1 && (
        <g>
          <ToggleChip x={28} y={254} w={132} h={28} label="BMP (3 MB)" active={fmt === 0} color={TPAL.warn} ariaLabel="Ver BMP" onClick={() => setFmt(0)} />
          <ToggleChip x={174} y={254} w={132} h={28} label="JPEG (0,3 MB)" active={fmt === 1} color={TPAL.blueprint} ariaLabel="Ver JPEG" onClick={() => setFmt(1)} />
          <ToggleChip x={320} y={254} w={132} h={28} label="PNG / SVG" active={fmt === 2} color={TPAL.ok} ariaLabel="Ver PNG y SVG" onClick={() => setFmt(2)} />
        </g>
      )}
    </svg>
  );
}

function CreativeCommonsScene() {
  const id = useTecId();
  const badges = [
    { code: "BY", text: "Reconocer siempre al autor", tone: "blue" as const },
    { code: "NC", text: "Sin uso comercial", tone: "warn" as const },
    { code: "SA", text: "Compartir igual (misma licencia)", tone: "ok" as const },
    { code: "ND", text: "Sin obras derivadas", tone: "accent" as const },
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Condiciones de las licencias Creative Commons">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Licencias Creative Commons" />
      {badges.map((b, k) => {
        const y = 52 + k * 58;
        return (
          <g key={b.code}>
            <rect x={26} y={y} width={428} height={46} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
            <Badge x={74} y={y + 23} text={b.code} tone={b.tone} w={64} />
            <text x={126} y={y + 27} fontSize={11.5} fontWeight={600} fill={TPAL.ink}>
              {b.text}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function MediaChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const ok1 = state.logoIdx === 1;
  const ok2 = state.jpegIdx === 1;
  const ok3 = state.losslessPng;
  const count = [ok1, ok2, ok3].filter(Boolean).length;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: elegir formatos de imagen adecuados y tamaño comprimido">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Selección de formatos" />
      <Badge x={402} y={25} text={`${count}/3 correctas`} tone={count === 3 ? "ok" : "warn"} w={106} />

      <rect x={24} y={48} width={432} height={164} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <text x={42} y={84} fontSize={11} fontWeight={700} fill={ok1 ? TPAL.ok : TPAL.warn}>
        {`1. Logotipo con fondo transparente:  ${LOGO_FMT_OPTS[state.logoIdx]} ${ok1 ? "✓" : "✗"}`}
      </text>
      <text x={42} y={124} fontSize={11} fontWeight={700} fill={ok2 ? TPAL.ok : TPAL.warn}>
        {`2. JPEG al 10 % de una foto de 3 MB:  ${JPEG_MB_OPTS[state.jpegIdx]} ${ok2 ? "✓" : "✗"}`}
      </text>
      <text x={42} y={164} fontSize={11} fontWeight={700} fill={ok3 ? TPAL.ok : TPAL.warn}>
        {`3. Compresión del formato PNG:  ${state.losslessPng ? "Sin pérdida ✓" : "Con pérdida ✗"}`}
      </text>

      <SvgButton
        x={24}
        y={230}
        w={136}
        h={32}
        label={`logo: ${LOGO_FMT_OPTS[state.logoIdx]}`}
        aria={`Cambiar formato del logotipo, actual ${LOGO_FMT_OPTS[state.logoIdx]}`}
        onPress={() => onSet({ logoIdx: (state.logoIdx + 1) % LOGO_FMT_OPTS.length })}
        color={ok1 ? TPAL.ok : TPAL.blueprint}
      />
      <SvgButton
        x={172}
        y={230}
        w={136}
        h={32}
        label={`JPEG: ${JPEG_MB_OPTS[state.jpegIdx]}`}
        aria={`Cambiar tamaño JPEG, actual ${JPEG_MB_OPTS[state.jpegIdx]}`}
        onPress={() => onSet({ jpegIdx: (state.jpegIdx + 1) % JPEG_MB_OPTS.length })}
        color={ok2 ? TPAL.ok : TPAL.blueprint}
      />
      <SvgButton
        x={320}
        y={230}
        w={136}
        h={32}
        label={state.losslessPng ? "PNG: sin pérdida" : "PNG: con pérdida"}
        aria="Cambiar tipo de compresión de PNG"
        onPress={() => onSet({ losslessPng: !state.losslessPng })}
        color={ok3 ? TPAL.ok : TPAL.warn}
      />

      <Badge x={240} y={290} text="Equilibra nitidez, transparencia y peso de archivo" tone="blue" w={336} />
    </svg>
  );
}

export default function L50BusquedaContenidos() {
  const [state, setState] = useNotebookState("tec2-50", INITIAL, validate);
  const result = state.checked ? checkMediaConfig(state.logoIdx, state.jpegIdx, state.losslessPng) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Buscar y contrastar fuentes",
      beats: 1,
      tutor: {
        say: ["Los operadores de búsqueda afinan resultados y contrastar autor y fecha evita usar información falsa."],
        doubts: [{ id: "ft", label: "¿Qué hace filetype:pdf?", message: "Muestra únicamente documentos en formato PDF." }],
      },
    },
    {
      title: "Formatos y compresión",
      beats: 2,
      tutor: {
        say: ["JPEG comprime fotos con pérdida; PNG y SVG conservan bordes nítidos y admiten transparencia."],
        doubts: [{ id: "svg", label: "¿Por qué SVG no se pixela?", message: "Porque guarda ecuaciones vectoriales en vez de una cuadrícula fija de píxeles." }],
      },
    },
    {
      title: "Licencias Creative Commons",
      beats: 1,
      tutor: {
        say: ["Antes de reutilizar imágenes o música de internet, revisa qué permite su licencia Creative Commons."],
        doubts: [{ id: "by", label: "¿Qué obliga BY?", message: "A citar siempre a la persona autora de la obra original." }],
      },
    },
    {
      title: "Elige los formatos adecuados",
      done: solved,
      tutor: {
        say: ["Selecciona el formato ideal para un logotipo transparente, el tamaño JPEG al 10 % y el tipo de compresión de PNG."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "PNG / SVG para logotipo, 0,3 MB para el JPEG y PNG sin pérdida." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-50" title="Buscar, crear y compartir contenidos" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; búsqueda crítica">Buscar y contrastar fuentes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Usar comillas, exclusiones y filtros por tipo de archivo encuentra información técnica mucho más rápido.</p>
                  <Note tone="blue">Comprueba siempre quién firma el contenido y cuándo se publicó.</Note>
                </div>
                <div>
                  <SearchOperatorsScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; calidad frente a peso">Formatos y compresión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una imagen sin comprimir ocupa megabytes; elegir bien el formato ahorra espacio sin perder lo importante.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Compara BMP, JPEG y PNG/SVG para la misma imagen de 1000 × 1000 píxeles.</p>
                  </Reveal>
                </div>
                <div>
                  <ImageFormatsScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; derechos de autor">Licencias Creative Commons</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Las licencias Creative Commons permiten compartir obras indicando de forma clara sus condiciones de uso.</p>
                </div>
                <div>
                  <CreativeCommonsScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Elige los formatos adecuados</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Configura las tres decisiones de formato y compresión para publicar gráficos y fotografías en un proyecto web.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <MediaChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
