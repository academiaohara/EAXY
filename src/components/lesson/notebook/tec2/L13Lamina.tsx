"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, DimLine, TPAL, TecDefs, ToggleChip, q, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 02 Dibujo técnico y diseño digital · 7. Documentación gráfica de un proyecto. */

export const SHEET_SCALES = [2, 5, 10] as const;
export const PART_MM = 150;
export const sheetLengthMm = (scaleIdx: number) => PART_MM / SHEET_SCALES[scaleIdx];

export function checkDrawingSheet(titleBlockOk: boolean, scaleIdx: number, dimsOn: boolean, bomOn: boolean) {
  const mm = sheetLengthMm(scaleIdx);
  if (!titleBlockOk) return { ok: false, message: "El cajetín debe ir siempre en la esquina inferior derecha de la lámina." };
  if (SHEET_SCALES[scaleIdx] !== 5) {
    return { ok: false, message: `A escala 1:${SHEET_SCALES[scaleIdx]} la pieza de 150 mm mide ${num(mm)} mm en papel; la lámina pide 1:5 (30 mm).` };
  }
  if (!dimsOn) return { ok: false, message: "Sin cotas ni ejes visibles no se puede fabricar la pieza." };
  if (!bomOn) return { ok: false, message: "Falta la lista de piezas (cantidad, nombre y material) para completar la documentación." };
  return { ok: true, message: "Conseguido: cajetín abajo a la derecha, escala 1:5 (30 mm en papel), cotas y ejes visibles y lista de piezas incluida." };
}

type State = { titleBlockOk: boolean; scaleIdx: number; dimsOn: boolean; bomOn: boolean; checked: boolean };
const INITIAL: State = { titleBlockOk: false, scaleIdx: 0, dimsOn: false, bomOn: false, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const scaleIdx = typeof s.scaleIdx === "number" && s.scaleIdx >= 0 && s.scaleIdx < SHEET_SCALES.length ? s.scaleIdx : INITIAL.scaleIdx;
  return {
    titleBlockOk: s.titleBlockOk === true,
    scaleIdx,
    dimsOn: s.dimsOn === true,
    bomOn: s.bomOn === true,
    checked: s.checked === true,
  };
};

function DocTypesScene() {
  const id = useTecId();
  const docs = [
    { name: "Plano de conjunto", desc: "cómo queda el objeto montado", color: TPAL.blueprint },
    { name: "Plano de despiece", desc: "vistas y cotas de cada pieza", color: TPAL.ok },
    { name: "Lista de piezas", desc: "cantidad, nombre y material", color: TPAL.accent },
    { name: "Esquemas", desc: "conexiones eléctricas o mecánicas", color: TPAL.warn },
  ] as const;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Documentos gráficos de un proyecto técnico">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Documentación gráfica" />
      {docs.map((d, k) => {
        const y = 48 + k * 62;
        return (
          <g key={d.name}>
            <rect x={28} y={y} width={424} height={50} rx={8} fill="#ffffff" stroke={d.color} strokeWidth={1.3} />
            <Badge x={112} y={y + 25} text={d.name} tone={k === 0 ? "blue" : k === 1 ? "ok" : k === 2 ? "accent" : "warn"} w={138} />
            <text x={200} y={y + 29} fontSize={11} fill={TPAL.ink}>
              {d.desc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function TitleBlockScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [showFields, setShowFields] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Anatomía del cajetín en la esquina inferior derecha">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="El cajetín · esquina inferior derecha" />

      <rect x={44} y={50} width={392} height={198} rx={4} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={1.6} />
      <text x={118} y={136} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
        ZONA DE DIBUJO (vistas y cotas)
      </text>

      {/* Cajetín */}
      <rect x={228} y={176} width={200} height={64} fill={showFields ? TPAL.okSoft : TPAL.blueprintSoft} stroke={showFields ? TPAL.ok : TPAL.blueprint} strokeWidth={1.8} />
      <line x1={228} x2={428} y1={198} y2={198} stroke={TPAL.steelStroke} strokeWidth={1} />
      <line x1={228} x2={428} y1={220} y2={220} stroke={TPAL.steelStroke} strokeWidth={1} />
      <line x1={338} x2={338} y1={198} y2={240} stroke={TPAL.steelStroke} strokeWidth={1} />
      <text x={328} y={191} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TPAL.ink}>
        {showFields ? "TÍTULO: Soporte grúa" : "TÍTULO"}
      </text>
      <text x={283} y={213} textAnchor="middle" fontSize={8.5} fill={TPAL.ink}>
        {showFields ? "Autor: 2.º ESO" : "AUTOR"}
      </text>
      <text x={383} y={213} textAnchor="middle" fontSize={8.5} fill={TPAL.ink}>
        {showFields ? "E 1:5 · A4" : "ESCALA / A4"}
      </text>
      <text x={283} y={234} textAnchor="middle" fontSize={8.5} fill={TPAL.ink}>
        {showFields ? "Uds: mm" : "UNIDADES"}
      </text>
      <text x={383} y={234} textAnchor="middle" fontSize={8.5} fill={TPAL.ink}>
        {showFields ? "Plano n.º 02" : "FECHA / N.º"}
      </text>

      {beat >= 1 && (
        <ToggleChip
          x={142}
          y={264}
          w={196}
          h={26}
          label="Ver ejemplo rellenado"
          active={showFields}
          color={TPAL.ok}
          ariaLabel="Ver ejemplo rellenado"
          onClick={() => setShowFields((v) => !v)}
        />
      )}
    </svg>
  );
}

function SheetScaleExampleScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cálculo de la medida en papel con escala 1:5">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Escala en el cajetín · 1:5" />

      <rect x={36} y={70} width={408} height={154} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.4} />
      <rect x={92} y={118} width={296} height={30} rx={3} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.8} />
      <DimLine x1={92} y1={148} x2={388} y2={148} label="150 mm reales ÷ 5 = 30 mm en papel" offset={22} color={TPAL.ok} />
      <text x={240} y={98} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink}>
        La cota escrita sigue siendo 150
      </text>
      <Badge x={240} y={266} text="Escala 1:5 en cajetín · cota real 150 en el dibujo" tone="ok" w={310} />
    </svg>
  );
}

function SheetChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const d = SHEET_SCALES[state.scaleIdx];
  const mm = sheetLengthMm(state.scaleIdx);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: completar una lámina técnica A4 normalizada">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Lámina A4 · entrega final" />

      <Badge x={312} y={25} text={`E 1:${d} (${num(mm)} mm)`} tone={d === 5 ? "ok" : "blue"} w={106} />
      <Badge x={422} y={25} text={solved ? "completa ✓" : "incompleta"} tone={solved ? "ok" : "warn"} w={86} />

      {/* Folio A4 */}
      <rect x={44} y={46} width={392} height={172} rx={4} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.steelStroke} strokeWidth={solved ? 2 : 1.5} />

      {/* Pieza centrada */}
      <rect x={q(188 - Math.min(mm, 90) / 2)} y={108} width={q(Math.min(mm * 1.4, 120))} height={44} fill={TPAL.blueprintSoft} stroke={TPAL.blueprintDark} strokeWidth={1.7} />
      {state.dimsOn && (
        <g>
          <line x1={q(188 - Math.min(mm * 1.4, 120) / 2 - 12)} x2={q(188 + Math.min(mm * 1.4, 120) / 2 + 12)} y1={130} y2={130} stroke={TPAL.ok} strokeWidth={1.1} strokeDasharray="6 3 2 3" />
          <DimLine x1={q(188 - Math.min(mm * 1.4, 120) / 2)} y1={152} x2={q(188 + Math.min(mm * 1.4, 120) / 2)} y2={152} label="150" offset={16} color={TPAL.ok} />
        </g>
      )}

      {/* Cajetín: arriba izquierda (mal) vs abajo derecha (bien) */}
      {state.titleBlockOk ? (
        <g>
          <rect x={302} y={176} width={126} height={36} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.6} />
          <text x={365} y={198} textAnchor="middle" fontSize={9} fontWeight={700} fill={TPAL.ok}>
            {`CAJETÍN · E 1:${d}`}
          </text>
        </g>
      ) : (
        <g>
          <rect x={52} y={54} width={126} height={32} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.6} />
          <text x={115} y={74} textAnchor="middle" fontSize={9} fontWeight={700} fill={TPAL.warn}>
            {`CAJETÍN (mal sitio)`}
          </text>
        </g>
      )}

      {/* Lista de piezas */}
      {state.bomOn ? (
        <g>
          <rect x={302} y={54} width={126} height={58} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.4} />
          <text x={365} y={72} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={TPAL.accent}>
            LISTA DE PIEZAS
          </text>
          <text x={312} y={88} fontSize={8} fill={TPAL.ink}>
            1× Base · aluminio
          </text>
          <text x={312} y={102} fontSize={8} fill={TPAL.ink}>
            4× Tornillo · acero
          </text>
        </g>
      ) : (
        <text x={365} y={84} textAnchor="middle" fontSize={9} fill={TPAL.muted}>
          (falta lista de piezas)
        </text>
      )}

      {/* 4 botones 2×2 */}
      <SvgButton x={28} y={232} w={204} h={28} label={`cajetín: ${state.titleBlockOk ? "abajo der." : "arriba izq."}`} aria={`cajetín: ${state.titleBlockOk ? "abajo der." : "arriba izq."}`} onPress={() => onSet({ titleBlockOk: !state.titleBlockOk })} color={state.titleBlockOk ? TPAL.ok : TPAL.warn} />
      <SvgButton x={248} y={232} w={204} h={28} label={`escala: 1:${d}`} aria={`escala: 1:${d}`} onPress={() => onSet({ scaleIdx: (state.scaleIdx + 1) % SHEET_SCALES.length })} color={d === 5 ? TPAL.ok : TPAL.blueprint} />
      <SvgButton x={28} y={268} w={204} h={28} label={`cotas y ejes: ${state.dimsOn ? "visibles" : "ocultos"}`} aria={`cotas y ejes: ${state.dimsOn ? "visibles" : "ocultos"}`} onPress={() => onSet({ dimsOn: !state.dimsOn })} color={state.dimsOn ? TPAL.ok : TPAL.warn} />
      <SvgButton x={248} y={268} w={204} h={28} label={`lista piezas: ${state.bomOn ? "incluida" : "falta"}`} aria={`lista piezas: ${state.bomOn ? "incluida" : "falta"}`} onPress={() => onSet({ bomOn: !state.bomOn })} color={state.bomOn ? TPAL.ok : TPAL.warn} />
    </svg>
  );
}

export default function L13Lamina() {
  const [state, setState] = useNotebookState("tec2-13", INITIAL, validate);
  const result = state.checked ? checkDrawingSheet(state.titleBlockOk, state.scaleIdx, state.dimsOn, state.bomOn) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Conjunto, despiece y lista",
      beats: 1,
      tutor: {
        say: ["La documentación gráfica reúne todo lo necesario para fabricar y montar sin preguntarte nada."],
        doubts: [{ id: "despiece", label: "¿Qué diferencia conjunto y despiece?", message: "Conjunto muestra el producto montado; despiece detalla cada pieza por separado." }],
      },
    },
    {
      title: "El cajetín normalizado",
      beats: 2,
      tutor: {
        say: ["El cajetín va en la esquina inferior derecha e identifica título, autor, escala, fecha y unidades."],
        doubts: [{ id: "posicion", label: "¿Por qué abajo a la derecha?", message: "Para que siga viéndose aunque la lámina se pliegue y se archive en una carpeta." }],
      },
    },
    {
      title: "Escala en el cajetín",
      beats: 1,
      tutor: {
        say: ["A escala 1:5 una pieza de 150 mm ocupa 30 mm en papel, pero en la cota se escribe 150."],
        doubts: [{ id: "mm", label: "¿Se añade mm?", message: "No: las unidades (mm) se indican una sola vez en el cajetín." }],
      },
    },
    {
      title: "Completa la lámina A4",
      done: solved,
      tutor: {
        say: ["Coloca el cajetín en su sitio, ajusta la escala a 1:5, muestra cotas y ejes e incluye la lista de piezas."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cajetín abajo derecha, escala 1:5 (30 mm en papel), cotas y ejes visibles y lista de piezas incluida." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-13" title="Documentación gráfica de un proyecto" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; entregar el proyecto">Conjunto, despiece y lista</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Para que otra persona pueda fabricar tu objeto necesitas planos de conjunto, planos de despiece, lista de piezas y esquemas.</p>
                </div>
                <div>
                  <DocTypesScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; identificar la lámina">El cajetín normalizado</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El cajetín se sitúa siempre en la esquina inferior derecha con título, autoría, escala, fecha, unidades y formato.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa «Ver ejemplo rellenado» para comprobar qué dato va en cada casilla.</p>
                  </Reveal>
                </div>
                <div>
                  <TitleBlockScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; escala y cota real">Escala en el cajetín</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Una pieza de 150 mm dibujada a escala 1:5 mide 30 mm en el papel, pero su cota siempre muestra 150.</p>
                  <Note tone="blue">El cajetín identifica la escala; el dibujo lleva siempre las medidas reales.</Note>
                </div>
                <div>
                  <SheetScaleExampleScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Completa la lámina A4</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Prepara esta lámina de entrega para que otra persona pueda fabricar una pieza de 150 mm a escala 1:5 sin preguntarte nada.</p>
                <p className="nb-caption">Pulsa los cuatro botones bajo la lámina para corregir cada requisito.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <SheetChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
