"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { curvedArrow } from "../kit";
import {
  Badge,
  CadBackdrop,
  ForceArrow,
  IsoBlock,
  TecDefs,
  ToggleChip,
  TPAL,
  useTecId,
} from "./dibujo-tec";

/** Tecnología 1.º ESO · 01 La tecnología y el proceso tecnológico · 5. Las fases del proyecto tecnológico.
 *  Lección de explicación con simulador interactivo de ciclo iterativo y visor de documentación técnica. */

const PHASES = [
  { id: 1, title: "Problema", x: 74, y: 66, c: TPAL.blueprint, desc: "Soporte necesario para sujetar una tablet en clase." },
  { id: 2, title: "Información", x: 184, y: 66, c: TPAL.water, desc: "Medimos anchura y grosor (24 × 1 cm) y atriles existentes." },
  { id: 3, title: "Diseño", x: 294, y: 66, c: TPAL.warn, desc: "Croquis con ranura a 65° y base estable de contrachapado." },
  { id: 4, title: "Planificación", x: 406, y: 66, c: TPAL.ok, desc: "Lista de cortes, reparto de tareas y presupuesto de 4,80 €." },
  { id: 5, title: "Construcción", x: 406, y: 224, c: TPAL.accent, desc: "Trazado, corte con sierra de marquetería, lijado y encolado." },
  { id: 6, title: "Evaluación", x: 240, y: 224, c: TPAL.blueprintDark, desc: "Prueba de estabilidad con 600 g de carga real." },
  { id: 7, title: "Mejora", x: 74, y: 224, c: TPAL.muted, desc: "Añadir refuerzo trasero o ajustar inclinación tras ensayar." },
] as const;

type FailureMode = "none" | "design" | "budget";

const DOCS = [
  {
    id: "planos",
    title: "Bocetos y planos",
    sub: "vistas, cotas y despiece",
    summary: "Recoge croquis a mano alzada y planos acotados en milímetros para cortar sin errores.",
  },
  {
    id: "materiales",
    title: "Lista de materiales",
    sub: "cantidades, precios y herramientas",
    summary: "Detalla tableros, tornillos, cola, herramientas necesarias y coste total previsto.",
  },
  {
    id: "diario",
    title: "Registro de taller",
    sub: "quién hizo qué y cuándo",
    summary: "Anota el reparto de tareas por sesión, incidencias resueltas y cambios sobre el plan.",
  },
  {
    id: "memoria",
    title: "Memoria técnica",
    sub: "documento final completo",
    summary: "Reúne problema, alternativas descartadas, planos, presupuesto, proceso y evaluación final.",
  },
] as const;

export default function L05Fases() {
  const svgId = useTecId();
  const [activePhase, setActivePhase] = useState<number>(0);
  const [failureMode, setFailureMode] = useState<FailureMode>("none");
  const [docIdx, setDocIdx] = useState<number>(3);

  const pages: NotebookPage[] = [
    {
      title: "Las siete fases",
      beats: 3,
      tutor: {
        say: ["El proceso tecnológico es un camino ordenado del problema a una solución construida y probada."],
        doubts: [{ id: "saltar", label: "¿Y si corto la madera sin diseñar?", message: "Lo más probable es repetir piezas y gastar material de más: diseñar y planificar antes ahorra tiempo." }],
      },
    },
    {
      title: "Documentar el proceso",
      beats: 2,
      tutor: {
        say: ["Todo el proyecto se deja por escrito: así otros pueden entenderlo y repetirlo."],
        doubts: [{ id: "memoria", label: "¿Qué lleva la memoria técnica?", message: "El problema, las ideas que se descartaron, el diseño elegido, cómo se construyó, el presupuesto y las conclusiones de la evaluación." }],
      },
    },
  ];

  const resetAll = () => {
    setActivePhase(0);
    setFailureMode("none");
    setDocIdx(3);
  };

  return (
    <Notebook lessonId="tec1-05" title="Las fases del proyecto tecnológico" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L05Body
          svgId={svgId}
          page={page}
          beat={beat}
          activePhase={activePhase}
          setActivePhase={setActivePhase}
          failureMode={failureMode}
          setFailureMode={setFailureMode}
          docIdx={docIdx}
          setDocIdx={setDocIdx}
        />
      )}
    </Notebook>
  );
}

function L05Body({
  svgId,
  page,
  beat,
  activePhase,
  setActivePhase,
  failureMode,
  setFailureMode,
  docIdx,
  setDocIdx,
}: {
  svgId: string;
  page: number;
  beat: number;
  activePhase: number;
  setActivePhase: (v: number) => void;
  failureMode: FailureMode;
  setFailureMode: (v: FailureMode) => void;
  docIdx: number;
  setDocIdx: (v: number) => void;
}) {
  if (page === 0) {
    const phase = PHASES[activePhase]!;
    const returnTargetX = failureMode === "budget" ? 406 : 294;
    const returnArrow = curvedArrow(240, 200, (240 + returnTargetX) / 2, 134, returnTargetX, 90, { size: 8, tipBack: 2 });
    const cycleFail = () => {
      const next: FailureMode = failureMode === "none" ? "design" : failureMode === "design" ? "budget" : "none";
      setFailureMode(next);
      setActivePhase(next === "none" ? 5 : next === "design" ? 2 : 3);
    };

    return (
      <>
        <PageHeading eyebrow="Explicar; un método para resolver problemas">Las siete fases</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Primero se define el problema, se busca información, se diseñan ideas y se planifica: materiales, tareas, tiempo y coste.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Después se construye el prototipo, se evalúa si cumple los requisitos y se proponen mejoras.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Si algo falla en la evaluación, se vuelve atrás hasta la fase necesaria: es un ciclo, no una línea recta.</p>
              <Note tone="blue">Un fallo en la prueba es información útil para mejorar.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ciclo interactivo de las siete fases del proyecto tecnológico">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Ciclo iterativo · pulsa una fase" />

              {/* Conexiones entre las 7 estaciones */}
              <ForceArrow x1={124} y1={66} x2={134} y2={66} color={TPAL.muted} width={1.8} />
              <ForceArrow x1={234} y1={66} x2={244} y2={66} color={TPAL.muted} width={1.8} />
              <ForceArrow x1={344} y1={66} x2={356} y2={66} color={TPAL.muted} width={1.8} />
              {beat >= 1 && (
                <g pointerEvents="none">
                  <ForceArrow x1={406} y1={90} x2={406} y2={200} color={TPAL.muted} width={1.8} />
                  <ForceArrow x1={356} y1={224} x2={294} y2={224} color={TPAL.muted} width={1.8} />
                  <ForceArrow x1={186} y1={224} x2={124} y2={224} color={TPAL.muted} width={1.8} />
                </g>
              )}

              {/* Estaciones 1..7 */}
              {PHASES.map((p, i) => {
                const enabled = i < 4 || beat >= 1;
                const isSel = activePhase === i;
                const isReturnTarget =
                  (failureMode === "design" && p.id === 3) || (failureMode === "budget" && p.id === 4);
                return (
                  <g
                    key={p.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${p.id}. ${p.title}: ${p.desc}`}
                    data-notebook-interactive="true"
                    style={{ cursor: "pointer" }}
                    opacity={enabled ? 1 : 0.35}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActivePhase(i);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                        setActivePhase(i);
                      }
                    }}
                  >
                    <rect
                      x={p.x - 50}
                      y={p.y - 20}
                      width={100}
                      height={40}
                      rx={8}
                      fill={isSel ? "#ffffff" : "#f8fafc"}
                      stroke={isReturnTarget ? TPAL.warn : isSel ? p.c : TPAL.panelBorder}
                      strokeWidth={isReturnTarget || isSel ? 2 : 1.1}
                    />
                    <circle cx={p.x - 36} cy={p.y - 6} r={7} fill={p.c} />
                    <text x={p.x - 36} y={p.y - 3} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#ffffff">
                      {p.id}
                    </text>
                    <text x={p.x + 6} y={p.y + 4} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
                      {p.title}
                    </text>
                  </g>
                );
              })}

              {/* Flecha de retorno al pasado/diseño */}
              {(beat >= 2 || failureMode !== "none") && (
                <g pointerEvents="none">
                  <path
                    d={returnArrow.arc}
                    fill="none"
                    stroke={failureMode === "none" ? TPAL.blueprint : TPAL.warn}
                    strokeWidth={2}
                    strokeDasharray="5 3"
                  />
                  <path d={returnArrow.head} fill={failureMode === "none" ? TPAL.blueprint : TPAL.warn} />
                </g>
              )}

              {/* Visor central del prototipo */}
              <rect x={136} y={108} width={208} height={84} rx={8} fill="#ffffff" stroke={phase.c} strokeWidth={1.4} />
              <text x={148} y={125} fontSize={10} fontWeight={700} fill={phase.c}>
                {`FASE ${phase.id} · ${phase.title.toUpperCase()}`}
              </text>
              {/* Miniatura evolutiva del soporte de tablet */}
              <g pointerEvents="none">
                {phase.id <= 2 && (
                  <g>
                    <rect x={148} y={136} width={34} height={42} rx={3} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeDasharray="3 2" />
                    <text x={165} y={160} textAnchor="middle" fontSize={14} fontWeight={700} fill={TPAL.blueprint}>
                      ?
                    </text>
                  </g>
                )}
                {phase.id >= 3 && phase.id <= 4 && (
                  <g>
                    <path d="M148,176 L186,176 L176,140 L168,140 L174,170 L148,170 Z" fill="none" stroke={TPAL.blueprint} strokeWidth={1.6} />
                    <line x1={148} x2={186} y1={182} y2={182} stroke={TPAL.blueprint} strokeWidth={0.9} />
                  </g>
                )}
                {phase.id >= 5 && (
                  <g>
                    <IsoBlock
                      x={148}
                      y={168}
                      w={38}
                      h={8}
                      dx={5}
                      dy={-4}
                      frontFill={`url(#${svgId}-wood)`}
                      topFill={TPAL.woodLight}
                      sideFill={TPAL.woodDark}
                      stroke={TPAL.woodStroke}
                    />
                    <polygon points="168,168 176,138 182,138 174,168" fill={`url(#${svgId}-wood)`} stroke={TPAL.woodStroke} strokeWidth={1} />
                    {failureMode === "design" && (
                      <line x1={174} x2={179} y1={148} y2={156} stroke={TPAL.warn} strokeWidth={2} />
                    )}
                  </g>
                )}
              </g>
              <text x={200} y={145} fontSize={10} fill={TPAL.ink}>
                {phase.desc.slice(0, 26)}
              </text>
              <text x={200} y={160} fontSize={10} fill={TPAL.ink}>
                {phase.desc.slice(26, 54).trim()}
              </text>
              <text x={200} y={175} fontSize={10} fill={TPAL.muted}>
                {phase.desc.slice(54).trim()}
              </text>

              {/* Simulador de fallo */}
              <ToggleChip
                x={24}
                y={274}
                w={196}
                label={
                  failureMode === "none"
                    ? "Simular fallo en prueba"
                    : failureMode === "design"
                      ? "Fallo estabilidad → volver a Diseño"
                      : "Exceso de coste → volver a Planificar"
                }
                active={failureMode !== "none"}
                color={TPAL.warn}
                ariaLabel="Simular un fallo en la evaluación para ver a qué fase retrocede"
                onClick={cycleFail}
              />
              <Badge
                x={456}
                y={286}
                text={failureMode === "none" ? "Proceso en marcha" : "Iteración activa"}
                tone={failureMode === "none" ? "blue" : "warn"}
                anchor="end"
              />
            </svg>
          </div>
        </div>
      </>
    );
  }

  const activeDoc = DOCS[docIdx]!;
  return (
    <>
      <PageHeading eyebrow="Explicar; dejarlo por escrito">Documentar el proceso</PageHeading>
      <div className="nb-columns">
        <div>
          <Reveal at={0} beat={beat}>
            <p>Durante el proyecto se guardan los bocetos y planos, la lista de materiales con su presupuesto y el registro de taller.</p>
          </Reveal>
          <Reveal at={1} beat={beat}>
            <p>Al terminar, la memoria técnica reúne todo el expediente para que otra persona pueda entenderlo, evaluarlo y repetirlo.</p>
          </Reveal>
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Documentos técnicos del proyecto reunidos en la memoria técnica">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Expediente del proyecto · pulsa un documento" />

            {DOCS.slice(0, 3).map((d, i) => {
              const y = 66 + i * 64;
              const isSel = docIdx === i;
              return (
                <g
                  key={d.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${d.title}: ${d.sub}`}
                  data-notebook-interactive="true"
                  style={{ cursor: "pointer" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setDocIdx(i);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      setDocIdx(i);
                    }
                  }}
                >
                  {beat >= 1 && (
                    <ForceArrow
                      x1={232}
                      y1={y}
                      x2={296}
                      y2={130}
                      color={isSel ? TPAL.blueprint : TPAL.panelBorder}
                      width={isSel ? 2.2 : 1.5}
                    />
                  )}
                  <rect
                    x={24}
                    y={y - 22}
                    width={206}
                    height={44}
                    rx={8}
                    fill={isSel ? TPAL.blueprintSoft : "#ffffff"}
                    stroke={isSel ? TPAL.blueprint : TPAL.panelBorder}
                    strokeWidth={isSel ? 1.8 : 1.1}
                  />
                  {/* Mini icono de documento técnico */}
                  <rect x={34} y={y - 14} width={22} height={28} rx={2} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.1} />
                  {i === 0 && (
                    <g pointerEvents="none">
                      <rect x={38} y={y - 8} width={14} height={10} fill="none" stroke={TPAL.blueprint} strokeWidth={1} />
                      <line x1={38} x2={52} y1={y + 8} y2={y + 8} stroke={TPAL.blueprint} strokeWidth={1} />
                    </g>
                  )}
                  {i === 1 && (
                    <g pointerEvents="none">
                      <line x1={38} x2={52} y1={y - 7} y2={y - 7} stroke={TPAL.ok} strokeWidth={1.3} />
                      <line x1={38} x2={52} y1={y - 1} y2={y - 1} stroke={TPAL.ok} strokeWidth={1.3} />
                      <line x1={38} x2={48} y1={y + 5} y2={y + 5} stroke={TPAL.ok} strokeWidth={1.3} />
                    </g>
                  )}
                  {i === 2 && (
                    <g pointerEvents="none">
                      <circle cx={45} cy={y} r={6} fill="none" stroke={TPAL.warn} strokeWidth={1.2} />
                      <path d={`M45,${y - 3} L45,${y} L48,${y + 2}`} fill="none" stroke={TPAL.warn} strokeWidth={1.2} />
                    </g>
                  )}
                  <text x={66} y={y - 3} fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
                    {d.title}
                  </text>
                  <text x={66} y={y + 12} fontSize={9.5} fill={TPAL.muted}>
                    {d.sub}
                  </text>
                </g>
              );
            })}

            {/* Memoria técnica encuadernada */}
            {beat >= 1 && (
              <g
                role="button"
                tabIndex={0}
                aria-label="Memoria técnica: documento final completo"
                data-notebook-interactive="true"
                style={{ cursor: "pointer" }}
                onClick={(e) => {
                  e.stopPropagation();
                  setDocIdx(3);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    e.stopPropagation();
                    setDocIdx(3);
                  }
                }}
              >
                <IsoBlock
                  x={300}
                  y={74}
                  w={146}
                  h={114}
                  dx={8}
                  dy={-6}
                  frontFill={docIdx === 3 ? TPAL.okSoft : "#ffffff"}
                  topFill="#dcfce7"
                  sideFill="#bbf7d0"
                  stroke={TPAL.ok}
                  strokeWidth={docIdx === 3 ? 2 : 1.4}
                />
                <rect x={300} y={74} width={14} height={114} fill={TPAL.ok} />
                <text x={380} y={118} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ok}>
                  Memoria técnica
                </text>
                <text x={380} y={136} textAnchor="middle" fontSize={10} fill={TPAL.ink}>
                  expediente completo
                </text>
                <line x1={328} x2={432} y1={152} y2={152} stroke={TPAL.ok} strokeOpacity={0.35} />
                <text x={380} y={168} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
                  listas, planos y evaluación
                </text>
              </g>
            )}

            {/* Visor inferior del documento seleccionado */}
            <rect x={24} y={248} width={432} height={48} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.2} />
            <text x={36} y={267} fontSize={11} fontWeight={700} fill={TPAL.blueprintDark}>
              {activeDoc.title}
            </text>
            <text x={36} y={285} fontSize={10.5} fill={TPAL.ink}>
              {activeDoc.summary}
            </text>
          </svg>
        </div>
      </div>
    </>
  );
}
