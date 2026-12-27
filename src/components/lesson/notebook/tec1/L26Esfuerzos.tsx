"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useTween } from "../tween";
import {
  Badge,
  CadBackdrop,
  ForceArrow,
  q,
  TecDefs,
  ToggleChip,
  TPAL,
  useTecId,
} from "./dibujo-tec";

/** Tecnología 1.º ESO · 04 Estructuras · 3. Tipos de esfuerzos.
 *  Lección de explicación con banco de deformaciones en vivo y comparador de viga/voladizo (sin pregunta de memoria). */

const EXAMPLES = [
  { id: "trac", label: "Tracción", obj: "Cable de ascensor", detail: "El peso de la cabina tira del cable hacia abajo intentando alargarlo.", c: TPAL.warn },
  { id: "comp", label: "Compresión", obj: "Pilar o pata de mesa", detail: "El peso superior aplasta el pilar contra el suelo acortándolo ligeramente.", c: TPAL.blueprint },
  { id: "flex", label: "Flexión", obj: "Estante con libros", detail: "La carga en el centro dobla la tabla hacia abajo.", c: TPAL.ok },
  { id: "tors", label: "Torsión", obj: "Destornillador al apretar", detail: "La mano gira el mango en un sentido y el tornillo frena la punta en el opuesto.", c: TPAL.accent },
  { id: "cort", label: "Cortadura", obj: "Tijeras / tornillo de bisagra", detail: "Dos fuerzas muy próximas y opuestas tienden a cizallar la sección.", c: TPAL.copperDark },
] as const;

export default function L26Esfuerzos() {
  const svgId = useTecId();
  const [loaded, setLoaded] = useState(true);
  const [cantilever, setCantilever] = useState(false);
  const [exIdx, setExIdx] = useState(0);

  const pages: NotebookPage[] = [
    {
      title: "Cinco maneras de cargar una barra",
      beats: 3,
      tutor: {
        say: ["Un esfuerzo es lo que sufre por dentro un elemento cuando le aplican fuerzas. Según su dirección hay cinco tipos."],
        doubts: [{ id: "varios", label: "¿Puede haber varios a la vez?", message: "Sí, y es lo normal: una viga a flexión se comprime por arriba y se estira por abajo." }],
      },
    },
    {
      title: "Arriba aprieta, abajo estira",
      beats: 2,
      tutor: {
        say: ["En la flexión, la barra se acorta por la cara cargada y se alarga por la opuesta."],
        doubts: [{ id: "centro", label: "¿Y el centro?", message: "Hay una fibra en medio que ni se estira ni se acorta. Por eso las vigas en I quitan material de ahí." }],
      },
    },
    {
      title: "Esfuerzos en objetos cotidianos",
      beats: 2,
      tutor: {
        say: ["Cada objeto de casa soporta sobre todo un tipo de esfuerzo."],
        doubts: [{ id: "bisagra", label: "¿Por qué la bisagra es cortadura?", message: "El peso de la puerta empuja de lado al tornillo, perpendicular a su eje: tiende a cortarlo." }],
      },
    },
  ];

  const resetAll = () => {
    setLoaded(true);
    setCantilever(false);
    setExIdx(0);
  };

  return (
    <Notebook lessonId="tec1-26" title="Tipos de esfuerzos" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L26Body
          svgId={svgId}
          page={page}
          beat={beat}
          loaded={loaded}
          setLoaded={setLoaded}
          cantilever={cantilever}
          setCantilever={setCantilever}
          exIdx={exIdx}
          setExIdx={setExIdx}
        />
      )}
    </Notebook>
  );
}

function L26Body({
  svgId,
  page,
  beat,
  loaded,
  setLoaded,
  cantilever,
  setCantilever,
  exIdx,
  setExIdx,
}: {
  svgId: string;
  page: number;
  beat: number;
  loaded: boolean;
  setLoaded: (v: boolean | ((p: boolean) => boolean)) => void;
  cantilever: boolean;
  setCantilever: (v: boolean | ((p: boolean) => boolean)) => void;
  exIdx: number;
  setExIdx: (v: number) => void;
}) {
  const def = useTween(loaded ? 1 : 0, `${page}-${loaded}`);

  if (page === 0) {
    const stretch = q(def * 18);
    const squash = q(def * 14);
    const bend = q(def * 26);
    const shear = q(def * 9);

    return (
      <>
        <PageHeading eyebrow="Explicar; estirar, aplastar, doblar, retorcer, cortar">Cinco maneras de cargar una barra</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Tracción: fuerzas tiran hacia fuera (estiran). Compresión: empujan hacia dentro (aplastan).</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Flexión: una carga transversal dobla la pieza apoyada.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Torsión: dos giros opuestos la retuercen. Cortadura: dos fuerzas paralelas muy juntas la cizallan.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Simulador de deformación bajo tracción, compresión, flexión, torsión y cortadura">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Banco de esfuerzos · aplica y suelta la carga" />

              {/* Tracción */}
              <rect x={q(76 - stretch / 2)} y={52} width={q(92 + stretch)} height={16} rx={2} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.6} />
              <ForceArrow x1={74} y1={60} x2={34} y2={60} color={TPAL.warn} width={2} />
              <ForceArrow x1={170} y1={60} x2={210} y2={60} color={TPAL.warn} width={2} />
              <text x={122} y={86} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.warn}>
                Tracción
              </text>

              {/* Compresión */}
              <rect x={q(310 + squash / 2)} y={52} width={q(92 - squash)} height={q(16 + squash * 0.35)} rx={2} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.6} />
              <ForceArrow x1={268} y1={60} x2={308} y2={60} color={TPAL.blueprint} width={2} />
              <ForceArrow x1={444} y1={60} x2={404} y2={60} color={TPAL.blueprint} width={2} />
              <text x={356} y={86} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.blueprint}>
                Compresión
              </text>

              {/* Flexión */}
              {beat >= 1 && (
                <g pointerEvents="none">
                  <path d={`M136,134 Q240,${q(134 + bend)} 344,134`} fill="none" stroke={TPAL.ok} strokeWidth={12} strokeOpacity={0.45} strokeLinecap="round" />
                  <path d={`M136,134 Q240,${q(134 + bend)} 344,134`} fill="none" stroke={TPAL.ok} strokeWidth={2} />
                  <ForceArrow x1={240} y1={100} x2={240} y2={q(132 + bend * 0.4)} color={TPAL.ok} width={2.2} />
                  <polygon points="128,144 136,134 144,144" fill={TPAL.steelStroke} />
                  <polygon points="336,144 344,134 352,144" fill={TPAL.steelStroke} />
                  <text x={240} y={176} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ok}>
                    Flexión
                  </text>
                </g>
              )}

              {/* Torsión y Cortadura */}
              {beat >= 2 && (
                <g pointerEvents="none">
                  <rect x={68} y={214} width={116} height={16} rx={3} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.5} />
                  {[84, 104, 124, 144, 164].map((x) => (
                    <line key={x} x1={x} x2={q(x + def * 14)} y1={214} y2={230} stroke={TPAL.accent} strokeWidth={1.5} />
                  ))}
                  <path d="M56,208 a9,13 0 1 0 0,28" fill="none" stroke={TPAL.accent} strokeWidth={2} />
                  <path d="M196,236 a9,13 0 1 0 0,-28" fill="none" stroke={TPAL.accent} strokeWidth={2} />
                  <text x={126} y={252} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.accent}>
                    Torsión
                  </text>

                  <rect x={286} y={214} width={66} height={16} rx={2} fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={1.5} />
                  <rect x={354} y={q(214 + shear)} width={66} height={16} rx={2} fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={1.5} />
                  <ForceArrow x1={340} y1={190} x2={340} y2={212} color={TPAL.copperDark} width={1.8} />
                  <ForceArrow x1={366} y1={254} x2={366} y2={q(232 + shear)} color={TPAL.copperDark} width={1.8} />
                  <text x={426} y={252} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.copperDark}>
                    Cortadura
                  </text>
                </g>
              )}

              <ToggleChip
                x={24}
                y={274}
                w={176}
                label={loaded ? "Soltar cargas" : "Aplicar cargas"}
                active={loaded}
                color={TPAL.blueprint}
                ariaLabel="Aplicar o soltar las fuerzas en los cinco esfuerzos"
                onClick={() => setLoaded((v) => !v)}
              />
              <Badge x={456} y={286} text={loaded ? "Deformación visible" : "Probetas en reposo"} tone={loaded ? "blue" : "neutral"} anchor="end" />
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    return (
      <>
        <PageHeading eyebrow="Explicar; flexión, por dentro">Arriba aprieta, abajo estira</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>En una viga apoyada en dos extremos, la cara superior se acorta (compresión).</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>La cara inferior se alarga (tracción). En un trampolín empotrado por un lado, ocurre justo al revés: arriba estira y abajo aprieta.</p>
              <Note tone="blue">En el centro pasa la fibra neutra, que ni se estira ni se acorta.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación de zonas comprimidas y traccionadas en viga apoyada frente a trampolín">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Flexión por dentro · cambia de apoyo" />

              {!cantilever ? (
                <g pointerEvents="none">
                  <path d="M84,126 Q240,186 396,126 L396,166 Q240,226 84,166 Z" fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.5} />
                  <polygon points="74,178 84,166 94,178" fill={TPAL.stoneStroke} />
                  <polygon points="386,178 396,166 406,178" fill={TPAL.stoneStroke} />
                  <ForceArrow x1={240} y1={74} x2={240} y2={148} label="carga" color={TPAL.ink} width={2.4} />
                  <path d="M84,126 Q240,186 396,126" fill="none" stroke={TPAL.blueprint} strokeWidth={4.5} />
                  <Badge x={136} y={108} text="Arriba: compresión" tone="blue" />
                  {beat >= 1 && (
                    <>
                      <path d="M84,146 Q240,206 396,146" fill="none" stroke={TPAL.muted} strokeDasharray="5 4" strokeWidth={1.5} />
                      <path d="M84,166 Q240,226 396,166" fill="none" stroke={TPAL.warn} strokeWidth={4.5} />
                      <Badge x={240} y={242} text="Abajo: tracción" tone="warn" />
                    </>
                  )}
                </g>
              ) : (
                <g pointerEvents="none">
                  <rect x={54} y={84} width={26} height={134} fill={`url(#${svgId}-stone)`} stroke={TPAL.stoneStroke} strokeWidth={1.5} />
                  <path d="M80,126 Q240,130 392,188 L392,220 Q240,162 80,158 Z" fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.5} />
                  <ForceArrow x1={386} y1={132} x2={386} y2={182} label="carga" color={TPAL.ink} width={2.4} />
                  <path d="M80,126 Q240,130 392,188" fill="none" stroke={TPAL.warn} strokeWidth={4.5} />
                  <path d="M80,158 Q240,162 392,220" fill="none" stroke={TPAL.blueprint} strokeWidth={4.5} />
                  <Badge x={212} y={108} text="Arriba: tracción (se estira)" tone="warn" />
                  <Badge x={228} y={240} text="Abajo: compresión" tone="blue" />
                </g>
              )}

              {beat >= 1 && (
                <ToggleChip
                  x={24}
                  y={274}
                  w={220}
                  label={cantilever ? "Modo: Voladizo (trampolín)" : "Modo: Viga apoyada (estante)"}
                  active={cantilever}
                  color={TPAL.accent}
                  onClick={() => setCantilever((v) => !v)}
                />
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const activeEx = EXAMPLES[exIdx]!;
  return (
    <>
      <PageHeading eyebrow="Explicar; cada objeto, su esfuerzo">Esfuerzos en objetos cotidianos</PageHeading>
      <div className="nb-columns">
        <div>
          <Reveal at={0} beat={beat}>
            <p>Cables trabajan a tracción; pilares y patas, a compresión; estantes y vigas, a flexión.</p>
          </Reveal>
          <Reveal at={1} beat={beat}>
            <p>Un destornillador al girar trabaja a torsión; unas tijeras o un pasador de bisagra, a cortadura.</p>
          </Reveal>
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cinco ejemplos cotidianos de esfuerzos estructurales">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Esfuerzo predominante · pulsa un ejemplo" />

            {EXAMPLES.map((e, i) => {
              const enabled = i < 3 || beat >= 1;
              const isSel = exIdx === i;
              const y = 42 + i * 40;
              return (
                <g
                  key={e.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${e.label}: ${e.obj}`}
                  data-notebook-interactive="true"
                  style={{ cursor: "pointer" }}
                  opacity={enabled ? 1 : 0.35}
                  onClick={(ev) => {
                    ev.stopPropagation();
                    setExIdx(i);
                  }}
                  onKeyDown={(ev) => {
                    if (ev.key === "Enter" || ev.key === " ") {
                      ev.preventDefault();
                      ev.stopPropagation();
                      setExIdx(i);
                    }
                  }}
                >
                  <rect x={24} y={y} width={432} height={34} rx={7} fill="#ffffff" stroke={isSel ? e.c : TPAL.panelBorder} strokeWidth={isSel ? 1.8 : 1} />
                  <Badge x={84} y={y + 17} text={e.label} tone={i === 0 ? "warn" : i === 1 ? "blue" : i === 2 ? "ok" : "accent"} w={104} />
                  <text x={152} y={y + 21} fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
                    {e.obj}
                  </text>
                </g>
              );
            })}

            <rect x={24} y={248} width={432} height={46} rx={7} fill="#ffffff" stroke={activeEx.c} strokeWidth={1.3} />
            <text x={36} y={268} fontSize={11} fontWeight={700} fill={activeEx.c}>
              {`${activeEx.label} · ${activeEx.obj}`}
            </text>
            <text x={36} y={284} fontSize={10} fill={TPAL.ink}>
              {activeEx.detail}
            </text>
          </svg>
        </div>
      </div>
    </>
  );
}
