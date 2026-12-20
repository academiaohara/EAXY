"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { useTween } from "../tween";
import {
  Badge,
  CadBackdrop,
  ForceArrow,
  IsoBlock,
  q,
  TecDefs,
  ToggleChip,
  TPAL,
  useTecId,
} from "./dibujo-tec";

/** Tecnología 1.º ESO · 03 Materiales de uso técnico · 3. La madera y sus derivados. */

/** Reto: un contrachapado de cinco chapas. Cada chapa tiene la veta a lo largo (0) o a lo ancho (1).
 *  Las chapas vecinas deben cruzarse y las dos caras llevan la veta a lo largo: 0, 1, 0, 1, 0. */
export const LAYERS = 5;

type State = { dir: number[]; checked: boolean };
const INITIAL: State = { dir: Array.from({ length: LAYERS }, () => 0), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.dir) && s.dir.length === LAYERS && s.dir.every((d) => d === 0 || d === 1);
  return { dir: ok ? (s.dir as number[]) : INITIAL.dir, checked: s.checked === true };
};

export function checkPlywood(dir: number[]) {
  const same = dir.findIndex((d, i) => i > 0 && d === dir[i - 1]);
  if (same > 0) return { ok: false, message: `Las chapas ${same} y ${same + 1} tienen la veta en la misma dirección: por ahí el tablero se hincha y se curva como la madera maciza.` };
  if (dir[0] === 1) return { ok: false, message: "Las chapas se cruzan, pero las dos caras deben llevar la veta a lo largo del tablero." };
  return { ok: true, message: "Conseguido: cada chapa cruza a sus vecinas y las caras llevan la veta a lo largo. Lo que una chapa se hincha lo frena la siguiente." };
}

/** Chapas del reto en perspectiva explosionada 2.5D con veta dibujada. */
const LX = 104;
const LW = 204;
const SK = 42;
const LH = 24;
const LY = (i: number) => 46 + i * 44;

function Veneer({ i, dir, solved }: { i: number; dir: number; solved: boolean }) {
  const y = LY(i);
  const stroke = solved ? TPAL.ok : TPAL.woodStroke;
  const fill = solved ? TPAL.okSoft : dir === 0 ? TPAL.woodLight : TPAL.woodMid;
  const pts = `${LX + SK},${y} ${LX + SK + LW},${y} ${LX + LW},${y + LH} ${LX},${y + LH}`;
  const lines =
    dir === 0
      ? [0.28, 0.54, 0.78].map((t) => ({
          x1: q(LX + SK * (1 - t) + 8),
          y1: q(y + LH * t),
          x2: q(LX + SK * (1 - t) + LW - 8),
          y2: q(y + LH * t),
        }))
      : Array.from({ length: 8 }, (_, k) => {
          const x = LX + 20 + k * 24;
          return { x1: q(x + SK - 6), y1: q(y + 3), x2: q(x + 6), y2: q(y + LH - 3) };
        });

  return (
    <g>
      <polygon points={pts} fill={fill} stroke={stroke} strokeWidth={1.5} strokeLinejoin="round" />
      {/* Canto frontal 2.5D */}
      <rect x={LX} y={y + LH} width={LW} height={4} fill={solved ? "#86efac" : TPAL.woodDark} stroke={stroke} strokeWidth={1} />
      {lines.map((l) => (
        <line key={`${l.x1}-${l.y1}`} {...l} stroke={solved ? TPAL.ok : TPAL.woodStroke} strokeOpacity={0.75} strokeWidth={1.2} pointerEvents="none" />
      ))}
    </g>
  );
}

const DERIVED = [
  { id: "ply", title: "Contrachapado", sub: "chapas cruzadas a 90°", detail: "Gran resistencia sin combarse: ideal para fondos y maquetas." },
  { id: "chip", title: "Aglomerado", sub: "virutas prensadas con cola", detail: "Económico y uniforme; suele recubrirse con melamina." },
  { id: "mdf", title: "Tablero DM (MDF)", sub: "fibras muy finas prensadas", detail: "Superficie lisa sin veta, fácil de fresar y lacar." },
] as const;

export default function L17Madera() {
  const svgId = useTecId();
  const [state, setState] = useNotebookState("tec1-17", INITIAL, validate);
  const [humid, setHumid] = useState(false);
  const [derivedIdx, setDerivedIdx] = useState(0);

  const result = state.checked ? checkPlywood(state.dir) : null;
  const solved = result?.ok === true;
  const flip = (i: number) => setState((s) => ({ dir: s.dir.map((d, j) => (j === i ? 1 - d : d)), checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Un material renovable",
      beats: 2,
      tutor: {
        say: ["La madera sale del tronco de los árboles y es renovable si se replanta lo que se tala."],
        doubts: [{ id: "humedad", label: "¿Por qué se deforma?", message: "Absorbe y pierde agua: se hincha y se encoge, sobre todo de través a la veta." }],
      },
    },
    {
      title: "Del bosque al taller",
      beats: 2,
      tutor: {
        say: ["Antes de llegar al taller, el tronco se tala, se descorteza, se asierra, se seca y se cepilla."],
        doubts: [{ id: "secado", label: "¿Por qué se seca?", message: "Si se trabaja húmeda, al secarse después en el mueble se encoge y se agrieta." }],
      },
    },
    {
      title: "Monta el contrachapado",
      done: solved,
      tutor: {
        say: ["Pulsa cada chapa para girar su veta y monta un contrachapado estable."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Alterna: a lo largo, a lo ancho, a lo largo… Con cinco chapas, las dos caras quedan iguales." }],
      },
    },
  ];

  const resetAll = () => {
    setHumid(false);
    setDerivedIdx(0);
    setState(INITIAL);
  };

  return (
    <Notebook lessonId="tec1-17" title="La madera y sus derivados" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L17Body
          svgId={svgId}
          page={page}
          beat={beat}
          state={state}
          result={result}
          solved={solved}
          flip={flip}
          onCheck={() => setState((s) => ({ ...s, checked: true }))}
          humid={humid}
          setHumid={setHumid}
          derivedIdx={derivedIdx}
          setDerivedIdx={setDerivedIdx}
        />
      )}
    </Notebook>
  );
}

function L17Body({
  svgId,
  page,
  beat,
  state,
  result,
  solved,
  flip,
  onCheck,
  humid,
  setHumid,
  derivedIdx,
  setDerivedIdx,
}: {
  svgId: string;
  page: number;
  beat: number;
  state: State;
  result: { ok: boolean; message: string } | null;
  solved: boolean;
  flip: (i: number) => void;
  onCheck: () => void;
  humid: boolean;
  setHumid: (v: boolean | ((p: boolean) => boolean)) => void;
  derivedIdx: number;
  setDerivedIdx: (v: number) => void;
}) {
  const swell = useTween(humid ? 14 : 0, `${page}-${beat}-${humid}`);

  if (page === 0) {
    return (
      <>
        <PageHeading eyebrow="Explicar; blandas y duras">Un material renovable</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Blandas (pino, abeto): crecimiento rápido, anillos anchos, ligeras y fáciles de cortar. Duras (roble, haya): crecimiento lento, densas y más caras.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Es ligera y aislante, pero absorbe humedad: la madera maciza se hincha perpendicularmente a la veta.</p>
              <Note tone="blue">Su punto débil: cambia de anchura con la humedad.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Anillos de madera blanda y dura y ensayo de hinchazón por humedad">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Maderas y efecto de la humedad" />

              {/* Sección tronco blando */}
              <rect x={28} y={46} width={204} height={110} rx={8} fill="#ffffff" stroke={TPAL.woodStroke} strokeWidth={1.2} />
              <circle cx={74} cy={101} r={32} fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={1.5} />
              {[10, 20].map((r) => (
                <circle key={r} cx={74} cy={101} r={r} fill="none" stroke={TPAL.woodStroke} strokeOpacity={0.55} />
              ))}
              <text x={116} y={92} fontSize={12} fontWeight={700} fill={TPAL.woodStroke}>
                Blanda (pino)
              </text>
              <text x={116} y={109} fontSize={10} fill={TPAL.muted}>
                anillos anchos
              </text>
              <text x={116} y={124} fontSize={10} fill={TPAL.muted}>
                ligera y económica
              </text>

              {/* Sección tronco duro */}
              <rect x={248} y={46} width={204} height={110} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.2} />
              <circle cx={294} cy={101} r={32} fill={TPAL.woodMid} stroke={TPAL.warn} strokeWidth={1.5} />
              {[6, 12, 18, 24, 28].map((r) => (
                <circle key={r} cx={294} cy={101} r={r} fill="none" stroke={TPAL.warn} strokeOpacity={0.55} />
              ))}
              <text x={336} y={92} fontSize={12} fontWeight={700} fill={TPAL.warn}>
                Dura (roble)
              </text>
              <text x={336} y={109} fontSize={10} fill={TPAL.muted}>
                anillos densos
              </text>
              <text x={336} y={124} fontSize={10} fill={TPAL.muted}>
                resistente al desgaste
              </text>

              {/* Ensayo de humedad */}
              {beat >= 1 && (
                <g>
                  <rect x={28} y={170} width={424} height={92} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.2} />
                  <IsoBlock
                    x={80}
                    y={q(204 - swell / 2)}
                    w={200}
                    h={q(32 + swell)}
                    dx={7}
                    dy={-4}
                    frontFill={humid ? TPAL.waterSoft : `url(#${svgId}-wood)`}
                    topFill={humid ? "#bae6fd" : TPAL.woodLight}
                    sideFill={humid ? "#7dd3fc" : TPAL.woodDark}
                    stroke={humid ? TPAL.water : TPAL.woodStroke}
                  />
                  <line x1={96} x2={264} y1={220} y2={220} stroke={TPAL.woodStroke} strokeOpacity={0.5} strokeDasharray="6 3" />
                  <Badge x={368} y={218} text={humid ? "Se hincha transversalmente" : "Tablón seco"} tone={humid ? "warn" : "ok"} />
                  <ToggleChip
                    x={28}
                    y={274}
                    w={176}
                    label={humid ? "Secar madera" : "Simular humedad alta"}
                    active={humid}
                    color={TPAL.water}
                    ariaLabel="Simular hinchamiento de la madera con la humedad"
                    onClick={() => setHumid((v) => !v)}
                  />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const active = DERIVED[derivedIdx]!;
    return (
      <>
        <PageHeading eyebrow="Explicar; cinco pasos">Del bosque al taller</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Tala, descortezado, aserrado en tablones, secado (al aire o en horno) y cepillado final.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Los tableros derivados aprovechan chapas, virutas o fibras con cola para evitar deformaciones.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cinco fases de la madera y tres tipos de tableros derivados">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Procesado y tableros derivados" />

              {["1. Tala", "2. Descortezado", "3. Aserrado", "4. Secado", "5. Cepillado"].map((t, i) => (
                <g key={t} pointerEvents="none">
                  <rect x={22 + i * 88} y={48} width={82} height={36} rx={6} fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={1.2} />
                  <text x={63 + i * 88} y={70} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ink}>
                    {t}
                  </text>
                </g>
              ))}

              {beat >= 1 && (
                <g>
                  {DERIVED.map((d, i) => {
                    const x = 24 + i * 148;
                    const isSel = derivedIdx === i;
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
                          setDerivedIdx(i);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            e.stopPropagation();
                            setDerivedIdx(i);
                          }
                        }}
                      >
                        <rect x={x} y={108} width={136} height={124} rx={8} fill="#ffffff" stroke={isSel ? TPAL.blueprint : TPAL.panelBorder} strokeWidth={isSel ? 2 : 1.1} />
                        {/* Textura del tablero */}
                        {d.id === "ply" && (
                          <g pointerEvents="none">
                            {[0, 1, 2].map((k) => (
                              <rect key={k} x={x + 24} y={128 + k * 11} width={88} height={9} fill={k % 2 === 0 ? TPAL.woodLight : TPAL.woodDark} stroke={TPAL.woodStroke} strokeWidth={0.9} />
                            ))}
                          </g>
                        )}
                        {d.id === "chip" && (
                          <g pointerEvents="none">
                            <rect x={x + 24} y={128} width={88} height={32} fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={1} />
                            {[34, 48, 62, 76, 92, 42, 68, 84].map((vx, k) => (
                              <circle key={k} cx={x + vx} cy={138 + (k % 3) * 7} r={2.4} fill={TPAL.woodDark} />
                            ))}
                          </g>
                        )}
                        {d.id === "mdf" && (
                          <rect x={x + 24} y={128} width={88} height={32} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={1.1} />
                        )}
                        <text x={x + 68} y={186} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
                          {d.title}
                        </text>
                        <text x={x + 68} y={204} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
                          {d.sub}
                        </text>
                      </g>
                    );
                  })}

                  <rect x={24} y={248} width={432} height={44} rx={7} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.2} />
                  <text x={36} y={266} fontSize={10.5} fontWeight={700} fill={TPAL.blueprintDark}>
                    {active.title}
                  </text>
                  <text x={36} y={282} fontSize={10} fill={TPAL.ink}>
                    {active.detail}
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Monta el contrachapado</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Un contrachapado se hace con cinco chapas finas de madera encoladas. Orienta la veta de cada una para que el tablero no se curve con la humedad y las dos caras queden con la veta a lo largo.</p>
          <p className="nb-caption">Pulsa cada chapa para girar su veta 90°.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={onCheck} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pila explosionada de cinco chapas de contrachapado orientables">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Contrachapado de 5 chapas · pulsa para girar veta" />

            {state.dir.map((d, i) => {
              const badPair = i > 0 && d === state.dir[i - 1];
              return (
                <g
                  key={i}
                  role="button"
                  tabIndex={0}
                  aria-label={`chapa ${i + 1}: veta ${d === 0 ? "a lo largo" : "a lo ancho"}`}
                  data-notebook-interactive="true"
                  style={{ cursor: "pointer" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    flip(i);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      flip(i);
                    }
                  }}
                >
                  <Veneer i={i} dir={d} solved={solved} />
                  <text x={LX - 10} y={LY(i) + 16} textAnchor="end" fontSize={11} fontWeight={700} fill={TPAL.ink}>
                    {`chapa ${i + 1}`}
                  </text>
                  <Badge
                    x={452}
                    y={LY(i) + 12}
                    text={d === 0 ? "a lo largo" : "a lo ancho"}
                    tone={badPair ? "warn" : solved ? "ok" : "neutral"}
                    anchor="end"
                    w={86}
                  />
                </g>
              );
            })}

            <ForceArrow x1={LX + 24} y1={288} x2={LX + 152} y2={288} color={TPAL.blueprint} width={1.8} />
            <text x={LX + 160} y={292} fontSize={10.5} fontWeight={600} fill={TPAL.blueprintDark}>
              dirección larga del tablero
            </text>
          </svg>
        </div>
      </div>
    </>
  );
}
